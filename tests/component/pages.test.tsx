import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AboutPage from '@/app/(site)/about/page';
import IndustryPage from '@/app/(site)/industries/[slug]/page';
import IndustriesPage from '@/app/(site)/industries/page';
import ProductsPage from '@/app/(site)/products/page';
import BottlePage from '@/app/(site)/products/pet-bottles/[slug]/page';
import BottlesPage from '@/app/(site)/products/pet-bottles/page';
import PreformsPage from '@/app/(site)/products/pet-preforms/page';
import RequestQuotePage from '@/app/(site)/request-a-quote/page';
import { BOTTLES } from '@/content/catalogue';
import { INDUSTRIES } from '@/content/industries';

vi.mock('next/navigation', async (orig) => ({
  ...(await orig<typeof import('next/navigation')>()),
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => '/',
}));
vi.mock('@/app/(site)/request-a-quote/actions', () => ({ submitQuote: vi.fn() }));

function expectSoundHeadings(container: HTMLElement) {
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  const levels = [...container.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
  levels.forEach((lvl, i) => {
    if (i > 0) expect(lvl - levels[i - 1]!, `heading ${i}`).toBeLessThanOrEqual(1);
  });
}

const staticPages = [
  ['products hub', ProductsPage],
  ['pet bottles', BottlesPage],
  ['pet preforms', PreformsPage],
  ['industries', IndustriesPage],
  ['about', AboutPage],
  ['request a quote', RequestQuotePage],
] as const;

describe('inner pages', () => {
  it.each(staticPages)('%s has one h1 and no skipped heading levels', (_name, Page) => {
    const { container } = render(<Page />);
    expectSoundHeadings(container);
  });

  it('industry detail page renders with one h1', async () => {
    const el = await IndustryPage({ params: Promise.resolve({ slug: INDUSTRIES[0]!.slug }) });
    const { container } = render(el);
    expectSoundHeadings(container);
  });

  it('product detail page renders with one h1 and quote link carrying the product', async () => {
    const bottle = BOTTLES[0]!;
    const el = await BottlePage({ params: Promise.resolve({ slug: bottle.slug }) });
    const { container } = render(el);
    expectSoundHeadings(container);
    const quote = container.querySelector(`a[href*="product=${bottle.slug}"]`);
    expect(quote).not.toBeNull();
  });

  it('quote form labels every field and requires consent', () => {
    render(<RequestQuotePage />);
    for (const name of [/company name/i, /your name/i, /business email/i, /phone/i, /country/i, /estimated quantity/i]) {
      expect(screen.getByLabelText(name)).toBeInTheDocument();
    }
    expect(screen.getByRole('checkbox', { name: /agree/i })).toBeRequired();
  });
});
