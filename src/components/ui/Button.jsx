import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-grad-brand text-white shadow-brand hover:brightness-105',
  secondary: 'bg-secondary-600 text-white hover:bg-secondary-700',
  accent: 'bg-accent-500 text-cyan-950 hover:bg-accent-600 hover:text-white',
  ghost: 'border border-slate-200 text-slate-900 hover:border-primary-500 hover:text-primary-600 dark:border-ink-line dark:text-ink-hi dark:hover:border-accent-400',
  subtle: 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-ink-elevated dark:text-ink-hi',
  danger: 'bg-danger text-white hover:brightness-110',
  'ghost-light': 'border border-white/25 text-white hover:bg-white/10',
};

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-base',
  xl: 'h-14 px-8 text-base',
  icon: 'h-11 w-11',
};

// Cache motion-wrapped custom components (e.g. react-router Link) so they stay
// referentially stable across renders (avoids remounts).
const motionCache = new Map();
function resolveMotion(as) {
  if (typeof as === 'string') return motion[as] || motion.button;
  if (!motionCache.has(as)) motionCache.set(as, motion(as));
  return motionCache.get(as);
}

const Button = forwardRef(function Button(
  { as = 'button', variant = 'primary', size = 'md', className, loading, disabled, children, ...props },
  ref
) {
  const Comp = resolveMotion(as);
  return (
    <Comp
      ref={ref}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-150',
        'disabled:opacity-40 disabled:pointer-events-none select-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </Comp>
  );
});

export default Button;
