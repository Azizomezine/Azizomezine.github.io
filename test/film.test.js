import assert from 'node:assert/strict';
import { test } from 'node:test';
import { frameAt, nearest, order } from '../src/film.js';

for (const n of [236, 118]) {
  test(`${n} pictures: each one is loaded exactly once`, () => assert.deepEqual([...order(n)].sort((a, b) => a - b), Array.from({ length: n }, (_, i) => i)));
  test(`${n} pictures: the first 15 are spread over the whole film`, () => {
    const first = order(n).slice(0, 15).sort((a, b) => a - b), gaps = first.map((i, k) => (first[k + 1] ?? n) - i);
    assert.equal(first[0], 0);
    assert.ok(Math.max(...gaps) <= 16, `largest gap ${Math.max(...gaps)}`);
  });
  test(`${n} pictures: the scroll goes from the first to the last`, () => {
    assert.equal(frameAt(0, n), 0);
    assert.equal(frameAt(1, n), n - 1);
    assert.equal(frameAt(1.2, n), n - 1);
    assert.equal(frameAt(-0.1, n), 0);
  });
}
test('the closest ready picture is drawn', () => {
  assert.equal(nearest([0, 16, 32], 18), 16);
  assert.equal(nearest([0, 16, 32], 200), 32);
  assert.equal(nearest([], 5), -1);
});
