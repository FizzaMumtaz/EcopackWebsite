import { APPLICATIONS, NECK_FINISHES, formatCapacity, productPath, type CatalogueItem } from '@/content/catalogue';
import type { Faq } from '@/content/home';
import type { Crumb } from '@/components/ui/Breadcrumb';
import {
  absoluteUrl,
  breadcrumbNode,
  faqPageNode,
  graph,
  ids,
  organizationNode,
  webPageNode,
  websiteNode,
  type JsonLdNode,
} from './shared';

type PageInput = {
  path: string;
  title: string;
  description: string;
  dates: { published: string; modified: string };
  trail: Crumb[];
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'ItemPage';
  faqs?: Faq[];
  extra?: (JsonLdNode | null)[];
};

/** Standard inner-page graph: Organization, WebSite, (typed) WebPage, BreadcrumbList, optional FAQPage + extras. */
export function pageJsonLd({ path, title, description, dates, trail, type = 'WebPage', faqs = [], extra = [] }: PageInput) {
  return graph(
    organizationNode(),
    websiteNode(),
    {
      ...webPageNode({ path, title, description, datePublished: dates.published, dateModified: dates.modified }),
      '@type': type,
      breadcrumb: { '@id': ids.breadcrumb(path) },
    },
    breadcrumbNode(path, trail),
    faqPageNode(path, faqs),
    ...extra,
  );
}

export function itemListNode(path: string, items: CatalogueItem[]): JsonLdNode {
  return {
    '@type': 'ItemList',
    '@id': `${absoluteUrl(path)}#items`,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(productPath(item)), name: item.name })),
  };
}

/** Product entity without offers/ratings — prices are quoted per enquiry and no reviews are published. */
export function productNode(item: CatalogueItem): JsonLdNode {
  const props: [string, string][] = [
    ['Material', 'PET (polyethylene terephthalate)'],
    ['Neck finish', NECK_FINISHES[item.neck].label],
    [item.kind === 'bottle' ? 'Indicative weight' : 'Preform weight', `${item.weightG} g`],
    ['Applications', item.applications.map((a) => APPLICATIONS[a].label).join(', ')],
    ['Colours', item.colours.join(', ')],
  ];
  if (item.kind === 'bottle') props.unshift(['Capacity', formatCapacity(item.capacityMl)]);
  else props.push(['Bottle sizes', item.bottleSizes.join(', ')]);
  return {
    '@type': 'Product',
    '@id': `${absoluteUrl(productPath(item))}#product`,
    name: item.name,
    description: item.summary,
    category: item.kind === 'bottle' ? 'PET bottles' : 'PET preforms',
    material: 'PET',
    brand: { '@id': ids.organization },
    manufacturer: { '@id': ids.organization },
    additionalProperty: props.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
  };
}
