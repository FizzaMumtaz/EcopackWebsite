/**
 * Public route registry: the single source for sitemap.xml. Every page exists in English and Urdu;
 * each sitemap entry lists both as hreflang alternates.
 */
import type { MetadataRoute } from 'next';
import { CONTENT_DATES } from '@/content/ecopack';
import { localize } from '@/content/i18n';
import { ROUTES, TEAM_SLUGS, teamPath } from '@/content/routes';
import { absoluteUrl } from '@/lib/schema/shared';

export type PublicRoute = {
  path: string;
  lastModified: string; // ISO date from the content itself; never in the future
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
};

const r = (path: string, priority: number, changeFrequency: PublicRoute['changeFrequency'] = 'yearly'): PublicRoute => ({
  path,
  lastModified: CONTENT_DATES.modified,
  changeFrequency,
  priority,
});

/** English paths; the Urdu twin of each is added in publicSitemap(). */
export const PUBLIC_ROUTES: PublicRoute[] = [
  r(ROUTES.home, 1, 'monthly'),
  r(ROUTES.petBottles, 0.9),
  r(ROUTES.petPreforms, 0.9),
  r(ROUTES.companyProfile, 0.8),
  r(ROUTES.investorRelations, 0.8, 'monthly'),
  r(ROUTES.financialReports, 0.7, 'monthly'),
  r(ROUTES.visionMission, 0.6),
  r(ROUTES.governance, 0.6),
  r(ROUTES.directors, 0.6),
  r(ROUTES.qualityAssurance, 0.6),
  r(ROUTES.creditRating, 0.5),
  r(ROUTES.memberships, 0.5),
  ...TEAM_SLUGS.map((s) => r(teamPath(s), 0.4)),
  r(ROUTES.sitemapPage, 0.2),
];

export function publicSitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.flatMap((route) => {
    const languages = { en: absoluteUrl(route.path), ur: absoluteUrl(localize(route.path, 'ur')) };
    return (['en', 'ur'] as const).map((lang) => ({
      url: languages[lang],
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: lang === 'en' ? route.priority : Math.round(route.priority * 8) / 10,
      alternates: { languages },
    }));
  });
}
