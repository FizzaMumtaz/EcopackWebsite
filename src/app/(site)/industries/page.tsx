import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { PageHero } from '@/components/sections/PageHero';
import { QuoteCta } from '@/components/sections/QuoteCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { itemsForIndustry } from '@/content/catalogue';
import { FINAL_CTA } from '@/content/home';
import { INDUSTRIES, INDUSTRIES_PAGE } from '@/content/industries';
import { ROUTES } from '@/content/routes';
import { pageMetadata } from '@/lib/metadata';
import { pageJsonLd } from '@/lib/schema/pages';
import { absoluteUrl } from '@/lib/schema/shared';

const PATH = ROUTES.industries;
const TRAIL = [
  { name: 'Home', path: '/' },
  { name: 'Industries', path: PATH },
];

export const metadata: Metadata = pageMetadata({ ...INDUSTRIES_PAGE.meta, path: PATH });

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: PATH,
          ...INDUSTRIES_PAGE.meta,
          dates: INDUSTRIES_PAGE.dates,
          trail: TRAIL,
          type: 'CollectionPage',
          extra: [
            {
              '@type': 'ItemList',
              '@id': `${absoluteUrl(PATH)}#industries`,
              itemListElement: INDUSTRIES.map((ind, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: ind.name,
                url: absoluteUrl(ROUTES.industry(ind.slug)),
              })),
            },
          ],
        })}
      />
      <PageHero trail={TRAIL} eyebrow="Industries" title={INDUSTRIES_PAGE.title} intro={INDUSTRIES_PAGE.intro} />

      <section aria-labelledby="list-title" className="section-y">
        <div className="container-page">
          <h2 id="list-title" className="sr-only">Industries we serve</h2>
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {INDUSTRIES.map((ind) => {
              const count = itemsForIndustry(ind.slug).length;
              return (
                <li key={ind.slug}>
                  <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-8 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft">
                    <span className="flex size-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-500 group-hover:text-white">
                      <Icon name={ind.icon} className="size-8" />
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold">
                      <Link href={ROUTES.industry(ind.slug)} className="after:absolute after:inset-0 after:rounded-3xl">
                        {ind.name}
                      </Link>
                    </h3>
                    <p className="mt-3 flex-1">{ind.blurb}</p>
                    <ul className="mt-5 space-y-1.5 text-sm">
                      {ind.needs.slice(0, 3).map((n) => (
                        <li key={n.title} className="flex items-center gap-2 text-ink">
                          <Icon name="check" className="size-4 text-brand-600" strokeWidth={2.25} />
                          {n.title}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 flex items-center justify-between border-t border-line pt-5 text-sm">
                      <span className="text-muted">{count} matching products</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-brand-700" aria-hidden="true">
                        Explore <Icon name="arrow-right" className="size-4 transition group-hover:translate-x-0.5" />
                      </span>
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <QuoteCta
        title="Don’t see your industry?"
        body="PET suits many liquid products. Tell us what you need to bottle and our team will recommend a suitable bottle or preform."
        primary={FINAL_CTA.primary}
        secondary={FINAL_CTA.secondary}
      />
    </>
  );
}
