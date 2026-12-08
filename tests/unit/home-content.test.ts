import { describe, expect, it } from 'vitest';
import { HOME_FAQS, HOME_META, STATS } from '@/content/home';

describe('homepage content', () => {
  it('keeps the meta title and description within search-result limits', () => {
    expect(HOME_META.title.length).toBeLessThanOrEqual(60);
    expect(HOME_META.description.length).toBeGreaterThanOrEqual(120);
    expect(HOME_META.description.length).toBeLessThanOrEqual(160);
  });

  it('gives answer engines self-contained FAQ answers', () => {
    for (const f of HOME_FAQS) {
      expect(f.question.endsWith('?'), f.question).toBe(true);
      expect(f.answer.length, f.question).toBeGreaterThanOrEqual(150);
      expect(f.answer.length, f.question).toBeLessThanOrEqual(600);
    }
  });

  it('blocks unverified figures from an indexable (production) build', () => {
    if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'true') return;
    const unverified = STATS.filter((s) => s.verify).map((s) => s.label);
    expect(unverified, 'verify these figures, then remove `verify: true` in src/content/home.ts').toEqual([]);
  });
});
