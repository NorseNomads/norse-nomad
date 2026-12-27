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

test('staged Fourthwall migration maps exactly 20 hidden offers across the 16 existing designs without enabling purchase links',async()=>{
 const {readFile}=await import('node:fs/promises');
 const catalog=JSON.parse(await readFile(new URL('../docs/fourthwall-staged-offers.json',import.meta.url),'utf8'));
 assert.equal(catalog.storefrontStatus,'coming-soon');
 assert.equal(catalog.offers.length,20);
 assert.equal(new Set(catalog.offers.map(o=>o.offerId)).size,20);
 assert.equal(new Set(catalog.offers.map(o=>o.slug)).size,20);
 assert.deepEqual([...new Set(catalog.offers.map(o=>o.designId))].sort(),designsInCollection('Existing designs').map(d=>d.id).sort());
 for(const offer of catalog.offers){assert.equal(offer.status,'hidden');assert.equal(offer.provider,'Fourthwall');assert.match(offer.offerId,/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);assert.match(offer.slug,/^[a-z0-9-]+$/);assert.ok(offer.title);assert.ok(!('url' in offer));assert.ok(!('price' in offer));assert.ok(!('available' in offer));}
 for(const design of designs){assert.deepEqual(offersForDesign(design.id,catalog.offers),[]);assert.deepEqual(offersForDesign(design.id),[]);}
});
