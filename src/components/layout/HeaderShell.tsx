'use client';

import { useEffect, useRef } from 'react';

/** Sticky header wrapper: marks itself data-scrolled once the page moves, for the compact, shadowed state. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => el.toggleAttribute('data-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header ref={ref} className="group/header sticky top-0 z-40">
      {children}
    </header>
  );
}
