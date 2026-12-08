import { STATS } from '@/content/home';

export function StatsBar() {
  return (
    <section aria-labelledby="stats-title" className="bg-navy-900 text-white">
      <h2 id="stats-title" className="sr-only">
        EcoPack at a glance
      </h2>
      <dl className="container-page grid grid-cols-2 divide-white/10 py-10 lg:grid-cols-4 lg:divide-x">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col px-2 py-4 lg:px-8">
            <dt className="order-2 mt-1 font-semibold text-white">{s.label}</dt>
            <dd className="order-1 font-display text-3xl font-bold text-brand-300 md:text-4xl">{s.value}</dd>
            <dd className="order-3 mt-1 text-sm text-white/65">{s.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
