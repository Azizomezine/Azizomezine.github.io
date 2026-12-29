import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fr, en } from '../src/content.js';
import * as diagrams from '../src/diagrams.js';
import { cv, head, page } from '../src/render.js';

const shape = (v) => Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

test('French and English have the same structure', () => assert.deepEqual(shape(fr), shape(en)));

// Every number a visitor reads as a claim. A new one has to be checked against the CV before it goes here.
const APPROVED = '1 2 3 3.1 4 5 6 7 8 10 12 40 47 50 53 70 75 81 87 88 89 92 100 866 1000 1300 1800 2400 7500 10000 94107 2020 2022 2023 2024 2025 2026 2027'.split(' ');
const read = (html) => html.replace(/<div class="panes"[\s\S]*?<div class="controls"|<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');

for (const t of [fr, en]) {
  const html = head(t) + page(t);
  test(`${t.lang}: no language level codes, no real phone number`, () => {
    const all = html + cv(t);
    assert.doesNotMatch(all, /\b[ABC][12]\b|\+\d[\d\s().-]{7,}/);
    // The demo may only show numbers that Arcep keeps for fiction.
    for (const [number] of all.matchAll(/(?:\d\d[\s.]){4}\d\d/g)) assert.match(number, /^(01.99.00|02.61.91|03.53.01|04.65.71|05.36.49|06.39.98)/);
  });
  test(`${t.lang}: nothing the security policy would block`, () => assert.doesNotMatch(html, /\sstyle=|\son\w+=|<script(?![^>]*\ssrc=)|data:image/));
  test(`${t.lang}: every number was checked`, () => {
    for (const [number] of read(page(t)).matchAll(/(?<![\p{L}\d-])\d+(?:[\s,.]\d+)*(?![\p{L}\d])/gu)) assert.ok(APPROVED.includes(number.replace(/[\s,]/g, '')), number);
  });
  test(`${t.lang}: the first places add up`, () => assert.equal(t.background.awardList.filter((prize) => /^1(re|st) place/.test(prize[2])).length, t.results.first[0]));
  test(`${t.lang}: no missing values`, () => assert.doesNotMatch(html, /undefined|\[object|NaN/));
  test(`${t.lang}: every diagram step follows a drawn line`, () => {
    for (const d of Object.values(diagrams[t.lang]).filter((x) => x.edges)) {
      const edges = d.edges.split(' '), ids = d.nodes.map((n) => n[0]);
      for (const e of edges) for (const id of e.split('>')) assert.ok(ids.includes(id), e);
      for (const [, hops] of d.scenes) for (const [route] of hops) for (const e of route.split(' ')) assert.ok(edges.includes(e) || edges.includes(e.split('>').reverse().join('>')), e);
    }
  });
  test(`${t.lang}: local files and anchors exist`, () => {
    for (const [, url] of html.matchAll(/(?:src|href|srcset)="([^"]+)"/g)) {
      if (url.startsWith('#')) assert.ok(html.includes(`id="${url.slice(1)}"`), url);
      else if (/^\/.+\.\w+$/.test(url)) assert.ok(existsSync('public' + url), url);
      else assert.match(url, /^(https:|mailto:|\/(en\/)?$)/);
    }
  });
}
