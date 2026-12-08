import { Icon } from '@/components/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Faq } from '@/content/home';

type FaqSectionProps = { id: string; title: string; eyebrow?: string; intro?: string; faqs: Faq[]; aside?: React.ReactNode };

/** Native <details> accordion: answers stay in the HTML for crawlers and answer engines. */
export function FaqSection({ id, title, eyebrow, intro, faqs, aside }: FaqSectionProps) {
  return (
    <section aria-labelledby={id} className="section-y bg-surface">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading id={id} eyebrow={eyebrow} title={title} intro={intro} />
          {aside}
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.question} className="group rounded-2xl border border-line bg-white open:shadow-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.question}
                <Icon name="chevron-down" className="size-5 shrink-0 text-brand-600 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-6 pb-6">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
