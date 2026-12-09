'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { langOf, switchPath, UI } from '@/content/i18n';

/**
 * "Choose your language" from the original top bar, as a two-option switch.
 * Every page exists in both languages, so it links straight to the same page in the other language.
 * The current hash (e.g. #contact) is kept so visitors stay on the same section.
 */
export function LanguageSwitch({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const pathname = usePathname() || '/';
  const lang = langOf(pathname);
  const options = [
    { code: 'en' as const, label: 'English', href: switchPath(pathname, 'en') },
    { code: 'ur' as const, label: 'اردو', href: switchPath(pathname, 'ur') },
  ];
  const base = tone === 'dark' ? 'bg-white/10 ring-white/15' : 'bg-surface ring-line';
  const idle = tone === 'dark' ? 'text-white/75 hover:text-white' : 'text-body hover:text-ink';

  return (
    <nav aria-label={UI.chooseLanguage[lang]} className={className}>
      <ul className={`relative isolate inline-flex items-center rounded-full p-0.5 ring-1 ${base}`}>
        {/* Sliding thumb */}
        <span
          aria-hidden="true"
          className={`absolute inset-y-0.5 -z-10 w-[calc(50%-2px)] rounded-full bg-lime-400 shadow-sm transition-[inset-inline-start] duration-300 ease-(--ease-emphasized) ${
            lang === 'en' ? 'start-0.5' : 'start-1/2'
          }`}
        />
        {options.map((o) => {
          const active = o.code === lang;
          return (
            <li key={o.code} className="flex-1">
              <Link
                href={o.href}
                hrefLang={o.code}
                lang={o.code}
                aria-current={active ? 'true' : undefined}
                onClick={(e) => {
                  // Keep the section the visitor is reading (e.g. #contact).
                  const hash = window.location.hash;
                  if (hash && !active) {
                    e.preventDefault();
                    window.location.assign(o.href + hash);
                  }
                }}
                className={`block min-w-16 rounded-full px-3 py-1 text-center text-xs font-semibold transition-colors ${
                  active ? 'text-navy-900' : idle
                } ${o.code === 'ur' ? 'font-urdu text-sm leading-6' : ''}`}
              >
                {o.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
