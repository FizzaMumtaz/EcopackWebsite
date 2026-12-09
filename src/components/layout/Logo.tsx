import Link from 'next/link';
import { SITE } from '@/content/site';

/** Bottle outline shared by the stroke, the liquid clip and the shine clip. */
const BOTTLE =
  'M96 11.5h12a2.5 2.5 0 0 1 2.5 2.5v7.5a2.5 2.5 0 0 1-2 2.45V29c0 6.5 18 12 18 23.5V81a7 7 0 0 1-7 7H84.5a7 7 0 0 1-7-7V52.5C77.5 41 95.5 35.5 95.5 29v-5.05a2.5 2.5 0 0 1-2-2.45V14a2.5 2.5 0 0 1 2.5-2.5Z';

type LogoProps = {
  /** Light text for dark backgrounds (footer). */
  onDark?: boolean;
  /** Unique per instance: SVG clip-path ids must not repeat on a page. */
  id?: string;
  className?: string;
};

/**
 * EcoPack logo as a crisp vector, redrawn from the original artwork: tagline, rules, "Ec", the lime PET
 * bottle with the green "o", and "Pack Ltd". Animated with CSS only (see .logo-* in globals.css):
 * a one-off intro on load (≈2 s) and a hover effect. Reduced-motion users get the static logo.
 */
export function Logo({ onDark = false, id = 'logo', className = '' }: LogoProps) {
  const clip = `${id}-bottle`;
  const label = `${SITE.legalName} — ${SITE.tagline}`;

  return (
    <Link href="/" aria-label={`${label} — home`} className={`logo-root group inline-flex shrink-0 ${onDark ? 'text-white' : 'text-ink'} ${className}`}>
      <svg viewBox="0 -3 300 96" role="img" aria-hidden="true" focusable="false" className="h-13 w-auto overflow-visible md:h-14">
        <defs>
          <clipPath id={clip}>
            <path d={BOTTLE} />
          </clipPath>
        </defs>

        {/* Tagline */}
        <text
          className="logo-tag"
          x="0"
          y="8.5"
          textLength="300"
          lengthAdjust="spacingAndGlyphs"
          fill="currentColor"
          fillOpacity={onDark ? 0.75 : 0.7}
          style={{ font: '600 9px var(--font-sans), system-ui, sans-serif' }}
        >
          Manufacturers Of Quality PET Bottles and Preforms
        </text>

        {/* Rules, broken by the bottle like the original */}
        <g fill="currentColor">
          <rect className="logo-rule logo-rule-l" x="0" y="15" width="88" height="3.2" rx="1.6" />
          <rect className="logo-rule logo-rule-r" x="116" y="15" width="184" height="3.2" rx="1.6" />
          <rect className="logo-rule logo-rule-l" x="0" y="87.5" width="72" height="3.2" rx="1.6" />
          <rect className="logo-rule logo-rule-r" x="132" y="87.5" width="168" height="3.2" rx="1.6" />
        </g>

        {/* Wordmark */}
        <g fill="currentColor" style={{ font: '700 62px var(--font-display), system-ui, sans-serif' }}>
          <text className="logo-ec" x="0" y="80" textLength="71" lengthAdjust="spacingAndGlyphs">
            Ec
          </text>
          <text className="logo-pack" x="133" y="80" textLength="167" lengthAdjust="spacingAndGlyphs">
            Pack Ltd
          </text>
        </g>

        {/* Bottle: liquid fill, bubbles and shine are clipped to the outline */}
        <g clipPath={`url(#${clip})`}>
          <g className="logo-liquid">
            <path
              className="logo-wave"
              d="M60 50 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V100 H60 Z"
              fill="#c4d81c"
              fillOpacity="0.28"
            />
          </g>
          <g fill="none" stroke="#c4d81c" strokeWidth="1.6">
            <circle className="logo-bubble logo-bubble-1" cx="88" cy="80" r="2.2" />
            <circle className="logo-bubble logo-bubble-2" cx="114" cy="82" r="1.6" />
            <circle className="logo-bubble logo-bubble-3" cx="96" cy="84" r="1.3" />
          </g>
          <g transform="skewX(-20)">
            <rect className="logo-shine" x="60" y="0" width="14" height="100" fill="white" fillOpacity="0.55" />
          </g>
        </g>
        <path
          className="logo-bottle"
          d={BOTTLE}
          pathLength={1}
          fill="none"
          stroke="#c4d81c"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* The green "o" */}
        <circle
          className="logo-ring"
          cx="102"
          cy="62"
          r="13.5"
          pathLength={1}
          fill="none"
          stroke="#00883a"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </svg>
    </Link>
  );
}
