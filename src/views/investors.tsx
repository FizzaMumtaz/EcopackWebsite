import Image from 'next/image';
import corporateBanner from '@/assets/ecopack/banners/corporate.jpg';
import financialBanner from '@/assets/ecopack/banners/financial.jpg';
import qualityBanner from '@/assets/ecopack/banners/quality.jpg';
import { Icon, type IconName } from '@/components/Icon';
import { DocList } from '@/components/inner/DocList';
import { Gallery } from '@/components/inner/Gallery';
import { InnerPage } from '@/components/inner/InnerPage';
import { Tabs } from '@/components/inner/Tabs';
import { NavLink } from '@/components/ui/NavLink';
import { CONTACT_PERSON } from '@/content/ecopack';
import type { Lang } from '@/content/i18n';
import {
  AGM_DOCS,
  ANNOUNCEMENTS,
  CBS_DOCS,
  FINANCIAL_REPORTS,
  FREE_FLOAT,
  FREE_FLOAT_DATE,
  NOTICES,
  SHAREHOLDING,
  SHAREHOLDING_DATE,
  SHAREHOLDING_TOTAL,
} from '@/content/investors';
import { COMPLIANCE_CERTIFICATE, CREDIT_RATING, INVESTOR as I, META } from '@/content/pages';
import { DOCS, EXTERNAL, ROUTES } from '@/content/routes';
import { NAV_LABELS as N, SITE } from '@/content/site';

const nf = new Intl.NumberFormat('en-US');

function Fact({ icon, label, children }: { icon: IconName; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-line bg-white p-5">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Icon name={icon} className="size-5" />
      </span>
      <div className="min-w-0">
        <dt className="text-sm text-muted">{label}</dt>
        <dd className="mt-0.5 font-semibold text-ink">{children}</dd>
      </div>
    </div>
  );
}

function Overview({ lang }: { lang: Lang }) {
  const S = I.shareholding;
  return (
    <div className="space-y-12">
      <dl className="reveal-stagger grid gap-4 md:grid-cols-2">
        <Fact icon="chart" label={I.facts.symbol[lang]}>
          <span className="font-display text-2xl text-brand-600" dir="ltr">
            ECOP
          </span>
        </Fact>
        <Fact icon="globe2" label={I.facts.psx[lang]}>
          <a href={EXTERNAL.psx} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand-700 hover:text-brand-800" dir="ltr">
            www.psx.com.pk <Icon name="external" className="size-4" />
          </a>
        </Fact>
        <Fact icon="shield" label={I.facts.secp[lang]}>
          <a href={EXTERNAL.secpComplaints} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand-700 hover:text-brand-800" dir="ltr">
            sdms.secp.gov.pk <Icon name="external" className="size-4" />
          </a>
        </Fact>
        <Fact icon="document" label={`${I.facts.regNo[lang]} · ${I.facts.ntn[lang]}`}>
          <span dir="ltr">
            {SITE.registrationNumber} · {SITE.ntn}
          </span>
        </Fact>
      </dl>

      <section aria-labelledby="ratios" className="reveal">
        <h2 id="ratios" className="text-2xl font-bold">
          {I.ratiosTitle[lang]}
        </h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[28rem] text-start">
            <thead>
              <tr className="bg-navy-900 text-sm text-white">
                <th scope="col" className="px-5 py-3 text-start font-semibold">
                  <span className="sr-only">{I.ratiosTitle[lang]}</span>
                </th>
                <th scope="col" className="px-5 py-3 text-end font-semibold">
                  2026
                </th>
                <th scope="col" className="px-5 py-3 text-end font-semibold">
                  2025
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {I.ratios.map((r) => (
                <tr key={r.label.en} className="hover:bg-brand-50/50">
                  <th scope="row" className="px-5 py-3.5 text-start font-semibold text-ink">
                    {r.label[lang]}
                  </th>
                  <td className="px-5 py-3.5 text-end font-display text-lg font-bold text-brand-600" dir="ltr">
                    {r.y2026}
                  </td>
                  <td className="px-5 py-3.5 text-end text-body" dir="ltr">
                    {r.y2025}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section aria-labelledby="grievances" className="reveal rounded-3xl bg-brand-600 p-7 text-white">
          <h2 id="grievances" className="text-xl font-bold text-white">
            {I.grievances[lang]}
          </h2>
          <p className="mt-3">{I.grievanceContact[lang]}</p>
          <a href={`mailto:${CONTACT_PERSON.email}`} className="mt-2 inline-flex items-center gap-2 font-semibold text-lime-300 hover:text-white">
            <Icon name="mail" className="size-5" /> {CONTACT_PERSON.email}
          </a>
          <NavLink href={ROUTES.inquirySection} lang={lang} className="mt-5 flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-lime-300 hover:text-navy-900">
            {N.queries[lang]} <Icon name="arrow-right" className="size-4 rtl:rotate-180" />
          </NavLink>
        </section>
        <section aria-labelledby="credit" className="reveal rounded-3xl bg-navy-900 p-7 text-white">
          <h2 id="credit" className="text-xl font-bold text-white">
            {I.creditTitle[lang]}
          </h2>
          <NavLink href={ROUTES.creditRating} lang={lang} className="mt-5 flex w-fit items-center gap-2 rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-lime-300">
            {N.credit[lang]} <Icon name="arrow-right" className="size-4 rtl:rotate-180" />
          </NavLink>
        </section>
      </div>

      <section id="shareholding" aria-labelledby="shareholding-title" className="scroll-mt-36">
        <div className="reveal flex flex-wrap items-end justify-between gap-3">
          <h2 id="shareholding-title" className="text-2xl font-bold">
            {S.title[lang]}
          </h2>
          <p className="text-sm font-semibold text-brand-600">{SHAREHOLDING_DATE[lang]}</p>
        </div>
        <div className="reveal mt-5 max-h-[34rem] overflow-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[40rem] text-start text-sm">
            <thead className="sticky top-0 z-10">
              <tr className="bg-navy-900 text-white">
                <th scope="col" className="px-4 py-3 text-start font-semibold">
                  {S.serial[lang]}
                </th>
                <th scope="col" className="px-4 py-3 text-end font-semibold">
                  {S.holders[lang]}
                </th>
                <th scope="col" className="px-4 py-3 text-start font-semibold">
                  {S.range[lang]}
                </th>
                <th scope="col" className="px-4 py-3 text-end font-semibold">
                  {S.shares[lang]}
                </th>
                <th scope="col" className="px-4 py-3 text-end font-semibold">
                  {S.percent[lang]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {SHAREHOLDING.map(([serial, holders, from, to, shares, pct]) => (
                <tr key={serial} className="odd:bg-surface/50 hover:bg-lime-300/20">
                  <td className="px-4 py-2.5 text-muted" dir="ltr">
                    {serial}
                  </td>
                  <td className="px-4 py-2.5 text-end font-semibold" dir="ltr">
                    {nf.format(holders)}
                  </td>
                  <td className="px-4 py-2.5">
                    <bdi>{nf.format(from)}</bdi> {S.to[lang]} <bdi>{nf.format(to)}</bdi>
                  </td>
                  <td className="px-4 py-2.5 text-end" dir="ltr">
                    {shares}
                  </td>
                  <td className="px-4 py-2.5 text-end" dir="ltr">
                    <span className="inline-flex items-center gap-2">
                      <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-line sm:inline-block" aria-hidden="true">
                        <span className="block h-full rounded-full bg-brand-500" style={{ width: `${Math.min(100, parseFloat(pct) * 8)}%` }} />
                      </span>
                      {pct}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="sticky bottom-0">
              <tr className="bg-brand-50 font-bold text-ink">
                <th scope="row" className="px-4 py-3 text-start">
                  {S.total[lang]}
                </th>
                <td className="px-4 py-3 text-end" dir="ltr">
                  {nf.format(SHAREHOLDING_TOTAL.holders)}
                </td>
                <td />
                <td className="px-4 py-3 text-end" dir="ltr">
                  {SHAREHOLDING_TOTAL.shares}
                </td>
                <td className="px-4 py-3 text-end" dir="ltr">
                  {SHAREHOLDING_TOTAL.percent}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <h3 className="reveal mt-8 text-lg font-bold">
          {S.freeFloat[lang]} <span className="text-sm font-semibold text-muted" dir="ltr">({FREE_FLOAT_DATE})</span>
        </h3>
        <dl className="reveal mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {FREE_FLOAT.map((f, i) => (
            <div key={f.label.en} className={`flex items-center justify-between gap-4 px-5 py-3.5 ${i === FREE_FLOAT.length - 1 ? 'bg-lime-300/30 font-bold' : ''}`}>
              <dt>{f.label[lang]}</dt>
              <dd className="shrink-0 font-display font-semibold text-ink" dir="ltr">
                {f.shares}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

export function InvestorView({ lang }: { lang: Lang }) {
  const path = ROUTES.investorRelations;
  const tabs = [
    { id: 'overview', label: I.tabs.overview[lang], content: <Overview lang={lang} /> },
    {
      id: 'notices',
      label: I.tabs.notices[lang],
      content: (
        <div className="space-y-8">
          {NOTICES.map((g) => (
            <section key={g.title.en}>
              <h2 className="text-xl font-bold">{g.title[lang]}</h2>
              <div className="mt-4">
                <DocList lang={lang} items={g.docs} />
              </div>
            </section>
          ))}
        </div>
      ),
    },
    {
      id: 'announcements',
      label: I.tabs.announcements[lang],
      content: (
        <ol className="relative space-y-8 border-s-2 border-line ps-6">
          {ANNOUNCEMENTS.map((a) => (
            <li key={a.year} className="relative">
              <span aria-hidden="true" className="absolute -start-[1.95rem] top-1 size-4 rounded-full border-4 border-white bg-lime-400 ring-2 ring-lime-400" />
              <h2 className="font-display text-2xl font-bold text-brand-600" dir="ltr">
                {a.year}
              </h2>
              <div className="mt-3">
                <DocList lang={lang} empty={I.noDocument[lang]} items={a.items.map((it) => ({ title: it.title, href: it.href, meta: it.date }))} />
              </div>
            </li>
          ))}
        </ol>
      ),
    },
    { id: 'cbs', label: I.tabs.cbs[lang], content: <DocList lang={lang} items={CBS_DOCS} /> },
    {
      id: 'compliance',
      label: I.tabs.compliance[lang],
      content: <Gallery lang={lang} columns={2} items={[{ image: COMPLIANCE_CERTIFICATE.image, title: COMPLIANCE_CERTIFICATE.alt[lang] }]} />,
    },
    { id: 'agm', label: I.tabs.agm[lang], content: <DocList lang={lang} items={AGM_DOCS} /> },
  ];

  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.investors.title}
      description={META.investors.description}
      banner={corporateBanner}
      trail={[
        { name: N.corporate, path: ROUTES.aboutSection },
        { name: N.investors, path },
      ]}
      sidebar="financial"
    >
      <ul className="reveal mb-8 flex flex-wrap gap-3">
        {[
          { label: I.quick.financials, href: ROUTES.financialReports, icon: 'chart' as const },
          { label: I.quick.glance, href: DOCS.sixYearGlance, icon: 'document' as const },
          { label: I.quick.unclaimed, href: DOCS.unclaimedDividend, icon: 'download' as const },
        ].map((q) => (
          <li key={q.href}>
            <NavLink
              href={q.href}
              lang={lang}
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-800 transition hover:-translate-y-0.5 hover:bg-brand-500 hover:text-white"
            >
              <Icon name={q.icon} className="size-4" /> {q.label[lang]}
            </NavLink>
          </li>
        ))}
      </ul>
      <Tabs tabs={tabs} label={I.title[lang]} />
    </InnerPage>
  );
}

/* ---------- Financial reports ---------- */

export function FinancialReportsView({ lang }: { lang: Lang }) {
  const path = ROUTES.financialReports;
  const [latest, ...older] = FINANCIAL_REPORTS;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.financialReports.title}
      description={META.financialReports.description}
      banner={financialBanner}
      trail={[
        { name: N.financials, path },
        { name: N.reports, path },
      ]}
      sidebar="financial"
      schemaType="CollectionPage"
    >
      <nav aria-label={lang === 'ur' ? 'سال منتخب کریں' : 'Jump to year'} className="reveal">
        <ul className="flex flex-wrap gap-1.5">
          {FINANCIAL_REPORTS.map((y) => (
            <li key={y.year}>
              <a href={`#fy-${y.year}`} className="inline-block rounded-lg border border-line bg-white px-2.5 py-1 font-display text-sm font-semibold text-body transition hover:border-brand-400 hover:bg-brand-500 hover:text-white" dir="ltr">
                {y.year}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {latest ? (
        <section id={`fy-${latest.year}`} aria-labelledby={`fy-${latest.year}-title`} className="reveal mt-8 scroll-mt-36 overflow-hidden rounded-3xl bg-navy-900 p-7 text-white md:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-lime-400">{lang === 'ur' ? 'تازہ ترین' : 'Latest'}</p>
          <h2 id={`fy-${latest.year}-title`} className="mt-1 font-display text-4xl font-bold text-white" dir="ltr">
            {latest.year}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {latest.docs.map((d) => (
              <li key={d.href}>
                <a href={d.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl bg-white/10 p-4 transition hover:bg-lime-400 hover:text-navy-900">
                  <Icon name="download" className="size-5 shrink-0 text-lime-400 group-hover:text-navy-900" />
                  <span className="font-semibold">{d.title[lang]}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        {older.map((y) => (
          <section key={y.year} id={`fy-${y.year}`} aria-labelledby={`fy-${y.year}-title`} className="reveal scroll-mt-36">
            <h2 id={`fy-${y.year}-title`} className="flex items-center gap-3 font-display text-2xl font-bold text-ink" dir="ltr">
              <span className="h-6 w-1.5 rounded-full bg-gradient-to-b from-brand-500 to-lime-400" aria-hidden="true" />
              {y.year}
            </h2>
            <div className="mt-3">
              <DocList lang={lang} items={y.docs} />
            </div>
          </section>
        ))}
      </div>
    </InnerPage>
  );
}

/* ---------- Credit rating ---------- */

export function CreditRatingView({ lang }: { lang: Lang }) {
  const path = ROUTES.creditRating;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.credit.title}
      description={META.credit.description}
      banner={qualityBanner}
      trail={[
        { name: N.awards, path: ROUTES.qualityAssurance },
        { name: N.credit, path },
      ]}
      sidebar="awards"
    >
      <h2 className="reveal text-2xl font-bold">{CREDIT_RATING.heading[lang]}</h2>
      <figure className="reveal-zoom mt-6 overflow-hidden rounded-3xl border border-line bg-white p-4 shadow-[0_30px_60px_-40px_rgb(10_28_20/0.45)] md:p-6">
        <Image src={CREDIT_RATING.image} alt={CREDIT_RATING.alt[lang]} sizes="(min-width: 1024px) 50rem, 92vw" className="h-auto w-full rounded-xl" />
      </figure>
    </InnerPage>
  );
}
