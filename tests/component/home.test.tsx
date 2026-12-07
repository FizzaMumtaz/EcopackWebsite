import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/(site)/page';
import { ButtonLink } from '@/components/ui/Button';

describe('HomePage', () => {
  it('renders exactly one h1', () => {
    render(<HomePage />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('emits parseable JSON-LD', () => {
    const { container } = render(<HomePage />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    expect(() => JSON.parse(script!.textContent ?? '')).not.toThrow();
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
