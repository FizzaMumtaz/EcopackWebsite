import { describe, expect, it } from 'vitest';
import * as content from '@/content/ecopack';
import { FOOTER_NAV, NAVIGATION, SITE } from '@/content/site';

/** Every string anywhere in a value (deep). */
function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

describe('original content', () => {
  it('carries over all six homepage slides and six management profiles', () => {
    expect(content.SLIDES).toHaveLength(6);
    expect(content.TEAM.map((t) => t.name)).toEqual([
      'Hussain Jamil',
      'Raza Chinoy',
      'Shahan Ali Jamil',
      'Zamir Ul Hasan',
      'Muhammed Ali Adil',
      'Shah Waqar Ahmed',
    ]);
    for (const t of content.TEAM) expect(t.bio.length, t.name).toBeGreaterThan(300);
  });

  it('lists all four offices with phone numbers', () => {
    expect(content.OFFICES).toHaveLength(4);
    for (const o of content.OFFICES) expect(o.phones.length, o.title).toBeGreaterThan(0);
  });

  /**
   * The old WordPress site was compromised with hidden casino links. Make sure none of that
   * spam can be copied into the rebuild by accident.
   */
  it('contains no injected spam from the old site', () => {
    const all = [...strings(content), ...strings(SITE), ...strings(NAVIGATION), ...strings(FOOTER_NAV)].join('\n').toLowerCase();
    for (const word of ['casino', 'fortuna', 'donbet', 'lola jack', 'bet24', 'winbeatz', 'slots', 'gambl']) {
      expect(all.includes(word), word).toBe(false);
    }
  });

  it('only links to external sites over https', () => {
    for (const s of strings(content)) if (s.startsWith('http')) expect(s.startsWith('https://'), s).toBe(true);
  });
});
