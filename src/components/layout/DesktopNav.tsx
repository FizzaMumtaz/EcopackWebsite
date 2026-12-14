'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Icon } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import { basePath, UI, type Lang } from '@/content/i18n';
import { isExternal, type NavItem } from '@/content/site';

const pathOf = (href: string) => href.split('#')[0] || '/';

function isActive(item: NavItem, current: string): boolean {
  if (item.href === '/') return current === '/';
  return [item, ...(item.children ?? [])].some((c) => !c.href.includes('#') && !isExternal(c.href) && pathOf(c.href) === current);
}

const linkBase =
  'relative inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-2 transition-colors hover:text-brand-600 data-pending:cursor-default';
const underline =
  'after:absolute after:inset-x-2 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-lime-400 after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 data-[active]:after:scale-x-100';

/** Main menu (xl and up). Parents open on hover or keyboard focus; the current section is underlined. */
export function DesktopNav({ items, lang }: { items: NavItem[]; lang: Lang }) {
  const current = basePath(usePathname() || '/');
  // The menu whose link was just clicked stays shut until the pointer leaves it.
  const [closed, setClosed] = useState<string | null>(null);
  return (
    <nav aria-label={UI.mainNav[lang]} className="hidden xl:block">
      <ul className={`flex items-center font-medium text-ink ${lang === 'ur' ? 'gap-0.5 text-[0.95rem]' : 'text-[0.875rem]'}`}>
        {items.map((item, index) => {
          const active = isActive(item, current);
          const alignEnd = index >= items.length - 2;
          return (
            <li
              key={item.label.en}
              className="group relative"
              data-closed={closed === item.label.en || undefined}
              onMouseLeave={() => setClosed((c) => (c === item.label.en ? null : c))}
            >
              {item.children ? (
                <button
                  type="button"
                  aria-haspopup="true"
                  data-active={active || undefined}
                  className={`${linkBase} ${underline} group-focus-within:text-brand-600 data-[active]:text-brand-700`}
                >
                  {item.label[lang]}
                  <Icon name="chevron-down" className="size-3.5 opacity-50 transition duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>
              ) : (
                <NavLink href={item.href} lang={lang} className={`${linkBase} ${underline}`} aria-current={active ? 'page' : undefined}>
                  {item.label[lang]}
                </NavLink>
              )}
              {item.children ? (
                <div className={`nav-drop invisible absolute top-full z-50 w-72 ${alignEnd ? 'end-0' : 'start-0'} origin-top translate-y-3 scale-95 pt-3 opacity-0 transition duration-300 ease-(--ease-emphasized) group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100`}>
                  <ul className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_24px_48px_-16px_rgb(10_28_20/0.28)]">
                    {item.children.map((child, i) => (
                      <li key={child.label.en} className="nav-drop-item" style={{ '--i': i } as React.CSSProperties}>
                        <NavLink
                          href={child.href}
                          lang={lang}
                          aria-current={!child.href.includes('#') && pathOf(child.href) === current ? 'page' : undefined}
                          onClick={(e) => {
                            e.currentTarget.blur();
                            setClosed(item.label.en);
                          }}
                          className="nav-drop-link group/item relative flex items-center gap-2 overflow-hidden rounded-xl px-3 py-2.5 text-body transition-colors duration-300 hover:text-brand-700 aria-[current=page]:font-semibold aria-[current=page]:text-brand-700"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 origin-left scale-x-0 rounded-xl bg-brand-50 transition-transform duration-300 ease-(--ease-emphasized) group-hover/item:scale-x-100 group-aria-[current=page]/item:scale-x-100 rtl:origin-right"
                          />
                          <Icon
                            name="arrow-right"
                            className="nav-arrow relative -ms-6 size-4 shrink-0 -translate-x-2 text-brand-500 opacity-0 transition-all duration-300 ease-(--ease-emphasized) group-hover/item:ms-0 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-aria-[current=page]/item:ms-0 group-aria-[current=page]/item:translate-x-0 group-aria-[current=page]/item:opacity-100 rtl:translate-x-2 rtl:rotate-180"
                          />
                          <span className="relative">{child.label[lang]}</span>
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
