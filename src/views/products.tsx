import Image from 'next/image';
import b1 from '@/assets/ecopack/products/bottles-banner-1.jpg';
import b2 from '@/assets/ecopack/products/bottles-banner-2.jpg';
import b3 from '@/assets/ecopack/products/bottles-banner-3.jpg';
import b4 from '@/assets/ecopack/products/bottles-banner-4.jpg';
import p1 from '@/assets/ecopack/products/preforms-banner-1.jpg';
import p2 from '@/assets/ecopack/products/preforms-banner-2.jpg';
import p3 from '@/assets/ecopack/products/preforms-banner-3.jpg';
import p4 from '@/assets/ecopack/products/preforms-banner-4.jpg';
import { Icon } from '@/components/Icon';
import { InnerPage } from '@/components/inner/InnerPage';
import { PreformTable } from '@/components/inner/PreformTable';
import { ButtonLink } from '@/components/ui/Button';
import { localize, type Lang } from '@/content/i18n';
import { BOTTLE_SECTIONS, BOTTLES_INTRO, META, PREFORMS_COPY } from '@/content/pages';
import { ROUTES } from '@/content/routes';
import { NAV_LABELS as N } from '@/content/site';

const trail = (label: { en: string; ur: string }, path: string) => [
  { name: N.products, path: ROUTES.productsSection },
  { name: label, path },
];

const SIZES = ['240 ml', '250 ml', '500 ml', '1000 ml', '1.5 L', '2.25 L', '6 L', '12 L'];

function InquiryCta({ lang }: { lang: Lang }) {
  return (
    <aside className="reveal relative mt-14 overflow-hidden rounded-3xl bg-navy-900 p-8 text-white md:p-10">
      <div aria-hidden="true" className="absolute -end-16 -top-16 size-56 rounded-full bg-brand-500/30 blur-2xl" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {lang === 'ur' ? 'قیمت یا تفصیلات درکار ہیں؟' : 'Need PET bottle prices or specifications?'}
          </h2>
          <p className="mt-2 max-w-xl text-white/80">
            {lang === 'ur'
              ? 'اپنی مطلوبہ بوتل یا پریفارم، سائز اور مقدار بتائیں — ہماری سیلز ٹیم آپ سے رابطہ کرے گی۔'
              : 'Tell us the bottle or preform, size and volume you need — our sales team will get back to you.'}
          </p>
        </div>
        <ButtonLink href={localize(ROUTES.inquirySection, lang)} variant="accent" size="lg" className="shrink-0">
          {lang === 'ur' ? 'استفسار بھیجیں' : 'Send an inquiry'}
          <Icon name="arrow-right" className="size-5 rtl:rotate-180" />
        </ButtonLink>
      </div>
    </aside>
  );
}

/* ---------- PET bottles ---------- */

export function PetBottlesView({ lang }: { lang: Lang }) {
  const path = ROUTES.petBottles;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.bottles.title}
      description={META.bottles.description}
      banner={[b1, b2, b3, b4]}
      trail={trail(N.bottles, path)}
      sidebar="products"
      schemaType="CollectionPage"
    >
      <p className="reveal text-xl leading-relaxed text-ink">{BOTTLES_INTRO[lang]}</p>
      <ul className="reveal-stagger mt-6 flex flex-wrap gap-2" aria-label={lang === 'ur' ? 'بوتلوں کے سائز' : 'PET bottle sizes'}>
        {SIZES.map((s, i) => (
          <li key={s} style={{ '--i': i } as React.CSSProperties} className="rounded-full bg-lime-300/50 px-3.5 py-1.5 text-sm font-bold text-navy-900" dir="ltr">
            {s}
          </li>
        ))}
      </ul>

      <div className="mt-12 space-y-14">
        {BOTTLE_SECTIONS.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="grid scroll-mt-36 items-center gap-8 md:grid-cols-2">
            <div className={`reveal-zoom group relative overflow-hidden rounded-3xl bg-surface ${i % 2 ? 'md:order-2' : ''}`}>
              <Image src={s.image} alt={s.alt[lang]} sizes="(min-width: 1024px) 26rem, (min-width: 768px) 45vw, 90vw" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" style={s.focus ? { objectPosition: s.focus } : undefined} />
              {s.sizes ? (
                <span className="absolute bottom-4 start-4 rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-bold text-brand-700 shadow backdrop-blur" dir="ltr">
                  {s.sizes}
                </span>
              ) : null}
            </div>
            <div className="reveal">
              <span className="font-display text-sm font-bold text-lime-500" dir="ltr">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h2 id={`${s.id}-title`} className="mt-1 text-2xl font-bold uppercase md:text-3xl">
                {s.title[lang]}
              </h2>
              <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-gradient-to-r from-brand-500 to-lime-400" />
              {s.body.map((b, k) => (
                <p key={k} className="mt-4 text-[1.05rem] leading-relaxed">
                  {b[lang]}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <InquiryCta lang={lang} />
    </InnerPage>
  );
}

/* ---------- PET preforms ---------- */

export function PetPreformsView({ lang }: { lang: Lang }) {
  const path = ROUTES.petPreforms;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.preforms.title}
      description={META.preforms.description}
      banner={[p1, p2, p3, p4]}
      trail={trail(N.preforms, path)}
      sidebar="products"
      schemaType="CollectionPage"
    >
      <h2 className="reveal text-2xl font-bold uppercase md:text-3xl">{PREFORMS_COPY.title[lang]}</h2>
      <p className="reveal mt-4 text-xl leading-relaxed text-ink">{PREFORMS_COPY.intro[lang]}</p>
      <p className="reveal mt-4 text-[1.05rem] leading-relaxed">{PREFORMS_COPY.lead[lang]}</p>
      <div className="reveal mt-8">
        <PreformTable lang={lang} />
      </div>
      <InquiryCta lang={lang} />
    </InnerPage>
  );
}
