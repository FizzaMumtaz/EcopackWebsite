import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/ecopack/logo.png';
import { SITE } from '@/content/site';

/**
 * The original EcoPack logo (raster, white background). On dark backgrounds it sits on a white plate.
 * Replace with a vector (SVG) logo when the company supplies one.
 */
export function Logo({ onDark = false, className = '' }: { onDark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${onDark ? 'rounded-xl bg-white px-3 py-2' : ''} ${className}`}
      aria-label={`${SITE.legalName} — home`}
    >
      <Image src={logo} alt={SITE.legalName} priority className="h-11 w-auto md:h-12" sizes="160px" />
    </Link>
  );
}
