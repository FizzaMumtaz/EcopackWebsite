/**
 * Public route registry: the single source for sitemap.xml (and later llms.txt).
 * Add each inner page here when it is rebuilt.
 */
import type { MetadataRoute } from 'next';
import { CONTENT_DATES } from '@/content/ecopack';
import { ROUTES } from '@/content/routes';
import { absoluteUrl } from '@/lib/schema/shared';

export type PublicRoute = {
  path: string;
  lastModified: string; // ISO date from the content itself; never in the future
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
};

export const PUBLIC_ROUTES: PublicRoute[] = [
  { path: ROUTES.home, lastModified: CONTENT_DATES.modified, changeFrequency: 'monthly', priority: 1 },
];

export function publicSitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
