import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeCardTilt,
  computeHeroTilt,
  computeParallaxOffset,
  normalizePointer,
} from './motion3d';

test('clamp constrains values within bounds and guards NaN', () => {
  assert.equal(clamp(5, -1, 1), 1);
  assert.equal(clamp(-4, -1, 1), -1);
  assert.equal(clamp(0.25, -1, 1), 0.25);
  assert.equal(clamp(Number.NaN, 0, 10), 0);
});

test('normalizePointer maps viewport rect coordinates into [-1, 1]', () => {
  const rect = { left: 100, top: 200, width: 400, height: 200 };
  assert.deepEqual(normalizePointer(300, 300, rect), { x: 0, y: 0 });
  assert.deepEqual(normalizePointer(100, 200, rect), { x: -1, y: -1 });
  assert.deepEqual(normalizePointer(500, 400, rect), { x: 1, y: 1 });
  assert.deepEqual(normalizePointer(999, -50, rect), { x: 1, y: -1 });
  assert.deepEqual(normalizePointer(100, 100, { left: 0, top: 0, width: 0, height: 0 }), {
    x: 0,
    y: 0,
  });
});

test('computeHeroTilt produces opposing rotateX and neutralizes under reduced motion', () => {
  assert.deepEqual(computeHeroTilt({ x: 1, y: -1 }, 6, false), {
    rotateX: 6,
    rotateY: 6,
  });
  assert.deepEqual(computeHeroTilt({ x: -1, y: 1 }, 6, false), {
    rotateX: -6,
    rotateY: -6,
  });
  assert.deepEqual(computeHeroTilt({ x: 0.8, y: -0.5 }, 6, true), {
    rotateX: 0,
    rotateY: 0,
  });
});

test('computeParallaxOffset clamps depth shift and disables under reduced motion', () => {
  assert.equal(computeParallaxOffset(200, 0.15, 120, false), 30);
  assert.equal(computeParallaxOffset(2000, 0.15, 120, false), 120);
  assert.equal(computeParallaxOffset(-50, 0.2, 120, false), 0);
  assert.equal(computeParallaxOffset(400, 0.2, 120, true), 0);
});

test('computeCardTilt computes specular sheen percent and respects reduced motion', () => {
  assert.deepEqual(computeCardTilt({ x: 0, y: 0 }, 5, false), {
    rotateX: 0,
    rotateY: 0,
    sheenX: 50,
    sheenY: 50,
  });
  assert.deepEqual(computeCardTilt({ x: 1, y: -1 }, 4, false), {
    rotateX: 4,
    rotateY: 4,
    sheenX: 100,
    sheenY: 0,
  });
  assert.deepEqual(computeCardTilt({ x: 1, y: -1 }, 4, true), {
    rotateX: 0,
    rotateY: 0,
    sheenX: 50,
    sheenY: 50,
  });
});
