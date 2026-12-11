'use client';

import Image from 'next/image';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import type { Slide } from '@/content/ecopack';
import { localize, type Lang } from '@/content/i18n';

const INTERVAL_MS = 4500;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}
const reducedMotionSnapshot = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type HeroSliderProps = {
  slides: Slide[];
  lang: Lang;
  title: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

/**
 * Minimal light hero: the original slide captions on the left, the original slide photos in a framed
 * panel on the right (shown near their own size, so they stay sharp). The slides change on their own
 * every few seconds: the front photo slides away and the next one steps forward from the stack behind it.
 * They pause only while something inside has keyboard focus; with reduced motion they stay put.
 */
export function HeroSlider({ slides, lang, title, primary, secondary }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, reducedMotionSnapshot, () => false);
  const playing = !hovering && !reducedMotion;
  const count = slides.length;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [playing, index, count]);

  const current = slides[index];
  if (!current) return null;

  return (
    <section
      aria-labelledby="page-title"
      aria-roledescription="carousel"
      className="relative isolate overflow-hidden bg-white"
      onFocus={(e) => setHovering(e.target.matches(':focus-visible'))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovering(false);
      }}
    >
      {/* Soft decorative glow, no texture. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="csr-blob absolute -end-40 -top-40 size-[36rem] rounded-full bg-lime-300/25 blur-3xl" />
        <div className="csr-blob csr-blob-2 absolute -bottom-48 -start-40 size-[32rem] rounded-full bg-brand-100/60 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-14 lg:py-20">
        <div className="hero-in">
          <h1
            id="page-title"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-body shadow-[0_4px_14px_-8px_rgb(10_28_20/0.25)] sm:text-sm"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="pin-pulse absolute inset-0 rounded-full bg-brand-500" />
              <span className="relative size-2 rounded-full bg-brand-500" />
            </span>
            {title}
          </h1>

          {/* The active slide's original caption. */}
          <div className="mt-6 min-h-[8rem] sm:min-h-[7rem] lg:min-h-[9rem]" aria-live={playing ? 'off' : 'polite'}>
            <p
              key={index}
              className={`hero-caption font-semibold text-ink ${
                lang === 'ur' ? 'text-lg leading-loose sm:text-xl' : 'font-display text-lg leading-snug sm:text-xl lg:text-[1.4rem] lg:leading-[1.45]'
              }`}
            >
              {current.text[lang]}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={localize(primary.href, lang)} variant="primary">
              {primary.label}
              <Icon name="arrow-right" className="size-5 rtl:rotate-180" />
            </ButtonLink>
            <ButtonLink href={localize(secondary.href, lang)} variant="outline">
              {secondary.label}
            </ButtonLink>
          </div>

          <p className="mt-10 flex items-center gap-3 font-display text-sm font-semibold tabular-nums text-ink" dir="ltr" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
            <span className="relative h-px w-16 overflow-hidden bg-ink/15">
              <span key={`${index}-${playing}`} className={`absolute inset-0 origin-left bg-ink ${playing ? 'hero-timer' : ''}`} />
            </span>
            <span className="text-muted">{String(count).padStart(2, '0')}</span>
          </p>
        </div>

        {/* Framed photo panel: the slides cross-fade with a slow, gentle zoom. */}
        <div className="hero-in relative mt-10 me-6 [animation-delay:.15s] lg:me-12 lg:mt-8">
          <div className="relative aspect-[16/10]">
            {slides.map((s, i) => {
              const off = (i - index + count) % count;
              const pos = off === 0 ? 'front' : off === count - 1 ? 'out' : off === 1 ? 'next' : off === 2 ? 'later' : 'hidden';
              return (
                <div key={i} data-pos={pos} className="hero-card absolute inset-0 overflow-hidden rounded-[1.75rem] bg-surface shadow-[0_40px_70px_-40px_rgb(10_28_20/0.55)]">
                  <Image
                    src={s.image}
                    alt={off === 0 ? s.alt[lang] : ''}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, 100vw"
                    quality={85}
                    className={`object-cover ${off === 0 ? 'hero-zoom' : ''}`}
                  />
                  <span aria-hidden="true" className="hero-card-shade absolute inset-0 bg-white" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
