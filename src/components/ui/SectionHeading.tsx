import { Icon, type IconName } from '@/components/Icon';

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'start' | 'center';
  tone?: 'light' | 'dark';
  icon?: IconName;
  className?: string;
};

/**
 * Section title in the style of the original homepage (small icon + uppercase title), refined:
 * optional eyebrow, an animated lime rule and an intro. The id feeds the section's aria-labelledby.
 */
export function SectionHeading({ id, eyebrow, title, intro, align = 'start', tone = 'light', icon, className = '' }: SectionHeadingProps) {
  const dark = tone === 'dark';
  const center = align === 'center';
  return (
    <div className={`reveal ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow ? <p className={`eyebrow ${dark ? 'text-lime-400' : ''}`}>{eyebrow}</p> : null}
      <h2 id={id} className={`text-h2 mt-2 flex items-center gap-3 uppercase tracking-tight ${center ? 'justify-center' : ''} ${dark ? 'text-white' : ''}`}>
        {icon ? (
          <span className={`inline-flex size-11 shrink-0 items-center justify-center rounded-2xl ${dark ? 'bg-white/10 text-lime-400' : 'bg-brand-50 text-brand-600'}`}>
            <Icon name={icon} className="size-6" />
          </span>
        ) : null}
        <span>{title}</span>
      </h2>
      <span aria-hidden="true" className={`mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-lime-400 ${center ? 'mx-auto' : ''}`} />
      {intro ? <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-white/75' : ''}`}>{intro}</p> : null}
    </div>
  );
}
