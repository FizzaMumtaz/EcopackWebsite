import { BottleArt, PreformArt } from '@/components/art/PackagingArt';
import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { HERO } from '@/content/home';

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-surface">
      {/* decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 size-[38rem] rounded-full bg-brand-100/70" />
        <div className="absolute -bottom-24 left-1/3 size-72 rounded-full bg-brand-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(19_106_69/0.12)_1px,transparent_0)] bg-[length:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="container-page relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <p className="eyebrow inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 shadow-sm">
            <span className="size-2 rounded-full bg-brand-500" aria-hidden="true" />
            {HERO.eyebrow}
          </p>
          <h1 id="hero-title" className="text-h1 mt-6 max-w-2xl">
            {HERO.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl">{HERO.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={HERO.primary.href} size="lg">
              {HERO.primary.label}
              <Icon name="arrow-right" className="size-5" />
            </ButtonLink>
            <ButtonLink href={HERO.secondary.href} size="lg" variant="outline">
              {HERO.secondary.label}
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-3 text-ink sm:grid-cols-3 sm:gap-4">
            {HERO.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm font-medium">
                <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={2.25} />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Illustration: preform → bottle (replace with real product photography when available) */}
        <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
          <div className="absolute inset-[6%] rounded-full border border-brand-200 bg-white/70 shadow-soft" />
          <div className="absolute inset-[18%] rounded-full border border-dashed border-brand-300" />
          <PreformArt className="float-slower absolute bottom-[20%] left-[16%] h-[42%]" />
          <div className="absolute left-[38%] top-[52%] flex size-12 items-center justify-center rounded-full bg-white text-brand-600 shadow-soft">
            <Icon name="arrow-right" />
          </div>
          <BottleArt className="float-slow absolute bottom-[12%] right-[16%] h-[72%]" />
          <div className="absolute left-[2%] top-[18%] rounded-2xl bg-white px-4 py-3 shadow-soft">
            <p className="font-display text-lg font-bold text-ink">Preforms</p>
            <p className="text-xs text-muted">Injection moulded</p>
          </div>
          <div className="absolute bottom-[6%] right-[2%] rounded-2xl bg-navy-900 px-4 py-3 text-white shadow-soft">
            <p className="font-display text-lg font-bold">240 ml – 12 L</p>
            <p className="text-xs text-white/70">PET bottle range</p>
          </div>
        </div>
      </div>
    </section>
  );
}
