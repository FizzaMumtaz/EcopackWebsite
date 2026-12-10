/**
 * Homepage and team content from the original ecopack.com.pk, in English and Urdu.
 * English: original wording, with light edits to work in search phrases people use (no stuffing).
 * Urdu: the original Urdu homepage where it existed; everything else translated — native review advised.
 */
import type { StaticImageData } from 'next/image';
import logoPepsi from '@/assets/ecopack/clients/pepsi.svg';
import logoMurreeBrewery from '@/assets/ecopack/clients/murree-brewery.png';
import logoUnilever from '@/assets/ecopack/clients/unilever.png';
import logoGourmet from '@/assets/ecopack/clients/gourmet.webp';
import logoQarshi from '@/assets/ecopack/clients/qarshi.png';
import logoPurifine from '@/assets/ecopack/clients/purifine.png';
import logoPunjabOilMills from '@/assets/ecopack/clients/punjab-oil-mills.png';
import logoCanolive from '@/assets/ecopack/clients/canolive.png';
import logoGai from '@/assets/ecopack/clients/gai.png';
import logoHoor from '@/assets/ecopack/clients/hoor.png';
import logoTops from '@/assets/ecopack/clients/tops.webp';
import logoMurreeSparkletts from '@/assets/ecopack/clients/murree-sparkletts.webp';
import logoQuice from '@/assets/ecopack/clients/quice.png';
import logoShama from '@/assets/ecopack/clients/shama.png';
import logoAsia from '@/assets/ecopack/clients/asia.png';
import logoHusky from '@/assets/ecopack/clients/husky.svg';
import logoKrones from '@/assets/ecopack/clients/krones.svg';
import logoSidel from '@/assets/ecopack/clients/sidel.png';
import logoAreej from '@/assets/ecopack/clients/areej.png';
import logoHamdard from '@/assets/ecopack/clients/hamdard.svg';
import logoNovatex from '@/assets/ecopack/clients/novatex.svg';
import logoRenner from '@/assets/ecopack/clients/renner.png';
import logoGardnerDenver from '@/assets/ecopack/clients/gardner-denver.png';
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
import type { L } from './i18n';
import { ROUTES, type TeamSlug } from './routes';

export const CONTENT_DATES = { published: '2017-05-21', modified: '2026-12-09' };

/* ---------- Hero slider ---------- */

export type Slide = { image: StaticImageData; alt: L; text: L };

export const SLIDES: Slide[] = [
  {
    image: preformsHome,
    alt: { en: 'Coloured and clear PET preforms', ur: 'رنگین اور شفاف پیٹ پریفارمز' },
    text: {
      en: 'EcoPack supplies PET Preforms and Bottles to leading Multinational and National Companies within and outside Pakistan',
      ur: 'ایکوپیک پاکستان کے اندر اور باہر معروف ملکی اور غیر ملکی کمپنیوں کو PET Preforms اور PET Bottles فراہم کرتا ہے۔',
    },
  },
  {
    image: bottles2,
    alt: { en: 'PET bottles produced by EcoPack', ur: 'ایکوپیک کی تیار کردہ پیٹ بوتلیں' },
    text: {
      en: 'EcoPack is consistently serving the customers since 1993 with modular increase in capacity aligning with the rapid growth of the market and establishing its position as one of the market leaders in the Industry',
      ur: 'ایکوپیک 1993 سے مسلسل اپنے کسٹمرز کی خدمت کر رہا ہے۔ بڑھتی ہوئی مارکیٹ کے ساتھ اپنی پیداواری صلاحیت بڑھاتے ہوئے ایکوپیک نے صنعت میں ایک نمایاں مقام بنایا ہے۔',
    },
  },
  {
    image: factory2,
    alt: { en: 'EcoPack factory building and gardens at Hattar Industrial Estate', ur: 'حطار انڈسٹریل اسٹیٹ میں ایکوپیک کی فیکٹری' },
    text: {
      en: 'EcoPack is strategically located in Hattar Industrial Estate, Khyber Pakhtunkhwa with offices in Islamabad, Lahore and Karachi effectively covering the whole of Pakistan market',
      ur: 'جغرافیائی اعتبار سے ایکوپیک حطار انڈسٹریل اسٹیٹ، خیبر پختونخوا میں واقع ہے۔ دیگر دفاتر اسلام آباد، لاہور اور کراچی میں ہیں جہاں سے پورے پاکستان تک رسائی ممکن ہوتی ہے۔',
    },
  },
  {
    image: preforms6,
    alt: { en: 'PET preforms on the production line', ur: 'پروڈکشن لائن پر پیٹ پریفارمز' },
    text: {
      en: 'EcoPack has the state of the art high speed European and Canadian Machinery for Preforms and Bottles manufacturing producing high quality products',
      ur: 'ایکوپیک کے پاس یورپ اور کینیڈا کی جدید تیز رفتار مشینری ہے جس پر اعلیٰ معیار کی PET Preforms اور PET Bottles تیار ہوتی ہیں۔',
    },
  },
  {
    image: teamPhoto,
    alt: { en: 'The EcoPack team at the Hattar plant', ur: 'حطار پلانٹ میں ایکوپیک کی ٹیم' },
    text: {
      en: 'EcoPack firmly believes that “You can have the best strategy and the best building in the world, but if you don’t have the hearts and minds of the people who work with you, none of it comes to life” (Renee West — Motivational Speaker).',
      ur: 'ایکوپیک اس فلسفے پر یقین رکھتا ہے کہ بہترین حکمتِ عملی اور بہترین عمارت کے باوجود کوئی سنگِ میل اس وقت تک عبور نہیں ہو سکتا جب تک ساتھ کام کرنے والوں کے دل اور ذہن ساتھ نہ ہوں۔',
    },
  },
  {
    image: slider5,
    alt: { en: 'EcoPack PET products', ur: 'ایکوپیک کی پیٹ مصنوعات' },
    text: {
      en: 'EcoPack is known for its quality standards and has obtained ISO certifications and approvals from the Multinational companies to supply PET Preforms to many countries across the globe',
      ur: 'ایکوپیک اپنے معیار کے لیے جانا جاتا ہے۔ ایکوپیک کے پاس دنیا بھر میں PET Preforms فراہم کرنے کے لیے ISO سرٹیفیکیشن اور بین الاقوامی کمپنیوں کی منظوریاں ہیں۔',
    },
  },
];

/* ---------- About ---------- */

export const ABOUT = {
  eyebrow: { en: 'About Us', ur: 'ہمارے بارے میں' },
  title: { en: 'Company Profile', ur: 'کمپنی پروفائل' },
  summary: {
    en: 'EcoPack Limited is one of the leading PET bottle manufacturers in Pakistan, producing high quality PET bottles and preforms. It is the premier vendor for beverage and edible oil packaging for internationally renowned companies such as Coca Cola and Pepsi Cola as well as leading national companies like Qarshi Industries, Murree Brewery, Gourmet Cola and Punjab Oil Mills amongst numerous others.',
    ur: 'ایکوپیک لمیٹڈ اعلیٰ معیار کی PET بوتلیں اور پریفارمز بنانے والا ایک معروف پاکستانی ادارہ ہے۔ ایکوپیک دنیا کے نامور مشروبات ساز اداروں جن میں کوکا کولا اور پیپسی کولا شامل ہیں، اور نامور قومی اداروں جیسے قرشی انڈسٹریز، مری بریوری، گورمے کولا اور پنجاب آئل ملز کو اپنی اعلیٰ معیاری مصنوعات فراہم کرتا ہے۔',
  },
} satisfies Record<string, L>;

/** Figures quoted from the original Company Profile page. */
export const KEY_FACTS: { value: number; suffix: string; label: L }[] = [
  { value: 1993, suffix: '', label: { en: 'Serving customers since', ur: 'سے کسٹمرز کی خدمت میں' } },
  { value: 300, suffix: 'M+', label: { en: 'PET bottles a year', ur: 'پیٹ بوتلیں سالانہ' } },
  { value: 400, suffix: 'M+', label: { en: 'PET preforms a year', ur: 'پیٹ پریفارمز سالانہ' } },
  { value: 4, suffix: '', label: { en: 'Plant and offices across Pakistan', ur: 'پاکستان بھر میں پلانٹ اور دفاتر' } },
];

/* ---------- Products ---------- */

export const PRODUCTS_HEADING: L = { en: 'Our Products', ur: 'ہماری پراڈکٹس' };

export const PRODUCTS = [
  {
    key: 'bottles',
    title: { en: 'PET Bottles', ur: 'PET Bottles' },
    body: {
      en: 'EcoPack has a complete range of PET plastic bottles and preforms, from 240 ml to 12 L bottles.',
      ur: 'ایکوپیک کے پاس 240ml سے 12L تک بوتلیں بنانے کی مکمل رینج ہے۔',
    },
    href: ROUTES.petBottles,
    image: bottles2,
  },
  {
    key: 'preforms',
    title: { en: 'PET Preforms', ur: 'PET Preforms' },
    body: {
      en: 'EcoPack offers a wide range of PET bottle preforms for CSD, warm fill juices, water, Pharma, syrup, squashes, edible oil and various other applications.',
      ur: 'ایکوپیک کے پاس سی ایس ڈی، وارم فِل جوس، پانی، فارما، سیرپ، اسکواشز اور خوردنی تیل کی بوتلوں کے لیے PET Preforms کی وسیع رینج ہے۔',
    },
    href: ROUTES.petPreforms,
    image: preforms6,
  },
] as const;

/* ---------- Team (full biographies from the original team pages) ---------- */

export type TeamMember = { slug: TeamSlug; name: L; role: L; photo: StaticImageData; excerpt: L; bio: L[] };

export const TEAM_HEADING: L = { en: 'Our Team', ur: 'ہماری ٹیم' };

export const TEAM: TeamMember[] = [
  {
    slug: 'hussain-jamil',
    name: { en: 'Hussain Jamil', ur: 'حسین جمیل' },
    role: { en: 'Chief Executive Officer', ur: 'چیف ایگزیکٹو آفیسر' },
    photo: hussain,
    excerpt: {
      en: 'Hussain is the CEO of EcoPack Ltd and has over 40 years of business experience…',
      ur: 'حسین ایکوپیک لمیٹڈ کے سی ای او ہیں اور ان کا تجربہ 40 سال سے زائد عرصے پر محیط ہے…',
    },
    bio: [
      {
        en: 'Hussain is the CEO of EcoPack Ltd and has over 40 years of business experience including running a private limited company in Karachi manufacturing flexible plastic packaging. He is the founder chairman and CEO of EcoPack since the company’s inception, and continues to strategically lead the company’s growth in key areas such as corporate relationship management, as well as new opportunities for product diversification in both domestic and regional markets.',
        ur: 'حسین ایکوپیک لمیٹڈ کے سی ای او ہیں اور انہیں کاروبار کا 40 سال سے زائد تجربہ حاصل ہے، جس میں کراچی میں لچکدار پلاسٹک پیکجنگ بنانے والی ایک پرائیویٹ لمیٹڈ کمپنی چلانا بھی شامل ہے۔ وہ کمپنی کے آغاز سے ہی ایکوپیک کے بانی چیئرمین اور سی ای او ہیں، اور کارپوریٹ تعلقات کے انتظام کے ساتھ ساتھ ملکی اور علاقائی منڈیوں میں مصنوعات کے تنوع کے نئے مواقع جیسے اہم شعبوں میں کمپنی کی ترقی کی حکمتِ عملی کی قیادت کر رہے ہیں۔',
      },
    ],
  },
  {
    slug: 'raza-chinoy',
    name: { en: 'Raza Chinoy', ur: 'رضا چنائے' },
    role: { en: 'Chief Operating Officer', ur: 'چیف آپریٹنگ آفیسر' },
    photo: raza,
    excerpt: {
      en: 'Raza joined EcoPack in 2006 as Director Marketing and became COO of the company in 2010…',
      ur: 'رضا 2006 سے ایکوپیک سے منسلک ہیں، پہلے ڈائریکٹر مارکیٹنگ اور پھر سی او او کے عہدے پر فائز ہوئے…',
    },
    bio: [
      {
        en: 'Raza joined EcoPack in 2006 as Director Marketing and became COO of the company in 2010. He has an MBA from the IBA (Institute of Business Administration), Karachi in Marketing and has over 22 years of professional experience. His experience includes working with Caltex Pakistan (Chevron) in the Sales & Marketing Department and ExxonMobil as the Country Manager – Automotive Lubricants. He has worked in Pakistan, Sri Lanka and Middle East and his primary experience has been managing sales operations, planning, budgeting, (ASP) advertising-sponsorships-promotions & training. Prior to joining EcoPack, Raza headed United Sales Limited – A Dawlance Group Company for Retail & Consumer Financing.',
        ur: 'رضا نے 2006 میں بطور ڈائریکٹر مارکیٹنگ ایکوپیک میں شمولیت اختیار کی اور 2010 میں کمپنی کے سی او او بنے۔ انہوں نے آئی بی اے (انسٹیٹیوٹ آف بزنس ایڈمنسٹریشن) کراچی سے مارکیٹنگ میں ایم بی اے کیا ہے اور انہیں 22 سال سے زائد کا پیشہ ورانہ تجربہ حاصل ہے۔ ان کے تجربے میں کالٹیکس پاکستان (شیورون) کے سیلز اور مارکیٹنگ ڈیپارٹمنٹ اور ایکسون موبل میں بطور کنٹری منیجر – آٹوموٹیو لبریکنٹس کام شامل ہے۔ انہوں نے پاکستان، سری لنکا اور مشرقِ وسطیٰ میں کام کیا ہے اور ان کا بنیادی تجربہ سیلز آپریشنز، منصوبہ بندی، بجٹ سازی، اشتہارات، اسپانسرشپ، پروموشن اور تربیت کے انتظام میں ہے۔ ایکوپیک سے پہلے رضا یونائیٹڈ سیلز لمیٹڈ – ڈالنس گروپ کی ریٹیل اور کنزیومر فنانسنگ کمپنی – کے سربراہ تھے۔',
      },
    ],
  },
  {
    slug: 'shahan-ali-jamil',
    name: { en: 'Shahan Ali Jamil', ur: 'شاہان علی جمیل' },
    role: { en: 'Chief Information Officer', ur: 'چیف انفارمیشن آفیسر' },
    photo: shahan,
    excerpt: {
      en: 'Cross functional Business and Systems executive with a demonstrable history of enterprise level software…',
      ur: 'شمالی امریکہ، یورپ اور ایشیا کے معروف مالیاتی اداروں کے ساتھ انٹرپرائز سطح کے سافٹ ویئر پر کام کا تجربہ…',
    },
    bio: [
      {
        en: 'Cross functional Business and Systems executive with a demonstrable history of enterprise level software development and implementation experience working with leading financial institutions in North America, Europe and Asia. He is skilled in client and project management, capital markets, treasury systems, risk management and software development. Product & design level achievements, including designing the first Swap Data Repository (SDR) at the Chicago Mercantile Exchange (CME) which in real-time reported 100% of the exchange’s OTC clearing business. Ground-level expertise includes transaction analysis, business valuations, strategy planning and IT risk management covering clients in the United States, Canada, UAE and Saudi Arabia. Bachelor of Science from Cornell University.',
        ur: 'کاروبار اور سسٹمز کے شعبوں میں وسیع تجربہ رکھنے والے ایگزیکٹو، جنہوں نے شمالی امریکہ، یورپ اور ایشیا کے معروف مالیاتی اداروں کے ساتھ انٹرپرائز سطح کے سافٹ ویئر کی تیاری اور نفاذ پر کام کیا ہے۔ وہ کلائنٹ اور پراجیکٹ مینجمنٹ، کیپیٹل مارکیٹس، ٹریژری سسٹمز، رسک مینجمنٹ اور سافٹ ویئر ڈویلپمنٹ میں مہارت رکھتے ہیں۔ ان کی نمایاں کامیابیوں میں شکاگو مرکنٹائل ایکسچینج (CME) میں پہلی سواپ ڈیٹا ریپوزیٹری (SDR) کا ڈیزائن شامل ہے، جو ایکسچینج کے OTC کلیئرنگ کاروبار کی سو فیصد رپورٹنگ براہِ راست کرتی تھی۔ ان کی عملی مہارت میں ٹرانزیکشن تجزیہ، کاروباری قدر کا تعین، حکمتِ عملی کی منصوبہ بندی اور آئی ٹی رسک مینجمنٹ شامل ہیں، جن میں امریکہ، کینیڈا، متحدہ عرب امارات اور سعودی عرب کے کلائنٹس شامل رہے۔ انہوں نے کارنیل یونیورسٹی سے بیچلر آف سائنس کیا ہے۔',
      },
    ],
  },
  {
    slug: 'zamir-ul-hasan',
    name: { en: 'Zamir Ul Hasan', ur: 'ضمیر الحسن' },
    role: { en: 'Director Commercial & Technical', ur: 'ڈائریکٹر کمرشل اور ٹیکنیکل' },
    photo: zamir,
    excerpt: {
      en: 'Zamir joined EcoPack when the company was founded in 1992. He is a professional engineer…',
      ur: 'ضمیر الحسن 1992 میں ایکوپیک کا حصہ بنے، پیشے کے اعتبار سے آپ انجینئر ہیں…',
    },
    bio: [
      {
        en: 'Zamir joined EcoPack when the company was founded in 1992. He is a professional engineer from Mehran University of Engineering & Technology, with an experience of over 23 years in plastic product manufacturing. Zamir’s experience includes 4 years with the ‘white goods’ market leader of Pakistan “Dawlance” in the plastic molding department before joining EcoPack as Production Manager. He has a vast experience of Plastic products manufacturing and project execution, especially of PET bottles & Preforms.',
        ur: 'ضمیر الحسن 1992 میں کمپنی کے قیام کے وقت ایکوپیک کا حصہ بنے۔ وہ مہران یونیورسٹی آف انجینئرنگ اینڈ ٹیکنالوجی سے فارغ التحصیل پیشہ ور انجینئر ہیں اور پلاسٹک مصنوعات کی تیاری میں 23 سال سے زائد کا تجربہ رکھتے ہیں۔ ایکوپیک میں بطور پروڈکشن منیجر شمولیت سے پہلے انہوں نے پاکستان میں گھریلو برقی آلات کی صفِ اول کی کمپنی "ڈالنس" کے پلاسٹک مولڈنگ ڈیپارٹمنٹ میں 4 سال کام کیا۔ انہیں پلاسٹک مصنوعات کی تیاری اور منصوبوں کی تکمیل، خاص طور پر پیٹ بوتلوں اور پریفارمز، کا وسیع تجربہ حاصل ہے۔',
      },
    ],
  },
  {
    slug: 'muhammed-ali-adil',
    name: { en: 'Muhammed Ali Adil', ur: 'محمد علی عادل' },
    role: { en: 'Chief Financial Officer', ur: 'چیف فنانشل آفیسر' },
    photo: ali,
    excerpt: {
      en: 'Experienced Finance professional with experience of 28+ years with Industrial and Financial sector organizations…',
      ur: 'صنعتی اور مالیاتی شعبے کے اداروں میں 28 سال سے زائد کا تجربہ رکھنے والے فنانس پروفیشنل…',
    },
    bio: [
      {
        en: 'Experienced Finance professional with experience of 28+ years with Industrial and Financial sector organizations which includes KASB group and Prudential group. Extensive exposure of financial re-structuring and re-modelling of the debt structure. Formulating and driving strategies in varying circumstances. Expertise in setting up and leading a complete finance function including Strategy Development, Financial Planning, Decision Support, Treasury Management, Structuring Debt and Trading Lines, Cash Management, Tax Strategy, Financial and Management Reporting and Finance Operations.',
        ur: 'تجربہ کار فنانس پروفیشنل جنہیں صنعتی اور مالیاتی شعبے کے اداروں، بشمول KASB گروپ اور پروڈینشل گروپ، میں 28 سال سے زائد کا تجربہ حاصل ہے۔ انہیں مالیاتی تنظیمِ نو اور قرضوں کے ڈھانچے کی از سرِ نو تشکیل کا وسیع تجربہ ہے، اور وہ بدلتے حالات میں حکمتِ عملی وضع کرنے اور اس پر عمل درآمد کی صلاحیت رکھتے ہیں۔ وہ مکمل فنانس فنکشن کے قیام اور قیادت کے ماہر ہیں، جس میں حکمتِ عملی کی تیاری، مالیاتی منصوبہ بندی، فیصلہ سازی میں معاونت، ٹریژری مینجمنٹ، قرضوں اور تجارتی لائنز کی تشکیل، کیش مینجمنٹ، ٹیکس حکمتِ عملی، مالیاتی و انتظامی رپورٹنگ اور فنانس آپریشنز شامل ہیں۔',
      },
      {
        en: 'Strong Commercial acumen and track record of driving value creation. Sharp analytical skills and ability to work with complex problems. Strong external orientation and extensive experience in successfully driving outcomes with external stakeholders through relationship building and strategic influencing.',
        ur: 'مضبوط تجارتی فہم اور قدر میں اضافے کا ثابت شدہ ریکارڈ رکھتے ہیں۔ تیز تجزیاتی صلاحیت اور پیچیدہ مسائل حل کرنے کی اہلیت کے حامل ہیں، اور تعلقات کی استواری اور حکمتِ عملی پر مبنی اثر و رسوخ کے ذریعے بیرونی فریقین کے ساتھ کامیاب نتائج حاصل کرنے کا وسیع تجربہ رکھتے ہیں۔',
      },
    ],
  },
  {
    slug: 'shah-waqar-ahmed',
    name: { en: 'Shah Waqar Ahmed', ur: 'شاہ وقار احمد' },
    role: { en: 'General Manager Human Resources and Administration', ur: 'جنرل منیجر ہیومن ریسورس اینڈ ایڈمنسٹریشن' },
    photo: waqar,
    excerpt: {
      en: 'Shah Waqar is the General Manager Human Resources and Administration at EcoPack…',
      ur: 'شاہ وقار احمد ایکوپیک میں بطور جنرل منیجر ہیومن ریسورس اور ایڈمنسٹریشن کام کر رہے ہیں…',
    },
    bio: [
      {
        en: 'Shah Waqar is the General Manager Human Resources and Administration at EcoPack. After completing his MBA, Shah Waqar joined EcoPack in 2001. The scope of his work includes overseeing supply chain, administration and human resources. His core responsibilities include maintaining and enhancing the capability of the organization’s human resources by planning, implementing, and evaluating employee relations and the company’s human resource policies, programs, and practices.',
        ur: 'شاہ وقار ایکوپیک میں جنرل منیجر ہیومن ریسورس اینڈ ایڈمنسٹریشن ہیں۔ ایم بی اے مکمل کرنے کے بعد انہوں نے 2001 میں ایکوپیک میں شمولیت اختیار کی۔ ان کے دائرۂ کار میں سپلائی چین، انتظامیہ اور انسانی وسائل کی نگرانی شامل ہے۔ ان کی بنیادی ذمہ داریوں میں ملازمین سے تعلقات اور کمپنی کی انسانی وسائل کی پالیسیوں، پروگراموں اور طریقۂ کار کی منصوبہ بندی، نفاذ اور جائزے کے ذریعے ادارے کے انسانی وسائل کی صلاحیت کو برقرار رکھنا اور بڑھانا شامل ہے۔',
      },
    ],
  },
];

/* ---------- Key customers and vendors ---------- */

export const CLIENTS = {
  title: { en: 'Key Customers and Vendors', ur: 'خاص کسٹمرز اور وینڈرز' },
} satisfies Record<string, L>;

export type ClientLogo = { name: string; logo: StaticImageData };

/**
 * Logos in the order of the original "Key Customers and Vendors" artwork (Coca-Cola removed, Canolive
 * added). Official files where the brand publishes one (SVG for Pepsi, Krones, Husky, Novatex, Hamdard);
 * the rest were cut individually from the original artwork and cleaned up.
 */
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Pepsi', logo: logoPepsi },
  { name: 'Murree Brewery', logo: logoMurreeBrewery },
  { name: 'Unilever', logo: logoUnilever },
  { name: 'Gourmet', logo: logoGourmet },
  { name: 'Qarshi', logo: logoQarshi },
  { name: 'Purifine', logo: logoPurifine },
  { name: 'Punjab Oil Mills', logo: logoPunjabOilMills },
  { name: 'Canolive', logo: logoCanolive },
  { name: 'GAI Banaspati & Cooking Oil', logo: logoGai },
  { name: 'Hoor', logo: logoHoor },
  { name: 'Tops', logo: logoTops },
  { name: 'Murree Sparkletts', logo: logoMurreeSparkletts },
  { name: 'Quice', logo: logoQuice },
  { name: 'Shama Cooking Oil', logo: logoShama },
  { name: 'Asia Pure Cooking Oil', logo: logoAsia },
  { name: 'Husky', logo: logoHusky },
  { name: 'Krones', logo: logoKrones },
  { name: 'Sidel', logo: logoSidel },
  { name: 'Areej', logo: logoAreej },
  { name: 'Hamdard', logo: logoHamdard },
  { name: 'Novatex', logo: logoNovatex },
  { name: 'Renner', logo: logoRenner },
  { name: 'Gardner Denver — Belliss & Morcom', logo: logoGardnerDenver },
];

/* ---------- CSR ---------- */

export const CSR_HEADING: L = { en: 'Corporate Social Responsibility', ur: 'کارپوریٹ سماجی ذمہ داری' };

export const CSR = [
  {
    icon: 'prize' as const,
    title: { en: 'Recognised for giving', ur: 'خدمت کا اعتراف' },
    text: {
      en: 'EcoPack received the Pakistan Centre for Philanthropy Award for donations in 2008-9',
      ur: 'ایکوپیک کو 2008-9 میں عطیات پر پاکستان سینٹر فار فلانتھراپی ایوارڈ ملا۔',
    },
  },
  {
    icon: 'donation' as const,
    title: { en: 'Regular donations', ur: 'باقاعدہ عطیات' },
    text: {
      en: 'EcoPack regularly donates to renowned leading Pakistani philanthropic organizations such as Sindh Institute of Urology and Transplantation, Layton Rahmatulla Benevolent Trust, Shaukat Khanum Memorial Trust, the Kidney Center, Aman Foundation, The Citizens Foundation among others.',
      ur: 'ایکوپیک باقاعدگی سے پاکستان کے معروف فلاحی اداروں کو عطیات دیتا ہے، جن میں سندھ انسٹیٹیوٹ آف یورولوجی اینڈ ٹرانسپلانٹیشن، لیٹن رحمت اللہ بینوولنٹ ٹرسٹ، شوکت خانم میموریل ٹرسٹ، دی کڈنی سینٹر، امان فاؤنڈیشن اور دی سٹیزنز فاؤنڈیشن شامل ہیں۔',
    },
  },
  {
    icon: 'strategy' as const,
    title: { en: 'Skill development', ur: 'ہنر کی ترقی' },
    text: {
      en: 'As part of its CSR strategy to give back to the community, EcoPack has embarked on a pilot program of ‘skill development’ by hiring engineering graduates and diploma holders from nearby engineering colleges and universities to train them in various production departments of the company’s manufacturing processes. By so doing EcoPack retains the best by giving them permanent employment and releasing others as trained skilled resource. This program is expanding and building on its continual success.',
      ur: 'معاشرے کو کچھ لوٹانے کی اپنی حکمتِ عملی کے تحت ایکوپیک نے "ہنر کی ترقی" کا ایک تجرباتی پروگرام شروع کیا ہے، جس میں قریبی انجینئرنگ کالجوں اور جامعات کے انجینئرنگ گریجویٹس اور ڈپلومہ ہولڈرز کو بھرتی کر کے کمپنی کے مختلف پیداواری شعبوں میں تربیت دی جاتی ہے۔ بہترین افراد کو مستقل ملازمت دی جاتی ہے اور باقی تربیت یافتہ ہنرمند افرادی قوت کے طور پر آگے بڑھتے ہیں۔ یہ پروگرام اپنی مسلسل کامیابی کے ساتھ وسعت اختیار کر رہا ہے۔',
    },
  },
];

/** The organisations named in the donations paragraph, shown as a list. */
export const CSR_PARTNERS: L[] = [
  { en: 'Sindh Institute of Urology and Transplantation', ur: 'سندھ انسٹیٹیوٹ آف یورولوجی اینڈ ٹرانسپلانٹیشن' },
  { en: 'Layton Rahmatulla Benevolent Trust', ur: 'لیٹن رحمت اللہ بینوولنٹ ٹرسٹ' },
  { en: 'Shaukat Khanum Memorial Trust', ur: 'شوکت خانم میموریل ٹرسٹ' },
  { en: 'The Kidney Center', ur: 'دی کڈنی سینٹر' },
  { en: 'Aman Foundation', ur: 'امان فاؤنڈیشن' },
  { en: 'The Citizens Foundation', ur: 'دی سٹیزنز فاؤنڈیشن' },
];

/* ---------- Contact ---------- */

export type Office = { key: string; title: L; address: L; phones: L[]; emails?: string[] };

export const CONTACT_HEADING: L = { en: 'Contact Us', ur: 'رابطہ کریں' };

export const REGISTERED_OFFICE: Office = {
  key: 'plant',
  title: { en: 'Registered Office & Factory', ur: 'رجسٹرڈ آفس اور فیکٹری' },
  address: {
    en: '112-113, Phase V, Hattar Industrial Estate, Hattar, Haripur, Khyber Pakhtunkhwa',
    ur: '112-113، فیز 5، حطار انڈسٹریل اسٹیٹ، حطار، ہری پور، خیبر پختونخوا',
  },
  phones: [
    { en: 'Tel: (0995) 617720-23, 614347', ur: 'ٹیلی فون: 617720-23، 614347 (0995)' },
    { en: 'Fax: (0995) 617074', ur: 'فیکس: 617074 (0995)' },
  ],
  emails: ['plant@ecopack.com.pk'],
};

export const OFFICES: Office[] = [
  {
    key: 'islamabad',
    title: { en: 'Head Office (Islamabad)', ur: 'ہیڈ آفس (اسلام آباد)' },
    address: {
      en: 'Office No.18, Floor: 3-A, ZETA Mall, Main GT Road, Islamabad.',
      ur: 'آفس نمبر 18، منزل 3-A، زیٹا مال، مین جی ٹی روڈ، اسلام آباد',
    },
    phones: [{ en: 'Tel: (051) 8914098', ur: 'ٹیلی فون: 8914098 (051)' }],
  },
  {
    key: 'karachi',
    title: { en: 'Corporate Office (Karachi)', ur: 'کارپوریٹ آفس (کراچی)' },
    address: {
      en: 'Suite # 306, Clifton Diamond, Block-4, Clifton, Karachi.',
      ur: 'سویٹ نمبر 306، کلفٹن ڈائمنڈ، بلاک 4، کلفٹن، کراچی',
    },
    phones: [
      { en: 'Tel: (021) 35291051, 35291052', ur: 'ٹیلی فون: 35291051، 35291052 (021)' },
      { en: 'Fax: (021) 35291053', ur: 'فیکس: 35291053 (021)' },
    ],
  },
  {
    key: 'lahore',
    title: { en: 'Sales Office (Lahore)', ur: 'سیلز آفس (لاہور)' },
    address: {
      en: '5, 1st Floor Al Hafeez View Gulberg III, Lahore.',
      ur: '5، فرسٹ فلور، الحفیظ ویو، گلبرگ III، لاہور',
    },
    phones: [
      { en: 'Tel: (042) 35782682 – 83', ur: 'ٹیلی فون: 35782682-83 (042)' },
      { en: 'Mob: +92 331 5544245', ur: 'موبائل: 5544245 331 92+' },
      { en: 'Fax: (042) 35782681', ur: 'فیکس: 35782681 (042)' },
    ],
    emails: ['sales@ecopack.com.pk'],
  },
];

export const CAREERS = {
  title: { en: 'Careers', ur: 'کیرئیرز' },
  text: { en: 'Please email your CV at', ur: 'اپنی سی وی اس ای میل پر بھیجیں' },
  email: 'career@ecopack.com.pk',
};

export const FORMS_COPY = {
  inquiryTitle: { en: 'Customer Inquiries & Investor Grievance', ur: 'کسٹمر سوالات اور سرمایہ کاروں کی شکایات' },
  inquiryIntro: {
    en: 'Questions about PET bottle prices, preform specifications or bulk supply, and investor grievances — send them here and our team will respond.',
    ur: 'پیٹ بوتلوں کی قیمت، پریفارمز کی تفصیلات یا بڑی مقدار میں فراہمی سے متعلق سوالات اور سرمایہ کاروں کی شکایات یہاں بھیجیں، ہماری ٹیم جواب دے گی۔',
  },
  whistleTitle: { en: 'Whistle Blowing', ur: 'وسل بلوئنگ' },
  whistleIntro: {
    en: 'Report a concern in confidence. You may give your name or stay anonymous.',
    ur: 'اپنی تشویش رازداری کے ساتھ رپورٹ کریں۔ آپ اپنا نام دے سکتے ہیں یا گمنام رہ سکتے ہیں۔',
  },
  contactPerson: { en: 'Contact Person', ur: 'رابطہ کار' },
} satisfies Record<string, L>;

export const CONTACT_PERSON = {
  name: { en: 'Ali Abdullah', ur: 'علی عبداللہ' },
  role: { en: 'Company Secretary', ur: 'کمپنی سیکریٹری' },
  email: 'inquiry@ecopack.com.pk',
  address: REGISTERED_OFFICE.address,
  phone: { en: 'Tel: (0995) 617720-23, & 614347 Fax: (0995) 617074', ur: 'ٹیلی فون: 617720-23، 614347 (0995) — فیکس: 617074 (0995)' },
};

/* ---------- Regulatory links (bottom of the original homepage) ---------- */

export const REGULATORY = {
  jamaPunji: 'https://jamapunji.pk/',
  secpServiceDesk: 'https://sdms.secp.gov.pk/',
};
