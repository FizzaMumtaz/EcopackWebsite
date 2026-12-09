/**
 * Request a Quote (RFQ) page content and form options.
 * Keyword notes: "PET bottle price in Pakistan", "PET bottle preform price", "PET bottles wholesale" —
 * pricing is quoted per enquiry, so the page targets these intents by explaining how to get a price.
 */
import { INDUSTRIES } from './industries';
import { NECK_FINISHES } from './catalogue';

export const QUOTE_DATES = { published: '2026-12-08', modified: '2026-12-08' };

export const QUOTE_PAGE = {
  meta: {
    title: 'Request a Quote — PET Bottles & Preforms',
    description:
      'Request a quotation for PET bottles or PET preforms. Tell us the capacity, preform weight, neck finish, quantity and delivery location. Bulk and export enquiries welcome.',
  },
  eyebrow: 'Request a quote',
  title: 'Get a price for PET bottles or preforms',
  intro:
    'PET bottle and preform prices depend on the size, weight, neck finish, colour and volume you need. Share your requirements below and our sales team will prepare a quotation.',
  steps: [
    { title: 'Send your request', body: 'Tell us what you need — the more detail, the faster we can quote.' },
    { title: 'We review it', body: 'Our sales and technical teams check your specification and volumes.' },
    { title: 'Receive your quotation', body: 'We confirm price, availability and lead time by email or phone.' },
    { title: 'Samples & approval', body: 'Where needed, we arrange samples for your line trials.' },
    { title: 'Production & delivery', body: 'Your order is produced, inspected and delivered.' },
  ],
  /** TODO: confirm a response-time commitment with the sales team before promising one. */
  responsePromise: null as string | null,
};

export const COUNTRIES = [
  'Pakistan', 'Afghanistan', 'Bahrain', 'Bangladesh', 'Kenya', 'Kuwait', 'Oman', 'Qatar', 'Saudi Arabia',
  'Sri Lanka', 'Tanzania', 'United Arab Emirates', 'United Kingdom', 'United States', 'Other',
];

export const PRODUCT_TYPES = [
  { value: 'bottles', label: 'PET bottles' },
  { value: 'preforms', label: 'PET preforms' },
  { value: 'both', label: 'Both' },
  { value: 'unsure', label: 'Not sure yet' },
] as const;

export const INDUSTRY_OPTIONS = INDUSTRIES.map((i) => ({ value: i.slug, label: i.name }));

export const NECK_OPTIONS = [
  ...Object.entries(NECK_FINISHES).map(([value, n]) => ({ value, label: n.label })),
  { value: 'other', label: 'Other / custom' },
  { value: 'unsure', label: 'Not sure' },
];

/** Uploads: technical drawings and specifications. */
export const UPLOAD = {
  maxBytes: 10 * 1024 * 1024,
  extensions: ['pdf', 'png', 'jpg', 'jpeg', 'dwg', 'dxf', 'step', 'stp'],
};
