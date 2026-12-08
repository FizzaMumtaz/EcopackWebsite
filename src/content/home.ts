/**
 * Homepage content. Keyword targets (from D:\JC\Keywords\PetBottles, used naturally, no stuffing):
 *   primary   — PET bottle manufacturer / manufacturing in Pakistan, PET bottle supplier, PET preform manufacturers
 *   secondary — PET plastic bottles, PET bottle preform, PET juice bottles, PET bottle manufacturing process, sizes
 *   FAQ       — what is a PET preform / bottle, how PET bottles are made, PET bottle recycling
 *
 * VERIFY: every figure flagged `verify: true` must be checked against the latest corporate material
 * (annual report / company profile) before the site is made indexable.
 */
import type { IconName } from '@/components/Icon';
import { ROUTES } from './routes';

export const HOME_DATES = { published: '2026-12-07', modified: '2026-12-07' };

export const HOME_META = {
  title: 'PET Bottle & Preform Manufacturer in Pakistan | EcoPack',
  description:
    'EcoPack manufactures PET bottles (240 ml–12 L) and PET preforms for beverage, water, juice, edible oil and pharmaceutical brands in Pakistan and export markets.',
};

export const HERO = {
  eyebrow: 'PET bottle & preform manufacturer in Pakistan since 1993',
  title: 'PET packaging engineered for your product',
  intro:
    'High-quality PET bottles and PET preforms for beverage, water, juice, edible oil and pharmaceutical brands — manufactured in Pakistan and supplied to customers at home and abroad.',
  primary: { label: 'Explore products', href: ROUTES.products },
  secondary: { label: 'Request a quote', href: ROUTES.quote },
  highlights: ['Bottles from 240 ml to 12 L', 'Preforms for every major neck finish', 'Two-stage PET manufacturing'],
};

export type Stat = { value: string; label: string; detail: string; verify?: boolean };

export const STATS: Stat[] = [
  { value: '30+', label: 'Years of experience', detail: 'Commercial production since 1993', verify: true },
  { value: '413M+', label: 'Bottles a year', detail: 'Installed PET bottle capacity', verify: true },
  { value: '685M+', label: 'Preforms a year', detail: 'Installed PET preform capacity', verify: true },
  { value: 'PK + Export', label: 'Markets served', detail: 'Pakistan and international markets', verify: true },
];

export type ProductCard = {
  title: string;
  kicker: string;
  summary: string;
  points: string[];
  href: string;
  cta: string;
  art: 'bottle' | 'preform';
};

export const PRODUCTS: ProductCard[] = [
  {
    title: 'PET Bottles',
    kicker: 'Finished bottles, ready to fill',
    summary:
      'Clear, food-grade PET plastic bottles for brands that want packaging delivered ready for the filling line.',
    points: ['Capacities from 240 ml to 12 L', 'Water, carbonated drinks, juice and edible oil', 'Shapes and sizes matched to your brand'],
    href: ROUTES.petBottles,
    cta: 'View PET bottles',
    art: 'bottle',
  },
  {
    title: 'PET Preforms',
    kicker: 'For brands that blow in-house',
    summary:
      'Injection-moulded PET bottle preforms for producers with their own blow-moulding lines — compact to ship, consistent to blow.',
    points: ['Range of preform weights and neck finishes', 'CSD, water, juice, syrup, squash and oil', 'Matched to your target bottle size'],
    href: ROUTES.petPreforms,
    cta: 'View PET preforms',
    art: 'preform',
  },
];

export type Industry = { slug: string; name: string; icon: IconName; blurb: string };

export const INDUSTRIES: Industry[] = [
  { slug: 'beverages', name: 'Beverages', icon: 'soda', blurb: 'Pressure-resistant bottles and preforms for carbonated soft drinks.' },
  { slug: 'bottled-water', name: 'Bottled Water', icon: 'droplet', blurb: 'Lightweight, crystal-clear packaging for still and mineral water.' },
  { slug: 'juices-and-squashes', name: 'Juices & Squashes', icon: 'juice', blurb: 'PET juice bottles and preforms for juices, nectars, squashes and syrups.' },
  { slug: 'edible-oil', name: 'Edible Oil', icon: 'oil', blurb: 'Sturdy larger formats for cooking oil and ghee producers.' },
  { slug: 'pharmaceuticals', name: 'Pharmaceuticals', icon: 'pharma', blurb: 'Clean, consistent PET packaging for syrups and liquid medicines.' },
  { slug: 'industrial-liquid-packaging', name: 'Other Liquids', icon: 'flask', blurb: 'PET packaging for other food and non-food liquid applications.' },
];

export type BuyerPath = { audience: string; title: string; body: string; cta: string; href: string; icon: IconName };

/** Suggestion: route each visitor type (from the redesign workflows) to the shortest useful journey. */
export const BUYER_PATHS: BuyerPath[] = [
  {
    audience: 'Buyers',
    title: 'I know what I need',
    body: 'Go straight to bottle and preform specifications, then send a request for quotation.',
    cta: 'Browse products',
    href: ROUTES.products,
    icon: 'cart',
  },
  {
    audience: 'Procurement teams',
    title: 'I’m evaluating suppliers',
    body: 'Review our capacity, manufacturing technology, quality controls and certifications.',
    cta: 'See quality & safety',
    href: ROUTES.quality,
    icon: 'shield',
  },
  {
    audience: 'Engineers',
    title: 'I need technical data',
    body: 'Download specifications and drawings by preform weight, neck finish and application.',
    cta: 'Technical documents',
    href: ROUTES.technicalDocuments,
    icon: 'document',
  },
  {
    audience: 'International buyers',
    title: 'I’m sourcing from abroad',
    body: 'Tell us your country, volumes and delivery requirements for an export quotation.',
    cta: 'Request an export quote',
    href: `${ROUTES.quote}?type=export`,
    icon: 'globe',
  },
];

export type ProcessStep = { title: string; body: string; icon: IconName };

export const PROCESS: ProcessStep[] = [
  { title: 'PET resin', body: 'Food-grade PET resin is dried and checked before it enters production.', icon: 'resin' },
  { title: 'Preform moulding', body: 'Injection moulding forms the preform and its neck finish in one precise step.', icon: 'preform' },
  { title: 'Stretch blow moulding', body: 'Preforms are heated and stretch-blown into finished PET bottles.', icon: 'bottle' },
  { title: 'Quality control', body: 'Dimensions, weight and performance are tested throughout each run.', icon: 'check-badge' },
  { title: 'Packing & delivery', body: 'Bottles and preforms are packed for safe transport to your filling line.', icon: 'truck' },
];

export const TECHNOLOGY = {
  title: 'Two-stage PET manufacturing on world-class equipment',
  body: 'We produce preforms and bottles in two separate, controlled stages — giving brands the choice of buying preforms for their own blowing lines or finished bottles ready to fill. Our lines run on equipment from leading manufacturers including Husky, Sidel and Krones.', // verify equipment list
};

export const QUALITY_POINTS: { title: string; body: string; icon: IconName }[] = [
  { title: 'Raw material control', body: 'Incoming PET resin is checked against specification before use.', icon: 'resin' },
  { title: 'In-process inspection', body: 'Weight, dimensions and neck finish are monitored during production.', icon: 'gauge' },
  { title: 'Final product testing', body: 'Finished bottles and preforms are tested before they are released.', icon: 'check-badge' },
  { title: 'Traceability', body: 'Production records link every batch back to its materials and line.', icon: 'document' },
];

/** Certifications are shown only when verified and current. Leave empty until confirmed. */
export const CERTIFICATIONS: { name: string; scope: string }[] = [];

export const SUSTAINABILITY: { title: string; body: string; icon: IconName }[] = [
  {
    title: 'Environment',
    body: 'PET is one of the most widely recycled plastics. We focus on material efficiency, lighter packaging and less waste in production.',
    icon: 'leaf',
  },
  {
    title: 'People',
    body: 'We invest in training and in technical skills development, including a programme for engineering diploma holders.',
    icon: 'people',
  },
  {
    title: 'Community',
    body: 'Our community and philanthropic initiatives support the areas where our people live and work.',
    icon: 'heart',
  },
];

/** Customer logos — only with written permission. Empty = section shows the statement without logos. */
export const CUSTOMER_LOGOS: { name: string; src: string; width: number; height: number }[] = [];

export type Faq = { question: string; answer: string };

/** Same array feeds the visible FAQ and the FAQPage JSON-LD. */
export const HOME_FAQS: Faq[] = [
  {
    question: 'What is a PET preform?',
    answer:
      'A PET preform is a small, test-tube-shaped part injection-moulded from PET resin, with the bottle’s neck finish already formed. It is later heated and stretch-blow-moulded into a finished bottle, either by EcoPack or by a customer on their own blow-moulding line.',
  },
  {
    question: 'Should I buy PET bottles or PET preforms?',
    answer:
      'If you run your own blow-moulding machines, preforms are usually more economical: they are compact, so transport and storage cost far less. If you do not have blowing capacity, finished PET bottles arrive ready for your filling line. EcoPack supplies both.',
  },
  {
    question: 'What PET bottle sizes does EcoPack manufacture?',
    answer:
      'Our PET bottle range covers capacities from about 240 ml up to 12 litres, for water, carbonated drinks, juices, edible oil and other liquids. Tell us your fill volume and application and our team will recommend a suitable bottle or preform.',
  },
  {
    question: 'How are PET bottles made?',
    answer:
      'PET bottles are made in two stages. First, dried PET resin is injection-moulded into preforms. Then the preforms are reheated and stretch-blow-moulded into bottles, which are inspected for weight, dimensions and strength before packing.',
  },
  {
    question: 'Are PET bottles recyclable?',
    answer:
      'Yes. PET (resin identification code 1) is one of the most widely recycled plastics in the world. Clean PET bottles can be collected, washed and turned into flakes that are reused in new products.',
  },
  {
    question: 'Does EcoPack supply PET packaging outside Pakistan?',
    answer:
      'Yes. Alongside customers across Pakistan, EcoPack supplies international markets. Share your country, quantities and delivery requirements in a request for quotation and our sales team will respond with options.',
  },
  {
    question: 'How do I request a quotation?',
    answer:
      'Use the Request a Quote form and include your product type (bottle or preform), capacity or preform weight, neck finish, estimated quantity and delivery location. Technical drawings help us respond faster.',
  },
];

export const FINAL_CTA = {
  title: 'Let’s build your next packaging solution',
  body: 'Tell us about your product, volumes and timelines. Our team will recommend the right PET bottle or preform and send you a quotation.',
  primary: { label: 'Request a quote', href: ROUTES.quote },
  secondary: { label: 'Contact us', href: ROUTES.contact },
};
