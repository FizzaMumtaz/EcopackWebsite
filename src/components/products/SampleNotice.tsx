import { Icon } from '@/components/Icon';
import { SAMPLE_NOTICE } from '@/content/products';

/** Shown wherever placeholder catalogue data is displayed, so sample specs can never be mistaken for real ones. */
export function SampleNotice({ className = '' }: { className?: string }) {
  return (
    <p role="note" className={`flex items-start gap-3 rounded-xl border border-accent-400 bg-accent-400/15 px-4 py-3 text-sm text-ink ${className}`}>
      <Icon name="document" className="mt-0.5 size-5 shrink-0 text-accent-500" />
      {SAMPLE_NOTICE}
    </p>
  );
}
