import { Icon } from '@/components/Icon';
import { UI, type L, type Lang } from '@/content/i18n';

export type DocItem = { title: L; href?: string; meta?: string };

function kind(href: string): string {
  if (href.includes('drive.google.com')) return 'VIDEO';
  const ext = /\.([a-z0-9]+)(?:[?#]|$)/i.exec(href)?.[1]?.toUpperCase();
  return ext ?? 'LINK';
}

/** A list of downloadable documents with a file-type badge; opens in a new tab. */
export function DocList({ items, lang, empty }: { items: DocItem[]; lang: Lang; empty?: string }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((d, i) => (
        <li key={`${d.href ?? d.title.en}-${i}`}>
          {d.href ? (
            <a
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 px-4 py-3.5 transition hover:bg-brand-50/60 sm:px-5"
            >
              <span className="flex size-11 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-500 group-hover:text-white">
                <Icon name="document" className="size-5" />
                <span className="text-[0.55rem] font-bold leading-none" dir="ltr">
                  {kind(d.href)}
                </span>
              </span>
              <span className="min-w-0 flex-1">
                {d.meta ? (
                  <span className="block text-xs font-semibold text-brand-600" dir="ltr">
                    {d.meta}
                  </span>
                ) : null}
                <span className="block font-medium text-ink group-hover:text-brand-800">{d.title[lang]}</span>
              </span>
              <Icon name="download" className="size-5 shrink-0 text-muted transition group-hover:translate-y-0.5 group-hover:text-brand-600" />
              <span className="sr-only">{UI.opensNewTab[lang]}</span>
            </a>
          ) : (
            <div className="flex items-center gap-4 px-4 py-3.5 sm:px-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface text-muted">
                <Icon name="calendar" className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                {d.meta ? (
                  <span className="block text-xs font-semibold text-brand-600" dir="ltr">
                    {d.meta}
                  </span>
                ) : null}
                <span className="block font-medium text-ink">{d.title[lang]}</span>
                {empty ? <span className="block text-xs text-muted">{empty}</span> : null}
              </span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
