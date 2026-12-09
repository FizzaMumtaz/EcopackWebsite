import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { BUILT_ROUTES, SITE_URL, isBuilt } from '@/content/site';
import { PUBLIC_ROUTES } from '@/lib/discovery/routes';
import { pageMetadata } from '@/lib/metadata';
import { graph, organizationNode, websiteNode } from '@/lib/schema/shared';

describe('discovery', () => {
  it('only advertises routes that are built', () => {
    for (const r of PUBLIC_ROUTES) expect(BUILT_ROUTES.has(r.path), r.path).toBe(true);
  });

  it('sitemap is an exact projection of the public route registry, in English and Urdu', () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toEqual(
      PUBLIC_ROUTES.flatMap((r) => [
        r.path === '/' ? SITE_URL : `${SITE_URL}${r.path}`,
        `${SITE_URL}/ur${r.path === '/' ? '' : r.path}`,
      ]),
    );
  });

  it('never has a lastModified date in the future', () => {
    const today = new Date().toISOString().slice(0, 10);
    for (const r of PUBLIC_ROUTES) expect(r.lastModified <= today, r.path).toBe(true);
  });

  it('robots.txt allows crawling and declares the sitemap', () => {
    const r = robots();
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    expect(rules[0]).toMatchObject({ userAgent: '*', allow: '/' });
  });
});

describe('pageMetadata', () => {
  it('always sets canonical and a social image', () => {
    const m = pageMetadata({ title: 'T', description: 'D', path: '/about' });
    expect(m.alternates?.canonical).toBe('/about');
    expect(m.openGraph?.images).toBeTruthy();
    expect(m.twitter?.images).toBeTruthy();
    expect(m.robots).toBeUndefined();
  });

  it('marks noindex pages as follow', () => {
    const m = pageMetadata({ title: 'T', description: 'D', path: '/thank-you', noindex: true });
    expect(m.robots).toEqual({ index: false, follow: true });
  });
});

describe('isBuilt', () => {
  it('accepts built routes and externals, rejects unbuilt ones', () => {
    expect(isBuilt('/')).toBe(true);
    expect(isBuilt('/#top')).toBe(true);
    expect(isBuilt('https://example.com')).toBe(true);
    expect(isBuilt('/does-not-exist')).toBe(false);
  });
});

describe('structured data', () => {
  it('uses stable ids on the site origin', () => {
    const g = graph(organizationNode(), websiteNode()) as { '@graph': { '@id': string }[] };
    expect(g['@graph'].map((n) => n['@id'])).toEqual([`${SITE_URL}/#organization`, `${SITE_URL}/#website`]);
  });
});
