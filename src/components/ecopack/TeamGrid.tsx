'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import type { TeamMember } from '@/content/ecopack';

/** Management cards; "Read full profile" opens the complete biography in a native <dialog>. */
export function TeamGrid({ team }: { team: TeamMember[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<TeamMember | null>(null);

  const open = (m: TeamMember) => {
    setActive(m);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((m) => (
          <li key={m.slug}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft">
              <div className="relative aspect-[289/250] overflow-hidden bg-surface">
                <Image
                  src={m.photo}
                  alt={`${m.name}, ${m.role}`}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-900/60 to-transparent" aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold">{m.name}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-brand-600">{m.role}</p>
                <p className="mt-3 line-clamp-3 flex-1 text-[0.95rem]">{m.bio}</p>
                <button
                  type="button"
                  onClick={() => open(m)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start font-semibold text-brand-700 hover:text-brand-500"
                >
                  Read full profile
                  <span className="sr-only">: {m.name}</span>
                  <Icon name="arrow-right" className="size-4 transition group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="team-dialog-title"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close(); // click on backdrop
        }}
        className="m-auto w-[min(48rem,calc(100%-2rem))] overflow-hidden rounded-3xl p-0 shadow-2xl backdrop:bg-navy-900/70 backdrop:backdrop-blur-sm"
      >
        {active ? (
          <div className="grid max-h-[85vh] overflow-y-auto md:grid-cols-[16rem_1fr]">
            <div className="relative aspect-square bg-surface md:aspect-auto">
              <Image src={active.photo} alt="" fill sizes="16rem" className="object-cover object-top" />
            </div>
            <div className="p-7 md:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id="team-dialog-title" className="text-2xl font-bold">
                    {active.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-brand-600">{active.role}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-ink hover:bg-brand-50"
                >
                  <Icon name="close" className="size-5" />
                  <span className="sr-only">Close</span>
                </button>
              </div>
              <p className="mt-5 leading-relaxed">{active.bio}</p>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
