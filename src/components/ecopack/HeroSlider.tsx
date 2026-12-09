'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import type { Slide } from '@/content/ecopack';

const INTERVAL_MS = 7000;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}
const reducedMotionSnapshot = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type HeroSliderProps = {
  slides: Slide[];
  eyebrow: string;
  title: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

/**
 * Full-width hero carousel with the original homepage slides.
 * Autoplay pauses on hover/focus, can be paused by the user (WCAG 2.2.2) and is off under reduced motion.
 */
export function HeroSlider({ slides, eyebrow, title, primary, secondary }: HeroSliderProps) {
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
          <div
            key={s.label}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
          >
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
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/70 to-navy-900/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-900/80 to-transparent" />
      </div>

      <div className="container-page relative flex min-h-[min(46rem,calc(100svh-7.5rem))] flex-col justify-center py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur">
            <span className="size-2 rounded-full bg-lime-400" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 id="page-title" className="mt-6 text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          {/* Rotating caption from the active slide */}
          <div className="mt-6 min-h-[8.5rem] sm:min-h-[7rem]">
            <p className="text-sm font-semibold uppercase tracking-wider text-lime-400">{current.label}</p>
            <p key={index} className="mt-2 text-lg leading-relaxed text-white/85 motion-safe:animate-[reveal-up_.7s_var(--ease-emphasized)_both] md:text-xl">
              {current.text}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primary.href} size="lg" variant="accent">
              {primary.label}
              <Icon name="arrow-right" className="size-5" />
            </ButtonLink>
            <ButtonLink href={secondary.href} size="lg" variant="outline-light">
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
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/5 hover:bg-white/15"
            >
              <Icon name="arrow-right" className="size-5 rotate-180" />
              <span className="sr-only">Previous slide</span>
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/5 hover:bg-white/15"
            >
              <Icon name="arrow-right" className="size-5" />
              <span className="sr-only">Next slide</span>
            </button>
            {!reducedMotion ? (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 text-sm font-semibold hover:bg-white/15"
              >
                {paused ? 'Play' : 'Pause'}
                <span className="sr-only"> slideshow</span>
              </button>
            ) : null}
          </div>

          <ol className="flex flex-1 items-center gap-2" aria-label="Choose a slide">
            {slides.map((s, i) => (
              <li key={s.label} className="flex-1 sm:max-w-24">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === index ? 'true' : undefined}
                  className="group block w-full py-3"
                >
                  <span className="block h-1 overflow-hidden rounded-full bg-white/25">
                    <span
                      key={i === index ? `${index}-${playing}` : 'idle'}
                      className={`block h-full rounded-full bg-lime-400 ${
                        i === index ? (playing ? 'animate-[progress_7s_linear_both]' : 'w-full') : i < index ? 'w-full bg-white/60' : 'w-0'
                      }`}
                    />
                  </span>
                  <span className="sr-only">
                    Slide {i + 1} of {count}: {s.label}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
