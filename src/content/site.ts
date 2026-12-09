/**
 * Site-wide facts. All copy and contact details live in src/content — never hard-coded in components.
 * Values marked TODO are placeholders until the owner supplies or verifies real details.
 */
import { CATALOGUE, productPath } from './catalogue';
import { INDUSTRIES } from './industries';
import { ROUTES } from './routes';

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
  name: 'EcoPack',
  legalName: 'Ecopack Limited', // TODO verify registered name
  tagline: 'PET Bottle & Preform Manufacturer in Pakistan',
  description:
    'EcoPack manufactures PET bottles and PET preforms for beverage, water, juice, edible oil and pharmaceutical brands in Pakistan and international markets.',
  locale: 'en',
  country: 'PK',
  contact: {
    phone: '' as string, // TODO
    whatsapp: '' as string, // TODO: digits only, e.g. 923001234567
    email: '' as string, // TODO
  },
  social: [] as { label: string; href: string }[], // TODO
  listing: 'Listed on the Pakistan Stock Exchange',
} as const;

export type NavItem = { label: string; href: string; description?: string; children?: NavItem[] };

/** Primary navigation (Discover → Understand → Evaluate → Trust → Enquire). */
export const NAVIGATION: NavItem[] = [
  {
    label: 'Products',
    href: ROUTES.products,
    children: [
      { label: 'PET Bottles', href: ROUTES.petBottles, description: 'Finished bottles from 240 ml to 12 L' },
      { label: 'PET Preforms', href: ROUTES.petPreforms, description: 'Preforms by weight, neck finish and application' },
    ],
  },
  { label: 'Industries', href: ROUTES.industries },
  { label: 'Capabilities', href: ROUTES.capabilities },
  { label: 'Quality & Safety', href: ROUTES.quality },
  { label: 'Sustainability', href: ROUTES.sustainability },
  { label: 'About Us', href: ROUTES.about },
  { label: 'Resources', href: ROUTES.resources },
];

/** Secondary links shown in the top utility bar. */
export const UTILITY_NAV: NavItem[] = [
  { label: 'Investors', href: ROUTES.investors },
  { label: 'Careers', href: ROUTES.careers },
  { label: 'Contact', href: ROUTES.contact },
];

export const LOCATIONS = [
  { name: 'Hattar Manufacturing Plant', role: 'PET preform and bottle production', city: 'Hattar' },
  { name: 'Head Office', role: 'Management and corporate affairs', city: 'Islamabad' },
  { name: 'Corporate Office', role: 'Corporate and commercial', city: 'Karachi' },
  { name: 'Sales Office', role: 'Sales and customer service', city: 'Lahore' },
] as const;

/**
 * Every route that exists in the app. Add a route here in the same change that creates it.
 * Links to anything not listed are rendered as non-links, so a 404 link can never ship.
 */
export const BUILT_ROUTES = new Set<string>([
  ROUTES.home,
  ROUTES.products,
  ROUTES.petBottles,
  ROUTES.petPreforms,
  ...CATALOGUE.map(productPath),
  ROUTES.industries,
  ...INDUSTRIES.map((i) => ROUTES.industry(i.slug)),
  ROUTES.about,
  ROUTES.quote,
  ROUTES.thankYou,
]);

export function isBuilt(href: string): boolean {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  if (href.startsWith('#')) return true;
  const path = href.split(/[?#]/)[0] || '/';
  return BUILT_ROUTES.has(path);
}
