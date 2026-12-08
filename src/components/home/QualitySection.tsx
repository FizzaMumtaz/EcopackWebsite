import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CERTIFICATIONS, QUALITY_POINTS } from '@/content/home';
import { ROUTES } from '@/content/routes';

export function QualitySection() {
  return (
    <section aria-labelledby="quality-title" className="section-y">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            id="quality-title"
            eyebrow="Quality & safety"
            title="Consistent quality, batch after batch"
            intro="Food and pharmaceutical brands rely on packaging that performs the same way every time. Quality checks run from incoming resin to the final shipment."
          />
          {CERTIFICATIONS.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Certifications">
              {CERTIFICATIONS.map((c) => (
                <li key={c.name} className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm">
                  <span className="font-semibold text-ink">{c.name}</span> · {c.scope}
                </li>
              ))}
            </ul>
          ) : null}
          <ButtonLink href={ROUTES.quality} variant="outline" className="mt-8">
            Quality & safety
          </ButtonLink>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {QUALITY_POINTS.map((q) => (
            <li key={q.title} className="reveal rounded-2xl bg-surface p-7">
              <span className="flex size-12 items-center justify-center rounded-xl bg-white text-brand-700 shadow-sm">
                <Icon name={q.icon} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{q.title}</h3>
              <p className="mt-2 text-[0.95rem]">{q.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
