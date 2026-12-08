import { Icon } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import { INDUSTRIES } from '@/content/home';
import { ROUTES } from '@/content/routes';
import { LOCATIONS, SITE } from '@/content/site';
import { Logo } from './Logo';

const COLUMNS = [
  {
    title: 'Products',
    links: [
      { label: 'PET Bottles', href: ROUTES.petBottles },
      { label: 'PET Preforms', href: ROUTES.petPreforms },
      { label: 'Custom Packaging', href: ROUTES.customPackaging },
      { label: 'Technical Documents', href: ROUTES.technicalDocuments },
    ],
  },
  {
    title: 'Industries',
    links: INDUSTRIES.map((i) => ({ label: i.name, href: ROUTES.industry(i.slug) })),
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: ROUTES.about },
      { label: 'Capabilities', href: ROUTES.capabilities },
      { label: 'Quality & Safety', href: ROUTES.quality },
      { label: 'Sustainability', href: ROUTES.sustainability },
      { label: 'Investors', href: ROUTES.investors },
      { label: 'Careers', href: ROUTES.careers },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Request a Quote', href: ROUTES.quote },
      { label: 'Contact Us', href: ROUTES.contact },
      { label: 'FAQs', href: ROUTES.faqs },
      { label: 'News & Insights', href: ROUTES.news },
    ],
  },
];

const linkClass = 'text-white/75 transition-colors hover:text-white data-pending:hover:text-white/75';

export function SiteFooter() {
  return (
    <footer className="bg-navy-900 text-white/75">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm">
            PET bottle and PET preform manufacturer in Pakistan, supplying beverage, water, juice, edible oil and
            pharmaceutical brands at home and abroad.
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            {LOCATIONS.map((l) => (
              <li key={l.name} className="flex items-start gap-2">
                <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-brand-300" />
                <span>
                  <span className="text-white">{l.name}</span> — {l.city}
                </span>
              </li>
            ))}
            {SITE.contact.email ? (
              <li className="flex items-center gap-2">
                <Icon name="mail" className="size-4 text-brand-300" />
                <a href={`mailto:${SITE.contact.email}`} className={linkClass}>
                  {SITE.contact.email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-display text-base font-semibold text-white">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <NavLink href={link.href} className={linkClass}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
          <p>{SITE.listing}</p>
        </div>
      </div>
    </footer>
  );
}
