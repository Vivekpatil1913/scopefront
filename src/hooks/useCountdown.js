import { useEffect, useState } from 'react';

/**
 * Live countdown to a target date. Returns { d, h, m, s, done }.
 * Ticks every second; cleans up on unmount.
 */
export function useCountdown(target) {
  const targetMs = target ? new Date(target).getTime() : 0;
  const compute = () => {
    const diff = Math.max(0, targetMs - Date.now());
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff / 3600000) % 24),
      m: Math.floor((diff / 60000) % 60),
      s: Math.floor((diff / 1000) % 60),
      done: diff <= 0,
    };
  };
  const [t, setT] = useState(compute);

  useEffect(() => {
    setT(compute());
    const id = setInterval(() => setT(compute()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetMs]);

  return t;
}
