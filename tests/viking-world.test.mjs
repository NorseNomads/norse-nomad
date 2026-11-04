import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SAVE_KEY,createGame,readGame,saveGame,clearGame,buildingCost,
  takeAction,endDay,chooseEvent,chooseWeekDecision,getEvent,getSeason,runeClue,clueCount
} from '../src/viking-world-engine.js';
import {WEEK_STORY,getWeekChapter,weekDecisionCount} from '../src/viking-world-week.js';

function fakeStorage(){
  const data=new Map();
  return {
    getItem:key=>data.has(key)?data.get(key):null,
    setItem:(key,value)=>data.set(key,String(value)),
    removeItem:key=>data.delete(key)
  };
}
test('new settlement has a coherent start and sanitized character name',()=>{
  const g=createGame('<Astrid>','mariner');
  assert.equal(g.player,'Astrid');
  assert.equal(g.role,'mariner');
  assert.equal(g.day,1);
  assert.equal(g.energy,3);
  assert.ok(g.resources.food>0);
});
test('resources, days and choices obey action limits',()=>{
  let g=createGame();
  const wood=g.resources.wood;
  g=takeAction(g,'wood');
  assert.equal(g.resources.wood,wood+6);
  assert.equal(g.energy,2);
  g=takeAction(g,'forage');
  g=takeAction(g,'stone');
  const before=g.resources.wood;
  g=takeAction(g,'wood');
  assert.equal(g.resources.wood,before,'out of energy should not grant free timber');
  g=endDay(g);
  assert.equal(g.day,2);
  assert.equal(g.energy,3);
});
test('role-specific building discount and nightly production',()=>{
  let g=createGame('Eira','craftsperson');
  const cost=buildingCost(g,'smokehouse');
  assert.deepEqual(cost,{wood:6,stone:3});
  const food=g.resources.food;
  g=takeAction(g,'build-smokehouse');
  assert.equal(g.buildings.smokehouse,1);
  g=endDay(g);
  assert.equal(g.resources.food,food,'first smokehouse cancels basic food upkeep');
  assert.ok(g.achievements.includes('first-builder'));
});
test('buildings have max level and cannot consume unaffordable costs',()=>{
  let g=createGame();
  for(let i=0;i<8;i++){g=takeAction(g,'build-watchtower');g=takeAction(g,'build-watchtower');}
  assert.ok(g.buildings.watchtower<=1);
  assert.ok(g.resources.wood>=0);
  assert.ok(g.resources.stone>=0);
});
test('events have choices and pause normal actions until resolved',()=>{
  let g=createGame();
  g=endDay(g);g=endDay(g);g=endDay(g);
  assert.equal(g.day,4);
  assert.ok(getEvent(g));
  const before=g.resources.food;
  g=takeAction(g,'fish');
  assert.equal(g.resources.food,before,'event should prevent fishing');
  g=chooseEvent(g,0);
  assert.equal(g.event,null);
  g=takeAction(g,'fish');
  assert.equal(g.resources.food,before+4+5,'storm option grants food and fishing now works');
});
test('three clues lead to a real unlock and an earned title',()=>{
  let g=createGame();
  g=takeAction(g,'inscription');
  g=takeAction(g,'chart');
  assert.equal(clueCount(g),2);
  g=runeClue(g);
  assert.equal(clueCount(g),3);
  assert.ok(g.achievements.includes('traces'));
  g=takeAction(g,'chamber');
  assert.equal(g.chamber,true);
  assert.ok(g.achievements.includes('keeper'));
  const energy=g.energy;
  g=takeAction(g,'chamber');
  assert.equal(g.energy,energy,'already opened chamber cannot consume actions');
});
test('device-only save survives reload, corrupt saves fail safely, erase works',()=>{
  const s=fakeStorage();
  let g=createGame('Runa','trader');
  g=takeAction(g,'trade');
  assert.equal(saveGame(s,g),true);
  assert.equal(readGame(s).player,'Runa');
  assert.equal(readGame(s).role,'trader');
  assert.equal(readGame(s).resources.silver,g.resources.silver);
  assert.equal(clearGame(s),true);
  assert.equal(readGame(s),null);
  s.setItem(SAVE_KEY,'{bad-json');
  assert.equal(readGame(s),null);
});
test('seasons change predictably and morale/resources stay bounded',()=>{
  assert.equal(getSeason(1),'Spring');
  assert.equal(getSeason(9),'Summer');
  assert.equal(getSeason(17),'Autumn');
  assert.equal(getSeason(25),'Winter');
  let g=createGame();
  for(let i=0;i<40;i++){
    if(g.event)g=chooseEvent(g,0);
    g=endDay(g);
  }
  for(const value of Object.values(g.resources))assert.ok(value>=0 && value<=999);
  assert.ok(g.morale>=0 && g.morale<=100);
});

test('first visit without a saved game has no active event and must not crash',()=>{
  assert.equal(readGame(fakeStorage()),null);
  assert.equal(getEvent(null),null);
  assert.equal(getEvent(undefined),null);
  assert.equal(getEvent(createGame()),null);
});

test('seven story chapters have distinct characters, locations, and two real choices',()=>{
  assert.equal(WEEK_STORY.length,7);
  assert.deepEqual(WEEK_STORY.map(c=>c.day),[1,2,3,4,5,6,7]);
  for(const chapter of WEEK_STORY){
    assert.ok(chapter.npc && chapter.scene && chapter.goal && chapter.question);
    assert.equal(chapter.choices.length,2);
    assert.notEqual(chapter.choices[0].result,chapter.choices[1].result);
  }
  assert.equal(getWeekChapter(null),null);
});

test('daily objectives unlock choices but do not reset a game or grant free resources',()=>{
  let g=createGame('Runa');
  assert.equal(getWeekChapter(g).ready,false);
  g=chooseWeekDecision(g,0);
  assert.equal(weekDecisionCount(g),0,'cannot choose before the objective');
  g=takeAction(g,'wood');
  assert.equal(getWeekChapter(g).ready,false,'unrelated tasks do not complete a quest');
  g=takeAction(g,'talk');
  assert.equal(getWeekChapter(g).ready,true);
  const sameDay=endDay(g);
  assert.equal(sameDay.day,1,'a completed objective awaits its choice');
  const beforeFood=g.resources.food;
  g=chooseWeekDecision(g,0);
  assert.equal(g.resources.food,beforeFood-2);
  assert.equal(g.week.choices[1].id,'share');
  assert.equal(weekDecisionCount(g),1);
  const afterChoice=chooseWeekDecision(g,1);
  assert.equal(afterChoice.resources.food,g.resources.food,'a chapter decision cannot be redeemed twice');
  g=endDay(g);
  assert.equal(g.day,2);
});

test('players can complete all seven chapters and the arriving ship changes the ending',()=>{
  let g=createGame('Eira','explorer');
  for(let day=1;day<=7;day++){
    assert.equal(g.day,day);
    if(g.event){
      assert.equal(day,4);
      const blocked=chooseWeekDecision(g,0);
      assert.equal(blocked.event,g.event,'storm must be resolved first');
      g=chooseEvent(g,0);
    }
    const story=getWeekChapter(g);
    assert.equal(story.day,day);
    g=takeAction(g,story.action);
    assert.equal(getWeekChapter(g).ready,true,'chapter '+day+' should be ready');
    g=chooseWeekDecision(g,0);
    assert.equal(g.week.choices[day].id,story.choices[0].id);
    assert.equal(weekDecisionCount(g),day);
    assert.ok(g.journal.some(entry=>entry.text.includes(story.npc+': ')));
    if(day<7)g=endDay(g);
  }
  assert.equal(g.week.arrival,'welcome');
  assert.ok(g.achievements.includes('harbor-witness'));
  assert.ok(g.achievements.includes('seven-stories'));
  const restored=readGame((()=>{const store=fakeStorage();saveGame(store,g);return store;})());
  assert.equal(restored.week.arrival,'welcome');
  assert.equal(restored.week.choices[7].id,'welcome');
  g=endDay(g);
  assert.equal(g.day,8);
  assert.equal(getWeekChapter(g),null,'older settlement progression still continues');
  assert.ok(g.achievements.includes('first-week'));
});

test('the second ending is persistent and insufficient supplies cannot be spent',()=>{
  let g=createGame();
  g=takeAction(g,'talk');
  g={...g,resources:{...g.resources,food:0}};
  const refused=chooseWeekDecision(g,0);
  assert.equal(weekDecisionCount(refused),0);
  assert.equal(refused.resources.food,0);
  g=chooseWeekDecision(g,1);
  assert.equal(g.week.choices[1].id,'stores');
  assert.equal(weekDecisionCount(g),1);
  g={...g,day:7,event:null,energy:3};
  g=takeAction(g,'talk');
  g=chooseWeekDecision(g,1);
  assert.equal(g.week.arrival,'guard');
  assert.match(g.week.choices[7].result,/footprints/);
});

test('older v1 saves migrate in place and earlier mystery clues still unlock chapters',()=>{
  const store=fakeStorage();
  const legacy=createGame('Hakon');
  delete legacy.week;
  legacy.day=5;
  legacy.clues.stone=true;
  store.setItem(SAVE_KEY,JSON.stringify(legacy));
  let g=readGame(store);
  assert.equal(g.player,'Hakon');
  assert.deepEqual(g.week,{progress:{},choices:{},arrival:null});
  assert.equal(getWeekChapter(g).ready,true);
  g=chooseWeekDecision(g,1);
  assert.equal(g.week.choices[5].id,'quiet');
  g=endDay(g);
  assert.equal(g.day,6);
  g.clues.chart=true;
  assert.equal(getWeekChapter(g).ready,true);
  g=chooseWeekDecision(g,0);
  assert.equal(g.week.choices[6].id,'watch');
});
