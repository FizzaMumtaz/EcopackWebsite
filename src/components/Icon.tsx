/** Hand-drawn 24×24 stroke icon set. Decorative by default (aria-hidden); pass `title` to make one meaningful. */
const PATHS = {
  'arrow-right': <path d="M5 12h14M13 6l6 6-6 6" />,
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  phone: <path d="M6.6 3h2.6l1.4 4.2-2 1.4a12 12 0 0 0 6 6l1.4-2 4.2 1.4v2.6A2.4 2.4 0 0 1 17.8 21 15.8 15.8 0 0 1 3 6.2 2.4 2.4 0 0 1 5.4 3.8" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2l2.4 11h10.2L20 8H6.2" />
      <circle cx="9" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6l-7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  document: (
    <>
      <path d="M7 3h7l5 5v13H7z" />
      <path d="M14 3v5h5M10 13h6M10 17h6" />
    </>
  ),
  download: <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" />,
  bottle: (
    <>
      <path d="M10 2.5h4v2.5h-4z" />
      <path d="M10 5c0 2-3 2.6-3 5.5V20a1.5 1.5 0 0 0 1.5 1.5h7A1.5 1.5 0 0 0 17 20v-9.5C17 7.6 14 7 14 5" />
      <path d="M7 13h10" />
    </>
  ),
  preform: (
    <>
      <path d="M9 2.5h6v3.5H9z" />
      <path d="M7.5 6h9" />
      <path d="M9.5 6v11.5a2.5 2.5 0 0 0 5 0V6" />
    </>
  ),
  resin: (
    <>
      <circle cx="8" cy="9" r="2.5" />
      <circle cx="15.5" cy="7.5" r="2" />
      <circle cx="13" cy="14.5" r="2.5" />
      <circle cx="6.5" cy="16.5" r="2" />
      <circle cx="18" cy="16" r="1.8" />
    </>
  ),
  'check-badge': (
    <>
      <path d="M12 2.8 14.3 4.6 17.2 4.4 18.2 7.2 20.6 8.9 19.7 11.7 20.6 14.5 18.2 16.2 17.2 19 14.3 18.8 12 20.6 9.7 18.8 6.8 19 5.8 16.2 3.4 14.5 4.3 11.7 3.4 8.9 5.8 7.2 6.8 4.4 9.7 4.6Z" />
      <path d="m8.8 11.8 2.2 2.2 4.2-4.3" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6h11v10H3zM14 9.5h4l3 3.5v3h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
    </>
  ),
  gauge: (
    <>
      <path d="M4.5 17a8 8 0 1 1 15 0" />
      <path d="m12 13 3.5-4" />
      <circle cx="12" cy="13.5" r="1.2" />
    </>
  ),
  soda: (
    <>
      <path d="M8 3h8l-1 3.5c1.3.8 2 2 2 3.5v9.5A1.5 1.5 0 0 1 15.5 21h-7A1.5 1.5 0 0 1 7 19.5V10c0-1.5.7-2.7 2-3.5Z" />
      <path d="M7 12h10M7 17h10" />
    </>
  ),
  droplet: (
    <>
      <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  juice: (
    <>
      <path d="M7 7h10l-1.3 13a1.5 1.5 0 0 1-1.5 1.3H9.8a1.5 1.5 0 0 1-1.5-1.3Z" />
      <path d="M13 7 15 2.5h2.5M7.5 12h9" />
    </>
  ),
  oil: (
    <>
      <path d="M9 2.5h6v3H9z" />
      <path d="M8 5.5h8l1 3v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-11Z" />
      <path d="M12 11.5s-2 2.2-2 3.6a2 2 0 0 0 4 0c0-1.4-2-3.6-2-3.6Z" />
    </>
  ),
  pharma: (
    <>
      <path d="M8.5 2.5h7v3h-7z" />
      <rect x="7" y="5.5" width="10" height="16" rx="2" />
      <path d="M12 11v6M9 14h6" />
    </>
  ),
  flask: (
    <>
      <path d="M9.5 3h5M10.5 3v6L5.2 18.2A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-2.8L13.5 9V3" />
      <path d="M7.5 15h9" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" />
      <path d="M5 19c3-4 6-6.5 10-8.5" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9" r="2.3" />
      <path d="M15.5 14.3a4.5 4.5 0 0 1 5 4.7" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />,
  factory: (
    <>
      <path d="M3 21V10l5 3V10l5 3V5h4v16Z" />
      <path d="M3 21h18M17 5h3v16" />
    </>
  ),
} as const;

export type IconName = keyof typeof PATHS;

type IconProps = { name: IconName; className?: string; title?: string; strokeWidth?: number };

export function Icon({ name, className = 'size-6', title, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {PATHS[name]}
    </svg>
  );
}
