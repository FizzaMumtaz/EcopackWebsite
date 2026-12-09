import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/products/ProductCard';
import { SampleNotice } from '@/components/products/SampleNotice';
import { FaqSection } from '@/components/sections/FaqSection';
import { PageHero } from '@/components/sections/PageHero';
import { QuoteCta } from '@/components/sections/QuoteCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { ButtonLink } from '@/components/ui/Button';
import { NavLink } from '@/components/ui/NavLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { itemsForIndustry } from '@/content/catalogue';
import { INDUSTRIES, INDUSTRIES_PAGE, findIndustry } from '@/content/industries';
import { ROUTES } from '@/content/routes';
import { pageMetadata } from '@/lib/metadata';
import { itemListNode, pageJsonLd } from '@/lib/schema/pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ind = findIndustry((await params).slug);
  if (!ind) return {};
  return pageMetadata({ ...ind.meta, path: ROUTES.industry(ind.slug) });
}

export default async function IndustryPage({ params }: Props) {
  const ind = findIndustry((await params).slug);
  if (!ind) notFound();

  const path = ROUTES.industry(ind.slug);
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Industries', path: ROUTES.industries },
    { name: ind.name, path },
  ];
  const items = itemsForIndustry(ind.slug);
  const quoteHref = `${ROUTES.quote}?industry=${ind.slug}`;
  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path,
          ...ind.meta,
          dates: INDUSTRIES_PAGE.dates,
          trail,
          faqs: ind.faqs,
          extra: items.length ? [itemListNode(path, items)] : [],
        })}
      />
      <PageHero
        trail={trail}
        eyebrow={ind.name}
        title={ind.hero.title}
        intro={ind.hero.intro}
        actions={
          <>
            <ButtonLink href={quoteHref} size="lg">
              Request a quote
              <Icon name="arrow-right" className="size-5" />
            </ButtonLink>
            {items.length ? (
              <ButtonLink href="#products" size="lg" variant="outline">
                Suitable products
              </ButtonLink>
            ) : null}
          </>
        }
        aside={
          <div aria-hidden="true" className="mx-auto flex aspect-square max-w-xs items-center justify-center rounded-full border border-brand-200 bg-white/70 shadow-soft">
            <span className="flex size-36 items-center justify-center rounded-full bg-brand-500 text-white">
              <Icon name={ind.icon} className="size-20" strokeWidth={1.4} />
            </span>
          </div>
        }
      />

      {/* What this industry needs */}
      <section aria-labelledby="needs-title" className="section-y">
        <div className="container-page">
          <SectionHeading id="needs-title" eyebrow="The challenge" title={`What ${ind.name.toLowerCase()} packaging needs`} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {ind.needs.map((n, i) => (
              <li key={n.title} className="rounded-2xl border border-line p-7">
                <span className="font-display text-4xl font-bold text-brand-200" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{n.title}</h3>
                <p className="mt-2">{n.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What EcoPack provides + why */}
      <section aria-labelledby="provides-title" className="section-y bg-navy-900 text-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="provides-title" tone="dark" eyebrow="Our solution" title="What EcoPack provides" />
            <ul className="mt-8 space-y-4">
              {ind.provides.map((p) => (
                <li key={p} className="flex items-start gap-3 text-lg">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-500">
                    <Icon name="check" className="size-4" strokeWidth={2.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-white">Why {ind.name.toLowerCase()} brands choose EcoPack</h2>
            <ul className="mt-6 space-y-4 text-white/80">
              {ind.why.map((w) => (
                <li key={w} className="flex items-start gap-3">
                  <Icon name="check-badge" className="mt-0.5 size-6 shrink-0 text-brand-300" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Suitable products */}
      {items.length > 0 ? (
        <section id="products" aria-labelledby="products-title" className="section-y scroll-mt-32">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                id="products-title"
                eyebrow="Suitable products"
                title={`PET bottles and preforms for ${ind.name.toLowerCase()}`}
              />
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={ROUTES.petBottles} variant="outline" size="sm">All PET bottles</ButtonLink>
                <ButtonLink href={ROUTES.petPreforms} variant="outline" size="sm">All PET preforms</ButtonLink>
              </div>
            </div>
            {items.some((i) => i.sample) ? <SampleNotice className="mt-8" /> : null}
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item) => (
                <li key={item.slug}>
                  <ProductCard item={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <FaqSection id="faq-title" eyebrow="FAQs" title={`${ind.name}: common questions`} faqs={ind.faqs} />

      {/* Other industries */}
      <section aria-labelledby="other-title" className="section-y">
        <div className="container-page">
          <h2 id="other-title" className="text-2xl font-semibold">Other industries we serve</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <NavLink
                  href={ROUTES.industry(o.slug)}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 font-medium text-ink hover:border-brand-300 hover:text-brand-700"
                >
                  <Icon name={o.icon} className="size-5 text-brand-600" />
                  {o.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteCta
        title={`Let’s talk about your ${ind.name.toLowerCase()} packaging`}
        body="Tell us your product, bottle sizes and volumes. We will recommend the right PET bottle or preform and send you a quotation."
        primary={{ label: 'Request a quote', href: quoteHref }}
        secondary={{ label: 'Contact us', href: ROUTES.contact }}
      />
    </>
  );
}
