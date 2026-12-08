import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { NavLink } from '@/components/ui/NavLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { INDUSTRIES } from '@/content/home';
import { ROUTES } from '@/content/routes';

export function IndustriesGrid() {
  return (
    <section aria-labelledby="industries-title" className="section-y bg-surface">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="industries-title"
            eyebrow="Industries we serve"
            title="PET packaging for every liquid you bottle"
            intro="From still water to carbonated drinks, juices, edible oil and pharmaceutical syrups — we supply PET packaging built for the demands of your category."
          />
          <ButtonLink href={ROUTES.industries} variant="outline">
            All industries
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <li key={ind.slug} className="reveal">
              <NavLink
                href={ROUTES.industry(ind.slug)}
                className="group flex h-full gap-5 rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft data-pending:hover:translate-y-0 data-pending:hover:border-line data-pending:hover:shadow-none"
              >
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Icon name={ind.icon} className="size-7" />
                </span>
                <span>
                  <span className="block font-display text-xl font-semibold text-ink">{ind.name}</span>
                  <span className="mt-1.5 block text-[0.95rem]">{ind.blurb}</span>
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
