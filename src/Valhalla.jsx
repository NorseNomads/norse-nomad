import React, { useRef, useState } from 'react';
import { offersForDesign } from './shop-designs.js';
import './valhalla.css';

// The design catalog controls availability and links. Unknown formats get a
// regular product card without a price until merchandising details are added.
const details = {
  'see-you-in-valhalla-t-shirt': ['T-shirt', 'From $22', 'Unisex · 3 colors'],
  'see-you-in-valhalla-white-glossy-mug': ['White mug', 'From $9.99', '11 or 15 oz · Both sides'],
  'see-you-in-valhalla-black-glossy-mug': ['Black mug', 'From $14', '11 or 15 oz · Both sides'],
  'see-you-in-valhalla-hoodie': ['Hoodie', '$34.99', 'Runs small · Size up']
};
const slug = item => new URL(item.url).pathname.split('/').pop();
const ordering = Object.keys(details);
const rank = item => ordering.includes(slug(item)) ? ordering.indexOf(slug(item)) : ordering.length;
const items = offersForDesign('see-you-in-valhalla').sort((a,b) => rank(a) - rank(b));
const tee = items.find(item => slug(item) === 'see-you-in-valhalla-t-shirt');
const still = '/valhalla-media/magnus.webp';

function Arrow(){
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 19 19 5M5 5h14v14"/></svg>;
}

export default function Valhalla(){
  const dialog = useRef(null);
  const film = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState('');
  async function play(){
    setMessage('');
    try { await film.current.play(); }
    catch (error) { if (error.name !== 'AbortError') setMessage('Playback unavailable. Try again.'); }
  }
  function reset(){
    film.current.pause();
    film.current.currentTime=0;
  }
  return <main className="val-shop" aria-labelledby="val-title">
    <section className="val-hero">
      <a className="val-photo" href={tee?.url || '#collection'}>
        <img src={still} width="540" height="960" fetchPriority="high" alt={tee ? 'Shop the See You in Valhalla tee worn by Magnus' : 'See the collection'}/>
      </a>
      <div className="val-copy">
        <p className="val-eyebrow">The Magnus collection</p>
        <h1 id="val-title">See You in <span>Valhalla</span></h1>
        <div className="val-actions">
          <a className="val-cta" href={tee?.url || '#collection'}>{tee ? 'Shop the tee' : 'See the collection'} <Arrow/></a>
          <button className="val-watch" type="button" aria-haspopup="dialog" onClick={()=>{dialog.current.showModal(); play();}}>
            <svg aria-hidden="true" width="27" height="27" viewBox="0 0 28 28"><circle cx="14" cy="14" r="12.5" fill="none" stroke="currentColor"/><path d="M11 8.5 20 14l-9 5.5Z" fill="currentColor"/></svg>
            Watch the ad <span>0:18</span>
          </button>
        </div>
      </div>
    </section>
    <section className="val-items" id="collection" aria-labelledby="val-choose">
      <div className="val-line"><h2 id="val-choose">Shop the collection</h2><span>USD</span></div>
      <div className="val-products">
        {items.map(item => {
          const [name, price, note] = details[slug(item)] || [item.title.replace(/^See You in Valhalla /i, '')];
          return <a key={item.offerId} className="val-product" href={item.url}>
            <div className="val-display"><img src={item.previewImage} width="1536" height="2048" alt="" decoding="async" /></div>
            <div className="val-info"><h3>{name} <Arrow/></h3>{price && <strong>{price}</strong>}{note && <small>{note}</small>}</div>
          </a>;
        })}
      </div>
      <p className="val-note">Choose your size or color and check out on Fourthwall.</p>
    </section>
    <dialog className="val-dialog" aria-label="Magnus at Ragnarök" ref={dialog} onClose={reset} onClick={event=>{if (event.target === dialog.current) dialog.current.close();}}>
      <div className="val-player">
        <button type="button" className="val-close" aria-label="Close video" onClick={()=>dialog.current.close()}>×</button>
        <video playsInline preload="none" poster={still} ref={film} src="/valhalla-media/ragnarok.mp4" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} aria-label="Magnus at Ragnarök, with on-screen captions"/>
        {tee && <a className="val-hit" href={tee.url} aria-label="Shop the tee in this video"/>}
        <div className="val-tools">
          <button type="button" onClick={()=>playing ? film.current.pause() : play()}>{playing ? 'Pause' : 'Play'}</button>
          {tee && <a href={tee.url}>Shop the tee <Arrow/></a>}
        </div>
        {message && <p role="status">{message}</p>}
      </div>
    </dialog>
  </main>;
}
