import { ShieldCheck } from 'lucide-react';

/**
 * Navy split-screen brand panel (left side of the auth screens).
 * Royal-blue→navy gradient with soft decorative circles, brand mark, a SECURE
 * badge, a welcome heading, subtitle and feature bullets. No black.
 */
export default function BrandPanel({ title, subtitle, features = [], badge = 'SECURE' }) {
  return (
    <div className="relative hidden overflow-hidden p-10 text-white lg:flex lg:flex-col lg:justify-between"
      style={{ backgroundImage: 'linear-gradient(160deg,#3a5bd0 0%,#1e2f7a 55%,#16225e 100%)' }}>
      {/* decorative circles */}
      <span className="pointer-events-none absolute -left-16 bottom-[-60px] h-72 w-72 rounded-full bg-white/10" />
      <span className="pointer-events-none absolute right-10 top-24 h-40 w-40 rounded-full bg-white/10" />
      <span className="pointer-events-none absolute right-[-40px] bottom-32 h-52 w-52 rounded-full bg-white/[0.07]" />
      <span className="pointer-events-none absolute left-24 top-[-30px] h-44 w-44 rounded-full bg-white/[0.06]" />

      {/* top: brand + badge */}
      <div className="relative flex items-start justify-between">
        <img src="/sumago-logo.png" alt="Sumago Center of Practical Excellence" className="h-12 object-contain" />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold backdrop-blur">
          <ShieldCheck size={14} /> {badge}
        </span>
      </div>

      {/* middle: heading + features */}
      <div className="relative">
        <h2 className="font-display text-4xl font-extrabold leading-tight text-white">{title}</h2>
        {subtitle && <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">{subtitle}</p>}
        <ul className="mt-7 space-y-3.5">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-sm font-medium text-white/90">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15"><Icon size={16} /></span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      {/* bottom: copyright */}
      <div className="relative text-xs text-white/60">© 2026 Sumago Center of Practical Excellence</div>
    </div>
  );
}
