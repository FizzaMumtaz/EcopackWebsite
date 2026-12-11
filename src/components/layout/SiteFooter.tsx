import Image from 'next/image';
import bureauVeritas from '@/assets/ecopack/badges/bureau-veritas.png';
import jamaPunji from '@/assets/ecopack/badges/jama-punji.png';
import secpEmblem from '@/assets/ecopack/badges/secp-emblem.png';
import { InViewGroup } from '@/components/ecopack/InViewGroup';
import { Icon } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import { CONTACT_PERSON, CONTENT_DATES, REGISTERED_OFFICE, REGULATORY } from '@/content/ecopack';
import { UI, type Lang } from '@/content/i18n';
import { DOCS, ROUTES } from '@/content/routes';
import { FOOTER_NAV, NAV_LABELS, SITE, SITE_UR } from '@/content/site';
import { Logo } from './Logo';

const badgeCard =
  'beam logo-card group relative flex h-full min-h-28 items-center justify-center overflow-hidden rounded-2xl bg-white px-6 ring-1 ring-line shadow-[0_10px_30px_-20px_rgb(10_28_20/0.35)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-22px_rgb(0_95_42/0.4)] hover:ring-brand-200';

const linkClass = 'text-white/70 transition-colors hover:text-lime-300';

const UPDATED = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(CONTENT_DATES.modified));

export function SiteFooter({ lang }: { lang: Lang }) {
  const plant = REGISTERED_OFFICE;
  return (
    <footer className="bg-navy-900 text-white/70">
      {/* Accreditation and investor-protection links, as at the foot of the original homepage */}
      <div className="border-t border-line bg-white">
        <InViewGroup className="badges container-page py-10">
          <ul className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_2.2fr]">
            <li className="badge-item" style={{ '--d': '0s', '--bd': '0s' } as React.CSSProperties}>
              <div className={badgeCard}>
                <span aria-hidden="true" className="logo-card-shine pointer-events-none absolute inset-y-0 -start-1/3 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                <Image src={bureauVeritas} alt="Bureau Veritas Certification" sizes="220px" quality={90} className="h-20 w-auto object-contain transition duration-500 group-hover:scale-105" />
              </div>
            </li>
            <li className="badge-item" style={{ '--d': '.12s', '--bd': '-1.6s' } as React.CSSProperties}>
              <a href={REGULATORY.jamaPunji} target="_blank" rel="noopener noreferrer" className={badgeCard}>
                <span aria-hidden="true" className="logo-card-shine pointer-events-none absolute inset-y-0 -start-1/3 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                <Image src={jamaPunji} alt={`Jama Punji — investor education by SECP ${UI.opensNewTab[lang]}`} sizes="200px" quality={90} className="h-20 w-auto object-contain transition duration-500 group-hover:scale-105" />
              </a>
            </li>
            <li className="badge-item sm:col-span-2 lg:col-span-1" style={{ '--d': '.24s', '--bd': '-3.2s' } as React.CSSProperties}>
              {/* The SECP service-desk banner, rebuilt with real text so it stays sharp. */}
              <a href={REGULATORY.secpServiceDesk} target="_blank" rel="noopener noreferrer" className={`${badgeCard} justify-start gap-5 px-5 py-4`} dir="ltr">
                <span aria-hidden="true" className="logo-card-shine pointer-events-none absolute inset-y-0 -start-1/3 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                <Image src={secpEmblem} alt="" sizes="72px" className="h-[4.5rem] w-auto shrink-0 transition duration-500 group-hover:scale-105" />
                <span className="min-w-0 flex-1 text-start">
                  <span className="block font-display text-lg font-bold tracking-wide text-[#3ab54a]">SERVICE DESK – CLICK ME</span>
                  <span className="mt-2 grid gap-x-4 gap-y-2 text-[0.72rem] leading-tight text-ink sm:grid-cols-[auto_auto_auto]">
                    <span className="flex items-start gap-1.5 sm:border-e sm:border-dashed sm:border-line sm:pe-3">
                      <Icon name="phone" className="office-ring mt-0.5 size-4 shrink-0 text-[#1f6fb5]" />
                      <span><span className="block text-sm font-bold">Toll Free</span>(From Landline Only)<span className="block text-sm font-bold">0800-88008</span></span>
                    </span>
                    <span className="flex items-start gap-1.5 sm:border-e sm:border-dashed sm:border-line sm:pe-3">
                      <Icon name="globe" className="mt-0.5 size-4 shrink-0 text-[#1f6fb5]" />
                      <span className="min-w-0"><span className="block text-sm font-bold">Complaints</span>http://sdms.gov.pk<span className="block">complaints@secp.gov.pk</span></span>
                    </span>
                    <span className="flex items-start gap-1.5">
                      <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-[#1f6fb5]" />
                      <span className="min-w-0"><span className="block text-sm font-bold">Queries</span><span>queries@secp.gov.pk</span></span>
                    </span>
                  </span>
                </span>
                <span className="sr-only">SECP Service Desk Management System {UI.opensNewTab[lang]}</span>
              </a>
            </li>
          </ul>
        </InViewGroup>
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
