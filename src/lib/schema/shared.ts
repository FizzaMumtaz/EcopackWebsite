/**
 * JSON-LD builders. Nodes use stable @ids so pages can reference each other.
 * Only emit facts that are visible on the page and true — no invented reviews, ratings or people.
 */
import { SITE, SITE_URL } from '@/content/site';

export type JsonLdNode = Record<string, unknown>;

export const ids = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  webpage: (path: string) => `${absoluteUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${absoluteUrl(path)}#breadcrumb`,
};

export function absoluteUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

export function organizationNode(): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': ids.organization,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE_URL,
    logo: absoluteUrl('/brand/ecopack-logo.png'),
    email: SITE.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '112-113, Phase V, Hattar Industrial Estate',
      addressLocality: 'Hattar, Haripur',
      addressRegion: 'Khyber Pakhtunkhwa',
      addressCountry: 'PK',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: '+92-995-617720',
      email: SITE.contact.email,
    },
  };
}

export function websiteNode(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: SITE_URL,
    name: SITE.name,
    inLanguage: ['en', 'ur'],
    publisher: { '@id': ids.organization },
  };
}

export function webPageNode(p: {
  path: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  lang?: 'en' | 'ur';
  type?: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ProfilePage' | 'ContactPage';
}): JsonLdNode {
  return {
    '@type': p.type ?? 'WebPage',
    '@id': ids.webpage(p.path),
    url: absoluteUrl(p.path),
    name: p.title,
    description: p.description,
    inLanguage: p.lang ?? SITE.locale,
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.organization },
    datePublished: p.datePublished,
    dateModified: p.dateModified,
  };
}

export function breadcrumbNode(path: string, trail: { name: string; path: string }[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': ids.breadcrumb(path),
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: absoluteUrl(t.path) })),
  };
}

/** Build from the SAME array the page renders, so schema can never drift from visible content. */
export function faqPageNode(path: string, faqs: { question: string; answer: string }[]): JsonLdNode | null {
  if (faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };
}

export function graph(...nodes: (JsonLdNode | null | undefined)[]): JsonLdNode {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}
