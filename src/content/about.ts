/**
 * About page content. Keyword notes: "PET bottle manufacturing in Pakistan", "PET bottle company",
 * "PET preform manufacturers in Pakistan".
 * VERIFY: milestone years and figures against the latest annual report before indexing.
 */
import type { IconName } from '@/components/Icon';
import { ROUTES } from './routes';

export const ABOUT_DATES = { published: '2026-12-08', modified: '2026-12-08' };

export const ABOUT = {
  meta: {
    title: 'About EcoPack — PET Packaging Manufacturer Since 1993',
    description:
      'EcoPack is a PET bottle and preform manufacturer in Pakistan, producing since 1993 and listed on the Pakistan Stock Exchange. Our history, facilities and approach.',
  },
  eyebrow: 'About EcoPack',
  title: 'Three decades of PET packaging manufacturing in Pakistan',
  intro:
    'EcoPack manufactures PET bottles and PET preforms for beverage, water, juice, edible oil and pharmaceutical brands. From our manufacturing plant in Hattar, we supply customers across Pakistan and in international markets.',
  overview: {
    title: 'Who we are',
    paragraphs: [
      'EcoPack began commercial production in 1993 and was listed on the stock exchange the following year — one of Pakistan’s early specialists in PET packaging. Today we make both halves of the PET packaging process: injection-moulded preforms and stretch-blow-moulded bottles.',
      'That two-stage approach lets us serve two kinds of customer. Brands with their own blowing lines buy our PET preforms; brands that want packaging ready to fill buy our finished PET bottles. Both are produced on equipment from leading manufacturers and checked from incoming resin to final shipment.',
    ],
  },
};

export type Milestone = { year: string; title: string; body: string; verify?: boolean };

/** Only dated, verifiable milestones. Add more from corporate records (with years) as they are confirmed. */
export const MILESTONES: Milestone[] = [
  { year: '1993', title: 'Commercial production begins', body: 'EcoPack starts manufacturing PET packaging in Pakistan.', verify: true },
  { year: '1994', title: 'Listed on the stock exchange', body: 'EcoPack becomes a publicly listed company.', verify: true },
  { year: 'Today', title: 'Serving Pakistan and international markets', body: 'PET bottles and preforms for leading national and multinational brands.' },
];

export const WHY_ECOPACK: { title: string; body: string; icon: IconName }[] = [
  { title: 'Experience', body: 'More than 30 years of PET packaging manufacturing.', icon: 'factory' },
  { title: 'Two-stage capability', body: 'Preforms and finished bottles under one roof.', icon: 'preform' },
  { title: 'Technology', body: 'Production lines built on equipment from leading global manufacturers.', icon: 'gauge' },
  { title: 'Quality', body: 'Checks from incoming resin through to final shipment.', icon: 'check-badge' },
  { title: 'Scale', body: 'Capacity to supply high-volume national and multinational brands.', icon: 'truck' },
  { title: 'Governance', body: 'A publicly listed company with transparent reporting.', icon: 'shield' },
];

/** Optional — rendered only when the company supplies its official wording. */
export const VISION_MISSION: { vision: string; mission: string } | null = null;

export const ABOUT_LINKS = [
  { title: 'Leadership', body: 'Our board of directors and management team.', href: ROUTES.leadership, icon: 'people' as IconName },
  { title: 'Investors', body: 'Financial reports, governance and announcements.', href: ROUTES.investors, icon: 'document' as IconName },
  { title: 'Careers', body: 'Training, development and current vacancies.', href: ROUTES.careers, icon: 'heart' as IconName },
];
