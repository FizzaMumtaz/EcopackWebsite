/**
 * PET bottle and preform catalogue — the single registry that drives the product listings, product detail pages,
 * industry "suitable products", the quote form's product preselect, the sitemap and Product JSON-LD.
 *
 * ⚠️ SAMPLE DATA. Every entry below is an illustrative placeholder (typical industry values) so the catalogue
 * system can be built and reviewed. Replace with EcoPack's verified product specifications, then set
 * `sample: false`. A test blocks an indexable production build while any sample entry remains.
 */

export type ApplicationId = 'csd' | 'water' | 'juice' | 'squash-syrup' | 'edible-oil' | 'pharma' | 'other';

export const APPLICATIONS: Record<ApplicationId, { label: string; industry: string }> = {
  csd: { label: 'Carbonated soft drinks', industry: 'beverages' },
  water: { label: 'Bottled water', industry: 'bottled-water' },
  juice: { label: 'Juice', industry: 'juices-and-squashes' },
  'squash-syrup': { label: 'Squash & syrup', industry: 'juices-and-squashes' },
  'edible-oil': { label: 'Edible oil', industry: 'edible-oil' },
  pharma: { label: 'Pharmaceutical', industry: 'pharmaceuticals' },
  other: { label: 'Other liquids', industry: 'industrial-liquid-packaging' },
};

export type NeckId = 'pco-1881' | 'pco-1810' | '30-25' | '38mm-3-start' | '48mm';

export const NECK_FINISHES: Record<NeckId, { label: string; note: string }> = {
  'pco-1881': { label: '28 mm PCO 1881', note: 'Short, lightweight neck for carbonated drinks and water' },
  'pco-1810': { label: '28 mm PCO 1810', note: 'Standard 28 mm neck for carbonated drinks and syrups' },
  '30-25': { label: '30/25 short neck', note: 'Lightweight neck for still water' },
  '38mm-3-start': { label: '38 mm 3-start', note: 'Wider neck for juices, squashes and oil' },
  '48mm': { label: '48 mm wide neck', note: 'Large neck for big-format containers' },
};

type Base = {
  slug: string;
  name: string;
  summary: string;
  neck: NeckId;
  applications: ApplicationId[];
  colours: string[];
  /** True until replaced with EcoPack's verified specification. */
  sample: boolean;
};

export type Preform = Base & {
  kind: 'preform';
  weightG: number;
  /** Bottle sizes this preform is typically blown into. */
  bottleSizes: string[];
};

export type Bottle = Base & {
  kind: 'bottle';
  capacityMl: number;
  shape: 'Round' | 'Square';
  /** Indicative preform weight used for this bottle. */
  weightG: number;
};

export type CatalogueItem = Preform | Bottle;

export const PREFORMS: Preform[] = [
  {
    kind: 'preform', slug: '30-25-9-5g-water-preform', name: '9.5 g Water Preform — 30/25',
    summary: 'Lightweight preform for small still-water bottles.',
    weightG: 9.5, neck: '30-25', applications: ['water'], bottleSizes: ['330 ml', '500 ml'], colours: ['Clear', 'Light blue'], sample: true,
  },
  {
    kind: 'preform', slug: '30-25-12-5g-water-preform', name: '12.5 g Water Preform — 30/25',
    summary: 'Everyday preform for 500–600 ml still-water bottles.',
    weightG: 12.5, neck: '30-25', applications: ['water'], bottleSizes: ['500 ml', '600 ml'], colours: ['Clear', 'Light blue'], sample: true,
  },
  {
    kind: 'preform', slug: 'pco-1881-19g-csd-preform', name: '19 g CSD Preform — PCO 1881',
    summary: 'Pressure-rated preform for 500 ml carbonated drinks.',
    weightG: 19, neck: 'pco-1881', applications: ['csd'], bottleSizes: ['500 ml'], colours: ['Clear', 'Green'], sample: true,
  },
  {
    kind: 'preform', slug: 'pco-1881-26g-preform', name: '26 g Preform — PCO 1881',
    summary: 'Versatile preform for 1–1.5 litre water and carbonated drinks.',
    weightG: 26, neck: 'pco-1881', applications: ['water', 'csd'], bottleSizes: ['1 L', '1.5 L'], colours: ['Clear'], sample: true,
  },
  {
    kind: 'preform', slug: 'pco-1881-42g-csd-preform', name: '42 g CSD Preform — PCO 1881',
    summary: 'Heavier preform for large-format carbonated drink bottles.',
    weightG: 42, neck: 'pco-1881', applications: ['csd'], bottleSizes: ['1.5 L', '2 L', '2.25 L'], colours: ['Clear', 'Green'], sample: true,
  },
  {
    kind: 'preform', slug: 'pco-1810-14g-pharma-preform', name: '14 g Pharma Preform — PCO 1810',
    summary: 'Clean, consistent preform for pharmaceutical syrup bottles.',
    weightG: 14, neck: 'pco-1810', applications: ['pharma', 'squash-syrup'], bottleSizes: ['120 ml', '240 ml'], colours: ['Amber', 'Clear'], sample: true,
  },
  {
    kind: 'preform', slug: '38mm-24g-juice-preform', name: '24 g Juice Preform — 38 mm',
    summary: 'Wide-neck preform for 300–500 ml juice bottles.',
    weightG: 24, neck: '38mm-3-start', applications: ['juice'], bottleSizes: ['300 ml', '500 ml'], colours: ['Clear'], sample: true,
  },
  {
    kind: 'preform', slug: '38mm-38g-juice-squash-preform', name: '38 g Juice & Squash Preform — 38 mm',
    summary: 'Robust preform for 1 litre juices, squashes and syrups.',
    weightG: 38, neck: '38mm-3-start', applications: ['juice', 'squash-syrup'], bottleSizes: ['1 L'], colours: ['Clear'], sample: true,
  },
  {
    kind: 'preform', slug: '38mm-32g-edible-oil-preform', name: '32 g Edible Oil Preform — 38 mm',
    summary: 'Preform for 1 litre cooking-oil bottles.',
    weightG: 32, neck: '38mm-3-start', applications: ['edible-oil'], bottleSizes: ['1 L'], colours: ['Clear', 'Light yellow'], sample: true,
  },
  {
    kind: 'preform', slug: '48mm-85g-large-format-preform', name: '85 g Large-Format Preform — 48 mm',
    summary: 'Heavy preform for 5 litre water and edible-oil containers.',
    weightG: 85, neck: '48mm', applications: ['water', 'edible-oil', 'other'], bottleSizes: ['5 L'], colours: ['Clear'], sample: true,
  },
];

export const BOTTLES: Bottle[] = [
  {
    kind: 'bottle', slug: '240ml-csd-bottle', name: '240 ml CSD Bottle',
    summary: 'Compact single-serve bottle for carbonated drinks.',
    capacityMl: 240, shape: 'Round', weightG: 14, neck: 'pco-1810', applications: ['csd'], colours: ['Clear', 'Green'], sample: true,
  },
  {
    kind: 'bottle', slug: '300ml-juice-bottle', name: '300 ml Juice Bottle',
    summary: 'Single-serve PET juice bottle with a wide 38 mm neck.',
    capacityMl: 300, shape: 'Round', weightG: 24, neck: '38mm-3-start', applications: ['juice'], colours: ['Clear'], sample: true,
  },
  {
    kind: 'bottle', slug: '500ml-water-bottle', name: '500 ml Water Bottle',
    summary: 'Lightweight still-water bottle for everyday retail.',
    capacityMl: 500, shape: 'Round', weightG: 12.5, neck: '30-25', applications: ['water'], colours: ['Clear', 'Light blue'], sample: true,
  },
  {
    kind: 'bottle', slug: '500ml-csd-bottle', name: '500 ml CSD Bottle',
    summary: 'Pressure-resistant 500 ml bottle for carbonated soft drinks.',
    capacityMl: 500, shape: 'Round', weightG: 19, neck: 'pco-1881', applications: ['csd'], colours: ['Clear', 'Green'], sample: true,
  },
  {
    kind: 'bottle', slug: '1l-juice-squash-bottle', name: '1 L Juice & Squash Bottle',
    summary: '1 litre PET bottle for juices, squashes and syrups.',
    capacityMl: 1000, shape: 'Round', weightG: 38, neck: '38mm-3-start', applications: ['juice', 'squash-syrup'], colours: ['Clear'], sample: true,
  },
  {
    kind: 'bottle', slug: '1l-edible-oil-bottle', name: '1 L Edible Oil Bottle',
    summary: 'Sturdy 1 litre bottle with grip-friendly shoulders for cooking oil.',
    capacityMl: 1000, shape: 'Round', weightG: 32, neck: '38mm-3-start', applications: ['edible-oil'], colours: ['Clear', 'Light yellow'], sample: true,
  },
  {
    kind: 'bottle', slug: '1-5l-water-bottle', name: '1.5 L Water Bottle',
    summary: 'Family-size still-water bottle.',
    capacityMl: 1500, shape: 'Round', weightG: 26, neck: 'pco-1881', applications: ['water'], colours: ['Clear'], sample: true,
  },
  {
    kind: 'bottle', slug: '2l-csd-bottle', name: '2 L CSD Bottle',
    summary: 'Large-format bottle for carbonated soft drinks.',
    capacityMl: 2000, shape: 'Round', weightG: 42, neck: 'pco-1881', applications: ['csd'], colours: ['Clear', 'Green'], sample: true,
  },
  {
    kind: 'bottle', slug: '5l-water-oil-container', name: '5 L Water & Oil Container',
    summary: 'Large container for bulk water and edible oil.',
    capacityMl: 5000, shape: 'Square', weightG: 85, neck: '48mm', applications: ['water', 'edible-oil', 'other'], colours: ['Clear'], sample: true,
  },
  {
    kind: 'bottle', slug: '12l-water-container', name: '12 L Water Container',
    summary: 'Our largest PET format, for bulk drinking water.',
    capacityMl: 12000, shape: 'Round', weightG: 260, neck: '48mm', applications: ['water'], colours: ['Clear', 'Light blue'], sample: true,
  },
];

export const CATALOGUE: CatalogueItem[] = [...BOTTLES, ...PREFORMS];

export function formatCapacity(ml: number): string {
  return ml >= 1000 ? `${Number((ml / 1000).toFixed(2))} L` : `${ml} ml`;
}

export function findItem(slug: string): CatalogueItem | undefined {
  return CATALOGUE.find((i) => i.slug === slug);
}

export function productPath(item: CatalogueItem): string {
  return `/products/${item.kind === 'bottle' ? 'pet-bottles' : 'pet-preforms'}/${item.slug}`;
}

/** Items of the other kind that share a neck finish — e.g. the preform used for a bottle, and vice versa. */
export function compatibleItems(item: CatalogueItem): CatalogueItem[] {
  return CATALOGUE.filter((i) => i.kind !== item.kind && i.neck === item.neck).slice(0, 4);
}

export function itemsForIndustry(industrySlug: string): CatalogueItem[] {
  return CATALOGUE.filter((i) => i.applications.some((a) => APPLICATIONS[a].industry === industrySlug));
}

export const hasSampleData = () => CATALOGUE.some((i) => i.sample);
