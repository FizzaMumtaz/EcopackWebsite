type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
};

/** Eyebrow + H2 + intro. The id is used by the parent section's aria-labelledby. */
export function SectionHeading({ id, eyebrow, title, intro, align = 'left', tone = 'light', className = '' }: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow ? <p className={dark ? 'eyebrow text-brand-300' : 'eyebrow'}>{eyebrow}</p> : null}
      <h2 id={id} className={`text-h2 mt-3 ${dark ? 'text-white' : ''}`}>
        {title}
      </h2>
      {intro ? <p className={`mt-4 text-lg ${dark ? 'text-white/75' : ''}`}>{intro}</p> : null}
    </div>
  );
}
