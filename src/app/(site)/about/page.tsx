import type { Metadata } from 'next';
import { StatsBar } from '@/components/home/StatsBar';
import { Icon } from '@/components/Icon';
import { PageHero } from '@/components/sections/PageHero';
import { QuoteCta } from '@/components/sections/QuoteCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { ButtonLink } from '@/components/ui/Button';
import { NavLink } from '@/components/ui/NavLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ABOUT, ABOUT_DATES, ABOUT_LINKS, MILESTONES, VISION_MISSION, WHY_ECOPACK } from '@/content/about';
import { FINAL_CTA, PROCESS, TECHNOLOGY } from '@/content/home';
import { ROUTES } from '@/content/routes';
import { LOCATIONS } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';
import { pageJsonLd } from '@/lib/schema/pages';

const PATH = ROUTES.about;
const TRAIL = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: PATH },
];

export const metadata: Metadata = pageMetadata({ ...ABOUT.meta, path: PATH });

export default function AboutPage() {
  const vm = VISION_MISSION;
  return (
    <>
      <JsonLd data={pageJsonLd({ path: PATH, ...ABOUT.meta, dates: ABOUT_DATES, trail: TRAIL, type: 'AboutPage' })} />
      <PageHero
        trail={TRAIL}
        eyebrow={ABOUT.eyebrow}
        title={ABOUT.title}
        intro={ABOUT.intro}
        actions={
          <>
            <ButtonLink href={ROUTES.products} size="lg">Our products</ButtonLink>
            <ButtonLink href={ROUTES.quote} size="lg" variant="outline">Request a quote</ButtonLink>
          </>
        }
      />
      <StatsBar />

      {/* Overview */}
      <section aria-labelledby="overview-title" className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <SectionHeading id="overview-title" eyebrow="Company overview" title={ABOUT.overview.title} />
            <div className="mt-6 space-y-5 text-lg">
              {ABOUT.overview.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          {/* Placeholder visual until factory photography is supplied */}
          <div className="grid grid-cols-2 gap-4" aria-hidden="true">
            {PROCESS.slice(0, 4).map((s, i) => (
              <div
                key={s.title}
                className={`flex aspect-square flex-col justify-between rounded-3xl p-6 ${i % 3 === 0 ? 'bg-navy-900 text-white' : 'bg-surface text-ink'}`}
              >
                <Icon name={s.icon} className={`size-10 ${i % 3 === 0 ? 'text-brand-300' : 'text-brand-600'}`} />
                <p className="font-display text-xl font-semibold">{s.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section aria-labelledby="history-title" className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading id="history-title" eyebrow="History & milestones" title="Our journey" align="center" />
          <ol className="relative mx-auto mt-14 max-w-3xl border-l-2 border-brand-200 pl-8 md:pl-10">
            {MILESTONES.map((m) => (
              <li key={m.year} className="relative pb-12 last:pb-0">
                <span aria-hidden="true" className="absolute -left-[2.6rem] top-1 size-5 rounded-full border-4 border-surface bg-brand-500 md:-left-[3.1rem]" />
                <p className="font-display text-3xl font-bold text-brand-700">{m.year}</p>
                <h3 className="mt-1 text-xl font-semibold">{m.title}</h3>
                <p className="mt-2">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision & mission (only when official wording exists) */}
      {vm ? (
        <section aria-labelledby="vm-title" className="section-y">
          <div className="container-page grid gap-6 md:grid-cols-2">
            <h2 id="vm-title" className="sr-only">Vision and mission</h2>
            {(['vision', 'mission'] as const).map((k) => (
              <div key={k} className="rounded-3xl bg-brand-600 p-10 text-white">
                <h3 className="text-2xl font-semibold capitalize text-white">Our {k}</h3>
                <p className="mt-4 text-lg text-white/85">{vm[k]}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Why EcoPack */}
      <section aria-labelledby="why-title" className="section-y">
        <div className="container-page">
          <SectionHeading id="why-title" eyebrow="Why EcoPack" title="A PET packaging partner you can rely on" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ECOPACK.map((w) => (
              <li key={w.title} className="rounded-2xl border border-line p-7">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={w.icon} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{w.title}</h3>
                <p className="mt-2">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Technology */}
      <section aria-labelledby="tech-title" className="section-y bg-navy-900 text-white">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading id="tech-title" tone="dark" eyebrow="Manufacturing technology" title={TECHNOLOGY.title} intro={TECHNOLOGY.body} />
          <ol className="grid gap-3 sm:grid-cols-2">
            {PROCESS.map((s, i) => (
              <li key={s.title} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-500 font-display font-bold">{i + 1}</span>
                <span className="font-semibold text-white">{s.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Locations */}
      <section aria-labelledby="locations-title" className="section-y">
        <div className="container-page">
          <SectionHeading id="locations-title" eyebrow="Manufacturing footprint" title="Where we operate" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LOCATIONS.map((l) => (
              <li key={l.name} className="rounded-2xl bg-surface p-7">
                <Icon name={l.name.includes('Plant') ? 'factory' : 'pin'} className="size-8 text-brand-600" />
                <h3 className="mt-4 text-lg font-semibold">{l.name}</h3>
                <p className="font-medium text-brand-700">{l.city}</p>
                <p className="mt-2 text-sm">{l.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* More about us */}
      <section aria-labelledby="more-title" className="pb-16 md:pb-24">
        <div className="container-page">
          <h2 id="more-title" className="text-2xl font-semibold">More about EcoPack</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {ABOUT_LINKS.map((l) => (
              <li key={l.title}>
                <NavLink href={l.href} className="flex h-full items-start gap-4 rounded-2xl border border-line p-6 hover:border-brand-300">
                  <Icon name={l.icon} className="size-7 shrink-0 text-brand-600" />
                  <span>
                    <span className="block font-display text-lg font-semibold text-ink">{l.title}</span>
                    <span className="mt-1 block text-sm">{l.body}</span>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteCta {...FINAL_CTA} />
    </>
  );
}
