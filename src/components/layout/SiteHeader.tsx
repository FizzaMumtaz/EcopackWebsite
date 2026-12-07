import Link from 'next/link';
import { NavLink } from '@/components/ui/NavLink';
import { NAVIGATION, SITE } from '@/content/site';

/** Placeholder header. The final design (logo, dropdowns, mobile menu) comes with the page designs. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page flex min-h-16 items-center justify-between gap-6">
        <Link href="/" className="font-display text-2xl font-bold text-brand-700">
          {SITE.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-6 text-sm font-medium text-ink">
            {NAVIGATION.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className="hover:text-brand-600">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
