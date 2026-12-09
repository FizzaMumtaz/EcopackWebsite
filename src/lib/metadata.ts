import type { Metadata } from 'next';
import { localize, OG_LOCALE, type Lang, type L } from '@/content/i18n';
import { SITE, SITE_UR } from '@/content/site';

export const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: SITE.name,
};

type PageMetaInput = {
  lang?: Lang;
  title: L | string;
  /** Use the title exactly as given, without the "| Ecopack Limited" template (homepage). */
  absoluteTitle?: boolean;
  description: L | string;
  /** English path relative to the site root, e.g. "/products/pet-bottles". The Urdu path is derived. */
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  noindex?: boolean;
  type?: 'website' | 'article';
};

const pick = (v: L | string, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

/** The single helper every page uses for title, description, canonical, hreflang and social tags. */
export function pageMetadata({ lang = 'en', title, absoluteTitle, description, path, image, noindex, type = 'website' }: PageMetaInput): Metadata {
  const images = [image ?? DEFAULT_OG_IMAGE];
  const t = pick(title, lang);
  const d = pick(description, lang);
  const canonical = localize(path, lang);
  const siteName = lang === 'ur' ? SITE_UR.legalName : SITE.legalName;
  return {
    title: absoluteTitle ? { absolute: t } : lang === 'ur' ? { absolute: `${t} | ${SITE_UR.legalName}` } : t,
    description: d,
    alternates: {
      canonical,
      languages: { en: path, ur: localize(path, 'ur'), 'x-default': path },
    },
    openGraph: {
      type,
      siteName,
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE[lang === 'en' ? 'ur' : 'en'],
      url: canonical,
      title: t,
      description: d,
      images,
    },
    twitter: { card: 'summary_large_image', title: t, description: d, images },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
