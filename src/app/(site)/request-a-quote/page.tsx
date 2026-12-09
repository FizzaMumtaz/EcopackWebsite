import type { Metadata } from 'next';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { Icon } from '@/components/Icon';
import { PageHero } from '@/components/sections/PageHero';
import { JsonLd } from '@/components/seo/JsonLd';
import { NavLink } from '@/components/ui/NavLink';
import { QUOTE_DATES, QUOTE_PAGE } from '@/content/quote';
import { ROUTES } from '@/content/routes';
import { SITE } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';
import { pageJsonLd } from '@/lib/schema/pages';

const PATH = ROUTES.quote;
const TRAIL = [
  { name: 'Home', path: '/' },
  { name: 'Request a Quote', path: PATH },
];

export const metadata: Metadata = pageMetadata({ ...QUOTE_PAGE.meta, path: PATH });

export default function RequestQuotePage() {
  const { phone, whatsapp, email } = SITE.contact;
  const alternatives = [
    whatsapp ? { icon: 'phone' as const, label: 'WhatsApp', value: 'Chat with sales', href: `https://wa.me/${whatsapp}` } : null,
    phone ? { icon: 'phone' as const, label: 'Call', value: phone, href: `tel:${phone.replace(/\s+/g, '')}` } : null,
    email ? { icon: 'mail' as const, label: 'Email', value: email, href: `mailto:${email}` } : null,
  ].filter((a) => a !== null);

  return (
    <>
      <JsonLd data={pageJsonLd({ path: PATH, ...QUOTE_PAGE.meta, dates: QUOTE_DATES, trail: TRAIL, type: 'ContactPage' })} />
      <PageHero trail={TRAIL} eyebrow={QUOTE_PAGE.eyebrow} title={QUOTE_PAGE.title} intro={QUOTE_PAGE.intro}>
        {QUOTE_PAGE.responsePromise ? <p className="mt-4 font-semibold text-brand-700">{QUOTE_PAGE.responsePromise}</p> : null}
      </PageHero>

      {/* How it works */}
      <section aria-labelledby="how-title" className="border-b border-line bg-white">
        <div className="container-page py-10">
          <h2 id="how-title" className="eyebrow">How it works</h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {QUOTE_PAGE.steps.map((s, i) => (
              <li key={s.title} className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display font-bold text-white">{i + 1}</span>
                <span>
                  <span className="block font-semibold text-ink">{s.title}</span>
                  <span className="mt-0.5 block text-sm">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="form-title" className="section-y bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-start">
          <div className="rounded-3xl bg-white p-6 shadow-soft sm:p-10">
            <h2 id="form-title" className="text-2xl font-semibold">Your requirements</h2>
            <p className="mt-2 text-sm text-muted">
              Fields marked <span className="text-red-700">*</span> are required. Not sure of a specification? Leave it blank — we will help.
            </p>
            <div className="mt-8">
              <QuoteForm />
            </div>
          </div>

          <aside aria-labelledby="aside-title" className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-navy-900 p-7 text-white">
              <h2 id="aside-title" className="text-xl font-semibold text-white">What helps us quote faster</h2>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                {['Bottle capacity or preform weight', 'Neck finish (e.g. PCO 1881)', 'Monthly or annual volume', 'Delivery city or export port', 'A drawing or sample photo, if you have one'].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-300" strokeWidth={2.5} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-white p-7">
              <h2 className="text-xl font-semibold">Prefer to talk?</h2>
              {alternatives.length ? (
                <ul className="mt-4 space-y-3">
                  {alternatives.map((a) => (
                    <li key={a.label}>
                      <a href={a.href} className="flex items-center gap-3 font-medium text-ink hover:text-brand-700">
                        <Icon name={a.icon} className="size-5 text-brand-600" />
                        <span>
                          <span className="block text-sm text-muted">{a.label}</span>
                          {a.value}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm">
                  For general questions, visit our <NavLink href={ROUTES.contact} className="font-semibold text-brand-700">contact page</NavLink>.
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
