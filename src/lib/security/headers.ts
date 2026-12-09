/**
 * Security headers applied to every response (see next.config.ts).
 *
 * Third-party hosts (analytics, maps, video) must be added to THIRD_PARTY below
 * — in one place — when those integrations are approved.
 */

const THIRD_PARTY = {
  script: [] as string[],
  connect: [] as string[],
  img: [] as string[],
  // Google Maps embed of the factory location (homepage Contact section).
  frame: ['https://www.google.com'] as string[],
};

const isDev = process.env.NODE_ENV !== 'production';

export function contentSecurityPolicy(): string {
  const directives: Record<string, string[]> = {
    'default-src': ["'self'"],
    'base-uri': ["'self'"],
    'object-src': ["'none'"],
    'frame-ancestors': ["'none'"],
    'form-action': ["'self'"],
    // 'unsafe-inline' is needed for Next.js inline bootstrap scripts on static pages
    // and for JSON-LD; 'unsafe-eval' only in development (React Refresh).
    'script-src': ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : []), ...THIRD_PARTY.script],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:', 'blob:', ...THIRD_PARTY.img],
    'font-src': ["'self'"],
    'connect-src': ["'self'", ...(isDev ? ['ws:'] : []), ...THIRD_PARTY.connect],
    'frame-src': THIRD_PARTY.frame.length ? THIRD_PARTY.frame : ["'none'"],
    'manifest-src': ["'self'"],
  };
  const policy = Object.entries(directives).map(([k, v]) => `${k} ${v.join(' ')}`);
  if (!isDev) policy.push('upgrade-insecure-requests');
  return policy.join('; ');
}

/** True only when the deployment is the approved public production site. */
export function indexingAllowed(): boolean {
  return process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';
}

export function securityHeaders(): { key: string; value: string }[] {
  const headers = [
    { key: 'Content-Security-Policy', value: contentSecurityPolicy() },
    { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ];
  // Any non-production host (preview/staging) is kept out of search results.
  // robots.txt stays "Allow" on purpose: a crawler blocked by robots.txt never sees this header.
  if (!indexingAllowed()) {
    headers.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' });
  }
  return headers;
}
