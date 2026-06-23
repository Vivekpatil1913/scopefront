/**
 * Reusable empty-state block.
 * Use whenever a list/section has no real data yet — gives the student a
 * clear, encouraging message instead of fake numbers or blank space.
 *
 * Props:
 *  - emoji  : string (e.g. "📋")  — quick illustration
 *  - icon   : lucide icon component (alternative to emoji)
 *  - title  : heading
 *  - description : supporting copy
 *  - action : optional CTA node (Button/Link)
 *  - className / compact : layout tweaks
 */
export default function EmptyState({ emoji, icon: Icon, title, description, action, compact = false, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white text-center ${
        compact ? 'px-5 py-8' : 'px-6 py-14'
      } ${className}`}
    >
      <div className="mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-primary-50 text-2xl text-primary-600">
        {emoji || (Icon ? <Icon size={26} /> : '✨')}
      </div>
      <h3 className="font-display text-lg font-bold text-slate-800">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
