/**
 * Original ecopack.com.pk content, carried over word for word (obvious typos corrected).
 * The redesign changes presentation only — edit wording here only with the company's approval.
 */
import type { StaticImageData } from 'next/image';
import bottles2 from '@/assets/ecopack/slides/bottles2.jpg';
import factory2 from '@/assets/ecopack/slides/factory2.jpg';
import preforms6 from '@/assets/ecopack/slides/preforms6.jpg';
import preformsHome from '@/assets/ecopack/slides/preforms_homepage.jpg';
import slider5 from '@/assets/ecopack/slides/slider5.jpg';
import teamPhoto from '@/assets/ecopack/slides/team.jpg';
import hussain from '@/assets/ecopack/team/hussain-jamil.jpg';
import ali from '@/assets/ecopack/team/muhammed-ali-adil.jpg';
import raza from '@/assets/ecopack/team/raza-chinoy.jpg';
import waqar from '@/assets/ecopack/team/shah-waqar-ahmed.jpg';
import shahan from '@/assets/ecopack/team/shahan-ali-jamil.jpg';
import zamir from '@/assets/ecopack/team/zamir-ul-hasan.jpg';
import { ROUTES } from './routes';

export const CONTENT_DATES = { published: '2017-05-21', modified: '2026-12-09' };

/* ---------- Hero slider (images from the company's Drive folder) ---------- */

export type Slide = { image: StaticImageData; alt: string; label: string; text: string };

export const SLIDES: Slide[] = [
  {
    image: preformsHome,
    alt: 'Coloured and clear PET preforms',
    label: 'Our customers',
    text: 'EcoPack supplies PET Preforms and Bottles to leading Multinational and National Companies within and outside Pakistan',
  },
  {
    image: bottles2,
    alt: 'PET bottles produced by EcoPack',
    label: 'Since 1993',
    text: 'EcoPack is consistently serving the customers since 1993 with modular increase in capacity aligning with the rapid growth of the market and establishing its position as one of the market leaders in the Industry',
  },
  {
    image: factory2,
    alt: 'EcoPack factory building and gardens at Hattar Industrial Estate',
    label: 'Our locations',
    text: 'EcoPack is strategically located in Hattar Industrial Estate, Khyber Pakhtunkhwa with offices in Rawalpindi, Lahore and Karachi effectively covering the whole of Pakistan market',
  },
  {
    image: preforms6,
    alt: 'PET preforms on the production line',
    label: 'Technology',
    text: 'EcoPack has the state of the art high speed European and Canadian Machinery for Preforms and Bottles manufacturing producing high quality products',
  },
  {
    image: teamPhoto,
    alt: 'The EcoPack team at the Hattar plant',
    label: 'Our people',
    text: 'EcoPack firmly believes that “You can have the best strategy and the best building in the world, but if you don’t have the hearts and minds of the people who work with you, none of it comes to life” (Renee West — Motivational Speaker).',
  },
  {
    image: slider5,
    alt: 'EcoPack PET products',
    label: 'Quality',
    text: 'EcoPack is known for its quality standards and has obtained ISO certifications and approvals from the Multinational companies to supply PET Preforms to many countries across the globe',
  },
];

/* ---------- About ---------- */

export const COMPANY_PROFILE = {
  summary:
    'EcoPack Limited is one of the leading manufacturers of high quality PET bottles and Preforms in Pakistan. It is the premier vendor for beverage and edible oil packaging for internationally renowned companies such as Coca Cola and Pepsi Cola as well as leading national companies like Qarshi Industries, Murree Brewery, Gourmet Cola and Punjab Oil Mills amongst numerous others.',
};

/** Figures quoted from the original Company Profile page. */
export const KEY_FACTS = [
  { value: '1993', label: 'Serving customers since' },
  { value: '300M+', label: 'Bottles per year production capacity' },
  { value: '400M+', label: 'Preforms per year production capacity' },
  { value: 'PSX', label: 'Listed on Pakistan Stock Exchange' },
];

/* ---------- Products ---------- */

export const PRODUCTS = [
  {
    title: 'PET Bottles',
    body: 'EcoPack has a complete range of bottles and preforms from 240 ml to 12 L Bottles.',
    href: ROUTES.petBottles,
    image: bottles2,
    alt: 'PET bottles',
    icon: 'bottle' as const,
  },
  {
    title: 'PET Preforms',
    body: 'EcoPack offers a wide range of Preforms for CSD, warm fill juices, water, Pharma, syrup, squashes, edible oil and various other application.',
    href: ROUTES.petPreforms,
    image: preforms6,
    alt: 'PET preforms',
    icon: 'preform' as const,
  },
];

/* ---------- Team (full biographies from the original team pages) ---------- */

export type TeamMember = { slug: string; name: string; role: string; photo: StaticImageData; bio: string };

export const TEAM: TeamMember[] = [
  {
    slug: 'hussain-jamil',
    name: 'Hussain Jamil',
    role: 'Chief Executive Officer',
    photo: hussain,
    bio: 'Hussain is the CEO of EcoPack Ltd and has over 40 years of business experience including running a private limited company in Karachi manufacturing flexible plastic packaging. He is the founder chairman and CEO of EcoPack since the company’s inception, and continues to strategically lead the company’s growth in key areas such as corporate relationship management, as well as new opportunities for product diversification in both domestic and regional markets.',
  },
  {
    slug: 'raza-chinoy',
    name: 'Raza Chinoy',
    role: 'Chief Operating Officer',
    photo: raza,
    bio: 'Raza joined EcoPack in 2006 as Director Marketing and became COO of the company in 2010. He has an MBA from the IBA (Institute of Business Administration), Karachi in Marketing and has over 22 years of professional experience. His experience includes working with Caltex Pakistan (Chevron) in the Sales & Marketing Department and ExxonMobil as the Country Manager – Automotive Lubricants. He has worked in Pakistan, Sri Lanka and Middle East and his primary experience has been managing sales operations, planning, budgeting, (ASP) advertising-sponsorships-promotions & training. Prior to joining EcoPack, Raza headed United Sales Limited – A Dawlance Group Company for Retail & Consumer Financing.',
  },
  {
    slug: 'shahan-ali-jamil',
    name: 'Shahan Ali Jamil',
    role: 'Chief Information Officer',
    photo: shahan,
    bio: 'Cross functional Business and Systems executive with a demonstrable history of enterprise level software development and implementation experience working with leading financial institutions in North America, Europe and Asia. He is skilled in client and project management, capital markets, treasury systems, risk management and software development. Product & design level achievements, including designing the first Swap Data Repository (SDR) at the Chicago Mercantile Exchange (CME) which in real-time reported 100% of the exchange’s OTC clearing business. Ground-level expertise includes transaction analysis, business valuations, strategy planning and IT risk management covering clients in the United States, Canada, UAE and Saudi Arabia. Bachelor of Science from Cornell University.',
  },
  {
    slug: 'zamir-ul-hasan',
    name: 'Zamir Ul Hasan',
    role: 'Director Commercial & Technical',
    photo: zamir,
    bio: 'Zamir joined EcoPack when the company was founded in 1992. He is a professional engineer from Mehran University of Engineering & Technology, with an experience of over 23 years in plastic product manufacturing. Zamir’s experience includes 4 years with the ‘white goods’ market leader of Pakistan “Dawlance” in the plastic molding department before joining EcoPack as Production Manager. He has a vast experience of Plastic products manufacturing and project execution, especially of PET bottles & Preforms.',
  },
  {
    slug: 'muhammed-ali-adil',
    name: 'Muhammed Ali Adil',
    role: 'Chief Financial Officer',
    photo: ali,
    bio: 'Experienced Finance professional with experience of 28+ years with Industrial and Financial sector organizations which includes KASB group and Prudential group. Extensive exposure of financial re-structuring and re-modelling of the debt structure. Formulating and driving strategies in varying circumstances. Expertise in setting up and leading a complete finance function including Strategy Development, Financial Planning, Decision Support, Treasury Management, Structuring Debt and Trading Lines, Cash Management, Tax Strategy, Financial and Management Reporting and Finance Operations. Strong Commercial acumen and track record of driving value creation. Sharp analytical skills and ability to work with complex problems. Strong external orientation and extensive experience in successfully driving outcomes with external stakeholders through relationship building and strategic influencing.',
  },
  {
    slug: 'shah-waqar-ahmed',
    name: 'Shah Waqar Ahmed',
    role: 'General Manager Human Resources and Administration',
    photo: waqar,
    bio: 'Shah Waqar is the General Manager Human Resources and Administration at EcoPack. After completing his MBA, Shah Waqar joined EcoPack in 2001. The scope of his work includes overseeing supply chain, administration and human resources. His core responsibilities include maintaining and enhancing the capability of the organization’s human resources by planning, implementing, and evaluating employee relations and the company’s human resource policies, programs, and practices.',
  },
];

/* ---------- CSR ---------- */

export const CSR = [
  {
    icon: 'prize' as const,
    text: 'EcoPack received the Pakistan Centre for Philanthropy Award for donations in 2008-9',
  },
  {
    icon: 'donation' as const,
    text: 'EcoPack regularly donates to renowned leading Pakistani philanthropic organizations such as Sindh Institute of Urology and Transplantation, Layton Rahmatulla Benevolent Trust, Shaukat Khanum Memorial Trust, the Kidney Center, Aman Foundation, The Citizens Foundation among others.',
  },
  {
    icon: 'strategy' as const,
    text: 'As part of its CSR strategy to give back to the community, EcoPack has embarked on a pilot program of ‘skill development’ by hiring engineering graduates and diploma holders from nearby engineering colleges and universities to train them in various production departments of the company’s manufacturing processes. By so doing EcoPack retains the best by giving them permanent employment and releasing others as trained skilled resource. This program is expanding and building on its continual success.',
  },
];

/* ---------- Contact ---------- */

export type Office = {
  title: string;
  address: string[];
  phones: string[];
  emails?: string[];
  primary?: boolean;
};

export const OFFICES: Office[] = [
  {
    title: 'Registered Office & Factory',
    address: ['112-113, Phase V, Hattar Industrial Estate,', 'Hattar, Haripur, Khyber Pakhtunkhwa'],
    phones: ['Tel: (0995) 617720-23, 614347', 'Fax: (0995) 617074'],
    emails: ['plant@ecopack.com.pk'],
    primary: true,
  },
  {
    title: 'Head Office (Islamabad)',
    address: ['Office No.18, Floor: 3-A, ZETA Mall, Main GT Road,', 'Islamabad.'],
    phones: ['Tel: (051) 8914098'],
  },
  {
    title: 'Corporate Office (Karachi)',
    address: ['Suite # 306, Clifton Diamond, Block-4, Clifton,', 'Karachi.'],
    phones: ['Tel: (021) 35291051, 35291052', 'Fax: (021) 35291053'],
  },
  {
    title: 'Sales Office (Lahore)',
    address: ['5, 1st Floor Al Hafeez View Gulberg III,', 'Lahore.'],
    phones: ['Tel: (042) 35782682 – 83', 'Mob: +92 331 5544245', 'Fax: (042) 35782681'],
    emails: ['sales@ecopack.com.pk'],
  },
];

/** Urdu office addresses, as published on the original site. */
export const OFFICES_UR: { title: string; lines: string[] }[] = [
  {
    title: 'ہیڈ آفس (اسلام آباد)',
    lines: ['آفس نمبر 18، منزل: 3A', 'زیٹا مال، مین جی ٹی روڈ، اسلام آباد', 'ٹیلی فون نمبر: (051) 8914098'],
  },
  {
    title: 'کارپوریٹ آفس',
    lines: ['سویٹ نمبر 306، تھرڈ فلور، کلفٹن ڈائمنڈ، بلاک 4، کلفٹن،', 'کراچی', 'ٹیلی فون نمبر: (021) 2-35291051', 'فیکس نمبر: (021) 35291053'],
  },
  {
    title: 'سیلز آفس (لاہور)',
    lines: ['سویٹ نمبر 14، سیکنڈ فلور، الحفیظ ویو، گلبرگ 3،', 'لاہور', 'ٹیلی فون نمبر: (042) 83-35782682', 'فیکس نمبر: (042) 35782681', 'ای میل: sales@ecopack.com.pk'],
  },
];

export const CAREERS = { text: 'Please email your CV at', email: 'career@ecopack.com.pk' };

export const CONTACT_PERSON = {
  name: 'Ali Abdullah',
  role: 'Company Secretary',
  email: 'inquiry@ecopack.com.pk',
  address: '112-113, Phase V, Hattar Industrial Estate, Hattar, Haripur, K.P.K',
  phone: 'Tel: (0995) 617720-23, & 614347 Fax: (0995) 617074',
};

/* ---------- Regulatory links (bottom of the original homepage) ---------- */

export const REGULATORY = {
  jamaPunji: 'https://jamapunji.pk/',
  secpServiceDesk: 'https://sdms.secp.gov.pk/',
};
