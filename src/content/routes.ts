/**
 * Every internal path in one place (English paths; Urdu pages live under /ur — see i18n.localize).
 * Inner pages mirror the original ecopack.com.pk pages. Old WordPress URLs are 301-redirected to
 * these in next.config.mjs.
 */
export const ROUTES = {
  home: '/',

  // Homepage sections (one-page layout, as on the original site)
  aboutSection: '/#about-us',
  productsSection: '/#products',
  teamSection: '/#team',
  clientsSection: '/#clients',
  csrSection: '/#csr',
  contactSection: '/#contact',
  careersSection: '/#careers',
  inquirySection: '/#inquiries',
  whistleSection: '/#whistle-blowing',

  // Corporate information
  visionMission: '/corporate/vision-mission',
  companyProfile: '/corporate/company-profile',
  governance: '/corporate/governance',
  companyInformation: '/corporate/governance#company-information',
  directors: '/corporate/directors',
  investorRelations: '/investors',

  // Products
  petBottles: '/products/pet-bottles',
  petPreforms: '/products/pet-preforms',

  // Team member pages: /team/<slug>
  team: '/team',

  // Financials
  financialReports: '/investors/financial-reports',

  // Awards and recognition
  qualityAssurance: '/quality-assurance',
  creditRating: '/investors/credit-rating',
  memberships: '/corporate/memberships',

  sitemapPage: '/site-map',
} as const;

export const teamPath = (slug: string) => `${ROUTES.team}/${slug}`;

/**
 * Documents still hosted on the current ecopack.com.pk server (linked, not copied into the repo).
 * They must be moved to the new host before the domain is switched.
 */
const UPLOADS = 'https://ecopack.com.pk/wp-content/uploads';
export const DOCS = {
  sixYearGlance: `${UPLOADS}/2017/01/Six-year-Galance-new.pdf`,
  wasteSaleContract: `${UPLOADS}/2023/10/Waste_Sale.pdf`,
  codeOfConduct: `${UPLOADS}/2021/09/Code%20OF%20Conduct.pdf`,
  codeOfConductUpdated: `${UPLOADS}/2018/11/COC%20Updated.pdf`,
  unclaimedDividend: `${UPLOADS}/2022/07/un-clamied.xlsx`,
  uploads: UPLOADS,
} as const;

export const EXTERNAL = {
  psx: 'https://www.psx.com.pk/',
  psxCompany: 'https://dps.psx.com.pk/company/ECOP',
  secpComplaints: 'https://sdms.secp.gov.pk/',
  jamaPunji: 'https://jamapunji.pk/',
  mapsPlace: 'https://maps.google.com/?q=ECO+Pack+Factory,+Hattar+Industrial+Estate',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26489.336296046673!2d72.8268929376607!3d33.91110028064446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfac29943ad27d%3A0xcdd879a3d928f40a!2sECO+Pack+Factory!5e0!3m2!1sen!2s!4v1476264371742',
} as const;

/** Management team pages, in the order of the original "Our Team" section. */
export const TEAM_SLUGS = ['hussain-jamil', 'raza-chinoy', 'shahan-ali-jamil', 'zamir-ul-hasan', 'muhammed-ali-adil', 'shah-waqar-ahmed'] as const;
export type TeamSlug = (typeof TEAM_SLUGS)[number];
