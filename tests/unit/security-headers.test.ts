import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function headerMap() {
  const { securityHeaders } = await import('@/lib/security/headers');
  return Object.fromEntries(securityHeaders().map((h) => [h.key, h.value]));
}

describe('security headers', () => {
  it('sets the core protections', async () => {
    const h = await headerMap();
    expect(h['X-Frame-Options']).toBe('DENY');
    expect(h['X-Content-Type-Options']).toBe('nosniff');
    expect(h['Strict-Transport-Security']).toContain('max-age=31536000');
    expect(h['Content-Security-Policy']).toContain("frame-ancestors 'none'");
    expect(h['Content-Security-Policy']).toContain("object-src 'none'");
  });

  it('keeps non-production hosts out of search by default', async () => {
    vi.stubEnv('NEXT_PUBLIC_ALLOW_INDEXING', '');
    expect((await headerMap())['X-Robots-Tag']).toBe('noindex, nofollow, noarchive');
  });

  it('drops the noindex header only when indexing is explicitly allowed', async () => {
    vi.stubEnv('NEXT_PUBLIC_ALLOW_INDEXING', 'true');
    expect((await headerMap())['X-Robots-Tag']).toBeUndefined();
  });
});
