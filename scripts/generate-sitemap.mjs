import { issues as dispatchIssues } from '../src/dispatch-issues.js';
import { livingTraditions } from '../src/living-traditions.js';
import { holidayStories } from '../src/holiday-stories.js';
import { archaeologyStories } from '../src/archaeology-stories.js';
import { freyjaCats } from '../src/freyja-cats.js';
import { odinJesusEssay } from '../src/odin-jesus-essay.js';
import { allfatherEssay } from '../src/allfather-essay.js';
import { yulePath } from '../src/yule-essay.js';
import { yuleLadsPath } from '../src/yule-lads-essay.js';
import { yuleLadProfiles, yuleLadPath } from '../src/yule-lad-profiles.js';
import { articles } from '../src/content.js';
import { ancestryArticles } from '../src/ancestry.js';
import { writeFile, mkdir } from 'node:fs/promises';

const base='https://norsenomad.com';
const folklorePaths=['/folklore',...['/folklore/draugr-restless-dead','/folklore/mara-night-rider','/folklore/nokken-water-spirit','/folklore/huldra-hidden-woman','/folklore/myling-unquiet-child','/folklore/trolls-beyond-the-firelight']];
const blogPaths=[...[...archaeologyStories,...livingTraditions,...holidayStories].map(a=>'/blog/'+a.slug),yuleLadsPath,...yuleLadProfiles.map(yuleLadPath),yulePath,'/blog/' + allfatherEssay.slug,'/blog/' + freyjaCats.slug,'/blog/' + odinJesusEssay.slug,'/blog/who-were-the-vikings','/blog/runes-are-writing','/blog/nine-worlds','/blog/vinland'];
const mythFactPaths=['/myth-vs-fact',...['/myth-vs-fact/horned-helmets','/myth-vs-fact/everyone-was-a-viking','/myth-vs-fact/valhalla-was-viking-heaven','/myth-vs-fact/berserkers-were-invincible','/myth-vs-fact/blood-eagle','/myth-vs-fact/runes-were-mainly-magic','/myth-vs-fact/shieldmaidens-were-common-armies','/myth-vs-fact/vikings-were-dirty','/myth-vs-fact/vikings-only-raided','/myth-vs-fact/one-viking-nation','/myth-vs-fact/fixed-nine-worlds-map','/myth-vs-fact/loki-was-the-norse-devil']];
import {projectRoutes} from '../src/project-pages-data.js';
const staticPaths=['/newsletter',...dispatchIssues.map(issue=>issue.path),...projectRoutes.map(r=>r.path),'/living-traditions','/discoveries','/glossary','/oath-and-thorn','/social','/media','/discoveries/morstad-hoard','/rune-reference','/viking-world','/','/quiz','/choose-your-fate','/story-hall','/story-hall/the-third-oar','/story-hall/the-mound-that-breathed','/story-hall/the-woman-in-the-fog','/timeline','/atlas','/names','/submissions','/explore','/ancestry','/mythology','/history','/runes','/sagas','/translator','/books','/books/best-norse-mythology-books-for-beginners','/books/advanced-norse-mythology-books','/books/best-books-on-runes','/books/best-saga-translations','/books/best-viking-age-history-books','/books/reviews','/blog','/shop','/shop-by-design','/valhalla','/about','/hire-me','/portfolio','/contact','/sources','/privacy','/terms'];
const articlePaths=articles.map(a=>`/${a.category}/${a.slug}`);
const ancestryPaths=ancestryArticles.map(a=>`/ancestry/${a.slug}`);
const paths=[...staticPaths,...blogPaths,...folklorePaths,...mythFactPaths,...articlePaths,...ancestryPaths];
const xml=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p=>`  <url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
await mkdir(new URL('../public/',import.meta.url),{recursive:true});
await writeFile(new URL('../public/sitemap.xml',import.meta.url),xml,'utf8');
console.log(`Generated sitemap with ${paths.length} URLs.`);



const escapeXml = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const entries = dispatchIssues.map(issue => {
  const url=base+issue.path;
  return `<item><title>${escapeXml(issue.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(issue.date).toUTCString()}</pubDate><description>${escapeXml(issue.description)}</description></item>`;
});
const feed=`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>The Raven’s Dispatch</title><link>${base}/newsletter</link>
<atom:link href="${base}/newsletter/feed.xml" rel="self" type="application/rss+xml"/>
<description>Illustrated letters on Norse mythology, history and stories by Erin James Carney.</description>
<language>en-US</language>
${entries.join('\n')}
</channel></rss>
`;
await mkdir(new URL('../public/newsletter/',import.meta.url),{recursive:true});
await writeFile(new URL('../public/newsletter/feed.xml',import.meta.url),feed,'utf8');
