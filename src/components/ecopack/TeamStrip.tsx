'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/Icon';
import type { TeamMember } from '@/content/ecopack';
import { localize, UI, type Lang } from '@/content/i18n';
import { teamPath } from '@/content/routes';

/** Signed distance of item i from the active one, wrapped round the ring: -3…2 for six people. */
function offsetOf(i: number, active: number, n: number) {
  const half = Math.floor(n / 2);
  return ((i - active + n + half) % n) - half;
}

const PHOTO_SIZE: Record<number, string> = {
  0: 'size-36 sm:size-44',
  1: 'size-[4.5rem] sm:size-28',
  2: 'size-16 sm:size-24',
};

/**
 * The management team as a spotlight carousel: one person enlarged in the centre, the others on a thin
 * line either side. It advances every few seconds. The timer is the progress bar's CSS animation, so
 * hovering, keyboard focus or the pause button stop both together (WCAG 2.2.2). With reduced motion the
 * bar is not rendered, so nothing advances on its own; the arrows still work.
 */
export function TeamStrip({ team, lang }: { team: TeamMember[]; lang: Lang }) {
  const n = team.length;
  const [{ active, prev }, setState] = useState({ active: 0, prev: 0 });
  const [paused, setPaused] = useState(false);
  const go = (i: number) => setState((s) => ({ active: ((i % n) + n) % n, prev: s.active }));
  const current = team[active];
  if (!current) return null;

  return (
    <div className="team-carousel" data-paused={paused || undefined} role="group" aria-roledescription="carousel" aria-labelledby="team-title">
      <div className="team-stage relative mx-auto h-64 max-w-6xl sm:h-80">
        {/* The connecting line, with a soft light gliding along it. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px overflow-hidden bg-[linear-gradient(90deg,transparent,rgb(16_34_26/0.16)_12%,rgb(16_34_26/0.16)_88%,transparent)]">
          <span className="team-glide absolute inset-y-0 start-0 w-1/3 bg-[linear-gradient(90deg,transparent,rgb(16_34_26/0.5),transparent)]" />
        </div>

        {team.map((m, i) => {
          const off = offsetOf(i, active, n);
          const was = offsetOf(i, prev, n);
          const isActive = off === 0;
          const gone = Math.abs(off) > 2;
          const hidden = gone || Math.abs(off) === 2;
          const name = m.name[lang];
          const photo = (
            <span
              className={`team-photo relative block overflow-hidden rounded-full border-4 border-white ${PHOTO_SIZE[Math.min(Math.abs(off), 2)]} ${
                isActive
                  ? 'shadow-[0_0_0_3px_var(--color-ink),0_24px_44px_-18px_rgb(10_28_20/0.45)]'
                  : 'shadow-[0_10px_24px_-12px_rgb(10_28_20/0.35)] group-hover/item:-translate-y-1 group-hover/item:shadow-[0_0_0_2px_rgb(16_34_26/0.35),0_16px_28px_-14px_rgb(10_28_20/0.45)]'
              }`}
            >
              <span className="team-portrait-bg absolute inset-0" />
              <Image src={m.photo} alt="" fill sizes="(min-width: 640px) 176px, 144px" quality={85} className="object-cover object-top transition duration-500 group-hover/item:scale-105" />
            </span>
          );
          const pill = (
            <span
              className={`absolute start-1/2 top-full -mt-4 w-max max-w-[7.5rem] -translate-x-1/2 rounded-full px-3 py-1 text-center font-display font-semibold leading-tight transition-colors duration-500 sm:max-w-none rtl:translate-x-1/2 ${
                isActive ? 'bg-ink px-4 py-1.5 text-sm text-white shadow-[0_10px_20px_-10px_rgb(10_28_20/0.6)] sm:text-base' : 'bg-white text-[0.7rem] text-ink shadow-[0_6px_16px_-8px_rgb(10_28_20/0.3)] sm:text-sm'
              }`}
            >
              {name}
            </span>
          );
          return (
            <div
              key={m.slug}
              className={`team-item absolute start-1/2 top-1/2 ${isActive ? 'z-10' : ''} ${gone ? 'pointer-events-none opacity-0' : Math.abs(off) === 2 ? 'max-sm:pointer-events-none max-sm:opacity-0' : ''}`}
              data-jump={Math.abs(off - was) > 2 || undefined}
              data-gone={gone || undefined}
              style={{ transform: `translate(calc(-50% * var(--dir)), -50%) translateX(calc(var(--step) * ${off} * var(--dir)))` }}
              aria-hidden={gone || undefined}
            >
              {isActive ? (
                <Link href={localize(teamPath(m.slug), lang)} className="group/item relative block rounded-full">
                  <span aria-hidden="true" className="team-pulse absolute inset-0 rounded-full border-2 border-ink/30" />
                  {photo}
                  {pill}
                  <span className="sr-only">{UI.readMore[lang]}</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => go(i)}
                  tabIndex={hidden ? -1 : undefined}
                  className={`group/item relative block cursor-pointer rounded-full ${Math.abs(off) === 2 ? 'max-sm:invisible' : ''}`}
                >
                  {photo}
                  {pill}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Role and a short note about the person in the spotlight. */}
      <div key={current.slug} className="team-fade mx-auto mt-6 max-w-xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{current.role[lang]}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-body">{current.excerpt[lang]}</p>
        <Link
          href={localize(teamPath(current.slug), lang)}
          className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:underline"
        >
          {UI.readMore[lang]}
          <Icon name="arrow-right" className="size-4 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </Link>
      </div>

      {/* Controls: previous, the timer bar, pause, next. */}
      <div className="mx-auto mt-6 flex max-w-xs items-center justify-center gap-3 px-6">
        <button type="button" onClick={() => go(active - 1)} className="grid size-9 place-items-center rounded-full border border-line bg-white text-ink transition hover:border-ink/40">
          <Icon name="arrow-right" className="size-4 rotate-180 rtl:rotate-0" />
          <span className="sr-only">{UI.previous[lang]}</span>
        </button>
        <span aria-hidden="true" className="relative h-0.5 w-20 overflow-hidden rounded-full bg-ink/10 motion-reduce:hidden">
          <span key={active} className="team-progress absolute inset-0 rounded-full bg-ink" onAnimationEnd={() => go(active + 1)} />
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="grid size-9 place-items-center rounded-full border border-line bg-white text-ink transition hover:border-ink/40 motion-reduce:hidden"
        >
          <Icon name={paused ? 'play' : 'pause'} className="size-4" />
          <span className="sr-only">{paused ? UI.play[lang] : UI.pause[lang]}</span>
        </button>
        <button type="button" onClick={() => go(active + 1)} className="grid size-9 place-items-center rounded-full border border-line bg-white text-ink transition hover:border-ink/40">
          <Icon name="arrow-right" className="size-4 rtl:rotate-180" />
          <span className="sr-only">{UI.next[lang]}</span>
        </button>
      </div>
    </div>
  );
}
