import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/(site)/page';
import { ButtonLink } from '@/components/ui/Button';
import { HOME_FAQS, INDUSTRIES, PRODUCTS } from '@/content/home';

function jsonLd(container: HTMLElement) {
  const script = container.querySelector('script[type="application/ld+json"]');
  return JSON.parse(script?.textContent ?? '{}') as { '@graph': Record<string, unknown>[] };
}

describe('HomePage', () => {
  it('renders exactly one h1 and never skips from h1 to h3', () => {
    const { container } = render(<HomePage />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const levels = [...container.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
    levels.forEach((lvl, i) => {
      if (i > 0) expect(lvl - levels[i - 1]!, `heading ${i}`).toBeLessThanOrEqual(1);
    });
  });

  it('shows both product lines and every industry', () => {
    render(<HomePage />);
    for (const p of PRODUCTS) expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument();
    for (const i of INDUSTRIES) expect(screen.getByText(i.name)).toBeInTheDocument();
  });

  it('FAQ schema mirrors the visible FAQ exactly', () => {
    const { container } = render(<HomePage />);
    const faq = jsonLd(container)['@graph'].find((n) => n['@type'] === 'FAQPage') as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    expect(faq.mainEntity.map((q) => q.name)).toEqual(HOME_FAQS.map((f) => f.question));
    const faqSection = screen.getByRole('region', { name: /common questions/i });
    for (const f of HOME_FAQS) expect(within(faqSection).getByText(f.question)).toBeInTheDocument();
  });

  it('emits Organization, WebSite and WebPage nodes', () => {
    const { container } = render(<HomePage />);
    const types = jsonLd(container)['@graph'].map((n) => n['@type']);
    expect(types).toEqual(expect.arrayContaining(['Organization', 'WebSite', 'WebPage', 'FAQPage']));
  });

  it('gives decorative illustrations no accessible content', () => {
    const { container } = render(<HomePage />);
    container.querySelectorAll('svg').forEach((svg) => {
      if (!svg.querySelector('title')) expect(svg.closest('[aria-hidden="true"]')).not.toBeNull();
    });
  });
});

describe('ButtonLink', () => {
  it('renders a real link for built routes', () => {
    render(<ButtonLink href="/">Home</ButtonLink>);
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  });

  it('does not render a link for routes that are not built', () => {
    render(<ButtonLink href="/not-built-yet">Soon</ButtonLink>);
    expect(screen.queryByRole('link', { name: 'Soon' })).toBeNull();
    expect(screen.getByText('Soon')).toHaveAttribute('aria-disabled', 'true');
  });
});
