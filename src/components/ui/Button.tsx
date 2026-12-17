import Link from 'next/link';
import { isBuilt } from '@/content/site';

type Variant = 'primary' | 'accent' | 'outline' | 'outline-light' | 'white';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[color,background-color,border-color,scale,box-shadow] duration-200 ease-(--ease-standard) hover:scale-105 hover:shadow-lg hover:shadow-brand-900/10 active:scale-[0.98] motion-reduce:hover:scale-100 aria-disabled:hover:scale-100 aria-disabled:hover:shadow-none disabled:pointer-events-none disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  accent: 'bg-accent-400 text-ink hover:bg-accent-500',
  outline: 'border-2 border-brand-500 text-brand-700 hover:bg-brand-50',
  'outline-light': 'border-2 border-white/50 text-white hover:bg-white/10',
  white: 'bg-white text-ink hover:bg-brand-50',
};

const sizes: Record<Size, string> = {
  sm: 'min-h-10 px-4 text-sm',
  md: 'min-h-11 px-6 text-base', // >= 44px touch target
  lg: 'min-h-13 px-8 text-lg',
};

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', extra = ''): string {
  return [base, variants[variant], sizes[size], extra].filter(Boolean).join(' ');
}

type ButtonLinkProps = { href: string; variant?: Variant; size?: Size; className?: string; children: React.ReactNode };

/** A link styled as a button. Links to routes that are not built yet render as a non-interactive label. */
export function ButtonLink({ href, variant, size, className, children }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  if (!isBuilt(href)) {
    return (
      <span className={`${classes} cursor-default`} aria-disabled="true">
        {children}
      </span>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...rest} />;
}
