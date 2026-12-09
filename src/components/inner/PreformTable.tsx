'use client';

import { useMemo, useState } from 'react';
import type { Lang } from '@/content/i18n';
import { PREFORMS_TABLE } from '@/content/investors';
import { PREFORMS_COPY as C } from '@/content/pages';

const FAMILIES = [
  { id: 'all', label: C.all, test: () => true },
  { id: 'pco1881', label: { en: 'PCO 1881', ur: 'PCO 1881' }, test: (n: string) => n === 'PCO 1881' },
  { id: 'pco1816', label: { en: 'PCO 1816', ur: 'PCO 1816' }, test: (n: string) => n === 'PCO 1816' },
  { id: '3025', label: { en: '30/25 mm', ur: '30/25 mm' }, test: (n: string) => n === '30/25 mm' },
  { id: 'large', label: { en: '47 – 53 mm (large)', ur: '47 – 53 mm (بڑی)' }, test: (n: string) => /^(47|48|53) mm$/.test(n) },
] as const;

/**
 * The original preform range table, with quick filters by neck finish.
 * Without JavaScript every row is shown (the filter only hides rows).
 */
export function PreformTable({ lang }: { lang: Lang }) {
  const [family, setFamily] = useState<(typeof FAMILIES)[number]['id']>('all');
  const rows = useMemo(() => {
    const f = FAMILIES.find((x) => x.id === family) ?? FAMILIES[0];
    return PREFORMS_TABLE.filter(([, neck]) => f.test(neck));
  }, [family]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={C.filter[lang]}>
        <span className="me-1 text-sm font-semibold text-muted">{C.filter[lang]}:</span>
        {FAMILIES.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={family === f.id}
            onClick={() => setFamily(f.id)}
            className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-body transition hover:border-brand-300 aria-pressed:border-brand-500 aria-pressed:bg-brand-500 aria-pressed:text-white"
          >
            <span dir={f.id === 'all' ? undefined : 'ltr'}>{f.label[lang]}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted" aria-live="polite">
        <span dir="ltr">{rows.length}</span> {C.count[lang]}
      </p>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[32rem] text-start text-[0.95rem]">
          <caption className="sr-only">{C.title[lang]}</caption>
          <thead>
            <tr className="bg-navy-900 text-white">
              <th scope="col" className="px-5 py-3.5 text-start font-semibold">
                {C.weight[lang]}
              </th>
              <th scope="col" className="px-5 py-3.5 text-start font-semibold">
                {C.neck[lang]}
              </th>
              <th scope="col" className="px-5 py-3.5 text-start font-semibold">
                {C.application[lang]}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map(([weight, neck, app], i) => (
              <tr key={`${weight}-${neck}-${app}-${i}`} className="transition-colors odd:bg-surface/60 hover:bg-lime-300/25">
                <td className="px-5 py-3 font-semibold text-ink">
                  <span className="inline-flex items-center gap-2">
                    <span className="size-2 rounded-full bg-lime-400" aria-hidden="true" />
                    <bdi>{weight}</bdi>
                  </span>
                </td>
                <td className="px-5 py-3">
                  <bdi>{neck}</bdi>
                </td>
                <td className="px-5 py-3">
                  <bdi>{app}</bdi>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
