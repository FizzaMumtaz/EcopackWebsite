/**
 * Vector illustrations of a PET bottle and preform. Used until real product/factory photography is supplied.
 * Purely decorative: always aria-hidden.
 */

import { useId } from 'react';

type ArtProps = { className?: string };

export function BottleArt({ className }: ArtProps) {
  const uid = useId().replace(/:/g, '');
  const body = `bottle-body-${uid}`;
  const cap = `bottle-cap-${uid}`;
  return (
    <svg viewBox="0 0 200 480" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={body} x1="0" x2="1">
          <stop offset="0" stopColor="#cfeee0" />
          <stop offset="0.45" stopColor="#f4fbf8" />
          <stop offset="1" stopColor="#a9dcc5" />
        </linearGradient>
        <linearGradient id={cap} x1="0" x2="1">
          <stop offset="0" stopColor="#168553" />
          <stop offset="1" stopColor="#23a566" />
        </linearGradient>
      </defs>
      <rect x="76" y="10" width="48" height="30" rx="6" fill={`url(#${cap})`} />
      <rect x="70" y="40" width="60" height="8" rx="3" fill="#136a45" />
      <path
        d="M84 48V72C84 100 40 112 40 160V300C40 315 50 322 50 330C50 338 40 345 40 360V430C40 448 52 460 70 460H130C148 460 160 448 160 430V360C160 345 150 338 150 330C150 322 160 315 160 300V160C160 112 116 100 116 72V48Z"
        fill={`url(#${body})`}
        stroke="#7cc8a5"
        strokeWidth="2"
      />
      <rect x="40" y="200" width="120" height="74" fill="#23a566" opacity="0.9" />
      <rect x="40" y="200" width="120" height="6" fill="#136a45" opacity="0.5" />
      <path d="M58 170V420" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
      <path d="M140 380V430" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function PreformArt({ className }: ArtProps) {
  const body = `preform-body-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 120 300" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={body} x1="0" x2="1">
          <stop offset="0" stopColor="#7cc8a5" />
          <stop offset="0.5" stopColor="#d6f5e1" />
          <stop offset="1" stopColor="#47c183" />
        </linearGradient>
      </defs>
      <rect x="32" y="8" width="56" height="42" rx="4" fill="#d6f5e1" stroke="#47c183" strokeWidth="2" />
      <path d="M32 20h56M32 31h56M32 42h56" stroke="#47c183" strokeWidth="2" />
      <rect x="20" y="50" width="80" height="10" rx="4" fill="#23a566" />
      <path d="M36 60V245C36 278 84 278 84 245V60Z" fill={`url(#${body})`} stroke="#23a566" strokeWidth="2" opacity="0.95" />
      <path d="M46 72V240" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
