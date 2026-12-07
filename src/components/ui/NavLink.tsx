import Link from 'next/link';
import { isBuilt } from '@/content/site';

/** Internal link that degrades to plain text when the target route is not built yet. */
export function NavLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (!isBuilt(href)) return <span className={className}>{children}</span>;
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
