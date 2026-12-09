import { afterEach, describe, expect, it, vi } from 'vitest';
import { ABOUT, MILESTONES } from '@/content/about';
import { CATALOGUE, compatibleItems, hasSampleData, productPath } from '@/content/catalogue';
import { INDUSTRIES, INDUSTRIES_PAGE } from '@/content/industries';
import { BOTTLES_PAGE, PREFORMS_PAGE, PRODUCTS_HUB } from '@/content/products';
import { QUOTE_PAGE } from '@/content/quote';
import { ROUTES } from '@/content/routes';
import { BUILT_ROUTES } from '@/content/site';
import { PUBLIC_ROUTES } from '@/lib/discovery/routes';

const allMeta = [
  ['products hub', PRODUCTS_HUB.meta],
  ['pet bottles', BOTTLES_PAGE.meta],
  ['pet preforms', PREFORMS_PAGE.meta],
  ['industries', INDUSTRIES_PAGE.meta],
  ['about', ABOUT.meta],
  ['quote', QUOTE_PAGE.meta],
  ...INDUSTRIES.map((i) => [i.slug, i.meta] as const),
] as const;

describe('page metadata', () => {
  it.each(allMeta)('%s has a sensible title and description length', (_name, meta) => {
    expect(meta.title.length).toBeLessThanOrEqual(65);
    expect(meta.description.length).toBeGreaterThanOrEqual(70);
    expect(meta.description.length).toBeLessThanOrEqual(170);
  });

  it('page titles are unique', () => {
    const titles = allMeta.map(([, m]) => m.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});

describe('route registry', () => {
  const sitemapPaths = new Set(PUBLIC_ROUTES.map((r) => r.path));

  it('every catalogue item and industry is built and in the sitemap', () => {
    const paths = [...CATALOGUE.map(productPath), ...INDUSTRIES.map((i) => ROUTES.industry(i.slug))];
    for (const p of paths) {
      expect(BUILT_ROUTES.has(p), p).toBe(true);
      expect(sitemapPaths.has(p), p).toBe(true);
    }
  });

  it('has no duplicate sitemap entries and keeps the thank-you page out', () => {
    expect(sitemapPaths.size).toBe(PUBLIC_ROUTES.length);
    expect(sitemapPaths.has(ROUTES.thankYou)).toBe(false);
  });

  it('catalogue slugs are unique', () => {
    const slugs = CATALOGUE.map((i) => i.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('compatible products are always the other kind with the same neck', () => {
    for (const item of CATALOGUE) {
      for (const c of compatibleItems(item)) {
        expect(c.kind).not.toBe(item.kind);
        expect(c.neck).toBe(item.neck);
      }
    }
  });
});

describe('launch guards', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('blocks an indexable build while the catalogue or milestones contain sample/unverified data', () => {
    if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'true') return; // only enforced for the public launch build
    expect(hasSampleData(), 'replace sample catalogue data with verified specs').toBe(false);
    expect(MILESTONES.filter((m) => m.verify), 'verify milestone years').toEqual([]);
  });
});
