/**
 * Industry registry: drives /industries, /industries/[slug], the homepage grid, footer links and the quote form.
 * Keyword notes (used naturally): "PET water bottle manufacturers", "PET juice bottles", "PET bottle for oil",
 * "pharma PET bottles", "PET bottle supplier".
 * Only industries EcoPack genuinely serves should stay in this list.
 */
import type { IconName } from '@/components/Icon';
import type { Faq } from './home';

export type Industry = {
  slug: string;
  name: string;
  icon: IconName;
  blurb: string;
  meta: { title: string; description: string };
  hero: { title: string; intro: string };
  needs: { title: string; body: string }[];
  provides: string[];
  why: string[];
  faqs: Faq[];
};

const SHARED_WHY = [
  'More than three decades of PET manufacturing experience',
  'Two-stage production: buy preforms for your own lines or finished bottles',
  'Quality checks from incoming resin to final shipment',
  'Supply to customers across Pakistan and in international markets',
];

export const INDUSTRIES: Industry[] = [
  {
    slug: 'beverages',
    name: 'Beverages',
    icon: 'soda',
    blurb: 'Pressure-resistant bottles and preforms for carbonated soft drinks.',
    meta: {
      title: 'PET Bottles & Preforms for Carbonated Soft Drinks',
      description:
        'Pressure-resistant PET bottles and CSD preforms for soft-drink brands — from single-serve to large-format bottles. Request a quote from EcoPack.',
    },
    hero: {
      title: 'PET packaging for carbonated soft drinks',
      intro:
        'Carbonated drinks put PET bottles under constant internal pressure. We supply CSD preforms and bottles designed to hold carbonation, keep their shape and run smoothly on high-speed filling lines.',
    },
    needs: [
      { title: 'Carbonation retention', body: 'Bottles must hold CO₂ through the product’s shelf life without bulging or losing fizz.' },
      { title: 'Pressure resistance', body: 'Petaloid bases and controlled wall thickness prevent stress cracking and base failure.' },
      { title: 'Line efficiency', body: 'Consistent preform weight and neck dimensions keep blowing and capping lines running at speed.' },
    ],
    provides: [
      'CSD preforms on standard 28 mm neck finishes',
      'Finished CSD bottles from single-serve to family-size',
      'Clear and tinted options to match your brand',
    ],
    why: SHARED_WHY,
    faqs: [
      {
        question: 'Which neck finish is used for carbonated soft drinks?',
        answer:
          'Most carbonated soft drinks use a 28 mm neck — PCO 1810 or the lighter PCO 1881. The right choice depends on your closures and capping equipment. Our team can recommend a preform that matches your existing line.',
      },
      {
        question: 'Can you supply preforms for our own blowing machines?',
        answer:
          'Yes. Many beverage producers buy PET preforms from us and blow bottles in-house, which cuts transport and storage costs. Tell us your bottle sizes and blowing equipment and we will match suitable preforms.',
      },
    ],
  },
  {
    slug: 'bottled-water',
    name: 'Bottled Water',
    icon: 'droplet',
    blurb: 'Lightweight, crystal-clear packaging for still and mineral water.',
    meta: {
      title: 'PET Water Bottles & Preforms for Bottled Water Brands',
      description:
        'Lightweight PET water bottles and preforms for still and mineral water — from 330 ml to large-format containers. EcoPack, PET bottle manufacturer in Pakistan.',
    },
    hero: {
      title: 'PET water bottles and preforms for bottled-water brands',
      intro:
        'Water is a high-volume, price-sensitive category. We help bottlers balance clarity, strength and material efficiency with lightweight preforms and bottles that look clean on the shelf.',
    },
    needs: [
      { title: 'Crystal clarity', body: 'Water is judged by how it looks — bottles must be clear and free from haze or marks.' },
      { title: 'Lightweighting', body: 'Every gram of PET matters at high volumes; lighter preforms reduce material cost.' },
      { title: 'Top-load strength', body: 'Bottles must survive stacking, palletising and transport without denting.' },
    ],
    provides: [
      'Lightweight water preforms on short neck finishes',
      'Finished water bottles from single-serve to family-size',
      'Large-format containers for bulk drinking water',
    ],
    why: SHARED_WHY,
    faqs: [
      {
        question: 'How much does an empty 500 ml PET water bottle weigh?',
        answer:
          'An empty 500 ml still-water bottle typically weighs between about 9 and 14 grams, depending on the neck finish and bottle design. Lighter preforms on short necks such as 30/25 reduce material use while keeping the bottle strong enough for filling and transport.',
      },
      {
        question: 'Do you supply large water containers?',
        answer:
          'Yes. Our PET range extends to large-format containers for bulk drinking water. Share the capacity and neck size you need and our team will confirm availability.',
      },
    ],
  },
  {
    slug: 'juices-and-squashes',
    name: 'Juices & Squashes',
    icon: 'juice',
    blurb: 'PET juice bottles and preforms for juices, nectars, squashes and syrups.',
    meta: {
      title: 'PET Juice Bottles & Preforms for Juices and Squashes',
      description:
        'PET juice bottles and wide-neck preforms for juices, nectars, squashes and syrups. Clear, food-grade packaging from EcoPack. Request a quote.',
    },
    hero: {
      title: 'PET juice bottles for juices, squashes and syrups',
      intro:
        'Juices and squashes need packaging that shows off the product, pours well and protects flavour. We supply wide-neck preforms and clear PET juice bottles in single-serve and family formats.',
    },
    needs: [
      { title: 'Product visibility', body: 'Clear PET lets the colour of the juice sell the product on the shelf.' },
      { title: 'Easy pouring', body: 'Wider necks suit thicker squashes and syrups and give a cleaner pour.' },
      { title: 'Flavour protection', body: 'Good closure fit and consistent neck dimensions help protect the product after filling.' },
    ],
    provides: [
      'Wide-neck 38 mm juice preforms',
      'PET juice bottles from single-serve to 1 litre and above',
      'Preforms for squash and syrup bottles',
    ],
    why: SHARED_WHY,
    faqs: [
      {
        question: 'Which neck size is best for juice bottles?',
        answer:
          'Juices and squashes commonly use a 38 mm neck, which pours well and suits thicker products. Some single-serve juices use 28 mm necks. We can help you choose based on your closure and filling process.',
      },
      {
        question: 'Can PET bottles be used for hot-filled juice?',
        answer:
          'Hot-filling needs specially designed heat-set bottles. If your process uses hot-fill, tell us the fill temperature in your quote request so our technical team can advise on a suitable solution.',
      },
    ],
  },
  {
    slug: 'edible-oil',
    name: 'Edible Oil',
    icon: 'oil',
    blurb: 'Sturdy larger formats for cooking oil and ghee producers.',
    meta: {
      title: 'PET Bottles for Edible Oil — 1 L to 5 L Formats',
      description:
        'Sturdy PET bottles and preforms for cooking oil producers, from 1 litre bottles to 5 litre containers. Clear, food-grade PET from EcoPack.',
    },
    hero: {
      title: 'PET bottles for edible oil',
      intro:
        'Cooking-oil brands need bottles that are strong, easy to grip and clear enough to show the oil’s quality. We supply PET bottles and preforms for 1 litre retail bottles through to larger household formats.',
    },
    needs: [
      { title: 'Strength and grip', body: 'Heavier fills need rigid walls and shapes that are easy to hold and pour.' },
      { title: 'Clarity', body: 'Consumers judge oil by its colour, so clear PET showcases product quality.' },
      { title: 'Leak-free closures', body: 'Accurate neck finishes ensure caps seal properly during transport and storage.' },
    ],
    provides: [
      'PET bottles for 1 litre cooking oil',
      'Large containers for household and bulk formats',
      'Preforms for producers blowing in-house',
    ],
    why: SHARED_WHY,
    faqs: [
      {
        question: 'Is PET suitable for edible oil?',
        answer:
          'Yes. PET is widely used for cooking oil because it is clear, lightweight, shatter-resistant and food-grade. For long shelf lives, storing bottles away from direct sunlight helps protect oil quality.',
      },
      {
        question: 'What sizes do you offer for edible oil?',
        answer:
          'We supply PET packaging for edible oil from 1 litre bottles up to larger containers. Tell us your fill volume and neck size in a quote request and we will confirm the options.',
      },
    ],
  },
  {
    slug: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    icon: 'pharma',
    blurb: 'Clean, consistent PET packaging for syrups and liquid medicines.',
    meta: {
      title: 'Pharma PET Bottles & Preforms for Syrups',
      description:
        'Clean, consistent pharma PET bottles and preforms for syrups and liquid medicines, including amber options. Request a quote from EcoPack.',
    },
    hero: {
      title: 'Pharma PET bottles and preforms for syrups',
      intro:
        'Pharmaceutical producers need packaging made to tight tolerances, with documentation they can rely on. We supply preforms and bottles for syrups and liquid medicines, including amber options for light-sensitive products.',
    },
    needs: [
      { title: 'Consistency', body: 'Tight weight and dimension tolerances keep dosing and filling accurate.' },
      { title: 'Light protection', body: 'Amber PET helps protect light-sensitive formulations.' },
      { title: 'Documentation', body: 'Batch records and specifications support your own quality and regulatory processes.' },
    ],
    provides: [
      'Preforms for pharmaceutical syrup bottles',
      'Clear and amber options',
      'Batch traceability from resin to finished product',
    ],
    why: SHARED_WHY,
    faqs: [
      {
        question: 'Do you offer amber PET for pharmaceutical products?',
        answer:
          'Yes. Amber PET helps protect light-sensitive syrups and liquid medicines. Tell us your bottle size and neck finish and we will confirm the available colours.',
      },
      {
        question: 'Can you provide documentation for our quality team?',
        answer:
          'Share your documentation requirements in your quote request. Our quality team will confirm which specifications, batch records and certificates can be provided for your products.',
      },
    ],
  },
  {
    slug: 'industrial-liquid-packaging',
    name: 'Other Liquids',
    icon: 'flask',
    blurb: 'PET packaging for other food and non-food liquid applications.',
    meta: {
      title: 'PET Packaging for Other Liquid Applications',
      description:
        'PET bottles and preforms for other food and non-food liquids, including large-format containers. Tell EcoPack what you need to bottle.',
    },
    hero: {
      title: 'PET packaging for other liquid products',
      intro:
        'Beyond beverages, water and oil, PET suits a wide range of liquid products. If you have a product to bottle, tell us about it — we will recommend a suitable bottle or preform from our range.',
    },
    needs: [
      { title: 'The right format', body: 'Capacity, neck size and shape must suit your product and dispensing.' },
      { title: 'Compatibility', body: 'Your product must be compatible with PET — we will discuss this with you upfront.' },
      { title: 'Reliable supply', body: 'Consistent quality and delivery to keep your production running.' },
    ],
    provides: [
      'Bottles and preforms from our standard range',
      'Large-format containers',
      'Technical advice on suitability for your product',
    ],
    why: SHARED_WHY,
    faqs: [
      {
        question: 'Can PET be used for non-food liquids?',
        answer:
          'Often, yes — but compatibility depends on the product. Some chemicals and solvents are not suitable for PET. Describe your product in a quote request and our technical team will advise.',
      },
    ],
  },
];

export function findIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}

export const INDUSTRIES_PAGE = {
  meta: {
    title: 'Industries We Serve — PET Packaging by Application',
    description:
      'PET bottles and preforms for beverages, bottled water, juices and squashes, edible oil, pharmaceuticals and other liquids. Find packaging for your industry.',
  },
  title: 'PET packaging for your industry',
  intro:
    'Every category asks something different of its packaging. Choose your industry to see what matters, which PET bottles and preforms fit, and how EcoPack can help.',
  dates: { published: '2026-12-08', modified: '2026-12-08' },
};
