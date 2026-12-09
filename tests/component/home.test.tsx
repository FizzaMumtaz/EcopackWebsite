import { render, screen } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/(site)/page';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ButtonLink } from '@/components/ui/Button';
import { FOOTER_NAV, NAVIGATION, UTILITY_NAV, type NavItem } from '@/content/site';
import { TEAM } from '@/content/ecopack';

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, className }: { alt: string; className?: string }) => <img alt={alt} className={className} />,
}));
vi.mock('@/app/(site)/actions', () => ({ submitInquiry: vi.fn(), submitWhistle: vi.fn() }));

beforeAll(() => {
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

describe('HomePage', () => {
  it('renders exactly one h1 and never skips a heading level', () => {
    const { container } = render(<HomePage />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const levels = [...container.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
    levels.forEach((lvl, i) => {
      if (i > 0) expect(lvl - levels[i - 1]!, `heading ${i}`).toBeLessThanOrEqual(1);
    });
  });

  it('has a section for every in-page link in the menus', () => {
    const { container } = render(<HomePage />);
    const anchors = [...allHrefs(NAVIGATION), ...allHrefs(FOOTER_NAV), ...allHrefs(UTILITY_NAV)]
      .filter((h) => h.startsWith('/#'))
      .map((h) => h.slice(2));
    for (const id of new Set(anchors)) expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it('shows every team member', () => {
    render(<HomePage />);
    for (const m of TEAM) expect(screen.getByRole('heading', { name: m.name })).toBeInTheDocument();
  });

  it('gives every image alt text (empty only for decorative ones)', () => {
    const { container } = render(<HomePage />);
    for (const img of container.querySelectorAll('img')) expect(img.hasAttribute('alt')).toBe(true);
  });

  it('emits Organization, WebSite and WebPage structured data', () => {
    const { container } = render(<HomePage />);
    expect(jsonLd(container)['@graph'].map((n) => n['@type'])).toEqual(['Organization', 'WebSite', 'WebPage']);
  });

  it('labels every form field', () => {
    render(<HomePage />);
    for (const name of [/^name/i, /^email/i, /your identity/i, /how may we contact you/i]) {
      expect(screen.getAllByLabelText(name).length).toBeGreaterThan(0);
    }
    expect(screen.getAllByLabelText(/subject/i)).toHaveLength(2);
    expect(screen.getAllByLabelText(/comments/i)).toHaveLength(2);
  });
});

describe('site chrome', () => {
  it('header and footer render without links to unbuilt pages', () => {
    const { container } = render(
      <>
        <SiteHeader />
        <SiteFooter />
      </>,
    );
    for (const a of container.querySelectorAll('a[href^="/"]')) {
      const href = a.getAttribute('href') ?? '';
      expect(href === '/' || href.startsWith('/#'), href).toBe(true);
    }
  });
});

describe('Logo', () => {
  it('is a home link with an accessible name, and header/footer copies use unique SVG ids', () => {
    const { container } = render(
      <>
        <SiteHeader />
        <SiteFooter />
      </>,
    );
    expect(screen.getAllByRole('link', { name: /Ecopack Limited .* home/i })).toHaveLength(2);
    const ids = [...container.querySelectorAll('clipPath')].map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('ButtonLink', () => {
  it('renders unbuilt routes as non-links', () => {
    render(<ButtonLink href="/not-built-yet">Soon</ButtonLink>);
    expect(screen.queryByRole('link', { name: 'Soon' })).toBeNull();
    expect(screen.getByText('Soon')).toHaveAttribute('aria-disabled', 'true');
  });
});
