import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import customersVendors from '@/assets/ecopack/customers-vendors.png';
import donationIcon from '@/assets/ecopack/icons/donation.png';
import prizeIcon from '@/assets/ecopack/icons/prize.png';
import strategyIcon from '@/assets/ecopack/icons/strategy.png';
import factory from '@/assets/ecopack/slides/factory2.jpg';
import preforms from '@/assets/ecopack/slides/preforms_homepage.jpg';
import { InquiryForm, WhistleForm } from '@/components/ecopack/ContactForms';
import { HeroSlider } from '@/components/ecopack/HeroSlider';
import { OfficeTabs } from '@/components/ecopack/OfficeTabs';
import { TeamGrid } from '@/components/ecopack/TeamGrid';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/seo/JsonLd';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  CAREERS,
  COMPANY_PROFILE,
  CONTACT_PERSON,
  CONTENT_DATES,
  CSR,
  KEY_FACTS,
  OFFICES,
  OFFICES_UR,
  PRODUCTS,
  SLIDES,
  TEAM,
} from '@/content/ecopack';
import { ROUTES } from '@/content/routes';
import { SITE, isBuilt } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';
import { graph, organizationNode, webPageNode, websiteNode } from '@/lib/schema/shared';

const TITLE = 'EcoPack Limited — Manufacturers of Quality PET Bottles and Preforms';

export const metadata: Metadata = pageMetadata({ title: TITLE, absoluteTitle: true, description: SITE.description, path: '/' });

const CSR_ICONS = { prize: prizeIcon, donation: donationIcon, strategy: strategyIcon };

/** Customers named in the original Company Profile text. */
const NAMED_CUSTOMERS = ['Coca Cola', 'Pepsi Cola', 'Qarshi Industries', 'Murree Brewery', 'Gourmet Cola', 'Punjab Oil Mills'];

/** One-page homepage: the same sections, text and images as the original ecopack.com.pk homepage. */
export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationNode(),
          websiteNode(),
          webPageNode({ path: '/', title: TITLE, description: SITE.description, datePublished: CONTENT_DATES.published, dateModified: CONTENT_DATES.modified }),
        )}
      />

      <HeroSlider
        slides={SLIDES}
        eyebrow="EcoPack Limited · Since 1993"
        title={SITE.tagline}
        primary={{ label: 'Our Products', href: ROUTES.productsSection }}
        secondary={{ label: 'Contact Us', href: ROUTES.contactSection }}
      />

      {/* Key facts (from the original Company Profile) */}
      <section aria-label="EcoPack at a glance" className="relative z-10 -mt-10 md:-mt-14">
        <div className="container-page">
          <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-line lg:grid-cols-4">
            {KEY_FACTS.map((f, i) => (
              <div
                key={f.label}
                className={`flex flex-col gap-1 border-line p-6 md:p-8 ${i % 2 === 1 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''}`}
              >
                <dt className="order-2 text-sm text-muted">{f.label}</dt>
                <dd className="order-1 font-display text-3xl font-bold text-brand-600 md:text-4xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About us */}
      <section id="about-us" aria-labelledby="about-title" className="section-y">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <SectionHeading id="about-title" eyebrow="About us" title="Company Profile" />
            <p className="mt-6 text-lg leading-relaxed">{COMPANY_PROFILE.summary}</p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Some of our customers">
              {NAMED_CUSTOMERS.map((c) => (
                <li key={c} className="rounded-full border border-brand-100 bg-brand-50 px-3.5 py-1.5 text-sm font-medium text-brand-800">
                  {c}
                </li>
              ))}
            </ul>
            {isBuilt(ROUTES.companyProfile) ? (
              <ButtonLink href={ROUTES.companyProfile} variant="outline" className="mt-8">
                Read More
                <Icon name="arrow-right" className="size-5" />
              </ButtonLink>
            ) : null}
          </div>

          <div className="reveal relative pb-8 sm:pb-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-soft">
              <Image src={factory} alt="EcoPack plant at Hattar Industrial Estate" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-4 hidden w-1/2 overflow-hidden rounded-2xl border-4 border-white shadow-soft sm:block md:-left-8">
              <Image src={preforms} alt="PET preforms in many colours" sizes="25vw" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute -right-2 -top-5 rounded-2xl bg-lime-400 px-5 py-4 text-navy-900 shadow-soft md:-right-6">
              <p className="font-display text-3xl font-bold leading-none">1993</p>
              <p className="mt-1 text-sm font-semibold">serving customers since</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our products */}
      <section id="products" aria-labelledby="products-title" className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading id="products-title" eyebrow="What we make" title="Our Products" align="center" />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {PRODUCTS.map((p) => {
              const built = isBuilt(p.href);
              return (
                <li key={p.title} className="reveal">
                  <article className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl p-8 text-white md:p-10">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 768px) 45vw, 90vw"
                      className="-z-10 object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900 via-navy-900/70 to-navy-900/10" aria-hidden="true" />
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-lime-400 text-navy-900">
                      <Icon name={p.icon} className="size-7" />
                    </span>
                    <h3 className="mt-5 text-3xl font-bold text-white">
                      {built ? (
                        <Link href={p.href} className="after:absolute after:inset-0">
                          {p.title}
                        </Link>
                      ) : (
                        p.title
                      )}
                    </h3>
                    <p className="mt-3 max-w-md text-lg text-white/85">{p.body}</p>
                    {built ? (
                      <span className="mt-6 inline-flex items-center gap-2 font-semibold text-lime-300" aria-hidden="true">
                        Read More <Icon name="arrow-right" className="size-5 transition group-hover:translate-x-1" />
                      </span>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Our team */}
      <section id="team" aria-labelledby="team-title" className="section-y">
        <div className="container-page">
          <SectionHeading id="team-title" eyebrow="Management executives" title="Our Team" />
          <TeamGrid team={TEAM} />
        </div>
      </section>

      {/* Key customers and vendors */}
      <section id="clients" aria-labelledby="clients-title" className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading id="clients-title" eyebrow="Business partners" title="Key Customers and Vendors" align="center" />
          <div className="reveal mx-auto mt-12 max-w-5xl rounded-3xl bg-white p-6 shadow-soft ring-1 ring-line md:p-10">
            <Image
              src={customersVendors}
              alt="Logos of EcoPack’s key customers and vendors, including Pepsi, Coca-Cola, Murree Brewery, Unilever, Gourmet, Hamdard, Husky, Krones and Sidel"
              sizes="(min-width: 1024px) 64rem, 90vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* Corporate social responsibility */}
      <section id="csr" aria-labelledby="csr-title" className="section-y relative overflow-hidden bg-lime-400 text-navy-900">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-white/25" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-lime-300/60" />
        <div className="container-page relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-navy-900/70">Giving back</p>
            <h2 id="csr-title" className="mt-3 text-4xl font-bold uppercase leading-tight tracking-tight text-navy-900 md:text-5xl">
              Corporate Social Responsibility
            </h2>
          </div>
          <ul className="space-y-5">
            {CSR.map((c) => (
              <li key={c.icon} className="reveal flex gap-5 rounded-3xl bg-white/45 p-6 backdrop-blur-sm md:p-7">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white">
                  <Image src={CSR_ICONS[c.icon]} alt="" className="h-9 w-auto" />
                </span>
                <p className="leading-relaxed text-navy-900/90">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact us */}
      <section id="contact" aria-labelledby="contact-title" className="section-y bg-navy-900 text-white">
        <div className="container-page">
          <SectionHeading id="contact-title" tone="dark" eyebrow="Get in touch" title="Contact us" />
          <div className="mt-10">
            <OfficeTabs offices={OFFICES} officesUr={OFFICES_UR} />
          </div>
        </div>
      </section>

      {/* Careers + contact person */}
      <section aria-label="Careers and contact person" className="section-y">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div id="careers" className="relative overflow-hidden rounded-3xl bg-brand-600 p-8 text-white md:p-10">
            <div aria-hidden="true" className="absolute -right-10 -top-10 size-48 rounded-full bg-white/10" />
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white/15">
              <Icon name="people" className="size-7" />
            </span>
            <h2 className="mt-6 text-3xl font-bold text-white">Careers</h2>
            <p className="mt-3 text-lg text-white/85">{CAREERS.text}</p>
            <a
              href={`mailto:${CAREERS.email}`}
              className="mt-6 inline-flex max-w-full items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-brand-700 transition hover:bg-lime-300 hover:text-navy-900"
            >
              <Icon name="mail" className="size-5 shrink-0" />
              <span className="truncate">{CAREERS.email}</span>
            </a>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-8 md:p-10">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Icon name="document" className="size-7" />
            </span>
            <h2 className="mt-6 text-3xl font-bold">Contact Person</h2>
            <p className="mt-3 text-xl font-semibold text-ink">{CONTACT_PERSON.name}</p>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">{CONTACT_PERSON.role}</p>
            <ul className="mt-5 space-y-2">
              <li className="flex items-center gap-2.5">
                <Icon name="mail" className="size-5 shrink-0 text-brand-600" />
                <a href={`mailto:${CONTACT_PERSON.email}`} className="font-semibold text-ink hover:text-brand-700">
                  {CONTACT_PERSON.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                {CONTACT_PERSON.address}
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                {CONTACT_PERSON.phone}
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Forms */}
      <section aria-label="Inquiries and whistle blowing" className="pb-16 md:pb-24">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div id="inquiries" className="rounded-3xl bg-white p-7 shadow-soft ring-1 ring-line md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">Customer Inquiries &amp; Investor Grievance</h2>
            <p className="mt-2 text-muted">Send us your query or grievance and our team will respond.</p>
            <div className="mt-8">
              <InquiryForm />
            </div>
          </div>
          <div id="whistle-blowing" className="rounded-3xl bg-white p-7 shadow-soft ring-1 ring-line md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">Whistle Blowing</h2>
            <p className="mt-2 text-muted">You may give your name or report anonymously.</p>
            <div className="mt-8">
              <WhistleForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
