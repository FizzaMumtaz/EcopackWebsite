import Image from 'next/image';
import bureauVeritas from '@/assets/ecopack/bureau-veritas.png';
import jamaPunji from '@/assets/ecopack/jamapungi.png';
import secpDesk from '@/assets/ecopack/secp-service-desk.jpg';
import { Icon } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import { CONTACT_PERSON, CONTENT_DATES, REGISTERED_OFFICE, REGULATORY } from '@/content/ecopack';
import { UI, type Lang } from '@/content/i18n';
import { DOCS, ROUTES } from '@/content/routes';
import { FOOTER_NAV, NAV_LABELS, SITE, SITE_UR } from '@/content/site';
import { Logo } from './Logo';

const linkClass = 'text-white/70 transition-colors hover:text-lime-300';

const UPDATED = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(CONTENT_DATES.modified));

export function SiteFooter({ lang }: { lang: Lang }) {
  const plant = REGISTERED_OFFICE;
  return (
    <footer className="bg-navy-900 text-white/70">
      {/* Accreditation and investor-protection links, as at the foot of the original homepage */}
      <div className="bg-white">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-14 gap-y-6 border-t border-line py-9">
          <Image src={bureauVeritas} alt="Bureau Veritas Certification" className="h-16 w-auto" sizes="140px" />
          <a href={REGULATORY.jamaPunji} target="_blank" rel="noopener noreferrer" className="transition hover:-translate-y-0.5 hover:opacity-85">
            <Image src={jamaPunji} alt={`Jama Punji — investor education by SECP ${UI.opensNewTab[lang]}`} className="h-16 w-auto" sizes="140px" />
          </a>
          <a href={REGULATORY.secpServiceDesk} target="_blank" rel="noopener noreferrer" className="transition hover:-translate-y-0.5 hover:opacity-85">
            <Image src={secpDesk} alt={`SECP Service Desk Management System ${UI.opensNewTab[lang]}`} className="h-12 w-auto" sizes="260px" />
          </a>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -end-40 -top-40 size-[28rem] rounded-full bg-brand-500/10 blur-3xl" />
        <div className="container-page relative grid gap-12 py-16 xl:grid-cols-[1fr_3fr]">
          <div>
            <Logo onDark id="logo-footer" homeHref={lang === 'ur' ? '/ur' : '/'} label={lang === 'ur' ? `${SITE_UR.legalName} — ${UI.home.ur}` : undefined} />
            <ul className="mt-8 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-lime-400" />
                <span>
                  <span className="block font-semibold text-white">{plant.title[lang]}</span>
                  {plant.address[lang]}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-lime-400" />
                <span>{plant.phones.map((p) => p[lang]).join(' · ')}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="mail" className="size-4 shrink-0 text-lime-400" />
                <a href={`mailto:${CONTACT_PERSON.email}`} className={linkClass}>
                  {CONTACT_PERSON.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
            <nav aria-label={NAV_LABELS.home[lang]}>
              <h2 className="text-base font-semibold text-white">
                <NavLink href={ROUTES.home} lang={lang} className="hover:text-lime-300">
                  {NAV_LABELS.home[lang]}
                </NavLink>
              </h2>
            </nav>
            {FOOTER_NAV.map((col) => (
              <nav key={col.label.en} aria-label={col.label[lang]}>
                <h2 className="text-base font-semibold text-white">{col.label[lang]}</h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.children?.map((link) => (
                    <li key={link.label.en}>
                      <NavLink href={link.href} lang={lang} className={linkClass}>
                        {link.label[lang]}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {lang === 'ur' ? SITE_UR.legalName : SITE.legalName} · {lang === 'ur' ? SITE_UR.listing : SITE.listing} ·{' '}
            {UI.lastUpdated[lang]}: <span dir="ltr">{UPDATED}</span>
          </p>
          <ul className="flex gap-6">
            <li>
              <NavLink href={DOCS.wasteSaleContract} lang={lang} className={linkClass}>
                {UI.contract[lang]}
              </NavLink>
            </li>
            <li>
              <NavLink href={ROUTES.sitemapPage} lang={lang} className={linkClass}>
                {UI.sitemap[lang]}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
