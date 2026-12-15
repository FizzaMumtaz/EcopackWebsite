import { describe, expect, it } from 'vitest';
import * as content from '@/content/ecopack';
import * as corporate from '@/content/corporate';
import * as investors from '@/content/investors';
import * as pages from '@/content/pages';
import { basePath, langOf, localize, switchPath, tr } from '@/content/i18n';
import { TEAM_SLUGS } from '@/content/routes';
import { FOOTER_NAV, NAVIGATION, SITE } from '@/content/site';
import { publicSitemap } from '@/lib/discovery/routes';
import { formLang, localizeMessage } from '@/lib/forms/contactForms';
import nextConfig from '../../next.config.mjs';

/** Every string anywhere in a value (deep). */
function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

/** Every {en, ur} pair anywhere in a value (deep). */
function pairs(value: unknown): { en: unknown; ur: unknown }[] {
  if (Array.isArray(value)) return value.flatMap(pairs);
  if (value && typeof value === 'object') {
    if ('en' in value && 'ur' in value) return [value as { en: unknown; ur: unknown }];
    return Object.values(value).flatMap(pairs);
  }
  return [];
}

const ALL_CONTENT = { content, corporate, investors, pages };

describe('original content', () => {
  it('carries over all six homepage slides and six management profiles', () => {
    expect(content.SLIDES).toHaveLength(6);
    expect(content.TEAM.map((t) => t.name.en)).toEqual([
      'Hussain Jamil',
      'Raza Chinoy',
      'Shahan Ali Jamil',
      'Zamir Ul Hasan',
      'Muhammed Ali Adil',
      'Shah Waqar Ahmed',
    ]);
    expect(content.TEAM.map((t) => t.slug)).toEqual([...TEAM_SLUGS]);
    for (const t of content.TEAM) expect(t.bio.map((p) => p.en).join(' ').length, t.name.en).toBeGreaterThan(300);
  });

  it('shows each customer and vendor logo individually: Coca-Cola removed, Canolive added', () => {
    const names = content.CLIENT_LOGOS.map((c) => c.name);
    expect(names).toHaveLength(23);
    expect(new Set(names).size).toBe(names.length);
    expect(names.some((n) => /coca/i.test(n))).toBe(false);
    expect(names).toContain('Canolive');
    for (const c of content.CLIENT_LOGOS) expect(c.logo, c.name).toBeTruthy();
  });

  it('lists the registered office and the three other offices, each with phone numbers', () => {
    expect(content.OFFICES).toHaveLength(3);
    for (const o of [content.REGISTERED_OFFICE, ...content.OFFICES]) expect(o.phones.length, o.key).toBeGreaterThan(0);
  });

  it('has text in both languages for every bilingual value', () => {
    for (const p of pairs(ALL_CONTENT)) {
      if (typeof p.en === 'string') {
        expect(p.en.trim(), JSON.stringify(p)).not.toBe('');
        expect(typeof p.ur === 'string' && p.ur.trim() !== '', JSON.stringify(p)).toBe(true);
      }
    }
  });

  /**
   * The old WordPress site was compromised with hidden casino links. Make sure none of that
   * spam can be copied into the rebuild by accident.
   */
  it('contains no injected spam from the old site', () => {
    const all = [...strings(ALL_CONTENT), ...strings(SITE), ...strings(NAVIGATION), ...strings(FOOTER_NAV)]
      .join('\n')
      .toLowerCase();
    for (const word of ['casino', 'fortuna', 'donbet', 'lola jack', 'bet24', 'winbeatz', 'slots', 'gambl']) {
      expect(all.includes(word), word).toBe(false);
    }
  });

  it('only links to external sites over https', () => {
    for (const s of strings(ALL_CONTENT)) if (s.startsWith('http')) expect(s.startsWith('https://'), s).toBe(true);
  });
});

describe('i18n helpers', () => {
  it('localizes internal links and leaves the rest alone', () => {
    expect(localize('/', 'ur')).toBe('/ur');
    expect(localize('/#team', 'ur')).toBe('/ur#team');
    expect(localize('/investors', 'ur')).toBe('/ur/investors');
    expect(localize('/investors', 'en')).toBe('/investors');
    for (const href of ['https://psx.com.pk', 'mailto:a@b.c', 'tel:123', '#x', '//cdn.example'])
      expect(localize(href, 'ur')).toBe(href);
  });

  it('maps between languages and back', () => {
    expect(basePath('/ur')).toBe('/');
    expect(basePath('/ur/team/raza-chinoy')).toBe('/team/raza-chinoy');
    expect(basePath('/urdu-page')).toBe('/urdu-page');
    expect(langOf('/ur/investors')).toBe('ur');
    expect(langOf('/urdu-page')).toBe('en');
    expect(switchPath('/ur/investors', 'en')).toBe('/investors');
    expect(switchPath('/products/pet-bottles', 'ur')).toBe('/ur/products/pet-bottles');
    expect(tr({ en: 'a', ur: 'ب' }, 'ur')).toBe('ب');
    expect(tr('plain', 'ur')).toBe('plain');
  });
});

describe('sitemap', () => {
  it('lists every page in both languages with hreflang alternates', () => {
    const map = publicSitemap();
    const urls = map.map((e) => new URL(e.url).pathname);
    expect(new Set(urls).size).toBe(urls.length);
    for (const e of map) {
      const langs = e.alternates?.languages as Record<string, string> | undefined;
      expect(langs?.en && langs.ur, e.url).toBeTruthy();
    }
    expect(urls.filter((u) => u === '/ur' || u.startsWith('/ur/'))).toHaveLength(urls.length / 2);
  });
});

describe('old WordPress URLs', () => {
  it('redirect permanently, with and without a trailing slash', async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    const find = (s: string) => redirects.find((r) => r.source === s);
    expect(find('/about_us/company_profile')).toMatchObject({ destination: '/corporate/company-profile', permanent: true });
    expect(find('/about_us/company_profile/')).toMatchObject({ destination: '/corporate/company-profile' });
    expect(find('/our_team/:slug')).toMatchObject({ destination: '/team/:slug' });
    for (const r of redirects) expect(r.destination.startsWith('/'), r.source).toBe(true);
  });
});

describe('form messages', () => {
  it('reads the language from the form and translates known messages', () => {
    const fd = new FormData();
    expect(formLang(fd)).toBe('en');
    fd.set('lang', 'ur');
    expect(formLang(fd)).toBe('ur');
    fd.set('lang', 'fr');
    expect(formLang(fd)).toBe('en');
    expect(localizeMessage('Something new', 'ur')).toBe('Something new');
  });
});
