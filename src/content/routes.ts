/**
 * Canonical paths for the planned information architecture.
 * A path only becomes a live link once it is added to BUILT_ROUTES in site.ts.
 */
export const ROUTES = {
  home: '/',
  products: '/products',
  petBottles: '/products/pet-bottles',
  petPreforms: '/products/pet-preforms',
  industries: '/industries',
  industry: (slug: string) => `/industries/${slug}`,
  capabilities: '/capabilities',
  technology: '/technology',
  manufacturingProcess: '/manufacturing-process',
  quality: '/quality-and-safety',
  certifications: '/quality-and-safety/certifications',
  sustainability: '/sustainability',
  solutions: '/solutions',
  customPackaging: '/solutions/custom-packaging',
  about: '/about',
  locations: '/locations',
  leadership: '/about/leadership',
  resources: '/resources',
  technicalDocuments: '/resources/technical-documents',
  faqs: '/resources/faqs',
  caseStudies: '/resources/case-studies',
  news: '/news',
  investors: '/investors',
  careers: '/careers',
  contact: '/contact',
  quote: '/request-a-quote',
  thankYou: '/thank-you',
} as const;
