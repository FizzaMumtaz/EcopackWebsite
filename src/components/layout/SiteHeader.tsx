import { Icon } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import { UI, type Lang } from '@/content/i18n';
import { NAVIGATION, SITE, SITE_UR, UTILITY_NAV } from '@/content/site';
import { DesktopNav } from './DesktopNav';
import { HeaderShell } from './HeaderShell';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

/** Header laid out like the original: top bar (language, CSR, Careers, phone), then logo and main menu. */
export function SiteHeader({ lang }: { lang: Lang }) {
  const home = lang === 'ur' ? '/ur' : '/';
  return (
    <HeaderShell>
      {/* Top bar */}
      <div className="bg-navy-900 text-sm text-white/80">
        <div className="container-page flex h-11 items-center justify-between gap-4">
          <p className="hidden items-center gap-2 md:flex">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-lime-400" />
            </span>
            {lang === 'ur' ? SITE_UR.listing : SITE.listing}
          </p>
          <div className="flex flex-1 items-center justify-between gap-5 md:flex-none md:justify-end">
            <LanguageSwitch />
            <ul className="hidden items-center gap-5 lg:flex">
              {UTILITY_NAV.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} lang={lang} className="transition-colors hover:text-lime-300">
                    {item.label[lang]}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a
              href={`tel:${SITE.contact.phoneHref}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-lime-300"
              dir="ltr"
            >
              <Icon name="phone" className="size-4 text-lime-400" /> {SITE.contact.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-white/95 backdrop-blur transition-shadow duration-300 supports-[backdrop-filter]:bg-white/85 group-data-[scrolled]/header:shadow-[0_10px_30px_-18px_rgb(10_28_20/0.35)]">
        <div className="container-page flex h-20 items-center justify-between gap-6 transition-[height] duration-300 group-data-[scrolled]/header:h-[4.25rem]">
          <Logo className="logo-target" svgClassName="h-11 w-auto md:h-12" homeHref={home} label={lang === 'ur' ? `${SITE_UR.legalName} — ${UI.home.ur}` : undefined} />
          <DesktopNav items={NAVIGATION} lang={lang} />
          <MobileMenu items={NAVIGATION} utility={UTILITY_NAV} lang={lang} />
        </div>
      </div>
    </HeaderShell>
  );
}
