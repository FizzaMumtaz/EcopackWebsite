import type { Metadata } from 'next';
import { SITE } from '@/content/site';

export const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: SITE.name,
};

type PageMetaInput = {
  title: string;
  /** Use the title exactly as given, without the "| EcoPack" template (homepage). */
  absoluteTitle?: boolean;
  description: string;
  /** Path relative to the site root, e.g. "/about". Resolved against metadataBase. */
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  noindex?: boolean;
  type?: 'website' | 'article';
};

/** The single helper every page uses for title, description, canonical and social tags. */
export function pageMetadata({ title, absoluteTitle, description, path, image, noindex, type = 'website' }: PageMetaInput): Metadata {
  const images = [image ?? DEFAULT_OG_IMAGE];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: SITE.name, locale: SITE.locale, url: path, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
