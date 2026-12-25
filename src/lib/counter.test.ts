import test from 'node:test';
import assert from 'node:assert/strict';
import {
  easeOutCubic,
  formatCounterValue,
  interpolateCounter,
} from './counter';

test('easeOutCubic clamps bounds and handles NaN cleanly', () => {
  assert.equal(easeOutCubic(-1), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(2), 1);
  assert.equal(easeOutCubic(Number.NaN), 0);
  assert.ok(easeOutCubic(0.5) > 0.5);
});

test('interpolateCounter eases monotonically and bypasses animation under reduced motion', () => {
  assert.equal(interpolateCounter(103, 0, false), 0);
  assert.equal(interpolateCounter(103, 1, false), 103);
  const mid = interpolateCounter(103, 0.5, false);
  assert.ok(mid > 50 && mid < 103);
  assert.equal(interpolateCounter(103, 0, true), 103);
  assert.equal(interpolateCounter(41, 0.25, true), 41);
});

test('formatCounterValue formats prefixes and suffixes accurately', () => {
  assert.equal(formatCounterValue(103, '~', 'K'), '~103K');
  assert.equal(formatCounterValue(11, '', 'M+'), '11M+');
  assert.equal(formatCounterValue(41, '~', 'K'), '~41K');
});
