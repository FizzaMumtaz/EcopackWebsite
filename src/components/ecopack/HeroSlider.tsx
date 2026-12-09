'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import type { Slide } from '@/content/ecopack';
import { localize, UI, type Lang } from '@/content/i18n';

const INTERVAL_MS = 7000;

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
 * Full-width hero carousel with the original homepage slides and captions.
 * Autoplay pauses on hover/focus, can be paused by the user (WCAG 2.2.2) and is off under reduced motion.
 */
export function HeroSlider({ slides, lang, title, primary, secondary }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, reducedMotionSnapshot, () => false);
  const playing = !paused && !hovering && !reducedMotion;
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(index + 1), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [playing, index, go]);

  const current = slides[index];
  if (!current) return null;

  return (
    <section
      aria-labelledby="page-title"
      aria-roledescription="carousel"
      className="relative isolate overflow-hidden bg-navy-900 text-white"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovering(false);
      }}
    >
      {/* Slides */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {slides.map((s, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === index ? 'opacity-100' : 'opacity-0'}`}>
            <Image
              src={s.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              quality={85}
              className={`object-cover ${i === index ? 'ken-burns' : ''}`}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/55 to-navy-900/5 rtl:bg-gradient-to-l" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-900/85 to-transparent" />
        {/* Rising bubbles */}
        {[12, 28, 46, 63, 81].map((left, i) => (
          <span
            key={left}
            className="bubble-rise absolute bottom-0 size-3 rounded-full border border-lime-300/60 bg-lime-300/10"
            style={{ insetInlineStart: `${left}%`, animationDelay: `${i * 1.7}s`, width: `${8 + (i % 3) * 6}px`, height: `${8 + (i % 3) * 6}px` }}
          />
        ))}
      </div>

      <div className="container-page relative flex min-h-[min(44rem,calc(100svh-7.75rem))] flex-col justify-end pb-10 pt-24 md:pb-14">
        <div className="max-w-3xl">
          <h1
            id="page-title"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur"
          >
            <span className="size-2 rounded-full bg-lime-400" aria-hidden="true" />
            {title}
          </h1>

          {/* Caption of the active slide — the original slider text */}
          <div className="mt-6 min-h-[12rem] sm:min-h-[10rem]" aria-live={playing ? 'off' : 'polite'}>
            <p
              key={index}
              className={`font-semibold text-white motion-safe:animate-[reveal-up_.8s_var(--ease-emphasized)_both] ${
                lang === 'ur' ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-2xl leading-snug sm:text-3xl lg:text-[2.6rem] lg:leading-[1.2]'
              }`}
              style={{ fontFamily: lang === 'ur' ? undefined : 'var(--font-display)' }}
            >
              {current.text[lang]}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={localize(primary.href, lang)} size="lg" variant="accent">
              {primary.label}
              <Icon name="arrow-right" className="size-5 rtl:rotate-180" />
            </ButtonLink>
            <ButtonLink href={localize(secondary.href, lang)} size="lg" variant="outline-light">
              {secondary.label}
            </ButtonLink>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/5 transition hover:border-lime-400 hover:bg-white/15"
            >
              <Icon name="arrow-right" className="size-5 rotate-180 rtl:rotate-0" />
              <span className="sr-only">{UI.previous[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/5 transition hover:border-lime-400 hover:bg-white/15"
            >
              <Icon name="arrow-right" className="size-5 rtl:rotate-180" />
              <span className="sr-only">{UI.next[lang]}</span>
            </button>
            {!reducedMotion ? (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/5 transition hover:border-lime-400 hover:bg-white/15"
              >
                <Icon name={paused ? 'play' : 'pause'} className="size-4" />
                <span className="sr-only">{paused ? UI.play[lang] : UI.pause[lang]}</span>
              </button>
            ) : null}
          </div>

          <ol className="flex flex-1 items-center gap-2" aria-label={lang === 'ur' ? 'سلائیڈ منتخب کریں' : 'Choose a slide'}>
            {slides.map((s, i) => (
              <li key={i} className="flex-1 sm:max-w-24">
                <button type="button" onClick={() => go(i)} aria-current={i === index ? 'true' : undefined} className="group block w-full py-3">
                  <span className="block h-1 overflow-hidden rounded-full bg-white/25 transition group-hover:bg-white/40">
                    <span
                      key={i === index ? `${index}-${playing}` : 'idle'}
                      className={`block h-full rounded-full bg-lime-400 ${
                        i === index ? (playing ? 'animate-[progress_7s_linear_both]' : 'w-full') : i < index ? 'w-full bg-white/60' : 'w-0'
                      }`}
                    />
                  </span>
                  <span className="sr-only">
                    {i + 1} / {count}: {s.alt[lang]}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p className="hidden font-display text-sm font-semibold tabular-nums text-white/70 sm:block" dir="ltr" aria-hidden="true">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </p>
        </div>
      </div>
    </section>
  );
}
