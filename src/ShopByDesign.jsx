import React,{useRef,useState} from 'react';
import {designs, designFilters, designsInCollection, offersForDesign, storefrontCollection} from './shop-designs.js';
import './shop-designs.css';
import { merchPreview } from './shop-thumbnail.js';

export default function ShopByDesign(){
 const [collection,setCollection]=useState('All designs');
 const [selectedId,setSelectedId]=useState(null);
 const dialog=useRef(null), opener=useRef(null);
 const shown=designsInCollection(collection);
 const selected=shown.find(d=>d.id===selectedId);
 const index=shown.findIndex(d=>d.id===selectedId);
 const offers=selected?offersForDesign(selected.id):[];
 function openDesign(design,e){opener.current=e.currentTarget;setSelectedId(design.id);dialog.current.showModal();dialog.current.scrollTop=0;}
 function closeDesign(){setSelectedId(null);opener.current?.focus({preventScroll:true});}
 function move(offset){if(index<0)return;setSelectedId(shown[(index+offset+shown.length)%shown.length].id);dialog.current.scrollTop=0;}
 return <main className="nn-design-shop" aria-labelledby="nn-design-title">
  <div className="nn-design-wrap">
   <div className="nn-design-top"><a href="/shop">← Shop home</a><span>THE ARTWORK COLLECTION</span></div>
   <header className="nn-design-intro"><p className="nn-design-kicker"><span aria-hidden="true">◆</span> NORSE NOMAD ORIGINALS <span aria-hidden="true">◆</span></p><h1 id="nn-design-title">Shop by Design</h1><p>Choose an artwork, then choose the product you want.</p></header>
   <nav className="nn-design-filters" aria-label="Filter artwork">{designFilters.map(c=><button key={c} type="button" aria-pressed={collection===c} onClick={()=>setCollection(c)}>{c}</button>)}</nav>
   <div className="nn-design-grid">{shown.map((d,i)=><button type="button" className={`nn-design-piece${d.lightBackground?' nn-design-light':''}`} key={d.id} aria-label={'View design: '+d.name} aria-haspopup="dialog" onClick={e=>openDesign(d,e)}><img src={d.image} alt={d.alt} width={d.width} height={d.height} loading={i<5?'eager':'lazy'} decoding="async"/><span className="nn-design-caption"><span>{d.name}</span><span className="nn-design-count" aria-hidden="true">{offersForDesign(d.id).length} {offersForDesign(d.id).length===1?"item":"items"} →</span></span></button>)}</div>
   <div className="nn-design-bottom"><span role="status" aria-live="polite">{shown.length} of {designs.length} designs</span><a href={storefrontCollection}>All products on Fourthwall →</a></div>
  </div>
  <dialog className="nn-design-dialog" ref={dialog} aria-labelledby="nn-design-detail-title" onClose={closeDesign} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>
   <button type="button" className="nn-design-close" aria-label="Back to gallery" onClick={()=>dialog.current.close()} autoFocus>×</button>
   {selected&&<div className="nn-design-detail"><div className={`nn-design-stage${selected.lightBackground?' nn-design-light':''}`}><img src={selected.image} alt={selected.alt} width={selected.width} height={selected.height}/></div><section className="nn-design-info"> <h2 id="nn-design-detail-title">{selected.name}</h2><p className="nn-design-collections">{selected.collections.filter(c=>c!=='Existing designs').join(' · ')}</p>
    <div className="nn-design-products"><h3>Choose a product ({offers.length})</h3>{offers.length?<ul>{offers.map(offer=><li key={offer.offerId}><a href={offer.url} target="_blank" rel="noopener noreferrer" aria-label={offer.title+" on Fourthwall (opens in a new tab)"}><div className="nn-design-product-image" data-merch-preview={merchPreview(offer.title)}><img src={offer.previewImage} alt={offer.title} loading="eager" decoding="async" onError={e=>{e.currentTarget.hidden=true;}}/></div><span className="nn-design-product-label"><strong>{offer.kind}</strong><span aria-hidden="true">→</span></span></a></li>)}</ul>:<p>This design is currently unavailable.</p>}</div>
    <p className="nn-design-shop-note">{selected.id.endsWith('-certificate')?'Physical matte print. The name line is blank for you to fill in. ':''}Select any available product for colors, sizes, pricing and checkout on Fourthwall.</p>
    <div className="nn-design-switch"><button type="button" onClick={()=>move(-1)} aria-label="Previous design">← Previous</button><output aria-live="polite">{index+1} / {shown.length}</output><button type="button" onClick={()=>move(1)} aria-label="Next design">Next →</button></div>
   </section></div>}
  </dialog>
 </main>;
}
