import Image from 'next/image';
import type { ClientLogo } from '@/content/ecopack';

function Card({ c, copy }: { c: ClientLogo; copy?: boolean }) {
  return (
    <li className={`shrink-0 ${copy ? 'motion-reduce:hidden' : ''}`} aria-hidden={copy || undefined}>
      <div className="logo-card group/logo relative grid h-28 w-40 place-items-center overflow-hidden rounded-2xl border border-line bg-white px-5 py-4 shadow-[0_1px_2px_rgb(10_28_20/0.04)] transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-[0_24px_40px_-22px_rgb(0_136_58/0.4)] sm:h-32 sm:w-52">
        <Image
          src={c.logo}
          alt={copy ? '' : c.name}
          sizes="(min-width: 640px) 168px, 136px"
          quality={85}
          className="h-16 w-full object-contain transition duration-500 group-hover/logo:scale-110 sm:h-[4.5rem]"
        />
        {/* A soft light passes over the card on hover. */}
        <span aria-hidden="true" className="logo-card-shine pointer-events-none absolute inset-y-0 -start-1/2 w-1/3 bg-gradient-to-r from-transparent via-lime-200/40 to-transparent" />
      </div>
    </li>
  );
}

function Row({ items, reverse, duration }: { items: ClientLogo[]; reverse?: boolean; duration: number }) {
  return (
    <div className="marquee marquee-mask overflow-hidden py-3 motion-reduce:overflow-visible">
      <ul
        className={`marquee-track flex w-max gap-6 px-3 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:gap-3 sm:motion-reduce:gap-6 motion-reduce:justify-center ${reverse ? 'marquee-reverse' : ''}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {items.map((c) => (
          <Card key={c.name} c={c} />
        ))}
        {items.map((c) => (
          <Card key={`${c.name}-copy`} c={c} copy />
        ))}
      </ul>
    </div>
  );
}

/**
 * Key customers and vendors: each logo on its own card, in two rows that drift in opposite directions.
 * Hovering a row pauses it; the hovered card lifts, its logo grows and a light passes over it. The second
 * copy that makes each loop seamless is hidden from assistive technology. Reduced motion: a still grid.
 */
export function ClientLogos({ logos, label }: { logos: ClientLogo[]; label: string }) {
  const half = Math.ceil(logos.length / 2);
  return (
    <div role="group" aria-label={label} className="space-y-3">
      <Row items={logos.slice(0, half)} duration={55} />
      <Row items={logos.slice(half)} duration={50} reverse />
    </div>
  );
}
