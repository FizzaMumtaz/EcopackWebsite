'use client';

import { useId, useMemo, useState } from 'react';
import { Icon } from '@/components/Icon';
import { APPLICATIONS, NECK_FINISHES, type ApplicationId, type CatalogueItem, type NeckId } from '@/content/catalogue';
import { ProductCard } from './ProductCard';

const CAPACITY_BUCKETS = [
  { id: 'small', label: 'Up to 500 ml', test: (ml: number) => ml <= 500 },
  { id: 'medium', label: '501 ml – 1.5 L', test: (ml: number) => ml > 500 && ml <= 1500 },
  { id: 'large', label: 'Over 1.5 L', test: (ml: number) => ml > 1500 },
] as const;
type BucketId = (typeof CAPACITY_BUCKETS)[number]['id'];

type Props = { items: CatalogueItem[]; kind: 'bottle' | 'preform' };

/**
 * Guided filtering: application → neck finish (→ capacity for bottles). All items are server-rendered
 * first, so the full catalogue is in the HTML for crawlers and no-JS visitors.
 */
export function CatalogueBrowser({ items, kind }: Props) {
  const [application, setApplication] = useState<ApplicationId | 'all'>('all');
  const [neck, setNeck] = useState<NeckId | 'all'>('all');
  const [bucket, setBucket] = useState<BucketId | 'all'>('all');
  const uid = useId();

  const applications = useMemo(
    () => (Object.keys(APPLICATIONS) as ApplicationId[]).filter((a) => items.some((i) => i.applications.includes(a))),
    [items],
  );
  const byApplication = items.filter((i) => application === 'all' || i.applications.includes(application));
  const necks = (Object.keys(NECK_FINISHES) as NeckId[]).filter((n) => byApplication.some((i) => i.neck === n));
  const activeNeck = neck !== 'all' && necks.includes(neck) ? neck : 'all';
  const results = byApplication
    .filter((i) => activeNeck === 'all' || i.neck === activeNeck)
    .filter((i) => bucket === 'all' || (i.kind === 'bottle' && CAPACITY_BUCKETS.find((b) => b.id === bucket)!.test(i.capacityMl)))
    .sort((a, b) => (a.kind === 'bottle' && b.kind === 'bottle' ? a.capacityMl - b.capacityMl : a.weightG - b.weightG));

  const filtered = application !== 'all' || activeNeck !== 'all' || bucket !== 'all';
  const reset = () => {
    setApplication('all');
    setNeck('all');
    setBucket('all');
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[18rem_1fr]">
      <form aria-label="Filter products" className="space-y-8 lg:sticky lg:top-36 lg:self-start" onSubmit={(e) => e.preventDefault()}>
        <ChipGroup
          name={`${uid}-app`}
          legend={kind === 'preform' ? '1. Application' : 'Application'}
          value={application}
          onChange={(v) => setApplication(v as ApplicationId | 'all')}
          options={applications.map((a) => ({ value: a, label: APPLICATIONS[a].label }))}
        />
        <ChipGroup
          name={`${uid}-neck`}
          legend={kind === 'preform' ? '2. Neck finish' : 'Neck finish'}
          value={activeNeck}
          onChange={(v) => setNeck(v as NeckId | 'all')}
          options={necks.map((n) => ({ value: n, label: NECK_FINISHES[n].label }))}
        />
        {kind === 'bottle' ? (
          <ChipGroup
            name={`${uid}-cap`}
            legend="Capacity"
            value={bucket}
            onChange={(v) => setBucket(v as BucketId | 'all')}
            options={CAPACITY_BUCKETS.map((b) => ({ value: b.id, label: b.label }))}
          />
        ) : null}
        {filtered ? (
          <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-600">
            <Icon name="close" className="size-4" /> Clear filters
          </button>
        ) : null}
      </form>

      <div>
        <p aria-live="polite" className="mb-5 text-sm font-medium text-muted">
          {kind === 'preform' && results.length > 0 ? '3. ' : ''}
          Showing {results.length} {kind === 'bottle' ? 'bottle' : 'preform'}
          {results.length === 1 ? '' : 's'}
          {filtered ? ' matching your filters' : ''}
        </p>
        {results.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((item) => (
              <li key={item.slug}>
                <ProductCard item={item} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-line p-10 text-center">
            <p className="font-semibold text-ink">No products match these filters.</p>
            <p className="mt-2">Try another combination, or tell us what you need in a quote request.</p>
            <button type="button" onClick={reset} className="mt-4 font-semibold text-brand-700 hover:text-brand-600">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

type ChipGroupProps = {
  name: string;
  legend: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
};

function ChipGroup({ name, legend, value, onChange, options }: ChipGroupProps) {
  const all = [{ value: 'all', label: 'All' }, ...options];
  return (
    <fieldset>
      <legend className="font-display text-base font-semibold text-ink">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {all.map((o) => (
          <label key={o.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-medium text-ink transition peer-checked:border-brand-500 peer-checked:bg-brand-500 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-600 hover:border-brand-300">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
