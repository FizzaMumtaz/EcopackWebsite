import { Icon } from '@/components/Icon';
import type { Lang } from '@/content/i18n';
import { EXTERNAL } from '@/content/routes';

/** The Google Map of the Hattar factory from the original Contact section (lazy-loaded). */
export function MapEmbed({ lang, className = '' }: { lang: Lang; className?: string }) {
  return (
    <div className={`group relative isolate overflow-hidden rounded-3xl bg-surface ring-1 ring-line ${className}`}>
      <iframe
        src={EXTERNAL.mapsEmbed}
        title={lang === 'ur' ? 'نقشہ: ایکوپیک فیکٹری، حطار انڈسٹریل اسٹیٹ' : 'Map: EcoPack factory, Hattar Industrial Estate'}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 size-full border-0 grayscale-[35%] transition duration-500 group-hover:grayscale-0"
      />
      <a
        href={EXTERNAL.mapsPlace}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg transition hover:bg-lime-300"
      >
        <span className="relative flex size-2.5" aria-hidden="true">
          <span className="pin-pulse absolute inline-flex size-full rounded-full bg-brand-500" />
          <span className="relative inline-flex size-2.5 rounded-full bg-brand-500" />
        </span>
        {lang === 'ur' ? 'گوگل میپس میں کھولیں' : 'Open in Google Maps'}
        <Icon name="external" className="size-4" />
      </a>
    </div>
  );
}
