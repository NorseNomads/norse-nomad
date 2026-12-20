import React, { useEffect } from 'react';
import { yuleLadProfiles, yuleLadPath } from './yule-lad-profiles.js';
import { yuleLadsEssay, yuleLadsPath } from './yule-lads-essay.js';
import { yulePath, yuleEssay, youtubeUrl } from './yule-essay.js';
import './yule-visual-series.css';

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
    <section className="yule-visual-gallery"><h2>More Yule Lad stories</h2><div className="yule-lad-grid">{adjacent.map(p=><LadCard key={p.slug} profile={p}/>)}</div><a className="magazine-link" href={yuleLadsPath+'#yule-lad-stories'}>All Yule Lad stories and arrival dates</a></section>
    <div className="magazine-reading yule-lad-reading"><p><a href={youtubeUrl}>Follow Norse Nomad on YouTube</a> · <a href={dispatchUrl}>Subscribe to The Raven’s Dispatch</a></p><p><a href="/blog">Back to the Journal</a></p></div>
  </main>;
}
