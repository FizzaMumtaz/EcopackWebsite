import { render, screen } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ButtonLink } from '@/components/ui/Button';
import { TEAM } from '@/content/ecopack';
import { basePath, LANGS, type Lang } from '@/content/i18n';
import { BUILT_ROUTES, FOOTER_NAV, NAVIGATION, UTILITY_NAV, isExternal, type NavItem } from '@/content/site';
import { renderHome } from '@/views/registry';

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, className }: { alt: string; className?: string }) => <img alt={alt} className={className} />,
}));
vi.mock('next/navigation', () => ({ usePathname: () => '/' }));
vi.mock('@/app/(site)/actions', () => ({ submitInquiry: vi.fn(), submitWhistle: vi.fn() }));

beforeAll(() => {
  globalThis.IntersectionObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  } as unknown as typeof IntersectionObserver;
  window.matchMedia ??= ((query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
});

function jsonLd(container: HTMLElement) {
  const script = container.querySelector('script[type="application/ld+json"]');
  return JSON.parse(script?.textContent ?? '{}') as { '@graph': Record<string, unknown>[] };
}

const allHrefs = (items: NavItem[]): string[] => items.flatMap((i) => [i.href, ...allHrefs(i.children ?? [])]);

describe.each(LANGS)('home page (%s)', (lang: Lang) => {
  const page = () => render(renderHome(lang));

  it('renders exactly one h1 and never skips a heading level', () => {
    const { container } = page();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const levels = [...container.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
    levels.forEach((lvl, i) => {
      if (i > 0) expect(lvl - levels[i - 1]!, `heading ${i}`).toBeLessThanOrEqual(1);
    });
  });

  it('has a section for every in-page link in the menus', () => {
    const { container } = page();
    const anchors = [...allHrefs(NAVIGATION), ...allHrefs(FOOTER_NAV), ...allHrefs(UTILITY_NAV)]
      .filter((h) => h.startsWith('/#'))
      .map((h) => h.slice(2));
    for (const id of new Set(anchors)) expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it('shows every team member', () => {
    page();
    for (const m of TEAM) expect(screen.getAllByText(m.name[lang]).length, m.name.en).toBeGreaterThan(0);
  });

  it('gives every image alt text (empty only for decorative ones)', () => {
    const { container } = page();
    for (const img of container.querySelectorAll('img')) expect(img.hasAttribute('alt')).toBe(true);
  });

  it('emits Organization, WebSite and WebPage structured data', () => {
    const { container } = page();
    expect(jsonLd(container)['@graph'].map((n) => n['@type'])).toEqual(['Organization', 'WebSite', 'WebPage']);
  });

  it('labels every visible form field', () => {
    const { container } = page();
    const forms = container.querySelectorAll('form');
    expect(forms).toHaveLength(2);
    for (const form of forms) {
      for (const field of form.querySelectorAll('input:not([type=hidden]), textarea, select')) {
        if (field.closest('[aria-hidden="true"]') || field.getAttribute('tabindex') === '-1') continue; // honeypot
        const id = field.getAttribute('id');
        expect(id && form.querySelector(`label[for="${id}"]`), field.getAttribute('name') ?? '').toBeTruthy();
      }
    }
  });
});

describe.each(LANGS)('site chrome (%s)', (lang: Lang) => {
  const chrome = () =>
    render(
      <>
        <SiteHeader lang={lang} />
        <SiteFooter lang={lang} />
      </>,
    );

  it('links only to built pages, in the right language', () => {
    const { container } = chrome();
    // The language switch deliberately links to the other language.
    for (const a of container.querySelectorAll('a[href^="/"]:not([hreflang])')) {
      const href = a.getAttribute('href') ?? '';
      if (lang === 'ur') expect(href === '/ur' || href.startsWith('/ur/') || href.startsWith('/ur#'), href).toBe(true);
      const path = basePath(href.replace(/^\/ur#/, '/#')).split('#')[0] || '/';
      expect(BUILT_ROUTES.has(path), href).toBe(true);
    }
  });

  it('has two logo home links and unique SVG ids across both copies', () => {
    const { container } = chrome();
    expect(screen.getAllByRole('link').filter((a) => a.querySelector('svg clipPath'))).toHaveLength(2);
    const ids = [...container.querySelectorAll('clipPath')].map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('navigation data', () => {
  it('external menu links are https URLs', () => {
    for (const href of allHrefs([...NAVIGATION, ...FOOTER_NAV, ...UTILITY_NAV]))
      if (isExternal(href)) expect(href.startsWith('https://'), href).toBe(true);
  });
});

describe('ButtonLink', () => {
  it('renders unbuilt routes as non-links', () => {
    render(<ButtonLink href="/not-built-yet">Soon</ButtonLink>);
    expect(screen.queryByRole('link', { name: 'Soon' })).toBeNull();
    expect(screen.getByText('Soon')).toHaveAttribute('aria-disabled', 'true');
  });
});
