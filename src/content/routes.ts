/**
 * Every internal path in one place. Inner pages mirror the original ecopack.com.pk pages;
 * until a page is rebuilt it is absent from BUILT_ROUTES and links to it render as plain text.
 * Old WordPress URLs are mapped to these in next.config redirects() as pages go live.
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
  companyInformation: '/corporate/company-information',
  directors: '/corporate/directors',
  investorRelations: '/investors',

  // Products
  petBottles: '/products/pet-bottles',
  petPreforms: '/products/pet-preforms',

  // Team
  management: '/team',

  // Financials
  financialReports: '/investors/financial-reports',
  sixYearsAtAGlance: '/investors/six-years-at-a-glance',
  awards: '/corporate/awards',
  qualityAssurance: '/quality-assurance',
  creditRating: '/investors/credit-rating',
  memberships: '/corporate/memberships',

  // Other
  wasteSaleContract: '/documents/waste-sale-contract',
  urdu: '/ur',
  sitemapPage: '/sitemap',
} as const;
