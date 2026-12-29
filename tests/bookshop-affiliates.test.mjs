import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/main.jsx', import.meta.url), 'utf8');
const start = source.indexOf('const bookshopStore=');
const end = source.indexOf('\n', source.indexOf('function HistoryBooks()', start));
const section = source.slice(start, end);

test('reading guides and reviews use only Bookshop affiliate purchase links', () => {
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(section, /amazon/i);
  assert.match(section, /https:\/\/bookshop\.org\/shop\/norsenomad/);
  const records = section.match(/\{title:/g);
  const links = [...section.matchAll(/bookshop:(bookshopStore|'https:\/\/bookshop\.org\/a\/133783\/(\d{13})')/g)];
  assert.ok(records.length >= 26);
  assert.equal(links.length, records.length);
  for (const [, , isbn] of links) {
    if (!isbn) continue;
    const sum = [...isbn].reduce((n, digit, i) => n + Number(digit) * (i % 2 ? 3 : 1), 0);
    assert.equal(sum % 10, 0, 'Invalid ISBN: ' + isbn);
  }
});

test('affiliate purchase buttons are disclosed and fallback does not imply a specific listing', () => {
  assert.match(section, /rel="sponsored noopener noreferrer"/);
  assert.match(section, /This specific edition has not been verified/);
  assert.match(section, /may earn a commission from qualifying Bookshop\.org purchases/);
});
