import { issues as dispatchIssues } from '../src/dispatch-issues.js';
import {offersForDesign} from '../src/shop-designs.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';
import {createServer} from 'vite';

test('every sitemap page renders content instead of an error or an accidental 404', async () => {
  const root = new URL('../', import.meta.url);
  const server = await createServer({
    server:{middlewareMode:true}, appType:'custom', logLevel:'silent',
    optimizeDeps:{noDiscovery:true},
    plugins:[{name:'route-render-check', enforce:'pre', transform(code,id){
      if(!id.endsWith('/src/main.jsx'))return;
      // Exercise the real route components without mounting a DOM or changing metadata.
      let source=code.slice(0,code.indexOf('createRoot(document.getElementById'));
      source=source.replace(/function setSEO\([\s\S]*?function noIndex\(/,'function setSEO(){}\nfunction noIndex(');
      source=source.replace(/function noIndex\(\)\{[\s\S]*?\}class ErrorBoundary/,'function noIndex(){}class ErrorBoundary');
      return source+'\nexport {App};';
    }}]
  });
  const originalLocation=globalThis.location;
  try{
    const {App}=await server.ssrLoadModule('/src/main.jsx');
    const {gallery,filterMedia}=await server.ssrLoadModule('/src/MediaGallery.jsx');
    assert.equal(filterMedia('', 'Video').length,6);
    assert.equal(filterMedia('viking comedy','Video').length,4);
    assert.equal(filterMedia('jelling','Artwork').length,0);
    assert.equal(filterMedia('jelling','Historical images').length,1);
    assert.equal(filterMedia('nonexistentmedia').length,0);
    assert.equal(new Set(gallery.map(x=>x.id)).size,gallery.length);
    const sitemap=await readFile(new URL('public/sitemap.xml',root),'utf8');
    const paths=[...sitemap.matchAll(/<loc>https:\/\/norsenomad.com([^<]*)<\/loc>/g)].map(m=>m[1]);
    assert.ok(paths.includes('/valhalla'));
    for(const item of gallery){
      if(item.href.startsWith('/'))assert.ok(paths.includes(item.href), 'gallery destination exists in sitemap: '+item.href);
      if(item.src?.startsWith('/'))await readFile(new URL('public'+item.src, root));
    }
    for(const path of paths){
      if(path==='/rune-reference'||path==='/discoveries/morstad-hoard')continue;
      globalThis.location={pathname:path,search:'',href:'https://norsenomad.com'+path};
      const html=renderToString(createElement(App));
      assert.match(html,/<h1\b/,path+' must have a page heading');
      assert.doesNotMatch(html,/<h1[^>]*>404<\/h1>|This page hit a loading error/,path+' must be a working content page');
      assert.equal((html.match(/<h1\b/g)||[]).length,1,path+' must have one main heading');
      const header=html.match(/<header class="topbar">([\s\S]*?)<\/header>/)?.[1] || '';
      assert.equal((header.match(/href="\/shop"/g)||[]).length,1,path+' has one Shop link with menus closed');
      assert.match(header,/<\/nav>\s*<a [^>]*href="\/shop"/,path+' keeps Shop outside the collapsible nav');
      assert.match(html,/<footer>[\s\S]*?<a href="\/shop">Shop<\/a>[\s\S]*?<\/footer>/,path+' links to Shop in the footer');
      if(path==='/valhalla'){
        const items=offersForDesign('see-you-in-valhalla');
        const cards=[...html.matchAll(/class="val-product" href="([^"]+)"/g)].map(match=>match[1]);
        assert.deepEqual(cards.slice().sort(),items.map(item=>item.url).sort());
        assert.match(cards[0],/see-you-in-valhalla-t-shirt$/);
        assert.ok(html.includes('class="val-hit" href="'+cards[0]+'"'));
        assert.match(html,/<video[^>]*src="\/valhalla-media\/ragnarok.mp4"/);
      }
      if(path==='/'||path===''){
        assert.match(html,/norse-nomad-emblem\.webp/,'homepage uses the local brand artwork');
        assert.match(html,/class="visual-lead" href="\/blog\/iceland-thirteen-yule-lads"><img/,'lead image links to its article');
        assert.match(html,/href="\/media\?type=Video"/, 'homepage links to video gallery');
        assert.match(html,/href="\/viking-world" class="visual-experience"/,'interactive experience is prominently linked');
        assert.ok(html.indexOf('visual-front') < html.indexOf('raven-dispatch'),'content precedes newsletter promotion');
      }
      assert.match(html,/<footer>[\s\S]*?href="\/newsletter"/,path+' links to the Dispatch archive');
      assert.doesNotMatch(html,/ravensdispatch\.substack\.com/);
      if(path==='/newsletter'){
        assert.equal((html.match(/class="rd-preview"/g)||[]).length,dispatchIssues.length);
        for(const issue of dispatchIssues) assert.ok(html.includes('href="'+issue.path+'"'));
        assert.match(html,/href="\/newsletter\/feed.xml"/);
      }
      if(path.startsWith('/newsletter/')){
        const issue=dispatchIssues.find(i=>i.path===path);
        assert.ok(issue);
        assert.ok(html.includes(issue.title));
        for(const block of issue.blocks.filter(b=>b.type==='image')){
          assert.ok(html.includes(block.image.src));
          await readFile(new URL('public'+block.image.src,root));
        }
        assert.match(html,/class="rd-story"/);
        assert.match(html,/href="\/newsletter"/);
      }
      if(path==='/ethos'){
        assert.equal((html.match(/class="nn-project-number"/g)||[]).length,10);
        assert.match(html,/Days 28–30/);
        assert.doesNotMatch(html,/href="\/honorholm"/);
      }
      if(path==='/lost-magic'){
        assert.match(html,/Varðlokur/);
        assert.match(html,/sagadb.org/);
        assert.match(html,/natmus.dk/);
      }
      if(path==='/mythology'){
        assert.match(html,/class="visual-story-card" href="\/mythology\/odin-wanderer-king-seeker"><div class="visual-story-image"><img/,'mythology archive contains image-linked articles');
      }
    }
    globalThis.location={pathname:'/missing-page-regression-check',search:'',href:'https://norsenomad.com/missing-page-regression-check'};
    assert.match(renderToString(createElement(App)),/<h1[^>]*>404<\/h1>/,'unknown pages still show a 404');
  }finally{
    if(originalLocation===undefined)delete globalThis.location;else globalThis.location=originalLocation;
    await server.close();
  }
});

test('standalone reading pages also have a direct shop link', async () => {
  for(const path of ['rune-reference','discoveries/morstad-hoard','sagas/read-laxdaela-saga','starlink-review']){
    const html=await readFile(new URL('../public/'+path+'.html',import.meta.url),'utf8');
    assert.match(html,/<a href="\/shop">Shop<\/a>/,path+' links to the shop');
  }
});
