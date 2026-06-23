import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, animate } from 'framer-motion';

/**
 * Animated number that counts up from 0 → `value` when scrolled into view.
 * Respects reduced-motion (jumps to final value).
 */
export default function Counter({ value = 0, duration = 1.4, suffix = '', prefix = '', className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const mv = useMotionValue(0);

  useEffect(() => {
    if (!inView) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      if (ref.current) ref.current.textContent = prefix + value.toLocaleString('en-IN') + suffix;
      return undefined;
    }
    const controls = animate(mv, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = prefix + Math.round(v).toLocaleString('en-IN') + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, duration, suffix, prefix, mv]);

  return <span ref={ref} className={className}>{prefix}0{suffix}</span>;
}
