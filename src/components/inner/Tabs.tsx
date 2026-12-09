'use client';

import { useEffect, useId, useRef, useState } from 'react';

export type TabDef = { id: string; label: string; content: React.ReactNode };

/**
 * Accessible tabs (WAI-ARIA tablist, arrow keys move between tabs). The open tab is kept in the URL hash,
 * so links like /investors#announcements open the right panel.
 */
export function Tabs({ tabs, label }: { tabs: TabDef[]; label: string }) {
  const [active, setActive] = useState(tabs[0]?.id ?? '');
  const base = useId();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (tabs.some((t) => t.id === h)) setActive(h);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [tabs]);

  const select = (id: string, focus = false) => {
    setActive(id);
    history.replaceState(null, '', `#${id}`);
    if (focus) listRef.current?.querySelector<HTMLButtonElement>(`[data-tab="${id}"]`)?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === active);
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    if (step) {
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      if (next) select(next.id, true);
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      const t = e.key === 'Home' ? tabs[0] : tabs[tabs.length - 1];
      if (t) select(t.id, true);
    }
  };

  return (
    <div>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        onKeyDown={onKey}
        className="flex gap-1 overflow-x-auto rounded-2xl border border-line bg-surface p-1.5 [scrollbar-width:none]"
      >
        {tabs.map((t) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${base}-tab-${t.id}`}
              data-tab={t.id}
              aria-selected={on}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(t.id)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                on ? 'bg-white text-brand-700 shadow-[0_4px_14px_-6px_rgb(10_28_20/0.3)]' : 'text-body hover:bg-white/60 hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-panel-${t.id}`}
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={t.id !== active}
          tabIndex={0}
          className="mt-8 focus-visible:outline-offset-4 motion-safe:animate-[reveal-up_.45s_var(--ease-emphasized)_both]"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
