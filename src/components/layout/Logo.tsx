import Link from "next/link";
import { SITE } from "@/content/site";

/** PET bottle body (neck to base), shared by the outline, the liquid clip and the light-sweep mask. */
const BOTTLE =
  "M96.5 21V26.5C96.5 32 82 34.5 82 45V83.5Q82 90 88.5 90H115.5Q122 90 122 83.5V45C122 34.5 107.5 32 107.5 26.5V21Z";

const WORD_FONT = {
  font: "700 62px var(--font-display), system-ui, sans-serif",
} as const;
const TAG_FONT = {
  font: "600 9.5px var(--font-sans), system-ui, sans-serif",
} as const;

function Ec() {
  return (
    <text
      x="0"
      y="81"
      textLength="71"
      lengthAdjust="spacingAndGlyphs"
      style={WORD_FONT}
    >
      Ec
    </text>
  );
}
function Pack() {
  return (
    <text
      x="133"
      y="81"
      textLength="167"
      lengthAdjust="spacingAndGlyphs"
      style={WORD_FONT}
    >
      Pack Ltd
    </text>
  );
}

type LogoProps = {
  /** Light text for dark backgrounds (footer). */
  onDark?: boolean;
  /** Unique per instance: SVG clip, mask and gradient ids must not repeat on a page. */
  id?: string;
  className?: string;
  /** Home link target ("/" or "/ur"). */
  homeHref?: string;
  /** Accessible name; defaults to the English one. */
  label?: string;
  /** A picture only (no link, hidden from assistive tech), e.g. the full-screen intro copy. */
  decorative?: boolean;
  /** Size of the drawing. */
  svgClassName?: string;
};

/**
 * EcoPack logo as a crisp vector, redrawn from the original artwork: tagline, broken rules, "Ec",
 * the lime PET bottle with the green "o", and "Pack Ltd".
 *
 * Motion (CSS only, see .logo-* in globals.css):
 *  intro  — rules extend from the bottle, the outline draws, the cap drops on, the wordmark slides out
 *           from behind the bottle, the bottle fills, the "o" draws itself, then the tagline settles;
 *  idle   — a soft lime light passes over the logo every few seconds and bubbles rise in the bottle;
 *  hover  — the bottle tilts as if pouring, the "o" spins and the light sweeps again.
 * Every element rests on the finished logo, so reduced-motion users simply see it static.
 */
export function Logo({
  onDark = false,
  id = "logo",
  className = "",
  homeHref = "/",
  label,
  decorative = false,
  svgClassName = "h-14 w-auto md:h-16",
}: LogoProps) {
  const ids = {
    bottle: `${id}-bottle`,
    ec: `${id}-ec`,
    pack: `${id}-pack`,
    mask: `${id}-shine-mask`,
    grad: `${id}-shine-grad`,
  };
  const name = label ?? `${SITE.legalName} — ${SITE.tagline} — home`;

  const rootClass = `logo-root group inline-flex shrink-0 ${onDark ? "text-white" : "text-ink"} ${className}`;
  const drawing = (
    <svg
      viewBox="0 -1 300 96"
      role="img"
      aria-hidden="true"
      focusable="false"
      className={`overflow-visible ${svgClassName}`}
    >
      <defs>
        <clipPath id={ids.bottle}>
          <path d={BOTTLE} />
        </clipPath>
        {/* The wordmark emerges from behind the bottle: each half is clipped at the bottle's edge. */}
        <clipPath id={ids.ec}>
          <rect x="-20" y="20" width="102" height="80" />
        </clipPath>
        <clipPath id={ids.pack}>
          <rect x="122" y="20" width="200" height="80" />
        </clipPath>
        <linearGradient id={ids.grad} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#e2ee86" stopOpacity="0" />
          <stop offset="0.5" stopColor="#e2ee86" stopOpacity="0.95" />
          <stop offset="1" stopColor="#e2ee86" stopOpacity="0" />
        </linearGradient>
        <mask
          id={ids.mask}
          maskUnits="userSpaceOnUse"
          x="-10"
          y="-10"
          width="330"
          height="120"
        >
          <g fill="white">
            <Ec />
            <Pack />
          </g>
          <path d={BOTTLE} fill="white" fillOpacity="0.55" />
        </mask>
      </defs>

      {/* Tagline */}
      <text
        className="logo-tag"
        x="0"
        y="9"
        textLength="300"
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
        fillOpacity={onDark ? 0.78 : 0.72}
        style={TAG_FONT}
      >
        Manufacturers Of Quality PET Bottles and Preforms
      </text>

      {/* Rules, broken by the bottle like the original */}
      <g fill="currentColor">
        <rect
          className="logo-rule-l"
          x="0"
          y="15.5"
          width="86"
          height="3.2"
          rx="1.6"
        />
        <rect
          className="logo-rule-r"
          x="118"
          y="15.5"
          width="182"
          height="3.2"
          rx="1.6"
        />
        <rect
          className="logo-rule-l"
          x="0"
          y="91"
          width="78"
          height="3.2"
          rx="1.6"
        />
        <rect
          className="logo-rule-r"
          x="126"
          y="91"
          width="174"
          height="3.2"
          rx="1.6"
        />
      </g>

      {/* Wordmark */}
      <g fill="currentColor">
        <g clipPath={`url(#${ids.ec})`}>
          <g className="logo-ec">
            <Ec />
          </g>
        </g>
        <g clipPath={`url(#${ids.pack})`}>
          <g className="logo-pack">
            <Pack />
          </g>
        </g>
      </g>

      {/* Bottle: tilts as one piece on hover */}
      <g className="logo-bottle-grp">
        <g clipPath={`url(#${ids.bottle})`}>
          <g className="logo-liquid">
            <path
              className="logo-wave"
              d="M62 52q5-3.2 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0V100H62Z"
              fill="#c4d81c"
              fillOpacity="0.32"
            />
          </g>
          <g fill="#c4d81c">
            <circle
              className="logo-bubble logo-bubble-1"
              cx="89"
              cy="84"
              r="1.8"
            />
            <circle
              className="logo-bubble logo-bubble-2"
              cx="115"
              cy="85"
              r="1.4"
            />
            <circle
              className="logo-bubble logo-bubble-3"
              cx="94"
              cy="86"
              r="1.1"
            />
          </g>
        </g>
        <path
          className="logo-outline"
          d={BOTTLE}
          pathLength={1}
          fill="none"
          stroke="#c4d81c"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        {/* Neck ring and cap */}
        <rect
          className="logo-neck"
          x="92.5"
          y="18.5"
          width="19"
          height="3.4"
          rx="1.2"
          fill="#c4d81c"
        />
        <g className="logo-cap">
          <rect x="95" y="10" width="14" height="8" rx="1.6" fill="#c4d81c" />
          <path
            d="M98.5 11.5v5M102 11.5v5M105.5 11.5v5"
            stroke={onDark ? "#0a1c14" : "#ffffff"}
            strokeOpacity="0.55"
            strokeWidth="0.9"
          />
        </g>
        {/* The green "o" */}
        <circle
          className="logo-ring"
          cx="102"
          cy="63"
          r="13.5"
          pathLength={1}
          fill="none"
          stroke="#00a046"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </g>

      {/* Light sweep, masked to the wordmark and bottle */}
      <g mask={`url(#${ids.mask})`}>
        <g transform="skewX(-18)">
          <rect
            className="logo-shine"
            x="-60"
            y="-10"
            width="44"
            height="120"
            fill={`url(#${ids.grad})`}
          />
        </g>
      </g>
    </svg>
  );

  if (decorative) {
    return (
      <span aria-hidden="true" dir="ltr" className={rootClass}>
        {drawing}
      </span>
    );
  }
  return (
    <Link href={homeHref} aria-label={name} dir="ltr" className={rootClass}>
      {drawing}
    </Link>
  );
}
