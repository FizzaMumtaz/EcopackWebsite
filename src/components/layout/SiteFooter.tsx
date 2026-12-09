import Image from 'next/image';
import bureauVeritas from '@/assets/ecopack/bureau-veritas.png';
import jamaPunji from '@/assets/ecopack/jamapungi.png';
import secpDesk from '@/assets/ecopack/secp-service-desk.jpg';
import { Icon } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import { CONTACT_PERSON, OFFICES, REGULATORY } from '@/content/ecopack';
import { ROUTES } from '@/content/routes';
import { FOOTER_NAV, SITE } from '@/content/site';
import { Logo } from './Logo';

const linkClass = 'text-white/70 transition-colors hover:text-lime-300 data-pending:hover:text-white/70';

export function SiteFooter() {
  const plant = OFFICES[0];
  return (
    <footer className="bg-navy-900 text-white/70">
      {/* Accreditation and investor-protection links, as at the foot of the original homepage */}
      <div className="border-b border-white/10 bg-white">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-12 gap-y-6 py-8">
          <Image src={bureauVeritas} alt="Bureau Veritas Certification" className="h-16 w-auto" sizes="140px" />
          <a href={REGULATORY.jamaPunji} target="_blank" rel="noopener noreferrer" className="transition hover:opacity-80">
            <Image src={jamaPunji} alt="Jama Punji — investor education by SECP (opens in a new tab)" className="h-16 w-auto" sizes="140px" />
          </a>
          <a href={REGULATORY.secpServiceDesk} target="_blank" rel="noopener noreferrer" className="transition hover:opacity-80">
            <Image src={secpDesk} alt="SECP Service Desk Management System (opens in a new tab)" className="h-12 w-auto" sizes="260px" />
          </a>
        </div>
      </div>

      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <Logo onDark />
          <p className="mt-6 max-w-sm text-white/80">{SITE.tagline}.</p>
          {plant ? (
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-lime-400" />
                <span>
                  <span className="block font-semibold text-white">{plant.title}</span>
                  {plant.address.join(' ')}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-lime-400" />
                <span>{plant.phones.join(' · ')}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="mail" className="size-4 shrink-0 text-lime-400" />
                <a href={`mailto:${CONTACT_PERSON.email}`} className={linkClass}>
                  {CONTACT_PERSON.email}
                </a>
              </li>
            </ul>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {FOOTER_NAV.map((col) => (
            <nav key={col.label} aria-label={`Footer — ${col.label}`}>
              <h2 className="font-display text-base font-semibold text-white">{col.label}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.children?.map((link) => (
                  <li key={link.label}>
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
        <div className="container-page flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}, Pakistan. {SITE.listing}.
          </p>
          <ul className="flex gap-6">
            <li>
              <NavLink href={ROUTES.wasteSaleContract} className={linkClass}>
                Contract
              </NavLink>
            </li>
            <li>
              <NavLink href={ROUTES.sitemapPage} className={linkClass}>
                Sitemap
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
