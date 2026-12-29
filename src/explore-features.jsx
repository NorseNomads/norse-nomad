import { livingTraditions } from './living-traditions.js';
import printedProducts from './printed-products.json';
import { holidayStories } from './holiday-stories.js';
import { archaeologyStories } from './archaeology-stories.js';
import { yuleEssay, yulePath, youtubeUrl } from './yule-essay.js';
import { yuleLadsEssay, yuleLadsPath } from './yule-lads-essay.js';
import { yuleLadProfiles, yuleLadPath } from './yule-lad-profiles.js';
import { readingTerms } from './reading-help.js';
import React, {useState} from 'react';
import './explore-features.css';

export const featureRoutes = [
  {href:'/discoveries',title:'Latest Discoveries',summary:'Archaeological discoveries, real museum photographs, and the people behind the finds.',tag:'ARCHAEOLOGY'},
  {href:'/glossary',title:'Norse Glossary',summary:'Plain-language definitions of Norse terms, runic writing, and archaeological vocabulary.',tag:'REFERENCE'},
  {href:'/oath-and-thorn',title:'Oath & Thorn',summary:'Erin Carney’s Norse-inspired tabletop roleplaying game. Explore the setting and free playtest starter.',tag:'TABLETOP RPG'},
  {href:'/social',title:'Social & YouTube',summary:'Find the latest Norse Nomad stories, all thirteen Yule Lads, the 2027 calendar, tools, gifts and our free newsletter.',tag:'SOCIAL LINKS'}
];
const museumArticle='https://www.khm.uio.no/english/news/sensational-discovery-first-in-norway-since-1924.html';
const museumPhotos='https://www.khm.uio.no/om/aktuelt/aktuelle-saker/sensasjon-forste-i-norge-siden-1924.html';
const coin='https://www.khm.uio.no/om/aktuelt/aktuelle-saker/bildekarusell-olav/3-both-sides-olavmynt-lacl.webp';
const anne='https://www.khm.uio.no/om/aktuelt/aktuelle-saker/bildekarusell-olav/5-AnneSkogsfjord.webp';

function PageHead({kicker,title,children}){return <header className="feature-head"><small>{kicker}</small><h1>{title}</h1><p>{children}</p></header>}

export function Discoveries(){return <main className="feature-page">
  <PageHead kicker="FROM THE GROUND TO THE MUSEUM" title="Latest Discoveries">Real objects. Unexpected clues. The people who bring the past into view.</PageHead>
  <article className="discovery-feature">
    <figure><img src={coin} width="1920" height="1081" alt="Both sides of the rare silver Olav Haraldsson coin recovered from the Mørstad Hoard."/><figcaption>Photo: Lill-Ann Chepstow-Lusty / Museum of Cultural History, University of Oslo. Select the photograph to enlarge.</figcaption></figure>
    <div className="feature-copy"><small>NORWAY · VIKING-AGE COIN HOARD</small><h2>A field full of silver. A rare king’s portrait.</h2><p>Our first discovery feature follows the Mørstad Hoard, from the detectorists who found it to the museum specialist who identified a rare Olav Haraldsson coin.</p><p className="feature-date">Norse Nomad feature published November 17, 2026. Museum identification announced October 9, 2026.</p><a className="feature-button" href="/discoveries/morstad-hoard">Explore the Mørstad Hoard →</a></div>
  </article>
  <section className="discovery-people" aria-labelledby="people-heading"><figure><img src={anne} width="450" height="533" loading="lazy" alt="Archaeologist Anne Skogsfjord, who identified the rare Olav coin while recording the finds."/><figcaption>Photo: Tea Kristiansen / Museum of Cultural History, University of Oslo. Credited press photograph.</figcaption></figure><div><small>THE PEOPLE BEHIND THE DISCOVERY</small><h2 id="people-heading">Meet Anne Skogsfjord</h2><p>The hoard was discovered by Vegard Sørlie and Rune Sætre. Later, while recording the finds, Skogsfjord read an inscription that revealed a coin of Olav Haraldsson among material initially grouped with English coins.</p><p>The people who found the treasure were not the same people who later identified this coin.</p><a href={museumArticle} target="_blank" rel="noopener noreferrer">Read the museum’s account ↗</a></div></section>
  <section className="feature-note"><h2>Follow the evidence</h2><p>Discovery reports can change as objects are recovered, conserved, and studied. Our feature dates its coin counts and separates established findings from unanswered questions.</p><p>Photographs are reproduced for editorial reporting under the museum’s credited press-use terms. <a href={museumPhotos} target="_blank" rel="noopener noreferrer">Photo captions and reuse statement ↗</a></p><div className="feature-actions"><a href="/history/silver-hoards-and-hacksilver">Silver and hacksilver →</a><a href="/glossary#numismatics">What is numismatics? →</a><a href="/sources">Our source standard →</a></div></section>
</main>}

export const glossaryEntries=[{"id": "cosmology", "term": "Cosmology", "definition": "Ideas about how the universe began and how it is arranged. On this site, Norse cosmology means the worlds, the world tree, and how the stories connect them.", "href": "/mythology/yggdrasil-and-the-nine-worlds"},{"id": "divination", "term": "Divination", "definition": "Trying to learn about the future or hidden things through signs, rituals, or other special practices.", "href": "/mythology/seidr-volur-and-magic"},{"id": "material-culture", "term": "Material culture", "definition": "The physical things people make and use, such as clothing, tools, weapons, houses, and jewelry. Studying them helps us learn about daily life.", "href": "/history/farms-families-and-work"},{"id": "kenning", "term": "Kenning", "definition": "A poetic description that stands for something else. For example, “whale-road” can mean the sea.", "href": "/sagas/prose-edda-guide"},{"id": "skald", "term": "Skald", "definition": "A Norse poet. Skalds could praise rulers, remember events, insult enemies, or describe their own lives.", "href": "/sagas/egils-saga"},{"id": "source", "term": "Source", "definition": "A text, object, or other piece of evidence used to learn about a subject. A source can help answer some questions while leaving others unanswered.", "href": "/sources"},

  {id:'archaeology',term:'Archaeology',definition:"Learning about people in the past by studying the objects, buildings, graves, and other traces they left behind.",href:'/history'},
  {id:'draugr',term:'Draugr',definition:'A dead person who returns to trouble the living in Norse stories. What a draugr looks like and does depends on the story.',href:'/folklore/draugr-restless-dead'},
  {id:'edda',term:'Edda',definition:'The name used for two important books about Norse myths and poetry: the Poetic Edda and the Prose Edda.',href:'/sagas/poetic-edda-guide'},
  {id:'elder-futhark',term:'Elder Futhark',definition:'The older runic alphabet of 24 characters. It mostly predates the Viking Age and was used beyond Scandinavia.',href:'/runes/elder-futhark'},
  {id:'hacksilver',term:'Hacksilver',definition:'Silver objects or fragments used as weighed metal. Pieces could be cut from jewelry and other objects.',href:'/history/silver-hoards-and-hacksilver'},
  {id:'hoard',term:'Hoard',definition:"A group of objects left or buried together and found later. We do not always know who left them or why.",href:'/discoveries/morstad-hoard'},
  {id:'inscription',term:'Inscription',definition:'Writing on an object, such as a stone or a coin. To read it, we need to identify the letters and language and check for damage.',href:'/runes/how-runic-inscriptions-work'},
  {id:'jotnar',term:'Jötnar',definition:'The plural of jötunn: beings often translated as “giants” in Norse mythology. They have varied relationships with the gods and are not always enormous.',href:'/mythology/giants-and-jotnar'},
  {id:'numismatics',term:'Numismatics',definition:"The study of coins and money: their pictures, words, metal, how they were made, and where they were found.",href:'/discoveries/morstad-hoard'},
  {id:'obverse',term:'Obverse',definition:"The front of a coin, often showing a ruler’s portrait. The other side is called the reverse.",href:'/discoveries/morstad-hoard'},
  {id:'old-norse',term:'Old Norse',definition:"The language spoken in much of medieval Scandinavia and in places settled by Norse people. It changed over time and differed between regions.",href:'/translator'},
  {id:'reverse',term:'Reverse',definition:'The side of a coin opposite its obverse, or conventional front. Both sides can help identify the coin.',href:'/discoveries/morstad-hoard'},
  {id:'rune',term:'Rune',definition:'A character in a runic writing system. Runes were used for writing; some inscriptions also had magical or ritual uses.',href:'/runes'},
  {id:'saga',term:'Saga',definition:"A story written in ordinary sentences, often in medieval Iceland. Sagas can include history, family stories, and invented events. They are not always eyewitness accounts.",href:'/sagas/how-to-read-a-saga'},
  {id:'seidr',term:'Seiðr',definition:"A form of magic described in Norse texts. It could include divination—trying to learn about the future or hidden things. The surviving accounts do not explain every part of the practice.",href:'/mythology/seidr-volur-and-magic'},
  {id:'thing',term:'Thing / þing',definition:'A meeting where people dealt with laws, disputes, and other public matters. Different places held these meetings in different ways.',href:'/history/viking-age-law-and-things'},
  {id:'thrall',term:'Thrall',definition:'An enslaved person in the Norse world. Enslavement was part of Viking-Age society, trade, and raiding.',href:'/history/slavery-and-thralls'},
  {id:'transliteration',term:'Transliteration',definition:'Writing the letters of one alphabet with letters from another. Changing runes into our letters does not translate the words into English.',href:'/runes/how-runic-inscriptions-work'},
  {id:'viking-age',term:'Viking Age',definition:'The period usually dated from about the late 700s to the mid-1000s. The dates can vary depending on the place being studied.',href:'/history'},
  {id:'younger-futhark',term:'Younger Futhark',definition:'A 16-character runic alphabet used in Viking-Age Scandinavia. Individual runes could represent more than one sound.',href:'/runes/younger-futhark'}
];
export function Glossary(){const [q,setQ]=useState('');const query=q.trim().toLocaleLowerCase();const entries=glossaryEntries.filter(e=>(e.term+' '+e.definition).toLocaleLowerCase().includes(query));return <main className="feature-page"><PageHead kicker="WORDS WITHOUT THE WALL OF TEXT" title="The Norse Glossary">A quick explanation when a name, rune term, or archaeological word interrupts the story.</PageHead><label className="glossary-search">Find a term<input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Try hoard, saga, or transliteration…"/></label><p role="status" aria-live="polite">{entries.length} {entries.length===1?'term':'terms'}</p><nav className="glossary-jump" aria-label="Glossary terms">{entries.map(e=><a key={e.id} href={'#'+e.id}>{e.term}</a>)}</nav><dl className="glossary-list">{entries.map(e=><div id={e.id} key={e.id}><dt>{e.term}</dt><dd><p>{e.definition}</p><a href={e.href}>Explore the context →</a></dd></div>)}</dl>{!entries.length&&<div className="feature-note"><h2>No matching terms</h2><p>Try a shorter word or clear your search.</p><button className="feature-button" onClick={()=>setQ('')}>Show all terms</button></div>}<details className="pronunciation-guide"><summary>How to say the names</summary><p>These are simple English pronunciation hints. Modern Icelandic and reconstructed Old Norse can sound different.</p><dl>{readingTerms.filter(term=>term.say).map(term=><div key={term.words[0]}><dt>{term.words[0]}</dt><dd>{term.say}</dd></div>)}</dl><a href="https://usborne.com/media/usborne/files/quicklinks-library/extracts/norse-myths-pronunciation.pdf" target="_blank" rel="noopener noreferrer">English pronunciation guide from Usborne</a></details><p className="feature-footnote">Definitions are short introductions. Follow the context links for historical detail, sources, and uncertainty.</p></main>}

const termLinks=[['cosmology','cosmology'],['divination','divination'],['material culture','material-culture'],['kennings','kenning'],['kenning','kenning'],['skald','skald'],['Elder Futhark','elder-futhark'],['Younger Futhark','younger-futhark'],['Old Norse','old-norse'],['numismatics','numismatics'],['transliteration','transliteration'],['hacksilver','hacksilver'],['jötnar','jotnar'],['seiðr','seidr']];
const termPattern=new RegExp('\\b('+termLinks.map(([word])=>word).join('|')+')(?![\\p{L}])','giu');
export function GlossaryText({text}){if(typeof text!=='string')return text;return text.split(termPattern).map((part,i)=>{const term=termLinks.find(([word])=>word.toLowerCase()===part.toLowerCase());return term?<a className="glossary-inline" key={i} href={'/glossary#'+term[1]} title={'Definition: '+part}>{part}</a>:part;});}

export function OathAndThorn() {
  return (
    <main className="feature-page oath-feature">
      <PageHead kicker="SAGAS OF THE TWO SHORES" title="Oath & Thorn">
        A Norse- and Celtic-inspired fantasy RPG by Erin James Carney.
      </PageHead>

      <section className="oath-intro">
        <figure className="oath-cover">
          <img src="/images/oath-and-thorn/playtest-cover.webp" width="682" height="900" alt="Oath & Thorn Free Playtest cover, showing two travelers with shields and cloaks beside a carved standing stone." />
        </figure>
        <div className="feature-copy">
          <small>FREE PLAYTEST STARTER · LEVELS 1–3</small>
          <h2>Oaths carry weight on the Two Shores.</h2>
          <p>Build a hero from the shores of Skeld or Caerwyn. Protect homes and crossings as a Hearthguard, get your crew through rough country as a Wayfinder, or take on one of five other callings.</p>
          <p>The starter includes character options, equipment, spells, creatures, and guidance for the Keeper. It’s self-contained, so you can run it with this book alone.</p>
          <a className="feature-button" href="/downloads/Oath_and_Thorn_Free_Playtest_Starter_v0.1.pdf" download>
            Download the free playtest PDF
          </a>
          <p className="feature-footnote">Version 0.1 · 22.6 MiB</p>
        </div>
      </section>

      <section className="feature-note oath-art-section" aria-labelledby="oath-art-heading">
        <h2 id="oath-art-heading">Meet two of the callings</h2>
        <div className="oath-art-grid">
          <figure>
            <img src="/images/oath-and-thorn/playtest-art-1.webp" width="760" height="507" loading="lazy" alt="Two Hearthguard characters in fur-lined cloaks carry round shields and long spears." />
            <figcaption><strong>Hearthguard</strong> · A protector of homes, crews, and crossings.</figcaption>
          </figure>
          <figure>
            <img src="/images/oath-and-thorn/playtest-art-2.webp" width="760" height="507" loading="lazy" alt="Two Wayfinder characters carry bows and quivers and wear travel-worn cloaks." />
            <figcaption><strong>Wayfinder</strong> · A guide who gets the crew there and home again.</figcaption>
          </figure>
        </div>
        <div className="feature-actions"><a href="/contact">Send playtest feedback →</a></div>
      </section>

      <section className="feature-note">
        <h2>Want a browser adventure too?</h2>
        <p>Skeldvik is a separate interactive story you can explore on this website.</p>
        <a href="/viking-world">Enter Skeldvik →</a>
      </section>
    </main>
  );
}

export function SocialHub(){const calendar=printedProducts.find(p=>p.id==='6b2a0f0707e60b53c104df23');const links=[
  ...archaeologyStories.map(a=>({href:'/blog/'+a.slug,title:a.title,text:a.summary,tag:a.category,image:a.cover.src,alt:a.cover.alt,width:a.cover.width,height:a.cover.height,cta:'READ THE STORY →'})),
  ...(calendar?[{href:calendar.href,title:'2027 Yule Lads Wall Calendar',text:'All thirteen mischievous Icelandic Christmas visitors in one illustrated calendar. $24.99 USD plus shipping.',tag:'FEATURED · NORSE NOMAD SHOP',image:calendar.cover,alt:'Cover of the illustrated Norse Nomad 2027 Yule Lads wall calendar',width:400,height:400,cta:'SHOP THE CALENDAR ↗',calendar:true}]:[]),
  {href:yuleLadsPath,title:yuleLadsEssay.title,text:yuleLadsEssay.summary,tag:'ILLUSTRATED FOLKLORE',cta:'MEET ALL THIRTEEN →'},
  ...livingTraditions.map(a=>({href:'/blog/'+a.slug,title:a.title,text:a.summary,tag:'LIVING TRADITIONS'})),
  ...holidayStories.map(a=>({href:'/blog/'+a.slug,title:a.title,text:a.summary,tag:a.category})),
  ...yuleLadProfiles.slice(-5).reverse().map(p=>({href:yuleLadPath(p),title:p.title,text:p.summary,tag:'FOLKLORE'})),
  {href:yulePath,title:yuleEssay.title,text:yuleEssay.summary,tag:'HISTORY'},
  {href:'/discoveries/morstad-hoard',title:'The Mørstad treasure',text:'The silver hoard, rare Olav coin, and people behind the discovery.',tag:'ARCHAEOLOGY',image:coin},
  {href:'/starlink-review.html',title:'My Starlink Mini review',text:'My experience, speed-test context, and referral details. Terms apply.',tag:'NOMAD LIFE'},
  {href:'/choose-your-fate',title:'Earn your Norse Nomad certificate',text:'Follow the interactive story to earn your title and personalized certificate.',tag:'INTERACTIVE STORY'},
  {href:'/shop#printed-products',title:'Printed gifts & artwork',text:'Discover original designs on shirts, mugs, posters and certificates from Fourthwall.',tag:'SHOP',cta:'EXPLORE PRINTED PRODUCTS →'},
  {href:'/shop#digital-downloads',title:'Digital guides & journals',text:'Printable rune guides, mythology, writing kits and journals.',tag:'SHOP',cta:'EXPLORE DIGITAL DOWNLOADS →'},
  {href:'/translator',title:'Free Old Norse translator & rune converter',text:'Search the historical dictionary or transliterate letters into runes.',tag:'FREE TOOL'},
  {href:'/oath-and-thorn',title:'Try Oath & Thorn',text:'Explore the free Norse-inspired tabletop RPG playtest.',tag:'FREE PLAYTEST'},
  {href:'/discoveries',title:'More discoveries',text:'Real photographs and source-led archaeology stories.',tag:'EXPLORE'}
];return <main className="feature-page social-feature"><PageHead kicker="FROM SOCIAL MEDIA & YOUTUBE" title="You saw it. Find it here.">Stories, adventures, and products featured by Norse Nomad—all in one place.</PageHead><nav className="feature-actions social-hub-quicklinks" aria-label="Quick links"><a href="/choose-your-fate">Play a free horror adventure</a><a href="/shop-by-design">Shop by artwork</a><a href={yuleLadsPath}>Meet the Yule Lads</a><a href="/shop#digital-downloads">Digital guides</a><a href="#raven-dispatch">Free newsletter</a></nav><div className="social-hub-grid">{links.map(l=><a className={'social-hub-card'+(l.image?' social-hub-featured':'')+(l.calendar?' social-hub-calendar':'')} href={l.href} key={l.href}>{l.image&&<img src={l.image} width={l.width||1920} height={l.height||1081} alt={l.alt||"The Olav coin from the Mørstad Hoard."} loading={l.calendar?"eager":"lazy"}/>}<div><small>{l.tag}</small><h2>{l.title}</h2><p>{l.text}</p><b>{l.cta||"TAKE A LOOK →"}</b></div></a>)}</div><p className="feature-footnote">Coin photo: Lill-Ann Chepstow-Lusty / Museum of Cultural History, University of Oslo.</p><div className="feature-actions"><a href="https://www.instagram.com/norsenomadviking/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://x.com/TheNorseNomad" target="_blank" rel="noopener noreferrer">X ↗</a><a href={youtubeUrl} target="_blank" rel="noopener noreferrer">YouTube ↗</a></div></main>}


