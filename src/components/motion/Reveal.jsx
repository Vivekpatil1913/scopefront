import { motion } from 'framer-motion';

/**
 * Scroll-reveal wrapper. Fades + slides up once when it enters the viewport.
 * Use `delay` for manual offset, or wrap children in <Stagger> for auto-stagger.
 */
export function Reveal({ children, delay = 0, y = 18, className, as = 'div' }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </Comp>
  );
}

const containerV = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const itemV = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

/** Staggered group — wrap items with <StaggerItem>. */
export function Stagger({ children, className }) {
  return (
    <motion.div className={className} variants={containerV} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }) {
  return <motion.div className={className} variants={itemV}>{children}</motion.div>;
}
