import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const items=JSON.parse(readFileSync(new URL('../src/printed-products.json',import.meta.url),'utf8'));
test('shop merchandise uses unique Fourthwall public product destinations',()=>{
 const itemsOnFourthwall=items.filter(p=>p.provider==='Fourthwall');
 assert.ok(itemsOnFourthwall.length>0);
 assert.equal(new Set(items.map(x=>x.id)).size,items.length);
 assert.equal(new Set(items.map(x=>x.href)).size,items.length);
 for(const p of itemsOnFourthwall){
  assert.match(p.href,/^https:\/\/viking-nomad-design-shop\.fourthwall\.com\/products\/[a-z0-9-]+$/);
  assert.match(p.cover,/^https:\/\/cdn\.fourthwall\.com\//);
  assert.ok(p.title&&p.category);
 }
 for(const p of items.filter(p=>p.provider!=='Fourthwall')){
  assert.equal(p.provider,'Printify');
  assert.equal(p.id,'6b2a0f0707e60b53c104df23');
  assert.equal(p.seasonal,true);
 }
 const aliases=items.flatMap(p=>p.legacyIds||[]);
 assert.equal(new Set(aliases).size,aliases.length);
});
