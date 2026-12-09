import { describe, expect, it } from 'vitest';
import { MIN_FILL_MS, processForm } from '@/lib/forms/contactForms';
import { INITIAL_FORM_STATE } from '@/lib/forms/formState';
import { mailConfig } from '@/lib/mail/config';
import { leadText } from '@/lib/mail/sendLead';
import { createRateLimiter } from '@/lib/forms/rateLimit';

const NOW = 1_800_000_000_000;
const allow = () => true;
const ctx = { ip: '1', now: NOW, allow };

function fd(fields: Record<string, string>) {
  const f = new FormData();
  for (const [k, v] of Object.entries({ website: '', startedAt: String(NOW - 10_000), ...fields })) f.set(k, v);
  return f;
}

const inquiry = { name: 'Sara Khan', email: 'sara@example.com', subject: 'Dividend query', comments: 'Please advise on the dividend date.' };
const whistle = { identity: 'anonymous', name: '', contactMethod: 'anonymous', contact: '', subject: 'Concern', comments: 'Details of the concern.' };

describe('inquiry form', () => {
  it('accepts a complete inquiry and builds an email', () => {
    const out = processForm('inquiry', fd(inquiry), INITIAL_FORM_STATE, ctx);
    expect(out.kind).toBe('ok');
    if (out.kind !== 'ok') return;
    expect(out.lead.replyTo).toBe('sara@example.com');
    expect(leadText(out.lead)).toContain('Subject: Dividend query');
  });

  it('silently drops honeypot and too-fast submissions', () => {
    expect(processForm('inquiry', fd({ ...inquiry, website: 'spam' }), INITIAL_FORM_STATE, ctx).kind).toBe('silent');
    expect(processForm('inquiry', fd({ ...inquiry, startedAt: String(NOW - MIN_FILL_MS + 1) }), INITIAL_FORM_STATE, ctx).kind).toBe('silent');
  });

  it('returns field errors and keeps what was typed', () => {
    const out = processForm('inquiry', fd({ ...inquiry, email: 'nope', comments: '' }), INITIAL_FORM_STATE, ctx);
    expect(out.kind).toBe('error');
    if (out.kind !== 'error') return;
    expect(Object.keys(out.state.fieldErrors ?? {}).sort()).toEqual(['comments', 'email']);
    expect(out.state.values?.name).toBe('Sara Khan');
  });

  it('rate limits', () => {
    const out = processForm('inquiry', fd(inquiry), INITIAL_FORM_STATE, { ...ctx, allow: () => false });
    expect(out.kind === 'error' && out.state.message).toMatch(/too many/i);
  });
});

describe('whistle blowing form', () => {
  it('accepts a fully anonymous report with no reply address', () => {
    const out = processForm('whistle', fd(whistle), INITIAL_FORM_STATE, ctx);
    expect(out.kind).toBe('ok');
    if (out.kind !== 'ok') return;
    expect(out.lead.replyTo).toBe('');
    expect(leadText(out.lead)).toContain('Name: Anonymous');
  });

  it('requires a name when the sender chooses to give one', () => {
    const out = processForm('whistle', fd({ ...whistle, identity: 'named' }), INITIAL_FORM_STATE, ctx);
    expect(out.kind === 'error' && out.state.fieldErrors?.name).toBeTruthy();
  });

  it('validates the chosen contact method', () => {
    const bad = processForm('whistle', fd({ ...whistle, contactMethod: 'email', contact: 'x' }), INITIAL_FORM_STATE, ctx);
    expect(bad.kind === 'error' && bad.state.fieldErrors?.contact).toBeTruthy();
    const ok = processForm('whistle', fd({ ...whistle, contactMethod: 'mobile', contact: '+92 331 5544245' }), INITIAL_FORM_STATE, ctx);
    expect(ok.kind).toBe('ok');
  });
});

describe('createRateLimiter', () => {
  it('allows the limit then blocks until the window resets', () => {
    const hit = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect([hit('a', 0), hit('a', 1), hit('a', 2)]).toEqual([true, true, false]);
    expect(hit('a', 1001)).toBe(true);
  });
});

describe('mailConfig', () => {
  it('writes to files in development and fails closed in production without SMTP', () => {
    expect(mailConfig({ NODE_ENV: 'development' }).transport).toBe('file');
    expect(mailConfig({ NODE_ENV: 'production' }).transport).toBe('unconfigured');
  });

  it('uses SMTP when configured', () => {
    const c = mailConfig({
      NODE_ENV: 'production',
      SMTP_HOST: 'smtp.example.com',
      SMTP_PORT: '465',
      SMTP_USER: 'u',
      SMTP_PASS: 'p',
      LEAD_TO_EMAIL: 'inquiry@example.com',
      LEAD_FROM_EMAIL: 'web@example.com',
    });
    expect(c).toMatchObject({ transport: 'smtp', port: 465 });
  });
});
