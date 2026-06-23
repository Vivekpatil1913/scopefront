import { cn } from '../../utils/cn';

const tones = {
  ok: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  warn: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  bad: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300',
  info: 'bg-accent-100 text-accent-700 dark:bg-accent-500/15 dark:text-accent-300',
  brand: 'bg-primary-100 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300',
  muted: 'bg-slate-100 text-slate-600 dark:bg-ink-elevated dark:text-ink-mid',
};

export default function Badge({ tone = 'muted', className, dot, children }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold', tones[tone], className)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/** Chip used as an eyebrow pill / filter. */
export function Chip({ className, active, children, ...props }) {
  return (
    <button
      className={cn(
        'rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors',
        active ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-ink-elevated dark:text-ink-mid',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
