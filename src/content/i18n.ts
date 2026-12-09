/**
 * Two languages, as on the original site: English at /…, Urdu at /ur/…
 * Every page exists in both, so the language switch in the top bar can always swap the prefix.
 * Original Urdu wording is used wherever the old site had it; the rest is translated and should be
 * reviewed by a native speaker before launch.
 */
export type Lang = 'en' | 'ur';
export const LANGS: Lang[] = ['en', 'ur'];

/** A string in both languages. */
export type L = { en: string; ur: string };

/** Pick the right language from a bilingual value (plain strings are language-neutral). */
export function tr(value: L | string, lang: Lang): string {
  return typeof value === 'string' ? value : value[lang];
}

const UR_PREFIX = '/ur';

/** Prefix an internal link for the given language. External, mailto, tel and bare #hash links pass through. */
export function localize(href: string, lang: Lang): string {
  if (lang === 'en' || !href.startsWith('/') || href.startsWith('//')) return href;
  if (href === '/') return UR_PREFIX;
  if (href.startsWith('/#')) return `${UR_PREFIX}${href.slice(1)}`;
  return `${UR_PREFIX}${href}`;
}

/** The English path behind a (possibly Urdu) path. */
export function basePath(pathname: string): string {
  if (pathname === UR_PREFIX) return '/';
  if (pathname.startsWith(`${UR_PREFIX}/`)) return pathname.slice(UR_PREFIX.length);
  return pathname;
}

export function langOf(pathname: string): Lang {
  return pathname === UR_PREFIX || pathname.startsWith(`${UR_PREFIX}/`) ? 'ur' : 'en';
}

/** The same page in the other language. */
export function switchPath(pathname: string, to: Lang): string {
  return localize(basePath(pathname), to);
}

export const DIR: Record<Lang, 'ltr' | 'rtl'> = { en: 'ltr', ur: 'rtl' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_PK', ur: 'ur_PK' };

/** Interface wording shared across pages. */
export const UI = {
  home: { en: 'Home', ur: 'صفحہ اول' },
  readMore: { en: 'Read More', ur: 'مزید جانئے' },
  readMoreTeam: { en: 'Read more about team', ur: 'ٹیم کے بارے میں مزید' },
  teamAtEcopack: { en: 'Team at EcoPack', ur: 'ایکوپیک کی ٹیم' },
  chooseLanguage: { en: 'Choose your language', ur: 'زبان منتخب کریں' },
  skip: { en: 'Skip to content', ur: 'مواد پر جائیں' },
  menuOpen: { en: 'Open menu', ur: 'مینو کھولیں' },
  menuClose: { en: 'Close menu', ur: 'مینو بند کریں' },
  mainNav: { en: 'Main', ur: 'مرکزی' },
  breadcrumb: { en: 'Breadcrumb', ur: 'راستہ' },
  download: { en: 'Download', ur: 'ڈاؤن لوڈ' },
  view: { en: 'View', ur: 'دیکھیں' },
  opensNewTab: { en: '(opens in a new tab)', ur: '(نئی ٹیب میں کھلتا ہے)' },
  pdf: { en: 'PDF', ur: 'پی ڈی ایف' },
  previous: { en: 'Previous', ur: 'پچھلا' },
  next: { en: 'Next', ur: 'اگلا' },
  pause: { en: 'Pause', ur: 'روکیں' },
  play: { en: 'Play', ur: 'چلائیں' },
  close: { en: 'Close', ur: 'بند کریں' },
  backToTeam: { en: 'Back to our team', ur: 'واپس ہماری ٹیم' },
  enlarge: { en: 'Enlarge', ur: 'بڑا کریں' },
  lastUpdated: { en: 'Last updated', ur: 'آخری تجدید' },
  sitemap: { en: 'Sitemap', ur: 'سائٹ میپ' },
  contract: { en: 'Contract', ur: 'معاہدہ' },
  rights: { en: 'All rights reserved.', ur: 'جملہ حقوق محفوظ ہیں۔' },
} satisfies Record<string, L>;
