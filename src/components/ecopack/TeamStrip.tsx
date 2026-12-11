'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/Icon';
import type { TeamMember } from '@/content/ecopack';
import { localize, UI, type Lang } from '@/content/i18n';
import { teamPath } from '@/content/routes';

function Card({ m, lang, hidden }: { m: TeamMember; lang: Lang; hidden?: boolean }) {
  return (
    <li className={`w-64 shrink-0 sm:w-72 ${hidden ? "motion-reduce:hidden" : ""}`} aria-hidden={hidden || undefined}>
      <Link
        href={localize(teamPath(m.slug), lang)}
        tabIndex={hidden ? -1 : undefined}
        className="group/card relative isolate flex h-full flex-col items-center overflow-hidden rounded-3xl border border-line bg-white px-6 pb-6 pt-9 text-center shadow-[0_1px_2px_rgb(10_28_20/0.04)] transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-[0_24px_40px_-20px_rgb(0_136_58/0.35)]"
      >
        {/* Tinted top band with a fine dot pattern. */}
        <span aria-hidden="true" className="team-card-band absolute inset-x-0 top-0 -z-10 h-32" />

        {/* Portrait: a turning brand ring, a deep green backdrop, and the cut-out person rising out of it. */}
        <span className="relative block size-40">
          <span aria-hidden="true" className="team-ring absolute -inset-[5px] rounded-full" />
          <span aria-hidden="true" className="absolute -inset-[2px] rounded-full bg-white" />
          <span aria-hidden="true" className="team-portrait-bg absolute inset-0 rounded-full shadow-[0_18px_30px_-16px_rgb(0_80_35/0.6)]" />
          <span className="team-portrait-clip absolute inset-0">
            <Image
              src={m.photo}
              alt=""
              sizes="180px"
              quality={85}
              className="absolute bottom-0 start-1/2 w-[118%] max-w-none origin-bottom -translate-x-1/2 transition duration-500 ease-out group-hover/card:-translate-y-2 group-hover/card:scale-[1.07] rtl:translate-x-1/2"
            />
          </span>
        </span>
        <span className="mt-5 text-lg font-bold text-ink">{m.name[lang]}</span>
        <span aria-hidden="true" className="mt-1.5 h-0.5 w-8 rounded-full bg-gradient-to-r from-brand-500 to-lime-400 transition-all duration-500 group-hover/card:w-16" />
        <span className="mt-2 min-h-10 text-sm font-semibold leading-snug text-brand-600">{m.role[lang]}</span>
        <span className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{m.excerpt[lang]}</span>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          {UI.readMore[lang]}
          <Icon name="arrow-right" className="size-4 transition group-hover/card:translate-x-1 rtl:rotate-180 rtl:group-hover/card:-translate-x-1" />
        </span>
      </Link>
    </li>
  );
}

/**
 * The six management executives as a slowly moving strip of compact cards (small round photos).
 * Hover or keyboard focus pauses it; the button pauses it for good (WCAG 2.2.2). The second copy that
 * makes the loop seamless is hidden from assistive technology. Reduced motion: a static scrollable row.
 */
export function TeamStrip({ team, lang }: { team: TeamMember[]; lang: Lang }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative">
      <div className="marquee marquee-mask overflow-hidden py-4 motion-reduce:overflow-x-auto" data-paused={paused || undefined}>
        <ul className="marquee-track flex w-max gap-6 px-3">
          {team.map((m) => (
            <Card key={m.slug} m={m} lang={lang} />
          ))}
          {team.map((m) => (
            <Card key={`${m.slug}-copy`} m={m} lang={lang} hidden />
          ))}
        </ul>
      </div>
      <div className="mt-4 flex justify-center motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-body transition hover:border-brand-300 hover:text-brand-700"
        >
          <Icon name={paused ? 'play' : 'pause'} className="size-4" />
          {paused ? UI.play[lang] : UI.pause[lang]}
        </button>
      </div>
    </div>
  );
}
