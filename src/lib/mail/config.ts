import { z } from 'zod';

/**
 * Lead delivery configuration, validated from the environment.
 *
 * LEAD_TRANSPORT:
 *  - "smtp" (default in production): send by email. Missing SMTP settings make the form fail closed —
 *    the visitor sees an error and is offered phone/email alternatives, a lead is never silently dropped.
 *  - "file" (default in development): write each lead to .next/cache/leads for local testing.
 */
const schema = z.object({
  LEAD_TRANSPORT: z.enum(['smtp', 'file']).optional(),
  SMTP_HOST: z.string().trim().min(1),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_USER: z.string().trim().min(1),
  SMTP_PASS: z.string().min(1),
  LEAD_TO_EMAIL: z.string().trim().min(3),
  LEAD_FROM_EMAIL: z.string().trim().min(3),
});

export type MailConfig =
  | { transport: 'file' }
  | { transport: 'smtp'; host: string; port: number; user: string; pass: string; to: string; from: string }
  | { transport: 'unconfigured'; reason: string };

export function mailConfig(env: NodeJS.ProcessEnv = process.env): MailConfig {
  const requested = env.LEAD_TRANSPORT ?? (env.NODE_ENV === 'production' ? 'smtp' : 'file');
  if (requested === 'file') return { transport: 'file' };
  const parsed = schema.safeParse(env);
  if (!parsed.success) {
    return { transport: 'unconfigured', reason: parsed.error.issues.map((i) => i.path.join('.')).join(', ') };
  }
  const c = parsed.data;
  return { transport: 'smtp', host: c.SMTP_HOST, port: c.SMTP_PORT, user: c.SMTP_USER, pass: c.SMTP_PASS, to: c.LEAD_TO_EMAIL, from: c.LEAD_FROM_EMAIL };
}
