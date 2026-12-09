import { BottleArt, PreformArt } from '@/components/art/PackagingArt';
import { Icon } from '@/components/Icon';
import { CatalogueBrowser } from '@/components/products/CatalogueBrowser';
import { SampleNotice } from '@/components/products/SampleNotice';
import { FaqSection } from '@/components/sections/FaqSection';
import { PageHero } from '@/components/sections/PageHero';
import { QuoteCta } from '@/components/sections/QuoteCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { ButtonLink } from '@/components/ui/Button';
import type { CatalogueItem } from '@/content/catalogue';
import type { Faq } from '@/content/home';
import { FINAL_CTA } from '@/content/home';
import { PRODUCT_DATES } from '@/content/products';
import { ROUTES } from '@/content/routes';
import { itemListNode, pageJsonLd } from '@/lib/schema/pages';

type Props = {
  kind: 'bottle' | 'preform';
  path: string;
  name: string;
  content: {
    meta: { title: string; description: string };
    eyebrow: string;
    title: string;
    intro: string;
    faqs: Faq[];
    steps?: string[];
  };
  items: CatalogueItem[];
};

export function ProductLinePage({ kind, path, name, content, items }: Props) {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: ROUTES.products },
    { name, path },
  ];
  const sample = items.some((i) => i.sample);

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path,
          ...content.meta,
          dates: PRODUCT_DATES,
          trail,
          type: 'CollectionPage',
          faqs: content.faqs,
          extra: [itemListNode(path, items)],
        })}
      />
      <PageHero
        trail={trail}
        eyebrow={content.eyebrow}
        title={content.title}
        intro={content.intro}
        actions={
          <>
            <ButtonLink href="#catalogue" size="lg">
              Browse the range
            </ButtonLink>
            <ButtonLink href={`${ROUTES.quote}?product=${kind === 'bottle' ? 'bottles' : 'preforms'}`} size="lg" variant="outline">
              Request a quote
            </ButtonLink>
          </>
        }
        aside={
          <div aria-hidden="true" className="relative mx-auto flex aspect-square max-w-sm items-end justify-center rounded-full border border-brand-200 bg-white/70 pb-10 shadow-soft">
            {kind === 'bottle' ? <BottleArt className="float-slow h-[80%]" /> : <PreformArt className="float-slow h-[62%]" />}
          </div>
        }
      >
        {content.steps ? (
          <ol className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-4">
            {content.steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium text-ink shadow-sm">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        ) : null}
      </PageHero>

      <section id="catalogue" aria-labelledby="catalogue-title" className="section-y scroll-mt-32">
        <div className="container-page">
          <h2 id="catalogue-title" className="text-h2 mb-10">
            {kind === 'bottle' ? 'Find your PET bottle' : 'Find your PET preform'}
          </h2>
          {sample ? <SampleNotice className="mb-8" /> : null}
          <CatalogueBrowser items={items} kind={kind} />
        </div>
      </section>

      <section aria-labelledby="specs-help-title" className="pb-16 md:pb-20">
        <div className="container-page">
          <div className="grid gap-6 rounded-3xl bg-navy-900 p-8 text-white md:grid-cols-[auto_1fr_auto] md:items-center md:p-10">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-500">
              <Icon name="document" className="size-7" />
            </span>
            <div>
              <h2 id="specs-help-title" className="text-2xl font-semibold text-white">
                Need technical drawings or a specification sheet?
              </h2>
              <p className="mt-2 text-white/75">
                Request detailed specifications for any product — dimensions, tolerances and packing information — and our technical team will send them to you.
              </p>
            </div>
            <ButtonLink href={`${ROUTES.quote}?product=${kind === 'bottle' ? 'bottles' : 'preforms'}`} variant="white">
              Request specifications
            </ButtonLink>
          </div>
        </div>
      </section>

      <FaqSection id="faq-title" eyebrow="FAQs" title={`${name}: common questions`} faqs={content.faqs} />
      <QuoteCta {...FINAL_CTA} />
    </>
  );
}
