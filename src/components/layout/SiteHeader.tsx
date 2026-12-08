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
          <p>{SITE.listing}</p>
          <ul className="flex items-center gap-6">
            {SITE.contact.phone ? (
              <li>
                <a href={`tel:${SITE.contact.phone}`} className="inline-flex items-center gap-1.5 hover:text-white">
                  <Icon name="phone" className="size-4" /> {SITE.contact.phone}
                </a>
              </li>
            ) : null}
            {UTILITY_NAV.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className={`${linkBase} hover:text-white`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container-page flex h-18 items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1 text-[0.95rem] font-medium text-ink">
              {NAVIGATION.map((item) => (
                <li key={item.href} className="group relative">
                  <NavLink href={item.href} className={`${linkBase} inline-flex items-center gap-1 px-3 py-2`}>
                    {item.label}
                    {item.children ? <Icon name="chevron-down" className="size-4 opacity-60" /> : null}
                  </NavLink>
                  {item.children ? (
                    <div className="invisible absolute left-0 top-full z-50 w-80 translate-y-1 pt-2 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="rounded-card border border-line bg-white p-2 shadow-soft">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <NavLink href={child.href} className={`${linkBase} block px-3 py-2.5 hover:bg-surface`}>
                              <span className="block font-semibold text-ink">{child.label}</span>
                              {child.description ? <span className="block text-sm text-muted">{child.description}</span> : null}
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
              <ButtonLink href={ROUTES.quote} size="sm">
                Request a quote
              </ButtonLink>
            </div>
            <MobileMenu
              items={NAVIGATION}
              utility={UTILITY_NAV}
              quote={{ label: 'Request a quote', href: ROUTES.quote }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
