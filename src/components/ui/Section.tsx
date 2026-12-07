import { useId } from 'react';

type SectionProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: 'white' | 'surface' | 'cream' | 'dark';
  align?: 'left' | 'center';
  children?: React.ReactNode;
  className?: string;
};

const tones = {
  white: 'bg-white',
  surface: 'bg-surface',
  cream: 'bg-cream',
  dark: 'bg-brand-900 text-white [&_h2]:text-white',
} as const;

/** A page band with an accessible heading (aria-labelledby) and consistent spacing. */
export function Section({ eyebrow, title, intro, tone = 'white', align = 'left', children, className = '' }: SectionProps) {
  const id = useId();
  const centered = align === 'center';
  return (
    <section aria-labelledby={id} className={`section-y ${tones[tone]} ${className}`}>
      <div className="container-page">
        <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 id={id} className="text-h2 mt-2">
            {title}
          </h2>
          {intro ? <p className="mt-4 text-lg">{intro}</p> : null}
        </div>
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}
