/**
 * Public route registry: the single source for sitemap.xml (and later llms.txt).
 * Content registries (catalogue, industries) are merged in so new items reach the sitemap automatically.
 * Not listed: /thank-you (noindex).
 */
import type { MetadataRoute } from 'next';
import { ABOUT_DATES } from '@/content/about';
import { CATALOGUE, productPath } from '@/content/catalogue';
import { INDUSTRIES, INDUSTRIES_PAGE } from '@/content/industries';
import { PRODUCT_DATES } from '@/content/products';
import { QUOTE_DATES } from '@/content/quote';
import { ROUTES } from '@/content/routes';
import { absoluteUrl } from '@/lib/schema/shared';

export type PublicRoute = {
  path: string;
  lastModified: string; // ISO date from the content itself; never in the future
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
};

export const PUBLIC_ROUTES: PublicRoute[] = [
  { path: ROUTES.home, lastModified: '2026-12-08', changeFrequency: 'weekly', priority: 1 },
  { path: ROUTES.products, lastModified: PRODUCT_DATES.modified, changeFrequency: 'monthly', priority: 0.9 },
  { path: ROUTES.petBottles, lastModified: PRODUCT_DATES.modified, changeFrequency: 'monthly', priority: 0.9 },
  { path: ROUTES.petPreforms, lastModified: PRODUCT_DATES.modified, changeFrequency: 'monthly', priority: 0.9 },
  ...CATALOGUE.map((item) => ({
    path: productPath(item),
    lastModified: PRODUCT_DATES.modified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })),
  { path: ROUTES.industries, lastModified: INDUSTRIES_PAGE.dates.modified, changeFrequency: 'monthly', priority: 0.8 },
  ...INDUSTRIES.map((ind) => ({
    path: ROUTES.industry(ind.slug),
    lastModified: INDUSTRIES_PAGE.dates.modified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  })),
  { path: ROUTES.about, lastModified: ABOUT_DATES.modified, changeFrequency: 'yearly', priority: 0.6 },
  { path: ROUTES.quote, lastModified: QUOTE_DATES.modified, changeFrequency: 'yearly', priority: 0.8 },
];

export function publicSitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
