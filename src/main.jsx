import CheckoutPage from "./CheckoutPage.jsx";import { livingTraditions, livingTitle, livingSummary } from './living-traditions.js';
import { holidayStories } from './holiday-stories.js';
import { archaeologyStories } from './archaeology-stories.js';
import AtlasMap from './AtlasMap.jsx';
import './zoega-dictionary.css';
import { freyjaCats } from './freyja-cats.js';
import { odinJesusEssay } from './odin-jesus-essay.js';
import { allfatherEssay } from './allfather-essay.js';
import { yuleEssay, yulePath, youtubeUrl } from './yule-essay.js';
import { yuleLadsEssay, yuleLadsPath } from './yule-lads-essay.js';
import { yuleLadProfiles, yuleLadPath } from './yule-lad-profiles.js';
import { YuleLadGallery, YuleLadStory } from './yule-visual-series.jsx';
import { withReadingHelp } from './reading-help.js';
import './magazine.css';
import './sales-offers.css';
import EvidenceGallery from './EvidenceGallery.jsx';
import evidencePhotos from './evidence-photos.json';
import {Discoveries, Glossary, OathAndThorn, SocialHub, GlossaryText, featureRoutes} from './explore-features.jsx';
import printedProducts from './printed-products.json';
import IllustratedCertificate from './IllustratedCertificate.jsx';
import HireMe from './HireMe.jsx';
import React,{useEffect,useMemo,useRef,useState}from'react';import{createRoot}from'react-dom/client';import'./styles.css';import{articles,byCategory,findArticle}from'./content.js';import{ancestryArticles,findAncestryArticle}from'./ancestry.js';import{getArticleVisual}from'./article-visuals.js';import VikingWorld,{RuneWorldClue} from './VikingWorld.jsx';
import './visual-editorial.css';
import './book-covers.css';
import MediaGallery,{galleryTitle,galleryDescription} from './MediaGallery.jsx';
import { NorthernEthos, LostMagic } from './project-pages.jsx';
import { ethosProject, magicProject, projectRoutes } from './project-pages-data.js';
import ShopByDesign from './ShopByDesign.jsx';
import { merchPreview } from './shop-thumbnail.js';
import Valhalla from './Valhalla.jsx';
import {designTitle,designDescription,designs,storefrontCollection} from './shop-designs.js';
import { DispatchArchive, DispatchIssue } from './DispatchArchive.jsx';
import { issues as dispatchIssues } from './dispatch-issues.js';
const ravenDispatchSignupUrl = '/newsletter';
const I={home:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/447dbc2d-c81b-4108-b948-2d51c9cff8ad.png',mythology:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/1f21228d-9b67-4f2d-bf57-b8774f863190.png',history:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/fc4e875b-96b3-47c5-bbdf-99cd3dac7eb8.png',runes:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/e8a19ebb-6ae8-4916-b8fe-f5168ec87041.png',sagas:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/2c5f674b-7b19-48a5-893b-93ba89767645.png',translator:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/a1a817f8-8a1c-4168-8bbb-273c83bbddfe.png',blog:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/3ebe42c3-4a29-446f-9069-9ca8f386da80.png',shop:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/1b58e8f1-6086-4f11-a9ba-80f7aa48edd5.png',about:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/8a46597e-3305-453e-bfd8-1ba316eaa862.png',contact:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/d5951373-22ce-49ef-a666-ea4859b8a91a.png',logo:'https://media.beehiiv.com/cdn-cgi/image/fit=scale-down,format=auto,onerror=redirect,quality=80/uploads/publication/thumbnail/93046ba6-58a5-429b-b704-1d7eb9c1f007/Norse_Nomad_Transparent_Logo.png',full:'https://media.beehiiv.com/cdn-cgi/image/fit=scale-down,format=auto,onerror=redirect,quality=80/uploads/publication/thumbnail/93046ba6-58a5-429b-b704-1d7eb9c1f007/Norse_Nomad_Transparent_Logo.png',emblem:'https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/b57097fb-6bb4-42a0-a522-fa16de8e31d2.png'};
const nav=[['/mythology','Mythology'],['/history','History'],['/runes','Runes'],['/sagas','Sagas'],['/translator','Translator'],['/books','Books'],['/shop','Shop']];
const megaSections=[
  {label:'MYTHS & GODS',cols:[
    ['GODS',[['/mythology/odin-wanderer-king-seeker','Odin'],['/mythology/thor-defender-of-gods-and-humans','Thor'],['/mythology/freya-seidr-love-and-war','Freyja'],['/mythology/loki-trickster-and-outsider','Loki'],['/mythology/tyr-law-courage-and-fenrir','Týr'],['/mythology/baldr-death-and-return','Baldr'],['/mythology/frigg-queen-and-foreknowledge','Frigg'],['/mythology/freyr-prosperity-peace-and-sacrifice','Freyr']]],
    ['MORE GODS & BEINGS',[['/mythology/njord-sea-wealth-and-ships','Njörðr'],['/mythology/skadi-mountains-hunting-and-revenge','Skaði'],['/mythology/heimdall-guardian-of-bifrost','Heimdall'],['/mythology/idunn-and-the-apples','Iðunn'],['/mythology/dwarfs-in-norse-myth','Dwarfs'],['/mythology/valkyries-choosers-of-the-slain','Valkyries'],['/mythology/norns-and-fate','Norns'],['/mythology/draugr-the-restless-dead','Draugar']]],
    ['MONSTERS, REALMS & DOOM',[['/mythology/fenrir-the-great-wolf','Fenrir'],['/mythology/jormungandr-world-serpent','Jörmungandr'],['/mythology/hel-and-the-realm-of-the-dead','Hel'],['/mythology/yggdrasil-and-the-nine-worlds','Yggdrasil & the Nine Worlds'],['/mythology?q=Valhalla','Valhalla'],['/mythology/ragnarok-doom-of-the-gods','Ragnarök'],['/mythology/giants-and-jotnar','Giants & Jötnar'],['/mythology','All Mythology']]]
  ]},
  {label:'VIKING HISTORY',cols:[
    ['PEOPLE & WAR',[['/history/who-was-a-viking','Who Was a Viking?'],['/history?q=berserk','Berserkers'],['/history?q=women','Women in the Viking Age'],['/history?q=weapons','Weapons & Warfare']]],
    ['SHIPS & JOURNEYS',[['/history/longships-and-seafaring','Longships'],['/history/greenland-vinland-and-the-west','Vinland & the West'],['/history?q=Dublin','Viking Dublin'],['/history/norse-gaels-and-the-irish-sea','Norse-Gaels']]],
    ['LIFE & PLACES',[['/history?q=trade','Trade & Silver'],['/history?q=burial','Burials & Graves'],['/history?q=daily','Daily Life'],['/history','All Viking-Age History']]]
  ]},
  {label:'RUNES & STORIES',cols:[
    ['RUNES',[['/runes/elder-futhark','Elder Futhark'],['/runes/younger-futhark','Younger Futhark'],['/runes?q=magic','Runes & Magic'],['/translator','Rune Converter']]],
    ['SAGAS',[['/sagas/njals-saga','Njáls Saga'],['/sagas/volsungs-dragons-and-cursed-gold','Völsungs & Dragons'],['/sagas?q=outlaw','Outlaws & Hauntings'],['/sagas','All Sagas']]],
    ['DARKER CORNERS',[['/myth-vs-fact','Myth vs Fact'],['/folklore','Dark Folklore'],['/story-hall','Story Hall'],['/submissions','Community Submissions']]]
  ]},
  {label:'EXPLORE',cols:[
    ['TOOLS & PLACES',[['/discoveries','Latest Discoveries'],['/glossary','Glossary'],['/atlas','Places & Atlas'],['/timeline','Viking Age Timeline'],['/names','Norse Name Explorer'],['/translator','Rune Converter']]],
    ['READ & RESEARCH',[...projectRoutes.map(r=>[r.path,r.title]),['/living-traditions','Living Norse Traditions'],['/books','Books & Reading'],['/ancestry','Ancestry & DNA'],['/sources','What We Actually Know'],['/about','About Norse Nomad'],['/hire-me','Hire Me'],['/contact','Contact'],['/shop-by-design','Shop by Design']]],
    ['INTERACTIVE',[['/search','Search Norse Nomad'],['/quiz','Which Norse Figure?'],['/choose-your-fate','Choose Your Fate'],['/viking-world','Enter Skeldvik'],['/oath-and-thorn','Oath & Thorn RPG'],['/media','Media Gallery'],['/social','Social & YouTube'],['/explore','Explore Everything']]]
  ]}
]
const mobileSections=[
  ['PROJECTS',projectRoutes.map(r=>[r.path,r.title])],
  ['EXPLORE',[['/living-traditions','Living Norse Traditions'],['/mythology','Mythology'],['/history','Viking History'],['/runes','Runes'],['/sagas','Sagas']]],
  ['STRANGE & INTERACTIVE',[['/myth-vs-fact','Myth vs Fact'],['/folklore','Dark Folklore'],['/quiz','Which Norse Figure?'],['/choose-your-fate','Choose Your Fate'],['/viking-world','Enter Skeldvik'],['/story-hall','Story Hall'],['/submissions','Community Submissions']]],
  ['TOOLS & PLACES',[['/discoveries','Latest Discoveries'],['/glossary','Glossary'],['/media','Media Gallery'],['/social','Social & YouTube'],['/oath-and-thorn','Oath & Thorn RPG'],['/search','Search'],['/translator','Rune Converter'],['/names','Norse Names'],['/atlas','Places & Atlas'],['/timeline','Timeline']]],
  ['MORE',[['/books','Books & Reading'],['/ancestry','Ancestry & DNA'],['/shop','Shop'],['/shop-by-design','Shop by Design']]]
];
function setSEO(title,description,path='/'){
  document.title=title+' | Norse Nomad';
  const set=(sel,attr,val)=>{let el=document.querySelector(sel);if(!el){el=document.createElement('meta');if(sel.includes('property='))el.setAttribute('property',attr);else el.setAttribute('name',attr);document.head.appendChild(el)}el.setAttribute('content',val)};
  set('meta[name="description"]','description',description);
  set('meta[name="robots"]','robots','index,follow');
  let c=document.querySelector('link[rel="canonical"]');if(!c){c=document.createElement('link');c.rel='canonical';document.head.appendChild(c)}c.href='https://norsenomad.com'+path;
  set('meta[property="og:title"]','og:title',title+' | Norse Nomad');
  set('meta[property="og:description"]','og:description',description);
  set('meta[property="og:url"]','og:url','https://norsenomad.com'+path);
  set('meta[name="twitter:title"]','twitter:title',title+' | Norse Nomad');
  set('meta[name="twitter:description"]','twitter:description',description);
  let schema=document.querySelector('script[data-norse-schema]');if(!schema){schema=document.createElement('script');schema.type='application/ld+json';schema.setAttribute('data-norse-schema','');document.head.appendChild(schema)}const seasonalPost=[...livingTraditions,...holidayStories,...archaeologyStories].find(a=>path==='/blog/'+a.slug)|| (path===yulePath?yuleEssay:path===yuleLadsPath?yuleLadsEssay:yuleLadProfiles.find(profile=>yuleLadPath(profile)===path));const isArticle=/^\/(mythology|history|runes|sagas|ancestry|blog|folklore|myth-vs-fact)\//.test(path);schema.textContent=JSON.stringify(isArticle?{'@context':'https://schema.org','@type':'Article',headline:title,description,url:'https://norsenomad.com'+path,isPartOf:{'@type':'WebSite',name:'Norse Nomad',url:'https://norsenomad.com/'},publisher:{'@type':'Organization',name:'Norse Nomad',url:'https://norsenomad.com/'},...(seasonalPost?{datePublished:seasonalPost.date,author:{'@type':'Person',name:seasonalPost.author},image:new URL(seasonalPost.cover.src,'https://norsenomad.com').href}:{})}:{'@context':'https://schema.org','@type':'WebPage',name:title,description,url:'https://norsenomad.com'+path,isPartOf:{'@type':'WebSite',name:'Norse Nomad',url:'https://norsenomad.com/'}});
}
function noIndex(){let r=document.querySelector('meta[name="robots"]');if(!r){r=document.createElement('meta');r.setAttribute('name','robots');document.head.appendChild(r)}r.setAttribute('content','noindex,follow')}class ErrorBoundary extends React.Component{constructor(p){super(p);this.state={bad:false}}static getDerivedStateFromError(){return{bad:true}}componentDidCatch(e){console.error(e)}render(){if(this.state.bad)return <div style={{minHeight:'100vh',background:'#07100f',color:'#f1eee5',display:'grid',placeItems:'center',padding:'40px',textAlign:'center'}}><div><h1 style={{fontFamily:'Bebas Neue, Impact, sans-serif',fontSize:'54px',margin:'0 0 12px'}}>NORSE NOMAD</h1><p>This page hit a loading error. Please refresh once.</p><a href='/' style={{textDecoration:'underline'}}>Return home</a></div></div>;return this.props.children}}
function HomeDispatchPromo(){if(location.pathname!=='/')return null;return <aside className="oath-site-promo" aria-label="Read The Raven’s Dispatch"><span className="oath-site-promo-copy"><b>THE RAVEN’S DISPATCH</b><span>Illustrated letters on Norse myths, history and art</span></span><a className="oath-promo-button" href={ravenDispatchSignupUrl} aria-label="Read The Raven’s Dispatch">READ THE DISPATCH <span aria-hidden="true">→</span></a></aside>;}
const explorationRoutes=[['/mythology','MYTHOLOGY'],['/history','VIKING HISTORY'],['/runes','RUNES & LANGUAGE'],['/sagas','SAGAS'],['/folklore','DARK FOLKLORE'],['/story-hall','STORY HALL'],['/myth-vs-fact','MYTH VS FACT'],['/atlas','PLACES & ATLAS'],['/ancestry','ANCESTRY'],['/books','BOOKS & READING'],['/shop','SHOP'],['/viking-world','ENTER SKELDVIK']];
function KeepExploring(){const path=location.pathname.replace(/\/$/,'')||'/';const section=explorationRoutes.find(([href])=>path===href||path.startsWith(href+'/'));const currentIndex=section?explorationRoutes.indexOf(section):-1;const suggestions=currentIndex<0?[explorationRoutes[0],explorationRoutes[4],explorationRoutes[10]]:[explorationRoutes[(currentIndex+1)%explorationRoutes.length],explorationRoutes[(currentIndex+3)%explorationRoutes.length],explorationRoutes[(currentIndex+6)%explorationRoutes.length]];const isShop=path==='/shop'||path.startsWith('/shop/');const links=isShop?[['/shop','BROWSE ALL PRODUCTS']]:[...suggestions];if(!isShop&&path!=='/'&&!links.some(([href])=>href==='/'))links.unshift(['/','HOME']);if(!isShop&&!links.some(([href])=>href==='/search'))links.push(['/search','SEARCH THE SITE']);return <nav className="keep-exploring" aria-label="Keep exploring Norse Nomad"><div className="keep-exploring-head"><small>{isShop?'DISCOVER MORE IN OUR SHOP':'THE JOURNEY CONTINUES'}</small><h2>{isShop?'CONTINUE SHOPPING':'KEEP EXPLORING'}</h2><p>{isShop?'Browse digital downloads and printed products from Norse Nomad.':"There's always another story, discovery, or mystery waiting."}</p></div><div className="keep-exploring-links">{links.map(([href,label])=><a href={href} key={href}>{label} <span aria-hidden="true">→</span></a>)}</div></nav>}
function RavenDispatchSignup(){return <section id="raven-dispatch" aria-labelledby="raven-dispatch-title" style={{background:'#112737',color:'#e7edf2',padding:'48px 24px',textAlign:'center',borderTop:'1px solid #526f85'}}><div style={{maxWidth:640,margin:'0 auto'}}><p style={{fontSize:12,letterSpacing:'.16em',color:'#a9c7df'}}>LETTERS FROM NORSE NOMAD</p><h2 id="raven-dispatch-title" style={{fontSize:'clamp(30px,5vw,48px)',margin:'12px 0'}}>The Raven’s Dispatch</h2><p style={{fontSize:18,lineHeight:1.6}}>Illustrated letters from Erin on Norse myths, history and stories.</p><a href={ravenDispatchSignupUrl} style={{display:'inline-block',padding:'15px 24px',background:'#c3d9e9',color:'#102536',fontWeight:700,textDecoration:'none',margin:'14px 0'}}>READ THE DISPATCH →</a><p style={{fontSize:13,color:'#bdcbd5'}}>Read every issue for free.</p></div></section>}
function StarlinkReferralBanner(){return <aside className="starlink-referral" aria-label="Starlink referral offer"><div className="starlink-referral-inner"><a className="starlink-referral-link" href="https://starlink.com/?referral=RC-DF-16671703-88606-5&app_source=share" target="_blank" rel="sponsored noopener noreferrer"><span><strong>$100 for you. $100 for me.</strong> <span className="starlink-referral-cta">Check out Starlink →</span></span></a></div></aside>}
function SocialLinks(){return <nav className="social-follow" aria-label="Follow Norse Nomad"><span>FOLLOW NORSE NOMAD</span><a href="https://www.instagram.com/norsenomadviking/" target="_blank" rel="noopener noreferrer" aria-label="Norse Nomad on Instagram (opens in a new tab)"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg><span>Instagram</span></a><a href="https://x.com/TheNorseNomad" target="_blank" rel="noopener noreferrer" aria-label="Norse Nomad on X (opens in a new tab)"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 3h4.5L20 21h-4.5L4 3ZM20 3 4 21"/></svg><span>X (Twitter)</span></a><a href="https://www.facebook.com/share/1BHyU9g6sG/" target="_blank" rel="noopener noreferrer" aria-label="Norse Nomad on Facebook (opens in a new tab)"><svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3a24 24 0 0 0-3-.3c-3 0-5 1.8-5 5v2.5H7V13h3v9h4Z"/></svg><span>Facebook</span></a><a href={youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="Norse Nomad on YouTube (opens in a new tab)"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none"/></svg><span>YouTube</span></a></nav>}
const kofiSupportUrl = 'https://ko-fi.com/norsenomad';
function ArticleSupportNote(){return <aside aria-label="Support Norse Nomad" style={{width:'calc(100% - 48px)',maxWidth:740,margin:'24px auto 36px',padding:'18px 0 0',borderTop:'1px solid var(--line, #9a9e98)',fontSize:14,lineHeight:1.6}}><p style={{margin:0}}>Enjoyed this article? If you'd like to help keep Norse Nomad free to read, <a href={kofiSupportUrl} target="_blank" rel="noopener noreferrer" style={{fontWeight:700,textDecoration:'underline'}}>support Norse Nomad on Ko-fi</a>. Thank you for reading.</p></aside>}
function Shell({children,articleSupport=false,focused=false}){const[openMega,setOpenMega]=useState(null);const[mobileOpen,setMobileOpen]=useState(false);const navRef=useRef(null);const mobileRef=useRef(null);useEffect(()=>{if(!location.hash)return;let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}if(!id)return;let frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{const target=document.getElementById(id);if(!target)return;const header=document.querySelector('.topbar');const offset=header?header.getBoundingClientRect().height+12:12;window.scrollTo({top:Math.max(0,window.scrollY+target.getBoundingClientRect().top-offset),behavior:'instant'});});});return()=>cancelAnimationFrame(frame);},[]);useEffect(()=>{const close=e=>{if(navRef.current&&!navRef.current.contains(e.target))setOpenMega(null);if(mobileRef.current&&!mobileRef.current.contains(e.target))setMobileOpen(false)};const keys=e=>{if(e.key==='Escape'){setOpenMega(null);setMobileOpen(false)}};document.addEventListener('pointerdown',close);document.addEventListener('keydown',keys);return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',keys)}},[]);return <div><a className="site-skip" href="#site-content">Skip to content</a><header className="topbar"><a href="/" className="brand" aria-label="Norse Nomad home"><img src="/images/norse-nomad-emblem.webp" alt="" width="56" height="56"/><span className="brand-wordmark">NORSE NOMAD</span></a><nav className="mega-nav" ref={navRef}>{megaSections.map(sec=><div className="mega" key={sec.label}><button className="mega-trigger" type="button" aria-haspopup="true" aria-expanded={openMega===sec.label} onClick={()=>setOpenMega(openMega===sec.label?null:sec.label)}>{sec.label}<span>{openMega===sec.label?'−':'+'}</span></button>{openMega===sec.label&&<div className="mega-panel">{sec.cols.map(([head,links])=><section key={head}><b>{head}</b>{links.map(([h,l])=><a href={h} key={h+l} onClick={()=>setOpenMega(null)}>{l}</a>)}</section>)}</div>}</div>)}<a className="toplink" href="/blog">Journal</a></nav>
  <a className="toplink shoplink" href="/shop">
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 7h14l1.25 13a1 1 0 0 1-1 1H4.75a1 1 0 0 1-1-1L5 7Z"/>
      <path d="M8.5 10V6a3.5 3.5 0 0 1 7 0v4"/>
    </svg>
    Shop
  </a>
  <form className="topbar-search" action="/search" method="get" role="search"><input type="search" name="q" placeholder="Search…" aria-label="Search Norse Nomad" required/><button type="submit" aria-label="Submit site search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg></button></form><div className="mobile-menu" ref={mobileRef}><button className="mobile-menu-trigger" type="button" aria-haspopup="true" aria-expanded={mobileOpen} onClick={()=>setMobileOpen(!mobileOpen)}>MENU</button>{mobileOpen&&<><button className="menu-backdrop" aria-label="Close menu" onClick={()=>setMobileOpen(false)}></button><div className="mobile-menu-panel"><form className="mobile-search-form" action="/search" method="get" role="search"><input name="q" type="search" placeholder="Search myths, folklore, runes…" aria-label="Search Norse Nomad"/><button type="submit">SEARCH</button></form><a href="/blog">Journal</a><a href="/newsletter">The Raven’s Dispatch</a><a href="/explore" className="mobile-all"><b>EXPLORE EVERYTHING</b></a>{mobileSections.map(([head,links])=><section className="mobile-section" key={head}><b>{head}</b>{links.map(([h,l])=><a href={h} key={h}>{l}</a>)}</section>)}<section className="mobile-section mobile-utility"><b>NORSE NOMAD</b><a href="/sources">Sources</a><a href="/about">About</a><a href="/portfolio">Hire Me</a><a href="/contact">Contact</a><a href="https://www.instagram.com/norsenomadviking/" target="_blank" rel="noopener noreferrer">Instagram</a><a href={youtubeUrl} target="_blank" rel="noopener noreferrer">YouTube</a></section></div></>}</div></header><div id="site-content" tabIndex="-1">{children}{articleSupport&&<ArticleSupportNote/>}{!/^\/(history|runes|sagas|mythology)(\/|$)/.test(location.pathname)&&<EvidenceGallery page={location.pathname}/>}</div>{location.pathname==='/runes/elder-futhark'&&<RuneWorldClue/>}{!focused&&<><KeepExploring/>{!/^\/newsletter(?:\/|$)/.test(location.pathname)&&<RavenDispatchSignup/>}<SocialLinks/><StarlinkReferralBanner/></>}<footer><div className="footer-brand"><div className="footer-identity"><img src="/images/norse-nomad-emblem.webp" alt="" width="64" height="64"/><strong>NORSE NOMAD</strong></div><p>Myth • History • Language • Sagas</p><span>Stories, evidence, and the stranger corners of the Norse world.</span></div><div className="footer-groups"><section><b>EXPLORE</b><a href="/mythology">Mythology</a><a href="/history">Viking History</a><a href="/runes">Runes</a><a href="/rune-reference">Free Rune Chart</a><a href="/sagas">Sagas</a><a href="/atlas">Places & Atlas</a></section><section><b>DISCOVER</b><a href="/blog">Journal</a><a href="/myth-vs-fact">Myth vs Fact</a><a href="/folklore">Dark Folklore</a><a href="/story-hall">Story Hall</a><a href="/discoveries">Latest Discoveries</a><a href="/glossary">Glossary</a><a href="/oath-and-thorn">Oath &amp; Thorn</a><a href="/media">Media Gallery</a><a href="/social">From Instagram &amp; X</a><a href="/viking-world">Enter Skeldvik</a><a href="/books">Books & Reading</a><a href="/shop">Shop</a><a href="/shop-by-design">Shop by Design</a><a href="/search">Search</a></section><section><b>NORSE NOMAD</b>{projectRoutes.map(r=><a key={r.path} href={r.path}>{r.title}</a>)}<a href="/shop">Shop</a><a href="/about">About</a><a href="/submissions">Community</a><a href="/portfolio">Hire Me</a><a href="/contact">Contact</a><a href={kofiSupportUrl} target="_blank" rel="noopener noreferrer">Support Norse Nomad</a><a href="https://www.instagram.com/norsenomadviking/" target="_blank" rel="noopener noreferrer" aria-label="Norse Nomad Instagram (opens in a new tab)">Instagram ↗</a><a href="https://x.com/TheNorseNomad" target="_blank" rel="noopener noreferrer" aria-label="Norse Nomad on X, formerly Twitter (opens in a new tab)">X (Twitter) ↗</a><a href="/sources">Sources</a><a href="/newsletter">The Raven’s Dispatch</a><a href="/starlink-review.html">Starlink Mini Review</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></section></div><small>© {new Date().getFullYear()} Norse Nomad. <a href="/about">Created by Erin James Carney</a></small></footer></div>}
function Hero({image,eyebrow,title,accent,dek}){return <section className="hero" style={{backgroundImage:`linear-gradient(90deg,#030a09ed,#030a0966 60%,#030a0922),url(${image})`}}><div>{eyebrow&&<small>{eyebrow}</small>}<h1>{title}{accent&&<> <em>{accent}</em></>}</h1><p>{dek}</p></div></section>}
const archiveGroups={
  mythology:['All','Gods','Beings & Creatures','Cosmos & Realms','Magic & Fate','Death & Afterlife'],
  history:['All','People & Power','Places & Settlements','Warfare & Weapons','Ships & Exploration','Daily Life & Society','Trade & Economy','Religion & Archaeology'],
  runes:['All','Alphabets','Inscriptions & Stones','Magic & Belief','Methods & Literacy'],
  sagas:['All','Family Sagas','Exploration & History','Heroic & Legendary','Kings & Courts','Guides & Sources','Outlaws & Supernatural']
};
function archiveGroup(category,a){
  const s=(a.slug+' '+a.tag+' '+a.title).toLowerCase();
  if(category==='mythology'){
    if(/valhalla|folkvangr|hel-|draugr|baldr|ragnarok/.test(s))return'Death & Afterlife';
    if(/yggdrasil|nine-worlds|bifrost|creation|sea/.test(s))return'Cosmos & Realms';
    if(/seidr|norn|fate|magic|valkyr/.test(s))return'Magic & Fate';
    if(/fenrir|jormungandr|dwarf|giant|jot|ymir/.test(s))return'Beings & Creatures';
    return'Gods';
  }
  if(category==='history'){
    if(/weapon|shield|berserk|great-heathen|alfred|warfare|army/.test(s))return'Warfare & Weapons';
    if(/ship|vinland|greenland|varangian|seafaring|lindisfarne/.test(s))return'Ships & Exploration';
    if(/dublin|york|jorvik|hedby|hedeby|birka|iceland|settlement|danelaw/.test(s))return'Places & Settlements';
    if(/trade|silver|hoard|hacksilver/.test(s))return'Trade & Economy';
    if(/food|clothing|women|child|thrall|slavery|horse|medicine|farm|family|work/.test(s))return'Daily Life & Society';
    if(/conversion|burial|oseberg|gokstad|art|archaeology/.test(s))return'Religion & Archaeology';
    return'People & Power';
  }
  if(category==='runes'){
    if(/futhark|futhorc|alphabet|rune-poem/.test(s))return'Alphabets';
    if(/runestone|jelling|maeshowe|weapon|amulet|graffiti|bergen/.test(s))return'Inscriptions & Stones';
    if(/magic|bind-rune|christian/.test(s))return'Magic & Belief';
    return'Methods & Literacy';
  }
  if(category==='sagas'){
    if(/njals|egils|laxdaela|eyrbyggja|hrafnkel|gisla|sagas-of-icelanders/.test(s))return'Family Sagas';
    if(/erik|greenlander|vinland|beowulf/.test(s))return'Exploration & History';
    if(/volsung|legendary|dragon|heroic/.test(s))return'Heroic & Legendary';
    if(/king|heimskringla|saxo|court/.test(s))return'Kings & Courts';
    if(/grettir|outlaw|haunting|supernatural/.test(s))return'Outlaws & Supernatural';
    return'Guides & Sources';
  }
  return'All';
}
const data={mythology:[I.mythology,'MYTH / COSMOLOGY','GODS, GIANTS &','NINE WORLDS.','The Norse cosmos was stranger, darker, and less tidy than most modern retellings.',[['ODIN','Odin — Wanderer, King, Seeker','A restless wanderer who sacrifices an eye, gathers news through his ravens, and risks everything for knowledge.'],['THOR','Thor — Defender of Gods and Humans','Mjölnir, battles with giants, and a protector widely honored across the Norse world.'],['RAGNARÖK','Ragnarök — The Doom of the Gods','Prophecy, catastrophe, divine death, and renewal.'],['COSMOS','Yggdrasil and the Nine Worlds','A cosmic tree, overlapping realms, and a universe that resists neat modern diagrams.'],['JÖTNAR','Giants and the Wild Beyond','Rivals, spouses, ancestors, enemies, and forces beyond divine order.'],['MAGIC','Seiðr, Völur, and Norse Magic','Sorcery, prophecy, ritual specialists, and the surviving evidence.']]],
history:[I.history,'HISTORY / ARCHAEOLOGY','THE VIKING','AGE.','Ships, farms, trade, war, migration, craft, law, and ordinary life across the Norse world.',[['SHIPS','Longships and Seafaring',"Ships built with overlapping wooden planks carried people on journeys, trading trips, and raids."],['DAILY LIFE','Farms, Families, and Work','Most people lived agricultural lives shaped by seasons, animals, craft, kinship, and law.'],['TRADE','Trade from Baghdad to Dublin','Silver, glass, silk, furs, enslaved people, weapons, and long-distance routes.'],['WEST','Greenland and Vinland','What the written sources claim and what archaeology confirms.'],['WAR','Raiding, Armies, and Warfare','Weapons, tactics, fortifications, and the mythology of the berserker.'],['DEATH','Burial, Graves, and Memory','Ships, cremation, mounds, grave goods, conversion, and memory.']]],
runes:[I.runes,'WRITING / INSCRIPTIONS','READ THE','RUNES.','Runes were writing systems first — not a secret alphabet invented for modern divination.',[['ELDER','Elder Futhark','The older 24-rune system used before the Viking Age.'],['YOUNGER','Younger Futhark','The 16-rune system most closely associated with Viking-Age Scandinavia.'],['INSCRIPTIONS','How Runic Inscriptions Work','Direction, spelling, sound values, carving habits, and damaged texts.'],['MEANINGS','Rune Names vs. Modern Meanings','Why rune names are historical while many divination meanings are modern.'],['TOOL','Try the Rune Converter','Experiment with Elder and Younger Futhark transliteration.'],['STONES','Why Runestones Were Raised','Memory, inheritance, status, travel, faith, and public claims.']]],
sagas:[I.sagas,'STORY / MEMORY','LEGENDS &','SAGAS.','Feuds, kings, outlaws, voyages, monsters, and memory shaped into literature.',[['ICELAND','The Sagas of Icelanders','Family conflict, law, honor, revenge, exile, and hard lives.'],['EXPLORERS','Erik the Red and Vinland','Saga memory, disagreement, and what archaeology can test.'],['HEROIC','Völsungs, Dragons, and Cursed Gold','Sigurd, Brynhild, Fáfnir, and a doomed treasure.'],['KINGS','The Kings’ Sagas','Royal history, politics, propaganda, and control of Norway.'],['OUTLAWS','Grettir the Strong','A brutal hero, long outlawry, and the supernatural.'],['READING','How to Read a Saga','Genealogies, understatement, sudden violence, law, and humor.']]]};
function Archive({d,category}){const initialQ=new URLSearchParams(location.search).get('q')||'';const[q,setQ]=useState(initialQ);const[group,setGroup]=useState('All');const all=byCategory(category);const items=all.filter(x=>{const text=(x.title+' '+x.summary+' '+x.tag).toLowerCase();return text.includes(q.toLowerCase())&&(group==='All'||archiveGroup(category,x)===group)});return <Shell><Hero image={d[0]} eyebrow={d[1]} title={d[2]} accent={d[3]} dek={d[4]}/><main className="archive">{category==='history'&&<a className="viking-note" href="/history/who-was-a-viking"><b>WHO WAS A VIKING?</b><span>Not a race, nation, or automatic name for every Scandinavian. The historical word was tied to activity — and the Viking world became culturally mixed. READ MORE →</span></a>}<div className="subcats" role="group" aria-label={category+' subcategories'}>{archiveGroups[category].map(g=><button key={g} className={group===g?'active':''} onClick={()=>setGroup(g)}>{g}</button>)}</div><div className="archive-tools"><input value={q} onChange={e=>setQ(e.target.value)} placeholder={'Search '+category+'...'} aria-label={'Search '+category}/><span>{items.length} OF {all.length} ARTICLES</span></div>{items.length?<div className="visual-story-grid">{items.map(x=><VisualStoryCard key={x.slug} href={'/'+category+'/'+x.slug} label={archiveGroup(category,x)+' / '+x.tag} title={x.title} summary={x.summary} image={articleTileImage(category,x.slug)}/>)}</div>:<div className="no-results">No articles match that search and filter.</div>}</main></Shell>}


const norseQuizQuestions=[
  {q:'A problem appears. What do you do first?',a:[['Think three moves ahead','odin'],['Hit it directly','thor'],['Read the room before acting','freya'],['Find the angle nobody else sees','loki']]},
  {q:'Which kind of power sounds most like you?',a:[['Knowledge','odin'],['Strength','thor'],['Influence','freya'],['Adaptability','loki']]},
  {q:'Pick a place.',a:[['A road disappearing into fog','odin'],['A storm over open land','thor'],['A firelit hall full of secrets','freya'],['A doorway you were told not to open','loki']]},
  {q:'What do people underestimate about you?',a:[['How much you notice','odin'],['How much you can endure','thor'],['How dangerous charm can be','freya'],['How quickly you can change tactics','loki']]},
  {q:'Which flaw is closest?',a:[['I can become obsessed','odin'],['I can be too blunt','thor'],['I can want too much at once','freya'],['I get bored with rules','loki']]}
];

const quizResults={
  odin:{name:'ODIN',tag:'THE SEEKER',text:'You are drawn toward knowledge even when it costs something. You watch, collect, test, and keep going long after other people would settle for an easy answer.',link:'/mythology/odin-wanderer-king-seeker'},
  thor:{name:'THOR',tag:'THE DEFENDER',text:'You trust action, loyalty, and straightforward strength. You would rather protect what matters than spend all day performing cleverness for its own sake.',link:'/mythology/thor-defender-of-gods-and-humans'},
  freya:{name:'FREYJA',tag:'THE FORCE OF WILL',text:'You are difficult to reduce to one role. You can be warm, ambitious, magnetic, grieving, fierce, and strategic — sometimes all at once.',link:'/mythology/freya-seidr-love-and-war'},
  loki:{name:'LOKI',tag:'THE OUTSIDER',text:'You notice loopholes, contradictions, and weak points faster than most people. That can make you inventive, disruptive, funny, dangerous, or some mix of all four.',link:'/mythology/loki-trickster-and-outsider'}
};

function NorseQuiz(){const[step,setStep]=React.useState(0),[score,setScore]=React.useState({odin:0,thor:0,freya:0,loki:0}),[done,setDone]=React.useState(false);const choose=k=>{const next={...score,[k]:score[k]+1};setScore(next);if(step===norseQuizQuestions.length-1)setDone(true);else setStep(step+1)};const reset=()=>{setStep(0);setScore({odin:0,thor:0,freya:0,loki:0});setDone(false)};const winner=Object.entries(score).sort((a,b)=>b[1]-a[1])[0]?.[0]||'odin';const r=quizResults[winner];return <Shell><main className="quiz-page"><header><small>INTERACTIVE / JUST FOR FUN</small><h1>WHICH NORSE FIGURE ARE YOU?</h1><p>This is entertainment, not psychology and definitely not divination. Pick fast and see which mythic personality your choices resemble.</p></header>{!done?<section className="quiz-card"><div className="quiz-progress"><span>QUESTION {step+1} / {norseQuizQuestions.length}</span><b style={{width:((step+1)/norseQuizQuestions.length*100)+'%'}}></b></div><h2>{norseQuizQuestions[step].q}</h2><div className="quiz-answers">{norseQuizQuestions[step].a.map(([label,key])=><button key={label} onClick={()=>choose(key)}>{label}<span>→</span></button>)}</div></section>:<section className="quiz-result"><small>YOUR RESULT</small><h2>{r.name}</h2><h3>{r.tag}</h3><p>{r.text}</p><div><a href={r.link}>READ THE REAL MYTHOLOGY →</a><button onClick={reset}>TAKE IT AGAIN</button></div></section>}</main></Shell>}

const fateNodes={
  start:{eyebrow:'THE SHORE',title:'THE BOAT HAS NO CREW.',text:'At dawn you find a small clinker-built boat pulled above the tide line. Inside lie a wet wool cloak, a broken silver arm-ring, and a carved piece of bone. No tracks lead away from it.',choices:[
    {label:'Take the carved bone',next:'bone',take:'bone'},
    {label:'Take the silver arm-ring',next:'ring',take:'ring'},
    {label:'Follow the shoreline',next:'shore'},
    {label:'Push the boat toward the water',next:'sea'}
  ]},
  bone:{eyebrow:'THE CARVING',title:'THE MARKS ARE FRESH.',text:'The bone is carved with runes, but the sequence is incomplete. One stroke has been cut so recently that pale dust still clings to it. Behind you, something moves in the grass.',choices:[
    {label:'Turn around',next:'watcher'},
    {label:'Hide the bone and move inland',next:'ridge'},
    {label:'Go back for the silver arm-ring',next:'ring',take:'ring',requiresNot:'ring'}
  ]},
  ring:{eyebrow:'THE SILVER',title:'IT IS NOT JUST BROKEN.',text:'The arm-ring has been snapped deliberately. One half is in your hand. Along the inner edge is a tiny line of punched marks. The other half is nowhere in the boat.',choices:[
    {label:'Search the boat for the missing half',next:'boatsearch'},
    {label:'Pocket the silver and follow the shore',next:'shore'},
    {label:'Take the carved bone too',next:'bone',take:'bone',requiresNot:'bone'}
  ]},
  boatsearch:{eyebrow:'BENEATH THE BENCH',title:'SOMETHING WAS HIDDEN HERE.',text:'Under the rear bench you find a small iron key wrapped in sealskin. The wood around it is scratched as if fingernails worked at it from below.',choices:[
    {label:'Take the key',next:'shore',take:'key'},
    {label:'Leave the key and inspect the hull',next:'hull'},
    {label:'Get out of the boat now',next:'watcher'}
  ]},
  hull:{eyebrow:'THE HULL',title:'THE SCRATCHES ARE INSIDE.',text:'The marks run along the inner planks, low and parallel. They do not look like tool marks. A dark strand of hair is wedged beneath one rivet.',choices:[
    {label:'Pull the hair free',next:'whisper',take:'hair'},
    {label:'Leave it and follow the drag marks',next:'shore'},
    {label:'Push the boat into the water',next:'sea'}
  ]},
  shore:{eyebrow:'THE TIDE LINE',title:'SOMETHING HAS BEEN DRAGGED.',text:'A dark groove runs from the water toward a low rise of earth. Halfway there lie a bronze buckle and a patch of torn sailcloth. The groove continues inland.',choices:[
    {label:'Take the buckle',next:'tracks',take:'buckle'},
    {label:'Follow the drag mark without touching anything',next:'tracks'},
    {label:'Return to the boat',next:'boatreturn'}
  ]},
  tracks:{eyebrow:'THE DRAG MARK',title:'IT BECOMES FOOTPRINTS.',text:'Near the rise, the groove stops. Two bare footprints begin where it ends. They lead uphill toward a burial mound, but only one set goes forward. None return.',choices:[
    {label:'Follow the footprints to the mound',next:'mound'},
    {label:'Circle around the mound first',next:'ridge'},
    {label:'Call out and wait',next:'watcher'}
  ]},
  boatreturn:{eyebrow:'BACK AT THE SHORE',title:'THE BOAT HAS MOVED.',text:'You are certain it was pulled above the tide. Now the stern is floating. The wet cloak has been spread neatly across the middle bench.',choices:[
    {label:'Get into the boat',next:'sea'},
    {label:'Search beneath the cloak',next:'undercloak'},
    {label:'Walk away from the shore',next:'ridge'}
  ]},
  undercloak:{eyebrow:'UNDER THE CLOAK',title:'THERE IS A HANDPRINT.',text:'A black handprint stains the wood beneath the cloak. At its center is a small silver rivet stamped with the same pattern as the broken arm-ring.',choices:[
    {label:'Take the rivet',next:'sea',take:'rivet'},
    {label:'Drop the cloak and run inland',next:'ridge'},
    {label:'Speak into the empty boat: “Who are you?”',next:'voice'}
  ]},
  sea:{eyebrow:'THE WATER',title:'THE BOAT MOVES BEFORE YOU PUSH.',text:'The hull slips free as if the tide has taken hold of it, though the water is almost still. Farther out, a second shape breaks the surface and disappears.',choices:[
    {label:'Climb in and let it carry you',next:'fog'},
    {label:'Pull the boat back onto shore',next:'watcher'},
    {label:'Offer the carved bone to the water',next:'offering',requires:'bone',consume:'bone'},
    {label:'Offer the silver arm-ring to the water',next:'offering',requires:'ring',consume:'ring'},
    {label:'Offer the bronze buckle to the water',next:'offering',requires:'buckle',consume:'buckle'},
    {label:'Climb in without making an offering',next:'fog'}
  ]},
  offering:{eyebrow:'THE OFFERING',title:'THE WATER TAKES NOTICE.',text:'Your offering vanishes without a splash. A moment later, three knocks sound from beneath the hull.',choices:[
    {label:'Knock three times in answer',next:'below'},
    {label:'Back away from the boat',next:'ridge'},
    {label:'Step into the water and look beneath it',next:'taken'}
  ]},
  below:{eyebrow:'UNDER THE BOAT',title:'SOMETHING KNOCKS BACK.',text:'The pattern changes: two knocks, then one, then two again. It sounds deliberate. The boat begins drifting sideways against the tide.',choices:[
    {label:'Follow the boat along the shore',next:'cove'},
    {label:'Get in',next:'fog'},
    {label:'Ignore it and head for the mound',next:'mound'}
  ]},
  cove:{eyebrow:'THE COVE',title:'THE SECOND BOAT IS HERE.',text:'Around a rocky point, another boat rests in a narrow cove. It is older, black with age, and filled with seawater. A shield lies face-down across the thwarts.',choices:[
    {label:'Turn over the shield',next:'shield'},
    {label:'Search the flooded boat',next:'flooded'},
    {label:'Leave the cove and head inland',next:'ridge'}
  ]},
  shield:{eyebrow:'THE SHIELD',title:'A NAME IS CUT INTO THE BACK.',text:'The shield is split through the boss. On the reverse is a carved name and a mark matching the broken arm-ring.',choices:[
    {label:'Take the shield fragment',next:'mound',take:'shield'},
    {label:'Memorize the name and leave it',next:'mounddoor',take:'name'},
    {label:'Call the name aloud',next:'watcher'}
  ]},
  flooded:{eyebrow:'THE OLD BOAT',title:'YOUR HAND TOUCHES BONE.',text:'Below the waterline your fingers close around a human wrist. The arm is still attached to something beneath the benches.',choices:[
    {label:'Pull it free',next:'corpseboat'},
    {label:'Let go immediately',next:'mound'},
    {label:'Search beside it for valuables',next:'taken'}
  ]},
  corpseboat:{eyebrow:'THE BODY',title:'THE DEAD MAN IS HOLDING SOMETHING.',text:'The corpse rises just enough for you to see a clenched hand. Between the fingers is the missing half of a silver arm-ring.',choices:[
    {label:'Take the missing half',next:'ringwhole',take:'ringhalf'},
    {label:'Leave him untouched',next:'mound'},
    {label:'Try to speak to him',next:'voice'}
  ]},
  ringwhole:{eyebrow:'THE ARM-RING',title:'THE SILVER BEARS A MESSAGE.',text:'Along the broken edge, the punched marks form part of a word. Whether you carry one half or both, one idea is unmistakable: HOME.',choices:[
    {label:'Carry the joined ring to the mound',next:'mounddoor'},
    {label:'Return the silver to the corpse',next:'releaseboat',consume:'ringhalf'},
    {label:'Keep the ring',next:'greed'}
  ]},
  releaseboat:{eyebrow:'THE OLD BOAT',title:'THE WATER DRAINS AWAY.',text:'The moment the ring closes around the dead man’s wrist, the flooded boat settles. Water pours through seams that were sealed a heartbeat ago. The corpse does not move again.',choices:[
    {label:'Return to shore and investigate the mound',next:'mound'},
    {label:'Leave before anything else changes',next:'safeleave'}
  ]},
  ridge:{eyebrow:'THE HIGH GROUND',title:'YOU CAN SEE THE WHOLE SHORE.',text:'From the ridge you see the burial mound, the strange boat, and farther inland a thin line of smoke from what may be a farmstead. A raven circles once and flies toward the mound.',choices:[
    {label:'Follow the raven',next:'mound'},
    {label:'Head toward the smoke',next:'farm'},
    {label:'Watch the shore from hiding',next:'nightfall'}
  ]},
  farm:{eyebrow:'THE FARM',title:'THE HOUSES ARE EMPTY.',text:'The hearth is cold, but the ash is recent. Bowls sit on a table. A door at the back of the hall is barred from this side.',choices:[
    {label:'Lift the bar',next:'cellar'},
    {label:'Search the hall first',next:'hallsearch'},
    {label:'Leave and return to the mound',next:'mound'}
  ]},
  hallsearch:{eyebrow:'THE HALL',title:'SOMEONE LEFT IN A HURRY.',text:'A bench chest contains food, a whetstone, and a small wooden figure with one eye scratched away. On the wall, a cloak pin matches the bronze buckle from the shore.',choices:[
    {label:'Take the wooden figure',next:'cellar',take:'figure'},
    {label:'Take nothing and open the barred door',next:'cellar'},
    {label:'Call out for the owners',next:'voice'}
  ]},
  cellar:{eyebrow:'BEHIND THE BARRED DOOR',title:'STAIRS DESCEND INTO EARTH.',text:'The steps end in a storage pit. Someone has scratched the same name you saw on the shield into the wall again and again. The last line says: DO NOT RETURN HIM EMPTY-HANDED.',choices:[
    {label:'Go to the mound with what you have',next:'mounddoor'},
    {label:'Search for something that belonged to him',next:'chest'},
    {label:'Leave the farm and abandon the whole thing',next:'nightfall'}
  ]},
  chest:{eyebrow:'THE STORAGE PIT',title:'THE CHEST IS LOCKED.',text:'A small oak chest sits beneath sacks of grain. Its iron lock is narrow and old.',choices:[
    {label:'Use the iron key',next:'chestopen',requires:'key'},
    {label:'Break the lock with a stone',next:'noise'},
    {label:'Leave it closed',next:'mounddoor'}
  ]},
  chestopen:{eyebrow:'THE CHEST',title:'A KNIFE, A COMB, A LETTER.',text:'Inside are ordinary things: a bone comb, a small knife, and a folded scrap of treated skin naming a man lost at sea and asking that his grave goods be returned.',choices:[
    {label:'Take the letter to the mound',next:'mounddoor',take:'letter'},
    {label:'Take the knife too',next:'mounddoor',take:'knife'},
    {label:'Leave everything and go',next:'safeleave'}
  ]},
  noise:{eyebrow:'THE FARM',title:'THE STONE STRIKES IRON.',text:'The sound echoes through the empty hall. From outside comes an answering blow, then another, as if someone is striking a shield with a fist.',choices:[
    {label:'Hide in the cellar',next:'nightfall'},
    {label:'Run for the mound',next:'mound'},
    {label:'Stand your ground',next:'watcher'}
  ]},
  nightfall:{eyebrow:'DUSK',title:'YOU WAIT TOO LONG.',text:'The light fails. Along the shore, a figure begins walking from the water toward the mound. Another stands near the farm. Neither leaves footprints.',choices:[
    {label:'Go to the mound before they meet',next:'mound'},
    {label:'Return to the boat and escape',next:'fog'},
    {label:'Stay hidden until morning',next:'dream'}
  ]},
  dream:{eyebrow:'THE NIGHT',title:'YOU DREAM OF A NAME.',text:'You do not remember falling asleep. In the dream, a man sits in a boat with half an arm-ring in his palm. He says one word: “Home.” You wake before dawn with wet sand under your fingernails.',choices:[
    {label:'Go to the mound',next:'mounddoor',take:'name'},
    {label:'Leave the coast immediately',next:'safeleave'}
  ]},
  watcher:{eyebrow:'THE GRASS',title:'A MAN IS STANDING THERE.',text:'He is too still. Mud cakes his clothes. One side of his face is dark and swollen. When he speaks, seawater runs from his mouth.',choices:[
    {label:'Ask his name',next:'voice'},
    {label:'Show him the silver arm-ring',next:'recognition',requires:'ring'},
    {label:'Show him the carved bone',next:'recognition',requires:'bone'},
    {label:'Run toward the mound',next:'mound'}
  ]},
  voice:{eyebrow:'THE VOICE',title:'HE SAYS ONLY ONE WORD.',text:'“Home.” The word comes from close beside you even when no one is there. Then you hear it again from the direction of the burial mound.',choices:[
    {label:'Answer: “I’ll take you home.”',next:'mounddoor',take:'promise'},
    {label:'Ask what was stolen from him',next:'recognition'},
    {label:'Refuse and walk away',next:'haunted'}
  ]},
  recognition:{eyebrow:'THE DEAD MAN',title:'HE RECOGNIZES WHAT YOU CARRY.',text:'His gaze fixes on your hands. For the first time his expression changes. Not anger. Expectation.',choices:[
    {label:'Offer him what you found',next:'mounddoor'},
    {label:'Demand that he explain first',next:'truth'},
    {label:'Keep it and back away',next:'greed'}
  ]},
  truth:{eyebrow:'THE STORY',title:'THE DEAD DO NOT TELL STORIES WELL.',text:'Words come in fragments: storm, betrayal, shore, grave. Someone survived the wreck, took what belonged to the dead, and buried an empty mound inland.',choices:[
    {label:'Finish the burial properly',next:'mounddoor',take:'promise'},
    {label:'Find the thief’s house',next:'farm'},
    {label:'Leave this to the dead',next:'haunted'}
  ]},
  mound:{eyebrow:'THE MOUND',title:'THE DOOR IS OPEN.',text:'The burial mound has been cut into. Inside, you can see timber, rusted iron, and the edge of a shield. Something heavy shifts in the dark.',choices:[
    {label:'Enter',next:'grave'},
    {label:'Circle the mound and look for another entrance',next:'backdoor'},
    {label:'Wait and listen',next:'listen'}
  ]},
  backdoor:{eyebrow:'BEHIND THE MOUND',title:'THERE IS A SECOND OPENING.',text:'A fox-sized hole has collapsed into a timber chamber. Through it you see a stone box near the dead man’s feet and a glint of silver.',choices:[
    {label:'Widen the opening and crawl in',next:'stonebox'},
    {label:'Return to the main entrance',next:'grave'},
    {label:'Leave the mound alone',next:'nightfall'}
  ]},
  listen:{eyebrow:'OUTSIDE THE MOUND',title:'YOU HEAR TWO VOICES.',text:'One comes from inside the mound. The other comes from directly behind you. Both whisper the same word: “Return.”',choices:[
    {label:'Enter the mound',next:'grave'},
    {label:'Turn around',next:'watcher'},
    {label:'Leave the carved bone at the entrance',next:'offermound',requires:'bone',consume:'bone'},
    {label:'Leave the silver arm-ring at the entrance',next:'offermound',requires:'ring',consume:'ring'},
    {label:'Leave the bronze buckle at the entrance',next:'offermound',requires:'buckle',consume:'buckle'}
  ]},
  grave:{eyebrow:'INSIDE',title:'THE GRAVE IS NOT EMPTY.',text:'A body sits upright beyond the shield. Its eyes are open. One wrist is bare. Beside it is an empty space where grave goods were once arranged.',choices:[
    {label:'Place the carved bone beside him',next:'judgment',requires:'bone',consume:'bone'},
    {label:'Place the silver arm-ring beside him',next:'judgment',requires:'ring',consume:'ring'},
    {label:'Search the grave chamber',next:'stonebox'},
    {label:'Take the silver you can see',next:'greed'}
  ]},
  stonebox:{eyebrow:'THE STONE BOX',title:'THE LID IS HEAVY.',text:'Inside are three things: a whetstone, a tiny balance weight, and a bundle of hair tied with red thread. None is valuable enough to explain a murder.',choices:[
    {label:'Take the balance weight',next:'judgment',take:'weight'},
    {label:'Leave everything and examine the corpse',next:'grave'},
    {label:'Open the red-thread bundle',next:'memory'}
  ]},
  memory:{eyebrow:'THE RED THREAD',title:'THE HAIR IS THE SAME COLOR.',text:'It matches the strand caught inside the boat. The bundle is wrapped around a small wooden token carved with two names.',choices:[
    {label:'Take the token to the corpse',next:'judgment',take:'token'},
    {label:'Carry it back to the farm',next:'farm'},
    {label:'Leave it where it was',next:'grave'}
  ]},
  offermound:{eyebrow:'THE THRESHOLD',title:'THE EARTH GOES STILL.',text:'For several breaths, nothing happens. Then something inside the mound drags itself closer to the entrance.',choices:[
    {label:'Stay and face it',next:'judgment'},
    {label:'Run',next:'haunted'}
  ]},
  mounddoor:{eyebrow:'THE BURIAL MOUND',title:'YOU HAVE COME TO RETURN SOMETHING.',text:'The entrance is dark enough to swallow the morning light. Inside, the dead man waits beside an empty place in the grave.',choices:[
    {label:'Enter and finish what was left undone',next:'judgment'},
    {label:'Call his name before entering',next:'namegate',requires:'name'},
    {label:'Leave the carved bone at the threshold',next:'offermound',requires:'bone',consume:'bone'},
    {label:'Leave the silver arm-ring at the threshold',next:'offermound',requires:'ring',consume:'ring'},
    {label:'Leave the letter at the threshold',next:'offermound',requires:'letter',consume:'letter'},
    {label:'Enter without leaving anything',next:'judgment'}
  ]},
  namegate:{eyebrow:'THE NAME',title:'THE DEAD MAN LOWERS HIS HEAD.',text:'The moment you speak the name, the air changes. The mound no longer feels like a trap. It feels like a room waiting for its owner.',choices:[
    {label:'Enter',next:'judgment'},
    {label:'Return the ring at the doorway',next:'honor',requires:'ring',consume:'ring'}
  ]},
  judgment:{eyebrow:'THE LAST CHOICE',title:'WHAT DO YOU RETURN?',text:'The dead man watches. You understand now that this is not about treasure. It is about whether you came here to take, to flee, or to put something right.',choices:[
    {label:'Return the broken silver',next:'honor',requires:'ring',consume:'ring'},
    {label:'Return the carved bone',next:'wisdom',requires:'bone',consume:'bone'},
    {label:'Give him the letter from the farm',next:'truthend',requires:'letter',consume:'letter'},
    {label:'Give him the token with two names',next:'truthend',requires:'token',consume:'token'},
    {label:'Offer nothing but your promise',next:'courage',requires:'promise'},
    {label:'Take what you can and leave',next:'greed'}
  ]},
  whisper:{eyebrow:'THE STRAND OF HAIR',title:'YOU HEAR A WOMAN WHISPER.',text:'The voice is not in the air. It is inside your head: “He was not buried with his name.” The strand coils around your finger like wet thread.',choices:[
    {label:'Follow the voice inland',next:'farm'},
    {label:'Go straight to the mound',next:'mounddoor',take:'name'}
  ]},
  honor:{eyebrow:'ENDING',title:'THE SILVER IS RETURNED.',text:'The dead man closes his hand around the arm-ring. The mound exhales cold air. Outside, the sea is calm and the strange boat is gone. You leave with less silver than you arrived with — and far more than you expected.',end:'THE DEBT IS PAID',award:true,rank:'honor'},
  wisdom:{eyebrow:'ENDING',title:'THE MARKS ARE COMPLETED.',text:'When the carved bone touches the grave floor, the missing rune seems obvious. You cut the final stroke. The dead man lies back as if sleep has finally found him.',end:'THE RUNE IS FINISHED',award:true,rank:'wisdom'},
  truthend:{eyebrow:'ENDING',title:'THE NAME IS REMEMBERED.',text:'You speak the names aloud and place the proof beside the dead. The mound grows quiet. Whatever happened here is no longer hidden, and the dead no longer need you to carry it.',end:'THE STORY IS RESTORED',award:true,rank:'truth'},
  courage:{eyebrow:'ENDING',title:'YOU BROUGHT NO TREASURE.',text:'You have nothing left to return but your word. You stay anyway. The dead man studies you for a long time, then steps aside and lets you leave.',end:'COURAGE WAS ENOUGH',award:true,rank:'courage'},
  safeleave:{eyebrow:'ENDING',title:'YOU KNOW WHEN TO LEAVE.',text:'You walk inland and do not look back. Years later, you still dream of the boat sometimes — but nothing ever follows you home.',end:'YOU SURVIVE',award:false},
  haunted:{eyebrow:'ENDING',title:'YOU LEAVE IT UNFINISHED.',text:'For weeks you wake to the smell of salt water. Sometimes there is mud beside the bed. Once, you find half a silver ring on the floor that you know you never brought home.',end:'THE DEAD REMEMBER',award:false},
  greed:{eyebrow:'ENDING',title:'YOU TAKE WHAT WAS NEVER YOURS.',text:'The silver is cold in your pocket. On the first night home, something knocks three times beneath the floor. On the second, it knocks from inside the wall.',end:'THE PRICE FOLLOWS YOU',award:false},
  taken:{eyebrow:'ENDING',title:'THE WATER CLOSES OVER YOU.',text:'No one sees you leave the shore. At low tide the next morning, the boat is back where you found it. Inside lies one more object than before.',end:'TAKEN BY THE SHORE',award:false},
  fog:{eyebrow:'OFFSHORE',title:'THE LAND DISAPPEARS.',text:'Fog closes around you. The oarlocks creak though you are not rowing. Another boat glides past, full of silent people facing backward.',choices:[
    {label:'Call out to them',next:'lost'},
    {label:'Stay silent and follow',next:'ghostfleet'},
    {label:'Turn the boat toward where shore should be',next:'storm'}
  ]},
  ghostfleet:{eyebrow:'THE FLEET',title:'THERE ARE MORE BOATS IN THE FOG.',text:'One becomes three, then seven. None makes a sound. At the center drifts a boat carrying a single empty seat.',choices:[
    {label:'Take the empty seat',next:'lost'},
    {label:'Raise your hand in greeting but stay aboard',next:'storm'},
    {label:'Turn away and row hard',next:'returnshore'}
  ]},
  storm:{eyebrow:'THE OPEN WATER',title:'THE STORM ARRIVES WITHOUT WIND.',text:'The sea rises in steep black walls. Your boat climbs one wave and drops into darkness. Something strikes the hull from below.',choices:[
    {label:'Hold course toward shore',next:'returnshore'},
    {label:'Follow the silent fleet',next:'lost'},
    {label:'Throw the silver overboard',next:'returnshore',requires:'ring',consume:'ring'}
  ]},
  returnshore:{eyebrow:'THE SHORE',title:'YOU MAKE LAND SOMEWHERE ELSE.',text:'You beach the boat beneath a cliff you do not recognize. Above you, a path climbs toward the same burial mound you saw before — though it should be miles away.',choices:[
    {label:'Climb to the mound',next:'mounddoor'},
    {label:'Walk inland instead',next:'farm'}
  ]},
  lost:{eyebrow:'ENDING',title:'THEY HEARD YOU.',text:'Every head in the passing boat turns at once. By sunset, people on shore see two boats disappear into the fog. Neither returns.',end:'LOST TO THE WATER',award:false}
};

function FateCertificate({player,rank}){const title=player.gender==='female'?'HONORARY SHIELD-MAIDEN':player.gender==='male'?'HONORARY VIKING':'HONORARY NORSE NOMAD';const variant=player.gender==='female'?'shieldmaiden':player.gender==='male'?'viking':'nomad';return <section className={'fate-certificate certificate-'+variant} id="fate-certificate" aria-label={'Norse Nomad Certificate of Passage — '+title}><IllustratedCertificate player={player} rank={rank}/></section>}

function ChooseYourFate(){const[player,setPlayer]=React.useState({name:'',gender:''});const[started,setStarted]=React.useState(false);const[node,setNode]=React.useState('start');const[inventory,setInventory]=React.useState([]);const[steps,setSteps]=React.useState(0);const[discovered,setDiscovered]=React.useState(()=>{try{return JSON.parse(localStorage.getItem('norseNomadFateEndings')||'[]')}catch{return[]}});const n=fateNodes[node];React.useEffect(()=>{if(n.end&&!discovered.includes(n.end)){const next=[...discovered,n.end];setDiscovered(next);try{localStorage.setItem('norseNomadFateEndings',JSON.stringify(next))}catch{}}},[n.end]);const has=x=>inventory.includes(x);const visible=(n.choices||[]).filter(ch=>(!ch.requires||has(ch.requires))&&(!ch.requiresNot||!has(ch.requiresNot)));const choose=ch=>{setInventory(v=>{let next=[...v];if(ch.consume)next=next.filter(item=>item!==ch.consume);if(ch.take&&!next.includes(ch.take))next.push(ch.take);return next});setNode(ch.next);setSteps(v=>v+1);window.scrollTo({top:0,behavior:'smooth'})};const restart=()=>{setStarted(false);setNode('start');setInventory([]);setSteps(0)};if(!started)return <Shell><main className="fate-page"><header><small>INTERACTIVE STORY / NORSE-INSPIRED HORROR</small><h1>CHOOSE YOUR FATE</h1><p>A longer branching journey where objects matter, choices return later, and not every road leads home.</p></header><section className="fate-intro-card"><small>BEFORE YOU BEGIN</small><h2>WHO WALKS INTO THE STORY?</h2><label>YOUR NAME<input value={player.name} onChange={e=>setPlayer({...player,name:e.target.value})} placeholder="Enter your name" maxLength={40} aria-describedby="fate-name-help"/></label><p id="fate-name-help" style={{fontSize:14,lineHeight:1.5,marginTop:8}}>Enter your first and last name, or first, middle, and last name. Maximum 40 characters, including spaces.</p><div className="fate-gender"><span>CHOOSE YOUR TITLE PATH</span><button type="button" className={player.gender==='male'?'active':''} onClick={()=>setPlayer({...player,gender:'male'})}>MALE</button><button type="button" className={player.gender==='female'?'active':''} onClick={()=>setPlayer({...player,gender:'female'})}>FEMALE</button><button type="button" className={player.gender==='other'?'active':''} onClick={()=>setPlayer({...player,gender:'other'})}>NORSE NOMAD</button></div><button className="fate-begin" type="button" disabled={!player.name.trim()||!player.gender} onClick={()=>setStarted(true)}>BEGIN THE JOURNEY →</button></section><aside className="fate-note"><b>FICTION, NOT A SOURCE</b><p>This story borrows atmosphere and motifs from Norse and Nordic traditions. It is entertainment, not a claim that one historical belief system worked exactly this way.</p></aside></main></Shell>;return <Shell><main className="fate-page"><header className="fate-story-head"><div><small>CHOOSE YOUR FATE / {player.name.toUpperCase()}</small><h1>THE SHORE REMEMBERS.</h1></div><div className="fate-status"><span>CHOICES MADE: {steps}</span><span>YOU CARRY: {inventory.length?inventory.map(x=>x.replace('ringhalf','ring half')).join(' • '):'NOTHING'}</span></div></header><section className={'fate-card '+(n.end?'ending':'')}><small>{n.eyebrow}</small><h2>{n.title}</h2><p>{n.text}</p>{visible.length?<div className="fate-choices">{visible.map(ch=><button key={ch.label} onClick={()=>choose(ch)}>{ch.label}<span>→</span></button>)}</div>:<div className="fate-end"><b>{n.end}</b><button onClick={restart}>START AGAIN</button></div>}</section>{n.end&&<div className="fate-ending-actions"><b>{n.end}</b><span>ENDING DISCOVERED: {discovered.length} OF {Object.values(fateNodes).filter(x=>x.end).length}</span><button onClick={restart}>PLAY AGAIN</button></div>}{n.end&&n.award&&<FateCertificate player={player} rank={n.rank}/>}<aside className="fate-note"><b>FICTION, NOT A SOURCE</b><p>This story borrows atmosphere and motifs from Norse and Nordic traditions. It is entertainment, not a claim that one historical belief system worked exactly this way.</p></aside></main></Shell>}

const folkloreTales=[
  {slug:'draugr-restless-dead',name:'Draugr',type:'THE RESTLESS DEAD',hook:'A corpse that does not understand it is supposed to stay buried.',summary:'Draugar are among the most unnerving beings in Old Norse and later Nordic tradition: physical, dangerous dead who haunt graves, farms, and the living.',sections:[['Not a ghost','A draugr is usually more corpse than spirit. Stories describe the dead returning with terrible strength, swollen or discolored bodies, and a stubborn attachment to grave goods, property, or old grudges.'],['Why they are frightening','They can crush people, guard burial mounds, spread fear, and turn familiar places into hostile ground. Their horror comes from something recognizably human refusing the boundary of death.'],['What to keep separate','Saga draugar belong to medieval literature, while later Nordic ghost traditions develop in their own directions. The details should not all be treated as one unchanged ancient belief.']]},
  {slug:'mara-night-rider',name:'Mara',type:'NIGHT TERROR',hook:'You wake unable to move, with something pressing the breath out of you.',summary:'The mara is a nightmare-being found across Germanic and Nordic tradition, associated with oppressive sleep, fear, and the sensation of being ridden or crushed at night.',sections:[['The nightmare made visible','Before sleep paralysis had a medical explanation, the terrifying experience of waking unable to move could be understood as an attack by a being that sat on the sleeper, rode them, or stole their breath.'],['A widespread fear','Related words and beliefs appear across several Germanic languages. The English word “nightmare” preserves the old association even though modern speakers no longer hear “mare” as a creature.'],['Folklore, not one fixed monster','Descriptions vary by place and period. The mara is better understood as a family of related beliefs than as one standardized creature with a single appearance.']]},
  {slug:'nokken-water-spirit',name:'Nøkken / Näcken',type:'THE WATER',hook:'The music is beautiful. That is exactly why you should not follow it.',summary:'Across Scandinavian folklore, dangerous water beings lure, deceive, teach music, or pull the unwary into rivers and lakes.',sections:[['The lure','Later folklore often describes a male water spirit connected with haunting music, shape-shifting, and dangerous beauty. In some traditions he plays the fiddle near water.'],['The danger','The warning is simple: water is beautiful, useful, and lethal. Folklore gives that danger a face and a voice.'],['Regional names matter','Nøkken, näcken, neck, and related forms overlap but are not perfectly identical in every region. Local traditions change the details.']]},
  {slug:'huldra-hidden-woman',name:'Huldra',type:'THE HIDDEN PEOPLE',hook:'From the front, beautiful. From behind, something is very wrong.',summary:'Huldra is a famous Scandinavian forest figure: alluring, secretive, tied to wilderness, and often marked by an animal tail or hollow back.',sections:[['The encounter','Stories often place her at the edge of human space: forest clearings, mountain country, isolated roads, or places where a traveler can be drawn away from safety.'],['Beauty with a warning','Later folklore frequently gives Huldra a striking human appearance that conceals a nonhuman sign such as a cow tail or hollow back. The reveal turns attraction into unease.'],['Not a Viking goddess','Huldra belongs primarily to later Scandinavian folklore. She should not be casually dropped into Viking-Age religion as if she were securely attested there.']]},
  {slug:'myling-unquiet-child',name:'Myling',type:'THE UNQUIET DEAD',hook:'It asks only to be carried. Then it becomes heavier with every step.',summary:'The myling is one of the bleakest figures in Scandinavian folklore: the spirit of an unbaptized or secretly killed child seeking burial, recognition, or justice.',sections:[['A terrible social memory','Myling stories are tied to infanticide, secrecy, shame, and the fear of a child denied proper burial. The horror comes from a real human tragedy transformed into supernatural consequence.'],['The burden grows','In some tales the spirit asks a traveler to carry it to consecrated ground. As the destination nears, the child becomes impossibly heavy.'],['Later Christian folklore','This tradition reflects Christian burial ideas and later rural folklore rather than a straightforward survival of Viking-Age belief.']]},
  {slug:'trolls-beyond-the-firelight',name:'Trolls',type:'THE WILD BEYOND',hook:'The farther you travel from the farm, the less human the world becomes.',summary:'Trolls change dramatically across centuries of Nordic storytelling, from dangerous supernatural beings in medieval texts to giants, mountain creatures, and fairy-tale monsters.',sections:[['A word with a long life','“Troll” is not one neat species. Medieval Norse sources use related terms for dangerous supernatural beings, magic, and monstrosity, while later folklore develops the familiar mountain and forest creatures.'],['Outside human order','Troll stories often push danger into mountains, caves, forests, and night travel — places where the rules of the farm and village no longer feel secure.'],['Do not flatten the timeline','The troll of an Old Norse saga is not automatically the same thing as the troll in a nineteenth-century folktale. The tradition changes, and that change is part of the story.']]}
];

function Folklore(){return <Shell><Hero image={I.blog} eyebrow="DARK FOLKLORE / GHOSTS / HIDDEN THINGS" title="WHAT LURKS" accent="BEYOND THE FIRELIGHT." dek="Restless corpses, nightmare riders, water spirits, hidden women, unquiet children, and the things people feared after dark."/><main className="folklore-home"><div className="visual-story-grid">{folkloreTales.map(x=><VisualStoryCard key={x.slug} href={'/folklore/'+x.slug} label={x.type} title={x.name} summary={x.summary} image={I.blog}/>)}</div></main></Shell>}

function FolkloreArticle({slug}){const original=folkloreTales.find(x=>x.slug===slug);const x=original?withReadingHelp(original):null;if(!x)return <NotFound/>;const index=folkloreTales.findIndex(t=>t.slug===slug);const next=folkloreTales[(index+1)%folkloreTales.length];const previous=folkloreTales[(index-1+folkloreTales.length)%folkloreTales.length];return <Shell articleSupport><main className="folklore-article"><small>DARK FOLKLORE / {x.type}</small><h1>{x.name}</h1><p className="folklore-hook">{x.hook}</p><p className="lead">{x.summary}</p>{x.sections.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}<aside className="folklore-warning"><b>KEEP THE TIMELINE STRAIGHT</b><p>Nordic folklore changed over centuries. We distinguish Viking-Age and medieval evidence from later Scandinavian folklore, so the stories stay rooted in their proper time.</p></aside><nav className="folklore-next-nav" aria-label="More Dark Folklore"><a href={"/folklore/"+previous.slug}><small>← PREVIOUS STORY</small><strong>{previous.name}</strong></a><a className="folklore-next-primary" href={"/folklore/"+next.slug}><small>READ NEXT →</small><strong>{next.name}</strong></a></nav><div className="backlink"><a href="/folklore">← BACK TO ALL DARK FOLKLORE</a></div></main></Shell>}

const mythFacts=[
  {slug:'horned-helmets',claim:'Vikings wore horned helmets.',verdict:'MYTH',short:'There is no good evidence that Viking-Age warriors wore horned helmets in battle.',detail:'Horned helmets belong far more to later art, opera, costume, and popular imagination than to Viking-Age warfare. Surviving helmets and archaeological evidence do not support the classic horned-warrior image.'},
  {slug:'everyone-was-a-viking',claim:'Everyone in Scandinavia was a Viking.',verdict:'MYTH',short:'“Viking” was tied to activity, not a race or automatic identity for every Scandinavian.',detail:'Most people farmed, traded, crafted, raised families, and lived ordinary lives. Going on a víking expedition was something some people did, not what every Norse person permanently was.'},
  {slug:'valhalla-was-viking-heaven',claim:'All brave warriors went to Valhalla.',verdict:'MYTH',short:'Valhalla was only one destination for some of the battle-slain.',detail:'The surviving traditions are much less tidy than the modern idea of a single Viking heaven. Freyja receives some of the slain, and other dead are connected with Hel, burial mounds, family landscapes, or traditions that do not fit one universal system.'},
  {slug:'berserkers-were-invincible',claim:'Berserkers were drug-crazed superhuman warriors.',verdict:'MOSTLY MYTH',short:'Berserkers appear in the sources, but the famous drug-frenzy explanation is speculative.',detail:'Later literature describes terrifying elite fighters and battle fury, but modern claims about specific intoxicants, supernatural strength, or a standardized berserker ritual often go beyond the evidence.'},
  {slug:'blood-eagle',claim:'The blood eagle was a common Viking execution.',verdict:'UNPROVEN',short:'The blood eagle appears in later literary tradition, but whether it was ever a real historical execution is debated.',detail:'The descriptions are late, literary, and difficult to interpret. It may preserve a memory of violence, a poetic image, a later elaboration, or some combination of these.'},
  {slug:'runes-were-mainly-magic',claim:'Runes were mainly a magical alphabet.',verdict:'MYTH',short:'Runes were first and foremost writing systems.',detail:'Runes absolutely appear in magical and ritual contexts, but they were also used for names, ownership, memorials, messages, commerce, graffiti, prayers, and ordinary writing.'},
  {slug:'shieldmaidens-were-common-armies',claim:'Shield-maidens fought everywhere in large Viking armies.',verdict:'OVERSTATED',short:'Women connected with weapons and warfare existed in the evidence, but the scale and social role are still debated.',detail:'Literature includes warrior women and archaeology has produced complicated graves and weapon associations. That does not justify turning every Norse woman into a front-line soldier, but neither does it justify dismissing all female martial roles.'},
  {slug:'vikings-were-dirty',claim:'Vikings were filthy and never bathed.',verdict:'MYTH',short:'Evidence points to regular grooming and personal care.',detail:'Combs, tweezers, ear spoons, washing customs, and outsider comments all complicate the stereotype of permanently filthy raiders.'},
  {slug:'vikings-only-raided',claim:'Vikings only raided and destroyed.',verdict:'MYTH',short:'Raiding mattered, but Viking-Age Scandinavians also traded, farmed, crafted, migrated, settled, negotiated, and served abroad.',detail:'Violent raids are prominent in written sources because monasteries and political centers recorded attacks that affected them. Archaeology and other records also show extensive trade networks, towns, craft production, farming, colonization, mercenary service, diplomacy, and long-distance movement. Reducing the period to raiding hides most of the society behind the raiders.'},
  {slug:'one-viking-nation',claim:'The Vikings belonged to one united Viking nation.',verdict:'MYTH',short:'Viking-Age Scandinavia was politically fragmented, with shifting rulers, regions, loyalties, and identities.',detail:'People we now group together as Vikings did not belong to a single Viking state. Power was divided among local rulers and emerging kingdoms, while alliances and rivalries changed over time. Modern national labels can also be misleading when projected neatly backward onto the early Viking Age.'},
  {slug:'fixed-nine-worlds-map',claim:'The Norse had one fixed map of exactly nine worlds.',verdict:'OVERSTATED',short:'Old Norse sources mention nine worlds, but they do not give us the tidy universal diagram common in modern illustrations.',detail:'The surviving texts name many mythic places and refer to nine worlds, but they do not preserve a single authoritative map showing nine neatly separated realms in fixed positions. Modern diagrams can be useful teaching aids, but they are reconstructions rather than surviving Viking-Age cosmological charts.'},
  {slug:'loki-was-the-norse-devil',claim:'Loki was the Norse equivalent of Satan.',verdict:'MYTH',short:'Loki is dangerous and destructive in important stories, but he does not fit a simple Christian devil role.',detail:'Loki shifts between companion, problem-maker, helper, outsider, parent of monsters, and eventually enemy of the gods. The surviving myths are complicated, and forcing him into a good-versus-evil Christian framework erases much of that complexity.'}
];

function MythFactCard({x}){return <a href={'/myth-vs-fact/'+x.slug}><small>{x.verdict}</small><h3>{x.claim}</h3><p>{x.short}</p></a>}

function MythVsFact(){return <Shell><Hero image={I.history} eyebrow="MYTH VS FACT" title="WHAT'S TRUE," accent="WHAT ISN'T?" dek="Horned helmets, berserkers, Valhalla, blood eagles, runes, shield-maidens, and the stories that refuse to die."/><main className="mythfact-home"><div className="reading-list">{mythFacts.map(x=><MythFactCard x={x} key={x.slug}/>)}</div></main></Shell>}

function MythFactArticle({slug}){const x=mythFacts.find(x=>x.slug===slug);if(!x)return <NotFound/>;return <Shell articleSupport><main className="mythfact-article"><small>MYTH VS FACT</small><div className={'verdict verdict-'+x.verdict.toLowerCase().replace(/[^a-z]+/g,'-')}>{x.verdict}</div><h1>{x.claim}</h1><p className="lead">{x.short}</p><section><h2>What the evidence says</h2><p>{x.detail}</p></section><p className="backlink"><a href="/myth-vs-fact">← Back to Myth vs Fact</a></p></main></Shell>}

function RunesLanding(){const all=byCategory('runes');const paths=[
  {title:'ELDER OR YOUNGER FUTHARK?',dek:'The biggest beginner mistake is treating every rune row as if it belonged to the Viking Age.',links:[['/runes/elder-futhark','Elder Futhark'],['/runes/younger-futhark','Younger Futhark'],['/runes/anglo-saxon-futhorc','Anglo-Saxon Futhorc'],['/runes/how-runic-inscriptions-work','How Inscriptions Work']]},
  {title:'RUNESTONES',dek:'Names, memorials, status, conversion, travel, family, and power carved into stone.',links:[['/runes/runestones-memory-status-and-power','Why Runestones Were Raised'],['/runes/jelling-stones','The Jelling Stones'],['/runes/runemasters','Runemasters'],['/runes/reading-damaged-runes','Reading Damaged Runes']]},
  {title:'WHAT RUNES COULD — AND COULDN’T — DO',dek:'Historical magical use existed. Modern rune systems often add much more than the evidence can support.',links:[['/runes/runes-and-magic','Runes & Magic'],['/runes/runes-on-amulets','Runes on Amulets'],['/runes/bind-runes-history-and-modern-use','Bind Runes'],['/myth-vs-fact/runes-were-mainly-magic','Myth vs Fact']]},
  {title:'GRAFFITI, STICKS & EVERYDAY WORDS',dek:'Runes were not reserved for priests, warriors, or mysterious ceremonies.',links:[['/runes/bergen-rune-sticks','Bergen Rune-Sticks'],['/runes/runic-graffiti','Runic Graffiti'],['/runes/runes-and-christianity','Runes & Christianity'],['/translator','Rune Converter']]},
];return <Shell><Hero image={I.runes} eyebrow="RUNES / WRITING / MAGIC / INSCRIPTIONS" title="READ THE" accent="RUNES." dek="Start with alphabets, stones, graffiti, amulets, magic, or the simple fact that runes were writing before they became modern mystery symbols."/><main className="myth-discovery runes-discovery"><section className="myth-all"><div className="myth-all-head"><div><h2>EVERY RUNE ARTICLE</h2></div><span>{all.length} ARTICLES</span></div><VisualArchiveList items={all} category="runes"/></section><div className="myth-paths">{paths.map(x=><section className="reading-topic" key={x.title}><h2>{x.title}</h2><p>{x.dek}</p><div className="reading-topic-links">{x.links.map(([h,l])=><a href={h} key={l}>{l}</a>)}</div></section>)}</div><EvidenceGallery page={"/runes"}/></main></Shell>}

function SagasLanding(){const all=byCategory('sagas');const paths=[
  {title:'FEUDS, LAW & PEOPLE MAKING BAD DECISIONS',dek:"The family sagas tell of quarrels, friendships, court cases, and revenge. They can be funny, violent, or sad.",links:[['/sagas/njals-saga','Njáls Saga'],['/sagas/egils-saga','Egils Saga'],['/sagas/laxdaela-saga','Laxdæla Saga'],['/sagas/how-to-read-a-saga','How to Read a Saga']]},
  {title:'OUTLAWS, HAUNTINGS & RESTLESS LANDSCAPES',dek:'Some sagas get much stranger: revenants, curses, haunted places, doomed men, and violence that feels inevitable.',links:[['/sagas/saga-of-the-people-of-eyri','Eyrbyggja Saga'],['/sagas/gisla-saga','Gísla Saga'],['/sagas/hrafnkels-saga','Hrafnkels Saga'],['/folklore/draugr-restless-dead','Draugar']]},
  {title:'DRAGONS, CURSED GOLD & LEGENDARY PASTS',dek:"The legendary sagas tell of dragons, magic swords, distant kingdoms, and heroes who do impossible things.",links:[['/sagas/volsungs-dragons-and-cursed-gold','Völsungs & Dragons'],['/sagas/legendary-sagas-fornaldarsogur','Legendary Sagas'],['/sagas/beowulf-and-the-north','Beowulf & the North'],['/story-hall','Original Fiction']]},
  {title:'EDDAS, KINGS & MEDIEVAL MEMORY',dek:'Some of the texts that preserve myth are not sagas at all — and knowing the difference matters.',links:[['/sagas/poetic-edda-guide','Poetic Edda'],['/sagas/prose-edda-guide','Prose Edda'],['/sagas/hemskringla-guide','Heimskringla'],['/sagas/saxo-and-norse-tradition','Saxo Grammaticus']]},
  {title:'GREENLAND, VINLAND & THE ATLANTIC SAGAS',dek:'Two saga traditions preserve different memories of Norse voyages west, and archaeology gives us something rare: confirmation that people really arrived.',links:[['/sagas/eirik-the-red-saga','Saga of Erik the Red'],['/sagas/saga-of-the-greenlanders','Saga of the Greenlanders'],['/history/greenland-vinland-and-the-west','What Archaeology Confirms']]},
];return <Shell><Hero image={I.sagas} eyebrow="SAGAS / EDDAS / HEROES / OUTLAWS" title="ENTER THE" accent="SAGAS." dek="Feuds, law, monsters, kings, outlaws, doomed families, Atlantic voyages, and some of the strangest literature medieval Europe left behind."/><main className="myth-discovery sagas-discovery"><section className="myth-all"><div className="myth-all-head"><div><h2>EVERY SAGA ARTICLE</h2></div><span>{all.length} GUIDES & STORIES</span></div><VisualArchiveList items={all} category="sagas"/></section><div className="myth-paths">{paths.map(x=><section className="reading-topic" key={x.title}><h2>{x.title}</h2><p>{x.dek}</p><div className="reading-topic-links">{x.links.map(([h,l])=><a href={h} key={l}>{l}</a>)}</div></section>)}</div><EvidenceGallery page={"/sagas"}/></main></Shell>}

function MythologyLanding(){const all=byCategory('mythology');const paths=[
  {title:'MEET THE GODS',dek:"Meet Odin, Thor, Freyja, and the other gods. Learn what they do in the stories and how they are connected.",links:[['/mythology/odin-wanderer-king-seeker','Odin'],['/mythology/thor-defender-of-gods-and-humans','Thor'],['/mythology/freya-seidr-love-and-war','Freyja'],['/mythology/loki-trickster-and-outsider','Loki'],['/mythology/tyr-law-courage-and-fenrir','Týr'],['/mythology/baldr-death-and-return','Baldr'],['/mythology/frigg-queen-and-foreknowledge','Frigg'],['/mythology/freyr-prosperity-peace-and-sacrifice','Freyr'],['/mythology/njord-sea-wealth-and-ships','Njörðr'],['/mythology/skadi-mountains-hunting-and-revenge','Skaði'],['/mythology/heimdall-guardian-of-bifrost','Heimdall'],['/mythology/idunn-and-the-apples','Iðunn']]},
  {title:'WOLVES, SERPENTS, DWARFS & THE DEAD',dek:"Meet wolves, serpents, dwarfs, and other beings. Some help the gods, some threaten them, and some do both.",links:[['/mythology/fenrir-the-great-wolf','Fenrir'],['/mythology/jormungandr-world-serpent','Jörmungandr'],['/mythology/dwarfs-in-norse-myth','Dwarfs'],['/mythology/valkyries-choosers-of-the-slain','Valkyries'],['/mythology/norns-and-fate','Norns'],['/mythology/draugr-the-restless-dead','Draugar'],['/mythology/giants-and-jotnar','Giants & Jötnar']]},
  {title:'SEIÐR, PROPHECY & THE PRICE OF KNOWLEDGE',dek:"The stories describe magic used to learn about the future, help people, or harm enemies. They also show that people could fear those who practiced it.",links:[[magicProject.path,magicProject.title],['/mythology/seidr-volur-and-magic','Seiðr & Völur'],['/mythology/norns-and-fate','Fate & the Norns'],['/mythology/odin-wanderer-king-seeker','Odin & the Runes'],['/runes?q=magic','Runes & Magic']]},
  {title:'YGGDRASIL, HEL, VALHALLA & BEYOND',dek:'There is no single neat fantasy map and no single destination after death. The surviving traditions are stranger than that.',links:[['/mythology/yggdrasil-and-the-nine-worlds','Yggdrasil & the Nine Worlds'],['/mythology/hel-and-the-realm-of-the-dead','Hel'],['/mythology/valhalla-what-it-really-was','Valhalla'],['/mythology?q=Fólkvangr','Fólkvangr']]},
  {title:'RAGNARÖK',dek:'The gods know disaster is coming. That does not mean they can stop it.',links:[['/mythology/ragnarok-doom-of-the-gods','The Doom of the Gods'],['/mythology/fenrir-the-great-wolf','Fenrir'],['/mythology/jormungandr-world-serpent','Jörmungandr'],['/mythology/baldr-death-and-return','Baldr']]},
];return <Shell><Hero image={I.mythology} eyebrow="MYTHS / GODS / MONSTERS / MAGIC" title="ENTER THE" accent="MYTHS." dek="Start with a god, a monster, a world, a death, or the end of everything. There is no required reading order."/><main className="myth-discovery"><section className="myth-all"><div className="myth-all-head"><div><h2>EVERY MYTHOLOGY ARTICLE</h2></div><span>{all.length} STORIES, FIGURES & IDEAS</span></div><VisualArchiveList items={all} category="mythology"/></section><div className="myth-paths">{paths.map(x=><section className="reading-topic" key={x.title}><h2>{x.title}</h2><p>{x.dek}</p><div className="reading-topic-links">{x.links.map(([h,l])=><a href={h} key={l}>{l}</a>)}</div></section>)}</div><EvidenceGallery page={"/mythology"}/></main></Shell>}

function HistoryLanding(){const all=byCategory('history');const paths=[
  {title:'RAIDERS, TRADERS, SETTLERS & SURVIVORS',dek:'The Viking Age was never just one thing. Start with the people themselves and the different lives hidden behind the word “Viking.”',links:[['/history/who-was-a-viking','Who Was a Viking?'],['/history?q=women','Women in the Viking Age'],['/history/farms-families-and-work','Families & Households'],['/history?q=thrall','Slavery & Thralls']]},
  {title:'BERSERKERS, WEAPONS & ARMIES',dek:'Some of the most famous Viking stories come from war. The real history is more interesting than the costume-shop version.',links:[['/history?q=berserk','Berserkers'],['/history?q=weapons','Weapons & Warfare'],['/history?q=army','Great Armies'],['/history?q=fortification','Forts & Defenses']]},
  {title:'LONGSHIPS, VINLAND & THE OPEN SEA',dek:'Ships connected Scandinavia to Britain, Ireland, Iceland, Greenland, Russia, and North America.',links:[['/history/longships-and-seafaring','Longships'],['/history/greenland-vinland-and-the-west','Greenland & Vinland'],['/history?q=Iceland','Iceland'],['/history?q=Varangian','Varangians']]},
  {title:'DUBLIN, SILVER & A CONNECTED WORLD',dek:'The Norse world stretched through ports, markets, river routes, hoards, and human movement across enormous distances.',links:[['/history?q=Dublin','Viking Dublin'],['/history/trade-from-baghdad-to-dublin','Baghdad to Dublin'],['/history?q=silver','Silver & Hoards'],['/history?q=Hedeby','Hedeby'],['/history?q=York','York / Jórvík']]},
  {title:'FARMS, FOOD, CLOTHING & WORK',dek:'Most people spent far more time farming, making, trading, cooking, raising children, and surviving winter than raiding.',links:[['/history/farms-families-and-work','Farms, Families & Work'],['/history?q=food','Food & Feasting'],['/history?q=clothing','Clothing & Textiles'],['/history?q=medicine','Health & Medicine']]},
  {title:'BURIALS, SHIPS, MOUNDS & MEMORY',dek:'How people buried the dead can reveal status, belief, family identity, and changing religious worlds.',links:[['/history?q=burial','Burials & Graves'],['/history?q=Oseberg','Oseberg'],['/history?q=Gokstad','Gokstad'],['/history?q=conversion','Conversion to Christianity']]},
  {title:'NORSE-GAELS & THE IRISH SEA',dek:"Norse communities did not remain separate from their neighbors. Ireland and the Irish Sea became places of conflict, trade, intermarriage, and mixed communities.",links:[['/history/norse-gaels-and-the-irish-sea','Norse-Gaels'],['/history?q=Ireland','Ireland'],['/history?q=Man','Isle of Man'],['/history?q=Dublin','Dublin']]},
];return <Shell><Hero image={I.history} eyebrow="VIKINGS / SHIPS / TRADE / WAR / DAILY LIFE" title="ENTER THE" accent="VIKING WORLD." dek="Start with a raid, a ship, a city, a burial, a family, or a journey west. There is no single Viking story."/><main className="myth-discovery history-discovery"><section className="myth-all"><div className="myth-all-head"><div><h2>EVERY VIKING-AGE ARTICLE</h2></div><span>{all.length} PEOPLE, PLACES & STORIES</span></div><VisualArchiveList items={all} category="history"/></section><div className="myth-paths">{paths.map(x=><section className="reading-topic" key={x.title}><h2>{x.title}</h2><p>{x.dek}</p><div className="reading-topic-links">{x.links.map(([h,l])=><a href={h} key={l}>{l}</a>)}</div></section>)}</div><EvidenceGallery page={"/history"}/></main></Shell>}


function ContinueExploring({category}){const picks={
  mythology:[['/myth-vs-fact','Myth vs Fact'],['/folklore','Dark Folklore'],['/quiz','Which Norse Figure?']],
  history:[['/timeline','Viking Age Timeline'],['/atlas','Places & Atlas'],['/books/best-viking-age-history-books','History Books']],
  runes:[['/translator','Rune Converter'],['/names','Norse Names'],['/books/best-books-on-runes','Rune Books']],
  sagas:[['/story-hall','Story Hall'],['/books/best-saga-translations','Saga Translations'],['/choose-your-fate','Choose Your Fate']]
}[category]||[['/explore','Explore Everything'],['/search','Search'],['/myth-vs-fact','Myth vs Fact']];return <aside className="continue-strip"><small>KEEP EXPLORING</small><div>{picks.map(([h,l])=><a href={h} key={h}>{l}<span>→</span></a>)}</div></aside>}

function VisualDiagram({d}){return <div className="visual-diagram"><small>{d.title}</small><div className="diagram-map"><div className="diagram-core">{d.center}</div>{d.nodes.slice(0,6).map((n,i)=><span className={'diagram-node node-'+i} key={n}>{n}</span>)}</div></div>}
const visualCategoryNotes={
mythology:["MYTH & SOURCE","Mythic stories survive through poems, prose, archaeology, names, and later interpretation."],
history:["HISTORY & EVIDENCE","Written sources, archaeology, material culture, and modern scholarship do not always tell the same story."],
runes:["INSCRIPTIONS & CONTEXT","Runes are writing first. Meaning depends on date, language, object, carving, and context."],
sagas:["STORY & MEMORY","The sagas preserve extraordinary literature and stories and memories passed down over time, but they are not documentary transcripts."]
};
const relatedTerms={mythology:['odin','thor','freya','loki','tyr','baldr','frigg','freyr','njord','skadi','heimdall','idunn','fenrir','jormungandr','valkyr','norn','seidr','hel','valhalla','ragnarok','yggdrasil','giant','jot','dwarf','draugr','magic','fate','dead'],history:['viking','ship','trade','silver','burial','war','weapon','women','farm','dublin','york','vinland','greenland','ireland','settlement','conversion','army','king'],runes:['rune','futhark','stone','inscription','magic','jelling','bergen','amulet','graffiti','christian','literacy'],sagas:['saga','edda','hero','outlaw','king','vinland','greenland','dragon','haunting','iceland','poetry']};
const articleProductLinks={
  'runes/elder-futhark':{title:'Practice the Elder Futhark',detail:'A printable reference and practice pack for the older 24-rune alphabet.',href:'https://payhip.com/b/FfYPT'},
  'runes/younger-futhark':{title:'Practice Viking-Age Younger Futhark',detail:'A printable guide to the 16-rune alphabet used during the Viking Age.',href:'https://payhip.com/b/W76en'},
  'runes/how-runic-inscriptions-work':{title:'Learn Viking-Age rune forms',detail:'Practice recognizing Younger Futhark runes alongside the historical explanations.',href:'https://payhip.com/b/W76en'},
  'mythology/odin-wanderer-king-seeker':{title:'Explore Norse gods and creatures',detail:'An illustrated introduction to the figures behind the surviving myths.',href:'https://payhip.com/b/3g7BK'},
  'mythology/thor-defender-of-gods-and-humans':{title:'Explore Norse gods and creatures',detail:'Meet Thor and other mythological figures in the illustrated field guide.',href:'https://payhip.com/b/3g7BK'},
  'mythology/fenrir-the-great-wolf':{title:'Explore Norse gods and creatures',detail:'Discover the gods and creatures of Norse mythology in one illustrated guide.',href:'https://payhip.com/b/3g7BK'},
  'sagas/volsungs-dragons-and-cursed-gold':{title:'Build your own Norse-inspired saga',detail:'Story prompts and worksheets for turning legendary themes into original fiction.',href:'https://payhip.com/b/roW6g'},
  'runes/anglo-saxon-futhorc':{title:'Start with the older rune alphabet',detail:'Use the Elder Futhark practice pack to learn the 24-rune system before comparing it with Futhorc.',href:'https://payhip.com/b/FfYPT'},
  'runes/rune-names-and-modern-meanings':{title:'Learn the rune forms and sound values',detail:'Practice the older 24-rune alphabet with a printable reference guide.',href:'https://payhip.com/b/FfYPT'},
  'runes/runestones-memory-status-and-power':{title:'Practice Viking-Age rune forms',detail:'A reference and practice pack for the 16-rune Younger Futhark alphabet.',href:'https://payhip.com/b/W76en'},
  'mythology/freya-seidr-love-and-war':{title:'Explore Norse gods and creatures',detail:'An illustrated introduction to Freyja and other figures in the Norse mythic world.',href:'https://payhip.com/b/3g7BK'},
  'mythology/loki-trickster-and-outsider':{title:'Explore Norse gods and creatures',detail:'Meet Loki and other mythological figures in the illustrated field guide.',href:'https://payhip.com/b/3g7BK'},
  'sagas/how-to-read-a-saga':{title:'Write a story of your own',detail:'Modern Norse-inspired story prompts and worksheets for your own original fiction.',href:'https://payhip.com/b/roW6g'},
  'sagas/legendary-sagas-fornaldarsogur':{title:'Build your own Norse-inspired adventure',detail:'Use original prompts and worksheets to develop your characters, places, and complications.',href:'https://payhip.com/b/roW6g'}
};
function ArticleProductLink({category,slug}){const item=articleProductLinks[category+'/'+slug];if(!item)return null;const product=nomadProducts.find(p=>p.href===item.href);if(!product)return null;return <aside className="article-product-link product-offer" aria-label="Related digital guide"><img className="product-offer-cover" src={product.cover} alt={product.title+' cover'} loading="lazy" width="600" height="780"/><div><small>FROM THE NORSE NOMAD SHOP</small><h3>{item.title}</h3><p>{item.detail}</p><ul>{product.details.slice(0,3).map(detail=><li key={detail}>{detail}</li>)}</ul><a href={product.href} target="_blank" rel="noopener noreferrer">View {product.category==='Writing Kits'?'the writing kit':'the guide'} on Payhip — ${product.price.toFixed(2)} USD ↗</a><span>Digital download. See the full contents and checkout on Payhip.</span></div></aside>}

function RelatedArticles({category,slug}){const current=findArticle(category,slug);if(!current)return null;const words=(current.title+' '+current.summary+' '+current.sections.map(x=>x.join(' ')).join(' ')).toLowerCase();const terms=relatedTerms[category]||[];const scored=articles.filter(x=>x.slug!==slug).map(x=>{const hay=(x.title+' '+x.summary+' '+x.tag+' '+x.slug).toLowerCase();let score=x.category===category?3:0;for(const t of terms)if(words.includes(t)&&hay.includes(t))score+=2;if(words.includes('rune')&&x.category==='runes')score+=3;if(words.includes('saga')&&x.category==='sagas')score+=3;if((words.includes('viking')||words.includes('archaeolog'))&&x.category==='history')score+=2;if((words.includes('god')||words.includes('myth'))&&x.category==='mythology')score+=2;return{x,score}}).filter(y=>y.score>0).sort((a,b)=>b.score-a.score||a.x.title.localeCompare(b.x.title)).slice(0,4).map(y=>y.x);return <section className="related-block"><div className="related-head"><small>KEEP EXPLORING</small><h2>FOLLOW THE THREAD</h2></div><div className="visual-story-grid related-visual">{scored.map(x=><VisualStoryCard key={x.category+x.slug} href={'/'+x.category+'/'+x.slug} label={x.category+' / '+x.tag} title={x.title} summary={x.summary} image={articleTileImage(x.category,x.slug)}/>)}</div><div className="related-paths"><a href="/myth-vs-fact">MYTH VS FACT →</a><a href="/sources">HOW WE KNOW →</a><a href="/explore">EXPLORE EVERYTHING →</a></div></section>}
function FreyjaFeaturePanels({visual}){return <section className="freyja-feature"><article className="parchment-card freyja-glance"><small>QUICK LOOK</small><div className="glance-list">{visual.facts.map(([k,val])=><div key={k}><b>{k}</b><span>{val}</span></div>)}</div></article><article className="parchment-card freyja-domain"><small>WHAT FREYJA IS KNOWN FOR</small><div className="domain-grid"><span>LOVE & DESIRE</span><span>SEIÐR & MAGIC</span><span>WAR & THE SLAIN</span><span>BRÍSINGAMEN</span><span>CATS & CHARIOT</span><span>FALCON CLOAK</span></div></article><article className="parchment-card freyja-story"><small>WHY FREYJA IS DIFFERENT</small><h2>LOVE, MAGIC, WEALTH — AND THE DEAD</h2><p>Freyja refuses to fit into one tidy box. She is tied to beauty and desire, but also to dangerous magic, status, battle, grief, and the dead. That mix is a big part of what makes her one of the most fascinating figures in Norse myth.</p></article><article className="parchment-card freyja-notes"><small>THINGS WORTH KNOWING</small>{visual.callouts.map(([h,p])=><div key={h}><b>{h}</b><p>{p}</p></div>)}</article></section>}
function ArticleParagraph({text,links=[]}){
 const link=links.find(link=>text.includes(link.text));
 const product=link&&printedProducts.find(product=>product.id===link.productId||product.legacyIds?.includes(link.productId));
 if(!product)return <GlossaryText text={text}/>;
 const offset=text.indexOf(link.text);
 const checkout=printedCheckout(product);
 return <><GlossaryText text={text.slice(0,offset)}/><a className="glossary-inline" href={checkout.href} title={product.title+' on '+checkout.provider} aria-label={link.text+' — view our raven T-shirt on '+checkout.provider}>{link.text}</a><GlossaryText text={text.slice(offset+link.text.length)}/></>;
}

const readingLinksByTitle = {
  "Hávamál": "https://vsnr.org/wp-content/uploads/2023/02/Havamal-complete.pdf",
  "Poetic Edda": "https://openedda.is/",
  "Prose Edda": "https://openedda.is/",
  "Snorri Sturluson, Prose Edda": "https://openedda.is/",
  "Njáls saga": "https://sagadb.org/brennu-njals_saga.en",
  "Brennu-Njáls saga": "https://sagadb.org/brennu-njals_saga.en",
  "Egils saga": "https://sagadb.org/egils_saga.en",
  "Laxdæla saga": "https://sagadb.org/laxdaela_saga.en",
  "Grettis saga": "https://sagadb.org/grettis_saga.en",
  "Eyrbyggja saga": "https://sagadb.org/eyrbyggja_saga.en",
  "Eiríks saga rauða": "https://sagadb.org/eiriks_saga_rauda.en",
  "Saga of Erik the Red": "https://sagadb.org/eiriks_saga_rauda.en"
};

const articleReadingLinks = {
  "dublin-viking-city": [
    [
      "Annals of Ulster — the naval camp at Dublin (U841.4)",
      "https://celt.ucc.ie/published/T100001A/text411.html"
    ],
    [
      "Fishamble Street excavation report",
      "https://excavations.ie/report/1976/Dublin/0032165/"
    ],
    [
      "Temple Bar West excavations and finds (Dublin City Council, PDF)",
      "https://www.dublincity.ie/sites/default/files/media/file-uploads/2018-06/DCAA.01.27_Temple_Bar_West.pdf"
    ],
    [
      "Viking collection — National Museum of Ireland",
      "https://source.museum.ie/en-ie/collections-research/irish-antiquities-division-collections/collections-list-%281%29/viking"
    ]
  ],
  "viking-age-childhood": [
    [
      "Children in Viking-age Worlds — burials, childhood mobility, and play",
      "https://www.tandfonline.com/doi/full/10.1080/17585716.2025.2585707"
    ],
    [
      "The Archaeology of Childhood in Scandinavian Scotland (PDF)",
      "https://onlineacademiccommunity.uvic.ca/emcguire/wp-content/uploads/sites/1940/2019/01/McGuire.pdf"
    ],
    [
      "Children in Viking Studies — skeletal evidence and material culture",
      "https://theposthole.org/issues/47/2"
    ]
  ]
};

function ReferenceArticle({category,slug}){
const a=findArticle(category,slug);if(!a)return <NotFound/>;
const explicitReadingLinks = articleReadingLinks[slug] ?? a.sourceLinks ?? [];
const readingLinks = [
  ...explicitReadingLinks,
  ...(articleReadingLinks[slug] ? [] : a.sources
    .filter(label => Object.hasOwn(readingLinksByTitle, label) && !explicitReadingLinks.some(([linkedLabel]) => linkedLabel === label))
    .map(label => [label, readingLinksByTitle[label]]))
].filter(([label, href]) => label && href?.trim());
const v=getArticleVisual(category,slug);
const isFenrir=category==='mythology'&&slug==='fenrir-the-great-wolf';
const image=isFenrir?'https://upload.wikimedia.org/wikipedia/commons/1/18/Tyr_and_Fenrir-John_Bauer.jpg':(v?.hero||data[category]?.[0]);
return <Shell articleSupport><main className="magazine-article">
<header className="magazine-article-heading"><a className="magazine-eyebrow" href={'/'+category}>{category}</a><h1>{a.title}</h1><p className="magazine-standfirst">{a.summary}</p>{category==='sagas'&&slug==='laxdaela-saga'&&<p><a href="/sagas/read-laxdaela-saga">Read the full Laxdæla Saga</a> · <a href="/sagas/read-laxdaela-saga#chapter-4">Jump to Auð’s story in Chapter IV</a></p>}</header>
<figure className={'magazine-article-art'+(isFenrir?' is-historical':'')}><img src={image} alt={isFenrir?'Týr places his hand in Fenrir’s mouth in John Bauer’s 1911 illustration':'Illustrative artwork accompanying '+a.title} style={{objectPosition:v?.heroPosition||'center'}}/><figcaption>{isFenrir?<><cite>Týr and Fenrir</cite>, John Bauer, 1911. Public domain. A modern illustration of the medieval story, not Viking-Age evidence. <a href="https://commons.wikimedia.org/wiki/File:Tyr_and_Fenrir-John_Bauer.jpg" target="_blank" rel="noopener noreferrer">Image source</a></>:'Illustrative artwork; historical objects below are credited separately.'}</figcaption></figure>
<div className="magazine-article-layout"><aside className="magazine-contents"><details><summary>In this article</summary><nav aria-label="Article sections">{a.sections.map(([h],i)=><a href={'#section-'+i} key={h}>{h}</a>)}</nav></details></aside>
<article className="magazine-reading">{a.sections.map(([h,p],i)=><section id={'section-'+i} key={h}><h2>{h}</h2>{p.split(/\n\n+/).map((paragraph,j)=><p key={j}><ArticleParagraph text={paragraph} links={j===0?a.productLinks?.filter(link=>link.section===h):[]}/></p>)}</section>)}
{a.editorialNote&&<p className="magazine-editor-note">{a.editorialNote}</p>}
<EvidenceGallery page={'/'+category+'/'+slug}/>
{readingLinks.length > 0 && <aside className="magazine-sources"><h2>Sources & further reading</h2><ul>
{readingLinks.map(([label,href]) => <li key={label}><a href={href} style={{textDecoration:"underline"}}>{label}</a></li>)}
</ul></aside>}
<ArticleProductLink category={category} slug={slug}/>
{isFenrir&&<aside className="magazine-sources"><h2>The Raven’s Dispatch</h2><p>Get more illustrated Norse myths, Viking history, and the sources behind the stories.</p><nav aria-label="Newsletter links"><a href={ravenDispatchSignupUrl}>Browse all issues</a><a href="/newsletter/why-the-gods-bound-fenrir">Read the original newsletter edition</a></nav></aside>}</article></div>
{(slug==='viking-age-childhood'||slug==='farms-families-and-work'||slug==='odin-wanderer-king-seeker')&&<section className="related-block"><div className="related-head"><h2>Read next</h2></div><div className="related-grid"><a href={yulePath}><small>HISTORY</small><h3>{yuleEssay.title}</h3><p>{yuleEssay.summary}</p></a></div></section>}<RelatedArticles category={category} slug={slug}/><p className="magazine-back"><a href={'/'+category}>Back to {category}</a></p></main></Shell>}
const storyHallStories=[
  {slug:'the-third-oar',tag:'SEA HORROR',title:'The Third Oar',dek:'A crew counts twelve men. At sunset, thirteen oars begin moving.',body:[['The first sign','No one notices the extra rhythm until the sea goes flat. Twelve men sit at the benches, but one more oar dips on the starboard side, perfectly timed, rising wet and black from the water.'],['The rule','The helmsman orders everyone to keep rowing and not look over the side. One man laughs. Another begins praying. The extra oar never misses a stroke.'],['What came aboard','Near midnight the thirteenth oar stops. Something climbs the hull where no ladder hangs. By dawn, the crew counts twelve men again — but nobody can remember the face of the one who is missing.']]},
  {slug:'the-mound-that-breathed',tag:'BURIAL HORROR',title:'The Mound That Breathed',dek:'Every winter the snow melts first over one grave.',body:[['The warm earth','The mound stands above the farm, older than the house and older than anyone living remembers. Frost hardens the fields, but the grass over the grave stays green.'],['The opening','A boy finds a seam in the earth and hears air moving through it, slow and deep, like sleep. He widens the gap with a spade.'],['The return','That night every dog in the valley hides under furniture. By morning, the mound has closed itself. There are bare footprints in the snow leading toward the farmhouse.']]},
  {slug:'the-woman-in-the-fog',tag:'FOLK HORROR',title:'The Woman in the Fog',dek:'She knows your name before you tell her.',body:[['The road','A traveler loses the path between two valleys as fog settles over the birch woods. A woman waits beside the road in a red cloak, barefoot despite the cold.'],['The bargain','She offers to guide him if he promises not to speak her name aloud, though he has never heard it. He agrees because darkness is coming.'],['The mistake','At the edge of the village she smiles and tells him her name. He repeats it without thinking. The villagers later find his footprints ending in the road, as if he stepped upward into the air.']]}
];

function StoryHall(){return <Shell><Hero image={I.sagas} eyebrow="THE STORY HALL / ORIGINAL FICTION" title="STORIES FOR" accent="AFTER DARK." dek="Original Norse-inspired horror, legend, and historical fiction — clearly separated from the source-based archive."/><main className="storyhall"><div className="visual-story-grid">{storyHallStories.map(x=><VisualStoryCard key={x.slug} href={'/story-hall/'+x.slug} label={x.tag} title={x.title} summary={x.dek} image={I.sagas}/>)}</div></main></Shell>}

function StoryHallArticle({slug}){const x=storyHallStories.find(x=>x.slug===slug);if(!x)return <NotFound/>;return <Shell articleSupport><main className="story-article"><small>THE STORY HALL / {x.tag} / FICTION</small><h1>{x.title}</h1><p className="lead">{x.dek}</p>{x.body.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}<aside><b>ORIGINAL FICTION</b><p>This story is entertainment inspired by northern settings and motifs. It is not presented as a historical source, saga translation, or surviving folktale.</p></aside><div className="backlink"><a href="/story-hall">← BACK TO THE STORY HALL</a></div></main></Shell>}

const timelineEvents=[
  ['c. 750','Ribe and early trading towns grow','Long-distance exchange networks are already tying Scandinavia into the wider world.'],
  ['793','Lindisfarne is raided','The attack becomes one of the conventional markers for the beginning of the Viking Age in western European history.'],
  ['c. 800–850','Raiding expands into settlement','Scandinavian groups begin spending longer periods abroad, wintering, trading, conquering, and settling.'],
  ['865','The Great Heathen Army enters England','A large Scandinavian force campaigns across several Anglo-Saxon kingdoms.'],
  ['c. 870','Iceland is settled','Norse settlers and others from the North Atlantic world establish permanent communities.'],
  ['911','Rollo receives land in Francia','The settlement that becomes Normandy emerges from negotiation between Scandinavian leaders and Frankish rulers.'],
  ['c. 980','Greenland settlement begins','Norse communities are established in Greenland.'],
  ['c. 1000','Norse reach North America','L’Anse aux Meadows confirms a Norse presence in Newfoundland around this period.'],
  ['1016','Cnut becomes king of England','Cnut later rules a North Sea empire linking England, Denmark, and Norway.'],
  ['1066','Stamford Bridge and Hastings','Harald Hardrada is defeated in England shortly before the Norman conquest; 1066 is often used as a conventional endpoint for the Viking Age.']
];

function Timeline(){return <Shell><Hero image={I.history} eyebrow="TIMELINE / VIKING AGE" title="THE WORLD" accent="IN MOTION." dek="A visual route through raids, settlement, trade, kingdoms, Atlantic crossings, and the events that reshaped northern Europe."/><main className="timeline-page"><div className="timeline-line">{timelineEvents.map(([year,title,desc],i)=><article key={year+title}><div className="timeline-year">{year}</div><div className="timeline-dot"></div><div className="timeline-copy"><small>{String(i+1).padStart(2,'0')}</small><h2>{title}</h2><p>{desc}</p></div></article>)}</div><div className="timeline-cta"><a href="/history">EXPLORE THE VIKING WORLD →</a></div></main></Shell>}

const atlasPlaces=[
  {name:'Dublin',region:'IRELAND',type:'PORT / KINGDOM',text:'A major Norse and later Norse-Gaelic center shaped by trade, warfare, settlement, and cultural mixing.',link:'/history?q=Dublin'},
  {name:'Jórvík / York',region:'ENGLAND',type:'CITY / KINGDOM',text:'A Scandinavian-ruled city where archaeology reveals craft, commerce, migration, and urban life.',link:'/history?q=York'},
  {name:'Hedeby',region:'DENMARK / GERMANY',type:'TRADE TOWN',text:'One of the Viking Age’s most important commercial centers, linking the North Sea, Baltic, and continental routes.',link:'/history?q=Hedeby'},
  {name:'Birka',region:'SWEDEN',type:'TRADE TOWN',text:'A major settlement tied to eastern trade, craft production, elite burial, and far-reaching exchange.',link:'/history?q=Birka'},
  {name:'Iceland',region:'NORTH ATLANTIC',type:'SETTLEMENT',text:'A society whose settlement history, law, manuscripts, and sagas became central to what survives of the Norse world.',link:'/history?q=Iceland'},
  {name:'Greenland',region:'NORTH ATLANTIC',type:'SETTLEMENT',text:'Norse communities survived for centuries on the edge of the Atlantic world.',link:'/history/greenland-vinland-and-the-west'},
  {name:"L'Anse aux Meadows",region:'NEWFOUNDLAND',type:'NORSE SITE',text:'The archaeological site that confirms a Norse presence in North America around the year 1000.',link:'/history/greenland-vinland-and-the-west'},
  {name:'Isle of Man',region:'IRISH SEA',type:'NORSE-GAELIC',text:'A crossroads of Scandinavian and Gaelic culture visible in place-names, sculpture, burial, and political history.',link:'/history/norse-gaels-and-the-irish-sea'},
  {name:'Kaupang',region:'NORWAY',type:'TRADE TOWN',text:'An early urban and trading center showing how commerce connected Scandinavia to wider exchange networks.',link:'/history/trade-from-baghdad-to-dublin'}
];

function Atlas(){return <Shell><Hero image={I.history} eyebrow="PLACES / PORTS / ROUTES / SETTLEMENTS" title="THE NORSE" accent="WORLD MAP." dek="Find Viking-Age ports, settlements, and trading towns on the map, then explore each place below."/><main className="atlas-page"><AtlasMap places={atlasPlaces}/><div className="atlas-grid">{atlasPlaces.map((x,i)=><a href={x.link} key={x.name}><span>{String(i+1).padStart(2,'0')}</span><small>{x.region} / {x.type}</small><h2>{x.name}</h2><p>{x.text}</p><b>EXPLORE PLACE →</b></a>)}</div><section className="atlas-note"><b>WHY THERE'S NO FAKE “VIKING MAP” HERE</b><p>Political borders, identities, and routes changed throughout the period. We show places as parts of changing historical networks, rather than inventing a single, fixed Viking empire.</p></section></main></Shell>}

const rabbitHoles=[
  ['/mythology/fenrir-the-great-wolf','Fenrir'],
  ['/mythology/skadi-mountains-hunting-and-revenge','Skaði'],
  ['/folklore/mara-night-rider','The Mara'],
  ['/myth-vs-fact/blood-eagle','The Blood Eagle'],
  ['/history/greenland-vinland-and-the-west','Vinland'],
  ['/history/norse-gaels-and-the-irish-sea','The Norse-Gaels'],
  ['/runes/runes-and-magic','Runes & Magic'],
  ['/sagas/volsungs-dragons-and-cursed-gold','Dragons & Cursed Gold'],
  ['/choose-your-fate','Choose Your Fate'],
  ['/story-hall/the-mound-that-breathed','The Mound That Breathed']
];

function RabbitHole(){const[current,setCurrent]=React.useState(null);const pick=()=>{let n=Math.floor(Math.random()*rabbitHoles.length);if(current&&rabbitHoles[n][0]===current[0])n=(n+1)%rabbitHoles.length;setCurrent(rabbitHoles[n])};return <section className="rabbit-hole"><small>CAN'T DECIDE?</small><h2>FALL DOWN A RANDOM RABBIT HOLE.</h2><p>One click. One strange corner of the Norse world.</p>{current?<div className="rabbit-result"><span>YOUR NEXT STOP</span><h3>{current[1]}</h3><a href={current[0]}>GO THERE →</a><button onClick={pick}>PICK ANOTHER</button></div>:<button className="rabbit-pick" onClick={pick}>SURPRISE ME →</button>}</section>}

const norseNames=[
  {name:'Eiríkr',sex:'MASCULINE',parts:'ei “ever” + ríkr “ruler / powerful”',note:'A very familiar Old Norse name behind modern Erik / Eric.'},
  {name:'Leifr',sex:'MASCULINE',parts:'“heir / descendant”',note:'Known from figures such as Leifr Eiríksson.'},
  {name:'Bjǫrn',sex:'MASCULINE',parts:'“bear”',note:'A common name element and personal name across Scandinavia.'},
  {name:'Haraldr',sex:'MASCULINE',parts:'hari “army” + valdr “ruler”',note:'A royal name carried by several Scandinavian rulers.'},
  {name:'Gunnarr',sex:'MASCULINE',parts:'gunnr “battle” + arr / herr element',note:'Common in saga tradition and medieval Scandinavian naming.'},
  {name:'Sigurðr',sex:'MASCULINE',parts:'sigr “victory” + varðr “guardian”',note:'Famous from heroic legend as well as historical naming.'},
  {name:'Freydís',sex:'FEMININE',parts:'Frey- + dís “woman / female supernatural being”',note:'Known from the Vinland sagas.'},
  {name:'Guðrún',sex:'FEMININE',parts:'guð “god” + rún “secret / rune”',note:'One of the best-known women’s names in saga and heroic literature.'},
  {name:'Sigríðr',sex:'FEMININE',parts:'sigr “victory” + fríðr “beautiful / beloved”',note:'A widespread medieval Scandinavian name.'},
  {name:'Ástríðr',sex:'FEMININE',parts:'áss “god” + fríðr “beautiful / beloved”',note:'Source of modern Astrid.'},
  {name:'Helga',sex:'FEMININE',parts:'heilagr / helgi “holy / sacred”',note:'A common name in medieval Scandinavian sources.'},
  {name:'Þórunn',sex:'FEMININE',parts:'Þórr “Thor” + unnr element',note:'A theophoric name invoking Thor in its first element.'}
];

function NameExplorer(){const[filter,setFilter]=React.useState('ALL'),[pick,setPick]=React.useState(null);const pool=filter==='ALL'?norseNames:norseNames.filter(x=>x.sex===filter);const choose=()=>setPick(pool[Math.floor(Math.random()*pool.length)]);return <Shell><Hero image={I.runes} eyebrow="NAMES / LANGUAGE / HISTORY" title="NORSE NAME" accent="EXPLORER." dek="Browse real Old Norse names, see what their elements mean, and avoid the made-up fantasy-name trap."/><main className="name-page"><section className="myth-invite"><small>CURATED, NOT GENERATED FROM NONSENSE</small><h2>REAL NAMES. REAL ELEMENTS.</h2><p>This tool does not mash random syllables together and call the result “Viking.” It uses attested Old Norse names and gives a short explanation of their elements.</p></section><div className="name-controls"><button className={filter==='ALL'?'active':''} onClick={()=>{setFilter('ALL');setPick(null)}}>ALL</button><button className={filter==='MASCULINE'?'active':''} onClick={()=>{setFilter('MASCULINE');setPick(null)}}>MASCULINE</button><button className={filter==='FEMININE'?'active':''} onClick={()=>{setFilter('FEMININE');setPick(null)}}>FEMININE</button><button className="name-random" onClick={choose}>PICK ONE FOR ME →</button></div>{pick&&<section className="name-feature"><small>RANDOM PICK / {pick.sex}</small><h2>{pick.name}</h2><p className="name-meaning">{pick.parts}</p><p>{pick.note}</p></section>}<div className="name-grid">{pool.map(x=><article key={x.name}><small>{x.sex}</small><h2>{x.name}</h2><b>{x.parts}</b><p>{x.note}</p></article>)}</div><aside className="atlas-note"><b>ABOUT NAME “MEANINGS”</b><p>Old Norse compound names are built from historical name elements, but a name is not always a literal sentence describing its bearer. Meanings here explain the elements, not a magical personality reading.</p></aside></main></Shell>}

const posts=[[yuleLadsEssay.slug,'FOLKLORE',yuleLadsEssay.title,yuleLadsEssay.summary,yuleLadsEssay.date],...archaeologyStories.map(a=>[a.slug,a.category,a.title,a.summary,a.date]),...holidayStories.map(a=>[a.slug,a.category,a.title,a.summary,a.date]),...livingTraditions.map(a=>[a.slug,'LIVING TRADITIONS',a.title,a.summary,a.date]),[yuleEssay.slug, 'HISTORY', yuleEssay.title, yuleEssay.summary, yuleEssay.date],[allfatherEssay.slug, 'OPINION', allfatherEssay.title, allfatherEssay.summary],[freyjaCats.slug, 'MYTHOLOGY', freyjaCats.title, freyjaCats.summary],[odinJesusEssay.slug, 'OPINION', odinJesusEssay.title, odinJesusEssay.summary],['who-were-the-vikings','HISTORY','Who Were the Vikings, Really?','Raiders were real. So were farmers, merchants, poets, lawmakers, settlers, and craftspeople.'],['runes-are-writing','RUNES','Runes Were Writing Before They Were Mystical Symbols','The runic alphabets were practical writing systems used across centuries.'],['nine-worlds','MYTHOLOGY','Did the Norse Really Have Nine Worlds?','The number nine matters in Norse myth, but the familiar modern map is tidier than the sources.'],['vinland','HISTORY','Vinland: Saga, Archaeology, and the Atlantic','A case where medieval narrative and archaeology genuinely meet.'],...yuleLadProfiles.map(p=>[p.slug,'FOLKLORE',p.title,p.summary,p.date])];
function LatestDiscovery(){return <section className="latest-discovery" aria-labelledby="latest-discovery-title"><div><p className="latest-discovery-kicker">NEW ON NORSE NOMAD · NOVEMBER 17, 2026</p><h2 id="latest-discovery-title">NEW VIKING TREASURE.<br/>ONE VERY RARE KING.</h2><p>Explore the Mørstad Hoard through real museum photographs—and discover the rare Olav coin found among thousands of pieces of silver.</p><a href="/discoveries/morstad-hoard">SEE THE DISCOVERY →</a></div><figure><a href="/discoveries/morstad-hoard" aria-label="Read about the Mørstad treasure"><img src="https://www.khm.uio.no/om/aktuelt/aktuelle-saker/bildekarusell-olav/3-both-sides-olavmynt-lacl.webp" width="1920" height="1081" loading="lazy" alt="Both sides of the rare silver Olav Haraldsson coin from the Mørstad Hoard."/></a><figcaption>Photo: Lill-Ann Chepstow-Lusty / Museum of Cultural History, UiO</figcaption></figure></section>}
function HomeOffers(){const guide=nomadProducts.find(p=>p.id==='elder-futhark');return <section className="home-offers" aria-labelledby="home-offers-title"><header><small>MADE BY ERIN CARNEY</small><h2 id="home-offers-title">Guides &amp; custom design</h2></header><div className="home-offer-grid"><article className="home-offer-card"><img src={guide.cover} alt={guide.title+' cover'} loading="lazy" width="600" height="780"/><div><small>PRINTABLE GUIDE · ${guide.price.toFixed(2)} USD</small><h3>Practice the Elder Futhark</h3><p>A reference guide, rune charts, writing practice, and a self-test. Includes US Letter and A4 files.</p><a href={guide.href} target="_blank" rel="noopener noreferrer">View the pack on Payhip ↗</a></div></article><article className="home-offer-card"><img src="/images/portfolio/daybreak-cafe.webp" alt="Daybreak Café social graphic, an illustrative portfolio concept" loading="lazy" width="1448" height="1086"/><div><small>CUSTOM DESIGN · $25 USD</small><h3>One graphic for your next post</h3><p>A custom social graphic in one agreed size, with one revision and a PNG or JPG ready to post.</p><a href="/hire-me#social-graphic-offer">See the $25 design offer →</a></div></article></div></section>}
function YulePhotoCredit(){return <span className="magazine-credit">Modern reconstructed Viking hall, Lofotr, Norway. Photo: <a href={yuleEssay.cover.source}>{yuleEssay.cover.credit}</a> · <a href={yuleEssay.cover.license}>CC BY 2.0</a>.</span>}
function YuleLead(){const {title,summary,date,displayDate,cover}=yuleLadsEssay;return <article className="magazine-lead"><div><a className="magazine-picture" href={yuleLadsPath}><img src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} loading="lazy"/></a><span className="magazine-credit">Original AI-generated folklore illustration.</span></div><div><p className="magazine-eyebrow">Folklore · <time dateTime={date}>{displayDate}</time></p><h2><a href={yuleLadsPath}>{title}</a></h2><p>{summary}</p><a className="magazine-link" href={yuleLadsPath}>Read the article</a></div></article>}
function LatestJournal(){return <section className="magazine-editors journal-index" aria-labelledby="latest-journal"><header><h2 id="latest-journal">Latest from the Journal</h2></header><div className="visual-story-grid">{archaeologyStories.map(a=><VisualStoryCard key={a.slug} href={'/blog/'+a.slug} label={a.category} title={a.title} summary={a.summary} image={a.cover.src}/>)}</div><YuleLead/><YuleLadGallery compact/><div className="reading-list">{posts.filter(([slug])=>slug!==yuleLadsEssay.slug&&!archaeologyStories.some(a=>a.slug===slug)).slice(0,2).map(([slug,tag,title,summary])=><a key={slug} href={'/blog/'+slug}><small>{tag}</small><h3>{title}</h3><p>{summary}</p></a>)}</div><a className="magazine-link" href="/blog">Browse the Journal</a></section>}
function articleTileImage(category,slug){
  if(category==='mythology'&&slug==='fenrir-the-great-wolf')return 'https://upload.wikimedia.org/wikipedia/commons/1/18/Tyr_and_Fenrir-John_Bauer.jpg';
  return Object.values(evidencePhotos).find(p=>p.href==='/'+category+'/'+slug)?.src||getArticleVisual(category,slug)?.hero||I[category]||I.blog;
}
function journalTileImage(href,tag){
  const slug=href.split('/').pop();
  const essay=[...archaeologyStories,...livingTraditions,...holidayStories,yuleLadsEssay,yuleEssay,allfatherEssay,freyjaCats,odinJesusEssay,...yuleLadProfiles].find(x=>x.slug===slug);
  if(essay===allfatherEssay)return '/images/odin.webp';
  if(essay?.cover?.src)return essay.cover.src;
  if(href.startsWith('/mythology/')||href.startsWith('/history/'))return articleTileImage(href.split('/')[1],slug);
  return I[tag.toLowerCase()]||I.blog;
}
function VisualStoryCard({href,label,title,summary,image,credit,product=false}){
  const evidence=Object.values(evidencePhotos).find(p=>p.src===image);
  const actualCredit=credit||(image.includes('Tyr_and_Fenrir-John_Bauer')?<>Týr and Fenrir, John Bauer (1911) · <a href="https://commons.wikimedia.org/wiki/File:Tyr_and_Fenrir-John_Bauer.jpg">Public domain artwork</a></>:null)||(evidence?<>{evidence.credit} · <a href={evidence.source}>Image source</a> · {evidence.licenseUrl?<a href={evidence.licenseUrl}>{evidence.license}</a>:evidence.license} (cropped for preview)</>:null);
  return <article className={'visual-story-wrap'+(product?' visual-product':'')}><a className="visual-story-card" href={href}><div className="visual-story-image"><img src={image} alt="" loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.visibility='hidden'}}/></div><div className="visual-story-copy"><small>{label}</small><h3>{title}</h3>{summary&&<p>{summary}</p>}<span className="visual-more" aria-hidden="true">Explore →</span></div></a>{actualCredit&&<div className="visual-credit">{actualCredit}</div>}</article>
}
function VisualArchiveList({items,category}){
  const [query,setQuery]=useState('');
  const results=items.filter(a=>(a.title+' '+a.summary+' '+a.tag).toLowerCase().includes(query.trim().toLowerCase()));
  return <><div className="archive-tools"><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={'Search '+category+'…'} aria-label={'Search '+category}/><span>{results.length} of {items.length} articles</span></div>{results.length?<div className="visual-story-grid">{results.map(a=><VisualStoryCard key={a.slug} href={'/'+category+'/'+a.slug} label={a.tag} title={a.title} summary={a.summary} image={articleTileImage(category,a.slug)}/>)}</div>:<p>No articles match that search.</p>}</>
}
const visualCategories=[
 ['/mythology','Gods & monsters',I.mythology],['/history','Viking history',I.history],['/runes','Runes & language',I.runes],['/sagas','Legends & sagas',I.sagas],['/folklore','Dark folklore',I.blog]
];
function Home(){const guide=nomadProducts.find(p=>p.id==='elder-futhark');const shirt=printedProducts.find(p=>p.title.startsWith('Mjolnir T-Shirt'));const poster=printedProducts.find(p=>p.title.startsWith('Cosmic Horror Lighthouse'));return <Shell><main className="visual-home">
 <section className="visual-front" aria-label="Welcome to Norse Nomad">
  <div className="editorial-hero" style={{backgroundImage:`linear-gradient(90deg,#071522e8 0%,#07152288 52%,#07152210 100%),url(${I.home})`}}>
   <div className="editorial-hero-copy"><h1>The Norse world<br/>awaits.</h1><p>Mythology, Viking history, ancient languages, and stories from beyond the firelight.</p><div className="visual-actions"><a className="visual-button" href="/mythology">Explore the myths</a><a className="visual-button secondary" href="/viking-world">Enter Skeldvik</a></div></div>
  </div>
  <a className="visual-lead" href={yuleLadsPath}><img src={yuleLadsEssay.cover.src} alt="" width={1440} height={810}/><div><small>From the Journal · Folklore</small><h2>{yuleLadsEssay.title}</h2><span>Read the story →</span></div></a>
 </section>
 <section className="visual-section" aria-labelledby="featured-heading"><header className="visual-heading"><h2 id="featured-heading">Stories worth exploring</h2><a href="/blog">All stories →</a></header><div className="visual-story-grid visual-feature-grid">
  <VisualStoryCard href={'/blog/'+allfatherEssay.slug} label="Mythology · Opinion" title={allfatherEssay.title} summary={allfatherEssay.summary} image="/images/odin.webp"/>
  <VisualStoryCard href="/mythology/fenrir-the-great-wolf" label="Mythology" title="Why the gods bound Fenrir" summary="Two iron fetters failed. A ribbon held. Discover what the gods' promise cost Týr." image={articleTileImage('mythology','fenrir-the-great-wolf')}/>
  <VisualStoryCard href={yulePath} label="History" title="Did Vikings celebrate Yule like Christmas?" summary="What the earliest Norse sources tell us about Yule, winter feasting and modern Christmas traditions." image={yuleEssay.cover.src} credit={<YulePhotoCredit/>}/>
 </div></section>
 <section className="visual-section visual-category-section" aria-labelledby="category-heading"><header className="visual-heading"><h2 id="category-heading">Choose your path</h2><a href="/explore">Explore everything →</a></header><nav className="visual-categories" aria-label="Explore by topic">{visualCategories.map(([href,title,image])=><a href={href} key={href}><img src={image} alt="" loading="lazy" onError={e=>{e.currentTarget.style.visibility='hidden'}}/><span>{title} <b aria-hidden="true">→</b></span></a>)}</nav></section>
 <section className="visual-section" aria-labelledby="media-heading"><header className="visual-heading"><h2 id="media-heading">Media Gallery</h2><a href="/media">Browse all media →</a></header><div className="visual-categories nn-home-media"><a href="/media?type=Artwork"><img src="/images/odin.webp" alt="" loading="lazy"/><span>Artwork <b aria-hidden="true">→</b></span></a><a href="/media?type=Video"><img src="https://i.ytimg.com/vi/ZN2UE9gODrg/hqdefault.jpg" alt="" loading="lazy"/><span>Videos <b aria-hidden="true">→</b></span></a><a href="/media?type=Diagrams"><div className="nn-home-runes" aria-hidden="true">ᚠ ᚢ ᚦ ᚨ<br/>ᚱ ᚲ ᚷ ᚹ</div><span>Rune charts <b aria-hidden="true">→</b></span></a></div></section>
 <section className="visual-section" aria-labelledby="experience-heading"><header className="visual-heading"><h2 id="experience-heading">Don't just read. Take part.</h2></header><div className="visual-experiences">
 <a href="/viking-world" className="visual-experience"><img src="/images/skeldvik/village.webp" alt="" loading="lazy"/><div><small>Interactive fiction</small><h3>Enter Skeldvik</h3><p>Explore a Norse settlement and see where your choices lead.</p><span>Begin your journey →</span></div></a>
 <a href="/oath-and-thorn" className="visual-experience"><img src="/images/oath-and-thorn/playtest-art-1.webp" alt="" loading="lazy"/><div><small>Original tabletop RPG</small><h3>Oath &amp; Thorn</h3><p>Discover the Norse-inspired roleplaying game and its playtest.</p><span>Explore the game →</span></div></a>
 </div></section>
 <section className="visual-section" aria-labelledby="discover-heading"><header className="visual-heading"><h2 id="discover-heading">Unearthed</h2><a href="/discoveries">More discoveries →</a></header><LatestDiscovery/></section>
 <section className="visual-section" aria-labelledby="shop-heading"><header className="visual-heading"><h2 id="shop-heading">Made by Norse Nomad</h2><a href="/shop">Visit the shop →</a></header><div className="visual-story-grid visual-feature-grid">{[guide,shirt,poster].filter(Boolean).map(p=><VisualStoryCard key={p.id} href={p.href} image={p.cover} label={p.category} title={p.title} product/>)}</div></section>
 <section className="visual-section visual-yule-gallery" aria-labelledby="yule-gallery-heading"><header className="visual-heading"><h2 id="yule-gallery-heading">Meet Iceland's Yule Lads</h2><a href={yuleLadsPath}>Read their story →</a></header><YuleLadGallery compact/></section>
 </main></Shell>}
const elder={a:'ᚨ',b:'ᛒ',c:'ᚲ',d:'ᛞ',e:'ᛖ',f:'ᚠ',g:'ᚷ',h:'ᚺ',i:'ᛁ',j:'ᛃ',k:'ᚲ',l:'ᛚ',m:'ᛗ',n:'ᚾ',o:'ᛟ',p:'ᛈ',q:'ᚲ',r:'ᚱ',s:'ᛊ',t:'ᛏ',u:'ᚢ',v:'ᚹ',w:'ᚹ',x:'ᚲᛊ',y:'ᛃ',z:'ᛉ',' ':' '},younger={a:'ᛅ',b:'ᛒ',c:'ᚴ',d:'ᛏ',e:'ᛁ',f:'ᚠ',g:'ᚴ',h:'ᚼ',i:'ᛁ',j:'ᛁ',k:'ᚴ',l:'ᛚ',m:'ᛘ',n:'ᚾ',o:'ᚢ',p:'ᛒ',q:'ᚴ',r:'ᚱ',s:'ᛋ',t:'ᛏ',u:'ᚢ',v:'ᚠ',w:'ᚢ',x:'ᚴᛋ',y:'ᛁ',z:'ᛋ',' ':' '};
const dict={'hello':'heill','good day':'góðan dag','thank you':'þakka þér','yes':'já','no':'nei','friend':'vinr','my friend':'vinr minn','king':'konungr','queen':'dróttning','warrior':'hermaðr','sword':'sverð','shield':'skjǫldr','ship':'skip','sea':'sær','fire':'eldr','water':'vatn','wolf':'úlfr','raven':'hrafn','horse':'hestr','god':'goð','gods':'goð','thor':'Þórr','odin':'Óðinn','freya':'Freyja','fate':'ørlǫg','honor':'heiðr','death':'dauði','life':'líf','love':'ást','home':'heimr','north':'norðr','old norse':'norrœnt mál','i am':'ek em','where are you':'hvar ertu','what is your name':'hvat heitir þú','until we meet again':'unz vér finnumsk aptr'};
const wordTokens = (text) => text.normalize('NFC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}\p{N}]+)*/gu) || [];
const lookupKey = (text) => wordTokens(text).join(' ');
const englishToNorse = new Map(Object.entries(dict).map(([en, on]) => [lookupKey(en), on]));
const norseToEnglish = new Map();
for (const [en, on] of Object.entries(dict)) {
  const key = lookupKey(on);
  const translations = norseToEnglish.get(key) || [];
  norseToEnglish.set(key, [...translations, en]);
}
const norseGlossary = new Map([...norseToEnglish].map(([word, meanings]) => [word, meanings.join(' / ')]));
const longPhrase = Math.max(...[...englishToNorse.keys(), ...norseGlossary.keys()].map(key => key.split(' ').length));

function lookupNorse(mode, text) {
  const words = wordTokens(text);
  const dictionary = mode === 'on' ? norseGlossary : englishToNorse;
  const exact = dictionary.get(words.join(' '));
  if (exact) return {exact, matches: [], missing: []};
  const matches = new Map();
  const missing = new Set();
  for (let i = 0; i < words.length;) {
    let length = Math.min(longPhrase, words.length - i);
    let matched = false;
    for (; length > 0; length--) {
      const key = words.slice(i, i + length).join(' ');
      const meaning = dictionary.get(key);
      if (meaning) {
        matches.set(key, meaning);
        i += length;
        matched = true;
        break;
      }
    }
    if (!matched) missing.add(words[i++]);
  }
  return {exact: '', matches: [...matches], missing: [...missing]};
}

let dictionaryPromise;
function loadZoega() {
  dictionaryPromise ||= Promise.all([
    import('./zoega-search.js'),
    import('old-icelandic-zoega/json/zoega-no-markup.json?url'),
  ]).then(async ([search, asset]) => {
    const response = await fetch(asset.default);
    if (!response.ok) throw new Error('Dictionary download failed');
    return {entries: search.makeDictionary(await response.json()), search: search.searchDictionary};
  }).catch(error => { dictionaryPromise = undefined; throw error; });
  return dictionaryPromise;
}

function Translator() {
  const [mode, setMode] = useState('en');
  const [input, setInput] = useState('');
  const [dictionary, setDictionary] = useState(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [limit, setLimit] = useState(12);
  const isLanguage = mode === 'en' || mode === 'on';
  useEffect(() => {
    if (!isLanguage) return;
    let active = true;
    setError(false);
    loadZoega().then(data => { if (active) setDictionary(data); }, () => { if (active) setError(true); });
    return () => { active = false; };
  }, [isLanguage, retry]);
  const q = input.trim();
  const phrase = useMemo(() => isLanguage ? lookupNorse(mode, input) : null, [isLanguage, mode, input]);
  const entries = useMemo(() => isLanguage && dictionary && q ? dictionary.search(dictionary.entries, mode, q) : [], [isLanguage, dictionary, mode, q]);
  const runic = isLanguage ? '' : Array.from(input.toLowerCase(), c => (mode === 'elder' ? elder : younger)[c] ?? c).join('');
  const examples = mode === 'en' ? ['mother', 'sword', 'where are you?'] : ['móðir', 'sverð', 'hvar ertu?'];
  const setQuery = value => { setInput(value); setLimit(12); };
  return <Shell>
    <Hero image={I.translator} eyebrow="LANGUAGE / DICTIONARY" title="ENGLISH ↔" accent="OLD NORSE."
      dek="Search a historical dictionary in either direction, or switch to the rune converter."/>
    <section className="tool" aria-label="Old Norse dictionary and rune converter">
      <div className="tabs">
        {[['en','ENGLISH → OLD NORSE'],['on','OLD NORSE → ENGLISH'],['younger','YOUNGER FUTHARK'],['elder','ELDER FUTHARK']].map(([key, label]) =>
          <button type="button" key={key} aria-pressed={mode === key} className={mode === key ? 'active' : ''}
            onClick={() => { if (mode !== key) { setMode(key); setQuery(''); } }}>{label}</button>)}
      </div>
      {isLanguage ? <div className="dictionary-search">
        <p id="translator-help">Look up a word or short phrase. This is a dictionary, not a sentence translator.</p>
        <label htmlFor="old-norse-query">{mode === 'en' ? 'English word or phrase' : 'Old Norse word or phrase'}</label>
        <input id="old-norse-query" type="search" aria-describedby="translator-help"
          value={input} autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={120}
          onChange={event => setQuery(event.target.value)} placeholder={mode === 'en' ? 'Try mother' : 'Try móðir or modir'} />
        <div className="dictionary-examples" aria-label="Try an example">
          {examples.map(example => <button type="button" key={example} onClick={() => setQuery(example)}>{example}</button>)}
        </div>
        <div className="dictionary-results" aria-label="Dictionary results">
          {q && phrase.exact && <p><strong>{phrase.exact}</strong> <small>· Quick lookup</small></p>}
          <p role="status" aria-live="polite">
            {error ? 'The full dictionary didn’t load.' : !dictionary ? 'Loading the dictionary…' :
              !q ? dictionary.entries.length.toLocaleString('en-US') + ' entries available' :
              entries.length ? entries.length.toLocaleString('en-US') + ' dictionary ' + (entries.length === 1 ? 'match' : 'matches') :
              phrase.exact || phrase.matches.length ? 'No additional historical dictionary entries for the full search.' :
              'No match. Try a single word or a different spelling.'}
          </p>
          {error && <button type="button" onClick={() => setRetry(i => i + 1)}>Retry dictionary download</button>}
          {q && !phrase.exact && !entries.length && phrase.matches.length > 0 && <div>
            <h2>Quick matches</h2><p>These are separate entries, not a translation of the whole text.</p>
            <ul>{phrase.matches.map(([word, meaning]) => <li key={word}>{word}: <b>{meaning}</b></li>)}</ul>
          </div>}
          {entries.length > 0 && <dl className="dictionary-entries">
            {entries.slice(0, limit).map((entry, i) => <div key={entry.word + ':' + i}>
              <dt lang="non">{entry.word}</dt>
              {entry.definitions.map((definition, j) => <dd key={j}>{definition}</dd>)}
            </div>)}
          </dl>}
          {entries.length > limit && <button type="button" onClick={() => setLimit(n => n + 12)}>Show more entries</button>}
        </div>
        <p className="dictionary-source">From <a href="https://github.com/stscoundrel/old-icelandic-zoega">Geir T. Zoëga’s <i>A Concise Dictionary of Old Icelandic</i> (1910)</a>. English searches find words in the definitions. For modern scholarship and citations, see the University of Copenhagen’s <a href="https://onp.ku.dk/onp/onp.php?">Dictionary of Old Norse Prose</a>. <a href="/zoega-license.txt">Data license</a>.</p>
      </div> : <>
        <p id="translator-help">Type text to convert supported letters into runes. This does not translate words.</p>
        <div className="cols">
          <textarea aria-label="Text to transliterate" aria-describedby="translator-help" value={input}
            onChange={event => setQuery(event.target.value)} placeholder="Type letters to turn into runes…"/>
          <div aria-hidden="true">→</div>
          <section role="status" aria-live="polite">{runic || <i>Your result appears here.</i>}</section>
        </div>
      </>}
    </section>
    <section className="prose"><h2>Learn about runes and language</h2><p><a href="/runes/how-runic-inscriptions-work">How runic inscriptions work</a> · <a href="/rune-reference">Free printable rune chart</a> · <a href="/runes">Explore the runes collection</a></p><h3>Practice at your own pace</h3><p>Want to get familiar with the actual rune shapes? The shop has printable Elder and Younger Futhark reference and practice packs.</p><p><a href="/shop#digital-downloads">Browse the rune practice packs →</a> · <a href="#raven-dispatch">Read The Raven’s Dispatch →</a></p></section>
  </Shell>;
}
function LivingCredit({cover}){return <span>{cover.credit} <a href={cover.source}>Image source</a> · <a href={cover.licenseUrl}>{cover.license}</a>.</span>}
function LivingTraditions(){return <Shell><main className="magazine-home"><Hero image={livingTraditions[0].cover.src} title={livingTitle} dek={livingSummary}/><div className="magazine-editors"><div className="visual-story-grid">{livingTraditions.map(a=><VisualStoryCard key={a.slug} href={'/blog/'+a.slug} label="LIVING TRADITIONS" title={a.title} summary={a.summary} image={a.cover.src} credit={<LivingCredit cover={a.cover}/>}/>)}</div></div></main></Shell>}
function LivingArticle({article}){const {title,summary,author,date,cover,sections}=article;return <Shell articleSupport><main className="magazine-article"><header className="magazine-article-heading"><a className="magazine-eyebrow" href="/living-traditions">Living Norse Traditions</a><h1>{title}</h1><p className="magazine-standfirst">{summary}</p><p>By {author} · <time dateTime={date}>December 22, 2026</time></p></header><figure className="magazine-article-art is-historical"><img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} style={{objectFit:'contain',height:'auto',maxHeight:'650px'}}/><figcaption><LivingCredit cover={cover}/></figcaption></figure><article className="magazine-reading" style={{maxWidth:740,margin:'0 auto'}}>{sections.map((s,i)=><section key={i}>{s.heading&&<h2>{s.heading}</h2>}{s.paragraphs.map((p,j)=><p key={j}><AllfatherInline parts={p}/></p>)}</section>)}<aside className="magazine-sources"><h2>More in this series</h2><ul>{livingTraditions.filter(a=>a.slug!==article.slug).map(a=><li key={a.slug}><a href={'/blog/'+a.slug}>{a.title}</a></li>)}</ul><p><a href={ravenDispatchSignupUrl}>Read The Raven’s Dispatch</a></p></aside><p><a href="/living-traditions">Back to Living Norse Traditions</a> · <a href="/blog">Journal</a></p></article></main></Shell>}
function Blog(){
 const items=[...posts.slice(1).filter(([slug])=>!yuleLadProfiles.some(profile=>profile.slug===slug)).map(([slug,tag,title,summary])=>['/blog/'+slug,tag,title,summary]),['/mythology/fenrir-the-great-wolf','MYTHOLOGY','Why the Gods Bound Fenrir','Two iron fetters failed. A ribbon held. Read why Fenrir let the gods bind him and what their promise cost Týr.'],['/history/longships-and-seafaring','HISTORY','Journeys by Sea','How Norse ships were built and how their crews traveled beyond the familiar coast.']];
 return <Shell><main className="magazine-home"><Hero image={I.blog} title="Journal" dek="Illustrated features, essays, and source notes from Norse Nomad."/><div className="magazine-editors journal-index"><YuleLead/><YuleLadGallery/><p><a className="magazine-link" href="/living-traditions">Explore Living Norse Traditions →</a></p><div className="visual-story-grid">{items.map(([href,tag,title,summary])=><VisualStoryCard key={href} href={href} label={tag} title={title} summary={summary} image={journalTileImage(href,tag)} credit={href===yulePath?<YulePhotoCredit/>:livingTraditions.find(a=>href==='/blog/'+a.slug)?<LivingCredit cover={livingTraditions.find(a=>href==='/blog/'+a.slug).cover}/>:null}/>)}</div></div><LatestDiscovery/></main></Shell>;
}
function OdinJesusEssay() {
 const {title, summary, author, slug, sections, cover} = odinJesusEssay;
 setSEO(title, summary, '/blog/' + slug);
 return <Shell articleSupport>
   <Hero image={I.blog} eyebrow={'OPINION / ' + author} title={title} dek={summary}/>
   <main className="prose">
     <article>
       <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} style={{width:'100%', height:'auto', marginBottom:'1.5rem'}}/>
       {sections.map(({heading, paragraphs}) => <section key={heading || 'intro'}>
         {heading && <h2>{heading}</h2>}
         {paragraphs.map(({text, references}) => <React.Fragment key={text}>
           <p>{text}</p>
           {references && <p><small>{references.map(({label, href}, index) => <React.Fragment key={href}>
             {index > 0 && ' · '}<a href={href}>{label}</a>
           </React.Fragment>)}</small></p>}
         </React.Fragment>)}
       </section>)}
     </article>
     <p><a href="/blog">← Back to the blog</a></p>
   </main>
 </Shell>;
}
function FreyjaCatsArticle() {
  const {title, summary, cover, sections, sources} = freyjaCats;
  return <Shell articleSupport><main className="magazine-article">
    <header className="magazine-article-heading">
      <a className="magazine-eyebrow" href="/blog">Journal</a>
      <h1>{title}</h1>
      <p className="magazine-standfirst">{summary}</p>
    </header>
    <figure className="magazine-article-art is-historical">
      <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height}/>
      <figcaption>Ludwig Pietsch, illustration published in 1865 and reproduced in 1874. <a href={cover.source}>Image source</a></figcaption>
    </figure>
    <article className="magazine-reading" style={{maxWidth:740, margin:'0 auto'}}>
        {sections.map(([heading, paragraphs])=><section key={heading || 'intro'}>
          {heading&&<h2>{heading}</h2>}
          {paragraphs.map(p=><p key={p}>{p}</p>)}
        </section>)}
        <p><b>What would you name the two cats that pull Freyja’s chariot?</b></p>
        <aside className="magazine-sources"><h2>Sources &amp; further reading</h2>
          <ul>{sources.map(([label, url])=><li key={url}><a href={url}>{label}</a></li>)}</ul>
          <p><a href="/mythology/freya-seidr-love-and-war">Read more about Freyja</a></p>
        </aside>
        <p><a href={ravenDispatchSignupUrl}>Read The Raven’s Dispatch</a> for more illustrated Norse myths and the sources behind them.</p>
    </article>
  </main></Shell>;
}
function AllfatherInline({parts}) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return part;
    if (part.href) return <a key={index} href={part.href}><AllfatherInline parts={part.label}/></a>;
    if (part.strong) return <strong key={index}>{part.strong}</strong>;
    return <em key={index}>{part.em}</em>;
  });
}
function AllfatherFigure({figure}) {
  return <figure style={{margin:'1.75rem auto'}}>
    <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" style={{display:'block', width:'100%', maxWidth:'30rem', height:'auto', margin:'0 auto'}}/>
    <figcaption style={{marginTop:'.65rem'}}><AllfatherInline parts={figure.caption}/></figcaption>
  </figure>;
}
function AllfatherArticle() {
  const {title, author, sections, cover} = allfatherEssay;
  return <Shell articleSupport><main className="magazine-article">
    <header className="magazine-article-heading">
      <a className="magazine-eyebrow" href="/blog">Journal</a>
      <h1>{title}</h1>
      <p className="magazine-standfirst">By {author}</p>
    </header>
    <article className="magazine-reading" style={{maxWidth:740, margin:'0 auto'}}>
      {sections.map(({heading, blocks, figure}) => <section key={heading || 'intro'}>
        {heading && <h2>{heading}</h2>}
        {blocks.map((block, i) => block.list ?
          <ul key={i}>{block.list.map((item, j) => <li key={j}><AllfatherInline parts={item}/></li>)}</ul> :
          <p key={i}><AllfatherInline parts={block.text}/></p>)}
        {figure && <AllfatherFigure figure={figure}/>}
      </section>)}
      <AllfatherFigure figure={cover}/>
      <p>Related reading: <a href={yulePath}>{yuleEssay.title}</a></p>
      <p><a href="/blog">← Back to the Journal</a></p>
    </article>
  </main></Shell>;
}
function ArchaeologyArticle({article}){const {title,summary,author,date,cover,sections,refs}=article;return <Shell articleSupport><main className="magazine-article"><header className="magazine-article-heading"><a className="magazine-eyebrow" href="/blog">Journal / Archaeology</a><h1>{title}</h1><p className="magazine-standfirst">{summary}</p><p>By {author} · <time dateTime={date}>{new Date(date+'T12:00:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}</time></p></header><figure className="magazine-article-art"><img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height}/><figcaption>{cover.credit}</figcaption></figure><article className="magazine-reading" style={{maxWidth:740,margin:'0 auto'}}>{sections.map((s,i)=><section key={i}>{s.heading&&<h2>{s.heading}</h2>}{s.paragraphs.map((parts,j)=><p key={j}><AllfatherInline parts={parts}/></p>)}</section>)}{refs.length>0&&<aside className="magazine-sources"><h2>Sources and further reading</h2><ul>{refs.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></aside>}<aside className="magazine-sources"><h2>Keep reading</h2><ul><li><a href="/history/trade-from-baghdad-to-dublin">Trade from Baghdad to Dublin</a></li><li><a href="/discoveries">Archaeological discoveries</a></li></ul><p><a href={ravenDispatchSignupUrl}>Read The Raven’s Dispatch</a></p></aside><p><a href="/blog">Back to the Journal</a></p></article></main></Shell>}
function HolidayArticle({article}){const {title,summary,author,date,cover,sections,refs}=article;return <Shell articleSupport><main className="magazine-article"><header className="magazine-article-heading"><a className="magazine-eyebrow" href="/blog">Journal / Yule &amp; Winter Traditions</a><h1>{title}</h1><p className="magazine-standfirst">{summary}</p><p>By {author} · <time dateTime={date}>{new Date(date+'T12:00:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}</time></p></header><figure className="magazine-article-art"><img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height}/><figcaption>{cover.credit}</figcaption></figure><article className="magazine-reading" style={{maxWidth:740,margin:'0 auto'}}>{sections.map((s,i)=><section key={i}>{s.heading&&<h2>{s.heading}</h2>}{s.paragraphs.map((parts,j)=><p key={j}><AllfatherInline parts={parts}/></p>)}</section>)}{refs.length>0&&<aside className="magazine-sources"><h2>Sources and further reading</h2><ul>{refs.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></aside>}<aside className="magazine-sources"><h2>More Yule stories</h2><ul><li><a href={yulePath}>{yuleEssay.title}</a></li><li><a href={yuleLadsPath}>{yuleLadsEssay.title}</a></li>{holidayStories.filter(a=>a.slug!==article.slug).map(a=><li key={a.slug}><a href={'/blog/'+a.slug}>{a.title}</a></li>)}</ul><p><a href={ravenDispatchSignupUrl}>Read The Raven’s Dispatch</a></p></aside><p><a href="/blog">Back to the Journal</a></p></article></main></Shell>}
function YuleArticle(){
 const {title,summary,author,date,displayDate,cover,sections}=yuleEssay;
 return <Shell articleSupport><main className="magazine-article">
 <header className="magazine-article-heading"><a className="magazine-eyebrow" href="/blog">Journal / History</a><h1>{title}</h1><p className="magazine-standfirst">{summary}</p><p>By {author} · <time dateTime={date}>{displayDate}</time></p></header>
 <figure className="magazine-article-art is-historical"><img src={cover.src} width={cover.width} height={cover.height} alt={cover.alt}/><figcaption><YulePhotoCredit/> This reconstructed hall illustrates the setting, not the historic rituals of Yule.</figcaption></figure>
 <article className="magazine-reading" style={{maxWidth:740,margin:'0 auto'}}>{sections.map(({heading,paragraphs,refs})=><section key={heading||'intro'}>{heading&&<h2>{heading}</h2>}{paragraphs.map(p=><p key={p}>{p}</p>)}{refs&&<p><small>Sources: {refs.map(([label,href],i)=><React.Fragment key={href}>{i>0&&' · '}<a href={href}>{label}</a></React.Fragment>)}</small></p>}</section>)}
 <aside className="magazine-sources"><h2>Keep reading</h2><ul><li><a href={yuleLadsPath}>{yuleLadsEssay.title}</a></li>{holidayStories.map(a=><li key={a.slug}><a href={'/blog/'+a.slug}>{a.title}</a></li>)}<li><a href="/history/farms-families-and-work">Farms, families and work</a></li><li><a href="/history/viking-age-childhood">Viking-Age childhood</a></li><li><a href={'/blog/'+allfatherEssay.slug}>{allfatherEssay.title}</a></li></ul><p><a href={youtubeUrl}>Follow Norse Nomad on YouTube</a> · <a href={ravenDispatchSignupUrl}>Read The Raven’s Dispatch</a></p></aside><p><a href="/blog">Back to the Journal</a></p></article>
 </main></Shell>;
}
function YuleLadsArticle(){
 const {title,summary,author,date,displayDate,cover,sections,refs}=yuleLadsEssay;
 return <Shell articleSupport><main className="magazine-article">
 <header className="magazine-article-heading"><a className="magazine-eyebrow" href="/blog">Journal / Folklore</a><h1>{title}</h1><p className="magazine-standfirst">{summary}</p><p>By {author} · <time dateTime={date}>{displayDate}</time></p></header>
 <figure className="magazine-article-art"><img src={cover.src} width={cover.width} height={cover.height} alt={cover.alt}/><figcaption>Original AI-generated folklore illustration of Bjúgnakrækir, the Sausage Swiper. An imagined scene, not a historical photograph.</figcaption></figure><p style={{maxWidth:740,margin:'0 auto 1.5rem'}}><a className="magazine-link" href="#yule-lad-stories">Explore the illustrated character stories</a></p>
 <article className="magazine-reading" style={{maxWidth:740,margin:'0 auto'}}>{sections.map(({heading,paragraphs,rows})=><section key={heading||'intro'}>{heading&&<h2>{heading}</h2>}{paragraphs.map((p,i)=><React.Fragment key={p}><p>{p}</p>{rows&&i===0&&<ol style={{paddingLeft:'1.5rem'}}>{rows.map(([arrival,name,english,activity])=><li key={name} style={{marginBottom:'0.85rem'}}><strong>{arrival} — {name} ({english})</strong><br/>{activity}</li>)}</ol>}</React.Fragment>)}</section>)}
 </article><YuleLadGallery/><article className="magazine-reading" style={{maxWidth:740,margin:'0 auto'}}><aside className="magazine-sources"><h2>Sources and further reading</h2><ul>{refs.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></aside>
 <aside className="magazine-sources"><h2>Keep reading</h2><ul><li><a href={yulePath}>{yuleEssay.title}</a></li>{holidayStories.map(a=><li key={a.slug}><a href={'/blog/'+a.slug}>{a.title}</a></li>)}</ul><p><a href={youtubeUrl}>Follow Norse Nomad on YouTube</a> · <a href={ravenDispatchSignupUrl}>Read The Raven’s Dispatch</a></p></aside><p><a href="/blog">Back to the Journal</a></p></article>
 </main></Shell>;
}
function Article({slug}){const archaeology=archaeologyStories.find(a=>a.slug===slug);if(archaeology)return <ArchaeologyArticle article={archaeology}/>;const holiday=holidayStories.find(a=>a.slug===slug);if(holiday)return <HolidayArticle article={holiday}/>;const living=livingTraditions.find(a=>a.slug===slug);if(living)return <LivingArticle article={living}/>;const lad=yuleLadProfiles.find(profile=>profile.slug===slug);if(lad)return <Shell articleSupport><YuleLadStory profile={lad} dispatchUrl={ravenDispatchSignupUrl}/></Shell>;if(slug===yuleLadsEssay.slug)return <YuleLadsArticle/>;if(slug===yuleEssay.slug)return <YuleArticle/>;if(slug===allfatherEssay.slug)return <AllfatherArticle/>;if(slug===freyjaCats.slug)return <FreyjaCatsArticle/>;if(slug===odinJesusEssay.slug)return <OdinJesusEssay/>;const destinations={
 'who-were-the-vikings':['history','who-was-a-viking'],
 'runes-are-writing':['runes','how-runic-inscriptions-work'],
 'nine-worlds':['mythology','yggdrasil-and-the-nine-worlds'],
 'vinland':['history','greenland-vinland-and-the-west']
};const destination=destinations[slug];if(!destination)return <NotFound/>;const [category,articleSlug]=destination;const article=findArticle(category,articleSlug);setSEO(article.title,article.summary,'/'+category+'/'+articleSlug);return <ReferenceArticle category={category} slug={articleSlug}/>}

function Simple({image,eyebrow,title,accent,dek,children}){return <Shell><Hero image={image} eyebrow={eyebrow} title={title} accent={accent} dek={dek}/><main className="prose">{children}</main></Shell>}
function SiteSearch(){const initial=new URLSearchParams(location.search).get('q')||'';const[q,setQ]=useState(initial);const term=q.trim().toLowerCase();const staticItems=[
  ...featureRoutes,
  {title:galleryTitle,summary:galleryDescription,href:'/media',tag:'MEDIA'},
  {title:'Mørstad Hoard: New Viking Treasure',summary:'Real museum photographs of the rare Olav coin and the people behind the discovery.',href:'/discoveries/morstad-hoard',tag:'ARCHAEOLOGY'},
  {title:'Free Rune Chart',summary:'Elder Futhark and Younger Futhark reference chart for reading and printing.',href:'/rune-reference',tag:'REFERENCE'},
  ...projectRoutes.map(r=>({title:r.title,summary:r.summary,href:r.path,tag:"PROJECT"})),
  {title:designTitle,summary:designDescription,href:'/shop-by-design',tag:'SHOP'},
  {title:'Norse Nomad Shop',summary:'Rune practice packs, digital downloads, printed shirts, mugs and posters.',href:'/shop',tag:'SHOP'},
  {title:'Enter Skeldvik',summary:'The Living Viking World: a free interactive browser adventure.',href:'/viking-world',tag:'GAME'},
  {title:'Rune Converter',summary:'Convert text into Elder or Younger Futhark transliteration.',href:'/translator',tag:'TOOL'},
  {title:'Choose Your Fate',summary:'A branching adventure where you earn a Norse Nomad certificate.',href:'/choose-your-fate',tag:'INTERACTIVE'},
  {title:'Which Norse Figure Are You?',summary:'A short mythology personality quiz for fun.',href:'/quiz',tag:'QUIZ'},
  {title:'Myth vs Fact',summary:'Viking and Norse misconceptions examined against the evidence.',href:'/myth-vs-fact',tag:'SECTION'},
  {title:'Dark Folklore',summary:'Ghosts, hidden beings, water spirits, nightmare creatures, and later Nordic legends.',href:'/folklore',tag:'SECTION'},
  {title:'The Story Hall',summary:'Original Norse-inspired fiction and horror.',href:'/story-hall',tag:'SECTION'},
  {title:'Places & Atlas',summary:'Ports, settlements, islands, routes, and archaeological crossroads.',href:'/atlas',tag:'SECTION'},
  {title:'Viking Age Timeline',summary:'A visual route through the Viking Age.',href:'/timeline',tag:'SECTION'},
  {title:'Norse Name Explorer',summary:'Historical Old Norse names and their elements.',href:'/names',tag:'TOOL'},
  {title:'Books & Reading',summary:'Beginner guides, deeper studies, saga translations, rune books, and reviews.',href:'/books',tag:'SECTION'},
  {title:'Community Submissions',summary:'Send stories, artwork, essays, corrections, and source suggestions.',href:'/submissions',tag:'COMMUNITY'}
];const all=[
  ...posts.map(([slug,tag,title,summary])=>({title,summary,href:'/blog/'+slug,tag})),
  ...articles.map(a=>({title:a.title,summary:a.summary,href:'/'+a.category+'/'+a.slug,tag:a.tag||a.category.toUpperCase()})),
  ...ancestryArticles.map(a=>({title:a.title,summary:a.summary,href:'/ancestry/'+a.slug,tag:a.tag||'ANCESTRY'})),
  ...mythFacts.map(x=>({title:x.claim,summary:x.short,href:'/myth-vs-fact/'+x.slug,tag:'MYTH VS FACT'})),
  ...folkloreTales.map(x=>({title:x.name,summary:x.summary,href:'/folklore/'+x.slug,tag:'FOLKLORE'})),
  ...storyHallStories.map(x=>({title:x.title,summary:x.dek,href:'/story-hall/'+x.slug,tag:x.tag})),
  ...staticItems
];const hits=term?all.filter(x=>(x.title+' '+x.summary+' '+x.tag).toLowerCase().includes(term)).slice(0,80):[];const submit=e=>{e.preventDefault();const u=new URL(location.href);if(q.trim())u.searchParams.set('q',q.trim());else u.searchParams.delete('q');history.replaceState(null,'',u);setQ(q)};return <Shell><Hero image={I.home} eyebrow="SEARCH / NORSE NOMAD" title="FIND YOUR" accent="WAY IN." dek="Search gods, ships, sagas, runes, places, folklore, ancestry, books, and everything else Norse Nomad has built."/><main className="site-search"><form onSubmit={submit}><label htmlFor="site-search-input">SEARCH THE SITE</label><div><input id="site-search-input" value={q} onChange={e=>setQ(e.target.value)} placeholder="Try Odin, Dublin, draugr, Vinland, runes..."/><button type="submit">SEARCH</button></div></form>{term?<><div className="search-count">{hits.length} RESULT{hits.length===1?'':'S'} FOR “{q.trim()}”</div>{hits.length?<div className="search-results">{hits.map(x=><a href={x.href} key={x.href+x.title}><small>{x.tag}</small><h2>{x.title}</h2><p>{x.summary}</p><b>OPEN →</b></a>)}</div>:<section className="search-empty"><h2>NO MATCH YET.</h2><p>Try a broader word or a different spelling.</p></section>}</>:<section className="search-empty"><h2>START ANYWHERE.</h2><p>Search a god, place, saga, rune, creature, historical figure, or subject.</p></section>}</main></Shell>}

function Explore(){const groups=[
['PROJECTS',projectRoutes.map(r=>[r.path,r.title,r.summary])],
['NEW WAYS IN',[['/media',galleryTitle,galleryDescription],...featureRoutes.map(r=>[r.href,r.title,r.summary])]],
['KNOWLEDGE',[['/mythology','Mythology','Gods, beings, cosmology, magic, fate, death, and the afterlife.'],['/history','Viking-Age History','People, settlements, warfare, trade, daily life, exploration, and archaeology.'],['/runes','Runes & Writing','Runic alphabets, inscriptions, stones, literacy, and historical magical use.'],['/sagas','Sagas & Literature','Family sagas, heroic legend, kings, outlaw stories, and medieval sources.']]],
['EXPANDING NEXT',[['/history/norse-gaels-and-the-irish-sea','Norse-Gaelic World','Ireland, the Irish Sea, mixed communities, settlement, and cultural exchange.'],['/ancestry','Ancestry & DNA','What genealogy and genetics can suggest — and what they cannot prove.'],['/books','Books & Reading','Beginner guides, deeper studies, saga translations, rune books, and honest recommendations.'],['/atlas','Places & Atlas','Ports, settlements, islands, routes, and archaeological crossroads across the Norse world.'],['/timeline','Visual Timeline','Move through the Viking Age by raids, settlements, kingdoms, trade, and Atlantic expansion.']]],
['STORIES & COMMUNITY',[['/quiz','Which Norse Figure Are You?','A quick personality quiz built for fun, with links back to the real mythology.'],['/choose-your-fate','Choose Your Fate','A branching Norse-inspired horror story where your decisions change the ending.'],['/folklore','Dark Folklore','Ghosts, hidden beings, nightmare creatures, and later Nordic legends.'],['/myth-vs-fact','Myth vs Fact','Fast answers to famous Viking and Norse misconceptions.'],['/blog','Journal','Illustrated features, essays, and source notes.'],['/story-hall','The Story Hall','Original historical fiction, fantasy, horror, retellings, and serialized stories.'],['/submissions','Community Submissions','Send fiction, poetry, artwork, essays, corrections, and source suggestions for review.'],['/translator','Language & Tools','Old Norse reference tools and rune transliteration.'],['/names','Norse Name Explorer','Browse attested Old Norse names and learn what their historical elements mean.']]]
];return <Shell><Hero image={I.home} eyebrow="THE NORSE NOMAD DIRECTORY" title="EXPLORE THE" accent="NORSE WORLD." dek="One doorway into the entire archive — history, myth, language, stories, ancestry, folklore, and more."/><main className="directory">{groups.map(([head,items])=><section className="directory-group" key={head}><div className="directory-head"><small>{head}</small></div><div className="reading-list">{items.map(([h,t,d])=><a href={h} key={t}><h2>{t}</h2><p>{d}</p></a>)}</div></section>)}<RabbitHole/></main></Shell>}
function Ancestry(){const[q,setQ]=useState('');const items=ancestryArticles.filter(a=>(a.title+' '+a.summary+' '+a.tag).toLowerCase().includes(q.toLowerCase()));return <Shell><Hero image={I.history} eyebrow="ANCESTRY / DNA / MIGRATION" title="ANCESTRY &" accent="DNA." dek="Explore what genealogy, genetics, settlement history, surnames, and ancient DNA can — and cannot — tell us about possible Norse ancestry."/><main className="archive"><div className="archive-tools"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search ancestry & DNA..." aria-label="Search ancestry and DNA"/><span>{items.length} ARTICLES</span></div><div className="reading-list">{items.map(a=><a href={'/ancestry/'+a.slug} key={a.slug}><small>{a.tag}</small><h3>{a.title}</h3><p>{a.summary}</p></a>)}</div><ContinueExploring category="ancestry"/></main></Shell>}
function AncestryArticle({slug}){const a=findAncestryArticle(slug);if(!a)return <NotFound/>;return <Shell articleSupport><main className="article ref-article"><small>{a.tag} / ANCESTRY & DNA</small><h1>{a.title}</h1><p className="lead">{a.summary}</p>{a.sections.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}<p>This section distinguishes documented genealogy, population genetics, ancient DNA, place history, and speculation. Possibility is not presented as proof.</p><div className="backlink"><a href="/ancestry">← BACK TO ANCESTRY & DNA</a></div></main></Shell>}

const bookshopStore='https://bookshop.org/shop/norsenomad';
function BookshopLink({url}){const direct=url!==bookshopStore;return <><a className="book-buy" href={url} target="_blank" rel="sponsored noopener noreferrer">{direct?'FIND ON BOOKSHOP ↗':'BROWSE OUR BOOKSHOP ↗'}</a>{!direct&&<p className="book-caution">This specific edition has not been verified in the Bookshop.org catalog.</p>}</>}

// Match cover art to the purchase edition's ISBN; use catalog covers for rare titles.
function BookCover({book,featured=false}){
  const direct=book.bookshop!==bookshopStore;
  const isbn=book.coverIsbn||(direct?book.bookshop.split('/').pop():null);
  const libraryCover=isbn?`https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`:null;
  const coverSources=isbn?(direct?[`https://images-us.bookshop.org/ingram/${isbn}.jpg?v=enc-v1&width=600`,libraryCover]:[libraryCover]):[];
  const [sourceIndex,setSourceIndex]=useState(0);
  const src=coverSources[sourceIndex];
  const tryNext=()=>setSourceIndex(i=>i+1);
  const visual=src?<img key={src} src={src} alt={`Cover of ${book.title}`} loading={featured?'eager':'lazy'} decoding="async" width="200" height="300" onLoad={e=>{if(e.currentTarget.naturalWidth<35||e.currentTarget.naturalHeight<35)tryNext()}} onError={tryNext}/>:<span className="book-cover-missing">Cover unavailable</span>;
  return direct?<a className="book-cover" href={book.bookshop} target="_blank" rel="sponsored noopener noreferrer" aria-label={`Find ${book.title} on Bookshop.org (affiliate link)`}>{visual}</a>:<div className="book-cover">{visual}</div>;
}

const beginnerBooks=[
  {title:'The Penguin Book of Norse Myths',author:'Kevin Crossley-Holland',best:'Best first mythology book',level:'BEGINNER',why:'A readable doorway into the major myths without turning them into a textbook. It is especially good if you want the stories first and the scholarship second.',note:'A retelling, not a primary source.',bookshop:'https://bookshop.org/a/133783/9780394748467'},
  {title:'Norse Mythology: A Guide to Gods, Heroes, Rituals, and Beliefs',author:'John Lindow',best:'Best reference-style introduction',level:'BEGINNER → INTERMEDIATE',why:'Clear entries on gods, beings, myths, places, and concepts. This is the one to keep nearby when a name or idea turns up and you want context fast.',note:'More reference book than story collection.',bookshop:'https://bookshop.org/a/133783/9780195153828'},
  {title:'The Poetic Edda',author:'Translated by Carolyne Larrington',best:'Best step toward the original sources',level:'INTERMEDIATE',why:'This is where many of the most important mythic poems survive. It is not as effortless as a modern retelling, but it gets you much closer to the medieval material itself.',note:'Translation choice matters; this is one widely used modern edition.',bookshop:'https://bookshop.org/a/133783/9780199675340'},
  {title:'Edda',author:'Snorri Sturluson · Translated by Anthony Faulkes',best:'Best companion to the Poetic Edda',level:'INTERMEDIATE',why:'Snorri preserves an enormous amount of mythic material and explains the poetic tradition that depended on it. Essential once you want to go beyond summaries.',note:'Written in medieval Christian Iceland, long after many myths originated.',bookshop:'https://bookshop.org/a/133783/9780460876162'},
  {title:'The Norse Myths: A Guide to the Gods and Heroes',author:'Carolyne Larrington',best:'Best illustrated guide with real source context',level:'BEGINNER → INTERMEDIATE',why:'An accessible guide that introduces the gods, heroes, mythic world, surviving sources, and the later cultural life of the stories without pretending the evidence is simpler than it is.',note:'A guide and interpretation rather than a primary-source translation.',bookshop:'https://bookshop.org/a/133783/9780500251966'}
];

const advancedBooks=[
  {title:'Dictionary of Northern Mythology',author:'Rudolf Simek · Translated by Angela Hall',best:'Best serious reference book',level:'ADVANCED',why:'Dense, compact, and extremely useful when you want to chase a name, creature, place, object, or concept beyond a surface-level summary.',note:'Excellent for lookup and cross-checking; not designed to be read cover to cover.',bookshop:'https://bookshop.org/a/133783/9780859915137'},
  {title:'Prolonged Echoes, Vol. 1: Old Norse Myths in Medieval Northern Society',author:'Margaret Clunies Ross',best:'Best for how myth worked in society',level:'ADVANCED',why:'A major scholarly study of how Norse myths functioned inside medieval culture, poetry, social order, and ideas about power.',note:'This is academic scholarship, but it rewards slow reading.',coverIsbn:'9788778380081',bookshop:bookshopStore},
  {title:'Gods and Myths of Northern Europe',author:'H. R. Ellis Davidson',best:'Best classic scholarly overview',level:'INTERMEDIATE → ADVANCED',why:'An influential study connecting literary traditions with archaeology, ritual, cult, and older comparative work.',note:'A classic rather than the last word; some interpretations have been revised by later scholarship.',bookshop:'https://bookshop.org/a/133783/9780140136272'},
  {title:'Tracing Old Norse Cosmology',author:'Anders Andrén',best:'Best for cosmology and sacred space',level:'ADVANCED',why:'Explores how cosmological ideas may have been expressed through landscapes, monuments, objects, ritual, and material culture rather than texts alone.',note:'Best read after you already know the basic mythic framework.',bookshop:'https://bookshop.org/a/133783/9789188909619'},
  {title:'Norse Mythology: A Guide to Gods, Heroes, Rituals, and Beliefs',author:'John Lindow',best:'Best bridge from beginner to serious study',level:'INTERMEDIATE → ADVANCED',why:'Readable enough to start with, but detailed enough to remain useful when you begin comparing sources and interpretations.',note:'An excellent desk reference even after you move into more specialist work.',bookshop:'https://bookshop.org/a/133783/9780195153828'},
  {title:'The Road to Hel',author:'Hilda Roderick Ellis',best:'Best classic study of death and the afterlife',level:'ADVANCED',why:'A foundational investigation of death, burial, the dead, and afterlife traditions in Old Norse material.',note:'Older scholarship, so it should be read alongside newer archaeological work.',bookshop:'https://bookshop.org/a/133783/9780837100708'},
  {title:'Children of Ash and Elm',author:'Neil Price',best:'Best wider Viking-Age context',level:'INTERMEDIATE → ADVANCED',why:'Not strictly a mythology book, but invaluable for understanding the people, beliefs, violence, travel, identity, and material world in which Norse religion existed.',note:'Broad Viking-Age synthesis rather than a mythology handbook.',bookshop:'https://bookshop.org/a/133783/9781541601116'}
];

const runeBooks=[
  {title:'Runes: A Handbook',author:'Michael P. Barnes',best:'Best serious introduction to runology',level:'INTERMEDIATE',why:'A clear, evidence-based guide to how runes actually worked as writing systems, how inscriptions are read, and how the different futharks developed.',note:'More historical linguistics and inscriptions than modern rune mysticism.',bookshop:'https://bookshop.org/a/133783/9781783276974'},
  {title:'Runes: Reading the Past',author:'R. I. Page',best:'Best short classic introduction',level:'BEGINNER → INTERMEDIATE',why:'Compact and readable, with a strong focus on inscriptions and what can genuinely be learned from them.',note:'Older but still extremely useful as a corrective to modern fantasy ideas about runes.',coverIsbn:'9780520061149',bookshop:bookshopStore},
  {title:'An Introduction to English Runes',author:'R. I. Page',best:'Best for Anglo-Saxon runes',level:'ADVANCED',why:'A foundational work for understanding the Anglo-Saxon futhorc and the inscriptional tradition in England.',note:'Specialist and more technical than a casual reader needs.',bookshop:'https://bookshop.org/a/133783/9780851159461'},
  {title:'Norwegian Runes and Runic Inscriptions',author:'Terje Spurkland',best:'Best for Norwegian inscriptions',level:'INTERMEDIATE',why:'Covers rune history, inscription practices, language, and context in Norway.',note:'A good next step after a short introductory book.',bookshop:'https://bookshop.org/a/133783/9781843835042'},
  {title:'Runic Amulets and Magic Objects',author:'Mindy MacLeod and Bernard Mees',best:'Best for historical rune magic',level:'ADVANCED',why:'A much stronger choice than modern divination manuals if you want to understand where runes and magic really intersect in the evidence.',note:'Focused on historical objects and inscriptions, not modern fortune-telling systems.',bookshop:'https://bookshop.org/a/133783/9781843832058'}
];

const sagaBooks=[
  {title:'The Sagas of Icelanders',author:'Various · Penguin Classics',best:'Best one-volume starting point',level:'BEGINNER → INTERMEDIATE',why:'A generous collection of major Icelandic sagas and shorter tales in readable modern translations. Ideal if you want to sample the tradition before buying individual sagas.',note:'Selections and translations vary by contributor, but it is an excellent gateway volume.',bookshop:'https://bookshop.org/a/133783/9780141000039'},
  {title:"Njal's Saga",author:'Translated by Robert Cook',best:'Best first full family saga',level:'INTERMEDIATE',why:'Feuds, law, honor, violence, revenge, and unforgettable characters. It gives you a strong feel for what makes the Icelandic sagas so compelling.',note:'Longer than some sagas, but unusually rewarding as a first major read.',bookshop:'https://bookshop.org/a/133783/9780140447699'},
  {title:"Egil's Saga",author:'Translated by Bernard Scudder',best:'Best for a difficult, fascinating antihero',level:'INTERMEDIATE',why:'Egil is poet, warrior, killer, survivor, and one of the strangest central figures in medieval literature.',note:'Best appreciated if you enjoy morally complicated protagonists.',bookshop:'https://bookshop.org/a/133783/9780140447705'},
  {title:'The Saga of the Volsungs',author:'Translated by Jesse L. Byock',best:'Best legendary saga',level:'BEGINNER → INTERMEDIATE',why:'Dragons, cursed gold, heroic violence, betrayal, and the Sigurd tradition in a compact, approachable translation.',note:'A legendary saga rather than a family saga grounded in Icelandic social realism.',bookshop:'https://bookshop.org/a/133783/9780520272996'},
  {title:'The Saga of the People of Laxardal',author:'Translated by Keneva Kunz',best:'Best for relationships, rivalry, and tragedy',level:'INTERMEDIATE',why:'Less monster-driven and more human: ambition, love, status, jealousy, and revenge unfold across generations.',note:'A great choice if you like character drama more than heroic fantasy.',bookshop:'https://bookshop.org/a/133783/9780140447750'}
];

const historyBooks=[
  {title:'Children of Ash and Elm',author:'Neil Price',best:'Best big-picture Viking Age book',level:'BEGINNER → INTERMEDIATE',why:'A vivid, wide-ranging portrait of Viking-Age life that takes belief, violence, gender, travel, slavery, identity, and material culture seriously.',note:'Broad and ambitious rather than a narrow chronology.',bookshop:'https://bookshop.org/a/133783/9781541601116'},
  {title:'The Age of the Vikings',author:'Anders Winroth',best:'Best concise modern overview',level:'BEGINNER',why:'A compact introduction to Viking-Age society, raiding, trade, politics, religion, and expansion without drowning the reader in detail.',note:'A strong first history book if you want something shorter than a doorstop.',bookshop:'https://bookshop.org/a/133783/9780691169293'},
  {title:'The Vikings',author:'Else Roesdahl',best:'Best classic archaeological overview',level:'INTERMEDIATE',why:'A respected synthesis built heavily around archaeology, settlements, craft, trade, ships, and social organization.',note:'Older than some newer syntheses, but still extremely useful.',bookshop:'https://bookshop.org/a/133783/9780141984766'},
  {title:'The Viking World',author:'Edited by Stefan Brink and Neil Price',best:'Best deep reference collection',level:'ADVANCED',why:'A large collection of specialist chapters covering regions, archaeology, society, religion, language, expansion, and material culture.',note:'Excellent for dipping into specific topics; not a casual cover-to-cover read.',bookshop:'https://bookshop.org/a/133783/9780415692625'},
  {title:'Viking Age Iceland',author:'Jesse L. Byock',best:'Best for Icelandic society',level:'INTERMEDIATE',why:'Explains how law, feud, kinship, settlement, and politics worked in medieval Iceland and why the sagas make more sense once you understand that system.',note:'Focused on Iceland rather than the entire Norse world.',coverIsbn:'9780140291155',bookshop:bookshopStore},
  {title:'River Kings',author:'Cat Jarman',best:'Best for trade, migration, and eastern connections',level:'BEGINNER → INTERMEDIATE',why:'Uses archaeology and scientific evidence to follow Viking-Age movement through river systems connecting Scandinavia, eastern Europe, and beyond.',note:'More focused on mobility and networks than on a general history of all Vikings.',bookshop:'https://bookshop.org/a/133783/9781639365425'}
];

function Books(){const shelves=[
  ['/books/best-norse-mythology-books-for-beginners','START HERE','Best Norse Mythology Books for Beginners','Five strong entry points depending on whether you want stories, reference, or original sources.'],
  ['/books/advanced-norse-mythology-books','GO DEEPER','Advanced Norse Mythology','Scholarly works, source criticism, religion, archaeology, and specialist studies.'],
  ['/books/best-books-on-runes','RUNES','Books on Runes','Writing systems, inscriptions, runology, and what historical evidence actually supports.'],
  ['/books/best-saga-translations','SAGAS','Saga Translations','Which editions are readable, reliable, and worth owning.'],
  ['/books/best-viking-age-history-books','HISTORY','Viking-Age History','Archaeology, society, trade, warfare, migration, and everyday life.'],
  ['/books/reviews','REVIEWS','Book Reviews','Individual reviews with strengths, weaknesses, audience, and where each book fits.']
];return <Shell><Hero image={I.sagas} eyebrow="BOOKS / READING / REVIEWS" title="THE NORSE" accent="BOOKSHELF." dek="Good books, bad starting points, deep dives, and honest recommendations for exploring the Norse world."/><main className="books-home"><section className="affiliate-note"><a className="book-buy" href={bookshopStore} target="_blank" rel="sponsored noopener noreferrer">BROWSE THE NORSE NOMAD BOOKSHOP ↗</a></section><div className="reading-list">{shelves.map(([h,k,t,d])=><a href={h} key={t}><small>{k}</small><h3>{t}</h3><p>{d}</p></a>)}</div><section className="affiliate-note"><b>AFFILIATE DISCLOSURE</b><p>Norse Nomad may earn a commission from qualifying Bookshop.org purchases at no extra cost to you. Recommendations are based on usefulness, not commission.</p></section></main></Shell>}

function BookReviews(){const reviews=[
  {title:'Children of Ash and Elm',author:'Neil Price',verdict:'WORTH OWNING',best:'Best for a vivid modern portrait of the Viking Age',strength:'Ambitious, memorable, and willing to show the Viking world as complicated, mobile, violent, inventive, and culturally diverse.',weakness:'Its breadth is a strength, but readers looking for a simple chronological history may find it sprawling.',for:'Readers who want the Viking Age to feel like a real world rather than a list of raids.',bookshop:'https://bookshop.org/a/133783/9781541601116'},
  {title:'Dictionary of Northern Mythology',author:'Rudolf Simek',verdict:'ESSENTIAL REFERENCE',best:'Best for looking things up without falling into modern myth-making',strength:'Compact, serious, and extremely useful for names, beings, places, objects, and concepts.',weakness:'It reads like a reference work because that is exactly what it is.',for:'Anyone who keeps asking “what do the sources actually say about this?”',bookshop:'https://bookshop.org/a/133783/9780859915137'},
  {title:'The Sagas of Icelanders',author:'Penguin Classics',verdict:'BEST STARTING COLLECTION',best:'Best first purchase if you want to sample the sagas',strength:'A broad selection in readable modern translations lets you discover what kind of saga you actually enjoy.',weakness:'A collection cannot give every saga equal depth, and translation voices vary.',for:'Readers who want to try the saga world before buying several separate volumes.',bookshop:'https://bookshop.org/a/133783/9780141000039'},
  {title:'Runes: A Handbook',author:'Michael P. Barnes',verdict:'BEST SERIOUS RUNE START',best:'Best for learning runes as history and writing',strength:'Clear, evidence-based, and grounded in real inscriptions rather than modern divination systems.',weakness:'Readers looking for mystical rune meanings will not get the book they expected — which is part of why it is useful.',for:'People who genuinely want to understand runology.',bookshop:'https://bookshop.org/a/133783/9781783276974'}
];return <Shell><main className="book-guide review-guide"><header className="book-guide-head"><small>BOOKS & READING / REVIEWS</small><h1>BOOK REVIEWS WITHOUT THE SALES PITCH</h1><p>What each book does well, where it falls short, and who should actually buy it. A useful book can still have limits.</p></header><section className="review-grid">{reviews.map((r,i)=><article className="review-card" key={r.title}><div className="book-review-heading"><BookCover book={r}/><div><small>{r.verdict}</small><h2>{r.title}</h2><p className="book-author">{r.author}</p><h3>{r.best}</h3></div></div><div><b>WHAT WORKS</b><p>{r.strength}</p></div><div><b>WHAT TO KNOW</b><p>{r.weakness}</p></div><div><b>BEST FOR</b><p>{r.for}</p></div><BookshopLink url={r.bookshop}/></article>)}</section><section className="affiliate-note"><b>AFFILIATE DISCLOSURE</b><p>Norse Nomad may earn a commission from qualifying Bookshop.org purchases at no extra cost to you. Recommendations are based on usefulness, not commission.</p></section><div className="backlink"><a href="/books">← BACK TO BOOKS & READING</a></div></main></Shell>}

function BeginnerBooks(){return <Shell articleSupport><main className="book-guide"><header className="book-guide-head"><small>BOOKS & READING / START HERE</small><h1>BEST NORSE MYTHOLOGY BOOKS FOR BEGINNERS</h1><p>You can start with stories, reference, or the medieval sources themselves. These five books take different routes into the subject, so the best choice depends on how you actually like to read.</p></header><section className="book-pick book-pick-feature book-with-cover"><BookCover book={beginnerBooks[0]} featured/><div><small>THE EASIEST PLACE TO BEGIN</small><h2>{beginnerBooks[0].title}</h2><p className="book-author">{beginnerBooks[0].author}</p><p>{beginnerBooks[0].why}</p><div className="book-tags"><span>{beginnerBooks[0].level}</span><span>{beginnerBooks[0].best}</span></div><p className="book-caution">{beginnerBooks[0].note}</p><BookshopLink url={beginnerBooks[0].bookshop}/></div></section><section className="book-list">{beginnerBooks.slice(1).map((b,i)=><article className="book-pick book-with-cover" key={b.title}><BookCover book={b}/><div><small>{b.best}</small><h2>{b.title}</h2><p className="book-author">{b.author}</p><p>{b.why}</p><div className="book-tags"><span>{b.level}</span></div><p className="book-caution">{b.note}</p><BookshopLink url={b.bookshop}/></div></article>)}</section><section className="book-advice"><small>IF YOU ONLY BUY TWO</small><h2>START WITH A RETELLING. THEN READ A SOURCE.</h2><p>For an easy entry, begin with Crossley-Holland. If the subject grabs you, move into the <i>Poetic Edda</i> or Snorri's <i>Edda</i>. That combination gives you both the story and the surviving medieval material behind it.</p></section><section className="affiliate-note"><b>AFFILIATE DISCLOSURE</b><p>Norse Nomad may earn a commission from qualifying Bookshop.org purchases at no extra cost to you. Recommendations are based on usefulness, not commission.</p></section><div className="backlink"><a href="/books">← BACK TO BOOKS & READING</a></div></main></Shell>}
function AdvancedBooks(){return <Shell articleSupport><main className="book-guide"><header className="book-guide-head"><small>BOOKS & READING / GO DEEPER</small><h1>ADVANCED NORSE MYTHOLOGY BOOKS</h1><p>Once the basic stories are familiar, the interesting questions get harder: what did people actually believe, how did myth work in society, what can archaeology add, and where do later writers reshape older traditions? These books are for that next step.</p></header><section className="book-pick book-pick-feature book-with-cover"><BookCover book={advancedBooks[0]} featured/><div><small>BEST SERIOUS REFERENCE</small><h2>{advancedBooks[0].title}</h2><p className="book-author">{advancedBooks[0].author}</p><p>{advancedBooks[0].why}</p><div className="book-tags"><span>{advancedBooks[0].level}</span><span>{advancedBooks[0].best}</span></div><p className="book-caution">{advancedBooks[0].note}</p><BookshopLink url={advancedBooks[0].bookshop}/></div></section><section className="book-list">{advancedBooks.slice(1).map((b,i)=><article className="book-pick book-with-cover" key={b.title}><BookCover book={b}/><div><small>{b.best}</small><h2>{b.title}</h2><p className="book-author">{b.author}</p><p>{b.why}</p><div className="book-tags"><span>{b.level}</span></div><p className="book-caution">{b.note}</p><BookshopLink url={b.bookshop}/></div></article>)}</section><section className="book-advice"><small>HOW TO USE THIS LIST</small><h2>DON'T READ THESE LIKE A CHECKLIST.</h2><p>Pick the question that interests you most. Simek is excellent for looking things up, Clunies Ross for myth in society, Andrén for cosmology and material culture, and Ellis for classic work on death and the afterlife. You will get more from one book read with a purpose than seven books skimmed because they were on a list.</p></section><section className="affiliate-note"><b>AFFILIATE DISCLOSURE</b><p>Norse Nomad may earn a commission from qualifying Bookshop.org purchases at no extra cost to you. Recommendations are based on usefulness, not commission.</p></section><div className="backlink"><a href="/books">← BACK TO BOOKS & READING</a></div></main></Shell>}


function RuneBooks(){return <Shell articleSupport><main className="book-guide"><header className="book-guide-head"><small>BOOKS & READING / RUNES</small><h1>BEST BOOKS ON RUNES</h1><p>If you want historical runes rather than modern invention, start with inscriptions, language, and archaeology. These books are much better guides to what runes were, how they were used, and where magic actually enters the evidence.</p></header><section className="book-pick book-pick-feature book-with-cover"><BookCover book={runeBooks[0]} featured/><div><small>BEST OVERALL START</small><h2>{runeBooks[0].title}</h2><p className="book-author">{runeBooks[0].author}</p><p>{runeBooks[0].why}</p><div className="book-tags"><span>{runeBooks[0].level}</span><span>{runeBooks[0].best}</span></div><p className="book-caution">{runeBooks[0].note}</p><BookshopLink url={runeBooks[0].bookshop}/></div></section><section className="book-list">{runeBooks.slice(1).map((b,i)=><article className="book-pick book-with-cover" key={b.title}><BookCover book={b}/><div><small>{b.best}</small><h2>{b.title}</h2><p className="book-author">{b.author}</p><p>{b.why}</p><div className="book-tags"><span>{b.level}</span></div><p className="book-caution">{b.note}</p><BookshopLink url={b.bookshop}/></div></article>)}</section><section className="book-advice"><small>ONE THING TO AVOID</small><h2>DON'T START WITH DIVINATION MANUALS.</h2><p>If your goal is historical Norse culture, modern rune-reading systems can blur later invention with the inscriptional evidence. Learn the alphabets and surviving inscriptions first. Then the magical material makes much more sense.</p></section><section className="affiliate-note"><b>AFFILIATE DISCLOSURE</b><p>Norse Nomad may earn a commission from qualifying Bookshop.org purchases at no extra cost to you. Recommendations are based on usefulness, not commission.</p></section><div className="backlink"><a href="/books">← BACK TO BOOKS & READING</a></div></main></Shell>}

function SagaBooks(){return <Shell articleSupport><main className="book-guide"><header className="book-guide-head"><small>BOOKS & READING / SAGAS</small><h1>BEST SAGA TRANSLATIONS TO START WITH</h1><p>The sagas are easier to love when you start with the right one. These editions are readable, widely respected, and different enough that you can choose between family feuds, legendary heroes, outlaw stories, and character-driven tragedy.</p></header><section className="book-pick book-pick-feature book-with-cover"><BookCover book={sagaBooks[0]} featured/><div><small>BEST FIRST PURCHASE</small><h2>{sagaBooks[0].title}</h2><p className="book-author">{sagaBooks[0].author}</p><p>{sagaBooks[0].why}</p><div className="book-tags"><span>{sagaBooks[0].level}</span><span>{sagaBooks[0].best}</span></div><p className="book-caution">{sagaBooks[0].note}</p><BookshopLink url={sagaBooks[0].bookshop}/></div></section><section className="book-list">{sagaBooks.slice(1).map((b,i)=><article className="book-pick book-with-cover" key={b.title}><BookCover book={b}/><div><small>{b.best}</small><h2>{b.title}</h2><p className="book-author">{b.author}</p><p>{b.why}</p><div className="book-tags"><span>{b.level}</span></div><p className="book-caution">{b.note}</p><BookshopLink url={b.bookshop}/></div></article>)}</section><section className="book-advice"><small>WHERE TO BEGIN</small><h2>PICK THE KIND OF STORY YOU ALREADY LIKE.</h2><p>If you want feuds and law, start with <i>Njáls Saga</i>. If you want a legendary hero and a dragon, choose <i>The Saga of the Volsungs</i>. If you want a broad sampler, start with <i>The Sagas of Icelanders</i>.</p></section><section className="affiliate-note"><b>AFFILIATE DISCLOSURE</b><p>Norse Nomad may earn a commission from qualifying Bookshop.org purchases at no extra cost to you. Recommendations are based on usefulness, not commission.</p></section><div className="backlink"><a href="/books">← BACK TO BOOKS & READING</a></div></main></Shell>}


function HistoryBooks(){return <Shell articleSupport><main className="book-guide"><header className="book-guide-head"><small>BOOKS & READING / HISTORY</small><h1>BEST VIKING-AGE HISTORY BOOKS</h1><p>If you want the real Viking Age rather than just raids and horned-helmet clichés, these books open up the larger world: farms, ships, trade, law, slavery, belief, politics, migration, and ordinary life.</p></header><section className="book-pick book-pick-feature book-with-cover"><BookCover book={historyBooks[0]} featured/><div><small>BEST BIG-PICTURE READ</small><h2>{historyBooks[0].title}</h2><p className="book-author">{historyBooks[0].author}</p><p>{historyBooks[0].why}</p><div className="book-tags"><span>{historyBooks[0].level}</span><span>{historyBooks[0].best}</span></div><p className="book-caution">{historyBooks[0].note}</p><BookshopLink url={historyBooks[0].bookshop}/></div></section><section className="book-list">{historyBooks.slice(1).map((b,i)=><article className="book-pick book-with-cover" key={b.title}><BookCover book={b}/><div><small>{b.best}</small><h2>{b.title}</h2><p className="book-author">{b.author}</p><p>{b.why}</p><div className="book-tags"><span>{b.level}</span></div><p className="book-caution">{b.note}</p><BookshopLink url={b.bookshop}/></div></article>)}</section><section className="book-advice"><small>WHERE TO START</small><h2>CHOOSE THE WORLD YOU WANT TO ENTER.</h2><p>For the broadest modern portrait, start with Neil Price. For something shorter, choose Anders Winroth. If Iceland and the sagas interest you most, Byock is the better doorway. If trade routes and long-distance movement grab you, go with Cat Jarman.</p></section><section className="affiliate-note"><b>AFFILIATE DISCLOSURE</b><p>Norse Nomad may earn a commission from qualifying Bookshop.org purchases at no extra cost to you. Recommendations are based on usefulness, not commission.</p></section><div className="backlink"><a href="/books">← BACK TO BOOKS & READING</a></div></main></Shell>}



const nomadProducts=[
{id:'elder-futhark',title:'Elder Futhark Reference & Practice Pack',category:'Rune Guides',price:4.99,cover:'/images/elder-futhark-pack.webp',href:'https://payhip.com/b/FfYPT',tag:'24-RUNE ALPHABET',description:'Learn the shapes, sounds, and history of the Elder Futhark, then put your knowledge into practice.',details:['Illustrated 11-page reference guide','Rune charts, writing practice, self-test, and answers','US Letter and A4 printable files','Museum and scholarly source links']},
{id:'gods-creatures',title:'Norse Gods & Creatures',category:'Mythology',price:6.99,cover:'https://payhip.com/cdn-cgi/image/format=auto,width=600/https://pe56d.s3.amazonaws.com/o_1k49ojc5c1g4d1hskm8j1ea2hsg1g.png',href:'https://payhip.com/b/3g7BK',tag:'ILLUSTRATED FIELD GUIDE',description:'Meet the gods, explore their stories, and discover the creatures that threaten the Norse cosmos.',details:['An illustrated introduction to Norse mythic figures','Odin, Thor, Freyja, Loki, and other gods','Creatures including Fenrir and the beings of the Norse world']},
{id:'younger-futhark',title:'Younger Futhark Reference & Practice Pack',category:'Rune Guides',price:4.99,cover:'https://payhip.com/cdn-cgi/image/format=auto,width=600/https://pe56d.s3.amazonaws.com/o_1k49p5s5h46l1jsr1k8q1sq018g61c.png',href:'https://payhip.com/b/W76en',tag:'16-RUNE ALPHABET',description:'Explore the Viking Age alphabet with reading notes, a reference chart, and hands-on practice.',details:['Sixteen long-branch Younger Futhark signs','Reference chart and reading notes','Shape practice, recognition check, and answers','Notes explaining the limits of transliteration']},
{id:'wanderers-journal',title:'Wanderer’s Journal',category:'Journals',price:4.99,cover:'https://payhip.com/cdn-cgi/image/format=auto,width=600/https://pe56d.s3.amazonaws.com/o_1k49p1ukc1h22j5vebr146ojih1c.png',href:'https://payhip.com/b/fOsxj',tag:'UNDATED PRINTABLE JOURNAL',description:'Make room for plans, curiosity, memories, and the places you want to keep.',details:['Undated prompted journal pages','Space for planning, reflection, and discoveries','Print pages as you need them for a week, a journey, or a new chapter']},
{id:'saga-storybuilder',title:'Saga Storybuilder',category:'Writing Kits',price:5.99,cover:'https://payhip.com/cdn-cgi/image/format=auto,width=600/https://pe56d.s3.amazonaws.com/o_1k49orhakh8r1l8m1fi02se5511c.png',href:'https://payhip.com/b/roW6g',tag:'PROMPT CARDS + WORKSHEETS',description:'Turn a Norse-inspired atmosphere into a story of your own, one choice at a time.',details:['24 original story prompt cards','Characters, places, complications, and turning points','Seven worksheets to develop your story']}
];
const nomadShopCategories=[
{name:'Rune Guides',symbol:'ᚠ',note:'Learn the alphabets',image:'/images/elder-futhark-pack.webp'},
{name:'Mythology',symbol:'ᛟ',note:'Meet gods & creatures',image:nomadProducts[1].cover},
{name:'Journals',symbol:'ᚱ',note:'Record your own journey',image:nomadProducts[3].cover},
{name:'Writing Kits',symbol:'ᛊ',note:'Build your next story',image:nomadProducts[4].cover}
];
const printedProductCategories = [...new Set(printedProducts.map(product => product.category))].sort();
const printedCheckout = product => ({ href: product.href, provider: product.provider });

function Shop(){
const[category,setCategory]=useState('All products'),[query,setQuery]=useState(''),[sort,setSort]=useState('featured'),[preview,setPreview]=useState(null);
const [printedCategory, setPrintedCategory] = useState('');
const [printedQuery, setPrintedQuery] = useState('');
const printedSearch = printedQuery.trim().toLowerCase();
const filteredPrinted = printedProducts.filter(product =>
  (!printedCategory || product.category === printedCategory) &&
  `${product.title} ${product.category}`.toLowerCase().includes(printedSearch)
);
const dialog=useRef(null),results=useRef(null);
useEffect(()=>{const d=dialog.current;if(preview&&!d.open)d.showModal();else if(!preview&&d.open)d.close();},[preview]);
const filtered=useMemo(()=>{const list=nomadProducts.filter(p=>(category==='All products'||p.category===category)&&`${p.title} ${p.description} ${p.category}`.toLowerCase().includes(query.trim().toLowerCase()));if(sort==='price-low')list.sort((a,b)=>a.price-b.price);if(sort==='price-high')list.sort((a,b)=>b.price-a.price);if(sort==='name')list.sort((a,b)=>a.title.localeCompare(b.title));return list;},[category,query,sort]);
function chooseCategory(name){setCategory(name);setQuery('');results.current?.scrollIntoView({behavior:'smooth',block:'start'});}
function reset(){setCategory('All products');setQuery('');setSort('featured');}
return <Shell><div className="nn-shop"><style>{`
.nn-shop{--store-paper:#f4f0e6;--store-green:#173d36}
.nn-shop .hero{min-height:310px;padding:45px 6vw 38px;background-position:center 54%}
.nn-shop .hero h1{font-size:clamp(42px,5vw,70px)}
.nn-shop .hero p{margin:12px 0 0;max-width:650px}
.nn-storefront{max-width:1440px;margin:auto;padding:38px 5vw 70px}
.nn-store-top{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:20px}
.nn-store-top h2{font:600 30px/1.1 'Cormorant Garamond',Georgia,serif;margin:0}
.nn-store-all{appearance:none;background:none;border:0;border-bottom:1px solid #173d36;padding:8px 0;color:#173d36;font:700 12px Arial,sans-serif;cursor:pointer}
.nn-store-categories{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:38px}
.nn-store-category{position:relative;overflow:hidden;isolation:isolate;text-align:left;min-height:132px;appearance:none;border:1px solid #49645a;background:#142b24;color:#fff;padding:24px 20px;cursor:pointer;border-radius:2px}
.nn-store-category img{position:absolute;right:-10px;top:-20%;height:160%;width:56%;object-fit:cover;opacity:.27;z-index:-2;transition:transform .2s}
.nn-store-category:after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#0f2926 10%,#0f292690 80%)}
.nn-store-category:hover img{transform:scale(1.06)}
.nn-store-category[aria-pressed=true]{outline:3px solid #a87d38;outline-offset:3px}
.nn-store-category b{display:block;font:600 24px/1.2 'Cormorant Garamond',Georgia,serif;margin-bottom:8px}
.nn-store-category span{display:block;font-size:11px;line-height:1.5;color:#d8e4de}
.nn-store-category small{display:block;margin-top:12px;color:#c5a26c;font-weight:700;font-size:10px;letter-spacing:.08em}
.nn-shop-results{scroll-margin-top:115px}
.nn-shop-tools{display:flex;gap:16px;align-items:end;border-top:1px solid #a3aca3;padding-top:24px;margin-bottom:24px}
.nn-shop-search{flex:1}
.nn-shop-tools label{display:flex;flex-direction:column;gap:8px;font-size:10px;font-weight:700;letter-spacing:.1em;color:#35433b}
.nn-shop-tools input,.nn-shop-tools select{width:100%;min-height:45px;padding:11px 13px;border:1px solid #85978b;border-radius:2px;background:#f4f0e6;font:14px Arial,sans-serif;color:#182c24}
.nn-shop-tools select{min-width:165px}
.nn-shop-shelf-heading{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin:0 0 18px}
.nn-shop-shelf-heading h2{font:600 32px/1.1 'Cormorant Garamond',Georgia,serif;margin:0}
.nn-shop-shelf-heading p{font-size:12px;color:#4c5b52;margin:0}
.nn-shop-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.nn-shop-card{min-width:0;display:flex;flex-direction:column;background:#f4f0e6;border:1px solid #b3bbae;border-radius:2px;overflow:hidden}
.nn-shop-cover{display:block;width:100%;border:0;border-bottom:1px solid #d2d5c8;background:#fff;padding:0;cursor:pointer;aspect-ratio:1;overflow:hidden}
.nn-shop-cover img{display:block;width:100%;height:100%;object-fit:contain}
.nn-shop-cover:is(:hover,:focus-visible){outline:2px solid #54799b;outline-offset:-2px}
.printed-products .nn-shop-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.nn-digital-products{border-top:1px solid #a3aca3;margin-top:58px;padding-top:34px}
.nn-digital-products>h2{font:600 36px/1.1 'Cormorant Garamond',Georgia,serif;margin:8px 0 26px}
.nn-digital-products .nn-shop-cover{aspect-ratio:3/4}
.nn-digital-products .nn-shop-cover img{object-fit:contain}
.nn-shop-card-body{display:flex;flex-direction:column;flex:1;padding:18px}
.nn-shop-card-tag{font-size:9px;font-weight:700;letter-spacing:.1em;color:#7c582f;line-height:1.5}
.nn-shop-card h3{font:600 24px/1.15 'Cormorant Garamond',Georgia,serif;margin:9px 0 10px}
.nn-shop-title{appearance:none;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;padding:0}
.nn-shop-card p{font:13px/1.65 Arial,sans-serif;color:#4e5c52;margin:0 0 18px}
.nn-shop-card-bottom{margin-top:auto}
.nn-shop-price{display:flex;align-items:baseline;gap:7px;margin-bottom:14px}
.nn-shop-price b{font-size:19px;color:#173d36}
.nn-shop-price span{font-size:10px;color:#526158}
.nn-shop-details{display:block;width:100%;border:1px solid #173d36;background:#173d36;color:#fff;padding:12px;font:700 11px Arial,sans-serif;letter-spacing:.04em;cursor:pointer;border-radius:2px}
.nn-shop-details:hover,.nn-shop-buy:hover{background:#28594b}
.nn-shop-card-format{font-size:10px;color:#667369;margin-top:10px;display:block;text-align:center}
.nn-shop-empty{padding:45px 25px;background:#f4f0e6;border:1px solid #b3bbae;text-align:center}
.nn-shop-empty h3{font:28px Georgia,serif;margin:0 0 12px}
.nn-shop-empty p{font-size:14px;color:#4e5c52}
.nn-shop-empty button{border:1px solid #173d36;background:#173d36;color:#fff;padding:12px 18px;cursor:pointer}
.nn-shop-service{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;border-top:1px solid #a3aca3;margin-top:44px;padding-top:25px}
.nn-shop-service b{font-size:12px;color:#173d36}
.nn-shop-service p{font-size:12px;line-height:1.6;color:#4e5c52;margin:8px 0 0}
.nn-shop-dialog{width:min(900px,calc(100% - 32px));max-height:calc(100vh - 40px);padding:0;border:1px solid #748b7c;background:#f4f0e6;color:#182c24;overflow:auto;border-radius:3px}
.nn-shop-dialog::backdrop{background:#061810cf}
.nn-shop-dialog-close{display:block;margin:14px 16px 4px auto;border:1px solid #85978b;background:#f4f0e6;color:#173d36;padding:9px 13px;font-size:12px;cursor:pointer}
.nn-shop-preview{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:30px;padding:14px 30px 34px}
.nn-shop-preview-image{width:100%;max-height:450px;object-fit:contain;align-self:start}
.nn-shop-preview h2{font:600 36px/1.08 'Cormorant Garamond',Georgia,serif;margin:12px 0 18px}
.nn-shop-preview p,.nn-shop-preview li{font:14px/1.65 Arial,sans-serif;color:#4e5c52}
.nn-shop-preview ul{padding-left:18px;margin:20px 0}
.nn-shop-buy{display:block;background:#173d36;color:#fff;text-align:center;padding:15px 18px;font-size:13px;font-weight:700;border-radius:2px}
.nn-shop-preview .nn-shop-disclaimer{font-size:11px;margin:12px 0 0}
.nn-shop button:focus-visible,.nn-shop a:focus-visible,.nn-shop input:focus-visible,.nn-shop select:focus-visible,.nn-shop-dialog button:focus-visible,.nn-shop-dialog a:focus-visible{outline:3px solid #a87d38;outline-offset:3px}
@media(max-width:1000px){.nn-shop-grid,.printed-products .nn-shop-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.nn-store-categories{gap:12px}.nn-store-category{padding:20px 14px}.nn-store-category b{font-size:21px}}
@media(max-width:700px){.nn-shop .hero{min-height:260px;padding:32px 22px}.nn-storefront{padding:28px 22px 50px}.nn-store-categories{grid-template-columns:repeat(2,minmax(0,1fr))}.nn-shop-tools{flex-wrap:wrap}.nn-shop-search{flex-basis:100%}.nn-shop-sort{flex:1}.nn-shop-service{grid-template-columns:1fr;gap:16px}.nn-shop-preview{grid-template-columns:1fr;padding:12px 22px 25px}.nn-shop-preview-image{max-height:300px}.nn-shop-preview h2{font-size:30px}.nn-shop-results{scroll-margin-top:95px}}
@media(max-width:450px){.nn-shop-grid,.printed-products .nn-shop-grid{grid-template-columns:1fr}.nn-shop-cover{aspect-ratio:1;height:auto}.nn-digital-products .nn-shop-cover{aspect-ratio:3/4}.nn-shop-card h3{font-size:28px}.nn-store-top h2{font-size:27px}.nn-store-top{gap:12px}.nn-store-all{font-size:11px}.nn-shop-shelf-heading{align-items:start;flex-direction:column;gap:9px}}
`}</style>
<Hero image={I.shop} eyebrow="THE TRADER’S HALL" title="THE NORSE NOMAD" accent="SHOP." dek="Shop Norse Nomad clothing, mugs, printed artwork, and digital guides."/>
<main className="nn-storefront">
<a className="nn-design-feature" href="/shop-by-design">
  <span><strong>Shop by Design →</strong><span>Choose the artwork, then pick your product.</span></span>
  <span aria-hidden="true">{designs.filter(d=>['fenrir-breaks-free','silver-knotwork-mjolnir','ravens-of-allfather'].includes(d.id)).map(d=><img key={d.id} src={d.image} alt="" width="96" height="96"/>)}</span>
</a>
<nav className="shop-collection-links" aria-label="Shop collections"><a href={storefrontCollection}>Fourthwall →</a><a href="#printed-products">Printed Products ↓</a><a href="#digital-downloads">Digital Downloads ↓</a></nav>
<section id="printed-products" className="printed-products" aria-labelledby="printed-products-heading"><small>MADE TO ORDER · SHIPPED TO YOU</small><h2 id="printed-products-heading">Printed Products</h2><p>Our merchandise is fulfilled through Fourthwall. The 2027 Yule Lads calendar remains available through its original seasonal listing. Choose a product for current prices, options, and shipping.</p>
 <nav className="shop-collection-links" aria-label="Printed product collections"><a href={storefrontCollection} target="_blank" rel="noopener noreferrer">Browse the full Fourthwall store ↗</a><a href="/shop-by-design">Shop by artwork →</a></nav>
<div className="nn-shop-tools">
  <label className="nn-shop-search" htmlFor="nn-printed-search">
    SEARCH PRINTED PRODUCTS
    <input id="nn-printed-search" type="search" placeholder="Find a shirt, mug, or design…" value={printedQuery} onChange={event => setPrintedQuery(event.target.value)}/>
  </label>
  <label className="nn-shop-sort" htmlFor="nn-printed-category">
    PRODUCT TYPE
    <select id="nn-printed-category" value={printedCategory} onChange={event => setPrintedCategory(event.target.value)}>
      <option value="">All types</option>
      {printedProductCategories.map(category => <option key={category} value={category}>{category}</option>)}
    </select>
  </label>
  {(printedCategory || printedQuery) && <button className="nn-store-all" type="button" onClick={() => {
    setPrintedCategory('');
    setPrintedQuery('');
  }}>Clear filters</button>}
</div>
<p role="status">{filteredPrinted.length
  ? `${filteredPrinted.length} ${filteredPrinted.length === 1 ? 'product' : 'products'}`
  : 'No printed products match your filters.'}</p>
<div className="nn-shop-grid">{filteredPrinted.map((p,index)=>{const checkout=printedCheckout(p);return <article className="nn-shop-card" key={p.id}><a className="nn-shop-cover" data-merch-preview={merchPreview(p.title)} href={checkout.href} target="_blank" rel="noopener noreferrer" aria-label={'View '+p.title+' on '+checkout.provider+' (opens in a new tab)'}><img src={p.cover} alt={p.title} loading={index<3?'eager':'lazy'} width="600" height="600"/></a><div className="nn-shop-card-body"><small className="nn-shop-card-tag">{p.seasonal?"SEASONAL CALENDAR":"PRINTED PRODUCT"} · {checkout.provider.toUpperCase()}</small><h3>{p.title}</h3><a className="nn-shop-buy" href={checkout.href} target="_blank" rel="noopener noreferrer">View on {checkout.provider} ↗</a><p>See current price and available options on {checkout.provider}.</p></div></article>})}</div></section><section id="digital-downloads" className="nn-digital-products" aria-labelledby="digital-downloads-heading"><small>INSTANT DOWNLOADS</small><h2 id="digital-downloads-heading">Digital Downloads</h2>
<section className="nn-shop-results" ref={results} aria-labelledby="nn-shop-heading">
<div className="nn-shop-tools"><label className="nn-shop-search" htmlFor="nn-shop-search">SEARCH DIGITAL DOWNLOADS<input id="nn-shop-search" type="search" placeholder="Find a guide, journal, or writing kit…" value={query} onChange={e=>setQuery(e.target.value)}/></label><label className="nn-shop-sort" htmlFor="nn-shop-sort">SORT BY<select id="nn-shop-sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A–Z</option></select></label>{(category!=='All products'||query)&&<button className="nn-store-all" onClick={reset}>Clear filters</button>}</div>
<div className="nn-shop-shelf-heading"><h2 id="nn-shop-heading">{category}</h2><p role="status" aria-live="polite">{filtered.length} {filtered.length===1?'product':'products'}{query&&' matching your search'}</p></div>
{filtered.length?<div className="nn-shop-grid">{filtered.map(p=><article className="nn-shop-card" key={p.id}><button className="nn-shop-cover" aria-label={'Preview '+p.title} onClick={()=>setPreview(p)}><img src={p.cover} alt={p.title+' cover'} loading="lazy" width="600" height="780"/></button><div className="nn-shop-card-body"><small className="nn-shop-card-tag">{p.tag}</small><h3><button className="nn-shop-title" onClick={()=>setPreview(p)}>{p.title}</button></h3><p>{p.description}</p><div className="nn-shop-card-bottom"><div className="nn-shop-price"><b>${p.price.toFixed(2)}</b><span>USD</span></div><button className="nn-shop-details" onClick={()=>setPreview(p)}>VIEW DETAILS</button><span className="nn-shop-card-format">Digital download · Printable</span></div></div></article>)}</div>:<div className="nn-shop-empty"><h3>No products found</h3><p>Try a different search or browse the full collection.</p><button onClick={reset}>Show all products</button></div>}
</section>
<div className="nn-shop-service"><div><b>Ready to download</b><p>Digital downloads arrive through Payhip. Printed products are purchased through the storefront linked on each product.</p></div><div><b>Print what you need</b><p>Reference sheets, guided pages, and creative tools for your own desk.</p></div><div><b>Checkout on Payhip</b><p>Explore products here, then purchase and download through Payhip.</p></div></div>
</section>
</main>
<dialog className="nn-shop-dialog" ref={dialog} aria-labelledby="nn-shop-preview-title" onClose={()=>setPreview(null)} onClick={e=>{if(e.target===dialog.current)setPreview(null)}}><button className="nn-shop-dialog-close" onClick={()=>setPreview(null)} autoFocus>Close ✕</button>{preview&&<div className="nn-shop-preview"><img className="nn-shop-preview-image" src={preview.cover} alt={preview.title+' cover'}/><div><small className="nn-shop-card-tag">{preview.category.toUpperCase()} · DIGITAL DOWNLOAD</small><h2 id="nn-shop-preview-title">{preview.title}</h2><div className="nn-shop-price"><b>${preview.price.toFixed(2)}</b><span>USD</span></div><p>{preview.description}</p><ul>{preview.details.map(x=><li key={x}>{x}</li>)}</ul><a className="nn-shop-buy" href={preview.href} target="_blank" rel="noopener noreferrer">Buy on Payhip — ${preview.price.toFixed(2)} ↗</a><p className="nn-shop-disclaimer">Opens Payhip in a new tab for full download contents and checkout. No physical item is shipped.</p></div></div>}</dialog>
</div></Shell>;
}

function About(){return <Simple image={I.about} eyebrow="ABOUT THE PROJECT" title="WHY NORSE" accent="NOMAD?" dek="A wandering archive for people who want the history, stories, language, and evidence behind the Viking world."><p className="lead">Norse Nomad is built around curiosity rather than certainty. We learn about the Norse world from objects, poems, sagas, inscriptions, laws, and place names. Some evidence is missing, and accounts can disagree.</p><p>The goal is to explain these subjects clearly, tell the stories, and show where the information comes from.</p><section className="creator-profile" aria-labelledby="creator-heading"><small>THE PERSON BEHIND THE PROJECT</small><h2 id="creator-heading">MEET THE CREATOR</h2><h3>Erin James Carney</h3><p>I'm the creator of Norse Nomad, bringing together a love of storytelling, design, Norse history, and the stranger corners of mythology. This site is my place to explore those subjects and share them with other curious readers.</p><h3>Books by Erin James Carney</h3><ul><li><cite>Love Like a Dog: What Dogs Teach Us About Love</cite><div className="creator-book-links"><a href="https://www.amazon.com/dp/B0HKK43559" target="_blank" rel="noopener noreferrer">Kindle edition ↗</a><a href="https://www.amazon.com/dp/B0HKC8Q6KS" target="_blank" rel="noopener noreferrer">Paperback ↗</a></div></li><li><cite>Before the Gods: There Was Love</cite><div className="creator-book-links"><a href="https://www.amazon.com/dp/B0HKK2LG6V" target="_blank" rel="noopener noreferrer">Kindle edition ↗</a><a href="https://www.amazon.com/dp/B0HKK9P5FT" target="_blank" rel="noopener noreferrer">Paperback ↗</a></div></li><li><cite>The Thief of Ages and Other Impossible Histories</cite><div className="creator-book-links"><a href="https://www.amazon.com/dp/B0HN5MCS6W" target="_blank" rel="noopener noreferrer">Paperback ↗</a></div></li></ul></section></Simple>}
function Submissions(){return <Shell><Hero image={I.contact} eyebrow="COMMUNITY / STORIES / ART / SOURCES" title="SEND SOMETHING" accent="TO THE HALL." dek="Original stories, artwork, poems, essays, corrections, and source suggestions are welcome. Every submission is reviewed by a person before anything can appear on Norse Nomad."/><main className="submissions-page"><section className="submission-intro"><small>WHAT YOU CAN SEND</small><h2>GOOD WORK IS WELCOME HERE.</h2><p>Norse Nomad is open to reader-created work and useful research leads. Nothing is published automatically, and submitting something does not guarantee publication.</p><div className="submission-types"><article><b>FICTION</b><span>Short stories, horror, historical fiction, retellings, or serialized ideas.</span></article><article><b>ARTWORK</b><span>Original Norse-inspired illustration, photography, maps, or visual work.</span></article><article><b>POETRY</b><span>Original poetry inspired by the Norse world, sagas, myth, history, or folklore.</span></article><article><b>ARTICLES & ESSAYS</b><span>Well-researched explainers, commentary, or unusual subjects worth exploring.</span></article><article><b>SOURCES & CORRECTIONS</b><span>Books, papers, museum resources, archaeological finds, or corrections to something on the site.</span></article><article><b>IDEAS</b><span>Suggest topics, myths, places, tools, quizzes, or features you would like us to explore.</span></article></div></section><section className="submission-rules"><small>BEFORE YOU SEND IT</small><h2>A FEW SIMPLE RULES.</h2><div><p><b>Send work you created or have permission to share.</b> Do not submit someone else's writing or artwork as your own.</p><p><b>History and source claims should be checkable.</b> If you are making a factual argument, include the sources that led you there.</p><p><b>Fiction is welcome, but it stays labeled as fiction.</b> Norse Nomad will not present an invented story as an authentic saga, ancient belief, or historical event.</p><p><b>You keep ownership of your work.</b> Sending it gives Norse Nomad permission to review it only. Publication or editing would require a separate agreement with you first.</p><p><b>Approval is not automatic.</b> Work may be declined for fit, accuracy, originality, quality, rights concerns, or simply because the site cannot use everything it receives.</p></div></section><section className="submission-form-wrap"><div className="submission-form-head"><small>SEND A SUBMISSION</small><h2>WHAT HAVE YOU GOT?</h2><p>Use this form for text, descriptions, links, and source suggestions. If you need to attach original artwork or another file, email it directly to <a href="mailto:contact@norsenomad.com">contact@norsenomad.com</a> and use the same title in your subject line.</p></div><div className="contact-parchment"><form className="contact-form submission-form" action="https://formsubmit.co/contact@norsenomad.com" method="POST"><input type="hidden" name="_subject" value="New Norse Nomad community submission"/><input type="hidden" name="_next" value="https://norsenomad.com/thanks"/><input type="text" name="_honey" aria-hidden="true" className="form-honey" tabIndex="-1" autoComplete="off"/><div className="contact-row"><label>YOUR NAME<input type="text" name="name" required/></label><label>EMAIL<input type="email" name="email" required/></label></div><div className="contact-row"><label>SUBMISSION TYPE<select name="submission_type" required defaultValue=""><option value="" disabled>Choose one</option><option>Fiction</option><option>Artwork</option><option>Poetry</option><option>Article or Essay</option><option>Source Suggestion</option><option>Correction</option><option>Site Idea</option><option>Other</option></select></label><label>TITLE<input type="text" name="title" required/></label></div><label>LINK OR SOURCE URL <span className="optional">(OPTIONAL)</span><input type="url" name="link" placeholder="https://"/></label><label>YOUR SUBMISSION OR MESSAGE<textarea name="submission" rows="11" required placeholder="Paste text here, describe the work, or explain the source/correction you are sending."></textarea></label><label className="submission-check"><input type="checkbox" name="originality_confirmation" value="I confirm I created this work or have permission to submit it" required/><span>I created this work or have permission to submit it, and I understand that nothing will be published automatically.</span></label><button type="submit">SEND FOR REVIEW</button></form></div></section></main></Shell>}

function Contact(){return <Simple image={I.contact} eyebrow="SEND A RAVEN" title="CONTACT" accent="NORSE NOMAD." dek="Questions, corrections, source suggestions, collaborations, and shop inquiries are welcome."><p className="lead">Send a message below, or email <a href="mailto:contact@norsenomad.com">contact@norsenomad.com</a>.</p><div className="contact-parchment"><form className="contact-form" action="https://formsubmit.co/contact@norsenomad.com" method="POST"><input type="hidden" name="_subject" value="New Norse Nomad website message"/><input type="hidden" name="_next" value="https://norsenomad.com/thanks"/><input type="text" name="_honey" aria-hidden="true" className="form-honey" tabIndex="-1" autoComplete="off"/><div className="contact-row"><label>NAME<input type="text" name="name" required/></label><label>EMAIL<input type="email" name="email" required/></label></div><label>SUBJECT<input type="text" name="subject" required/></label><label>MESSAGE<textarea name="message" rows="8" required></textarea></label><button type="submit">SEND MESSAGE</button></form></div></Simple>}
function Thanks(){return <Simple image={I.contact} eyebrow="MESSAGE SENT" title="THANK" accent="YOU." dek="Your message has been sent to Norse Nomad."><p className="lead">Thanks for getting in touch. You can return to the archive or continue exploring the Norse world.</p><a className="btn" href="/explore">EXPLORE NORSE NOMAD</a></Simple>}
function Sources(){return <Simple image={I.runes} eyebrow="HOW WE HANDLE HISTORY" title="SOURCE" accent="STANDARD." dek="Norse history is strongest when the evidence and the gaps are both visible."><h2>Evidence first</h2><p>Articles explain whether information comes from objects, old texts, later folk tales, or modern research and retellings.</p><h2>Uncertainty is allowed</h2><p>If researchers disagree or there is not enough evidence, we say what is known and what is still uncertain.</p><h2>How to read our evidence</h2><p>Look for the kind of source being used: an excavated object or inscription can provide direct evidence of a particular place and time; a medieval poem or saga may preserve older traditions but has its own date and literary context. A museum reconstruction, modern practice, and original fiction each answer different questions. They should not be treated as interchangeable.</p><h2>Images, stories, and corrections</h2><p>Historical photographs and archival material should identify the object or source and credit the institution or creator where available. AI-generated artwork and fictional stories illustrate ideas rather than establish historical facts. If a reference, credit, translation, or factual claim appears wrong, please <a href="/contact">send a correction</a> with the page address and a supporting source. Read more about <a href="/about">the creator and project</a>.</p></Simple>}
function Privacy(){return <Simple image={I.about} eyebrow="SITE INFORMATION" title="PRIVACY" accent="POLICY." dek="A plain-language summary of how Norse Nomad handles visitor information."><p>Norse Nomad does not currently require accounts or payment information. Hosting infrastructure may process ordinary technical request and security data.</p><h2>Contact, submission, and certificate forms</h2><p>When you use a contact, community-submission, or optional certificate-email form, the information you enter is sent through FormSubmit so it can be delivered by email. Certificate email requests include the address you provide, your entered traveler name, earned title, and earned virtue. Certificate email is separate from marketing or newsletter consent. Do not send passwords, financial information, or other sensitive personal information through these forms.</p><h2>Newsletter, shopping, and saved progress</h2><p>You can read The Raven’s Dispatch on this site without providing an email address. Digital purchases and downloads take place through Payhip. Printed merchandise is purchased through Fourthwall; the 2027 Yule Lads calendar remains on its original Printify listing. Each provider handles its own checkout information. Skeldvik progress and discovered story endings are saved in your browser on this device; they are not a website account or a cloud backup.</p><h2>Analytics and advertising</h2><p>Norse Nomad uses Metricool’s website analytics to understand visits and interactions. The Metricool website tracker processes visit information such as IP address, page URL, referring page when available, and browser window dimensions. Metricool states that its website tracker does not use cookies, local storage, session storage or persistent visitor identifiers. See <a href="https://metricool.com/privacy-policy/">Metricool’s privacy policy</a> for details.</p><p>Norse Nomad has applied to Google AdSense. If Google advertising is enabled, third-party vendors including Google may use cookies, web beacons, IP addresses or other identifiers to deliver, measure and personalize advertising based on visits to this and other sites. Google and its partners may use advertising cookies to serve ads. Learn <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites and apps that use its services</a>; you can manage personalized advertising at <a href="https://adssettings.google.com/">Google Ads Settings</a> and learn about choices for participating third-party advertising companies at <a href="https://www.aboutads.info/choices/">YourAdChoices</a>. Where required, consent choices will be provided before advertising is enabled.</p><h2>Community submissions</h2><p>Submitted material is reviewed privately and is not published automatically. Original work remains yours. If Norse Nomad wants to publish, edit, or otherwise use a submission publicly, permission and terms should be agreed with you first.</p><p>Contact: contact@norsenomad.com.</p></Simple>}
function Terms(){return <Simple image={I.history} eyebrow="SITE INFORMATION" title="TERMS OF" accent="USE." dek="Basic terms for using Norse Nomad and its research tools."><p>Norse Nomad provides general educational and entertainment content. The translator and rune converter are learning tools and should not be treated as definitive scholarly translations.</p></Simple>}
function NotFound(){return <Shell><main className="nf"><h1>404</h1><p>The trail ends here.</p><a className="btn" href="/">RETURN HOME</a></main></Shell>}
function DispatchJoined(){return <Shell><main style={{background:'#0c2030',color:'#e6edf3',padding:'70px 24px',textAlign:'center'}}><div style={{maxWidth:700,margin:'0 auto'}}><img src={I.logo} alt="Norse Nomad" style={{width:'100%',maxWidth:480,height:'auto'}}/><p style={{color:'#a9c7df',letterSpacing:'.15em',marginTop:32}}>THE RAVEN’S DISPATCH</p><h1 style={{fontSize:'clamp(36px,6vw,64px)',lineHeight:1.1}}>YOU’RE ON THE LIST.</h1><p style={{fontSize:20,lineHeight:1.7}}>Thanks for subscribing. Your welcome email is on its way.</p><p style={{fontSize:16,lineHeight:1.7,color:'#c4d2dc'}}>Look for The Raven’s Dispatch in your inbox. If it doesn’t appear shortly, check your spam or promotions folder.</p><section id="subscriber-gift" aria-labelledby="subscriber-gift-title" style={{margin:'36px 0',padding:'28px 20px',border:'1px solid #526f85',borderRadius:12,background:'#112737'}}><p style={{fontSize:12,letterSpacing:'.15em',color:'#a9c7df'}}>YOUR FREE SUBSCRIBER GIFT</p><h2 id="subscriber-gift-title">Elder Futhark Reference &amp; Practice Pack</h2><p style={{lineHeight:1.7}}>Explore the 24-rune alphabet with an illustrated guide, rune charts, writing practice, and a self-test. Includes US Letter and A4 PDFs.</p><p><a className="btn" href="/downloads/ravens-dispatch/elder-futhark-pack.zip" download="Norse_Nomad_Elder_Futhark_Pack.zip">DOWNLOAD YOUR FREE PACK ↓</a></p><p style={{fontSize:14,color:'#c4d2dc',lineHeight:1.6}}>ZIP download · 6.7 MB. Open the ZIP, then choose your paper size. For personal study and printing.</p></section><p style={{marginTop:30}}><a className="btn" href="/explore">EXPLORE NORSE NOMAD →</a></p><p><a href="/choose-your-fate" style={{color:'#b5d8f4',textDecoration:'underline'}}>Choose your fate and earn a certificate</a></p></div></main></Shell>}
function App(){const p=location.pathname.replace(/\/$/,'')||'/';if(p==='/library'){location.replace('/books'+location.search+location.hash);return null;}if(p==='/checkout'){setSEO('Checkout','Complete your Norse Nomad order.',p);return <Shell><CheckoutPage/></Shell>;}if(p==='/newsletter'){
  setSEO('The Raven’s Dispatch','Read Erin James Carney’s illustrated letters about Norse myths, history and interactive stories.',p);
  return <Shell><DispatchArchive/></Shell>;
}
if(p==='/valhalla'){
  setSEO('See You in Valhalla','Shop the shirt Magnus wears in the Ragnarök ad, plus the matching hoodie and black and white coffee mugs from Norse Nomad.',p);
  return <Shell focused><Valhalla/></Shell>;
}
if(p.startsWith('/newsletter/')){
  const issue=dispatchIssues.find(i=>i.path===p);
  if(issue){setSEO(issue.title,issue.description,p);return <Shell><DispatchIssue issue={issue}/></Shell>;}
}
const searchQ=new URLSearchParams(location.search).get('q')||'';if(p===ethosProject.path){setSEO(ethosProject.title,ethosProject.summary,p);return <Shell><NorthernEthos/></Shell>;}if(p===magicProject.path){setSEO(magicProject.title,magicProject.summary,p);return <Shell><LostMagic/></Shell>;}if(p==='/living-traditions'){setSEO(livingTitle,livingSummary,p);return <LivingTraditions/>;}if(p==='/media'){setSEO(galleryTitle,galleryDescription,p);return <Shell><MediaGallery/></Shell>;}const feature=featureRoutes.find(r=>r.href===p);if(feature){setSEO(feature.title,feature.summary,p);const pages={'/discoveries':Discoveries,'/glossary':Glossary,'/oath-and-thorn':OathAndThorn,'/social':SocialHub};const Page=pages[p];return <Shell><Page/></Shell>;}if(p==='/myth-vs-fact/nine-worlds-map'){location.replace('/myth-vs-fact/fixed-nine-worlds-map');return null;}if(p==='/myth-vs-fact/loki-norse-devil'){location.replace('/myth-vs-fact/loki-was-the-norse-devil');return null;}if(p==='/dispatch/joined'){setSEO('You’re on the list — The Raven’s Dispatch','Thanks for subscribing to The Raven’s Dispatch.',p);noIndex();return <DispatchJoined/>;}if(p==='/history/hedby-trading-city'){location.replace('/history/hedeby-trading-city');return null;}if(p==='/sagas/orms-thattr-storolfssonar'){location.replace('/sagas/thaettir-short-tales');return null;}if(p==='/viking-world'){setSEO('The Living Viking World — Skeldvik','Build and grow a Viking-inspired settlement, explore the fjord, make meaningful choices and uncover the first hidden mystery.',p);return <Shell><VikingWorld/></Shell>;}if(p==='/'){setSEO('Norse Nomad — Myth • History • Runes • Sagas','Explore Norse mythology, Viking-Age history, runes, sagas, language, archaeology, and the evidence behind the stories.','/');return <Home/>;}if(p==='/search'){setSEO('Search Norse Nomad','Search Norse Nomad across mythology, Viking-Age history, runes, sagas, folklore, ancestry, books, and interactive sections.',p);noIndex();return <SiteSearch/>;}if(p==='/submissions'){setSEO('Community Submissions','Submit original Norse-inspired fiction, poetry, artwork, essays, corrections, sources, and ideas to Norse Nomad for review.',p);return <Submissions/>;}if(p==='/names'){setSEO('Norse Name Explorer','Browse attested Old Norse names, their historical elements, and short notes without fake fantasy-name generation.',p);return <NameExplorer/>;}if(p==='/atlas'){setSEO('Places & Atlas — The Norse World','Explore real Viking-Age ports, settlements, islands, routes, and archaeological crossroads across the Norse world.',p);return <Atlas/>;}if(p==='/story-hall'){setSEO('The Story Hall — Original Norse-Inspired Fiction','Original Norse-inspired horror, legend, and historical fiction, clearly separated from the factual archive.',p);return <StoryHall/>;}if(p.startsWith('/story-hall/')){const slug=p.split('/').pop();const x=storyHallStories.find(x=>x.slug===slug);if(x)setSEO(x.title,x.dek,p);return <StoryHallArticle slug={slug}/>;}if(p==='/timeline'){setSEO('Viking Age Timeline','A visual timeline of major Viking-Age raids, settlements, kingdoms, trade, and Atlantic expansion.',p);return <Timeline/>;}if(p==='/quiz'){setSEO('Which Norse Figure Are You?','Take a short Norse mythology personality quiz for fun and discover which mythic figure your choices resemble.',p);return <NorseQuiz/>;}if(p==='/choose-your-fate'){setSEO('Choose Your Fate — Norse-Inspired Interactive Story','Play a short branching Norse-inspired horror story involving a strange boat, a burial mound, runes, and the restless dead.',p);return <ChooseYourFate/>;}if(p==='/folklore'){setSEO('Dark Nordic Folklore — Ghosts, Water Spirits & Hidden Beings','Explore draugar, mara, nøkken, huldra, myling, trolls, and eerie Nordic folklore with the timeline kept clear.',p);return <Folklore/>;}if(p.startsWith('/folklore/')){const slug=p.split('/').pop();const original=folkloreTales.find(x=>x.slug===slug);const x=original?withReadingHelp(original):null;if(x)setSEO(x.name,x.summary,p);return <FolkloreArticle slug={slug}/>;}if(p==='/myth-vs-fact'){setSEO('Myth vs Fact — Viking & Norse Misconceptions','Horned helmets, Valhalla, berserkers, the blood eagle, rune magic, shield-maidens, and other famous Viking myths examined against the evidence.',p);return <MythVsFact/>;}if(p.startsWith('/myth-vs-fact/')){const slug=p.split('/').pop();const x=mythFacts.find(x=>x.slug===slug);if(x)setSEO(x.claim,x.short,p);return <MythFactArticle slug={slug}/>;}if(p==='/runes'){setSEO('Runes — Futhark, Inscriptions, Magic & Writing','Explore Elder and Younger Futhark, runestones, inscriptions, runic graffiti, amulets, bind runes, and historical rune magic.',p);return searchQ?<Archive d={data.runes} category="runes"/>:<RunesLanding/>;}if(p==='/sagas'){setSEO('Norse Sagas — Feuds, Heroes, Hauntings & Eddas','Explore Icelandic sagas, legendary sagas, the Eddas, kings, outlaws, hauntings, heroes, and Atlantic voyages.',p);return searchQ?<Archive d={data.sagas} category="sagas"/>:<SagasLanding/>;}if(p==='/mythology'){setSEO('Norse Mythology — Gods, Monsters, Magic & Ragnarök','Explore Norse gods, giants, dwarfs, monsters, magic, the afterlife, Yggdrasil, and Ragnarök.','/mythology');return searchQ?<Archive d={data.mythology} category="mythology"/>:<MythologyLanding/>;}if(p==='/history'){setSEO('Viking-Age History — Ships, Raiders, Trade & Daily Life','Explore Viking ships, raiders, trade, settlements, warfare, burials, daily life, Dublin, Vinland, and Norse-Gaels.','/history');return searchQ?<Archive d={data.history} category="history"/>:<HistoryLanding/>;}for(const k of Object.keys(data)){if(p==='/'+k){setSEO(data[k][2]+' '+data[k][3],data[k][4],p);return <Archive d={data[k]} category={k}/>;}if(p.startsWith('/'+k+'/')){const a=findArticle(k,p.split('/').pop());if(a)setSEO(a.title,a.summary,p);return <ReferenceArticle category={k} slug={p.split('/').pop()}/>;}}if(p==='/ancestry'){setSEO('Ancestry & DNA','Explore Norse and Norse-Gaelic ancestry, DNA limits, settlement history, surnames, and evidence-based genealogy.',p);return <Ancestry/>;}if(p.startsWith('/ancestry/')){const a=findAncestryArticle(p.split('/').pop());if(a)setSEO(a.title,a.summary,p);return <AncestryArticle slug={p.split('/').pop()}/>;}if(p==='/explore'){setSEO('Explore the Norse World','Browse the complete Norse Nomad directory: mythology, history, runes, sagas, ancestry, folklore, stories, tools, and more.',p);return <Explore/>;}if(p==='/translator'){setSEO('Free Old Norse Translator & Rune Converter','Look up English and Old Norse words in a free historical dictionary, or convert letters into Elder and Younger Futhark runes. Not a sentence translator.',p);return <Translator/>;}if(p==='/books'){setSEO('Books & Reading','Norse mythology books, Viking history, rune studies, saga translations, and honest reading recommendations.',p);return <Books/>;}if(p==='/books/reviews'){setSEO('Norse Book Reviews','Straightforward reviews of useful Norse mythology, Viking history, rune, and saga books with strengths, weaknesses, and best audience.',p);return <BookReviews/>;}if(p==='/books/best-norse-mythology-books-for-beginners'){setSEO('Best Norse Mythology Books for Beginners','Five approachable Norse mythology books for readers who want stories, reference, and reliable source translations.',p);return <BeginnerBooks/>;}if(p==='/books/advanced-norse-mythology-books'){setSEO('Advanced Norse Mythology Books','Serious Norse mythology books for deeper study of religion, cosmology, sources, archaeology, and medieval society.',p);return <AdvancedBooks/>;}if(p==='/books/best-books-on-runes'){setSEO('Best Books on Runes','Evidence-based books on runes, inscriptions, runology, and historical rune magic.',p);return <RuneBooks/>;}if(p==='/books/best-saga-translations'){setSEO('Best Saga Translations','Readable and respected Norse saga translations for beginners and returning readers.',p);return <SagaBooks/>;}if(p==='/books/best-viking-age-history-books'){setSEO('Best Viking-Age History Books','Readable and respected books on Viking-Age history, archaeology, society, trade, law, and migration.',p);return <HistoryBooks/>;}if(p==='/blog'){setSEO('Journal','Illustrated features, essays, and source notes from Norse Nomad.',p);return <Blog/>;}if(p.startsWith('/blog/')){const slug=p.split('/').pop();const post=posts.find(x=>x[0]===slug);if(post)setSEO(post[2],post[3],p);return <Article slug={slug}/>;}if(p==='/shop-by-design'){setSEO(designTitle,designDescription,p);return <Shell><ShopByDesign/></Shell>;}if(p==='/shop'){setSEO('Norse Nomad Shop','Shop Norse Nomad digital downloads, rune guides, shirts, mugs, posters, and printed gifts.',p);return <Shop/>;}if(p==='/about'){setSEO('About Norse Nomad','Why Norse Nomad exists and how the project approaches Norse history, mythology, language, archaeology, and storytelling.',p);return <About/>;}if(p==='/hire-me'||p==='/portfolio'){setSEO('Hire Erin Carney — Design & Creative Portfolio','Explore Erin Carney’s thumbnails, social graphics, books, tabletop RPG, and digital products. View the creative portfolio and get in touch about a design project.',p);return <Shell><HireMe/></Shell>;}if(p==='/contact'){setSEO('Contact Norse Nomad','Contact Norse Nomad with questions, corrections, collaborations, source suggestions, and shop inquiries.',p);return <Contact/>;}if(p==='/thanks'){setSEO('Message Sent','Your message has been sent to Norse Nomad.',p);noIndex();return <Thanks/>;}if(p==='/sources'){setSEO('Source Standard','How Norse Nomad separates archaeology, inscriptions, medieval texts, folklore, scholarship, and modern interpretation.',p);return <Sources/>;}if(p==='/privacy'){setSEO('Privacy Policy','How Norse Nomad handles visitor information, contact forms, and community submissions.',p);return <Privacy/>;}if(p==='/terms'){setSEO('Terms of Use','Basic terms for using Norse Nomad and its educational and interactive tools.',p);return <Terms/>;}noIndex();return <NotFound/>}createRoot(document.getElementById('root')).render(<ErrorBoundary><App/></ErrorBoundary>);





