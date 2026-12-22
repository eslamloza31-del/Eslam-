import { useEffect, useRef, useState } from 'react';
import { formatCounterValue, interpolateCounter } from '../lib/counter';
import { useReducedMotion } from '../hooks/useMotionPreferences';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  active: boolean;
  durationMs?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  active,
  durationMs = 1150,
  className = '',
}: AnimatedCounterProps) {
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(reducedMotion ? target : 0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(target);
      hasAnimatedRef.current = true;
      return;
    }

    if (!active || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      setDisplayValue(interpolateCounter(target, progress, false));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, target, durationMs, reducedMotion]);

  return (
    <span dir="ltr" className={`tabular-nums ${className}`}>
      {formatCounterValue(displayValue, prefix, suffix)}
    </span>
  );
}
