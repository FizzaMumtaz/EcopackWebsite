import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';

type QuoteCtaProps = {
  title: string;
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function QuoteCta({ title, body, primary, secondary }: QuoteCtaProps) {
  return (
    <section aria-labelledby="cta-title" className="section-y">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-600 px-8 py-14 text-white md:px-16 md:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full bg-brand-500" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-40 size-72 rounded-full bg-brand-700/60" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <h2 id="cta-title" className="text-h2 text-white">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/85">{body}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={primary.href} variant="white" size="lg">
                {primary.label}
                <Icon name="arrow-right" className="size-5" />
              </ButtonLink>
              {secondary ? (
                <ButtonLink href={secondary.href} size="lg" variant="outline-light">
                  {secondary.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
