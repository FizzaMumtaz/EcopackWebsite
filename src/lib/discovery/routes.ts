/**
 * Public route registry: the single source for sitemap.xml (and later llms.txt).
 * Content registries (products, categories, blog) will be merged in here as they are added.
 */
import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/schema/shared';

export type PublicRoute = {
  path: string;
  lastModified: string; // ISO date from the content itself; never in the future
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
};

export const PUBLIC_ROUTES: PublicRoute[] = [
  { path: '/', lastModified: '2026-12-07', changeFrequency: 'weekly', priority: 1 },
];

export function publicSitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
