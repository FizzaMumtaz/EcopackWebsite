import { DIR, UI, type Lang } from '@/content/i18n';
import { LogoIntro } from './LogoIntro';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

/** Header, main and footer for one language. Urdu pages are wrapped right-to-left. */
export function SiteChrome({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div lang={lang} dir={DIR[lang]} className={lang === 'ur' ? 'font-urdu' : undefined}>
      <a href="#main" className="skip-link">
        {UI.skip[lang]}
      </a>
      <LogoIntro />
      <SiteHeader lang={lang} />
      <main id="main">{children}</main>
      <SiteFooter lang={lang} />
    </div>
  );
}
