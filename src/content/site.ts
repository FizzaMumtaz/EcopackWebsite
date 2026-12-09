/**
 * Site-wide facts and navigation. Menu labels, grouping and order follow the original ecopack.com.pk menu.
 */
import { basePath, type L } from './i18n';
import { DOCS, ROUTES, TEAM_SLUGS, teamPath } from './routes';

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
    'EcoPack Limited is one of the leading PET bottle manufacturers in Pakistan, producing high quality PET bottles and preforms for multinational and national beverage, water and edible oil brands since 1993.',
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

export const SITE_UR = {
  name: 'ایکوپیک',
  legalName: 'ایکوپیک لمیٹڈ',
  tagline: 'معیاری پیٹ بوتلیں اور پریفارمز بنانے والے',
  description:
    'ایکوپیک لمیٹڈ پاکستان میں اعلیٰ معیار کی پیٹ (PET) بوتلیں اور پریفارمز بنانے والا ایک معروف ادارہ ہے، جو 1993 سے ملکی اور بین الاقوامی مشروبات، پانی اور خوردنی تیل کے برانڈز کو خدمات فراہم کر رہا ہے۔',
  listing: 'پاکستان اسٹاک ایکسچینج میں درج',
} as const;

export type NavItem = { label: L; href: string; children?: NavItem[] };

const N = {
  home: { en: 'Home', ur: 'صفحہ اول' },
  corporate: { en: 'Corporate Information', ur: 'کارپوریٹ معلومات' },
  visionMission: { en: 'Vision & Mission Statement', ur: 'وژن اور مشن' },
  companyProfile: { en: 'Company Profile', ur: 'کمپنی پروفائل' },
  governance: { en: 'Corporate Governance', ur: 'کارپوریٹ گورننس' },
  companyInfo: { en: 'Company Information', ur: 'کمپنی کی معلومات' },
  directors: { en: 'Directors’ Profiles', ur: 'ڈائریکٹرز کی پروفائل' },
  board: { en: 'Board of Directors', ur: 'بورڈ آف ڈائریکٹرز' },
  csr: { en: 'Corporate Social Responsibility', ur: 'کارپوریٹ سماجی ذمہ داری' },
  investors: { en: 'Investor Relations and Information', ur: 'سرمایہ کاروں سے تعلقات اور معلومات' },
  products: { en: 'Our Products', ur: 'ہماری پروڈکٹس' },
  bottles: { en: 'PET Bottles', ur: 'پیٹ بوتلیں' },
  preforms: { en: 'PET Preforms', ur: 'پیٹ پریفارمز' },
  team: { en: 'Our Team', ur: 'ہماری ٹیم' },
  management: { en: 'Management Executives', ur: 'مینجمنٹ ایگزیکٹوز' },
  partners: { en: 'Business Partners', ur: 'کاروباری شراکت دار' },
  clients: { en: 'Key Customers and Vendors', ur: 'خاص کسٹمرز اور وینڈرز' },
  financials: { en: 'Financials', ur: 'مالیات' },
  reports: { en: 'Financial Reports', ur: 'مالیاتی رپورٹس' },
  annualReports: { en: 'Annual Reports', ur: 'سالانہ رپورٹس' },
  glance: { en: 'Six Years at a Glance', ur: 'ایکوپیک ایک جھلک میں' },
  awards: { en: 'Awards and Recognition', ur: 'ایوارڈز اور اعزازات' },
  quality: { en: 'Quality Assurance', ur: 'کوالٹی اشورنس' },
  credit: { en: 'Credit Rating', ur: 'کریڈٹ ریٹنگ' },
  memberships: { en: 'Memberships', ur: 'ممبرشپ' },
  contact: { en: 'Contact', ur: 'رابطہ' },
  careers: { en: 'Careers', ur: 'کیرئیرز' },
  queries: { en: 'Queries & Grievances Form', ur: 'سوالات اور شکایات' },
  whistle: { en: 'Whistle Blowing', ur: 'وسل بلوئنگ' },
} satisfies Record<string, L>;

export const NAV_LABELS = N;

/** Main menu — same sections, grouping and order as the original site. */
export const NAVIGATION: NavItem[] = [
  { label: N.home, href: ROUTES.home },
  {
    label: N.corporate,
    href: ROUTES.aboutSection,
    children: [
      { label: N.visionMission, href: ROUTES.visionMission },
      { label: N.companyProfile, href: ROUTES.companyProfile },
      { label: N.governance, href: ROUTES.governance },
      { label: N.companyInfo, href: ROUTES.companyInformation },
      { label: N.directors, href: ROUTES.directors },
      { label: N.csr, href: ROUTES.csrSection },
      { label: N.investors, href: ROUTES.investorRelations },
    ],
  },
  {
    label: N.products,
    href: ROUTES.productsSection,
    children: [
      { label: N.bottles, href: ROUTES.petBottles },
      { label: N.preforms, href: ROUTES.petPreforms },
    ],
  },
  { label: N.team, href: ROUTES.teamSection, children: [{ label: N.management, href: ROUTES.teamSection }] },
  { label: N.partners, href: ROUTES.clientsSection, children: [{ label: N.clients, href: ROUTES.clientsSection }] },
  {
    label: N.financials,
    href: ROUTES.financialReports,
    children: [
      { label: N.reports, href: ROUTES.financialReports },
      { label: N.glance, href: DOCS.sixYearGlance },
    ],
  },
  {
    label: N.awards,
    href: ROUTES.qualityAssurance,
    children: [
      { label: N.quality, href: ROUTES.qualityAssurance },
      { label: N.credit, href: ROUTES.creditRating },
      { label: N.memberships, href: ROUTES.memberships },
    ],
  },
  {
    label: N.contact,
    href: ROUTES.contactSection,
    children: [
      { label: N.contact, href: ROUTES.contactSection },
      { label: N.careers, href: ROUTES.careersSection },
      { label: N.queries, href: ROUTES.inquirySection },
      { label: N.whistle, href: ROUTES.whistleSection },
    ],
  },
];

/** Top bar links, as on the original site. */
export const UTILITY_NAV: NavItem[] = [
  { label: N.csr, href: ROUTES.csrSection },
  { label: N.careers, href: ROUTES.careersSection },
];

/** Footer columns, as on the original site. */
export const FOOTER_NAV: NavItem[] = [
  {
    label: N.corporate,
    href: ROUTES.aboutSection,
    children: [
      { label: N.visionMission, href: ROUTES.visionMission },
      { label: N.board, href: `${ROUTES.governance}#board` },
      { label: N.governance, href: ROUTES.governance },
      { label: N.companyInfo, href: ROUTES.companyInformation },
      { label: N.csr, href: ROUTES.csrSection },
      { label: N.investors, href: ROUTES.investorRelations },
    ],
  },
  {
    label: N.products,
    href: ROUTES.productsSection,
    children: [
      { label: N.bottles, href: ROUTES.petBottles },
      { label: N.preforms, href: ROUTES.petPreforms },
    ],
  },
  { label: N.team, href: ROUTES.teamSection, children: [{ label: N.management, href: ROUTES.teamSection }] },
  { label: N.partners, href: ROUTES.clientsSection, children: [{ label: N.clients, href: ROUTES.clientsSection }] },
  {
    label: N.financials,
    href: ROUTES.financialReports,
    children: [
      { label: N.annualReports, href: ROUTES.financialReports },
      { label: N.glance, href: DOCS.sixYearGlance },
    ],
  },
  {
    label: N.contact,
    href: ROUTES.contactSection,
    children: [
      { label: N.contact, href: ROUTES.contactSection },
      { label: N.careers, href: ROUTES.careersSection },
      { label: N.queries, href: ROUTES.inquirySection },
    ],
  },
];

/**
 * Every route that exists in the app (English paths; each also exists under /ur).
 * Links to anything not listed render as non-links, so a 404 link can never ship.
 */
export const BUILT_ROUTES = new Set<string>([
  ROUTES.home,
  ROUTES.visionMission,
  ROUTES.companyProfile,
  ROUTES.governance,
  ROUTES.directors,
  ROUTES.investorRelations,
  ROUTES.petBottles,
  ROUTES.petPreforms,
  ROUTES.financialReports,
  ROUTES.qualityAssurance,
  ROUTES.creditRating,
  ROUTES.memberships,
  ROUTES.sitemapPage,
  ...TEAM_SLUGS.map(teamPath),
]);

export function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(href);
}

export function isBuilt(href: string): boolean {
  if (isExternal(href)) return true;
  if (href.startsWith('#')) return true;
  const path = href.split(/[?#]/)[0] || '/';
  return BUILT_ROUTES.has(basePath(path));
}
