import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SAVE_KEY,createGame,readGame,saveGame,clearGame,buildingCost,
  takeAction,endDay,chooseEvent,getEvent,getSeason,runeClue,clueCount
} from '../src/viking-world-engine.js';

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
