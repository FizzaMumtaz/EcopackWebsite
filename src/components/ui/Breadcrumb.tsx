import { Icon } from '@/components/Icon';
import { UI, type L, type Lang } from '@/content/i18n';
import { NavLink } from './NavLink';

export type Crumb = { name: L; path: string };

/** Visible breadcrumb. The same trail feeds breadcrumbNode() for BreadcrumbList JSON-LD. */
export function Breadcrumb({ trail, lang, tone = 'light' }: { trail: Crumb[]; lang: Lang; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <nav aria-label={UI.breadcrumb[lang]}>
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? 'text-white/70' : 'text-muted'}`}>
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={`${i}-${c.path}`} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={`font-medium ${dark ? 'text-white' : 'text-ink'}`}>
                  {c.name[lang]}
                </span>
              ) : (
                <>
                  <NavLink href={c.path} lang={lang} className={dark ? 'hover:text-lime-300' : 'hover:text-brand-700'}>
                    {c.name[lang]}
                  </NavLink>
                  <Icon name="chevron-down" className="size-3.5 -rotate-90 rtl:rotate-90" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
