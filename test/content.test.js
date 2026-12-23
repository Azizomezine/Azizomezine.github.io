import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fr, en } from '../src/content.js';
import * as diagrams from '../src/diagrams.js';
import { cv, head, page } from '../src/render.js';

const shape = (v) => Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

test('French and English have the same structure', () => assert.deepEqual(shape(fr), shape(en)));

for (const t of [fr, en]) {
  const html = head(t) + page(t);
  test(`${t.lang}: no language level codes, no phone number`, () => assert.doesNotMatch(html + cv(t), /\b[ABC][12]\b|(\d\d ){4}\d\d/));
  test(`${t.lang}: no missing values`, () => assert.doesNotMatch(html, /undefined|\[object|NaN/));
  test(`${t.lang}: every diagram step follows a drawn line`, () => {
    for (const d of Object.values(diagrams[t.lang]).filter((x) => x.edges)) {
      const edges = d.edges.split(' '), ids = d.nodes.map((n) => n[0]);
      for (const e of edges) for (const id of e.split('>')) assert.ok(ids.includes(id), e);
      for (const [, hops] of d.scenes) for (const [route] of hops) for (const e of route.split(' ')) assert.ok(edges.includes(e) || edges.includes(e.split('>').reverse().join('>')), e);
    }
  });
  test(`${t.lang}: local files and anchors exist`, () => {
    for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (url.startsWith('#')) assert.ok(html.includes(`id="${url.slice(1)}"`), url);
      else if (/^\/.+\.\w+$/.test(url)) assert.ok(existsSync('public' + url), url);
      else assert.match(url, /^(https:|mailto:|\/(en\/)?$)/);
    }
  });
}
