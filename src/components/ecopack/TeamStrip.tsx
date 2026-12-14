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
 * line either side. It advances on its own every few seconds (pausing only while a portrait has keyboard focus).
 * With reduced motion it stays still; any portrait can still be clicked to bring it to the centre.
 */
export function TeamStrip({ team, lang }: { team: TeamMember[]; lang: Lang }) {
  const n = team.length;
  const [{ active, prev }, setState] = useState({ active: 0, prev: 0 });
  const go = (i: number) => setState((s) => ({ active: ((i % n) + n) % n, prev: s.active }));
  const current = team[active];
  if (!current) return null;

  return (
    <div className="team-carousel relative" role="group" aria-roledescription="carousel" aria-labelledby="team-title">
      <div className="team-stage relative mx-auto h-64 max-w-6xl sm:h-80">
        {/* The spotlit person's first name, huge and faint behind the row; it sweeps in on each change. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[42%] -translate-y-1/2 select-none text-center">
          <span key={current.slug} className="team-word inline-block whitespace-nowrap font-display text-[26vw] font-bold uppercase leading-none rtl:leading-[1.5] sm:text-[11rem] lg:text-[14rem]">
            {current.name[lang].split(' ')[0]}
          </span>
        </div>

        {/* The connecting line: dashes flowing in from both sides towards the person in the centre. */}
        <div aria-hidden="true" className="team-flow absolute start-0 end-1/2 top-1/2 h-[2px] -translate-y-1/2" />
        <div aria-hidden="true" className="team-flow absolute start-1/2 end-0 top-1/2 h-[2px] -translate-y-1/2 -scale-x-100" />

        {team.map((m, i) => {
          const off = offsetOf(i, active, n);
          const was = offsetOf(i, prev, n);
          const isActive = off === 0;
          const gone = Math.abs(off) > 2;
          const hidden = gone || Math.abs(off) === 2;
          const name = m.name[lang];
          const photo = (
            <span
              data-active={isActive || undefined}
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
              className={`absolute start-1/2 top-full -mt-4 w-max max-w-[7.5rem] -translate-x-1/2 overflow-hidden rounded-full px-3 py-1 text-center font-display font-semibold leading-tight transition-colors duration-500 sm:max-w-none rtl:translate-x-1/2 ${
                isActive ? 'bg-ink px-4 py-1.5 text-sm text-white shadow-[0_10px_20px_-10px_rgb(10_28_20/0.6)] sm:text-base' : 'bg-white text-[0.7rem] text-ink ring-1 ring-line shadow-[0_6px_16px_-8px_rgb(10_28_20/0.3)] sm:text-sm'
              }`}
            >
              <span className={isActive ? 'team-rise block' : 'block'}>{name}</span>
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
                  {/* A dashed halo turning one way and a fine arc with a dot orbiting the other. */}
                  <span aria-hidden="true" className="team-appear absolute -inset-5 rounded-full max-sm:hidden">
                    <span className="team-orbit-rev absolute inset-0 rounded-full border border-dashed border-ink/20" />
                  </span>
                  <span aria-hidden="true" className="team-appear absolute -inset-2.5 rounded-full">
                    <span className="team-orbit absolute inset-0 rounded-full">
                      <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-ink" />
                      <span className="absolute left-[85.4%] top-[14.6%] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink shadow-[0_0_0_3px_white]" />
                    </span>
                  </span>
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
                  <span className="team-bob block" style={{ animationDelay: `${i * -0.8}s` }}>
                    {photo}
                    {pill}
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Role and a short note about the person in the spotlight. */}
      <div key={current.slug} className="mx-auto mt-2 max-w-xl px-6 text-center">
        <p className="team-fade font-display text-sm font-bold uppercase tracking-[0.14em] text-ink sm:text-base">
          {current.role[lang]}
        </p>
        <p className="team-fade mt-3 line-clamp-2 text-sm leading-relaxed text-body" style={{ animationDelay: '.16s' }}>
          {current.excerpt[lang]}
        </p>
        <Link
          style={{ animationDelay: '.24s' }}
          href={localize(teamPath(current.slug), lang)}
          className="team-fade group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:underline"
        >
          {UI.readMore[lang]}
          <Icon name="arrow-right" className="size-4 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </Link>
        <p className="team-fade mt-6 flex items-center justify-center gap-3 font-display text-sm font-semibold tabular-nums text-ink" dir="ltr" style={{ animationDelay: '.32s' }}>
          {String(active + 1).padStart(2, '0')}
          <span aria-hidden="true" className="h-px w-10 bg-ink/25" />
          <span className="text-muted">{String(n).padStart(2, '0')}</span>
        </p>
      </div>

      {/* Invisible timer: when its CSS animation ends the next person comes in. Keyboard focus pauses
          it; under reduced motion it is not rendered, so nothing advances on its own. */}
      <span key={active} aria-hidden="true" className="team-progress pointer-events-none absolute size-px opacity-0 motion-reduce:hidden" onAnimationEnd={() => go(active + 1)} />
    </div>
  );
}
