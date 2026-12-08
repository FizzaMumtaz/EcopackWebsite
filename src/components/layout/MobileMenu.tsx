'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { NavLink } from '@/components/ui/NavLink';
import type { NavItem } from '@/content/site';

type MobileMenuProps = { items: NavItem[]; utility: NavItem[]; quote: { label: string; href: string } };

const itemClass = 'block rounded-md px-3 py-3 font-medium text-ink hover:bg-surface data-pending:hover:bg-transparent';

/** Off-canvas navigation below the xl breakpoint. Escape closes and focus returns to the toggle. */
export function MobileMenu({ items, utility, quote }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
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
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();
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
        className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-surface"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name={open ? 'close' : 'menu'} />
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      </button>

      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-18 z-50 overflow-y-auto border-t border-line bg-white md:top-28"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setOpen(false);
        }}
      >
        <nav aria-label="Mobile" className="container-page py-6">
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className={itemClass}>
                  {item.label}
                </NavLink>
                {item.children ? (
                  <ul className="ml-3 border-l border-line pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <NavLink href={child.href} className={`${itemClass} py-2 text-body`}>
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-1 border-t border-line pt-4">
            {utility.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className={itemClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <ButtonLink href={quote.href} className="mt-6 w-full">
            {quote.label}
          </ButtonLink>
        </nav>
      </div>
    </div>
  );
}
