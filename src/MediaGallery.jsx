import React, { useMemo, useState } from 'react';
import evidence from './evidence-photos.json';
import { yuleLadProfiles, yuleLadPath } from './yule-lad-profiles.js';
import { yuleEssay, yulePath, youtubeUrl } from './yule-essay.js';
import prints from './printed-products.json';
import './media-gallery.css';

export const galleryTitle = 'Media Gallery';
export const galleryDescription = 'Browse Norse Nomad’s illustrated stories, films, rune charts, historical photographs, and original artwork.';
const types = ['All media', 'Artwork', 'Video', 'Diagrams', 'Historical images'];
const cover = yuleEssay.cover;
const lighthouse = prints.find(item => item.title.startsWith('Cosmic Horror Lighthouse'));
const artifacts = [['edda','Atlamál in the Codex Regius','Edda manuscript poetry sagas'],['gokstad','The Gokstad ship','Norway burial archaeology longship'],['jelling','The Jelling stone','Denmark inscription runes Harald Bluetooth'],['kylver','The Kylver stone','Gotland inscription elder futhark']].flatMap(([id,title,tags]) => {
  const x = evidence[id];
  return x ? [{...x, id, title, tags, type:'Historical images', description:x.caption, note:x.license}] : [];
});
const gallery = [
  {id:'skeldvik', type:'Artwork', title:'Skeldvik at dusk', src:'/images/skeldvik/village.webp', alt:'An illustrated Norse settlement at dusk', description:'Visit the village and see where your choices lead.', tags:'interactive game viking village', href:'/viking-world', credit:'Norse Nomad · original fiction'},
  ...artifacts,
  {id:'elder', type:'Diagrams', title:'Elder Futhark rune chart', description:'The 24 runes in their traditional order.', tags:'runes alphabet language transliteration writing chart', href:'/rune-reference'},
  {id:'oath', type:'Artwork', title:'The world of Oath & Thorn', src:'/images/oath-and-thorn/playtest-art-1.webp', alt:'Illustration from the Oath & Thorn roleplaying game', description:'Original art from the Norse-inspired tabletop RPG.', tags:'tabletop rpg playtest game fantasy', href:'/oath-and-thorn', credit:'Norse Nomad · game illustration'},
  {id:'youtube', type:'Video', title:'Norse Nomad on YouTube', src:'/images/norse-nomad-emblem.webp', alt:'Norse Nomad’s blue-and-silver Mjölnir emblem', description:'Browse the channel’s videos and Shorts.', tags:'films reels shorts viking comedy youtube', href:youtubeUrl},
  {id:'yule-hall', type:'Historical images', title:'A reconstructed hall at Lofotr', ...cover, description:'A modern reconstruction, not a surviving Viking-Age building.', tags:'Yule jól longhouse Norway photo', href:yulePath, note:'CC BY 2.0', licenseUrl:cover.license},
  ...(lighthouse?.cover ? [{id:'lighthouse',type:'Artwork',title:'Cosmic Horror Lighthouse',src:lighthouse.cover,alt:'Preview of the Cosmic Horror Lighthouse poster',description:'Norse Nomad’s original lighthouse poster.',tags:'print poster dark art ocean horror shop',href:lighthouse.href}] : []),
  ...yuleLadProfiles.map(x => ({...x.cover, id:x.slug, type:'Artwork', title:x.english, description:x.summary, tags:'Iceland Yule Lads troll Christmas folklore '+x.name, href:yuleLadPath(x), credit:'Original AI-generated folklore illustration'})),
];
const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('þ','th').replaceAll('ð','d').replaceAll('æ','ae').replaceAll('œ','oe').replaceAll('ø','o');
const runeRows=['ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ','ᚺ ᚾ ᛁ ᛃ ᛇ ᛈ ᛉ ᛊ','ᛏ ᛒ ᛖ ᛗ ᛚ ᛜ ᛞ ᛟ'];

export default function MediaGallery() {
  const [query,setQuery]=useState('');
  const [type,setType]=useState(types[0]);
  const shown=useMemo(()=>{
    const terms=normalize(query).trim().split(/\s+/).filter(Boolean);
    return gallery.filter(item => (type===types[0] || item.type===type) && terms.every(term => normalize([item.title,item.tags,item.description,item.alt,item.credit].filter(Boolean).join(' ')).includes(term)));
  },[query,type]);
  const reset=()=>{setQuery('');setType(types[0]);};

  return <main className="nn-media">
    <header className="nn-media-header"><small>NORSE NOMAD / VISUAL ARCHIVE</small><h1>Media Gallery</h1><p>Pick an image to see the story behind it, or search for a rune, a place, or a character.</p></header>
    <div className="nn-media-controls">
      <label htmlFor="nn-media-search">Search the gallery</label>
      <input type="search" id="nn-media-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try Jelling, Skeldvik, or Yule"/>
      <div className="nn-media-filters" role="group" aria-label="Media type">{types.map(name=><button type="button" aria-pressed={type===name} onClick={()=>setType(name)} key={name}>{name}</button>)}</div>
      <p role="status">{shown.length} {shown.length===1?'item':'items'}{query.trim()?' matching your search':''}</p>
    </div>
    {shown.length ? <div className="nn-media-grid">{shown.map(x=><article key={x.id} className="nn-media-card">
      <a href={x.href} className={x.id==='youtube'?'nn-media-visual nn-media-video':'nn-media-visual'} aria-label={(x.type==='Video'?'Watch ':'Explore ')+x.title}>
        {x.src ? <img src={x.src} alt={x.alt} loading="lazy" decoding="async" width={x.width} height={x.height}/> : <div className="nn-media-runes" aria-hidden="true">{runeRows.map(row=><span key={row}>{row}</span>)}</div>}
        <span className="nn-media-badge">{x.type==='Video'?'▶ Watch':x.type}</span>
      </a>
      <div className="nn-media-body"><h2><a href={x.href}>{x.title}</a></h2><p>{x.description}</p>
      {x.credit&&<p className="nn-media-credit">{x.credit}{x.source&&<> · <a href={x.source}>Source image</a></>}{x.note&&<> · {x.licenseUrl?<a href={x.licenseUrl}>{x.note}</a>:x.note}</>}{x.source&&' · Cropped preview'}</p>}</div>
    </article>)}</div> : <div className="nn-media-empty"><h2>No matches</h2><p>Try a different word or show all media.</p><button type="button" onClick={reset}>Clear filters</button></div>}
  </main>;
}
