import Link from 'next/link';
import { isBuilt } from '@/content/site';

type NavLinkProps = { href: string; className?: string; lang?: string; children: React.ReactNode };

/**
 * Internal link that degrades to plain text when the target route is not built yet.
 * The fallback carries data-pending so styles can mute it (data-pending:opacity-60).
 */
export function NavLink({ href, className, lang, children }: NavLinkProps) {
  if (!isBuilt(href)) {
    return (
      <span className={className} lang={lang} data-pending="" title="Coming soon">
        {children}
      </span>
    );
  }
  return (
    <Link href={href} className={className} lang={lang}>
      {children}
    </Link>
  );
}
