import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { NavLink } from '@/components/ui/NavLink';
import { ROUTES } from '@/content/routes';
import { NAVIGATION, SITE, UTILITY_NAV } from '@/content/site';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

const linkBase = 'rounded-md transition-colors hover:text-brand-600 data-pending:cursor-default data-pending:hover:text-inherit';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      {/* Utility bar */}
      <div className="hidden bg-navy-900 text-sm text-white/80 md:block">
        <div className="container-page flex h-10 items-center justify-between gap-6">
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-lime-400" aria-hidden="true" />
            {SITE.listing}
          </p>
          <ul className="flex items-center gap-6">
            {UTILITY_NAV.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className={`${linkBase} hover:text-white`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink href={ROUTES.urdu} className={`${linkBase} hover:text-white`} lang="ur">
                اردو
              </NavLink>
            </li>
            <li>
              <a href={`tel:${SITE.contact.phoneHref}`} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-lime-300">
                <Icon name="phone" className="size-4 text-lime-400" /> {SITE.contact.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="container-page flex h-20 items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5 text-[0.95rem] font-medium text-ink">
              {NAVIGATION.map((item) => (
                <li key={item.label} className="group relative">
                  {item.children ? (
                    // Parent items open their menu on hover or keyboard focus.
                    <button
                      type="button"
                      aria-haspopup="true"
                      className={`${linkBase} inline-flex items-center gap-1 px-3 py-2 group-focus-within:text-brand-600`}
                    >
                      {item.label}
                      <Icon name="chevron-down" className="size-4 opacity-60 transition group-hover:rotate-180 group-focus-within:rotate-180" />
                    </button>
                  ) : (
                    <NavLink href={item.href} className={`${linkBase} inline-flex px-3 py-2`}>
                      {item.label}
                    </NavLink>
                  )}
                  {item.children ? (
                    <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-1 pt-2 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="overflow-hidden rounded-card border border-line bg-white p-2 shadow-soft">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <NavLink
                              href={child.href}
                              className={`${linkBase} flex items-center justify-between gap-3 px-3 py-2.5 hover:bg-surface data-pending:text-muted data-pending:hover:bg-transparent`}
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ButtonLink href={ROUTES.inquirySection} size="sm">
                Send an inquiry
              </ButtonLink>
            </div>
            <MobileMenu items={NAVIGATION} utility={UTILITY_NAV} cta={{ label: 'Send an inquiry', href: ROUTES.inquirySection }} />
          </div>
        </div>
      </div>
    </header>
  );
}
