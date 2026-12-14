import Link from 'next/link';
import { localize, UI, type Lang } from '@/content/i18n';
import { isBuilt, isExternal } from '@/content/site';

type NavLinkProps = {
  /** English path, a #hash, or an external URL. Internal paths are prefixed for the page language. */
  href: string;
  lang?: Lang;
  className?: string;
  children: React.ReactNode;
  'aria-current'?: 'page' | undefined;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

const isDocument = (href: string) => /\.(pdf|xlsx?|docx?)(\?|#|$)/i.test(href) || href.includes('drive.google.com');

/**
 * Link for internal pages, documents and external sites.
 * - internal paths get the /ur prefix on Urdu pages;
 * - documents and other sites open in a new tab, with a screen-reader note;
 * - routes not built yet degrade to plain text (data-pending) so a 404 link can never ship.
 */
export function NavLink({ href, lang = 'en', className, children, onClick, ...rest }: NavLinkProps) {
  if (!isBuilt(href)) {
    return (
      <span className={className} data-pending="">
        {children}
      </span>
    );
  }
  if (isExternal(href)) {
    const newTab = !href.startsWith('mailto:') && !href.startsWith('tel:') && (isDocument(href) || href.startsWith('http'));
    return (
      <a href={href} className={className} onClick={onClick} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
        {newTab ? <span className="sr-only"> {UI.opensNewTab[lang]}</span> : null}
      </a>
    );
  }
  return (
    <Link href={localize(href, lang)} className={className} aria-current={rest['aria-current']} onClick={onClick}>
      {children}
    </Link>
  );
}
