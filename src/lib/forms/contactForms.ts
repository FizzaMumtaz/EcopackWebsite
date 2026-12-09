/**
 * The two forms from the original homepage: "Customer Inquiries & Investor Grievance" and "Whistle Blowing".
 * Pure functions (no Next.js APIs) so they can be unit tested; server actions wire them to headers and email.
 */
import { z } from 'zod';
import type { Lead } from '@/lib/mail/sendLead';
import type { FormState } from './formState';
import { createRateLimiter } from './rateLimit';

/** Submissions faster than this are treated as bots. */
export const MIN_FILL_MS = 2500;

const text = (label: string, max: number) =>
  z.string().trim().min(1, `Please enter ${label}.`).max(max, `Please keep this under ${max} characters.`);

export const inquirySchema = z.object({
  name: text('your name', 100),
  email: z.string().trim().max(160).pipe(z.email('Please enter a valid email address.')),
  subject: text('a subject', 150),
  comments: text('your comments', 3000),
});

const emailOk = (v: string) => z.email().safeParse(v).success;
const phoneOk = (v: string) => /^\+?[\d\s()-]{7,20}$/.test(v);

export const whistleSchema = z
  .object({
    identity: z.enum(['named', 'anonymous'], { error: 'Please choose whether to give your name.' }),
    name: z.string().trim().max(100),
    contactMethod: z.enum(['email', 'mobile', 'anonymous'], { error: 'Please choose how we may contact you.' }),
    contact: z.string().trim().max(160),
    subject: text('a subject', 150),
    comments: text('your comments', 5000),
  })
  .superRefine((v, ctx) => {
    if (v.identity === 'named' && v.name.length < 2) {
      ctx.addIssue({ code: 'custom', path: ['name'], message: 'Please enter your name, or choose Anonymous.' });
    }
    if (v.contactMethod === 'email' && !emailOk(v.contact)) {
      ctx.addIssue({ code: 'custom', path: ['contact'], message: 'Please enter a valid email address.' });
    }
    if (v.contactMethod === 'mobile' && !phoneOk(v.contact)) {
      ctx.addIssue({ code: 'custom', path: ['contact'], message: 'Please enter a valid mobile number.' });
    }
  });

export const FORMS = {
  inquiry: {
    schema: inquirySchema,
    fields: ['name', 'email', 'subject', 'comments'],
    lead: (v: z.infer<typeof inquirySchema>): Lead => ({
      subject: `Website inquiry: ${v.subject}`,
      replyTo: v.email,
      fields: [
        ['Form', 'Customer Inquiries & Investor Grievance'],
        ['Name', v.name],
        ['Email', v.email],
        ['Subject', v.subject],
        ['Comments', v.comments],
      ],
    }),
  },
  whistle: {
    schema: whistleSchema,
    fields: ['identity', 'name', 'contactMethod', 'contact', 'subject', 'comments'],
    lead: (v: z.infer<typeof whistleSchema>): Lead => ({
      subject: `Whistle blowing report: ${v.subject}`,
      replyTo: v.contactMethod === 'email' ? v.contact : '',
      fields: [
        ['Form', 'Whistle Blowing'],
        ['Name', v.identity === 'named' ? v.name : 'Anonymous'],
        ['Contact', v.contactMethod === 'anonymous' ? 'Anonymous' : `${v.contactMethod === 'email' ? 'Email' : 'Mobile'}: ${v.contact}`],
        ['Subject', v.subject],
        ['Comments', v.comments],
      ],
    }),
  },
} as const;

export type FormKind = keyof typeof FORMS;

/** Urdu versions of every validation message (the Urdu pages send lang=ur with the form). */
const UR_MESSAGES: Record<string, string> = {
  'Please enter your name.': 'براہِ کرم اپنا نام درج کریں۔',
  'Please enter a subject.': 'براہِ کرم موضوع درج کریں۔',
  'Please enter your comments.': 'براہِ کرم تفصیل درج کریں۔',
  'Please enter a valid email address.': 'براہِ کرم درست ای میل ایڈریس درج کریں۔',
  'Please choose whether to give your name.': 'براہِ کرم بتائیں کہ آپ اپنا نام ظاہر کرنا چاہتے ہیں یا نہیں۔',
  'Please choose how we may contact you.': 'براہِ کرم بتائیں کہ ہم آپ سے کیسے رابطہ کریں۔',
  'Please enter your name, or choose Anonymous.': 'براہِ کرم اپنا نام درج کریں یا گمنام کا انتخاب کریں۔',
  'Please enter a valid mobile number.': 'براہِ کرم درست موبائل نمبر درج کریں۔',
  'Please check the highlighted fields.': 'براہِ کرم نشان زدہ خانوں کو دیکھیں۔',
  'Too many submissions from your connection. Please wait a few minutes, or email us instead.':
    'آپ کے کنکشن سے بہت زیادہ درخواستیں موصول ہوئیں۔ براہِ کرم چند منٹ انتظار کریں یا ہمیں ای میل کریں۔',
};

export type FormLang = 'en' | 'ur';

export function localizeMessage(message: string, lang: FormLang): string {
  if (lang === 'en') return message;
  const max = /^Please keep this under (\d+) characters\.$/.exec(message);
  if (max) return `براہِ کرم ${max[1]} حروف سے کم رکھیں۔`;
  return UR_MESSAGES[message] ?? message;
}

export function formLang(formData: FormData): FormLang {
  return formData.get('lang') === 'ur' ? 'ur' : 'en';
}

const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

export type FormOutcome =
  | { kind: 'ok'; lead: Lead; values: Record<string, string> }
  /** Bot-like submission: pretend success, send nothing. */
  | { kind: 'silent' }
  | { kind: 'error'; state: FormState };

export function processForm(
  form: FormKind,
  formData: FormData,
  prev: FormState,
  ctx: { ip: string; now?: number; allow?: (key: string) => boolean },
): FormOutcome {
  const def = FORMS[form];
  const now = ctx.now ?? Date.now();
  const values = Object.fromEntries(def.fields.map((f) => [f, String(formData.get(f) ?? '')]));
  const lang = formLang(formData);
  const fail = (message: string, fieldErrors?: Record<string, string>): FormOutcome => ({
    kind: 'error',
    state: {
      status: 'error',
      message: localizeMessage(message, lang),
      fieldErrors: fieldErrors && Object.fromEntries(Object.entries(fieldErrors).map(([k, v]) => [k, localizeMessage(v, lang)])),
      values,
      attempt: prev.attempt + 1,
    },
  });

  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get('website') ?? '') !== '') return { kind: 'silent' };
  const startedAt = Number(formData.get('startedAt'));
  if (!Number.isFinite(startedAt) || now - startedAt < MIN_FILL_MS) return { kind: 'silent' };

  if (!(ctx.allow ?? limiter)(`${form}:${ctx.ip}`)) {
    return fail('Too many submissions from your connection. Please wait a few minutes, or email us instead.');
  }

  const parsed = def.schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      fieldErrors[key] ??= issue.message;
    }
    return fail('Please check the highlighted fields.', fieldErrors);
  }

  // Each schema is paired with its own lead builder above.
  const lead = (def.lead as (v: unknown) => Lead)(parsed.data);
  return { kind: 'ok', lead, values };
}
