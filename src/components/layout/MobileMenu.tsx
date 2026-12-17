'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import { UI, type Lang } from '@/content/i18n';
import { SITE, type NavItem } from '@/content/site';

type MobileMenuProps = { items: NavItem[]; utility: NavItem[]; lang: Lang };

const itemClass = 'block rounded-xl px-3 py-3 font-medium text-ink transition hover:bg-surface data-pending:text-muted';

/**
 * Off-canvas navigation below the xl breakpoint. Escape closes and focus returns to the toggle.
 * The panel is portalled to <body>: the header bar's backdrop-filter would otherwise become the
 * containing block of this `position: fixed` panel and squash it to the bar's height.
 */
export function MobileMenu({ items, utility, lang }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  // Where the panel starts: just under the header (which is shorter once the page has scrolled).
  const [top, setTop] = useState(124);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('a, summary')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      toggle?.focus();
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={toggleRef}
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-full bg-surface text-ink transition hover:bg-brand-50"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          const header = toggleRef.current?.closest('header');
          if (header) setTop(Math.max(0, header.getBoundingClientRect().bottom));
          setOpen((v) => !v);
        }}
      >
        <Icon name={open ? 'close' : 'menu'} />
        <span className="sr-only">{open ? UI.menuClose[lang] : UI.menuOpen[lang]}</span>
      </button>

      {open &&
        createPortal(
          <div
            id={panelId}
            ref={panelRef}
            style={{ top }}
            // Outside SiteChrome's wrapper, so it carries the language, direction and Urdu font itself.
            lang={lang}
            dir={lang === 'ur' ? 'rtl' : 'ltr'}
            className={`${lang === 'ur' ? 'font-urdu ' : ''}fixed inset-x-0 bottom-0 z-50 overflow-y-auto overscroll-contain border-t border-line bg-white shadow-[0_20px_40px_-20px_rgb(10_28_20/0.4)] motion-safe:animate-[reveal-up_.35s_var(--ease-emphasized)_both]`}
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('a')) setOpen(false);
            }}
          >
            <nav aria-label={UI.mainNav[lang]} className="container-page py-6">
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item.label.en}>
                    {item.children ? (
                      <details className="group">
                        <summary className={`${itemClass} flex cursor-pointer list-none items-center justify-between`}>
                          {item.label[lang]}
                          <Icon name="chevron-down" className="size-5 text-muted transition group-open:rotate-180" />
                        </summary>
                        <ul className="mb-2 ms-3 border-s-2 border-lime-400 ps-3">
                          {item.children.map((child) => (
                            <li key={child.label.en}>
                              <NavLink href={child.href} lang={lang} className={`${itemClass} py-2.5 text-body`}>
                                {child.label[lang]}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <NavLink href={item.href} lang={lang} className={itemClass}>
                        {item.label[lang]}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 space-y-1 border-t border-line pt-4">
                {utility.map((item) => (
                  <li key={item.label.en}>
                    <NavLink href={item.href} lang={lang} className={itemClass}>
                      {item.label[lang]}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <a href={`tel:${SITE.contact.phoneHref}`} className={`${itemClass} inline-flex items-center gap-2`} dir="ltr">
                    <Icon name="phone" className="size-5 text-brand-600" /> {SITE.contact.phone}
                  </a>
                </li>
              </ul>
            </nav>
          </div>,
          document.body,
        )}
    </div>
  );
}
