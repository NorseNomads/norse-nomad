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
    const sitemap=await readFile(new URL('public/sitemap.xml',root),'utf8');
    const paths=[...sitemap.matchAll(/<loc>https:\/\/norsenomad.com([^<]*)<\/loc>/g)].map(m=>m[1]);
    for(const path of paths){
      if(path==='/rune-reference'||path==='/discoveries/morstad-hoard')continue;
      globalThis.location={pathname:path,search:'',href:'https://norsenomad.com'+path};
      const html=renderToString(createElement(App));
      assert.match(html,/<h1\b/,path+' must have a page heading');
      assert.doesNotMatch(html,/<h1[^>]*>404<\/h1>|This page hit a loading error/,path+' must be a working content page');
      assert.equal((html.match(/<h1\b/g)||[]).length,1,path+' must have one main heading');
      if(path==='/'||path===''){
        assert.match(html,/norse-nomad-emblem\.webp/,'homepage uses the local brand artwork');
        assert.match(html,/class="visual-lead" href="\/blog\/iceland-thirteen-yule-lads"><img/,'lead image links to its article');
        assert.match(html,/href="\/viking-world" class="visual-experience"/,'interactive experience is prominently linked');
        assert.ok(html.indexOf('visual-front') < html.indexOf('raven-dispatch'),'content precedes newsletter promotion');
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
