'use client';

import Image, { type StaticImageData } from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { UI, type Lang } from '@/content/i18n';

export type GalleryItem = { image: StaticImageData; title: string };

/**
 * Certificate wall: thumbnails that open a full-size viewer (native <dialog>, so focus is trapped and
 * Escape closes it). Arrow keys move between certificates.
 */
export function Gallery({ items, lang, columns = 3 }: { items: GalleryItem[]; lang: Lang; columns?: 2 | 3 }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null ? items[index] : undefined;

  const show = (i: number) => {
    setIndex(i);
    ref.current?.showModal();
  };
  const move = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      const rtl = document.dir === 'rtl' || dlg.closest('[dir=rtl]') !== null;
      if (e.key === 'ArrowRight') move(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') move(rtl ? 1 : -1);
    };
    dlg.addEventListener('keydown', onKey);
    return () => dlg.removeEventListener('keydown', onKey);
  }, [move]);

  return (
    <>
      <ul className={`reveal-stagger grid gap-6 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''}`}>
        {items.map((item, i) => (
          <li key={item.title} style={{ '--i': i } as React.CSSProperties}>
            <figure className="group h-full overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgb(10_28_20/0.4)]">
              <button type="button" onClick={() => show(i)} className="relative block w-full overflow-hidden bg-surface p-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw"
                  className="mx-auto aspect-[3/4] w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-navy-900/0 opacity-0 transition group-hover:bg-navy-900/35 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow">
                    <Icon name="zoom" className="size-4" /> {UI.enlarge[lang]}
                  </span>
                </span>
              </button>
              <figcaption className="border-t border-line px-5 py-4 font-semibold text-ink">{item.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
        aria-label={open?.title}
        className="m-auto max-h-[94vh] w-[min(56rem,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-navy-900/85 backdrop:backdrop-blur-sm"
      >
        {open ? (
          <div className="relative rounded-3xl bg-white p-3 shadow-2xl motion-safe:animate-[reveal-zoom_.3s_var(--ease-emphasized)_both] sm:p-5">
            <div className="flex items-center justify-between gap-4 px-1 pb-3">
              <p className="font-semibold text-ink">{open.title}</p>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-surface transition hover:bg-brand-50"
              >
                <Icon name="close" className="size-5" />
                <span className="sr-only">{UI.close[lang]}</span>
              </button>
            </div>
            <Image src={open.image} alt={open.title} sizes="94vw" className="mx-auto max-h-[78vh] w-auto rounded-xl object-contain" />
            {items.length > 1 ? (
              <div className="mt-3 flex items-center justify-between">
                <button type="button" onClick={() => move(-1)} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold hover:bg-surface">
                  <Icon name="arrow-right" className="size-4 rotate-180 rtl:rotate-0" /> {UI.previous[lang]}
                </button>
                <span className="text-sm text-muted" dir="ltr">
                  {(index ?? 0) + 1} / {items.length}
                </span>
                <button type="button" onClick={() => move(1)} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold hover:bg-surface">
                  {UI.next[lang]} <Icon name="arrow-right" className="size-4 rtl:rotate-180" />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
