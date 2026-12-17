import { Icon } from '@/components/Icon';
import { UI, type L, type Lang } from '@/content/i18n';
import { NavLink } from './NavLink';

/** `path` is left out for menu categories that have no page of their own: they show as plain text, not a link. */
export type Crumb = { name: L; path?: string };

/**
 * Visible breadcrumb. The same trail feeds breadcrumbNode() for BreadcrumbList JSON-LD.
 * Dark tone sits on photo banners, so it gets a frosted pill to stay readable over any image.
 */
export function Breadcrumb({ trail, lang, tone = 'light' }: { trail: Crumb[]; lang: Lang; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <nav aria-label={UI.breadcrumb[lang]}>
      <ol
        className={`inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl px-4 py-2 sm:rounded-full font-medium ${
          lang === 'ur' ? 'text-base' : 'text-sm sm:text-[0.95rem]'
        } ${
          dark
            ? 'border border-white/15 bg-navy-900/45 text-white/90 shadow-lg shadow-black/20 backdrop-blur-md'
            : 'border border-brand-100 bg-brand-50 text-body'
        }`}
      >
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={`${i}-${c.path ?? ''}`} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={`font-semibold ${dark ? 'text-lime-300' : 'text-brand-700'}`}>
                  {c.name[lang]}
                </span>
              ) : (
                <>
                  {c.path ? (
                    <NavLink
                      href={c.path}
                      lang={lang}
                      className={`inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:underline ${
                        dark ? 'hover:text-lime-300' : 'hover:text-brand-700'
                      }`}
                    >
                      {i === 0 && <Icon name="home" className="size-4 shrink-0" />}
                      {c.name[lang]}
                    </NavLink>
                  ) : (
                    <span className={dark ? 'text-white/65' : 'text-muted'}>{c.name[lang]}</span>
                  )}
                  <Icon
                    name="chevron-down"
                    className={`size-4 -rotate-90 rtl:rotate-90 ${dark ? 'text-lime-300/80' : 'text-brand-500'}`}
                  />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
