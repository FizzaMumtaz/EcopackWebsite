import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SUSTAINABILITY } from '@/content/home';
import { ROUTES } from '@/content/routes';

export function SustainabilitySection() {
  return (
    <section aria-labelledby="sustainability-title" className="section-y">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="sustainability-title"
            eyebrow="Sustainability"
            title="Responsible PET packaging"
            intro="Packaging that protects your product should also respect resources, people and the communities around us."
          />
          <ButtonLink href={ROUTES.sustainability} variant="outline">
            Our approach
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {SUSTAINABILITY.map((s) => (
            <li
              key={s.title}
              className="reveal rounded-3xl border border-line bg-gradient-to-b from-brand-50 to-white p-8"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-500 text-white">
                <Icon name={s.icon} className="size-7" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3">{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
