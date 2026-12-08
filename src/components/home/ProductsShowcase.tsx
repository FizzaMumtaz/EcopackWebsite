import { BottleArt, PreformArt } from '@/components/art/PackagingArt';
import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PRODUCTS } from '@/content/home';

export function ProductsShowcase() {
  return (
    <section aria-labelledby="products-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="products-title"
          eyebrow="Our products"
          title="PET bottles and preforms, made to your specification"
          intro="Whether you fill finished bottles or blow your own, EcoPack supplies PET packaging matched to your product, line and volumes."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {PRODUCTS.map((p) => (
            <article
              key={p.title}
              className="reveal group relative grid overflow-hidden rounded-3xl border border-line bg-white sm:grid-cols-[1fr_auto]"
            >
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
                <ButtonLink href={p.href} className="mt-8">
                  {p.cta}
                  <Icon name="arrow-right" className="size-5" />
                </ButtonLink>
              </div>
              <div
                aria-hidden="true"
                className="relative hidden w-48 items-end justify-center bg-gradient-to-b from-brand-50 to-brand-100 pb-8 sm:flex md:w-56"
              >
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
  );
}
