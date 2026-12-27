import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {designs, designFilters, designsInCollection, offersForDesign, verifiedOffers} from '../src/shop-designs.js';
test('all 26 designs have unique ids and local preview images with alt text',()=>{
 assert.equal(designs.length,26);assert.equal(new Set(designs.map(d=>d.id)).size,26);
 for(const d of designs){assert.ok(d.alt);assert.ok(existsSync(new URL('../public'+d.image,import.meta.url)));assert.ok(d.collections.every(c=>designFilters.includes(c)));}
});
test('filters return accurate collection membership',()=>{assert.equal(designsInCollection('New designs').length,10);assert.equal(designsInCollection('Existing designs').length,16);assert.equal(designsInCollection('All designs').length,26);assert.equal(designsInCollection('Myth').length,7);assert.equal(designsInCollection('Humor').length,9);assert.equal(designs[0].collections[0],'New designs');assert.equal(designsInCollection('missing').length,0);});
test('empty verified catalog offers no purchase links for any design',()=>{assert.deepEqual(verifiedOffers,[]);for(const d of designs)assert.deepEqual(offersForDesign(d.id),[]);});
test('only matching explicitly verified Fourthwall product URLs are returned',()=>{const id=designs[0].id;const offer={designId:id,provider:'Fourthwall',status:'verified-live',offerId:'example',title:'Example actual product',url:'https://example.invalid/products/example',checkedAt:'2026-12-27'};
 assert.deepEqual(offersForDesign(id,[offer]),[offer]);assert.deepEqual(offersForDesign('wrong',[offer]),[]);
 for(const override of [{status:'draft'},{provider:'Printify'},{url:'https://example.invalid/'},{url:'https://example.invalid/products/'},{url:'javascript:alert(1)'},{checkedAt:''},{url:'https://example.invalid/products/example?fake=1'}])assert.deepEqual(offersForDesign(id,[{...offer,...override}]),[]);
});
