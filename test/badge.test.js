import assert from 'node:assert/strict';
import { test } from 'node:test';
import { swing } from '../src/badge.js';

test('the badge swings past the middle, then comes to rest', () => {
  for (const dt of [1 / 144, 1 / 60, 0.03]) {
    let state = { angle: 38, speed: 0 }, lowest = 0;
    for (let time = 0; time < 8; time += dt) { state = swing(state, dt); lowest = Math.min(lowest, state.angle); }
    assert.ok(lowest < -10 && lowest > -38, `${lowest}`);
    assert.ok(Math.abs(state.angle) < 0.05, `${state.angle}`);
  }
});
