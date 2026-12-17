import Image from 'next/image';
import Link from 'next/link';
import bottleIcon from '@/assets/ecopack/icons/bottle-icon.png';
import donationIcon from '@/assets/ecopack/icons/donation.png';
import prizeIcon from '@/assets/ecopack/icons/prize.png';
import handGiving from '@/assets/ecopack/csr/hand-giving.png';
import handReceiving from '@/assets/ecopack/csr/hand-receiving.png';
import strategyIcon from '@/assets/ecopack/icons/strategy.png';
import tubeIcon from '@/assets/ecopack/icons/tube-icon.png';
import aboutBg from '@/assets/ecopack/theme/about-bg.jpg';
import careersBg from '@/assets/ecopack/theme/careers-bg.png';
import productsBottles from '@/assets/ecopack/theme/products-bottles.jpg';
import productsPreforms from '@/assets/ecopack/theme/products-preforms.jpg';
import { ClientLogos } from '@/components/ecopack/ClientLogos';
import { CountUp } from '@/components/ecopack/CountUp';
import { InquiryForm, WhistleForm } from '@/components/ecopack/ContactForms';
import { HeroSlider } from '@/components/ecopack/HeroSlider';
import { MapEmbed } from '@/components/ecopack/MapEmbed';
import { TeamStrip } from '@/components/ecopack/TeamStrip';
import { InViewGroup } from '@/components/ecopack/InViewGroup';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/seo/JsonLd';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  ABOUT,
  CAREERS,
  CLIENT_LOGOS,
  CLIENTS,
  CONTACT_HEADING,
  CONTACT_PERSON,
  CONTENT_DATES,
  CSR,
  CSR_HEADING,
  CSR_PARTNERS,
  FORMS_COPY,
  KEY_FACTS,
  OFFICES,
  PRODUCTS,
  PRODUCTS_HEADING,
  REGISTERED_OFFICE,
  SLIDES,
  TEAM,
  TEAM_HEADING,
} from '@/content/ecopack';
import { localize, UI, type Lang } from '@/content/i18n';
import { META } from '@/content/pages';
import { ROUTES } from '@/content/routes';
import { NAV_LABELS, SITE, SITE_UR } from '@/content/site';
import { graph, organizationNode, webPageNode, websiteNode } from '@/lib/schema/shared';

const CSR_ICONS = { prize: prizeIcon, donation: donationIcon, strategy: strategyIcon };
const PRODUCT_ICONS = { bottles: bottleIcon, preforms: tubeIcon };
const PRODUCT_PHOTOS = { bottles: productsBottles, preforms: productsPreforms };

/**
 * One-page homepage with the same sections, content and order as the original ecopack.com.pk homepage:
 * slider · about · products · team · customers & vendors · CSR · contact (+ offices) · careers ·
 * inquiries & grievances · contact person · whistle blowing.
 */
export function HomeView({ lang }: { lang: Lang }) {
  const path = localize('/', lang);
  const tagline = lang === 'ur' ? `${SITE_UR.legalName} — ${SITE_UR.tagline}` : `${SITE.legalName} — ${SITE.tagline}`;

  return (
    <>
      <JsonLd
        data={graph(
          organizationNode(),
          websiteNode(),
          webPageNode({
            path,
            title: META.home.title[lang],
            description: META.home.description[lang],
            datePublished: CONTENT_DATES.published,
            dateModified: CONTENT_DATES.modified,
            lang,
          }),
        )}
      />

      <HeroSlider
        slides={SLIDES}
        lang={lang}
        title={tagline}
        primary={{ label: NAV_LABELS.products[lang], href: ROUTES.productsSection }}
        secondary={{ label: CONTACT_HEADING[lang], href: ROUTES.contactSection }}
      />

      {/* ---------- About us: text beside the original photo, then the key figures ---------- */}
      <section id="about-us" aria-labelledby="about-title" className="relative isolate overflow-hidden bg-navy-900 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="csr-blob absolute -start-40 top-1/4 size-[30rem] rounded-full bg-brand-500/20 blur-3xl" />
        </div>
        <div className="container-page section-y">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <p className="eyebrow text-lime-400">{ABOUT.eyebrow[lang]}</p>
              <h2 id="about-title" className="text-h2 mt-2 uppercase text-white">
                {ABOUT.title[lang]}
              </h2>
              <span aria-hidden="true" className="csr-bar mt-4 block h-1 w-16 rounded-full" />
              <p className="mt-6 text-base leading-relaxed text-white/75 md:text-lg">{ABOUT.summary[lang]}</p>
              <Link
                href={localize(ROUTES.companyProfile, lang)}
                className="group mt-7 inline-flex items-center gap-2 font-semibold text-lime-400 underline-offset-8 hover:underline"
              >
                {UI.readMore[lang]}
                <Icon name="arrow-right" className="size-5 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </div>
            <div className="reveal-zoom relative">
              <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[2.25rem] border border-dashed border-white/15 sm:-inset-4" />
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] shadow-[0_40px_70px_-35px_rgb(0_0_0/0.8)]">
                <Image src={aboutBg} alt={lang === 'ur' ? 'ایکوپیک کے پیٹ پریفارمز' : 'EcoPack PET preforms'} fill sizes="(min-width: 1024px) 600px, 100vw" className="hero-zoom-slow object-cover" />
              </div>
            </div>
          </div>

          <dl className="reveal-stagger mt-16 grid grid-cols-2 gap-y-10 border-t border-white/10 pt-10 lg:grid-cols-4">
            {KEY_FACTS.map((f, i) => (
              <div key={f.label.en} style={{ '--i': i } as React.CSSProperties} className={`flex flex-col gap-1.5 px-4 text-center ${i % 2 === 1 ? 'border-s border-white/10' : ''} ${i > 0 ? 'lg:border-s lg:border-white/10' : ''}`}>
                <dt className="order-2 text-sm text-white/60">{f.label[lang]}</dt>
                <dd className="order-1 font-display text-3xl font-bold text-lime-400 md:text-4xl">
                  <CountUp value={f.value} suffix={f.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Our products: two cards using the two halves of the original products photo ---------- */}
      <section id="products" aria-labelledby="products-title" className="section-y relative isolate overflow-hidden bg-[#f5f6f4]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="csr-blob absolute -start-32 top-10 size-[26rem] rounded-full bg-lime-300/25 blur-3xl" />
          <div className="csr-blob csr-blob-2 absolute -bottom-24 -end-32 size-[28rem] rounded-full bg-brand-200/40 blur-3xl" />
          {[10, 26, 50, 72, 88].map((left, i) => (
            <span
              key={left}
              className="bubble-rise absolute bottom-0 rounded-full border border-brand-300/60 bg-white/40"
              style={{ insetInlineStart: `${left}%`, animationDelay: `${i * 1.8}s`, width: `${12 + (i % 3) * 8}px`, height: `${12 + (i % 3) * 8}px` }}
            />
          ))}
        </div>
        <div className="container-page">
          <SectionHeading id="products-title" title={PRODUCTS_HEADING[lang]} icon="bottle" align="center" />
          <InViewGroup className="prods mx-auto mt-12 max-w-4xl">
            <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
              {PRODUCTS.map((p, i) => (
                <li key={p.key} className="prod-card" style={{ '--d': `${i * 0.2}s`, '--bd': `${i * -2.5}s` } as React.CSSProperties}>
                  <article className="beam group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_40px_-30px_rgb(10_28_20/0.35)] ring-1 ring-line transition duration-500 hover:-translate-y-2 hover:shadow-[0_40px_60px_-30px_rgb(0_95_42/0.45)]">
                    <div className="prod-img relative aspect-[16/9] overflow-hidden">
                      <Image src={PRODUCT_PHOTOS[p.key]} alt="" fill sizes="(min-width: 1024px) 440px, (min-width: 768px) 50vw, 100vw" className="prod-drift object-cover transition duration-700 group-hover:scale-110" />
                      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-navy-900/10 to-transparent" />
                      <span aria-hidden="true" className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/3 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent" style={{ animationDelay: `${1 + i * 1.5}s` }} />
                      <span aria-hidden="true" className="absolute bottom-4 start-5 font-display text-5xl font-bold leading-none text-white/90 [text-shadow:0_4px_20px_rgb(0_0_0/0.4)]" dir="ltr">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="absolute end-4 top-4 grid size-14 place-items-center rounded-2xl bg-white/90 shadow-lg backdrop-blur transition duration-500 group-hover:-rotate-12 group-hover:scale-110">
                        <Image src={PRODUCT_ICONS[p.key]} alt="" className="office-float size-9" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="text-xl font-bold text-ink md:text-2xl">
                        <Link href={localize(p.href, lang)} className="after:absolute after:inset-0">
                          <span dir="ltr">{p.title[lang]}</span>
                        </Link>
                      </h3>
                      <span aria-hidden="true" className="mt-3 block h-0.5 w-10 rounded-full bg-gradient-to-r from-brand-500 to-lime-400 transition-all duration-500 group-hover:w-20" />
                      <p className="mt-3 flex-1 leading-relaxed text-body">{p.body[lang]}</p>
                      <span className="mt-5 inline-flex w-max items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition-all duration-300 group-hover:gap-3 group-hover:bg-brand-500 group-hover:text-white" aria-hidden="true">
                        {UI.readMore[lang]}
                        <Icon name="arrow-right" className="size-4 rtl:rotate-180" />
                      </span>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </InViewGroup>
        </div>
      </section>

      {/* ---------- Our team (compact animated strip) ---------- */}
      <section id="team" aria-labelledby="team-title" className="section-y overflow-hidden">
        <div className="container-page">
          <SectionHeading id="team-title" title={TEAM_HEADING[lang]} eyebrow={NAV_LABELS.management[lang]} icon="people" align="center" />
        </div>
        <div className="reveal mx-auto mt-8 max-w-[100rem]">
          <TeamStrip team={TEAM} lang={lang} />
        </div>
      </section>

      {/* ---------- Key customers and vendors ---------- */}
      <section id="clients" aria-labelledby="clients-title" className="section-y">
        <div className="container-page">
          <SectionHeading id="clients-title" title={CLIENTS.title[lang]} eyebrow={NAV_LABELS.partners[lang]} icon="handshake" align="center" />
        </div>
        <div className="reveal mt-12">
          <ClientLogos logos={CLIENT_LOGOS} label={CLIENTS.title[lang]} />
        </div>
      </section>

      {/* ---------- Corporate social responsibility ---------- */}
      <section id="csr" aria-labelledby="csr-title" className="csr-bg relative isolate overflow-hidden text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="csr-blob absolute -end-40 -top-40 size-[34rem] rounded-full bg-lime-400/20 blur-3xl" />
          <div className="csr-blob csr-blob-2 absolute -bottom-48 -start-32 size-[30rem] rounded-full bg-brand-400/25 blur-3xl" />
          <div className="absolute -end-32 -top-32 size-[30rem] rounded-full border-[3rem] border-white/[0.04]" />
          <div className="csr-spin absolute -end-20 -top-20 size-[24rem] rounded-full border-2 border-dashed border-lime-300/15" />
          <div className="csr-spin csr-spin-rev absolute -bottom-24 -start-24 size-[20rem] rounded-full border border-dashed border-white/15" />
          {[
            [12, 18], [24, 70], [38, 35], [47, 85], [60, 12], [68, 55], [82, 30], [90, 78], [6, 48], [52, 60],
          ].map(([x, y], i) => (
            <span
              key={i}
              className="csr-twinkle absolute size-1.5 rounded-full bg-lime-300"
              style={{ insetInlineStart: `${x}%`, top: `${y}%`, animationDelay: `${(i * 0.7) % 4}s` }}
            />
          ))}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.07)_1px,transparent_0)] bg-[length:24px_24px]" />
          {[8, 30, 55, 78, 92].map((left, i) => (
            <span
              key={left}
              className="bubble-rise absolute bottom-0 rounded-full border border-lime-300/50 bg-lime-300/10"
              style={{ insetInlineStart: `${left}%`, animationDelay: `${i * 1.9}s`, width: `${10 + (i % 3) * 8}px`, height: `${10 + (i % 3) * 8}px` }}
            />
          ))}
        </div>

        <InViewGroup className="csr container-page section-y grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <span className="csr-pop relative inline-flex size-16 items-center justify-center rounded-2xl bg-lime-400 text-navy-900 shadow-[0_16px_34px_-14px_rgb(196_216_28/0.7)]">
              <span aria-hidden="true" className="csr-beat-ring absolute inset-0 rounded-2xl border-2 border-lime-300" />
              <Icon name="heart" className="csr-beat size-8" />
            </span>
            <h2 id="csr-title" className="mt-6 text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white md:text-5xl">
              {CSR_HEADING[lang].split(' ').map((w, i) => (
                <span key={i} className="csr-word inline-block" style={{ '--d': `${0.12 + i * 0.12}s` } as React.CSSProperties}>
                  {w}&nbsp;
                </span>
              ))}
            </h2>
            <span aria-hidden="true" className="csr-bar mt-5 block h-1 w-20 rounded-full" />
            <ul className="mt-8 flex flex-wrap gap-2" aria-label={lang === 'ur' ? 'جن اداروں کو ایکوپیک عطیات دیتا ہے' : 'Organisations EcoPack supports'}>
              {CSR_PARTNERS.map((p, i) => (
                <li
                  key={p.en}
                  style={{ '--d': `${0.5 + i * 0.08}s` } as React.CSSProperties}
                  className="csr-chip cursor-default rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white ring-1 ring-white/15 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-lime-400 hover:text-navy-900 hover:ring-lime-400"
                >
                  {p[lang]}
                </li>
              ))}
            </ul>
            {/* Giving and receiving hands, cut out of the original site's CSR banner. Mirrored in Urdu. */}
            <div aria-hidden="true" className="relative mt-10 aspect-[880/488] w-full max-w-[34rem] rtl:-scale-x-100">
              <span className="csr-hand-glow absolute left-[53%] top-[50%] size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-300/40 blur-2xl" />
              <Image
                src={handGiving}
                alt=""
                sizes="(min-width: 1024px) 16rem, 45vw"
                className="csr-hand-give absolute left-[53.4%] top-0 h-auto w-[46.6%]"
              />
              <Image
                src={handReceiving}
                alt=""
                sizes="(min-width: 1024px) 18rem, 52vw"
                className="csr-hand-take absolute left-0 top-[51.2%] h-auto w-[53.4%]"
              />
            </div>
          </div>

          <ol className="relative space-y-6">
            {/* The timeline: drawn top to bottom on entry, then a light keeps travelling down it. */}
            <span aria-hidden="true" className="absolute bottom-10 start-10 top-10 hidden w-0.5 overflow-hidden rounded-full bg-white/10 sm:block">
              <span className="csr-line absolute inset-0 bg-gradient-to-b from-lime-400 via-lime-300/70 to-lime-400/20" />
              <span className="csr-spark absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-white to-transparent" />
            </span>
            {CSR.map((c, i) => (
              <li key={c.icon} className="group/csr relative flex flex-col gap-5 sm:flex-row" style={{ '--d': `${0.35 + i * 0.28}s` } as React.CSSProperties}>
                <span className="csr-node relative z-10 grid size-20 shrink-0 place-items-center rounded-full bg-white shadow-[0_14px_34px_-12px_rgb(0_0_0/0.5)] transition duration-500 group-hover/csr:scale-105">
                  <span aria-hidden="true" className="csr-ripple absolute inset-0 rounded-full border-2 border-lime-300" style={{ animationDelay: `${i * 1.1}s` }} />
                  <span aria-hidden="true" className="csr-orbit absolute -inset-2 rounded-full border-2 border-dashed border-lime-400/60" />
                  <Image src={CSR_ICONS[c.icon]} alt="" style={{ animationDelay: `${i * -1.2}s` }} className="csr-bob h-10 w-auto transition duration-500 group-hover/csr:-rotate-6 group-hover/csr:scale-110" />
                  <span className="csr-badge absolute -end-1 -top-1 grid size-7 place-items-center rounded-full bg-lime-400 text-xs font-bold text-navy-900 ring-4 ring-[#074425]" dir="ltr">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </span>
                <div className="csr-card relative flex-1 overflow-hidden rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/10 backdrop-blur transition duration-500 group-hover/csr:-translate-y-1 group-hover/csr:bg-white/[0.11] group-hover/csr:ring-lime-400/40 md:p-7">
                  <span aria-hidden="true" className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/3 w-1/4 bg-gradient-to-r from-transparent via-white/10 to-transparent" style={{ animationDelay: `${1.5 + i * 1.6}s` }} />
                  <span aria-hidden="true" className="absolute inset-y-6 start-0 w-1 origin-top scale-y-0 rounded-e-full bg-lime-400 transition duration-500 group-hover/csr:scale-y-100" />
                  <h3 className="text-xl font-bold text-white">{c.title[lang]}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{c.text[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </InViewGroup>
      </section>

      {/* ---------- Contact us ---------- */}
      <section id="contact" aria-labelledby="contact-title" className="pt-16 md:pt-24">
        <div className="container-page">
          <SectionHeading id="contact-title" title={CONTACT_HEADING[lang]} icon="mail" />
          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="beam reveal relative isolate overflow-hidden rounded-3xl bg-brand-600 p-8 text-white md:p-10">
              <div aria-hidden="true" className="csr-blob absolute -end-16 -top-16 -z-10 size-56 rounded-full bg-white/10" />
              <div aria-hidden="true" className="csr-blob csr-blob-2 absolute -bottom-20 -start-10 -z-10 size-48 rounded-full bg-lime-400/20" />
              <h3 className="flex items-center gap-3 text-2xl font-bold text-white">
                <Icon name="factory" className="office-float size-7 text-lime-300" />
                {REGISTERED_OFFICE.title[lang]}
              </h3>
              <ul className="mt-6 space-y-4">
                <li className="flex items-start gap-3">
                  <Icon name="pin" className="office-pin mt-0.5 size-5 shrink-0 text-lime-300" />
                  {REGISTERED_OFFICE.address[lang]}
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="phone" className="office-ring mt-0.5 size-5 shrink-0 text-lime-300" />
                  <span>{REGISTERED_OFFICE.phones.map((p) => p[lang]).join(' · ')}</span>
                </li>
                {REGISTERED_OFFICE.emails?.map((e) => (
                  <li key={e} className="flex items-start gap-3">
                    <Icon name="mail" className="mt-0.5 size-5 shrink-0 text-lime-300" />
                    <a href={`mailto:${e}`} className="font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-lime-300">
                      {e}
                    </a>
                  </li>
                ))}
                <li className="flex items-start gap-3">
                  <Icon name="globe2" className="mt-0.5 size-5 shrink-0 text-lime-300" />
                  <span dir="ltr">www.ecopack.com.pk</span>
                </li>
              </ul>
            </div>
            <MapEmbed lang={lang} className="reveal min-h-80" />
          </div>
        </div>

        {/* Offices band */}
        <div className="relative isolate mt-12 overflow-hidden bg-navy-900 py-14 text-white md:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="csr-blob absolute -start-24 -top-32 size-[26rem] rounded-full bg-brand-500/25 blur-3xl" />
            <div className="csr-blob csr-blob-2 absolute -bottom-32 -end-24 size-[24rem] rounded-full bg-lime-400/15 blur-3xl" />
            <div className="office-grid absolute inset-0" />
          </div>
          <InViewGroup className="offices container-page">
            <ul className="grid gap-6 md:grid-cols-3">
              {OFFICES.map((o, i) => (
                <li
                  key={o.key}
                  style={{ '--d': `${i * 0.18}s`, '--bd': `${i * -1.7}s` } as React.CSSProperties}
                  className="office-card beam group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-lime-400/50 hover:bg-white/[0.07] hover:shadow-[0_24px_50px_-24px_rgb(196_216_28/0.35)]"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-lime-400 transition duration-500 group-hover:scale-x-100 rtl:origin-right" />
                  <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                    <span className="office-icon relative grid size-10 shrink-0 place-items-center rounded-xl bg-lime-400/10 ring-1 ring-lime-400/30 transition duration-500 group-hover:bg-lime-400 group-hover:text-navy-900">
                      <span aria-hidden="true" className="office-ping absolute inset-0 rounded-xl ring-2 ring-lime-400/60" style={{ animationDelay: `${i * 0.9}s` }} />
                      <Icon name="building" className="size-5 text-lime-400 transition group-hover:text-navy-900" />
                    </span>
                    <span className="office-line" style={{ '--n': 0 } as React.CSSProperties}>{o.title[lang]}</span>
                  </h3>
                  <p className="office-line mt-4 flex items-start gap-2.5 text-sm text-white/75" style={{ '--n': 1 } as React.CSSProperties}>
                    <Icon name="pin" className="office-pin mt-0.5 size-4 shrink-0 text-lime-400" />
                    {o.address[lang]}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-white/75">
                    {o.phones.map((p, k) => (
                      <li key={p.en} className="office-line flex items-start gap-2.5" style={{ '--n': 2 + k } as React.CSSProperties}>
                        <Icon name="phone" className="office-ring mt-0.5 size-4 shrink-0 text-lime-400" />
                        {p[lang]}
                      </li>
                    ))}
                    {o.emails?.map((e) => (
                      <li key={e} className="office-line flex items-start gap-2.5" style={{ '--n': 4 } as React.CSSProperties}>
                        <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-lime-400" />
                        <a href={`mailto:${e}`} className="hover:text-lime-300">
                          {e}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </InViewGroup>
        </div>
      </section>

      {/* ---------- Careers ---------- */}
      <section id="careers" aria-labelledby="careers-title" className="py-16 md:py-24">
        <div className="container-page">
          <InViewGroup className="careers relative isolate overflow-hidden rounded-[2.5rem] bg-navy-900 text-white shadow-[0_40px_80px_-40px_rgb(10_28_20/0.6)]">
            {/* Background: the original photo, faint and slowly drifting, under a dark green wash. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <Image src={careersBg} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="careers-drift object-cover opacity-30 mix-blend-luminosity" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/85 to-brand-800/70 rtl:bg-gradient-to-l" />
              <div className="csr-blob absolute -end-24 -top-24 size-80 rounded-full bg-lime-400/20 blur-3xl" />
              <div className="csr-blob csr-blob-2 absolute -bottom-32 start-1/3 size-80 rounded-full bg-brand-500/30 blur-3xl" />
            </div>

            <div className="grid items-center gap-12 px-5 py-10 sm:p-12 lg:grid-cols-[1.25fr_1fr] lg:p-16">
              <div className="text-center lg:text-start">
                <span className="careers-rise relative inline-flex size-16 items-center justify-center rounded-2xl bg-lime-400 text-navy-900 shadow-[0_16px_34px_-14px_rgb(196_216_28/0.7)]" style={{ '--d': '0s' } as React.CSSProperties}>
                  <span aria-hidden="true" className="office-ping absolute inset-0 rounded-2xl ring-2 ring-lime-300" />
                  <Icon name="briefcase" className="office-float size-8" />
                </span>
                <h2 id="careers-title" className="careers-rise text-h2 mt-6 uppercase text-white" style={{ '--d': '.12s' } as React.CSSProperties}>
                  {CAREERS.title[lang]}
                </h2>
                <span aria-hidden="true" className="careers-rise csr-bar mx-auto mt-4 block h-1 w-20 rounded-full lg:mx-0" style={{ '--d': '.2s' } as React.CSSProperties} />
                <p className="careers-rise mt-5 text-lg text-white/80" style={{ '--d': '.28s' } as React.CSSProperties}>{CAREERS.text[lang]}</p>
                <a
                  href={`mailto:${CAREERS.email}`}
                  className="careers-rise group relative mt-6 inline-flex max-w-full items-center gap-2.5 overflow-hidden rounded-full bg-lime-400 py-2.5 pe-2.5 ps-4 font-display text-sm sm:gap-3 sm:py-3 sm:pe-3 sm:ps-5 font-semibold text-navy-900 shadow-[0_18px_40px_-16px_rgb(196_216_28/0.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-lime-300 sm:text-xl md:text-2xl"
                  style={{ '--d': '.4s' } as React.CSSProperties}
                >
                  <span aria-hidden="true" className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/3 w-1/4 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                  <Icon name="mail" className="size-5 shrink-0 sm:size-6" />
                  <span className="min-w-0 truncate" dir="ltr">{CAREERS.email}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy-900 sm:size-10 text-lime-400 transition duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    <Icon name="arrow-right" className="size-5 rtl:rotate-180" />
                  </span>
                </a>
              </div>

              {/* A pulsing envelope with dots orbiting it. */}
              <div aria-hidden="true" className="careers-rise relative mx-auto hidden size-72 sm:block" style={{ '--d': '.3s' } as React.CSSProperties}>
                <span className="careers-wave absolute inset-0 rounded-full border border-lime-300/40" />
                <span className="careers-wave absolute inset-0 rounded-full border border-lime-300/40" style={{ animationDelay: '1.2s' }} />
                <span className="careers-wave absolute inset-0 rounded-full border border-lime-300/40" style={{ animationDelay: '2.4s' }} />
                <span className="csr-spin absolute inset-4 rounded-full border-2 border-dashed border-white/15" />
                <span className="team-orbit absolute inset-10">
                  <span className="absolute start-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-400 shadow-[0_0_14px_rgb(196_216_28/0.9)]" />
                </span>
                <span className="team-orbit absolute inset-16 [animation-direction:reverse] [animation-duration:5s]">
                  <span className="absolute bottom-0 start-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/80" />
                </span>
                <span className="absolute inset-[5.5rem] grid place-items-center rounded-full bg-gradient-to-br from-lime-300 to-lime-500 text-navy-900 shadow-[0_20px_50px_-12px_rgb(196_216_28/0.7)]">
                  <Icon name="mail" className="office-float size-12" />
                </span>
              </div>
            </div>
          </InViewGroup>
        </div>
      </section>

      {/* ---------- Customer inquiries & investor grievance ---------- */}
      <section id="inquiries" aria-labelledby="inquiries-title" className="relative isolate overflow-hidden bg-brand-600 py-16 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="csr-blob absolute -start-32 -top-32 size-[28rem] rounded-full bg-lime-400/15 blur-3xl" />
          <div className="csr-blob csr-blob-2 absolute -bottom-40 -end-32 size-[30rem] rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="container-page">
          <div className="reveal mx-auto max-w-3xl text-center">
            <h2 id="inquiries-title" className="text-h2 uppercase text-white">
              {FORMS_COPY.inquiryTitle[lang]}
            </h2>
            <p className="mt-3 text-lg text-white/85">{FORMS_COPY.inquiryIntro[lang]}</p>
          </div>
          <div className="reveal mx-auto mt-10 max-w-3xl rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.5)] md:p-10">
            <InquiryForm lang={lang} />
          </div>
        </div>
      </section>

      {/* ---------- Contact person ---------- */}
      <section aria-labelledby="contact-person-title" className="bg-surface py-16 md:py-20">
        <div className="container-page">
          <div className="reveal mx-auto max-w-2xl rounded-[2rem] border border-line bg-white p-8 text-center shadow-[0_20px_40px_-30px_rgb(10_28_20/0.35)] md:p-10">
            <h2 id="contact-person-title" className="text-2xl font-bold uppercase md:text-3xl">
              {FORMS_COPY.contactPerson[lang]}
            </h2>
            <span className="mx-auto mt-6 grid size-16 place-items-center rounded-full bg-brand-50 text-brand-600">
              <Icon name="user" className="size-8" />
            </span>
            <p className="mt-4 text-xl font-semibold text-ink">{CONTACT_PERSON.name[lang]}</p>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{CONTACT_PERSON.role[lang]}</p>
            <ul className="mx-auto mt-6 max-w-lg space-y-2.5 text-start">
              <li className="flex items-center gap-3">
                <Icon name="mail" className="size-5 shrink-0 text-brand-600" />
                <a href={`mailto:${CONTACT_PERSON.email}`} className="font-semibold text-ink hover:text-brand-700">
                  {CONTACT_PERSON.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                {CONTACT_PERSON.address[lang]}
              </li>
              <li className="flex items-start gap-3">
                <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                {CONTACT_PERSON.phone[lang]}
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Whistle blowing ---------- */}
      <section id="whistle-blowing" aria-labelledby="whistle-title" className="relative isolate overflow-hidden bg-brand-700 py-16 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="csr-blob absolute -start-32 -top-32 size-[28rem] rounded-full bg-lime-400/15 blur-3xl" />
          <div className="csr-blob csr-blob-2 absolute -bottom-40 -end-32 size-[30rem] rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="container-page">
          <div className="reveal mx-auto max-w-3xl text-center">
            <span className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-white/10 text-lime-300 ring-1 ring-white/20">
              <Icon name="shield" className="size-7" />
            </span>
            <h2 id="whistle-title" className="text-h2 mt-4 uppercase text-white">
              {FORMS_COPY.whistleTitle[lang]}
            </h2>
            <p className="mt-3 text-lg text-white/85">{FORMS_COPY.whistleIntro[lang]}</p>
          </div>
          <div className="reveal mx-auto mt-10 max-w-3xl rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.5)] md:p-10">
            <WhistleForm lang={lang} />
          </div>
        </div>
      </section>
    </>
  );
}
