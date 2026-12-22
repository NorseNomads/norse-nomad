import React, { useEffect } from 'react';
import { yuleLadProfiles, yuleLadPath } from './yule-lad-profiles.js';
import { yuleLadsEssay, yuleLadsPath } from './yule-lads-essay.js';
import { yulePath, yuleEssay, youtubeUrl } from './yule-essay.js';
import './yule-visual-series.css';

// The calendar uses the actual published Printify listing, not a pre-order.
const calendarProduct = {"id":"6b2a0f0707e60b53c104df23","title":"The Thirteen Yule Lads – 2027 Norse Nomad Illustrated Wall Calendar","category":"Calendars","href":"https://norse-nomad.printify.me/product/36596677","cover":"https://images-api.printify.com/mockup/6b2a0f0707e60b53c104df23/109700/128104/the-thirteen-yule-lads-2027-norse-nomad-illustrated-wall-calendar.jpg?camera_label=cover&revision=1797918804510&s=400"};
function YuleCalendarOffer(){
  return <aside className="yule-calendar-offer" aria-label="2027 Yule Lads wall calendar">
    <a className="yule-calendar-offer-art" href={calendarProduct.href} target="_blank" rel="noopener noreferrer"><img src={calendarProduct.cover} width="400" height="400" loading="lazy" alt="Cover of the Norse Nomad 2027 Yule Lads spiral-bound wall calendar"/></a>
    <div><small>NEW IN THE NORSE NOMAD SHOP</small><h3>Bring all thirteen Yule Lads into 2027</h3><p>Meet every character in a twelve-month illustrated wall calendar, with the traditional December arrivals and January departures marked on custom, writable date grids.</p><strong>$24.99 USD <span>+ shipping</span></strong><a className="yule-calendar-shop-link" href={calendarProduct.href} target="_blank" rel="noopener noreferrer">Shop the calendar ↗</a></div>
  </aside>;
}

function LadCard({profile}) {
  const {name,english,arrival,cover}=profile;
  return <a className="yule-lad-card" href={yuleLadPath(profile)}>
    <img src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} loading="lazy"/>
    <div><small>{arrival} · {name}</small><h3>{english}</h3><span>Meet the Yule Lad →</span></div>
  </a>;
}
export function YuleLadGallery({compact=false}) {
  useEffect(()=>{if(!compact&&window.location.hash==='#yule-lad-stories'){const target=document.getElementById('yule-lad-stories');if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}},[compact]);
  const profiles=compact?[yuleLadProfiles[0],yuleLadProfiles[3],yuleLadProfiles[8]]:yuleLadProfiles;
  return <section className="yule-visual-gallery" aria-label="Illustrated Yule Lad stories" id={compact?undefined:'yule-lad-stories'}>
    <h2>Meet Iceland's Yule Lads</h2>
    <p>Follow the mischievous brothers, one story at a time.</p>
    <YuleCalendarOffer/>
    <div className="yule-lad-grid">{profiles.map(p=><LadCard key={p.slug} profile={p}/>)}</div>
    {compact?<a className="magazine-link" href={yuleLadsPath+'#yule-lad-stories'}>Explore the illustrated series</a>:<p className="magazine-credit">Original AI-generated folklore illustrations. These imagined scenes are not historical photographs.</p>}
  </section>;
}
export function YuleLadStory({profile,dispatchUrl}) {
  const {title,summary,name,english,arrival,departure,author,date,displayDate,cover,sections,refs,order}=profile;
  const adjacent=yuleLadProfiles.filter(p=>Math.abs(p.order-order)===1);
  return <main className="magazine-article yule-lad-story">
    <figure className="yule-lad-hero"><img src={cover.src} width={cover.width} height={cover.height} alt={cover.alt}/><figcaption>Original AI-generated illustration of {name}, {english}. An imagined folklore scene.</figcaption></figure>
    <header className="magazine-article-heading">
      <a className="magazine-eyebrow" href={yuleLadsPath}>Journal / Icelandic Christmas folklore</a>
      <h1>{title}</h1><p className="magazine-standfirst">{summary}</p><p>By {author} · <time dateTime={date}>{displayDate}</time></p>
    </header>
    <div className="yule-lad-calendar"><div><small>ICELANDIC NAME</small><strong>{name}</strong></div><div><small>TRADITIONAL ARRIVAL</small><strong>{arrival}</strong></div><div><small>TRADITIONAL DEPARTURE</small><strong>{departure}</strong></div></div>
    <article className="magazine-reading yule-lad-reading">{sections.map(({heading,paragraphs})=><section key={heading||'intro'}>{heading&&<h2>{heading}</h2>}{paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}
      <aside className="magazine-sources"><h2>Sources and further reading</h2><ul>{refs.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul><p><a href={yulePath}>{yuleEssay.title}</a></p></aside>
    </article>
    <div className="yule-calendar-story-offer"><YuleCalendarOffer/></div>
    <section className="yule-visual-gallery"><h2>More Yule Lad stories</h2><div className="yule-lad-grid">{adjacent.map(p=><LadCard key={p.slug} profile={p}/>)}</div><a className="magazine-link" href={yuleLadsPath+'#yule-lad-stories'}>All Yule Lad stories and arrival dates</a></section>
    <div className="magazine-reading yule-lad-reading"><p><a href={youtubeUrl}>Follow Norse Nomad on YouTube</a> · <a href={dispatchUrl}>Subscribe to The Raven’s Dispatch</a></p><p><a href="/blog">Back to the Journal</a></p></div>
  </main>;
}
