import React from 'react';
import photos from './evidence-photos.json';
import './evidence-gallery.css';

const selections={
  '/history':['oseberg','gokstad','vinland'],
  '/runes':['kylver','jelling'],
  '/sagas':['edda','vinland'],
  '/atlas':['vinland','jelling'],
  '/timeline':['oseberg-excavation','vinland'],
  '/sources':['kylver','edda'],
  '/ancestry':['vinland'],
  '/books':['edda'],
  '/books/best-books-on-runes':['kylver'],
  '/books/best-saga-translations':['edda'],
  '/books/best-viking-age-history-books':['oseberg'],
  '/history/oseberg-ship-burial':['oseberg','oseberg-excavation'],
  '/history/gokstad-ship-burial':['gokstad'],
  '/history/longships-and-seafaring':['gokstad','oseberg'],
  '/history/greenland-vinland-and-the-west':['vinland'],
  '/history/harald-bluetooth':['jelling'],
  '/history/conversion-to-christianity':['jelling'],
  '/runes/elder-futhark':['kylver'],
  '/runes/younger-futhark':['jelling'],
  '/runes/jelling-stones':['jelling'],
  '/runes/how-runic-inscriptions-work':['kylver','jelling'],
  '/runes/runestones-memory-status-and-power':['jelling'],
  '/runes/runes-and-christianity':['jelling'],
  '/runes/reading-damaged-runes':['kylver'],
  '/sagas/poetic-edda-guide':['edda'],
  '/sagas/volsungs-dragons-and-cursed-gold':['edda'],
  '/sagas/eirik-the-red-saga':['vinland'],
  '/sagas/saga-of-the-greenlanders':['vinland'],
  '/sagas/erik-the-red-and-vinland':['vinland'],
  '/blog/what-viking-kids-played-with':['sigtuna-toy-boat','birka-antler-bird'],
  '/blog/vinland':['vinland'],
  '/blog/runes-are-writing':['kylver']
};

export default function EvidenceGallery({page}){
  const keys=selections[page];
  if(!keys)return null;
  return <section className="evidence-gallery" aria-label="Objects, places, and manuscripts">
    <div className="evidence-gallery-heading"><small>LOOK CLOSER</small><h2>Objects, places &amp; pages</h2></div>
    <div className={'evidence-photo-grid'+(keys.length===1?' evidence-photo-single':'')}>
      {keys.map(key=>{const p=photos[key];return <figure key={key}>
        <img src={p.src} width={p.width} height={p.height} loading="lazy" decoding="async" alt={p.alt}/>
        <figcaption><p>{p.caption}</p><span>{p.credit} · <a href={p.source} target="_blank" rel="noopener noreferrer">Image source</a> · {p.licenseUrl?<a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a>:p.license}</span>{page!==p.href&&<a className="evidence-context" href={p.href}>Explore the context →</a>}</figcaption>
      </figure>})}
    </div>
  </section>;
}
