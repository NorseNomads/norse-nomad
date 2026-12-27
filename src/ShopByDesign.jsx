import React,{useRef,useState} from 'react';
import {designs, designFilters, designsInCollection, offersForDesign} from './shop-designs.js';
import './shop-designs.css';

export default function ShopByDesign(){
 const [collection,setCollection]=useState('New designs');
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
   <div className="nn-design-top"><a href="/shop">← Existing shop</a><span>THE ARTWORK COLLECTION</span></div>
   <header className="nn-design-intro"><p className="nn-design-kicker"><span aria-hidden="true">◆</span> NORSE NOMAD ORIGINALS <span aria-hidden="true">◆</span></p><h1 id="nn-design-title">Shop by Design</h1><p>Find your favorite artwork first. Select a design to explore the products available with it.</p><p className="nn-design-status">New and existing artwork. Matching products will appear when their storefront listings are verified.</p></header>
   <nav className="nn-design-filters" aria-label="Filter artwork">{designFilters.map(c=><button key={c} type="button" aria-pressed={collection===c} onClick={()=>setCollection(c)}>{c}</button>)}</nav>
   <div className="nn-design-grid">{shown.map((d,i)=><button type="button" className={`nn-design-piece${d.lightBackground?' nn-design-light':''}`} key={d.id} aria-label={'View design: '+d.name} aria-haspopup="dialog" onClick={e=>openDesign(d,e)}><img src={d.image} alt={d.alt} width={d.width} height={d.height} loading={i<5?'eager':'lazy'} decoding="async"/><span className="nn-design-caption"><span>{d.name}</span><span aria-hidden="true">→</span></span></button>)}</div>
   <div className="nn-design-bottom"><span role="status" aria-live="polite">{shown.length} of {designs.length} designs</span><a href="/shop">Browse the currently available shop →</a></div>
  </div>
  <dialog className="nn-design-dialog" ref={dialog} aria-labelledby="nn-design-detail-title" onClose={closeDesign} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>
   <button type="button" className="nn-design-close" aria-label="Back to gallery" onClick={()=>dialog.current.close()} autoFocus>×</button>
   {selected&&<div className="nn-design-detail"><div className={`nn-design-stage${selected.lightBackground?' nn-design-light':''}`}><img src={selected.image} alt={selected.alt} width={selected.width} height={selected.height}/></div><section className="nn-design-info"><p className="nn-design-kicker">SHOP THIS DESIGN</p><h2 id="nn-design-detail-title">{selected.name}</h2><p className="nn-design-collections">{selected.collections.join(' · ')}</p>
    <div className="nn-design-products"><h3>Products available</h3>{offers.length?<ul>{offers.map(offer=><li key={offer.offerId}><a href={offer.url} rel="noopener noreferrer">{offer.title} →</a></li>)}</ul>:<p>No matching verified listings are available in this gallery yet. This artwork is a preview, not a product listing.</p>}</div>
    <p className="nn-design-shop-note"><a href="/shop">Visit the existing shop</a> for products currently listed.</p>
    <div className="nn-design-switch"><button type="button" onClick={()=>move(-1)} aria-label="Previous design">← Previous</button><output aria-live="polite">{index+1} / {shown.length}</output><button type="button" onClick={()=>move(1)} aria-label="Next design">Next →</button></div>
   </section></div>}
  </dialog>
 </main>;
}
