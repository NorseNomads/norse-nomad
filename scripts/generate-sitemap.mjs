import { articles } from '../src/content.js';
import { ancestryArticles } from '../src/ancestry.js';
import { writeFile, mkdir } from 'node:fs/promises';

const base='https://norsenomad.com';
const staticPaths=['/','/explore','/ancestry','/mythology','/history','/runes','/sagas','/translator','/books','/books/best-norse-mythology-books-for-beginners','/books/advanced-norse-mythology-books','/books/best-books-on-runes','/books/best-saga-translations','/books/best-viking-age-history-books','/blog','/shop','/about','/contact','/thanks','/sources','/privacy','/terms'];
const articlePaths=articles.map(a=>`/${a.category}/${a.slug}`);
const ancestryPaths=ancestryArticles.map(a=>`/ancestry/${a.slug}`);
const paths=[...staticPaths,...articlePaths,...ancestryPaths];
const today=new Date().toISOString().slice(0,10);
const xml=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p=>`  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`;
await mkdir(new URL('../public/',import.meta.url),{recursive:true});
await writeFile(new URL('../public/sitemap.xml',import.meta.url),xml,'utf8');
console.log(`Generated sitemap with ${paths.length} URLs.`);
