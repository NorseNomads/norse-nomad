import { staticReader } from './static-reader.mjs';
import { issues as dispatchIssues } from '../src/dispatch-issues.js';
import { projectRoutes, magicProject } from '../src/project-pages-data.js';
import { designTitle, designDescription } from '../src/shop-designs.js';
import { livingTraditions, livingTitle, livingSummary } from '../src/living-traditions.js';
import { holidayStories } from '../src/holiday-stories.js';
import { archaeologyStories } from '../src/archaeology-stories.js';
import { freyjaCats } from '../src/freyja-cats.js';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { odinJesusEssay } from '../src/odin-jesus-essay.js';
import { allfatherEssay } from '../src/allfather-essay.js';
import { yuleEssay, yulePath } from '../src/yule-essay.js';
import { yuleLadsEssay, yuleLadsPath } from '../src/yule-lads-essay.js';
import { yuleLadProfiles, yuleLadPath } from '../src/yule-lad-profiles.js';
import { articles } from '../src/content.js';
import { ancestryArticles } from '../src/ancestry.js';

/**
 * Vite builds one React entry point. Cloudflare Pages can serve individual
 * /path routes directly from dist/path.html, without changing client routing.
 * This adds crawlable, path-specific metadata to the *initial HTML*.
 */
const base = 'https://norsenomad.com';
const dist = new URL('../dist/', import.meta.url);
const homeHtml = await readFile(new URL('index.html', dist), 'utf8');
const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');

const pages = {
  '/newsletter': ['The Raven’s Dispatch','Read Erin James Carney’s illustrated letters about Norse myths, history and interactive stories.'],
  ...Object.fromEntries(dispatchIssues.map(issue=>[issue.path,[issue.title,issue.description]])),
  '/living-traditions': [livingTitle,livingSummary],
  ...Object.fromEntries([...archaeologyStories,...livingTraditions,...holidayStories].map(a=>['/blog/'+a.slug,[a.title,a.summary]])),
  [yuleLadsPath]: [yuleLadsEssay.title, yuleLadsEssay.summary],
  ...Object.fromEntries(yuleLadProfiles.map(p=>[yuleLadPath(p),[p.title,p.summary]])),
  [yulePath]: [yuleEssay.title, yuleEssay.summary],
  ['/blog/' + allfatherEssay.slug]: [allfatherEssay.title, allfatherEssay.summary],
  ['/blog/' + freyjaCats.slug]: [freyjaCats.title, freyjaCats.summary],
  ['/blog/' + odinJesusEssay.slug]: [odinJesusEssay.title, odinJesusEssay.summary],
  '/discoveries': ['Latest Discoveries', 'Archaeological discoveries, real museum photographs, and the people behind the finds.'],
  '/glossary': ['Norse Glossary', 'Plain-language definitions of Norse terms, runic writing, and archaeological vocabulary.'],
  '/oath-and-thorn': ['Oath & Thorn', 'Explore Erin Carney’s Norse-inspired tabletop roleplaying game and find the free playtest.'],
  '/social': ['Social & YouTube', 'Find the latest Norse Nomad stories, all thirteen Yule Lads, the 2027 calendar, tools, gifts and our free newsletter.'],
  '/': ['Norse Nomad — Myth • History • Runes • Sagas', 'Explore Norse mythology, Viking-Age history, runes, sagas, language, archaeology, and the evidence behind the stories.'],
  '/viking-world': ['The Living Viking World — Skeldvik', 'Build and grow a Viking-inspired settlement, make meaningful choices, explore the fjord, and uncover a hidden mystery.'],
  '/mythology': ['Norse Mythology — Gods, Monsters, Magic & Ragnarök', 'Explore Norse gods, giants, dwarfs, monsters, magic, the afterlife, Yggdrasil, and Ragnarök.'],
  '/history': ['Viking-Age History — Ships, Raiders, Trade & Daily Life', 'Explore Viking ships, raiders, trade, settlements, warfare, burials, daily life, Dublin, Vinland, and Norse-Gaels.'],
  '/runes': ['Runes — Futhark, Inscriptions, Magic & Writing', 'Explore Elder and Younger Futhark, runestones, inscriptions, runic graffiti, amulets, bind runes, and historical rune magic.'],
  '/sagas': ['Norse Sagas — Feuds, Heroes, Hauntings & Eddas', 'Explore Icelandic sagas, legendary sagas, the Eddas, kings, outlaws, hauntings, heroes, and Atlantic voyages.'],
  '/ancestry': ['Ancestry & DNA', 'Explore Norse and Norse-Gaelic ancestry, DNA limits, settlement history, surnames, and evidence-based genealogy.'],
  '/explore': ['Explore the Norse World', 'Browse mythology, history, runes, sagas, ancestry, folklore, stories, tools, and more.'],
  '/search': ['Search Norse Nomad', 'Search mythology, Viking-Age history, runes, sagas, folklore, ancestry, and books.'],
  '/thanks': ['Message Sent', 'Your message has been sent to Norse Nomad.'],
  '/submissions': ['Community Submissions', 'Submit original Norse-inspired fiction, poetry, artwork, essays, sources, and ideas for review.'],
  '/names': ['Norse Name Explorer', 'Browse attested Old Norse names, their historical elements, and short notes.'],
  '/media': ['Media Gallery', 'Browse Norse Nomad’s illustrated stories, films, rune charts, historical photographs, and original artwork.'],
  '/atlas': ['Places & Atlas — The Norse World', 'Explore Viking-Age ports, settlements, islands, routes, and archaeological crossroads.'],
  '/story-hall': ['The Story Hall — Original Norse-Inspired Fiction', 'Original Norse-inspired horror, legend, and historical fiction, clearly separated from the factual archive.'],
  '/timeline': ['Viking Age Timeline', 'A visual timeline of major Viking-Age raids, settlements, kingdoms, trade, and Atlantic expansion.'],
  '/quiz': ['Which Norse Figure Are You?', 'Take a short Norse mythology personality quiz for fun.'],
  '/choose-your-fate': ['Choose Your Fate — Norse-Inspired Interactive Story', 'Play a branching Norse-inspired horror story involving a strange boat, a burial mound, and the restless dead.'],
  '/folklore': ['Dark Nordic Folklore — Ghosts, Water Spirits & Hidden Beings', 'Explore draugar, mara, nøkken, huldra, myling, trolls, and eerie Nordic folklore.'],
  '/myth-vs-fact': ['Myth vs Fact — Viking & Norse Misconceptions', 'Horned helmets, Valhalla, berserkers, the blood eagle, rune magic, and other Viking myths examined against evidence.'],
  '/translator': ['Free Old Norse Translator & Rune Converter', 'Look up English and Old Norse words in a free historical dictionary, or convert letters into Elder and Younger Futhark runes. Not a sentence translator.'],
  '/books': ['Books & Reading', 'Norse mythology books, Viking history, rune studies, saga translations, and reading recommendations.'],
  '/books/reviews': ['Norse Book Reviews', 'Reviews of Norse mythology, Viking history, rune, and saga books with strengths and weaknesses.'],
  '/books/best-norse-mythology-books-for-beginners': ['Best Norse Mythology Books for Beginners', 'Approachable Norse mythology books for stories, reference, and source translations.'],
  '/books/advanced-norse-mythology-books': ['Advanced Norse Mythology Books', 'Serious books on Norse religion, cosmology, sources, archaeology, and medieval society.'],
  '/books/best-books-on-runes': ['Best Books on Runes', 'Evidence-based books on runes, inscriptions, runology, and historical rune magic.'],
  '/books/best-saga-translations': ['Best Saga Translations', 'Readable and respected Norse saga translations for beginners and returning readers.'],
  '/books/best-viking-age-history-books': ['Best Viking-Age History Books', 'Books on Viking-Age history, archaeology, society, trade, law, and migration.'],
  '/blog': ['Journal', 'Illustrated features, essays, and source notes from Norse Nomad.'],
  ...Object.fromEntries(projectRoutes.map(r=>[r.path,[r.title,r.summary]])),
  '/valhalla': ['See You in Valhalla', 'Shop the shirt Magnus wears in the Ragnarök ad, plus the matching hoodie and black and white coffee mugs from Norse Nomad.'],
  '/shop-by-design': [designTitle, designDescription],
  '/shop': ['Norse Nomad Shop', 'Shop Norse Nomad digital downloads, rune guides, shirts, mugs, posters, and printed gifts.'],
  '/about': ['About Norse Nomad', 'Learn why Norse Nomad exists and its approach to Norse history, mythology, and evidence.'],
  '/portfolio': ['Hire Erin Carney — Design & Creative Portfolio', 'Explore Erin Carney’s thumbnails, social graphics, books, tabletop RPG, and digital products. View the creative portfolio and get in touch about a design project.'],
  '/hire-me': ['Hire Erin Carney — Design & Creative Portfolio', 'Explore Erin Carney’s thumbnails, social graphics, books, tabletop RPG, and digital products. View the creative portfolio and get in touch about a design project.'],
  '/contact': ['Contact Norse Nomad', 'Contact Norse Nomad with questions, corrections, collaborations, and source suggestions.'],
  '/sources': ['Source Standard', 'How Norse Nomad separates archaeology, inscriptions, medieval texts, folklore, and scholarship.'],
  '/privacy': ['Privacy Policy', 'How Norse Nomad handles visitor information, contact forms, and community submissions.'],
  '/terms': ['Terms of Use', 'Basic terms for using Norse Nomad and its educational tools.'],
  '/blog/who-were-the-vikings': ['Who Were the Vikings?', 'Explore who Viking-Age Scandinavians were and what the historical evidence shows.'],
  '/blog/runes-are-writing': ['Runes Are Writing', 'What runic inscriptions tell us about writing and language in the Norse world.'],
  '/blog/nine-worlds': ['The Nine Worlds', 'Explore the Nine Worlds of Norse cosmology and the sources behind them.'],
  '/blog/vinland': ['Vinland and the Norse Atlantic', 'Explore Norse voyages westward and the archaeology of Vinland.']
};

const articleLookup = new Map(articles.map(a => ['/' + a.category + '/' + a.slug, a]));
const ancestryLookup = new Map(ancestryArticles.map(a => ['/ancestry/' + a.slug, a]));
const humanTitle = segment => segment.split('-').map(s => s ? s[0].toUpperCase() + s.slice(1) : '').join(' ');
const isArticle = path => /^\/(mythology|history|runes|sagas|ancestry|blog|folklore|myth-vs-fact|story-hall|books)\//.test(path);
const blogLookup = new Map([...archaeologyStories,...livingTraditions,...holidayStories,...yuleLadProfiles,yuleLadsEssay,yuleEssay,allfatherEssay,odinJesusEssay,freyjaCats].map(post => ['/blog/'+post.slug,post]));
const aliasArticles = {'/blog/who-were-the-vikings':'/history/who-was-a-viking','/blog/runes-are-writing':'/runes/how-runic-inscriptions-work','/blog/nine-worlds':'/mythology/yggdrasil-and-the-nine-worlds','/blog/vinland':'/history/greenland-vinland-and-the-west'};
const readerItems = new Map([...articleLookup,...ancestryLookup,...blogLookup]);
function directoryFor(path) {
  if(path==='/') return ['/mythology','/history','/runes','/sagas','/blog','/viking-world','/oath-and-thorn','/lost-magic','/newsletter'].filter(x=>pages[x]).map(href=>({href,title:pages[href][0],summary:pages[href][1]}));
  if(path==='/living-traditions') return livingTraditions.map(x=>({href:'/blog/'+x.slug,title:x.title,summary:x.summary}));
  if(path==='/newsletter') return dispatchIssues.map(x=>({href:x.path,title:x.title,summary:x.description}));
  if(['/mythology','/history','/runes','/sagas','/ancestry','/blog'].includes(path)) return [...readerItems].filter(([href])=>href.startsWith(path+'/')).map(([href,x])=>({href,title:x.title,summary:x.summary}));
  return [];
}
const blogCovers = new Map([...archaeologyStories,...livingTraditions,...holidayStories,...yuleLadProfiles, yuleLadsEssay, yuleEssay, allfatherEssay, odinJesusEssay, freyjaCats].map(post => ['/blog/' + post.slug, post.cover]));
const escapeHtml = value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function routeMetadata(path) {
  const a = articleLookup.get(path) || ancestryLookup.get(path);
  if (a) return [a.title, a.summary];
  if (pages[path]) return pages[path];
  const name = humanTitle(path.split('/').at(-1));
  const section = humanTitle(path.split('/')[1] || 'Norse');
  return [name, 'Explore ' + name + ' in Norse Nomad’s ' + section + ' collection, with stories, sources, and historical context.'];
}

function renderHtml(path) {
  const [title, description] = routeMetadata(path);
  const url = base + path;
  const edition = dispatchIssues.find(issue=>issue.path===path);
  const article = Boolean(edition) || isArticle(path);
  const dispatchCover = (path==='/newsletter'?dispatchIssues.at(-1):edition)?.blocks.find(b=>b.type==='image')?.image;
  const cover = path==='/valhalla' ? {src:'/valhalla-media/magnus.webp',alt:'Magnus reveals the See You in Valhalla shirt.'} :
    path===magicProject.path?{src:magicProject.emblem,alt:magicProject.emblemAlt}:(dispatchCover || blogCovers.get(path));
  const coverUrl = cover ? new URL(cover.src, base).href : null;
  const meta = (attr, key, value) => '<meta ' + attr + '="' + key + '" content="' + escapeHtml(value) + '">';
  const schema = article
    ? { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, url, publisher: { '@type': 'Organization', name: 'Norse Nomad', url: base + '/' } }
    : { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url, isPartOf: { '@type': 'WebSite', name: 'Norse Nomad', url: base + '/' } };
  const seasonalPost=[...archaeologyStories,...livingTraditions,...holidayStories].find(a=>path==='/blog/'+a.slug)|| (path===yulePath?yuleEssay:path===yuleLadsPath?yuleLadsEssay:yuleLadProfiles.find(p=>yuleLadPath(p)===path));
  if (seasonalPost) Object.assign(schema,{datePublished:seasonalPost.date,author:{'@type':'Person',name:seasonalPost.author},image:coverUrl});
  if (edition) Object.assign(schema,{datePublished:edition.date,author:{'@type':'Person',name:'Erin James Carney'},image:coverUrl});
  const tags = [
    '<link rel="alternate" type="application/rss+xml" title="The Raven’s Dispatch" href="/newsletter/feed.xml">',
    '<title>' + escapeHtml(title) + ' | Norse Nomad</title>',
    '<link rel="canonical" href="' + escapeHtml(url) + '">',
    meta('name', 'description', description),
    meta('name', 'robots', path === '/search' || path === '/thanks' ? 'noindex,follow' : 'index,follow'),
    meta('property', 'og:type', article ? 'article' : 'website'),
    meta('property', 'og:title', title + ' | Norse Nomad'),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    ...(cover ? [
      meta('property', 'og:image', coverUrl),
      meta('property', 'og:image:alt', cover.alt),
      meta('name', 'twitter:image', coverUrl),
      meta('name', 'twitter:image:alt', cover.alt)
    ] : []),
    meta('name', 'twitter:title', title + ' | Norse Nomad'),
    meta('name', 'twitter:description', description),
    '<script type="application/ld+json" data-norse-schema>' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>'
  ].join('\n');
  const reader = staticReader({path,item:readerItems.get(path)||readerItems.get(aliasArticles[path]),edition,directory:directoryFor(path),title,description});
  return homeHtml
    .replace('<div id="root"></div>', '<div id="root">'+reader+'</div>')
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>\s*/gi, '')
    .replace(/<meta\b[^>]*\b(?:name|property)=["'](?:description|robots|og:type|og:title|og:description|og:url|twitter:title|twitter:description)["'][^>]*>\s*/gi, '')
    .replace(/<meta\b[^>]*\b(?:name|property)=["'](?:og:image|twitter:image)["'][^>]*>\s*/gi, match => cover ? '' : match)
    .replace('</head>', tags + '\n</head>');
}

const paths = [...sitemap.matchAll(/<loc>(https:\/\/norsenomad\.com[^<]*)<\/loc>/g)]
  .map(match => match[1].slice(base.length));
if (!paths.includes('/') || new Set(paths).size !== paths.length) throw Error('Sitemap is missing the homepage or contains duplicate paths');

for (const path of [...paths, '/search', '/thanks']) {
  // The standalone rune chart already has its own HTML, canonical, and content.
  if (path === '/rune-reference' || path === '/discoveries/morstad-hoard') continue;
  if (path !== '/' && !/^\/[a-z0-9/-]+$/.test(path)) throw Error('Unsafe route path: ' + path);
  const target = new URL(path === '/' ? 'index.html' : path.slice(1) + '.html', dist);
  await mkdir(dirname(target.pathname), { recursive: true });
  await writeFile(target, renderHtml(path), 'utf8');
}
console.log('Prerendered metadata for ' + (paths.length + 1) + ' HTML routes.');


