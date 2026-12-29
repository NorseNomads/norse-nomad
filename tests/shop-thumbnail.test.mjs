import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {merchPreview} from '../src/shop-thumbnail.js';
const items=JSON.parse(readFileSync(new URL('../src/printed-products.json',import.meta.url),'utf8'));
test('certificate previews alone are rotated',()=>{
 const certs=items.filter(p=>merchPreview(p.title)==='certificate');
 assert.equal(certs.length,2);
 assert.ok(certs.every(p=>p.category==='Certificates'));
});
test('small apparel, mugs, and landscape products have distinct framing',()=>{
 assert.equal(merchPreview('Pillage the Village — Viking Baby T-Shirt'),'small-clothing');
 assert.equal(merchPreview('Pillage the Village — Viking Boy Toddler T-Shirt'),'small-clothing');
 assert.equal(merchPreview('See You in Valhalla T-Shirt'),'clothing');
 assert.equal(merchPreview('See You in Valhalla Black Glossy Mug'),'mug');
 assert.equal(merchPreview('The Thirteen Yule Lads — 2027 Calendar'),'calendar');
 assert.equal(merchPreview('Cosmic Horror Lighthouse Poster'),'poster');
 assert.equal(merchPreview('Mjolnir — Blue and Silver Mouse Pad'),'accessory');
});
