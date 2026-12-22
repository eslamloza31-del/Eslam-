export interface PointerCoord {
  x: number;
  y: number;
}

export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface TiltAngles {
  rotateX: number;
  rotateY: number;
}

export interface CardTiltState extends TiltAngles {
  sheenX: number;
  sheenY: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function normalizePointer(
  clientX: number,
  clientY: number,
  rect: RectBounds,
): PointerCoord {
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }
  const relX = (clientX - rect.left) / rect.width;
  const relY = (clientY - rect.top) / rect.height;
  return {
    x: clamp(relX * 2 - 1, -1, 1),
    y: clamp(relY * 2 - 1, -1, 1),
  };
}

export function computeHeroTilt(
  pointer: PointerCoord,
  maxDeg = 6,
  reducedMotion = false,
): TiltAngles {
  if (reducedMotion) {
    return { rotateX: 0, rotateY: 0 };
  }
  const nx = clamp(pointer.x, -1, 1);
  const ny = clamp(pointer.y, -1, 1);
  return {
    rotateX: Number((-ny * maxDeg).toFixed(3)) || 0,
    rotateY: Number((nx * maxDeg).toFixed(3)) || 0,
  };
}

export function computeParallaxOffset(
  scrollY: number,
  factor: number,
  maxPx = 120,
  reducedMotion = false,
): number {
  if (reducedMotion) return 0;
  const safeScroll = Math.max(0, scrollY);
  return Number(clamp(safeScroll * factor, -maxPx, maxPx).toFixed(2)) || 0;
}

export function computeCardTilt(
  pointer: PointerCoord,
  maxDeg = 5,
  reducedMotion = false,
): CardTiltState {
  if (reducedMotion) {
    return { rotateX: 0, rotateY: 0, sheenX: 50, sheenY: 50 };
  }
  const nx = clamp(pointer.x, -1, 1);
  const ny = clamp(pointer.y, -1, 1);
  return {
    rotateX: Number((-ny * maxDeg).toFixed(3)) || 0,
    rotateY: Number((nx * maxDeg).toFixed(3)) || 0,
    sheenX: Number(((nx + 1) * 50).toFixed(1)),
    sheenY: Number(((ny + 1) * 50).toFixed(1)),
  };
}
