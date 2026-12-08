import Link from 'next/link';
import { SITE } from '@/content/site';

/** PLACEHOLDER wordmark until the official EcoPack logo files are supplied. */
export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
      <svg viewBox="0 0 32 32" className="size-9 shrink-0" aria-hidden="true" focusable="false">
        <circle cx="16" cy="16" r="16" fill="#23a566" />
        <path d="M9 22c0-7 4.5-12 14-12 0 9-5.5 13-12.5 13" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M9 22c2.6-3.5 5.4-5.8 9-7.6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className={`font-display text-2xl font-bold tracking-tight ${tone === 'light' ? 'text-white' : 'text-ink'}`}>
        Eco<span className={tone === 'light' ? 'text-brand-300' : 'text-brand-600'}>Pack</span>
      </span>
    </Link>
  );
}
