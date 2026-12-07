/**
 * Site-wide facts. All copy and contact details live in src/content — never hard-coded in components.
 * Values marked TODO are placeholders until the owner supplies real details.
 */

function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');
  if (fromEnv) return fromEnv;
  // Fail closed: a production build without the real origin would emit wrong
  // canonical URLs, sitemap entries and structured data.
  if (process.env.NODE_ENV === 'production') {
    throw new Error('NEXT_PUBLIC_SITE_URL must be set for production builds (e.g. https://example.com).');
  }
  return 'http://localhost:3000';
}

export const SITE_URL = resolveSiteUrl();

export const SITE = {
  name: 'Ecopack',
  legalName: 'Ecopack', // TODO: registered company name
  tagline: 'Packaging solutions', // TODO
  description: 'Ecopack — packaging solutions in Pakistan.', // TODO: final meta description
  locale: 'en',
  country: 'PK',
  contact: {
    phone: '', // TODO
    whatsapp: '', // TODO: digits only, e.g. 923001234567
    email: '', // TODO
    address: '', // TODO
  },
  social: [] as { label: string; href: string }[], // TODO
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

/** Primary navigation. Links to routes that are not built yet render as plain text (see isBuilt). */
export const NAVIGATION: NavItem[] = [
  { label: 'Home', href: '/' },
  // TODO: add pages as they are recreated
];

/**
 * Every route that exists in the app. Add a route here in the same change that creates it.
 * Links to anything not listed are rendered as non-links, so a 404 link can never ship.
 */
export const BUILT_ROUTES = new Set<string>(['/']);

export function isBuilt(href: string): boolean {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  const path = href.split(/[?#]/)[0] || '/';
  return BUILT_ROUTES.has(path);
}
