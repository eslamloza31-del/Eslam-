export function easeOutCubic(progress: number): number {
  const t = Math.min(1, Math.max(0, Number.isNaN(progress) ? 0 : progress));
  return 1 - (1 - t) ** 3;
}

export function interpolateCounter(
  target: number,
  progress: number,
  reducedMotion = false,
): number {
  if (reducedMotion || progress >= 1) return target;
  if (progress <= 0) return 0;
  return Math.round(target * easeOutCubic(progress));
}

export function formatCounterValue(
  value: number,
  prefix = '',
  suffix = '',
): string {
  return `${prefix}${value}${suffix}`;
}
