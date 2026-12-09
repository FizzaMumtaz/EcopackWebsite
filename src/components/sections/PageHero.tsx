import { Breadcrumb, type Crumb } from '@/components/ui/Breadcrumb';

type PageHeroProps = {
  trail: Crumb[];
  eyebrow?: string;
  title: string;
  intro?: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
};

/** Inner-page header: breadcrumb, eyebrow, the page's single H1, intro, optional actions and side content. */
export function PageHero({ trail, eyebrow, title, intro, actions, aside, children }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-surface">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-48 size-[32rem] rounded-full bg-brand-100/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(19_106_69/0.1)_1px,transparent_0)] bg-[length:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      </div>
      <div className={`container-page relative py-12 md:py-16 ${aside ? 'grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]' : ''}`}>
        <div>
          <Breadcrumb trail={trail} />
          {eyebrow ? <p className="eyebrow mt-8">{eyebrow}</p> : null}
          <h1 id="page-title" className={`max-w-3xl text-4xl font-bold leading-tight md:text-5xl ${eyebrow ? 'mt-3' : 'mt-8'}`}>
            {title}
          </h1>
          {intro ? <p className="mt-5 max-w-2xl text-lg">{intro}</p> : null}
          {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          {children}
        </div>
        {aside ? <div className="hidden lg:block">{aside}</div> : null}
      </div>
    </section>
  );
}
