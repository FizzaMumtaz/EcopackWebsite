/**
 * Inner-page copy (products, awards and recognition, investor relations) and per-page metadata.
 * Product wording is the original text; short intros add the search phrases buyers use, without stuffing.
 */
import type { StaticImageData } from 'next/image';
import complianceCert from '@/assets/ecopack/certificates/compliance-certificate.jpg';
import creditRatingImg from '@/assets/ecopack/certificates/credit-rating.jpg';
import fssc from '@/assets/ecopack/certificates/fssc-fsms.jpg';
import halal from '@/assets/ecopack/certificates/halal.jpg';
import iso9001 from '@/assets/ecopack/certificates/iso-9001-qms.jpg';
import haripur from '@/assets/ecopack/memberships/haripur-chamber.jpg';
import karachi from '@/assets/ecopack/memberships/karachi-chamber.jpg';
import pajcci from '@/assets/ecopack/memberships/pajcci.jpg';
import ppma from '@/assets/ecopack/memberships/ppma.jpg';
import sarhad from '@/assets/ecopack/memberships/sarhad-chamber.jpg';
import csd from '@/assets/ecopack/products/csd-bottles.jpg';
import large from '@/assets/ecopack/products/large-bottles.jpg';
import pharma from '@/assets/ecopack/products/pharma-bottles.jpg';
import syrup from '@/assets/ecopack/products/syrup-bottles.jpg';
import water from '@/assets/ecopack/products/water-bottles.jpg';
import type { L } from './i18n';

/* ---------- PET bottles ---------- */

export const BOTTLES_INTRO: L = {
  en: 'EcoPack is a PET bottle supplier to leading beverage, mineral water, edible oil and pharmaceutical brands across Pakistan. Our PET bottle production covers sizes from 240 ml to 12 L — including popular 250 ml, 500 ml and 1000 ml PET bottles — delivered in bulk from our Hattar plant to customers in Karachi, Lahore, Islamabad and beyond.',
  ur: 'پیٹ (PET) یعنی پولی ایتھیلین ٹیرفتھیلیٹ سے بنی بوتلیں ہلکی، شفاف اور نہ ٹوٹنے والی ہوتی ہیں۔ ایکوپیک پاکستان بھر میں مشروبات، منرل واٹر، خوردنی تیل اور ادویات کے معروف برانڈز کو پیٹ بوتلیں فراہم کرتا ہے۔ ہماری پیداوار 240 ملی لیٹر سے 12 لیٹر تک کے سائز پر مشتمل ہے — جن میں 250 ملی لیٹر، 500 ملی لیٹر اور 1000 ملی لیٹر کی مقبول بوتلیں شامل ہیں — جو حطار پلانٹ سے کراچی، لاہور، اسلام آباد اور ملک بھر میں بڑی مقدار میں فراہم کی جاتی ہیں۔',
};

/** `focus` is a CSS object-position for photos whose subject sits off-centre. */
export type ProductSection = { id: string; title: L; body: L[]; image: StaticImageData; alt: L; sizes?: string; focus?: string };

export const BOTTLE_SECTIONS: ProductSection[] = [
  {
    id: 'carbonated-soft-drink-bottles',
    title: { en: 'Carbonated Soft Drink Bottles', ur: 'کاربونیٹڈ سافٹ ڈرنک بوتلیں' },
    body: [
      {
        en: 'EcoPack has a complete range of bottles and Preforms from 250 ml to 2.25 L and meets the major share of the outsourced bottles supply to the carbonated soft drink industry.',
        ur: 'ایکوپیک کے پاس 250 ملی لیٹر سے 2.25 لیٹر تک بوتلوں اور پریفارمز کی مکمل رینج ہے، اور کاربونیٹڈ سافٹ ڈرنک کی صنعت کو بیرونی ذرائع سے فراہم کی جانے والی بوتلوں کا بڑا حصہ ایکوپیک فراہم کرتا ہے۔',
      },
    ],
    image: csd,
    alt: { en: 'Carbonated soft drink PET bottles', ur: 'کاربونیٹڈ سافٹ ڈرنک کی پیٹ بوتلیں' },
    sizes: '250 ml – 2.25 L',
  },
  {
    id: 'syrup-squashes-and-other-bottles',
    title: { en: 'Syrup, Squashes and Other Bottles', ur: 'سیرپ، اسکواشز اور دیگر بوتلیں' },
    body: [
      {
        en: 'EcoPack offers a wide range of bottles and Preforms from 240 ml to 2.0 L for Red Syrup, squashes, vinegar & various other products.',
        ur: 'ایکوپیک ریڈ سیرپ، اسکواشز، سرکہ اور دیگر مصنوعات کے لیے 240 ملی لیٹر سے 2.0 لیٹر تک بوتلوں اور پریفارمز کی وسیع رینج پیش کرتا ہے۔',
      },
    ],
    image: syrup,
    alt: { en: 'PET bottles for syrups and squashes', ur: 'سیرپ اور اسکواشز کی پیٹ بوتلیں' },
    sizes: '240 ml – 2.0 L',
  },
  {
    id: 'mineral-water-bottles',
    title: { en: 'Mineral Water Bottles', ur: 'منرل واٹر بوتلیں' },
    body: [
      {
        en: 'EcoPack supplies light weight PET water bottles to reputed mineral water companies like Murree Sparkles, Qarshi, Springley and many others. The size of bottles ranges from 0.5 L to 12 L.',
        ur: 'ایکوپیک مری اسپارکلز، قرشی، اسپرنگلی اور دیگر کئی معروف کمپنیوں کو ہلکی پھلکی منرل واٹر بوتلیں فراہم کرتا ہے۔ بوتلوں کا سائز 0.5 لیٹر سے 12 لیٹر تک ہے۔',
      },
    ],
    image: water,
    alt: { en: 'PET mineral water bottles', ur: 'منرل واٹر کی پیٹ بوتلیں' },
    sizes: '0.5 L – 12 L',
  },
  {
    id: 'large-pet-bottles',
    title: { en: 'Large PET Bottles', ur: 'بڑی پیٹ بوتلیں' },
    body: [
      {
        en: 'EcoPack has invested in state of the art plant to manufacture high quality large pack bottles to meet the requirement of customers for Edible Oil, drinking water, syrups, Juices and other food & sanitizing / cleaning liquid. We supply these bottles to various renowned brands of Pakistan.',
        ur: 'ایکوپیک نے خوردنی تیل، پینے کے پانی، سیرپ، جوس اور دیگر غذائی اور صفائی کے مائعات کے لیے اعلیٰ معیار کی بڑی بوتلیں بنانے کے لیے جدید پلانٹ میں سرمایہ کاری کی ہے۔ ہم یہ بوتلیں پاکستان کے مختلف معروف برانڈز کو فراہم کرتے ہیں۔',
      },
    ],
    image: large,
    alt: { en: 'Large PET bottles for edible oil and drinking water', ur: 'خوردنی تیل اور پینے کے پانی کی بڑی پیٹ بوتلیں' },
  },
  {
    id: 'pharma-bottles',
    title: { en: 'Pharma Bottles', ur: 'فارما بوتلیں' },
    body: [
      {
        en: 'EcoPack also supplies bottles for various pharmaceutical applications tailored to meet the specific needs of our customers.',
        ur: 'ایکوپیک ادویات کی مختلف ضروریات کے لیے بھی بوتلیں فراہم کرتا ہے، جو ہمارے کسٹمرز کی مخصوص ضروریات کے مطابق تیار کی جاتی ہیں۔',
      },
    ],
    image: pharma,
    // Stock photo (Unsplash License, free for commercial use), cropped clear of brand marks and toned to
    // match the other product photos: unsplash.com/photos/HTttz00wkzU
    alt: { en: 'Amber plastic pharmaceutical bottles', ur: 'ادویات کی امبر پلاسٹک بوتلیں' },
  },
];

/* ---------- PET preforms ---------- */

export const PREFORMS_COPY = {
  title: { en: 'Preforms', ur: 'پریفارمز' },
  intro: {
    en: 'EcoPack supplies a complete range of preforms for CSD, warm fill juices, mineral water, Pharma, syrup, squashes, edible oil and various other applications listed below.',
    ur: 'ایکوپیک سی ایس ڈی، وارم فِل جوس، منرل واٹر، فارما، سیرپ، اسکواشز، خوردنی تیل اور دیگر استعمالات کے لیے پریفارمز کی مکمل رینج فراہم کرتا ہے، جن کی تفصیل نیچے دی گئی ہے۔',
  },
  lead: {
    en: 'As one of the leading PET bottle preform manufacturers in Pakistan, EcoPack produces preforms on high-speed Husky systems — the first stage of the two-stage PET bottle manufacturing process, where each preform is later blown into a finished bottle.',
    ur: 'پاکستان میں پیٹ بوتل پریفارمز بنانے والے نمایاں اداروں میں سے ایک کے طور پر ایکوپیک تیز رفتار ہسکی سسٹمز پر پریفارمز تیار کرتا ہے۔ یہ بوتل سازی کے دو مرحلہ جاتی عمل کا پہلا مرحلہ ہے، جس کے بعد ہر پریفارم کو بلو کر کے مکمل بوتل بنایا جاتا ہے۔',
  },
  weight: { en: 'Preform Weight', ur: 'پریفارم کا وزن' },
  neck: { en: 'Neck Size', ur: 'گردن کا سائز' },
  application: { en: 'Application / Bottle Size', ur: 'استعمال / بوتل کا سائز' },
  filter: { en: 'Filter by neck size', ur: 'گردن کے سائز سے چھانٹیں' },
  all: { en: 'All', ur: 'تمام' },
  count: { en: 'preforms shown', ur: 'پریفارمز' },
} satisfies Record<string, L>;

/* ---------- Awards and recognition ---------- */

export type Certificate = { image: StaticImageData; title: L };

export const QUALITY_CERTIFICATES: Certificate[] = [
  { image: iso9001, title: { en: 'ISO 9001 Quality Management System certificate', ur: 'آئی ایس او 9001 کوالٹی مینجمنٹ سسٹم سرٹیفکیٹ' } },
  { image: fssc, title: { en: 'Food Safety Management System certificate', ur: 'فوڈ سیفٹی مینجمنٹ سسٹم سرٹیفکیٹ' } },
  { image: halal, title: { en: 'Certification of Halal Products', ur: 'حلال مصنوعات کا سرٹیفکیٹ' } },
];

export const QUALITY_INTRO: L = {
  en: 'Quality is built into every PET bottle and preform we make. EcoPack’s systems are independently certified for quality management, food safety and halal compliance.',
  ur: 'ہماری ہر پیٹ بوتل اور پریفارم میں معیار شامل ہے۔ ایکوپیک کے نظام کوالٹی مینجمنٹ، فوڈ سیفٹی اور حلال تقاضوں کے لیے آزادانہ طور پر تصدیق شدہ ہیں۔',
};

export const CREDIT_RATING = {
  heading: { en: 'Final Press Release', ur: 'حتمی پریس ریلیز' },
  image: creditRatingImg,
  alt: { en: 'Credit rating press release for EcoPack Limited', ur: 'ایکوپیک لمیٹڈ کی کریڈٹ ریٹنگ پریس ریلیز' },
};

export const MEMBERSHIPS: Certificate[] = [
  { image: sarhad, title: { en: 'Sarhad Chamber of Commerce, Peshawar', ur: 'سرحد چیمبر آف کامرس، پشاور' } },
  { image: haripur, title: { en: 'Haripur Chamber of Commerce', ur: 'ہری پور چیمبر آف کامرس' } },
  { image: karachi, title: { en: 'Karachi Chamber of Commerce', ur: 'کراچی چیمبر آف کامرس' } },
  { image: ppma, title: { en: 'Pakistan Plastic Manufacturers Association', ur: 'پاکستان پلاسٹک مینوفیکچررز ایسوسی ایشن' } },
  { image: pajcci, title: { en: 'Pakistan-Afghanistan Joint Chamber of Commerce and Industry', ur: 'پاکستان افغانستان مشترکہ چیمبر آف کامرس اینڈ انڈسٹری' } },
];

export const MEMBERSHIPS_TITLE: L = { en: 'Membership Certificates', ur: 'ممبرشپ سرٹیفکیٹس' };

/* ---------- Investor relations ---------- */

export const COMPLIANCE_CERTIFICATE = {
  image: complianceCert,
  alt: { en: 'Statement of compliance certificate', ur: 'تعمیل کا سرٹیفکیٹ' },
};

export const INVESTOR = {
  title: { en: 'Investor Relations', ur: 'سرمایہ کاروں سے تعلقات' },
  tabs: {
    overview: { en: 'Overview', ur: 'جائزہ' },
    notices: { en: 'Notices', ur: 'نوٹسز' },
    announcements: { en: 'Announcements', ur: 'اعلانات' },
    cbs: { en: 'CBS', ur: 'سی بی ایس' },
    compliance: { en: 'Compliance Certificate', ur: 'تعمیل سرٹیفکیٹ' },
    agm: { en: '35th AGM', ur: '35واں سالانہ اجلاس' },
  },
  quick: {
    financials: { en: 'Financials', ur: 'مالیات' },
    glance: { en: 'Six Year Glance', ur: 'چھ سالہ جھلک' },
    unclaimed: { en: 'Un-Claimed Dividend', ur: 'غیر وصول شدہ منافع' },
  },
  facts: {
    regNo: { en: 'Company registration number', ur: 'کمپنی کا رجسٹریشن نمبر' },
    ntn: { en: 'National tax number', ur: 'قومی ٹیکس نمبر' },
    secp: { en: 'SECP investor complaint section', ur: 'ایس ای سی پی کا انویسٹر شکایات سیکشن' },
    symbol: { en: 'Symbol assigned by the stock exchange', ur: 'اسٹاک ایکسچینج کی طرف سے تفویض کردہ علامت' },
    psx: { en: 'Pakistan Stock Exchange', ur: 'پاکستان اسٹاک ایکسچینج' },
  },
  ratiosTitle: { en: 'Important Ratios', ur: 'اہم تناسب' },
  ratios: [
    { label: { en: 'Earnings per share', ur: 'آمدنی فی حصص' }, y2026: 'Rs. 8.60', y2025: 'Rs. 7.04' },
    { label: { en: 'Breakup value per share', ur: 'بریک اپ ویلیو فی حصص' }, y2026: 'Rs. 41.25', y2025: 'Rs. 34.54' },
    { label: { en: 'Price to earning ratio', ur: 'قیمت اور آمدنی کا تناسب' }, y2026: '6.81', y2025: '9.42' },
  ],
  grievances: { en: 'Investor Grievances', ur: 'سرمایہ کاروں کی شکایات' },
  grievanceContact: { en: 'Ali Abdullah (Company Secretary)', ur: 'علی عبداللہ (کمپنی سیکریٹری)' },
  creditTitle: { en: 'Credit Rating of the Company', ur: 'کمپنی کی کریڈٹ ریٹنگ' },
  shareholding: {
    title: { en: 'Pattern of Shareholding', ur: 'شیئر ہولڈنگ کا پیٹرن' },
    serial: { en: 'Serial No.', ur: 'نمبر شمار' },
    holders: { en: 'No. of Shareholders', ur: 'شیئر ہولڈرز کی تعداد' },
    range: { en: 'Shareholding', ur: 'شیئر ہولڈنگ' },
    shares: { en: 'Total Shares Held', ur: 'کل شیئرز' },
    percent: { en: 'Percentage', ur: 'فیصد' },
    total: { en: 'Total', ur: 'کل' },
    freeFloat: { en: 'Free float (CDC non-free-float summary)', ur: 'فری فلوٹ (سی ڈی سی سمری)' },
    to: { en: 'to', ur: 'تا' },
  },
  noDocument: { en: 'Published as a notice; no document attached.', ur: 'بطور نوٹس شائع؛ کوئی دستاویز منسلک نہیں۔' },
} as const;

/* ---------- Page titles and descriptions (SEO) ---------- */

export type PageMeta = { title: L; description: L };

export const META = {
  home: {
    title: { en: 'EcoPack Limited — PET Bottle & Preform Manufacturers in Pakistan', ur: 'ایکوپیک لمیٹڈ — پاکستان میں پیٹ بوتلیں اور پریفارمز بنانے والے' },
    description: {
      en: 'EcoPack Limited is one of the leading PET bottle manufacturers in Pakistan, supplying PET bottles and preforms from 240 ml to 12 L to beverage, water and edible oil brands since 1993.',
      ur: 'ایکوپیک لمیٹڈ پاکستان میں پیٹ بوتلیں اور پریفارمز بنانے والا معروف ادارہ ہے جو 1993 سے مشروبات، پانی اور خوردنی تیل کے برانڈز کو 240 ملی لیٹر سے 12 لیٹر تک کی بوتلیں فراہم کر رہا ہے۔',
    },
  },
  visionMission: {
    title: { en: 'Vision & Mission Statement', ur: 'وژن اور مشن' },
    description: {
      en: 'The vision, mission and quality policy of EcoPack Limited, a trusted leader in PET bottle and preform packaging in Pakistan.',
      ur: 'ایکوپیک لمیٹڈ کا وژن، مشن اور ضابطۂ معیار۔',
    },
  },
  companyProfile: {
    title: { en: 'Company Profile', ur: 'کمپنی پروفائل' },
    description: {
      en: 'EcoPack Limited, PSX-listed PET bottle supplier in Pakistan: over 300 million bottles and 400 million preforms a year from the Hattar Industrial Estate plant.',
      ur: 'ایکوپیک لمیٹڈ: حطار انڈسٹریل اسٹیٹ پلانٹ سے سالانہ 300 ملین سے زائد بوتلیں اور 400 ملین پریفارمز۔',
    },
  },
  governance: {
    title: { en: 'Corporate Governance & Company Information', ur: 'کارپوریٹ گورننس اور کمپنی کی معلومات' },
    description: {
      en: 'Board of Directors, Audit and HR & Remuneration Committees, bankers, auditors, legal advisor and share registrar of EcoPack Limited.',
      ur: 'ایکوپیک لمیٹڈ کا بورڈ آف ڈائریکٹرز، کمیٹیاں، بینکرز، آڈیٹرز، قانونی مشیر اور شیئر رجسٹرار۔',
    },
  },
  directors: {
    title: { en: 'Directors’ Profiles', ur: 'ڈائریکٹرز کی پروفائل' },
    description: {
      en: 'Profiles of the Board of Directors of EcoPack Limited, Pakistan’s PET bottle and preform manufacturer.',
      ur: 'ایکوپیک لمیٹڈ کے بورڈ آف ڈائریکٹرز کا تعارف۔',
    },
  },
  investors: {
    title: { en: 'Investor Relations and Information', ur: 'سرمایہ کاروں سے تعلقات اور معلومات' },
    description: {
      en: 'EcoPack Limited (PSX: ECOP) investor information: notices, announcements, AGM documents, corporate briefing sessions, key ratios and pattern of shareholding.',
      ur: 'ایکوپیک لمیٹڈ (PSX: ECOP) کے سرمایہ کاروں کے لیے نوٹسز، اعلانات، سالانہ اجلاس کی دستاویزات، اہم تناسب اور شیئر ہولڈنگ کا پیٹرن۔',
    },
  },
  bottles: {
    title: { en: 'PET Bottles — Water, CSD, Syrup, Edible Oil & Pharma', ur: 'پیٹ بوتلیں — پانی، سافٹ ڈرنک، سیرپ، خوردنی تیل اور فارما' },
    description: {
      en: 'PET bottles from 240 ml to 12 L by EcoPack, a leading PET bottle manufacturer in Pakistan: 500 ml and 1000 ml water bottles, CSD, syrup, large and pharma bottles.',
      ur: 'ایکوپیک کی 240 ملی لیٹر سے 12 لیٹر تک کی پیٹ بوتلیں: پانی، سافٹ ڈرنک، سیرپ، بڑی اور فارما بوتلیں۔',
    },
  },
  preforms: {
    title: { en: 'PET Preforms — Sizes, Weights & Neck Finishes', ur: 'پیٹ پریفارمز — سائز، وزن اور گردن' },
    description: {
      en: 'EcoPack PET bottle preforms from 13.8 gm to 230 gm with PCO 1881, PCO 1816, 30/25, 47, 48 and 53 mm necks for water, CSD, juice, oil and large bottles.',
      ur: 'ایکوپیک کے 13.8 گرام سے 230 گرام تک کے پیٹ پریفارمز، مختلف گردن کے سائز کے ساتھ۔',
    },
  },
  financialReports: {
    title: { en: 'Financial Reports', ur: 'مالیاتی رپورٹس' },
    description: {
      en: 'Annual, half-year and quarterly financial reports of EcoPack Limited from 2004 to date.',
      ur: 'ایکوپیک لمیٹڈ کی 2004 سے اب تک کی سالانہ، ششماہی اور سہ ماہی مالیاتی رپورٹس۔',
    },
  },
  quality: {
    title: { en: 'Quality Assurance', ur: 'کوالٹی اشورنس' },
    description: {
      en: 'EcoPack’s ISO 9001, food safety and halal certifications for PET bottle and preform production.',
      ur: 'ایکوپیک کے آئی ایس او 9001، فوڈ سیفٹی اور حلال سرٹیفکیٹس۔',
    },
  },
  credit: {
    title: { en: 'Credit Rating', ur: 'کریڈٹ ریٹنگ' },
    description: { en: 'Credit rating press release for EcoPack Limited.', ur: 'ایکوپیک لمیٹڈ کی کریڈٹ ریٹنگ پریس ریلیز۔' },
  },
  memberships: {
    title: { en: 'Memberships', ur: 'ممبرشپ' },
    description: {
      en: 'EcoPack Limited’s memberships of chambers of commerce and the Pakistan Plastic Manufacturers Association.',
      ur: 'ایوان ہائے تجارت اور پاکستان پلاسٹک مینوفیکچررز ایسوسی ایشن میں ایکوپیک لمیٹڈ کی رکنیت۔',
    },
  },
  sitemap: {
    title: { en: 'Sitemap', ur: 'سائٹ میپ' },
    description: { en: 'All pages of the EcoPack Limited website.', ur: 'ایکوپیک لمیٹڈ کی ویب سائٹ کے تمام صفحات۔' },
  },
} satisfies Record<string, PageMeta>;
