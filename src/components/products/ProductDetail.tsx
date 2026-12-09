import { BottleArt, PreformArt } from '@/components/art/PackagingArt';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/products/ProductCard';
import { SampleNotice } from '@/components/products/SampleNotice';
import { QuoteCta } from '@/components/sections/QuoteCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ButtonLink } from '@/components/ui/Button';
import { NavLink } from '@/components/ui/NavLink';
import {
  APPLICATIONS,
  NECK_FINISHES,
  compatibleItems,
  formatCapacity,
  productPath,
  type CatalogueItem,
} from '@/content/catalogue';
import { FINAL_CTA } from '@/content/home';
import { PRODUCT_DATES } from '@/content/products';
import { ROUTES } from '@/content/routes';
import { pageJsonLd, productNode } from '@/lib/schema/pages';

export function specRows(item: CatalogueItem): [string, string][] {
  const rows: [string, string][] = [];
  if (item.kind === 'bottle') {
    rows.push(['Capacity', formatCapacity(item.capacityMl)], ['Shape', item.shape], ['Indicative preform weight', `${item.weightG} g`]);
  } else {
    rows.push(['Preform weight', `${item.weightG} g`], ['Typical bottle sizes', item.bottleSizes.join(', ')]);
  }
  rows.push(
    ['Neck finish', NECK_FINISHES[item.neck].label],
    ['Material', 'PET (polyethylene terephthalate)'],
    ['Colours', item.colours.join(', ')],
    ['Applications', item.applications.map((a) => APPLICATIONS[a].label).join(', ')],
    ['Dimensions & tolerances', 'On request'],
    ['Packing', 'On request'],
  );
  return rows;
}

export function ProductDetail({ item }: { item: CatalogueItem }) {
  const path = productPath(item);
  const line = item.kind === 'bottle' ? { name: 'PET Bottles', path: ROUTES.petBottles } : { name: 'PET Preforms', path: ROUTES.petPreforms };
  const trail = [{ name: 'Home', path: '/' }, { name: 'Products', path: ROUTES.products }, line, { name: item.name, path }];
  const compatible = compatibleItems(item);
  const quoteHref = `${ROUTES.quote}?product=${item.slug}`;
  const headline = item.kind === 'bottle' ? formatCapacity(item.capacityMl) : `${item.weightG} g`;
  const description = `${item.summary} ${NECK_FINISHES[item.neck].label} neck. Specifications, applications and quotes from EcoPack.`;

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path,
          title: item.name,
          description,
          dates: PRODUCT_DATES,
          trail,
          type: 'ItemPage',
          extra: [productNode(item)],
        })}
      />

      <section aria-labelledby="page-title" className="bg-surface">
        <div className="container-page py-10 md:py-14">
          <Breadcrumb trail={trail} />
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div aria-hidden="true" className="relative flex aspect-[4/3] items-end justify-center overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-white to-brand-50 pb-10">
              <div className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand-200" />
              {item.kind === 'bottle' ? <BottleArt className="relative h-[80%]" /> : <PreformArt className="relative h-[62%]" />}
            </div>
            <div>
              <p className="eyebrow">{line.name.replace(/s$/, '')}</p>
              <p className="mt-3 font-display text-5xl font-bold text-brand-700">{headline}</p>
              <h1 id="page-title" className="mt-2 text-3xl font-bold leading-tight md:text-4xl">
                {item.name}
              </h1>
              <p className="mt-4 text-lg">{item.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Key specifications">
                <li className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink shadow-sm">{NECK_FINISHES[item.neck].label}</li>
                {item.colours.map((c) => (
                  <li key={c} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink shadow-sm">{c}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={quoteHref} size="lg">
                  Request a quote
                  <Icon name="arrow-right" className="size-5" />
                </ButtonLink>
                <ButtonLink href={quoteHref} size="lg" variant="outline">
                  <Icon name="download" className="size-5" />
                  Request spec sheet
                </ButtonLink>
              </div>
              {item.sample ? <SampleNotice className="mt-6" /> : null}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="specs-title" className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 id="specs-title" className="text-h2">Technical specifications</h2>
            <dl className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line">
              {specRows(item).map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(9rem,40%)_1fr] gap-4 px-5 py-4 odd:bg-surface/60">
                  <dt className="font-medium text-muted">{k}</dt>
                  <dd className="font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted">{NECK_FINISHES[item.neck].note}.</p>
          </div>
          <aside aria-labelledby="apps-title" className="space-y-6">
            <div className="rounded-2xl bg-surface p-7">
              <h2 id="apps-title" className="text-xl font-semibold">Suitable for</h2>
              <ul className="mt-4 space-y-2">
                {item.applications.map((a) => (
                  <li key={a}>
                    <NavLink
                      href={`/industries/${APPLICATIONS[a].industry}`}
                      className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 font-medium text-ink hover:text-brand-700"
                    >
                      {APPLICATIONS[a].label}
                      <Icon name="arrow-right" className="size-4 text-brand-600" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line p-7">
              <h2 className="flex items-center gap-2 text-xl font-semibold">
                <Icon name="check-badge" className="size-6 text-brand-600" /> Quality
              </h2>
              <p className="mt-3">Every batch is checked for weight, dimensions and neck finish, with production records that trace it back to its materials and line.</p>
            </div>
          </aside>
        </div>
      </section>

      {compatible.length > 0 ? (
        <section aria-labelledby="compatible-title" className="section-y bg-surface">
          <div className="container-page">
            <h2 id="compatible-title" className="text-h2">
              {item.kind === 'bottle' ? 'Matching preforms' : 'Matching bottles'}
            </h2>
            <p className="mt-3 text-lg">Products that share the {NECK_FINISHES[item.neck].label} neck finish.</p>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {compatible.map((c) => (
                <li key={c.slug}>
                  <ProductCard item={c} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <QuoteCta {...FINAL_CTA} primary={{ label: 'Request a quote for this product', href: quoteHref }} />
    </>
  );
}

export function productMetaDescription(item: CatalogueItem) {
  return `${item.name}: ${item.summary} ${NECK_FINISHES[item.neck].label} neck, ${item.colours.join(' / ').toLowerCase()}. View specifications and request a quote from EcoPack.`;
}
