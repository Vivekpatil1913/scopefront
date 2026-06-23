import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

/** Surface card. `hover` adds the lift interaction; `as motion` when interactive. */
export function Card({ className, hover, children, ...props }) {
  const Comp = hover ? motion.div : 'div';
  const motionProps = hover
    ? { whileHover: { y: -6 }, transition: { type: 'spring', stiffness: 300, damping: 22 } }
    : {};
  return (
    <Comp
      className={cn(
        'rounded-md border border-slate-200 bg-white shadow-e1',
        'dark:border-ink-line dark:bg-ink-surface',
        hover && 'hover:shadow-e2 hover:border-primary-200',
        className
      )}
      {...motionProps}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function Panel({ className, children, ...props }) {
  return (
    <div className={cn('rounded-md border border-slate-200 bg-white shadow-e1 dark:border-ink-line dark:bg-ink-surface', className)} {...props}>
      {children}
    </div>
  );
}

export function PanelHead({ className, children }) {
  return (
    <div className={cn('flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-ink-line', className)}>
      {children}
    </div>
  );
}

export function PanelBody({ className, children }) {
  return <div className={cn('p-5', className)}>{children}</div>;
}
