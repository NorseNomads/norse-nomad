export const designTitle = 'Shop by Design';
export const designDescription = 'Explore original Norse Nomad artwork, from mythology and Viking humor to bold emblems, and see verified products as they become available.';
export const designFilters = ['New designs', 'Existing designs', 'All designs', 'Iron & beasts', 'Myth', 'Emblems', 'Humor'];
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
const newest = entries.map(([id,file,name,collections,alt]) => ({id,name,collections:['New designs',...collections],alt,image:`/images/shop-designs/${file}.webp`,width:Number(file.slice(0,2))<=3?800:640,height:800}));
// Previously used storefront artwork. Only resized display thumbnails are stored here.
const existingEntries = [
 ['shield-maiden-certificate','Shield-Maiden Certificate',[],'Decorative parchment-style honorary shield-maiden certificate, with knotwork and illustrated Viking Age figures.',800,642],
 ['viking-certificate','Viking Certificate',[],'Decorative parchment-style honorary Viking certificate, with knotwork and a cloaked warrior.',800,642],
 ['silver-knotwork-mjolnir','Silver Knotwork Mjölnir',['Emblems'],'A silver Thor’s hammer filled with intricate Norse knotwork.',800,782],
 ['ravens-of-allfather','Ravens of the Allfather',['Emblems','Myth'],'Two black ravens flank a bronze-colored Thor’s hammer framed in braided knotwork.',800,800],
 ['skal-brother','Skål, Brother!',['Humor'],'Two engraved mugs clink below the gold lettering Skål, Brother!',770,800],
 ['viking-baby','Viking Baby',['Humor'],'A cartoon Viking baby looks indignant under the caption What do you mean I can’t pillage the village?',640,800],
 ['viking-boy','Viking Boy',['Humor'],'A cartoon Viking boy with a toy-like hammer under the caption What do you mean I can’t pillage the village?',640,800],
 ['viking-girl','Viking Girl',['Humor'],'A cartoon Viking girl with braids under the caption What do you mean I can’t pillage the village?',640,800],
 ['company-of-dogs','Company of Dogs',['Humor'],'Six puppies with the words I prefer the company of dogs.',800,800,true],
 ['cat-hair-is-my-glitter','Cat Hair Is My Glitter',['Humor'],'A fluffy silver tabby surrounded by sparkles and the phrase Cat hair is my glitter.',800,800,true],
 ['social-battery','Social Battery',['Humor'],'A skeleton reclines in an armchair below a depleted battery symbol and the phrase My social battery is dead.',667,800],
 ['cosmic-lighthouse','Cosmic Lighthouse',[],'A small illuminated lighthouse amid stormy ocean waves beneath dark clouds.',533,800],
 ['blue-silver-mjolnir','Blue and Silver Mjölnir',['Emblems'],'A blue and silver Thor’s hammer with intertwined knotwork.',800,731],
 ['huginn-and-muninn','Huginn and Muninn',['Emblems','Myth'],'Two ravens perch under a full silver moon, framed by knotwork and their names.',800,800],
 ['my-dog-and-i-talk-about-you','My Dog and I Talk About You',['Humor'],'A golden retriever and the words My dog and I talk about you.',731,800,true],
 ['norse-nomad-logo','Norse Nomad Logo',['Emblems'],'A silver and blue Thor’s hammer in a circular braided frame.',800,792],
];
const existing = existingEntries.map(([id,name,collections,alt,width,height,lightBackground=false])=>({id,name,collections:['Existing designs',...collections],alt,image:`/images/shop-designs/legacy-${id}.webp`,width,height,lightBackground}));
export const designs = [...newest,...existing];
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
