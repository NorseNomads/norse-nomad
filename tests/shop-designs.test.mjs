import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {designs, designFilters, designsInCollection, offersForDesign, verifiedOffers} from '../src/shop-designs.js';

test('every purchasable design has local art and all 24 verified product links are reachable',()=>{
 assert.equal(designs.length,17);
 assert.equal(new Set(designs.map(d=>d.id)).size,17);
 assert.equal(verifiedOffers.length,24);
 for(const key of ['url','offerId'])assert.equal(new Set(verifiedOffers.map(o=>o[key])).size,24);
 for(const d of designs){
   assert.ok(d.alt && existsSync(new URL('../public'+d.image,import.meta.url)));
   assert.ok(offersForDesign(d.id).length>0);
 }
 assert.equal(designs.flatMap(d=>offersForDesign(d.id)).length,24);
 assert.deepEqual(offersForDesign('freyjas-cats'),[]);
 for(const removed of ['bear-of-the-forge','raven-at-dusk','yggdrasil','raid-postponed','sail-of-the-north','cat-hair-is-my-glitter','social-battery']) assert.deepEqual(offersForDesign(removed),[]);
 assert.deepEqual(offersForDesign('company-of-dogs'),[]);
 assert.deepEqual(offersForDesign('my-dog-and-i-talk-about-you'),[]);
 for(const offer of verifiedOffers){assert.ok(offer.kind);assert.match(offer.previewImage,/^https:\/\/cdn\.fourthwall\.com\/customizations\//);}
 assert.deepEqual(offersForDesign('see-you-in-valhalla').map(o=>o.kind),['T-shirt','Hoodie','Black mug','White mug']);
 for(const cat of designFilters)assert.ok(designsInCollection(cat).length);
 assert.equal(designsInCollection('New designs').length,5);
 assert.equal(designsInCollection('All designs').length,17);
 assert.equal(designsInCollection('Certificates').length,2);
 assert.equal(designsInCollection('missing').length,0);
});
test('the two physical prints, two different hammers and the baby clothing keep their exact products',()=>{
 for(const prefix of ['viking','shield-maiden']){
  const [item]=offersForDesign(prefix+'-certificate');
  assert.ok(item.url.endsWith('/honorary-'+prefix+'-certificate-by-decree-of-odin'));
 }
 assert.equal(offersForDesign('viking-baby').length,2);
 assert.equal(offersForDesign('blue-silver-mjolnir').length,3);
 assert.ok(offersForDesign('norse-nomad-logo')[0].url.endsWith('/mjolnir-mug-blue-and-silver-thor-hammer'));
});
test('reject hidden items, off-site hosts, checkout links, and unverified products',()=>{
 const item=verifiedOffers[0];
 const base='https://viking-nomad-design-shop.fourthwall.com';
 for(const override of [{status:'hidden'},{provider:'Printify'},{url:'https://example.invalid/products/item'},{url:base+'/products/'},{url:base+'/checkout'},{url:'javascript:alert(1)'},{checkedAt:''},{url:item.url+'?test=1'},{offerId:''},{designId:'wrong'}]){
  assert.deepEqual(offersForDesign(item.designId,[{...item,...override}]),[]);
 }
});
