/**
 * Request-a-quote form: validation and lead building. Kept free of Next.js APIs so it can be unit tested;
 * the server action in app/(site)/request-a-quote/actions.ts wires it to headers, email and redirect.
 */
import { z } from 'zod';
import { findItem } from '@/content/catalogue';
import { COUNTRIES, INDUSTRY_OPTIONS, NECK_OPTIONS, PRODUCT_TYPES, UPLOAD } from '@/content/quote';
import type { Lead, LeadAttachment } from '@/lib/mail/sendLead';
import { createRateLimiter } from './rateLimit';
import { TEXT_FIELDS, type QuoteState, type TextField } from './quoteState';

/** Submissions faster than this are treated as bots. */
export const MIN_FILL_MS = 2500;

export { TEXT_FIELDS, INITIAL_QUOTE_STATE, type TextField, type QuoteState } from './quoteState';

const optional = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters.`);
const oneOf = (values: readonly string[], message: string) =>
  z.string().refine((v) => v === '' || values.includes(v), message);

export const quoteSchema = z.object({
  company: z.string().trim().min(2, 'Please enter your company name.').max(120),
  name: z.string().trim().min(2, 'Please enter your name.').max(100),
  email: z.string().trim().max(160).pipe(z.email('Please enter a valid email address.')),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, 'Please enter a valid phone number, including the country code for export enquiries.'),
  country: z.string().refine((v) => COUNTRIES.includes(v), 'Please choose your country.'),
  industry: oneOf(INDUSTRY_OPTIONS.map((o) => o.value).concat('other'), 'Please choose an industry from the list.'),
  productType: z.string().refine((v) => PRODUCT_TYPES.some((p) => p.value === v), 'Please choose what you need.'),
  capacity: optional(60),
  preformWeight: optional(60),
  neck: oneOf(NECK_OPTIONS.map((o) => o.value), 'Please choose a neck finish from the list.'),
  quantity: z.string().trim().min(1, 'Please give an estimated quantity (e.g. 100,000 per month).').max(120),
  application: optional(200),
  delivery: optional(200),
  details: optional(2000),
  product: optional(120),
  consent: z.literal('on', { error: 'Please agree so we can contact you about your request.' }),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export function checkDrawing(file: FormDataEntryValue | null): { file?: File; error?: string } {
  if (!(file instanceof File) || file.size === 0) return {};
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  if (!UPLOAD.extensions.includes(ext)) {
    return { error: `Please upload one of: ${UPLOAD.extensions.join(', ').toUpperCase()}.` };
  }
  if (file.size > UPLOAD.maxBytes) {
    return { error: `Files must be ${UPLOAD.maxBytes / 1024 / 1024} MB or smaller.` };
  }
  return { file };
}

function label<T extends { value: string; label: string }>(options: readonly T[], value: string): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

export function buildQuoteLead(input: QuoteInput, attachment?: LeadAttachment): Lead {
  const product = input.product ? findItem(input.product) : undefined;
  return {
    subject: `Quote request: ${input.company} (${label(PRODUCT_TYPES, input.productType)})`,
    replyTo: input.email,
    fields: [
      ['Company', input.company],
      ['Name', input.name],
      ['Email', input.email],
      ['Phone', input.phone],
      ['Country', input.country],
      ['Industry', input.industry === 'other' ? 'Other' : label(INDUSTRY_OPTIONS, input.industry)],
      ['Product type', label(PRODUCT_TYPES, input.productType)],
      ['Catalogue item', product ? product.name : ''],
      ['Bottle capacity', input.capacity],
      ['Preform weight', input.preformWeight],
      ['Neck finish', label(NECK_OPTIONS, input.neck)],
      ['Estimated quantity', input.quantity],
      ['Application', input.application],
      ['Delivery location', input.delivery],
      ['Additional requirements', input.details],
      ['Attachment', attachment ? attachment.filename : ''],
    ],
    attachments: attachment ? [attachment] : undefined,
  };
}

const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

export type QuoteOutcome =
  | { kind: 'ok'; lead: Lead; values: Partial<Record<TextField, string>> }
  /** Bot-like submission: pretend success, send nothing. */
  | { kind: 'silent' }
  | { kind: 'error'; state: QuoteState };

export async function processQuote(
  formData: FormData,
  prev: QuoteState,
  ctx: { ip: string; now?: number; allow?: (key: string) => boolean },
): Promise<QuoteOutcome> {
  const now = ctx.now ?? Date.now();
  const values = Object.fromEntries(
    TEXT_FIELDS.map((f) => [f, String(formData.get(f) ?? '')]),
  ) as Record<TextField, string>;
  const fail = (message: string, fieldErrors?: QuoteState['fieldErrors']): QuoteOutcome => ({
    kind: 'error',
    state: { status: 'error', message, fieldErrors, values, attempt: prev.attempt + 1 },
  });

  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get('website') ?? '') !== '') return { kind: 'silent' };
  const startedAt = Number(formData.get('startedAt'));
  if (!Number.isFinite(startedAt) || now - startedAt < MIN_FILL_MS) return { kind: 'silent' };

  if (!(ctx.allow ?? limiter)(ctx.ip)) {
    return fail('Too many requests from your connection. Please wait a few minutes, or call or email us instead.');
  }

  const parsed = quoteSchema.safeParse({ ...values, consent: formData.get('consent') ?? '' });
  const drawing = checkDrawing(formData.get('drawing'));
  if (!parsed.success || drawing.error) {
    const fieldErrors: QuoteState['fieldErrors'] = {};
    for (const issue of parsed.success ? [] : parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<QuoteState['fieldErrors']>;
      fieldErrors[key] ??= issue.message;
    }
    if (drawing.error) fieldErrors.drawing = drawing.error;
    if (!drawing.error && drawing.file) fieldErrors.drawing = 'Please attach your file again.';
    return fail('Please check the highlighted fields.', fieldErrors);
  }

  const attachment = drawing.file
    ? {
        filename: drawing.file.name.replace(/[^\w.-]+/g, '_').slice(-120),
        content: Buffer.from(await drawing.file.arrayBuffer()),
        contentType: drawing.file.type || 'application/octet-stream',
      }
    : undefined;

  return { kind: 'ok', lead: buildQuoteLead(parsed.data, attachment), values };
}
