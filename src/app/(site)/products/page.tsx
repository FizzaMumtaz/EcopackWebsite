import type { Metadata } from 'next';
import { BottleArt, PreformArt } from '@/components/art/PackagingArt';
import { Icon } from '@/components/Icon';
import { SampleNotice } from '@/components/products/SampleNotice';
import { PageHero } from '@/components/sections/PageHero';
import { QuoteCta } from '@/components/sections/QuoteCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BOTTLES, PREFORMS, hasSampleData } from '@/content/catalogue';
import { FINAL_CTA, PRODUCTS } from '@/content/home';
import { PRODUCT_DATES, PRODUCTS_HUB } from '@/content/products';
import { ROUTES } from '@/content/routes';
import { pageMetadata } from '@/lib/metadata';
import { pageJsonLd } from '@/lib/schema/pages';

const PATH = ROUTES.products;
const TRAIL = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: PATH },
];

export const metadata: Metadata = pageMetadata({ ...PRODUCTS_HUB.meta, path: PATH });

export default function ProductsPage() {
  const counts = { bottle: BOTTLES.length, preform: PREFORMS.length };
  return (
    <>
      <JsonLd data={pageJsonLd({ path: PATH, ...PRODUCTS_HUB.meta, dates: PRODUCT_DATES, trail: TRAIL, type: 'CollectionPage' })} />
      <PageHero trail={TRAIL} eyebrow={PRODUCTS_HUB.eyebrow} title={PRODUCTS_HUB.title} intro={PRODUCTS_HUB.intro} />

      <section aria-labelledby="lines-title" className="section-y">
        <div className="container-page">
          <h2 id="lines-title" className="sr-only">
            Product lines
          </h2>
          {hasSampleData() ? <SampleNotice className="mb-8" /> : null}
          <div className="grid gap-6 lg:grid-cols-2">
            {PRODUCTS.map((p) => (
              <article key={p.title} className="group grid overflow-hidden rounded-3xl border border-line bg-white sm:grid-cols-[1fr_auto]">
                <div className="p-8 md:p-10">
                  <p className="eyebrow">{p.kicker}</p>
                  <h3 className="mt-2 text-3xl font-bold">{p.title}</h3>
                  <p className="mt-4">{p.summary}</p>
                  <ul className="mt-6 space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-ink">
                        <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={2.25} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <ButtonLink href={p.href}>
                      {p.cta}
                      <Icon name="arrow-right" className="size-5" />
                    </ButtonLink>
                    <span className="text-sm text-muted">{counts[p.art]} products in the catalogue</span>
                  </div>
                </div>
                <div aria-hidden="true" className="relative hidden w-48 items-end justify-center bg-gradient-to-b from-brand-50 to-brand-100 pb-8 sm:flex md:w-56">
                  {p.art === 'bottle' ? (
                    <BottleArt className="h-64 transition-transform duration-500 group-hover:-translate-y-2" />
                  ) : (
                    <PreformArt className="h-52 transition-transform duration-500 group-hover:-translate-y-2" />
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="choose-title" className="section-y bg-surface">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            id="choose-title"
            eyebrow="Bottles vs preforms"
            title={PRODUCTS_HUB.choose.title}
            intro="Your production setup decides it. Use this quick comparison, or ask our team for advice."
          />
          <div className="min-w-0 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full text-left text-sm sm:text-base">
              <caption className="sr-only">Comparison of PET bottles and PET preforms</caption>
              <thead className="bg-navy-900 text-white">
                <tr>
                  <th scope="col" className="px-3 py-4 sm:px-5 font-semibold">If…</th>
                  <th scope="col" className="px-3 py-4 sm:px-5 text-center font-semibold">PET bottles</th>
                  <th scope="col" className="px-3 py-4 sm:px-5 text-center font-semibold">PET preforms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PRODUCTS_HUB.choose.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className="px-3 py-4 sm:px-5 font-medium text-ink">{r.label}</th>
                    {[r.bottles, r.preforms].map((ok, i) => (
                      <td key={i} className="px-3 py-4 sm:px-5 text-center">
                        {ok ? (
                          <Icon name="check" title="Recommended" className="mx-auto size-6 text-brand-600" strokeWidth={2.5} />
                        ) : (
                          <span className="text-muted">
                            —<span className="sr-only">Not recommended</span>
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="custom-title" className="section-y">
        <div className="container-page">
          <div className="grid gap-6 rounded-3xl border border-line p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
            <div>
              <h2 id="custom-title" className="text-h2">{PRODUCTS_HUB.custom.title}</h2>
              <p className="mt-4 max-w-2xl text-lg">{PRODUCTS_HUB.custom.body}</p>
            </div>
            <ButtonLink href={PRODUCTS_HUB.custom.cta.href} size="lg" variant="outline">
              {PRODUCTS_HUB.custom.cta.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      <QuoteCta {...FINAL_CTA} />
    </>
  );
}
