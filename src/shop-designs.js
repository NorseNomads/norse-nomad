export const designTitle = 'Shop by Design';
export const designDescription = 'Explore original Norse Nomad artwork, from mythology and Viking humor to bold emblems, and see verified products as they become available.';
export const designFilters = ['All designs', 'Iron & beasts', 'Myth', 'Emblems', 'Humor'];
// Keep the stable design id independent of titles and product listing ids.
const entries = [
 ['still-heathen','08-still-heathen','Still Heathen',['Iron & beasts'],'A bearded warrior in an iron helmet with crossed axes and the words Still Heathen.'],
 ['fenrir-breaks-free','04-fenrir-breaks-free','Fenrir Breaks Free',['Iron & beasts','Myth'],'A dark wolf breaking through his chains under a red eclipse.'],
 ['the-last-longship','10-the-last-longship','The Last Longship',['Iron & beasts','Myth'],'A huge sea serpent rises behind a longship with a red sail.'],
 ['one-eye-on-midgard','06-one-eye-on-midgard','One Eye on Midgard',['Myth'],'A cloaked Odin below a raven and above green aurora lights.'],
 ['bear-of-the-forge','09-bear-of-the-forge','Bear of the Forge',['Iron & beasts'],'A roaring brown bear towers over an iron anvil surrounded by flames.'],
 ['raven-at-dusk','01-raven-at-dusk','Raven at Dusk',['Emblems'],'A raven with golden lines in its feathers curves around a mountain fjord.'],
 ['yggdrasil','05-yggdrasil-root-and-crown','Yggdrasil',['Myth'],'A stylized world tree with a squirrel on its trunk and a serpent among its roots.'],
 ['raid-postponed','07-raid-postponed','Raid Postponed',['Humor'],'A sleepy Viking holds a coffee mug under the slogan Raid Postponed, Coffee First.'],
 ['sail-of-the-north','03-sail-of-the-north','Sail of the North',['Emblems'],'A decorated longship with a red and ivory sail rides curling waves.'],
 ['freyjas-cats','02-freyjas-cats','Freyja’s Cats',['Emblems','Myth'],'Two cats meet above a golden amber pendant and intertwined knotwork.'],
];
export const designs = entries.map(([id,file,name,collections,alt]) => ({id,name,collections,alt,image:`/images/shop-designs/${file}.webp`,width:Number(file.slice(0,2))<=3?800:640,height:800}));
// This catalog is empty until Fourthwall offers are published and verified.
// See docs/shop-by-design.md for the exact verification and mapping procedure.
export const verifiedOffers = [];
export function offersForDesign(id, offers=verifiedOffers) {
 return offers.filter(offer => {
  if (offer.designId!==id || offer.provider!=='Fourthwall' || offer.status!=='verified-live' || !offer.offerId || !offer.title || !offer.checkedAt) return false;
  try { const url=new URL(offer.url); return url.protocol==='https:' && !url.username && !url.password && url.pathname.startsWith('/products/') && url.pathname.length>10 && !url.search && !url.hash; }
  catch { return false; }
 });
}
export function designsInCollection(collection) { return collection==='All designs'?designs:designs.filter(d=>d.collections.includes(collection)); }
