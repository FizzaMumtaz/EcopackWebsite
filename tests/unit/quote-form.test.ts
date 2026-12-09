import { afterEach, describe, expect, it, vi } from 'vitest';
import { BOTTLES } from '@/content/catalogue';
import { mailConfig } from '@/lib/mail/config';
import { leadText } from '@/lib/mail/sendLead';
import { INITIAL_QUOTE_STATE, MIN_FILL_MS, processQuote } from '@/lib/forms/quote';
import { createRateLimiter } from '@/lib/forms/rateLimit';

const NOW = 1_800_000_000_000;
const allow = () => true;

function form(overrides: Record<string, string | File> = {}) {
  const fd = new FormData();
  const base: Record<string, string | File> = {
    company: 'Acme Beverages',
    name: 'Sara Khan',
    email: 'sara@acme.example',
    phone: '+92 300 1234567',
    country: 'Pakistan',
    industry: 'beverages',
    productType: 'bottles',
    neck: 'pco-1881',
    quantity: '200,000 per month',
    consent: 'on',
    website: '',
    startedAt: String(NOW - 10_000),
    ...overrides,
  };
  for (const [k, v] of Object.entries(base)) fd.set(k, v);
  return fd;
}

describe('processQuote', () => {
  it('accepts a complete request and builds a lead', async () => {
    const bottle = BOTTLES[0]!;
    const out = await processQuote(form({ product: bottle.slug }), INITIAL_QUOTE_STATE, { ip: '1', now: NOW, allow });
    expect(out.kind).toBe('ok');
    if (out.kind !== 'ok') return;
    expect(out.lead.replyTo).toBe('sara@acme.example');
    expect(out.lead.subject).toContain('Acme Beverages');
    const text = leadText(out.lead);
    expect(text).toContain('Industry: Beverages');
    expect(text).toContain(`Catalogue item: ${bottle.name}`);
    expect(text).not.toContain('Delivery location'); // empty optional fields are omitted
  });

  it('silently drops honeypot submissions', async () => {
    const out = await processQuote(form({ website: 'http://spam' }), INITIAL_QUOTE_STATE, { ip: '1', now: NOW, allow });
    expect(out.kind).toBe('silent');
  });

  it('silently drops submissions faster than a human can type', async () => {
    const out = await processQuote(form({ startedAt: String(NOW - MIN_FILL_MS + 100) }), INITIAL_QUOTE_STATE, { ip: '1', now: NOW, allow });
    expect(out.kind).toBe('silent');
  });

  it('returns field errors and keeps entered values', async () => {
    const out = await processQuote(form({ email: 'not-an-email', consent: '', country: 'Narnia' }), INITIAL_QUOTE_STATE, {
      ip: '1',
      now: NOW,
      allow,
    });
    expect(out.kind).toBe('error');
    if (out.kind !== 'error') return;
    expect(Object.keys(out.state.fieldErrors ?? {}).sort()).toEqual(['consent', 'country', 'email']);
    expect(out.state.values?.company).toBe('Acme Beverages');
    expect(out.state.attempt).toBe(1);
  });

  it('rejects disallowed and oversized uploads', async () => {
    const exe = new File(['x'], 'drawing.exe', { type: 'application/octet-stream' });
    const big = new File([new Uint8Array(10 * 1024 * 1024 + 1)], 'drawing.pdf', { type: 'application/pdf' });
    for (const file of [exe, big]) {
      const out = await processQuote(form({ drawing: file }), INITIAL_QUOTE_STATE, { ip: '1', now: NOW, allow });
      expect(out.kind === 'error' && out.state.fieldErrors?.drawing).toBeTruthy();
    }
  });

  it('attaches an allowed drawing with a sanitised filename', async () => {
    const pdf = new File(['%PDF'], 'my drawing (v2).pdf', { type: 'application/pdf' });
    const out = await processQuote(form({ drawing: pdf }), INITIAL_QUOTE_STATE, { ip: '1', now: NOW, allow });
    expect(out.kind === 'ok' && out.lead.attachments?.[0]?.filename).toBe('my_drawing_v2_.pdf');
  });

  it('rate limits per IP', async () => {
    const out = await processQuote(form(), INITIAL_QUOTE_STATE, { ip: '1', now: NOW, allow: () => false });
    expect(out.kind === 'error' && out.state.message).toMatch(/too many/i);
  });
});

describe('createRateLimiter', () => {
  it('allows the limit then blocks until the window resets', () => {
    const allowHit = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect([allowHit('a', 0), allowHit('a', 1), allowHit('a', 2)]).toEqual([true, true, false]);
    expect(allowHit('b', 2)).toBe(true);
    expect(allowHit('a', 1001)).toBe(true);
  });
});

describe('mailConfig', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('writes leads to files in development by default', () => {
    expect(mailConfig({ NODE_ENV: 'development' }).transport).toBe('file');
  });

  it('fails closed in production when SMTP is not configured', () => {
    const c = mailConfig({ NODE_ENV: 'production' });
    expect(c.transport).toBe('unconfigured');
  });

  it('uses SMTP in production when configured', () => {
    const c = mailConfig({
      NODE_ENV: 'production',
      SMTP_HOST: 'smtp.example.com',
      SMTP_PORT: '465',
      SMTP_USER: 'u',
      SMTP_PASS: 'p',
      LEAD_TO_EMAIL: 'sales@example.com',
      LEAD_FROM_EMAIL: 'web@example.com',
    });
    expect(c).toMatchObject({ transport: 'smtp', port: 465 });
  });
});
