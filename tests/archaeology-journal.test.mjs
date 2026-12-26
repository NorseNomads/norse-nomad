import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { archaeologyStories } from '../src/archaeology-stories.js';

test('Ulfberht journal story has a real cover, sources and route', () => {
  const article = archaeologyStories.find(a => a.slug === 'viking-age-ulfberht-sword-imitation-finland');
  assert.ok(article);
  assert.equal(article.category, 'ARCHAEOLOGY');
  assert.ok(article.sections.length >= 4);
  assert.ok(article.refs.every(([label, href])=>label && href.startsWith('https://')));
  assert.match(article.cover.credit, /not the actual/);
  assert.ok(existsSync(new URL('../public'+article.cover.src, import.meta.url)));
  const image = readFileSync(new URL('../public'+article.cover.src, import.meta.url));
  assert.equal(image.toString('ascii', 8, 12), 'WEBP');
  const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  assert.ok(sitemap.includes('/blog/'+article.slug+'</loc>'));
});
