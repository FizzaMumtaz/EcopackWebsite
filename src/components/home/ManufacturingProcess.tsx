import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PROCESS, TECHNOLOGY } from '@/content/home';
import { ROUTES } from '@/content/routes';

export function ManufacturingProcess() {
  return (
    <section aria-labelledby="process-title" className="section-y relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="container-page relative">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <SectionHeading
            id="process-title"
            tone="dark"
            eyebrow="Manufacturing & technology"
            title="Our PET bottle manufacturing process"
            intro="Every bottle and preform follows a controlled path from resin to delivery."
          />
          <div className="lg:pb-1">
            <h3 className="text-xl font-semibold text-white">{TECHNOLOGY.title}</h3>
            <p className="mt-3 text-white/75">{TECHNOLOGY.body}</p>
          </div>
        </div>

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="reveal relative rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-500 text-white">
                  <Icon name={step.icon} />
                </span>
                <span className="font-display text-3xl font-bold text-white/15" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-white/70">{step.body}</p>
              {i < PROCESS.length - 1 ? (
                <Icon
                  name="arrow-right"
                  className="absolute -right-3.5 top-1/2 z-10 hidden size-7 -translate-y-1/2 rounded-full bg-navy-900 p-1 text-brand-300 lg:block"
                />
              ) : null}
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={ROUTES.capabilities} variant="white">
            Our capabilities
          </ButtonLink>
          <ButtonLink href={ROUTES.manufacturingProcess} variant="outline-light">
            How PET bottles are made
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
