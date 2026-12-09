'use client';

import { usePathname } from 'next/navigation';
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
  return (
    <nav aria-label={UI.mainNav[lang]} className="hidden xl:block">
      <ul className={`flex items-center font-medium text-ink ${lang === 'ur' ? 'gap-0.5 text-[0.95rem]' : 'text-[0.875rem]'}`}>
        {items.map((item, index) => {
          const active = isActive(item, current);
          const alignEnd = index >= items.length - 2;
          return (
            <li key={item.label.en} className="group relative">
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
                <div className={`invisible absolute top-full z-50 w-72 ${alignEnd ? 'end-0' : 'start-0'} translate-y-2 pt-3 opacity-0 transition duration-200 ease-(--ease-emphasized) group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100`}>
                  <ul className="overflow-hidden rounded-2xl border border-line border-t-lime-400 border-t-[3px] bg-white p-2 shadow-[0_24px_48px_-16px_rgb(10_28_20/0.28)]">
                    {item.children.map((child) => (
                      <li key={child.label.en}>
                        <NavLink
                          href={child.href}
                          lang={lang}
                          aria-current={!child.href.includes('#') && pathOf(child.href) === current ? 'page' : undefined}
                          className="group/item flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-body transition hover:bg-brand-50 hover:text-brand-800 aria-[current=page]:bg-brand-50 aria-[current=page]:font-semibold aria-[current=page]:text-brand-800"
                        >
                          {child.label[lang]}
                          <Icon
                            name="arrow-right"
                            className="size-4 shrink-0 -translate-x-1 text-brand-500 opacity-0 transition group-hover/item:translate-x-0 group-hover/item:opacity-100 rtl:translate-x-1 rtl:rotate-180"
                          />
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
