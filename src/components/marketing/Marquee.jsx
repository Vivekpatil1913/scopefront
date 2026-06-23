import { cn } from '../../utils/cn';

/**
 * Infinite, seamless logo marquee (pure CSS — performant, no JS rAF loop).
 * Duplicates children once and translates -50% so the loop is seamless.
 * Pauses on hover; edges fade via mask.
 */
export default function Marquee({ items = [], className }) {
  const row = [...items, ...items];
  return (
    <div className={cn('mask-fade-x overflow-hidden', className)}>
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {row.map((label, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-500 grayscale transition hover:grayscale-0 hover:text-primary-600 hover:border-primary-200 dark:border-ink-line dark:bg-ink-surface dark:text-ink-mid"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
