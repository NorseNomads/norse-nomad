// The Living Viking World — small, deterministic, offline-friendly game engine.
// No network requests, accounts, analytics or real-time timers.
import {getWeekChapter,markWeekProgress,weekDecisionCount} from './viking-world-week.js';
export const SAVE_KEY = 'norse-nomad-skeldvik-v1';
export const ROLES = [
  {id:'explorer',name:'Explorer',symbol:'✧',detail:'Finds more on the road. +1 stone from the quarry.'},
  {id:'craftsperson',name:'Craftsperson',symbol:'⚒',detail:'Builds with care. Buildings cost 2 fewer timber.'},
  {id:'mariner',name:'Mariner',symbol:'≋',detail:'Knows the water. +2 food when fishing.'},
  {id:'trader',name:'Trader',symbol:'◇',detail:'Makes an honest bargain. +2 silver when trading.'}
];
export const SITES = [
  {id:'hall',name:'Great Hall',symbol:'⌂',subtitle:'Where the village decides its future.',position:{x:49,y:45}},
  {id:'forest',name:'Pinewood',symbol:'♣',subtitle:'Timber, forage and quiet paths.',position:{x:22,y:39}},
  {id:'quarry',name:'Stone Ridge',symbol:'▰',subtitle:'Useful stone above the settlement.',position:{x:74,y:23}},
  {id:'shore',name:'North Shore',symbol:'⚓',subtitle:'Fishing boats and uncertain arrivals.',position:{x:71,y:75}},
  {id:'stone',name:'The Standing Stone',symbol:'ᚱ',subtitle:'An old carving among the trees.',position:{x:29,y:71}},
  {id:'mound',name:'The Sealed Mound',symbol:'✦',subtitle:'An earthen mound beyond the road.',position:{x:83,y:46}}
];
export const BUILDINGS = [
  {id:'smokehouse',name:'Smokehouse',symbol:'♨',detail:'Preserves the catch. Produces 2 food per level each night.',cost:{wood:8,stone:3}},
  {id:'timberyard',name:'Timber Yard',symbol:'⚒',detail:'Keeps timber arriving. Produces 2 wood per level each night.',cost:{wood:7,stone:4}},
  {id:'watchtower',name:'Watchtower',symbol:'♜',detail:'Protects the village. Reduces losses during bad weather.',cost:{wood:11,stone:7}},
  {id:'market',name:'Trading Stall',symbol:'◇',detail:'Attracts traders. Produces 1 silver per level each night.',cost:{wood:9,stone:6}}
];
export const ACTIONS = {
  hall:[
    {id:'talk',title:'Speak to the elder',description:'Hear a piece of the settlement’s story. +2 morale.',symbol:'✦'},
    ...BUILDINGS.map(b=>({id:'build-'+b.id,title:'Build / improve '+b.name,description:b.detail,symbol:b.symbol}))
  ],
  forest:[
    {id:'wood',title:'Collect timber',description:'Gather 5 timber (6 as an explorer).',symbol:'♣'},
    {id:'forage',title:'Forage the undergrowth',description:'Find 5 food for the coming nights.',symbol:'✿'}
  ],
  quarry:[{id:'stone',title:'Work the quarry',description:'Collect 4 stone (5 as an explorer).',symbol:'▰'}],
  shore:[
    {id:'fish',title:'Cast the nets',description:'Catch 5 food (7 as a mariner).',symbol:'≋'},
    {id:'trade',title:'Trade supplies',description:'Exchange 3 food for 4 silver (6 as a trader).',symbol:'◇'},
    {id:'chart',title:'Study a weathered sea chart',description:'Discover a mysterious mark on the old coast.',symbol:'✧'}
  ],
  stone:[{id:'inscription',title:'Inspect the carved stone',description:'A faint mark rests below the moss.',symbol:'ᚱ'}],
  mound:[{id:'chamber',title:'Try the sealed entrance',description:'Three traces are needed to understand the door.',symbol:'✦'}]
};
export const CHAMBER_STORY = [
  'Beneath the mound the air is still and cold. The walls are dressed with the same mark you found in the forest, on the chart, and in the margins of the rune record.',
  'At the centre stands a stone table. There is no treasure. Only a shallow impression of a human hand and a question carved beneath it: WHO WILL REMEMBER?',
  'The chamber does not answer. Somewhere far above you, the settlement bell begins to ring. The door has been opened. The story has not ended.'
];
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const resourceNames=['wood','food','stone','silver'];
const record=(game,message)=>({...game,journal:[{day:game.day,text:message},...(game.journal||[])].slice(0,22),feedback:message});
const earn=(game,id,name)=>game.achievements.includes(id)?game:{...game,achievements:[...game.achievements,id],feedback:name};
function add(game,changes) {
  const resources={...game.resources};
  for(const key of resourceNames)resources[key]=clamp((resources[key]||0)+(changes[key]||0),0,999);
  return {...game,resources,morale:clamp(game.morale+(changes.morale||0),0,100)};
}
export const clueCount=game=>Object.values(game.clues||{}).filter(Boolean).length;
export const getSeason=day=>['Spring','Summer','Autumn','Winter'][Math.floor(((day||1)-1)/8)%4];
export function createGame(name='Wanderer',role='explorer'){
  const selected=ROLES.some(r=>r.id===role)?role:'explorer';
  const player=String(name||'Wanderer').trim().replace(/[<>]/g,'').slice(0,24)||'Wanderer';
  return {
    version:1,player,role:selected,day:1,energy:3,morale:75,
    resources:{wood:16,food:15,stone:9,silver:4},
    buildings:{smokehouse:0,timberyard:0,watchtower:0,market:0},
    clues:{stone:false,rune:false,chart:false},
    chamber:false,achievements:[],event:null,
    week:{progress:{},choices:{},arrival:null},
    journal:[{day:1,text:'You have reached Skeldvik. The hall needs hands, the boats need supplies, and the woods hold their silence.'}],feedback:'Your story begins at Skeldvik.'
  };
}
export function readGame(storage){
  try{
    const raw=storage?.getItem(SAVE_KEY);
    if(!raw)return null;
    const s=JSON.parse(raw);
    if(s?.version!==1||!s.resources||!s.buildings||!s.clues||!Array.isArray(s.achievements)||!Number.isInteger(s.day)||s.day<1)return null;
    return {...createGame(s.player,s.role),...s,resources:{...createGame().resources,...s.resources},buildings:{...createGame().buildings,...s.buildings},clues:{...createGame().clues,...s.clues},week:{progress:{...(s.week?.progress||{})},choices:{...(s.week?.choices||{})},arrival:s.week?.arrival||null},journal:Array.isArray(s.journal)?s.journal.slice(0,22):[]};
  }catch{return null;}
}
export function saveGame(storage,game){
  if(!storage||!game)return false;
  try{storage.setItem(SAVE_KEY,JSON.stringify(game));return true;}catch{return false;}
}
export function clearGame(storage){try{storage?.removeItem(SAVE_KEY);return true;}catch{return false;}}
export function runeClue(game){
  if(!game||game.clues.rune)return game;
  let next=record({...game,clues:{...game.clues,rune:true}},'A faded marginal note matches the forest carving. You have found the second trace.');
  if(clueCount(next)===3)next=earn(next,'traces','All three traces found');
  return next;
}
export function buildingCost(game,id){
  const building=BUILDINGS.find(b=>b.id===id);
  if(!building)return null;
  const level=game.buildings[id]||0;
  if(level>=2)return null;
  return {wood:Math.max(1,building.cost.wood+level*5-(game.role==='craftsperson'?2:0)),stone:building.cost.stone+level*3};
}
function affordability(game,cost){return resourceNames.every(k=>(game.resources[k]||0)>=(cost?.[k]||0));}
const EVENT_CARDS=[
  {id:'storm',title:'A gale over the fjord',text:'Rain lashes the roofs. The fishing boats strain at their ropes. There is time to save the nets or shelter the villagers.',options:[
    {label:'Save the nets',delta:{wood:-2,food:4,morale:-2},text:'The nets are saved. A few beams splinter in the wind.'},
    {label:'Secure the roofs',delta:{wood:-3,morale:6},text:'The village stays dry. The catch must wait.'}
  ]},
  {id:'traveller',title:'A stranger at the gate',text:'A traveler arrives after dusk, hungry and carrying an old story. The hall must decide how to receive them.',options:[
    {label:'Share the supper',delta:{food:-3,morale:7},text:'The stranger eats, then tells the children a tale of the far coast.'},
    {label:'Offer a place by the fire',delta:{wood:-2,morale:4,silver:2},text:'In the morning the traveler leaves two silver coins in thanks.'}
  ]},
  {id:'merchant',title:'A ship with striped sails',text:'Merchants anchor in the inlet. They offer iron, cloth, and news from across the sea.',options:[
    {label:'Trade spare timber',delta:{wood:-4,silver:6},text:'The cargo passes into new hands. Six silver coins weigh your pouch.'},
    {label:'Share news instead',delta:{morale:5,food:2},text:'The crew leaves with stories and a basket of dried fish.'}
  ]},
  {id:'frost',title:'The first white morning',text:'Cold has come earlier than the elders expected. Smoke curls from every roof in Skeldvik.',options:[
    {label:'Share the winter stores',delta:{food:-3,morale:9},text:'No household is left out in the cold.'},
    {label:'Keep stores for the lean days',delta:{morale:-3,wood:3},text:'The villagers repair the storehouse and save what they can.'}
  ]}
];
// The initial visit has no save yet. Event lookup must not throw while rendering onboarding.
export const getEvent=game=>game?.event?(EVENT_CARDS.find(e=>e.id===game.event)||null):null;
export function takeAction(game,id){
  if(!game)return null;
  if(game.event)return {...game,feedback:'The village awaits your decision. Resolve the event first.'};
  if(game.energy<=0)return {...game,feedback:'The light is fading. End the day to begin again.'};
  let changes={},message='',next={...game,energy:game.energy-1};
  switch(id){
    case 'wood':changes={wood:5+(game.role==='explorer'?1:0)};message='Fresh timber arrives from the pinewood.';break;
    case 'forage':changes={food:5};message='Berries, roots and herbs fill the baskets.';break;
    case 'stone':changes={stone:4+(game.role==='explorer'?1:0)};message='Stone is hauled down from the ridge.';break;
    case 'fish':changes={food:5+(game.role==='mariner'?2:0)};message='The nets return heavy with fish.';break;
    case 'trade':
      if(game.resources.food<3)return {...game,feedback:'You need 3 food to make this trade.'};
      changes={food:-3,silver:4+(game.role==='trader'?2:0)};message='The traders offer silver for preserved food.';break;
    case 'talk':changes={morale:2};message='The elder remembers when Skeldvik was just three huts and a fire.';break;
    case 'inscription':
      if(game.clues.stone)return {...game,feedback:'You have already copied the forest stone. Follow its other traces.'};
      next.clues={...game.clues,stone:true};
      message='Under the moss is a sign of three strokes. Someone tried to erase it. Trace one found.';break;
    case 'chart':
      if(game.clues.chart)return {...game,feedback:'The weathered chart is already in your journal.'};
      next.clues={...game.clues,chart:true};
      message='A faded sea chart bears the same mark as the stone. Trace three found.';break;
    case 'chamber':
      if(clueCount(game)<3)return {...game,feedback:'The entrance is sealed. Find three traces: stone, rune note and coast chart.'};
      if(game.chamber)return {...game,feedback:'The chamber remains open. Its last question still waits for an answer.'};
      next.chamber=true;next.achievements=[...new Set([...game.achievements,'keeper'])];
      message='The three traces fit together. Beneath the mound, a stone door opens. The Keeper of the Stone title is yours.';break;
    default:
      if(id.startsWith('build-')){
        const b=id.slice(6),cfg=BUILDINGS.find(x=>x.id===b),cost=buildingCost(game,b);
        if(!cfg||!cost)return {...game,feedback:'That building cannot be upgraded further.'};
        if(!affordability(game,cost))return {...game,feedback:'Not enough resources. Gather more timber and stone first.'};
        changes=Object.fromEntries(Object.entries(cost).map(([k,v])=>[k,-v]));
        next.buildings={...game.buildings,[b]:(game.buildings[b]||0)+1};
        message=cfg.name+' is now level '+next.buildings[b]+'. Skeldvik grows stronger.';
        next=earn(next,'first-builder','First building completed');
        break;
      }
      return {...game,feedback:'That action is not available here.'};
  }
  next=add(next,changes);
  next=record(next,message);
  next=markWeekProgress(next,id);
  if(['inscription','chart'].includes(id))next=earn(next,'pathfinder','First mystery trace found');
  if(clueCount(next)===3)next=earn(next,'traces','All three traces found');
  return next;
}
export function endDay(game){
  if(!game)return null;
  if(game.event)return {...game,feedback:'Choose what to do about today’s event before nightfall.'};
  const chapter=getWeekChapter(game);
  if(chapter?.ready&&!chapter.completed)return {...game,feedback:'Before nightfall, answer '+chapter.npc+' in the First Seven Days chapter above the map.'};
  const b=game.buildings;
  const winter=getSeason(game.day)==='Winter';
  const foodCost=2+(winter?1:0);
  let next=add(game,{wood:b.timberyard*2,food:b.smokehouse*2, silver:b.market});
  const shortage=next.resources.food<foodCost;
  next=add(next,{food:-foodCost,morale:shortage?-(b.watchtower?4:8):1});
  next={...next,day:game.day+1,energy:3};
  const weather=next.day%4===0?EVENT_CARDS[Math.floor(next.day/4-1)%EVENT_CARDS.length]:null;
  next.event=weather?.id||null;
  const note=shortage?'The stores ran low overnight. Morale fell. Fish or forage tomorrow.':
    'Night passes over Skeldvik. The hearths burn and another day begins.';
  next=record(next,note+(weather?' A matter needs your attention at the hall.':''));
  if(next.day>=8)next=earn(next,'first-week','A full week in Skeldvik');
  return next;
}
export function chooseEvent(game,index){
  if(!game?.event)return game;
  const evt=getEvent(game),opt=evt?.options[index];
  if(!opt)return {...game,feedback:'Choose a valid response.'};
  const next=add({...game,event:null},opt.delta);
  return record(next,opt.text);
}

export function chooseWeekDecision(game,index){
  if(!game)return null;
  if(game.event)return {...game,feedback:'Resolve the village event before answering this chapter.'};
  const chapter=getWeekChapter(game);
  if(!chapter||chapter.completed)return {...game,feedback:'There is no unanswered story choice today.'};
  if(!chapter.ready)return {...game,feedback:'Complete today’s village task before choosing.'};
  const option=chapter.choices[index];
  if(!option)return {...game,feedback:'Choose one of the available responses.'};
  if(!affordability(game,Object.fromEntries(Object.entries(option.delta).filter(([,v])=>v<0).map(([k,v])=>[k,-v])))){
    return {...game,feedback:'You do not have the supplies for that choice. Try the other response.'};
  }
  const choices={...(game.week?.choices||{}),[game.day]:{id:option.id,label:option.label,result:option.result}};
  let next=add({...game,week:{...game.week,progress:{...(game.week?.progress||{})},choices,arrival:game.day===7?option.id:game.week?.arrival||null}},option.delta);
  next=record(next,chapter.npc+': '+option.result);
  if(game.day===7)next=earn(next,'harbor-witness','The ship without a banner');
  if(weekDecisionCount(next)===7)next=earn(next,'seven-stories','Seven stories told');
  return next;
}
