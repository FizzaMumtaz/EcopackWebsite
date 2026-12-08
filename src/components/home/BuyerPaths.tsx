import { Icon } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BUYER_PATHS } from '@/content/home';

/** Routes each visitor type straight to the journey they need (buyer, procurement, engineer, export). */
export function BuyerPaths() {
  return (
    <section aria-labelledby="paths-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="paths-title"
          eyebrow="Find what you need"
          title="Start where you are in your search"
          align="center"
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {BUYER_PATHS.map((p) => (
            <li key={p.title} className="reveal flex flex-col rounded-2xl border border-line bg-white p-7">
              <span className="flex size-12 items-center justify-center rounded-xl bg-navy-900 text-brand-300">
                <Icon name={p.icon} />
              </span>
              <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-muted">{p.audience}</p>
              <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 flex-1">{p.body}</p>
              <NavLink
                href={p.href}
                className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-600"
              >
                {p.cta}
                <Icon name="arrow-right" className="size-4" />
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
