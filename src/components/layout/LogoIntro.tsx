'use client';

import { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo';

/** sessionStorage key: the intro plays once per visit (browser tab), not on every page. */
const SEEN_KEY = 'ecopack-intro-seen';

/**
 * Runs before first paint (inline in <body>): marks <html data-intro> when this visit should see the
 * intro, so the overlay is on screen from the very first frame and the page never flashes first.
 * Skipped for reduced-motion users and on repeat views in the same tab.
 */
export const INTRO_BOOT_SCRIPT = `try{if(!sessionStorage.getItem('${SEEN_KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.setAttribute('data-intro','')}}catch(e){}`;

/** Zoom toward the viewer (1.7 s) plus a pause at full size, before the logo flies to the header (ms). */
const HOLD_MS = 3100;
const FLY_MS = 950;

/**
 * Full-screen logo intro. The logo draws itself large in the middle of the screen, then shrinks and
 * flies into its place in the header while the backdrop fades away, revealing the page.
 * Click, tap or Escape skips it. CSS in globals.css (.logo-intro) hides the overlay unless
 * <html data-intro> is set and clears it on its own after a few seconds if scripts fail.
 */
export function LogoIntro() {
  const [done, setDone] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const flyer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    // Not playing this visit: the overlay stays hidden by CSS (it only shows under html[data-intro]).
    if (!root.hasAttribute('data-intro')) return;
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* storage blocked: the intro may simply play again next time */
    }

    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    let finished = false;
    let timer = 0;
    const running: Animation[] = [];
    const el = overlay.current;

    /** Undo everything this run set up (also used by React's dev-mode double effect). */
    const teardown = () => {
      clearTimeout(timer);
      running.forEach((a) => a.cancel());
      root.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      el?.removeEventListener('click', finish);
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      teardown();
      root.removeAttribute('data-intro');
      setDone(true);
    };

    const fly = () => {
      const from = flyer.current?.querySelector('svg')?.getBoundingClientRect();
      const to = document.querySelector('.logo-target svg')?.getBoundingClientRect();
      const fade = backdrop.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: FLY_MS * 0.8,
        delay: FLY_MS * 0.2,
        easing: 'ease-out',
        fill: 'forwards',
      });
      if (fade) running.push(fade);
      if (!from || !to || !from.width || !to.width || !flyer.current) {
        // Header logo not measurable (e.g. hidden): just fade the intro out.
        const out = overlay.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' });
        if (out) {
          running.push(out);
          out.onfinish = finish;
        } else finish();
        return;
      }
      // Scale about the drawing's own top-left corner so it lands exactly on the header logo.
      const box = flyer.current.getBoundingClientRect();
      flyer.current.style.transformOrigin = `${from.left - box.left}px ${from.top - box.top}px`;
      const dx = to.left - from.left;
      const dy = to.top - from.top;
      const scale = to.width / from.width;
      const move = flyer.current.animate(
        [
          { transform: 'translate(0, 0) scale(1)' },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        ],
        { duration: FLY_MS, easing: 'cubic-bezier(.7, 0, .2, 1)', fill: 'forwards' },
      );
      running.push(move);
      move.onfinish = finish;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKey);
    el?.addEventListener('click', finish);
    // The zoom started at first paint, before hydration: count the hold from the zoom itself, so a slow
    // load never cuts the zoom or the pause short.
    const zoom = flyer.current?.getAnimations().find((a) => (a as CSSAnimation).animationName === 'intro-zoom');
    const elapsed = typeof zoom?.currentTime === 'number' ? zoom.currentTime : 0;
    timer = window.setTimeout(fly, Math.max(0, HOLD_MS - elapsed));
    return teardown;
  }, []);

  if (done) return null;

  return (
    <div ref={overlay} className="logo-intro" aria-hidden="true">
      <div ref={backdrop} className="logo-intro-backdrop">
        <div className="logo-intro-bar" />
      </div>
      {/* The flyer is positioned by its top-left corner so the FLIP transform maps straight onto the header logo. */}
      <div className="logo-intro-stage">
        <div ref={flyer} className="logo-intro-flyer">
          <Logo decorative id="logo-intro" svgClassName="h-auto w-[min(82vw,44rem)]" />
        </div>
      </div>
    </div>
  );
}
