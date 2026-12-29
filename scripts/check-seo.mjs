import { readFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import { yuleEssay, yulePath } from '../src/yule-essay.js';
import { yuleLadsEssay, yuleLadsPath } from '../src/yule-lads-essay.js';
import { yuleLadProfiles, yuleLadPath } from '../src/yule-lad-profiles.js';

const dist = new URL('../dist/', import.meta.url);
const root = new URL('../', import.meta.url);
const base = 'https://norsenomad.com';
const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');
const routes = [...sitemap.matchAll(/<loc>(https:\/\/norsenomad\.com[^<]+)<\/loc>/g)]
  .map(m => m[1].slice(base.length));

function check(condition, message) {
  if (!condition) throw Error('SEO check failed: ' + message);
}
check(routes.includes('/') && routes.includes('/rune-reference'), 'sitemap missing homepage or rune reference');
check(routes.includes(yulePath), 'Yule article missing from sitemap');
check(routes.includes(yuleLadsPath), 'Yule Lads article missing from sitemap');
for(const profile of yuleLadProfiles){check(routes.includes(yuleLadPath(profile)), 'Missing Yule Lad profile: '+profile.slug);await access(new URL('public'+profile.cover.src,root));}
check(new Set(routes).size === routes.length, 'duplicate sitemap URLs');

for (const route of [...routes, '/search', '/thanks']) {
  const file = route === '/' ? 'index.html' : route === '/rune-reference' ? 'rune-reference.html' : route.slice(1) + '.html';
  let html;
  try { html = await readFile(new URL(file, dist), 'utf8'); }
  catch { throw Error('Missing prerendered page for ' + route + ': ' + file); }


  // Check that representative article text actually exists in the initial HTML.
  const readerChecks = {
    '/blog/what-does-odins-allfather-title-mean':'Odin has a father.',
    '/blog/yule-lad-sheep-cote-clod':'Stekkjastaur wants the milk',
    '/newsletter/the-boat-has-no-crew':'At dawn, you find a small boat',
    '/living-traditions':'Ásatrú: What It Means to Be a Heathen Today',
    '/blog/was-odin-really-santa-claus':'data-static-reader'
  };
  if (readerChecks[route]) check(html.includes('data-static-reader') && html.includes(readerChecks[route]), 'Missing readable original HTML for '+route);
  const profile=yuleLadProfiles.find(p=>yuleLadPath(p)===route);
  if(profile) check(html.includes('"datePublished":"'+profile.date+'"') && html.includes(profile.cover.src), 'Yule Lad date or share image missing: '+profile.slug);
  if (route === yuleLadsPath) check(html.includes('"datePublished":"'+yuleLadsEssay.date+'"') && html.includes(yuleLadsEssay.cover.src), 'Yule Lads date or share image missing');
  if (route === yulePath) check(html.includes('"datePublished":"'+yuleEssay.date+'"') && html.includes('og:image'), 'Yule date or share image missing');
  const url = base + route;
  const canonicals = [...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/gi)];
  check(canonicals.length === 1, route + ' needs exactly one canonical');
  check(canonicals[0][0].includes('href="' + url + '"'), route + ' canonical mismatch');
  check(/<title>[^<]+<\/title>/i.test(html), route + ' missing title');
  check(/<meta name="description" content="[^"]+"/i.test(html), route + ' missing description');
  if (route !== '/rune-reference') {
    check(html.includes('<meta property="og:url" content="' + url + '">'), route + ' Open Graph URL mismatch');
    check(html.includes('<meta name="robots" content="' + ((route === '/search' || route === '/thanks') ? 'noindex,follow' : 'index,follow') + '">'), route + ' robots mismatch');
    check(html.includes('<script type="application/ld+json" data-norse-schema>'), route + ' structured data missing');
  }
}

let redirectRules = '';
try { redirectRules = await readFile(new URL('_redirects', dist),'utf8'); } catch (error) { if(error.code!=='ENOENT') throw error; }
for(const rule of redirectRules.split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith('#'))){
  const [from,to,status,...extra] = rule.split(/\s+/);
  check(['/library','/library/'].includes(from) && to==='/books' && status==='301' && extra.length===0,
    'Only explicit legacy library redirects may be added; no catch-all or route override: '+rule);
}


const app = await readFile(join(root.pathname, 'src/main.jsx'), 'utf8');
check((app.match(/https:\/\/www\.instagram\.com\/norsenomadviking\//g) || []).length >= 2, 'Instagram must appear in mobile menu and footer');
check(app.includes('<a href="/rune-reference">Free Rune Chart</a>'), 'rune chart link must be extensionless');
check(app.includes('href={youtubeUrl}') && app.includes('className="visual-lead" href={yuleLadsPath}'), 'YouTube or latest journal missing');
console.log('SEO checks passed: ' + routes.length + ' sitemap URLs; mobile and desktop Instagram links; canonical, Open Graph, schema, index status and Cloudflare routing.');
