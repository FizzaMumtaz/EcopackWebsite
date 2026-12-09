import corporateBanner from '@/assets/ecopack/banners/corporate.jpg';
import { CountUp } from '@/components/ecopack/CountUp';
import { Icon, type IconName } from '@/components/Icon';
import { DocList } from '@/components/inner/DocList';
import { InnerPage } from '@/components/inner/InnerPage';
import { NavLink } from '@/components/ui/NavLink';
import {
  AUDIT_COMMITTEE,
  BOARD,
  COMPANY_INFO,
  COMPANY_PROFILE,
  COMPANY_STATUS,
  DIRECTORS,
  GOV_HEADINGS as G,
  HR_COMMITTEE,
  MISSION,
  QUALITY_POLICY,
  VISION,
  type Row,
} from '@/content/corporate';
import { KEY_FACTS, OFFICES, REGISTERED_OFFICE } from '@/content/ecopack';
import type { L, Lang } from '@/content/i18n';
import { META } from '@/content/pages';
import { DOCS, ROUTES } from '@/content/routes';
import { NAV_LABELS as N, SITE } from '@/content/site';

const corporateTrail = (label: L, path: string) => [
  { name: N.corporate, path: ROUTES.aboutSection },
  { name: label, path },
];

function H2({ id, children, icon }: { id?: string; children: React.ReactNode; icon?: IconName }) {
  return (
    <h2 id={id} className="reveal flex scroll-mt-36 items-center gap-3 text-2xl font-bold md:text-3xl">
      {icon ? (
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <Icon name={icon} className="size-5" />
        </span>
      ) : null}
      {children}
    </h2>
  );
}

function StatementCard({ icon, title, text, tone }: { icon: IconName; title: string; text: string; tone: 'green' | 'dark' }) {
  return (
    <article
      className={`reveal group relative isolate overflow-hidden rounded-3xl p-8 transition duration-300 hover:-translate-y-1 md:p-10 ${
        tone === 'green' ? 'bg-brand-600 text-white' : 'bg-navy-900 text-white'
      }`}
    >
      <span aria-hidden="true" className="absolute -end-10 -top-10 -z-10 size-40 rounded-full bg-white/10 transition duration-500 group-hover:scale-125" />
      <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/15 text-lime-300">
        <Icon name={icon} className="size-7" />
      </span>
      <h2 className="mt-6 text-2xl font-bold uppercase tracking-wide text-white">{title}</h2>
      <p className="mt-3 text-lg leading-relaxed text-white/90">{text}</p>
    </article>
  );
}

/* ---------- Vision & mission ---------- */

export function VisionMissionView({ lang }: { lang: Lang }) {
  const path = ROUTES.visionMission;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.visionMission.title}
      description={META.visionMission.description}
      banner={corporateBanner}
      trail={corporateTrail(N.visionMission, path)}
      sidebar="corporate"
      schemaType="AboutPage"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <StatementCard icon="globe2" title={lang === 'ur' ? 'وژن' : 'Vision'} text={VISION[lang]} tone="green" />
        <StatementCard icon="check-badge" title={lang === 'ur' ? 'مشن' : 'Mission'} text={MISSION[lang]} tone="dark" />
      </div>

      <section aria-labelledby="quality-policy" className="reveal relative mt-10 overflow-hidden rounded-3xl border border-line bg-surface p-8 md:p-10">
        <Icon name="quote" className="absolute end-6 top-6 size-16 text-lime-400/50" />
        <h2 id="quality-policy" className="text-2xl font-bold">
          {QUALITY_POLICY.title[lang]}
        </h2>
        <blockquote className="mt-4 border-s-4 border-lime-400 ps-5 text-lg leading-relaxed text-ink">“{QUALITY_POLICY.text[lang]}”</blockquote>
        {lang === 'en' ? (
          // The original page published the policy in Urdu; it is kept alongside the English translation.
          <blockquote lang="ur" dir="rtl" className="font-urdu mt-6 border-e-4 border-brand-500 pe-5 text-lg text-body">
            “{QUALITY_POLICY.text.ur}”
          </blockquote>
        ) : null}
      </section>
    </InnerPage>
  );
}

/* ---------- Company profile ---------- */

export function CompanyProfileView({ lang }: { lang: Lang }) {
  const path = ROUTES.companyProfile;
  const offices = [REGISTERED_OFFICE, ...OFFICES];
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.companyProfile.title}
      description={META.companyProfile.description}
      banner={corporateBanner}
      trail={corporateTrail(N.companyProfile, path)}
      sidebar="corporate"
      schemaType="AboutPage"
    >
      <div className="space-y-5 text-[1.05rem] leading-relaxed">
        {COMPANY_PROFILE.map((p, i) => (
          <p key={i} className={`reveal ${i === 0 ? 'text-xl leading-relaxed text-ink first-letter:float-start first-letter:me-3 first-letter:font-display first-letter:text-6xl first-letter:font-bold first-letter:leading-none first-letter:text-brand-600' : ''}`}>
            {p[lang]}
          </p>
        ))}
      </div>

      <dl className="reveal-stagger mt-10 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {KEY_FACTS.map((f, i) => (
          <div key={f.label.en} style={{ '--i': i } as React.CSSProperties} className="flex flex-col rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_18px_30px_-22px_rgb(0_136_58/0.5)]">
            <dt className="order-2 text-sm text-muted">{f.label[lang]}</dt>
            <dd className="order-1 font-display text-3xl font-bold text-brand-600">
              <CountUp value={f.value} suffix={f.suffix} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <StatementCard icon="globe2" title={lang === 'ur' ? 'وژن' : 'Vision'} text={VISION[lang]} tone="green" />
        <StatementCard icon="check-badge" title={lang === 'ur' ? 'مشن' : 'Mission'} text={MISSION[lang]} tone="dark" />
      </div>

      <section aria-labelledby="status" className="mt-12">
        <H2 id="status" icon="shield">
          {COMPANY_STATUS.title[lang]}
        </H2>
        <p className="reveal mt-4 text-[1.05rem] leading-relaxed">{COMPANY_STATUS.text[lang]}</p>
        <dl className="reveal mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-surface p-5">
            <dt className="text-sm font-semibold text-muted">{G.regNo[lang]}</dt>
            <dd className="mt-1 font-display text-2xl font-bold text-ink" dir="ltr">
              {SITE.registrationNumber}
            </dd>
          </div>
          <div className="rounded-2xl bg-surface p-5">
            <dt className="text-sm font-semibold text-muted">{G.ntn[lang]}</dt>
            <dd className="mt-1 font-display text-2xl font-bold text-ink" dir="ltr">
              {SITE.ntn}
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="offices" className="mt-12">
        <H2 id="offices" icon="building">
          {lang === 'ur' ? 'دفاتر' : 'Offices'}
        </H2>
        <ul className="reveal-stagger mt-6 grid gap-4 sm:grid-cols-2">
          {offices.map((o, i) => (
            <li key={o.key} style={{ '--i': i } as React.CSSProperties} className={`rounded-2xl border p-5 ${i === 0 ? 'border-brand-200 bg-brand-50' : 'border-line bg-white'}`}>
              <h3 className="font-semibold text-ink">{o.title[lang]}</h3>
              <p className="mt-2 text-sm">{o.address[lang]}</p>
              <p className="mt-1 text-sm text-muted">{o.phones.map((p) => p[lang]).join(' · ')}</p>
              {o.emails?.map((e) => (
                <a key={e} href={`mailto:${e}`} className="mt-1 block text-sm font-semibold text-brand-700 hover:text-brand-800">
                  {e}
                </a>
              ))}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="policies" className="mt-12">
        <H2 id="policies" icon="document">
          {G.policies[lang]}
        </H2>
        <div className="reveal mt-5">
          <DocList lang={lang} items={[{ title: G.codeOfConduct, href: DOCS.codeOfConductUpdated }]} />
        </div>
      </section>
    </InnerPage>
  );
}

/* ---------- Governance & company information ---------- */

function PeopleTable({ rows, lang, caption }: { rows: Row[]; lang: Lang; caption: string }) {
  return (
    <div className="reveal mt-5 overflow-hidden rounded-2xl border border-line bg-white">
      <table className="w-full text-start">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-navy-900 text-sm text-white">
            <th scope="col" className="px-5 py-3 text-start font-semibold">
              {G.name[lang]}
            </th>
            <th scope="col" className="px-5 py-3 text-start font-semibold">
              {G.designation[lang]}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(([name, role]) => (
            <tr key={name.en + role.en} className="transition-colors hover:bg-brand-50/60">
              <th scope="row" className="px-5 py-3.5 text-start font-semibold text-ink">
                <span className="inline-flex items-center gap-3">
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700" dir="ltr">
                    {name.en
                      .replace(/^(Mr|Ms)\.\s*/, '')
                      .split(' ')
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join('')}
                  </span>
                  {name[lang]}
                </span>
              </th>
              <td className="px-5 py-3.5 text-body">{role[lang]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InfoCard({ title, icon, children }: { title: string; icon: IconName; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-brand-200">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Icon name={icon} className="size-5" />
      </span>
      <div className="min-w-0">
        <dt className="text-sm font-semibold uppercase tracking-wide text-muted">{title}</dt>
        <dd className="mt-1 text-ink">{children}</dd>
      </div>
    </div>
  );
}

export function GovernanceView({ lang }: { lang: Lang }) {
  const path = ROUTES.governance;
  const r = COMPANY_INFO.registrar;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.governance.title}
      description={META.governance.description}
      banner={corporateBanner}
      trail={corporateTrail(N.governance, path)}
      sidebar="corporate"
    >
      <section aria-labelledby="corporate-governance">
        <H2 id="corporate-governance" icon="people">
          {G.governance[lang]}
        </H2>
        <h3 id="board" className="mt-8 scroll-mt-36 text-xl font-bold">
          {G.board[lang]}
        </h3>
        <PeopleTable rows={BOARD} lang={lang} caption={G.board[lang]} />
        <div className="mt-10 grid gap-8 xl:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold">{G.audit[lang]}</h3>
            <PeopleTable rows={AUDIT_COMMITTEE} lang={lang} caption={G.audit[lang]} />
          </div>
          <div>
            <h3 className="text-xl font-bold">{G.hr[lang]}</h3>
            <PeopleTable rows={HR_COMMITTEE} lang={lang} caption={G.hr[lang]} />
          </div>
        </div>
        <p className="reveal mt-6">
          <NavLink href={ROUTES.directors} lang={lang} className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-800">
            {N.directors[lang]} <Icon name="arrow-right" className="size-4 rtl:rotate-180" />
          </NavLink>
        </p>
      </section>

      <section aria-labelledby="company-information" className="mt-14">
        <H2 id="company-information" icon="building">
          {G.companyInfo[lang]}
        </H2>
        <dl className="reveal-stagger mt-6 grid gap-4 md:grid-cols-2">
          <InfoCard title={G.cfo[lang]} icon="user">
            {COMPANY_INFO.cfo[lang]}
          </InfoCard>
          <InfoCard title={G.auditors[lang]} icon="check-badge">
            {COMPANY_INFO.auditors}
          </InfoCard>
          <div className="md:col-span-2">
            <InfoCard title={G.bankers[lang]} icon="chart">
              <ul className="mt-1 flex flex-wrap gap-2">
                {COMPANY_INFO.bankers.map((b) => (
                  <li key={b} className="rounded-full bg-surface px-3 py-1 text-sm font-medium" dir="ltr">
                    {b}
                  </li>
                ))}
              </ul>
            </InfoCard>
          </div>
          <InfoCard title={G.legal[lang]} icon="shield">
            {COMPANY_INFO.legal}
          </InfoCard>
          <InfoCard title={G.registrar[lang]} icon="document">
            <span className="block font-semibold">{r.name}</span>
            <span className="block text-sm text-body">{r.address}</span>
            <span className="block text-sm text-body" dir="ltr">
              {r.phone}
            </span>
            <a href={`mailto:${r.email}`} className="block text-sm font-semibold text-brand-700 hover:text-brand-800">
              {r.email}
            </a>
            <a href={r.website} target="_blank" rel="noopener noreferrer" className="block text-sm font-semibold text-brand-700 hover:text-brand-800">
              www.thk.com.pk
            </a>
          </InfoCard>
          <div className="md:col-span-2">
            <InfoCard title={G.registered[lang]} icon="pin">
              {COMPANY_INFO.registeredOffice[lang]}
            </InfoCard>
          </div>
          <InfoCard title={G.regNo[lang]} icon="document">
            <span dir="ltr">{SITE.registrationNumber}</span>
          </InfoCard>
          <InfoCard title={G.ntn[lang]} icon="document">
            <span dir="ltr">{SITE.ntn}</span>
          </InfoCard>
        </dl>
      </section>

      <section aria-labelledby="shareholding-link" className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="reveal rounded-3xl bg-navy-900 p-7 text-white">
          <h2 id="shareholding-link" className="text-xl font-bold text-white">
            {G.shareholding[lang]}
          </h2>
          <NavLink href={`${ROUTES.investorRelations}#shareholding`} lang={lang} className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2.5 font-semibold text-navy-900 transition hover:bg-lime-300">
            {N.investors[lang]} <Icon name="arrow-right" className="size-4 rtl:rotate-180" />
          </NavLink>
        </div>
        <div className="reveal">
          <h2 className="text-xl font-bold">{G.policies[lang]}</h2>
          <div className="mt-4">
            <DocList lang={lang} items={[{ title: G.codeOfConduct, href: DOCS.codeOfConduct }]} />
          </div>
        </div>
      </section>
    </InnerPage>
  );
}

/* ---------- Directors' profiles ---------- */

export function DirectorsView({ lang }: { lang: Lang }) {
  const path = ROUTES.directors;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.directors.title}
      description={META.directors.description}
      banner={corporateBanner}
      trail={corporateTrail(N.directors, path)}
      sidebar="corporate"
    >
      <nav aria-label={N.directors[lang]} className="reveal">
        <ul className="flex flex-wrap gap-2">
          {DIRECTORS.map((d) => (
            <li key={d.id}>
              <a href={`#${d.id}`} className="inline-block rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-body transition hover:border-brand-400 hover:bg-brand-50 hover:text-brand-800">
                {d.name[lang]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ol className="mt-10 space-y-6">
        {DIRECTORS.map((d, i) => {
          const [first, ...rest] = d.bio;
          return (
            <li key={d.id} id={d.id} className="reveal scroll-mt-36">
              <article className="group overflow-hidden rounded-3xl border border-line bg-white transition hover:border-brand-200 hover:shadow-[0_24px_44px_-30px_rgb(10_28_20/0.45)]">
                <header className="flex items-center gap-4 border-b border-line bg-gradient-to-r from-surface to-white p-6 rtl:bg-gradient-to-l">
                  <span aria-hidden="true" className="relative grid size-16 shrink-0 place-items-center rounded-2xl bg-navy-900 font-display text-xl font-bold text-lime-400" dir="ltr">
                    {d.name.en
                      .replace(/^(Mr|Ms)\.\s*/, '')
                      .split(' ')
                      .filter(Boolean)
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join('')}
                    <span className="absolute -bottom-1.5 -end-1.5 grid size-6 place-items-center rounded-full bg-lime-400 text-[0.65rem] text-navy-900">{i + 1}</span>
                  </span>
                  <div>
                    <h2 className="text-xl font-bold md:text-2xl">{d.name[lang]}</h2>
                    <p className="font-semibold text-brand-600">{d.role[lang]}</p>
                  </div>
                </header>
                <div className="space-y-4 p-6 leading-relaxed">
                  {first ? <p>{first[lang]}</p> : null}
                  {rest.length ? (
                    <details className="group/d">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-semibold text-brand-700 hover:text-brand-800">
                        <span className="group-open/d:hidden">{lang === 'ur' ? 'مکمل پروفائل پڑھیں' : 'Read full profile'}</span>
                        <span className="hidden group-open/d:inline">{lang === 'ur' ? 'کم دکھائیں' : 'Show less'}</span>
                        <Icon name="chevron-down" className="size-4 transition group-open/d:rotate-180" />
                      </summary>
                      <div className="mt-4 space-y-4 motion-safe:animate-[reveal-up_.4s_var(--ease-emphasized)_both]">
                        {rest.map((p, k) => (
                          <p key={k}>{p[lang]}</p>
                        ))}
                      </div>
                    </details>
                  ) : null}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </InnerPage>
  );
}
