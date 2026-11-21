'use client';

import { animate } from 'motion/react';
import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/hooks/usePrefersReducedMotion';

interface StatsCounterProps {
  value: number;
  durationSeconds?: number;
}

export default function StatsCounter({ value, durationSeconds = 1.4 }: StatsCounterProps) {
  const reduce = usePrefersReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduce) return;
    const controls = animate(0, value, {
      duration: durationSeconds,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
  }, [value, durationSeconds, reduce]);

  return (
    <>
      <span aria-hidden="true" style={{ fontVariantNumeric: 'tabular-nums' }}>
        {reduce ? value : display}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
