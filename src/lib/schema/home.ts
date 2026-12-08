import { HOME_DATES, HOME_FAQS, HOME_META, PRODUCTS } from '@/content/home';
import { faqPageNode, graph, ids, organizationNode, webPageNode, websiteNode } from './shared';

/** Homepage graph: Organization, WebSite, WebPage, the product range (as an OfferCatalog) and the visible FAQ. */
export function homepageJsonLd() {
  const organization = {
    ...organizationNode(),
    description: HOME_META.description,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'PET packaging',
      itemListElement: PRODUCTS.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Product', name: p.title, description: p.summary, category: 'PET packaging' },
      })),
    },
  };
  return graph(
    organization,
    websiteNode(),
    {
      ...webPageNode({
        path: '/',
        title: HOME_META.title,
        description: HOME_META.description,
        datePublished: HOME_DATES.published,
        dateModified: HOME_DATES.modified,
      }),
      mainEntity: { '@id': ids.organization },
    },
    faqPageNode('/', HOME_FAQS),
  );
}
