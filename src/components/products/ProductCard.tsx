import Link from 'next/link';
import { BottleArt, PreformArt } from '@/components/art/PackagingArt';
import { Icon } from '@/components/Icon';
import { APPLICATIONS, NECK_FINISHES, formatCapacity, productPath, type CatalogueItem } from '@/content/catalogue';

/** Spec-first product card: the key numbers a buyer filters by are visible without opening the product. */
export function ProductCard({ item, headingLevel = 3 }: { item: CatalogueItem; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  const headline = item.kind === 'bottle' ? formatCapacity(item.capacityMl) : `${item.weightG} g`;
  const specs: [string, string][] =
    item.kind === 'bottle'
      ? [
          ['Neck', NECK_FINISHES[item.neck].label],
          ['Shape', item.shape],
        ]
      : [
          ['Neck', NECK_FINISHES[item.neck].label],
          ['For bottles', item.bottleSizes.join(', ')],
        ];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft">
      <div aria-hidden="true" className="flex h-44 items-end justify-center bg-gradient-to-b from-brand-50 to-surface pb-4">
        {item.kind === 'bottle' ? <BottleArt className="h-36" /> : <PreformArt className="h-28" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-display text-2xl font-bold text-brand-700">{headline}</p>
        <Heading className="mt-1 text-lg font-semibold leading-snug">
          <Link href={productPath(item)} className="after:absolute after:inset-0 focus-visible:outline-none">
            {item.name}
          </Link>
        </Heading>
        <dl className="mt-3 space-y-1 text-sm">
          {specs.map(([k, v]) => (
            <div key={k} className="flex gap-2">
              <dt className="text-muted">{k}:</dt>
              <dd className="font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Applications">
          {item.applications.map((a) => (
            <li key={a} className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-brand-800">
              {APPLICATIONS[a].label}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700" aria-hidden="true">
          View specifications <Icon name="arrow-right" className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
      {/* keyboard focus ring for the stretched link */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl ring-brand-600 group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}
