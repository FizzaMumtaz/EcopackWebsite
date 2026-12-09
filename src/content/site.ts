/**
 * Site-wide facts and navigation. Menu labels and order follow the original ecopack.com.pk menu.
 */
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
  legalName: 'Ecopack Limited',
  tagline: 'Manufacturers of Quality PET Bottles and Preforms',
  description:
    'EcoPack Limited is one of the leading manufacturers of high quality PET bottles and preforms in Pakistan, serving multinational and national beverage and edible oil brands since 1993.',
  locale: 'en',
  country: 'PK',
  contact: {
    /** Header phone number, as shown on the original site. */
    phone: '(051) 5974098 & 99',
    phoneHref: '+92515974098',
    email: 'inquiry@ecopack.com.pk',
  },
  listing: 'Listed on the Pakistan Stock Exchange',
  registrationNumber: '0041694',
  ntn: '1794804-5',
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

/** Main menu — same sections and order as the original site. */
export const NAVIGATION: NavItem[] = [
  { label: 'Home', href: ROUTES.home },
  {
    label: 'Corporate Information',
    href: ROUTES.aboutSection,
    children: [
      { label: 'Vision & Mission Statement', href: ROUTES.visionMission },
      { label: 'Company Profile', href: ROUTES.companyProfile },
      { label: 'Corporate Governance', href: ROUTES.governance },
      { label: 'Company Information', href: ROUTES.companyInformation },
      { label: 'Directors’ Profiles', href: ROUTES.directors },
      { label: 'Corporate Social Responsibility', href: ROUTES.csrSection },
      { label: 'Investor Relations and Information', href: ROUTES.investorRelations },
    ],
  },
  {
    label: 'Our Products',
    href: ROUTES.productsSection,
    children: [
      { label: 'PET Bottles', href: ROUTES.petBottles },
      { label: 'PET Preforms', href: ROUTES.petPreforms },
    ],
  },
  {
    label: 'Our Team',
    href: ROUTES.teamSection,
    children: [
      { label: 'Management Executives', href: ROUTES.teamSection },
      { label: 'Key Customers and Vendors', href: ROUTES.clientsSection },
    ],
  },
  {
    label: 'Financials',
    href: ROUTES.financialReports,
    children: [
      { label: 'Financial Reports', href: ROUTES.financialReports },
      { label: 'Six Years at a Glance', href: ROUTES.sixYearsAtAGlance },
      { label: 'Awards and Recognition', href: ROUTES.awards },
      { label: 'Quality Assurance', href: ROUTES.qualityAssurance },
      { label: 'Credit Rating', href: ROUTES.creditRating },
      { label: 'Memberships', href: ROUTES.memberships },
    ],
  },
  {
    label: 'Contact',
    href: ROUTES.contactSection,
    children: [
      { label: 'Contact', href: ROUTES.contactSection },
      { label: 'Careers', href: ROUTES.careersSection },
      { label: 'Queries & Grievances Form', href: ROUTES.inquirySection },
      { label: 'Whistle Blowing', href: ROUTES.whistleSection },
    ],
  },
];

/** Top bar links, as on the original site. */
export const UTILITY_NAV: NavItem[] = [
  { label: 'Corporate Social Responsibility', href: ROUTES.csrSection },
  { label: 'Careers', href: ROUTES.careersSection },
];

/** Footer columns, as on the original site. */
export const FOOTER_NAV: NavItem[] = [
  {
    label: 'Corporate Information',
    href: ROUTES.aboutSection,
    children: [
      { label: 'Vision & Mission Statement', href: ROUTES.visionMission },
      { label: 'Board of Directors', href: ROUTES.directors },
      { label: 'Corporate Governance', href: ROUTES.governance },
      { label: 'Company Information', href: ROUTES.companyInformation },
      { label: 'Corporate Social Responsibility', href: ROUTES.csrSection },
      { label: 'Investor Relations', href: ROUTES.investorRelations },
    ],
  },
  {
    label: 'Our Products',
    href: ROUTES.productsSection,
    children: [
      { label: 'PET Bottles', href: ROUTES.petBottles },
      { label: 'PET Preforms', href: ROUTES.petPreforms },
    ],
  },
  {
    label: 'Our Team',
    href: ROUTES.teamSection,
    children: [
      { label: 'Management Executives', href: ROUTES.teamSection },
      { label: 'Key Customers and Vendors', href: ROUTES.clientsSection },
    ],
  },
  {
    label: 'Financials',
    href: ROUTES.financialReports,
    children: [
      { label: 'Annual Reports', href: ROUTES.financialReports },
      { label: 'EcoPack at a Glance', href: ROUTES.sixYearsAtAGlance },
    ],
  },
  {
    label: 'Contact',
    href: ROUTES.contactSection,
    children: [
      { label: 'Contact', href: ROUTES.contactSection },
      { label: 'Careers', href: ROUTES.careersSection },
      { label: 'Queries & Grievances Form', href: ROUTES.inquirySection },
    ],
  },
];

/**
 * Every route that exists in the app. Add a route here in the same change that creates it.
 * Links to anything not listed are rendered as non-links, so a 404 link can never ship.
 */
export const BUILT_ROUTES = new Set<string>([ROUTES.home]);

export function isBuilt(href: string): boolean {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  if (href.startsWith('#')) return true;
  const path = href.split(/[?#]/)[0] || '/';
  return BUILT_ROUTES.has(path);
}
