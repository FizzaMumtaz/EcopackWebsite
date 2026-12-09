import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import nodemailer from 'nodemailer';
import { mailConfig } from './config';

export type LeadAttachment = { filename: string; content: Buffer; contentType: string };

export type Lead = {
  subject: string;
  /** Ordered label/value pairs; rendered as the plain-text email body. */
  fields: [label: string, value: string][];
  /** Empty when the sender chose to stay anonymous. */
  replyTo: string;
  attachments?: LeadAttachment[];
};

export function leadText(lead: Lead): string {
  return lead.fields
    .filter(([, v]) => v.trim() !== '')
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
}

/** Delivers a lead. Throws if it cannot be delivered, so callers can show an error rather than a false success. */
export async function sendLead(lead: Lead): Promise<void> {
  const config = mailConfig();

  if (config.transport === 'unconfigured') {
    throw new Error(`Lead email is not configured (missing: ${config.reason}).`);
  }

  if (config.transport === 'file') {
    const dir = path.join(process.cwd(), '.next', 'cache', 'leads');
    await mkdir(dir, { recursive: true });
    const id = `${new Date().toISOString().replace(/[:.]/g, '-')}-${Math.random().toString(36).slice(2, 8)}`;
    await writeFile(
      path.join(dir, `${id}.json`),
      JSON.stringify(
        {
          subject: lead.subject,
          replyTo: lead.replyTo,
          body: leadText(lead),
          attachments: lead.attachments?.map((a) => ({ filename: a.filename, bytes: a.content.length })),
        },
        null,
        2,
      ),
      'utf8',
    );
    for (const a of lead.attachments ?? []) {
      await writeFile(path.join(dir, `${id}-${path.basename(a.filename)}`), a.content);
    }
    return;
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
  });
  await transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: lead.replyTo || undefined,
    subject: lead.subject,
    text: leadText(lead),
    attachments: lead.attachments,
  });
}
