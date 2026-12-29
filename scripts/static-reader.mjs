// Keep real article content available in the initial HTML. React replaces this
// readable fallback with the interactive site; it is not hidden or bot-specific.
const esc = v => String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const safeHref = h => typeof h === 'string' && (/^https?:\/\//i.test(h) || /^\/(?!\/)/.test(h) || /^#/.test(h));
function inline(v) {
  if (typeof v === 'string' || typeof v === 'number') return esc(v);
  if (Array.isArray(v)) return v.map(inline).join('');
  if (!v || typeof v !== 'object') return '';
  if (v.href && safeHref(v.href)) return '<a href="'+esc(v.href)+'">'+inline(v.label ?? v.children ?? v.text ?? v.href)+'</a>';
  if (v.strong != null) return '<strong>'+inline(v.strong)+'</strong>';
  if (v.em != null) return '<em>'+inline(v.em)+'</em>';
  if (v.type === 'strong' || v.type === 'em') return '<'+v.type+'>'+inline(v.children)+'</'+v.type+'>';
  return inline(v.text ?? v.children ?? v.label ?? '');
}
function paragraph(v) { return '<p>'+inline(v)+'</p>'; }
function refs(rows) {
  if (!Array.isArray(rows)) return '';
  const links=rows.filter(r=>Array.isArray(r)&&r.length>=2&&safeHref(r[1]));
  return links.length ? '<h2>Sources and further reading</h2><ul>'+links.map(([label,href])=>'<li>'+inline({label,href})+'</li>').join('')+'</ul>' : '';
}
function figure(f) {
  if (!f || !safeHref(f.src)) return '';
  const credit=inline(f.credit ?? f.caption ?? '');
  return '<figure><img src="'+esc(f.src)+'" alt="'+esc(f.alt ?? '')+'" style="max-width:100%;height:auto" loading="lazy">'+(credit?'<figcaption>'+credit+'</figcaption>':'')+'</figure>';
}
function section(s) {
  if (Array.isArray(s)) {
    const [h,p]=s;
    return '<section>'+(h?'<h2>'+esc(h)+'</h2>':'')+(Array.isArray(p)?p.map(paragraph).join(''):String(p??'').split(/\n\n+/).map(paragraph).join(''))+'</section>';
  }
  if(!s)return '';
  const blocks=(s.blocks??[]).map(b=>b.list?'<ul>'+b.list.map(x=>'<li>'+inline(x)+'</li>').join('')+'</ul>':paragraph(b.text)).join('');
  return '<section>'+(s.heading?'<h2>'+esc(s.heading)+'</h2>':'')+(s.paragraphs??[]).map(paragraph).join('')+blocks+figure(s.figure)+refs(s.refs)+'</section>';
}
const nav=[['/','Norse Nomad'],['/mythology','Mythology'],['/history','History'],['/runes','Runes'],['/sagas','Sagas'],['/blog','Journal'],['/explore','Explore'],['/about','About'],['/sources','Sources']];
function shell(content) {
  return '<main data-static-reader style="max-width:760px;margin:2rem auto;padding:0 1.25rem;line-height:1.65"><nav aria-label="Explore Norse Nomad">'+nav.map(([h,t])=>'<a href="'+h+'">'+esc(t)+'</a>').join(' · ')+'</nav>'+content+'</main>';
}
export function staticReader({path, item, edition, directory, title, description}) {
  if(edition) {
    const body=edition.blocks.map(b=>b.type==='h2'?'<h2>'+inline(b.children)+'</h2>':b.type==='p'?paragraph(b.children):b.type==='image'?figure(b.image):'').join('');
    return shell('<article><h1>'+esc(edition.title)+'</h1><p>By Erin James Carney · <time datetime="'+esc(edition.date)+'">'+esc(edition.date.slice(0,10))+'</time></p>'+body+'</article><p><a href="/newsletter">Back to The Raven’s Dispatch</a></p>');
  }
  if(item && item.sections?.length) {
    const byline=item.author||item.date?'<p>'+ (item.author?'By '+esc(item.author):'')+(item.date?' · <time datetime="'+esc(item.date)+'">'+esc(item.displayDate??item.date)+'</time>':'')+'</p>':'';
    const parent=path.startsWith('/blog/')?'/blog':'/'+path.split('/')[1];
    return shell('<article><h1>'+esc(item.title)+'</h1><p>'+esc(item.summary)+'</p>'+byline+figure(item.cover)+item.sections.map(section).join('')+(item.editorialNote?paragraph(item.editorialNote):'')+refs(item.refs??item.sourceLinks??item.sources)+'</article><p><a href="'+esc(parent)+'">Back to the collection</a></p>');
  }
  if(directory?.length) return shell('<h1>'+esc(title)+'</h1><p>'+esc(description)+'</p><ul>'+directory.map(x=>'<li><a href="'+esc(x.href)+'">'+esc(x.title)+'</a><p>'+esc(x.summary)+'</p></li>').join('')+'</ul>');
  return '';
}
