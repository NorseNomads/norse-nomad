import React,{useEffect,useState} from 'react';
import {
  SAVE_KEY,ROLES,SITES,BUILDINGS,ACTIONS,CHAMBER_STORY,
  createGame,readGame,saveGame,clearGame,runeClue,clueCount,getSeason,
  getEvent,takeAction,endDay,chooseEvent,chooseWeekDecision,buildingCost
} from './viking-world-engine.js';
import {WEEK_STORY,getWeekChapter,weekDecisionCount} from './viking-world-week.js';
import './viking-world.css';

const artRoot='/images/skeldvik';
const portraitOptions=[
  {id:'traveler',label:'Male traveler'},
  {id:'wanderer',label:'Female traveler'}
];
const npcPortraits={Sigrid:'sigrid',Torsten:'torsten',Yrsa:'yrsa',Leif:'leif',Edda:'edda',Hakon:'hakon'};

function Portrait({id,className=''}) {
  return <img className={'vw-portrait '+className} src={artRoot+'/'+id+'.webp'} alt="" width="256" height="256" decoding="async"/>;
}

const storage=()=>{try{return window.localStorage}catch{return null}};
const pretty={wood:'Timber',food:'Food',stone:'Stone',silver:'Silver'};
const glyph={wood:'♣',food:'✿',stone:'◆',silver:'◇'};
const achievementNames={
  'first-builder':'Raised the First Roof',
  'pathfinder':'The First Trace',
  'traces':'Three Traces',
  'first-week':'A Week in Skeldvik',
  'keeper':'Keeper of the Stone',
  'harbor-witness':'Witness to the Unmarked Ship',
  'seven-stories':'Seven Stories Told'
};
const pineTrees=[
  [78,175,1],[135,188,.8],[184,130,1.2],[231,170,.95],[123,297,1],[192,255,1.1],[271,252,.83],
  [87,366,.96],[142,413,.85],[214,374,1.25],[280,442,.9],[320,125,.9],[330,336,.84],
  [58,470,.9],[117,508,.7],[190,515,1],[277,555,.76],[356,526,1.1],[397,390,.75],
  [490,155,.8],[545,109,.95],[605,155,1.2],[682,115,.9],[753,157,.76],[814,105,.9],
  [891,177,1.2],[902,276,.95],[955,336,.9],[916,402,.92],[868,506,1.05],[757,516,.8]
];
const ridge=[
  [525,70,75],[594,54,92],[657,81,70],[738,48,102],[815,92,68],[881,44,101],[942,76,96]
];

function SettlementMap({site,setSite,game}){
  return <div className="vw-map-wrap">
    <div className="vw-map-top"><span>SKELDVIK • WEST FJORD</span><span>MAP / {game?('DAY '+game.day):'YOUR STORY AWAITS'}</span></div>
    <div className="vw-map" role="group" aria-label="Map of Skeldvik with six accessible destinations">
      <svg className="vw-map-art" viewBox="0 0 1000 640" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated map of a fictional Viking settlement between forest and fjord" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="vw-land" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#496353"/><stop offset=".6" stopColor="#7a8866"/><stop offset="1" stopColor="#506957"/></linearGradient>
          <linearGradient id="vw-sea" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#527d85"/><stop offset="1" stopColor="#172f4c"/></linearGradient>
          <linearGradient id="vw-mountain" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#81938e"/><stop offset="1" stopColor="#344b51"/></linearGradient>
          <radialGradient id="vw-light"><stop stopColor="#e2ba80" stopOpacity=".19"/><stop offset="1" stopColor="#e2ba80" stopOpacity="0"/></radialGradient>
          <pattern id="vw-grass" width="51" height="55" patternUnits="userSpaceOnUse"><path d="M4 10l6 -3M34 37l4 -7M17 48l7 -2" stroke="#d3ba7d" strokeWidth="1.5" opacity=".12"/></pattern>
          <filter id="vw-glow"><feGaussianBlur stdDeviation="4"/></filter>
        </defs>
        <rect width="1000" height="640" fill="url(#vw-land)"/>
        <path d="M740 0Q687 90 740 174T762 343Q695 436 636 466T610 640H1000V0Z" fill="url(#vw-sea)"/>
        <path d="M733 0Q671 113 738 195T753 335Q694 433 627 468T603 640" fill="none" stroke="#d8d2ae" strokeWidth="10" opacity=".56"/>
        <path d="M752 0Q692 110 751 191T768 339Q706 447 648 482T625 640" fill="none" stroke="#acc0b2" strokeWidth="3" strokeDasharray="25 18" opacity=".55"/>
        <path d="M0 0h1000v150Q851 113 729 147T497 119Q314 174 151 120L0 168Z" fill="#3a5250" opacity=".65"/>
        {ridge.map(([x,y,h],i)=><g key={i} transform={'translate('+x+' '+y+')'}><path d={'M-85 95L0 '+(-h)+'L88 95Z'} fill="url(#vw-mountain)" opacity=".86"/><path d={'M-34 '+(-h*.28)+'L0 '+(-h)+'L42 '+(-h*.19)+'L18 '+(-h*.27)+'L4 '+(-h*.43)+'Z'} fill="#d5d9c9" opacity=".67"/></g>)}
        <path d="M0 220Q195 168 328 252T570 252Q632 275 720 222" stroke="#b0ac82" strokeWidth="39" fill="none" opacity=".12"/>
        <path d="M310 600Q365 491 444 420T550 287Q606 243 690 265" stroke="#d7c49a" strokeWidth="34" fill="none" opacity=".45"/>
        <path d="M310 600Q365 491 444 420T550 287Q606 243 690 265" stroke="#775d42" strokeWidth="3" strokeDasharray="6 9" fill="none" opacity=".42"/>
        <path d="M507 309Q607 407 713 456" stroke="#d7c49a" strokeWidth="21" fill="none" opacity=".39"/>
        <path d="M460 321Q357 294 232 370" stroke="#d7c49a" strokeWidth="17" fill="none" opacity=".30"/>
        <ellipse cx="498" cy="339" rx="186" ry="145" fill="url(#vw-light)"/>
        <rect width="1000" height="640" fill="url(#vw-grass)"/>
        {pineTrees.map(([x,y,scale],i)=><g key={i} transform={'translate('+x+' '+y+') scale('+scale+')'}>
          <ellipse cx="7" cy="11" rx="20" ry="9" fill="#192e30" opacity=".3"/>
          <path d="M0 5v20" stroke="#3c2d22" strokeWidth="6"/>
          <path d="M-24 14L0-39L24 14Z" fill={i%3?'#243f39':'#2e5243'}/>
          <path d="M-18-2L0-54L18-2Z" fill={i%3?'#375745':'#476551'}/>
          <path d="M-12-18L0-66L12-18Z" fill={i%3?'#456a54':'#3b594a'}/>
        </g>)}
        <g transform="translate(470 325)">
          <ellipse rx="92" ry="47" fill="#283b35" opacity=".35" cy="33"/>
          <path d="M-90-10L0-61L88-9L88 24L-90 24Z" fill="#5b4132" stroke="#211e1c" strokeWidth="5"/>
          <path d="M-105-12L0-73L103-12L76-9L0-52L-79-7Z" fill="#907052" stroke="#352b27" strokeWidth="5"/>
          <path d="M-67-1H66V44H-67Z" fill="#644d39"/>
          <path d="M-72 4H73M-72 20H73M-72 37H73" stroke="#ab9066" strokeWidth="3" opacity=".48"/>
          <rect x="-12" y="10" width="23" height="34" fill="#221e1b"/>
          <rect x="-9" y="18" width="17" height="19" fill="#dbad62" opacity=".5"/>
          <path d="M52-36v-35" stroke="#51443a" strokeWidth="9"/>
          <path d="M46-80q-12-18 0-29q14 6 10 19q15-19 10-30" stroke="#d9d0af" strokeOpacity=".42" strokeWidth="8" fill="none"/>
        </g>
        <g transform="translate(580 348) scale(.62)">
          <rect x="-46" y="-16" width="91" height="70" fill="#6a5040" stroke="#2e2928" strokeWidth="6"/>
          <path d="M-60-18L0-65L59-18Z" fill="#8d7150" stroke="#3a2b28" strokeWidth="8"/>
          <rect x="-8" y="20" width="18" height="35" fill="#281e1a"/>
        </g>
        <g transform="translate(362 353) scale(.58)">
          <rect x="-49" y="-17" width="98" height="68" fill="#5b4838" stroke="#2b2824" strokeWidth="6"/>
          <path d="M-61-17L0-69L62-17Z" fill="#917457" stroke="#3b2f28" strokeWidth="8"/>
          <rect x="9" y="18" width="18" height="33" fill="#2c251f"/>
        </g>
        <g transform="translate(755 480)">
          <path d="M-30-30L13-39L25 13L-40 24Z" fill="#806044"/>
          <path d="M-7-34L50-54L65-6L0 18Z" fill="#aa875b" stroke="#56422d" strokeWidth="4"/>
          <path d="M26-35L35 34" stroke="#4d3825" strokeWidth="9"/>
          <path d="M5 34L93 48" stroke="#3d2c23" strokeWidth="9"/>
          <path d="M65 35L158 45" stroke="#3d2c23" strokeWidth="8"/>
          <path d="M99-37v107" stroke="#3e3027" strokeWidth="6"/>
          <path d="M102-28L146-10L105 17Z" fill="#d0bc8d"/>
          <path d="M75 67q49 23 96-3" stroke="#e4dac1" strokeWidth="7" fill="none" opacity=".4"/>
        </g>
        <g transform="translate(289 470)">
          <ellipse cx="0" cy="18" rx="28" ry="10" fill="#253c38" opacity=".5"/>
          <path d="M-19 23L-12-56L4-75L20-59L24 23Z" fill="#66706b" stroke="#a9a68b" strokeWidth="4"/>
          <path d="M-2-51v48M-13-38h19M-12-24h16" stroke="#b9bdad" strokeWidth="3" opacity=".75"/>
        </g>
        <g transform="translate(845 288)">
          <ellipse cx="0" cy="20" rx="87" ry="32" fill="#40544a"/>
          <path d="M-82 17Q-36-46 15-37Q77-26 90 17Z" fill="#64705a" stroke="#8d8c6b" strokeWidth="3"/>
          <path d="M-33-8Q0-29 31-9" stroke="#a3a387" strokeWidth="4" opacity=".5" fill="none"/>
        </g>
        <g transform="translate(731 124)">
          <path d="M-63 17q43-52 84-19t48 27" stroke="#9c9276" strokeWidth="12" fill="none" opacity=".28"/>
          <path d="M-38 13L-4-45L41 18Z" fill="#8c9589" stroke="#c6c7ad" strokeWidth="3"/>
        </g>
        <path d="M21 552q138-56 262 1" fill="none" stroke="#b9ab86" opacity=".3" strokeWidth="2" strokeDasharray="8 15"/>
        <rect width="1000" height="640" fill="#0d2435" opacity=".14"/>
      </svg>
      {SITES.map(s=><button type="button" key={s.id} disabled={!game}
        className={'vw-map-spot'+(site===s.id?' is-active':'')+(s.id==='mound'&&game?.chamber?' is-open':'')}
        style={{left:s.position.x+'%',top:s.position.y+'%'}} onClick={()=>setSite(s.id)}
        aria-pressed={site===s.id} aria-label={'Visit '+s.name}>
        <span className="vw-map-glyph" aria-hidden="true">{s.symbol}</span><span className="vw-map-label">{s.name}</span>
      </button>)}
      <div className="vw-map-rose" aria-hidden="true">N<br/><span>✣</span></div>
      <div className="vw-map-overlay" aria-hidden="true">SKELDVIK<br/><span>A WORLD THAT REMEMBERS</span></div>
    </div>
  </div>;
}
function CostTag({cost}){return cost?<span className="vw-cost">Costs {cost.wood} timber · {cost.stone} stone</span>:null;}
function ActionPanel({game,site,setGame,setSite}){
  const selected=SITES.find(s=>s.id===site)||SITES[0];
  const event=getEvent(game);
  const current=game||createGame();
  const foodCost=getSeason(current.day)==='Winter'?3:2;
  const overnightFood=Math.min(999,current.resources.food+current.buildings.smokehouse*2);
  const lowFood=overnightFood<=foodCost;
  return <aside className="vw-panel" aria-label="Village actions">
    {!game?<div className="vw-panel-inner vw-welcome">
      <span className="vw-kicker">FIRST, A NAME AND A PATH</span>
      <h2>A home at the edge of the fjord.</h2>
      <p>Skeldvik has a few roofs, a worn track to the sea, and one winter's worth of worries. Every choice will leave its mark.</p>
      <p>Choose a role, claim your place in the settlement, and build a story of your own.</p>
      <p className="vw-fine">A free, fictional browser game inspired by the Viking Age. No account required.</p>
    </div>:<div className="vw-panel-inner">
      {event?<div className="vw-event" role="region" aria-label="Village event">
        <span className="vw-kicker">THE VILLAGE CALLS</span><h2>{event.title}</h2><p>{event.text}</p>
        {event.options.map((choice,i)=><button key={i} className="vw-primary vw-event-option" type="button" onClick={()=>setGame(g=>chooseEvent(g,i))}>{choice.label} <span>→</span></button>)}
      </div>:<>
      <div className="vw-placehead"><span className="vw-placeicon">{selected.symbol}</span><div><span className="vw-kicker">VISITING</span><h2>{selected.name}</h2></div></div>
      <p className="vw-placedesc">{selected.subtitle}</p>
      <div className="vw-actionlist">
        {ACTIONS[selected.id].map(action=>{
          const id=action.id.startsWith('build-')?action.id.slice(6):null;
          const level=id?(current.buildings[id]||0):0;
          const cost=id?buildingCost(current,id):null;
          const available=!(current.energy<=0||current.event||(id&&level>=2));
          const canPay=!(cost&&Object.keys(cost).some(k=>current.resources[k]<cost[k]));
          const done=(action.id==='inscription'&&game.clues.stone)||(action.id==='chart'&&game.clues.chart)||(action.id==='chamber'&&game.chamber);
          return <button type="button" className="vw-action" key={action.id} onClick={()=>setGame(g=>takeAction(g,action.id))} disabled={!available||!canPay||done} aria-label={action.title+(cost?', '+cost.wood+' timber and '+cost.stone+' stone':'')}>
            <span className="vw-action-symbol" aria-hidden="true">{action.symbol}</span>
            <span className="vw-action-copy"><strong>{id?action.title.replace('Build / improve',level===0?'Build':'Upgrade'):action.title}{id?' · '+(level>=2?'MAX':'Lv '+level):''}</strong><small>{action.description}</small>{cost&&<CostTag cost={cost}/>}
            {done&&<span className="vw-done">Completed ✓</span>}
            </span><span aria-hidden="true" className="vw-action-arrow">↗</span>
          </button>;
        })}
      </div>
      {lowFood&&<div className="vw-week-prompt" role="status" aria-live="polite">
        <strong>{overnightFood<foodCost?'Not enough food for tonight':'Food will run out tonight'}</strong>
        <p>You have {current.resources.food} food. Your smokehouse adds {current.buildings.smokehouse*2} overnight; the village needs {foodCost}.{overnightFood<foodCost?' Village spirit will fall if you end the day now.':' There will be none left by morning.'}</p>
        {game.energy>0?<button className="vw-primary" type="button" onClick={()=>setSite('shore')}>Go fishing →</button>:<p>No daylight remains. Fish or forage first thing tomorrow.</p>}
      </div>}
      <div className="vw-workday"><div><span className="vw-kicker">DAYLIGHT REMAINING</span><strong>{'◈ '.repeat(game.energy)}{game.energy===0?'Night is near':''}</strong></div><button className="vw-primary" type="button" onClick={()=>setGame(g=>endDay(g))}>End the day <span>→</span></button></div>
      </>}
    </div>}
  </aside>;
}
function Onboarding({onStart}){
  const [name,setName]=useState('');
  const [role,setRole]=useState('explorer');
  const [portrait,setPortrait]=useState('traveler');
  return <form className="vw-onboard" onSubmit={e=>{e.preventDefault();onStart(name,role,portrait)}}>
    <div className="vw-onboard-label">A NEW LIFE IN THE NORTH</div>
    <label htmlFor="vw-name">What will they call you?</label>
    <input id="vw-name" maxLength={24} value={name} onChange={e=>setName(e.target.value)} placeholder="Wanderer" autoComplete="off"/>
    <fieldset className="vw-portrait-picker">
      <legend>Choose your portrait</legend>
      <div className="vw-portrait-options">
        {portraitOptions.map(option=><label className="vw-portrait-option" key={option.id}>
          <input type="radio" name="portrait" value={option.id} checked={portrait===option.id} onChange={()=>setPortrait(option.id)}/>
          <Portrait id={option.id}/>
          <span>{option.label}</span>
        </label>)}
      </div>
    </fieldset>
    <span className="vw-fieldlabel">Choose your path</span>
    <div className="vw-roles">{ROLES.map(r=><button type="button" key={r.id} aria-pressed={role===r.id} className={'vw-role'+(role===r.id?' is-selected':'')} onClick={()=>setRole(r.id)}><span>{r.symbol}</span><strong>{r.name}</strong><small>{r.detail}</small></button>)}</div>
    <button className="vw-primary vw-begin" type="submit">Begin your story <span>→</span></button>
    <small className="vw-local-hint">Your journey is saved only in this browser, on this device.</small>
  </form>;
}

function WeekStory({game,setGame,setSite}){
  const chapter=getWeekChapter(game);
  const completed=weekDecisionCount(game);
  if(!chapter){
    const arrival=game.week?.choices?.[7];
    return <section className="vw-week vw-week-after" aria-label="First seven days epilogue">
      <div className="vw-week-heading"><div><span className="vw-kicker">THE FIRST SEVEN DAYS / AFTERWORD</span><h2>The fjord remembers.</h2></div><span className="vw-week-count">{completed} of 7 choices made</span></div>
      <p>{arrival?arrival.result:'A week has passed. The fjord holds its secrets, and the choices you made are written in the village chronicle.'}</p>
      <p>Skeldvik carries on. Follow the three traces to the Sealed Mound, or keep shaping the settlement.</p>
    </section>;
  }
  const cannotPay=choice=>Object.entries(choice.delta).some(([k,v])=>v<0&&k!=='morale'&&(game.resources[k]||0)<-v);
  const blocked=Boolean(game.event);
  return <section className="vw-week" aria-label="The first seven days story">
    <div className="vw-week-heading"><div><span className="vw-kicker">THE FIRST SEVEN DAYS / DAY {chapter.day}</span><h2>{chapter.title}</h2></div><span className="vw-week-count">{completed} of 7 choices made</span></div>
    <div className="vw-week-progress" aria-label="Seven chapter progress">
      {WEEK_STORY.map(entry=><span key={entry.day} className={'vw-week-step'+(game.week?.choices?.[entry.day]?' is-done':'')+(entry.day===game.day?' is-today':'')} title={'Day '+entry.day+': '+entry.title}>{entry.day}</span>)}
    </div>
    <div className="vw-week-scene">
      <Portrait id={npcPortraits[chapter.npc]} className="vw-week-character"/>
      <div><span className="vw-kicker">{chapter.npc} / {chapter.role}</span><p>{chapter.scene}</p></div>
    </div>
    {chapter.completed?
      <div className="vw-week-result" role="status"><strong>Your choice: {chapter.decision.label}</strong><p>{chapter.decision.result}</p><small>Your answer is recorded. End the day when you are ready.</small></div>:
      blocked?<p className="vw-week-prompt">The village faces an urgent event. Resolve it in the actions panel before speaking with {chapter.npc}.</p>:
      !chapter.ready?<div className="vw-week-task"><div><span className="vw-kicker">TODAY'S OBJECTIVE</span><strong>{chapter.goal}</strong></div><button type="button" onClick={()=>setSite(chapter.site)}>Go to {SITES.find(s=>s.id===chapter.site)?.name} ↓</button></div>:
      <div className="vw-week-choices"><strong>{chapter.question}</strong><div>{chapter.choices.map((choice,i)=><button className="vw-week-choice" type="button" key={choice.id} disabled={cannotPay(choice)} onClick={()=>setGame(g=>chooseWeekDecision(g,i))}>{choice.label}<span aria-hidden="true">→</span>{cannotPay(choice)&&<small>Not enough supplies</small>}</button>)}</div></div>
    }
    {!chapter.completed&&<small className="vw-week-note">Finish today's objective and choose your response before ending the day. You may also skip the chapter by ending the day before completing its objective.</small>}
  </section>;
}

function Mystery({game}){
  const clues=[
    {id:'stone',name:'The forest stone',location:'Explore the Standing Stone',href:null},
    {id:'rune',name:'The rune scholar’s note',location:'Visit the Elder Futhark article',href:'/runes/elder-futhark'},
    {id:'chart',name:'The sea chart',location:'Search the North Shore',href:null}
  ];
  return <section className="vw-storycard">
    <div className="vw-card-heading"><div><span className="vw-kicker">THE HIDDEN VAULT / CHAPTER ONE</span><h2>The Stone Beneath the Hall</h2></div><span className="vw-cluecount">{clueCount(game)} / 3 traces</span></div>
    <p>A mark has begun appearing in places it should not be. Three traces may lead to what lies beneath the sealed mound.</p>
    <div className="vw-traces">{clues.map(c=><div className={'vw-trace'+(game.clues[c.id]?' found':'')} key={c.id}><span aria-hidden="true">{game.clues[c.id]?'✓':'◇'}</span><div><strong>{c.name}</strong><small>{game.clues[c.id]?'Recorded in your journal':c.location}</small></div>{c.href&&!game.clues[c.id]&&<a href={c.href}>Read clue →</a>}</div>)}</div>
    {game.chamber?<div className="vw-chamber"><span className="vw-kicker">THE DOOR HAS OPENED</span><h3>Keeper of the Stone</h3>{CHAMBER_STORY.map(t=><p key={t}>{t}</p>)}<a href="/choose-your-fate">Continue with another Norse mystery →</a></div>:<p className="vw-hint">{clueCount(game)===3?'All traces are in hand. Visit the Sealed Mound on the map.':'The first chapter can be completed today. Future chapters will extend the mystery.'}</p>}
  </section>;
}
export function RuneWorldClue(){
  const [save,setSave]=useState(()=>readGame(storage()));
  const [message,setMessage]=useState('');
  const found=save?.clues.rune;
  const discover=()=>{
    const current=readGame(storage());
    if(!current){setMessage('Begin your settlement first, then come back for this clue.');return;}
    const next=runeClue(current);
    if(saveGame(storage(),next)){setSave(next);setMessage('The note has been copied into your Skeldvik journal.');}
    else setMessage('This browser could not save your clue. Enable local storage to keep progress.');
  };
  return <aside className="vw-article-clue" aria-label="Optional Living Viking World mystery clue">
    <span className="vw-kicker">SKELDVIK / AN OPTIONAL FICTIONAL MYSTERY</span>
    <h2>A note in the margin</h2>
    <p>Someone has left a small sketch beside the rune notes: three strokes under an open hand. The handwriting is newer than the text. It belongs to the story of Skeldvik, not to the historical evidence in this article.</p>
    <div className="vw-clue-illustration" aria-hidden="true">ᚱ <span>✦</span> ᚠ</div>
    {save?<button className="vw-primary" type="button" onClick={discover} disabled={found}>{found?'Clue recorded ✓':'Copy the strange mark to your journal →'}</button>:<a className="vw-primary" href="/viking-world">Enter the Living Viking World →</a>}
    {message&&<p role="status" className="vw-clue-status">{message}</p>}
    {save&&<a className="vw-clue-back" href="/viking-world">Return to Skeldvik →</a>}
  </aside>;
}
export default function VikingWorld(){
  const [game,setGame]=useState(()=>readGame(storage()));
  const [site,setSite]=useState('hall');
  const [saved,setSaved]=useState(true);
  const [confirmReset,setConfirmReset]=useState(false);
  useEffect(()=>{if(game)setSaved(saveGame(storage(),game));},[game]);
  const start=(name,role,portrait)=>{setGame({...createGame(name,role),portrait});setSite('hall');};
  const reset=()=>{clearGame(storage());setGame(null);setConfirmReset(false);setSite('hall');};
  const evt=getEvent(game);
  return <main className="vw" id="living-viking-world">
    <section className="vw-hero">
      <div className="vw-hero-text"><span className="vw-kicker">NORSE NOMAD PRESENTS / AN INTERACTIVE VIKING WORLD</span><h1>SKELD<span>VIK</span></h1><p>A settlement to shape. A fjord to explore. A secret buried where no one remembers.</p><div className="vw-hero-meta"><span>✦ PLAY FREE</span><span>✦ YOUR CHOICES MATTER</span><span>✦ SAVES ON THIS DEVICE</span></div></div>
      <img className="vw-village-art" src={artRoot+'/village.webp'} alt="Timber halls and a harbor beneath the hills of Skeldvik" fetchPriority="high" width="1440" height="960"/>
    </section>
    {game&&<section className="vw-dashboard" aria-label="Village status">
      <div className="vw-settler">
        {portraitOptions.some(option=>option.id===game.portrait)&&<Portrait id={game.portrait} className="vw-settler-portrait"/>}
        <div className="vw-day"><span className="vw-kicker">YOUR SETTLEMENT</span><strong>Day {game.day} <span>·</span> {getSeason(game.day)}</strong><small>{game.player} · {ROLES.find(r=>r.id===game.role)?.name}</small></div>
      </div>
      <div className="vw-resources">{Object.keys(pretty).map(k=><div className="vw-resource" key={k}><span aria-hidden="true">{glyph[k]}</span><div><small>{pretty[k]}</small><strong>{game.resources[k]}</strong></div></div>)}</div>
      <div className="vw-morale"><span className="vw-kicker">VILLAGE SPIRIT</span><strong>{game.morale}%</strong><div className="vw-meter"><span style={{width:game.morale+'%'}}/></div></div>
    </section>}
    {!game&&<Onboarding onStart={start}/>}
    {game&&<WeekStory game={game} setGame={setGame} setSite={setSite}/>}
    <div className="vw-game-grid"><SettlementMap site={site} setSite={setSite} game={game}/><ActionPanel game={game} site={site} setGame={setGame} setSite={setSite}/></div>
    {game&&<>
      <div className="vw-feedback" role="status" aria-live="polite"><span aria-hidden="true">✦</span> {game.feedback}</div>
      <div className="vw-lower">
        <Mystery game={game}/>
        <div className="vw-sidecol">
          <section className="vw-journal"><span className="vw-kicker">THE VILLAGE CHRONICLE</span><h2>What happened here</h2><ol>{game.journal.slice(0,5).map((entry,i)=><li key={entry.day+'-'+i}><small>DAY {entry.day}</small><p>{entry.text}</p></li>)}</ol></section>
          <section className="vw-honours"><span className="vw-kicker">TITLES & HONOURS</span><h2>Your story so far</h2>{game.achievements.length?<div className="vw-badges">{game.achievements.map(a=><span key={a}>✦ {achievementNames[a]||a}</span>)}</div>:<p>Your first title is earned through action.</p>}</section>
        </div>
      </div>
      <div className="vw-savebar"><span>{saved?'✓ Progress saved in this browser only':'⚠ Could not save: enable browser storage to keep progress.'}</span>{!confirmReset?<button type="button" onClick={()=>setConfirmReset(true)}>Start a new settlement</button>:<div><span>Erase this device's settlement?</span><button type="button" onClick={reset}>Yes, erase</button><button type="button" onClick={()=>setConfirmReset(false)}>Cancel</button></div>}</div>
    </>}
    <section className="vw-outro"><div><span className="vw-kicker">BEYOND THE SETTLEMENT</span><h2>The world is only beginning.</h2><p>This is the first playable chapter of the Living Viking World. Build Skeldvik, discover its hidden chamber, and visit again as new journeys are added. The game is a fictional adventure inspired by history, not a historical simulation.</p></div><div><a href="/choose-your-fate">Choose Your Fate →</a><a href="/runes/elder-futhark">Study the runes →</a><a href="/shop">Visit the Norse Nomad shop →</a></div></section>
  </main>;
}
