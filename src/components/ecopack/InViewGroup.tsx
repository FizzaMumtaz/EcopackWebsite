'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Wrapper that plays its children's entrance animations once it scrolls into view. On mount it sets
 * data-armed (CSS then holds the animations at their first frame); when a quarter of it is visible it
 * sets data-inview and they run. Without JavaScript, or with reduced motion, nothing is armed and the
 * content simply shows.
 */
export function InViewGroup({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.setAttribute('data-armed', '');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.setAttribute('data-inview', '');
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
