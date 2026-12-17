'use client';

import { useState } from 'react';
import { Icon } from '@/components/Icon';
import { InViewGroup } from '@/components/ecopack/InViewGroup';
import { UI, type L, type Lang } from '@/content/i18n';
import type { Doc } from '@/content/investors';

type Kind = 'q1' | 'h1' | 'q3' | 'fy';
type Filter = 'all' | 'fy' | 'h1' | 'q';
type Year = { year: string; docs: Doc[] };

/** Report type, read from the English title ("Annual Report - 30 June 2026", "Half Year Report - …"). */
function kindOf(d: Doc): Kind {
  const t = d.title.en;
  if (t.startsWith('Annual')) return 'fy';
  if (t.startsWith('Half')) return 'h1';
  if (t.startsWith('Third')) return 'q3';
  return 'q1';
}

/** The period end date, the part of the title after the dash. */
function dateOf(d: Doc, lang: Lang): string {
  const t = d.title[lang];
  const i = t.search(/ [-—] /);
  return i === -1 ? '' : t.slice(i + 3);
}

/** Order inside a financial year: Q1, half year, Q3, then the annual report. */
const ORDER: Record<Kind, number> = { q1: 0, h1: 1, q3: 2, fy: 3 };
const CODE: Record<Kind, string> = { q1: 'Q1', h1: 'H1', q3: 'Q3', fy: 'FY' };
const NAME: Record<Kind, L> = {
  q1: { en: 'First Quarter Report', ur: 'پہلی سہ ماہی رپورٹ' },
  h1: { en: 'Half Year Report', ur: 'ششماہی رپورٹ' },
  q3: { en: 'Third Quarter Report', ur: 'تیسری سہ ماہی رپورٹ' },
  fy: { en: 'Annual Report', ur: 'سالانہ رپورٹ' },
};
const BADGE: Record<Kind, string> = {
  fy: 'bg-navy-900 text-lime-400',
  h1: 'bg-lime-400 text-navy-900',
  q1: 'bg-brand-50 text-brand-700 ring-1 ring-brand-100',
  q3: 'bg-brand-50 text-brand-700 ring-1 ring-brand-100',
};
const MATCH: Record<Filter, (k: Kind) => boolean> = {
  all: () => true,
  fy: (k) => k === 'fy',
  h1: (k) => k === 'h1',
  q: (k) => k === 'q1' || k === 'q3',
};

const T = {
  eyebrow: { en: 'Financial Reports', ur: 'مالیاتی رپورٹس' },
  intro: {
    en: 'Quarterly, half-yearly and annual financial statements of EcoPack Limited, published for our shareholders and investors.',
    ur: 'ایکو پیک لمیٹڈ کے سہ ماہی، ششماہی اور سالانہ مالیاتی گوشوارے، ہمارے حصص یافتگان اور سرمایہ کاروں کے لیے۔',
  },
  latestAnnual: { en: 'Latest annual report', ur: 'تازہ ترین سالانہ رپورٹ' },
  latestInterim: { en: 'Latest quarterly report', ur: 'تازہ ترین سہ ماہی رپورٹ' },
  download: { en: 'Download PDF', ur: 'پی ڈی ایف ڈاؤن لوڈ کریں' },
  reports: { en: 'Reports published', ur: 'شائع شدہ رپورٹس' },
  years: { en: 'Financial years', ur: 'مالی سال' },
  annuals: { en: 'Annual reports', ur: 'سالانہ رپورٹس' },
  archive: { en: 'Report archive', ur: 'رپورٹس کا ذخیرہ' },
  filterLabel: { en: 'Filter by report type', ur: 'رپورٹ کی قسم منتخب کریں' },
  jump: { en: 'Jump to year', ur: 'سال منتخب کریں' },
  count: { en: 'reports', ur: 'رپورٹس' },
  one: { en: 'report', ur: 'رپورٹ' },
} satisfies Record<string, L>;

const FILTERS: { id: Filter; label: L }[] = [
  { id: 'all', label: { en: 'All reports', ur: 'تمام رپورٹس' } },
  { id: 'fy', label: { en: 'Annual', ur: 'سالانہ' } },
  { id: 'h1', label: { en: 'Half year', ur: 'ششماہی' } },
  { id: 'q', label: { en: 'Quarterly', ur: 'سہ ماہی' } },
];

/** One featured report in the dark panel at the top. */
function Featured({ doc, year, label, lang, delay }: { doc: Doc; year: string; label: string; lang: Lang; delay: number }) {
  const kind = kindOf(doc);
  return (
    <a
      href={doc.href}
      target="_blank"
      rel="noopener noreferrer"
      className="fin-rise beam group relative flex flex-col overflow-hidden rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur transition duration-500 hover:-translate-y-1 hover:bg-white/10 sm:p-6"
      style={{ '--d': `${delay}s`, '--bd': `${-delay * 4}s` } as React.CSSProperties}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-400">{label}</span>
      <span className="mt-4 flex items-center gap-4">
        <span className={`fin-pop inline-flex size-14 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-bold ${kind === 'fy' ? 'bg-lime-400 text-navy-900' : 'bg-white text-navy-900'}`} dir="ltr">
          {CODE[kind]}
        </span>
        <span className="min-w-0">
          <span className="block font-display text-lg font-bold leading-snug text-white">{NAME[kind][lang]}</span>
          <span className="mt-0.5 block text-sm text-white/70">
            {dateOf(doc, lang)} · <span dir="ltr">FY {year}</span>
          </span>
        </span>
      </span>
      <span className="relative mt-6 inline-flex w-fit items-center gap-2 overflow-hidden rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-navy-900 transition group-hover:bg-white">
        <span aria-hidden="true" className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/3 w-1/4 bg-gradient-to-r from-transparent via-white/70 to-transparent" style={{ animationDelay: `${1 + delay * 6}s` }} />
        <Icon name="download" className="fin-nudge relative size-4" />
        <span className="relative">{T.download[lang]}</span>
      </span>
      <span className="sr-only">{UI.opensNewTab[lang]}</span>
    </a>
  );
}

/** A financial reports page: featured latest reports, animated totals, a type filter and a year-by-year timeline. */
export function FinancialReports({ years, lang }: { years: Year[]; lang: Lang }) {
  const [filter, setFilter] = useState<Filter>('all');

  const all = years.flatMap((y) => y.docs.map((d) => ({ doc: d, year: y.year })));
  const latestInterim = all.find((r) => kindOf(r.doc) !== 'fy');
  const latestAnnual = all.find((r) => kindOf(r.doc) === 'fy');
  const annualCount = all.filter((r) => kindOf(r.doc) === 'fy').length;
  const first = years[years.length - 1]?.year;
  const last = years[0]?.year;

  const shown = years
    .map((y) => ({ year: y.year, docs: y.docs.filter((d) => MATCH[filter](kindOf(d))).sort((a, b) => ORDER[kindOf(a)] - ORDER[kindOf(b)]) }))
    .filter((y) => y.docs.length > 0);

  const stats = [
    { value: all.length, label: T.reports[lang], icon: 'document' as const },
    { value: years.length, label: T.years[lang], icon: 'calendar' as const },
    { value: annualCount, label: T.annuals[lang], icon: 'chart' as const },
  ];

  return (
    <div>
      {/* Featured: the newest annual and quarterly reports. */}
      <InViewGroup className="fin relative isolate overflow-hidden rounded-3xl bg-navy-900 p-6 text-white sm:p-8 lg:p-10">
        <div aria-hidden="true" className="office-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="csr-blob absolute -end-24 -top-24 -z-10 size-72 rounded-full bg-brand-500/30 blur-3xl" />
        <div aria-hidden="true" className="csr-blob csr-blob-2 absolute -bottom-28 -start-20 -z-10 size-72 rounded-full bg-lime-400/15 blur-3xl" />
        <span aria-hidden="true" className="fin-watermark pointer-events-none absolute -bottom-6 end-4 -z-10 select-none font-display text-[7rem] font-extrabold leading-none text-white/[0.04] sm:text-[10rem]" dir="ltr">
          FY {last}
        </span>

        <div className="fin-rise flex items-center gap-3" style={{ '--d': '0s' } as React.CSSProperties}>
          <span className="relative inline-flex size-11 items-center justify-center rounded-xl bg-lime-400 text-navy-900">
            <span aria-hidden="true" className="office-ping absolute inset-0 rounded-xl ring-2 ring-lime-400" />
            <Icon name="chart" className="size-5" />
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.14em] text-lime-400">{T.eyebrow[lang]}</span>
        </div>
        <p className="fin-rise mt-4 max-w-2xl text-white/75" style={{ '--d': '.08s' } as React.CSSProperties}>
          {T.intro[lang]}
        </p>
        <span aria-hidden="true" className="fin-rule mt-5 block h-1 w-24 rounded-full bg-gradient-to-r from-lime-400 via-brand-400 to-lime-400 bg-[length:200%_100%]" />

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {latestAnnual ? <Featured doc={latestAnnual.doc} year={latestAnnual.year} label={T.latestAnnual[lang]} lang={lang} delay={0.15} /> : null}
          {latestInterim ? <Featured doc={latestInterim.doc} year={latestInterim.year} label={T.latestInterim[lang]} lang={lang} delay={0.3} /> : null}
        </div>

        {/* Totals, counting up as the panel comes into view. */}
        <dl className="mt-8 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6 rtl:divide-x-reverse">
          {stats.map((s, i) => (
            <div key={s.icon} className="fin-rise flex flex-col justify-between px-2 text-center sm:px-4" style={{ '--d': `${0.45 + i * 0.1}s` } as React.CSSProperties}>
              <dt className="flex flex-col items-center gap-1.5 text-xs text-white/65 sm:flex-row sm:justify-center sm:text-sm">
                <Icon name={s.icon} className="size-4 text-lime-400" />
                {s.label}
              </dt>
              <dd className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl" dir="ltr">
                <span aria-hidden="true" className="fin-num" style={{ '--num': s.value, '--d': `${0.5 + i * 0.15}s` } as React.CSSProperties} />
                <span className="sr-only">{s.value}</span>
              </dd>
            </div>
          ))}
        </dl>
        {first && last ? (
          <p className="fin-rise mt-4 text-center text-xs text-white/50" dir="ltr" style={{ '--d': '.8s' } as React.CSSProperties}>
            FY {first} – FY {last}
          </p>
        ) : null}
      </InViewGroup>

      {/* Archive toolbar: report type filter and quick jump to a year. */}
      <section aria-labelledby="fin-archive" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="fin-archive" className="flex items-center gap-3 font-display text-2xl font-bold text-ink md:text-3xl">
            <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-brand-500 to-lime-400" aria-hidden="true" />
            {T.archive[lang]}
          </h2>
          <div role="group" aria-label={T.filterLabel[lang]} className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-surface p-1 ring-1 ring-line [scrollbar-width:none]">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className="shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold text-body transition sm:px-4 duration-300 hover:text-brand-700 aria-pressed:bg-navy-900 aria-pressed:text-lime-400 aria-pressed:shadow-[0_8px_18px_-8px_rgb(10_28_20/0.6)]"
              >
                {f.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <nav aria-label={T.jump[lang]} className="mt-5">
          <ul className="flex flex-wrap gap-1.5">
            {shown.map((y) => (
              <li key={y.year}>
                <a
                  href={`#fy-${y.year}`}
                  className="inline-block rounded-lg border border-line bg-white px-2.5 py-1 font-display text-sm font-semibold text-body transition hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                  dir="ltr"
                >
                  {y.year}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Timeline: one stop per financial year, reports in the order they were published. */}
        <div key={filter} className="relative mt-10">
          <span aria-hidden="true" className="draw-y absolute inset-y-2 start-[0.6875rem] w-0.5 rounded-full bg-gradient-to-b from-brand-500 via-lime-400 to-line" />
          <div className="space-y-10">
            {shown.map((y, yi) => (
              <section key={y.year} id={`fy-${y.year}`} aria-labelledby={`fy-${y.year}-title`} className="reveal relative scroll-mt-36 ps-10 sm:ps-12">
                <span aria-hidden="true" className="absolute start-0 top-1 inline-flex size-6 items-center justify-center rounded-full bg-white ring-2 ring-brand-500">
                  <span className={`size-2.5 rounded-full ${yi === 0 ? 'bg-lime-400' : 'bg-brand-500'}`} />
                  {yi === 0 ? <span className="office-ping absolute inset-0 rounded-full ring-2 ring-lime-400" /> : null}
                </span>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 id={`fy-${y.year}-title`} className="font-display text-2xl font-bold text-ink" dir="ltr">
                    FY {y.year}
                  </h3>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                    <span dir="ltr">{y.docs.length}</span> {y.docs.length === 1 ? T.one[lang] : T.count[lang]}
                  </span>
                </div>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {y.docs.map((d, i) => {
                    const kind = kindOf(d);
                    return (
                      <li key={d.href} className="fin-card-in" style={{ '--i': i } as React.CSSProperties}>
                        <a
                          href={d.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative flex h-full items-center gap-3 overflow-hidden rounded-2xl bg-white p-3 ring-1 ring-line shadow-[0_10px_30px_-22px_rgb(10_28_20/0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_-22px_rgb(10_28_20/0.45)] hover:ring-brand-300 sm:flex-col sm:items-stretch sm:gap-0 sm:p-4"
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl sm:size-11 font-display text-sm font-bold transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${BADGE[kind]}`} dir="ltr">
                              {CODE[kind]}
                            </span>
                            <span className="hidden rounded-md bg-surface px-1.5 py-0.5 text-[0.6rem] font-bold tracking-wider text-muted sm:inline" dir="ltr">
                              PDF
                            </span>
                          </span>
                          <span className="flex min-w-0 flex-1 flex-col sm:mt-4 sm:flex-none">
                            <span className="font-semibold leading-snug text-ink group-hover:text-brand-800">{NAME[kind][lang]}</span>
                            <span className="mt-0.5 text-sm text-muted">{dateOf(d, lang)}</span>
                          </span>
                          {/* Phones: a round download button; larger screens: icon + label at the card foot. */}
                          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700 sm:mt-auto sm:flex sm:size-auto sm:items-center sm:gap-1.5 sm:rounded-none sm:bg-transparent sm:pt-4">
                            <Icon name="download" className="size-4 transition group-hover:translate-y-0.5" />
                            <span className="max-sm:sr-only">{T.download[lang]}</span>
                          </span>
                          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-lime-400 transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right" />
                          <span className="sr-only">{UI.opensNewTab[lang]}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
