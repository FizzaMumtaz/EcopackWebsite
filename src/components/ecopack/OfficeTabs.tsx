'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import type { Office } from '@/content/ecopack';

type Props = { offices: Office[]; officesUr: { title: string; lines: string[] }[] };

const TABS = [
  { id: 'en', label: 'English' },
  { id: 'ur', label: 'اردو' },
] as const;

const telHref = (line: string) => {
  const m = line.match(/\(?0?\d{2,4}\)?\s*\d{6,8}|\+92[\d\s]+/);
  if (!m) return null;
  let digits = m[0].replace(/\D/g, '');
  if (digits.startsWith('92')) return `+${digits}`;
  if (digits.startsWith('0')) digits = digits.slice(1);
  return `+92${digits}`;
};

/** Office addresses with the original English / Urdu switch (WAI-ARIA tabs pattern). */
export function OfficeTabs({ offices, officesUr }: Props) {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('en');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[next]!.id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Address language" className="inline-flex rounded-full bg-white/10 p-1">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            lang={t.id}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${tab === t.id ? 'bg-lime-400 text-navy-900' : 'text-white/80 hover:text-white'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id="panel-en" role="tabpanel" aria-labelledby="tab-en" hidden={tab !== 'en'} className="mt-8">
        <ul className="grid gap-5 md:grid-cols-2">
          {offices.map((o) => (
            <li
              key={o.title}
              className={`rounded-3xl p-7 ${o.primary ? 'bg-lime-400 text-navy-900' : 'border border-white/10 bg-white/5 text-white/80'}`}
            >
              <div className="flex items-center gap-3">
                <span className={`flex size-11 items-center justify-center rounded-xl ${o.primary ? 'bg-navy-900 text-lime-400' : 'bg-brand-500 text-white'}`}>
                  <Icon name={o.primary ? 'factory' : 'pin'} className="size-5" />
                </span>
                <h3 className={`text-lg font-semibold ${o.primary ? 'text-navy-900' : 'text-white'}`}>{o.title}</h3>
              </div>
              <address className="mt-5 not-italic leading-relaxed">{o.address.join(' ')}</address>
              <ul className="mt-4 space-y-1.5 text-[0.95rem]">
                {o.phones.map((p) => {
                  const href = !p.startsWith('Fax') ? telHref(p) : null;
                  return (
                    <li key={p} className="flex items-start gap-2">
                      <Icon name="phone" className={`mt-0.5 size-4 shrink-0 ${o.primary ? 'text-navy-900/70' : 'text-lime-400'}`} />
                      {href ? (
                        <a href={`tel:${href}`} className="hover:underline">
                          {p}
                        </a>
                      ) : (
                        <span>{p}</span>
                      )}
                    </li>
                  );
                })}
                {o.emails?.map((m) => (
                  <li key={m} className="flex items-center gap-2">
                    <Icon name="mail" className={`size-4 shrink-0 ${o.primary ? 'text-navy-900/70' : 'text-lime-400'}`} />
                    <a href={`mailto:${m}`} className="font-semibold hover:underline">
                      {m}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div id="panel-ur" role="tabpanel" aria-labelledby="tab-ur" hidden={tab !== 'ur'} lang="ur" dir="rtl" className="mt-8">
        <ul className="grid gap-5 md:grid-cols-3">
          {officesUr.map((o) => (
            <li key={o.title} className="rounded-3xl border border-white/10 bg-white/5 p-7 text-white/85">
              <h3 className="text-xl font-semibold text-white">{o.title}</h3>
              <ul className="mt-4 space-y-2 text-lg leading-loose">
                {o.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
