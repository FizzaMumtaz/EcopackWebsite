'use client';

import Image from 'next/image';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import type { Slide } from '@/content/ecopack';
import { localize, type Lang } from '@/content/i18n';

const INTERVAL_MS = 6000;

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
 * every few seconds and pause while hovered or focused (WCAG 2.2.2); with reduced motion they stay put.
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
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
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
        <div className="hero-in relative [animation-delay:.15s]">
          <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[2.25rem] border border-dashed border-ink/10 sm:-inset-4" />
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-surface shadow-[0_40px_70px_-40px_rgb(10_28_20/0.55)]">
            {slides.map((s, i) => (
              <div key={i} className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === index ? 'opacity-100' : 'opacity-0'}`}>
                <Image
                  src={s.image}
                  alt={i === index ? s.alt[lang] : ''}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, 100vw"
                  quality={85}
                  className={`object-cover ${i === index ? 'hero-zoom' : ''}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
