export const designTitle = 'Shop by Design';
export const designDescription = 'Choose a Norse Nomad illustration and see it on shirts, mugs, prints and more. Browse original artwork inspired by the myths of the North.';
export const designFilters = ['All designs', 'New designs', 'Certificates', 'Iron & beasts', 'Myth', 'Emblems', 'Humor'];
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
 ['shield-maiden-certificate','Shield-Maiden Certificate',['Certificates'],'Decorative parchment-style honorary shield-maiden certificate, with knotwork and illustrated Viking Age figures.',800,642],
 ['viking-certificate','Viking Certificate',['Certificates'],'Decorative parchment-style honorary Viking certificate, with knotwork and a cloaked warrior.',800,642],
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
const artwork = [...newest,...existing];
const storefront = 'https://viking-nomad-design-shop.fourthwall.com';
export const storefrontCollection = storefront + '/collections/all';
// Signed-out product pages and images checked against the merchant catalog.
const listings = [
  ["bear-of-the-forge", "dea71b64-d395-430b-a3cb-ccb1f3d654a4", "bear-of-the-forge-t-shirt", "Bear of the Forge T-Shirt"],
  ["bear-of-the-forge", "bf1b4754-04ef-46c6-9d36-86e74d3150b1", "bear-of-the-forge-mug", "Bear of the Forge Mug"],
  ["blue-silver-mjolnir", "3376697a-9899-4ede-a33f-29812d85f24e", "mjolnir-t-shirt-blue-and-silver-thor-hammer", "Mjolnir T-Shirt — Blue and Silver Thor Hammer"],
  ["blue-silver-mjolnir", "25ff76f8-a034-44eb-b39b-540fb88bd9f5", "mjolnir-blue-and-silver-mouse-pad", "Mjolnir — Blue and Silver Mouse Pad"],
  ["blue-silver-mjolnir", "838be898-fcfd-43f5-8151-4f38634ef4fc", "mjolnir-black-mug-silver-and-blue", "Mjolnir Black Mug — Silver and Blue"],
  ["company-of-dogs", "d39115f1-0618-4dbc-a41c-14b9110c5c36", "i-prefer-the-company-of-dogs-mug", "I Prefer the Company of Dogs Mug"],
  ["cosmic-lighthouse", "4c9b78b0-fa08-4f49-9195-37b340ad009a", "cosmic-horror-lighthouse-poster-stormy-ocean-art", "Cosmic Horror Lighthouse Poster — Stormy Ocean Art"],
  ["fenrir-breaks-free", "157b0398-2362-43f4-8bf5-2fbaafe8d63b", "fenrir-breaks-free-t-shirt", "Fenrir Breaks Free T-Shirt"],
  ["fenrir-breaks-free", "61044e0f-e7dc-4441-a161-6a78ebee52ed", "fenrir-breaks-free-mug", "Fenrir Breaks Free Mug"],
  ["huginn-and-muninn", "53455566-cee4-465c-bf15-3cddcce9eabd", "huginn-and-muninn-raven-moon-t-shirt", "Huginn and Muninn Raven Moon T-Shirt"],
  ["my-dog-and-i-talk-about-you", "6aec969a-6ca7-446f-b53f-3db96e1bca14", "my-dog-and-i-talk-about-you-mug", "My Dog and I Talk About You Mug"],
  ["norse-nomad-logo", "9d2c6c9a-bb8d-49f1-98cc-1c6f2cc818e3", "mjolnir-mug-blue-and-silver-thor-hammer", "Mjolnir Mug — Blue and Silver Thor Hammer"],
  ["one-eye-on-midgard", "0240cdfc-9433-4420-88ce-3282f35495e8", "one-eye-on-midgard-t-shirt", "One Eye on Midgard T-Shirt"],
  ["one-eye-on-midgard", "9f2301ad-a9d2-4449-b8e5-31affc18176d", "one-eye-on-midgard-mug", "One Eye on Midgard Mug"],
  ["raid-postponed", "c944c89f-a4e1-4fa5-85af-438bcb1aad89", "raid-postponed-coffee-first-t-shirt", "Raid Postponed, Coffee First T-Shirt"],
  ["raid-postponed", "56ab5f44-9602-45fa-aaca-2d65b2579e39", "raid-postponed-coffee-first-mug", "Raid Postponed, Coffee First Mug"],
  ["raven-at-dusk", "23c8c345-e088-457a-b07c-0d057863e815", "raven-at-dusk-t-shirt", "Raven at Dusk T-Shirt"],
  ["raven-at-dusk", "fce14f88-3a92-4a97-ac3f-414153a0c0dd", "raven-at-dusk-mug", "Raven at Dusk Mug"],
  ["ravens-of-allfather", "df183c22-99aa-49ec-8eef-4c1c21ce7418", "ravens-of-the-allfather-mjoelnir-serpent-knotwork-t-shirt", "Ravens of the Allfather — Mjölnir & Serpent Knotwork T-Shirt"],
  ["sail-of-the-north", "a9b11716-80d8-4c28-8bfb-c6d9f7fafaef", "sail-of-the-north-t-shirt", "Sail of the North T-Shirt"],
  ["sail-of-the-north", "79ce09ee-6858-4a18-8f6a-a31bb0879a37", "sail-of-the-north-mug", "Sail of the North Mug"],
  ["shield-maiden-certificate", "30966658-e40a-414d-9913-83c16a5dfb2d", "honorary-shield-maiden-certificate-by-decree-of-odin", "Honorary Shield-Maiden Certificate — By Decree of Odin"],
  ["silver-knotwork-mjolnir", "768a700c-c912-4612-a268-825a6bc3754e", "silver-knotwork-mjoelnir-thors-hammer-t-shirt", "Silver Knotwork Mjölnir — Thor’s Hammer T-Shirt"],
  ["skal-brother", "bcbdc7c2-23cd-4be2-9441-801c309382e5", "skaal-brother-viking-t-shirt-with-beer-mugs-and-norse-ravens", "Skål Brother Viking T-Shirt with Beer Mugs and Norse Ravens"],
  ["social-battery", "09c73957-ee79-46f5-bf81-46e8a09ae802", "my-social-battery-is-dead-mug", "My Social Battery Is Dead Mug"],
  ["still-heathen", "379be83f-02ef-4c9b-9700-356753ce2ef3", "still-heathen-t-shirt", "Still Heathen T-Shirt"],
  ["still-heathen", "bca08a72-ace2-4310-9f3f-ce97fff7bf39", "still-heathen-mug", "Still Heathen Mug"],
  ["the-last-longship", "7320a6b4-b16b-4617-9940-b5d22af511fe", "the-last-longship-t-shirt", "The Last Longship T-Shirt"],
  ["the-last-longship", "f7595a93-d22c-433b-8588-ad624218cc91", "the-last-longship-mug", "The Last Longship Mug"],
  ["viking-baby", "03c7ef91-b2ab-4bb5-87d4-81c895988379", "pillage-the-village-viking-baby-bodysuit", "Pillage the Village — Viking Baby Bodysuit"],
  ["viking-baby", "9a662d2d-1e57-4570-b454-f7f678149a52", "pillage-the-village-viking-baby-t-shirt", "Pillage the Village — Viking Baby T-Shirt"],
  ["viking-boy", "60dcfcf3-febe-4450-9e7d-3205f85aee21", "pillage-the-village-viking-boy-toddler-t-shirt", "Pillage the Village — Viking Boy Toddler T-Shirt"],
  ["viking-certificate", "2824a296-138e-46cf-803d-8fecfdba2086", "honorary-viking-certificate-by-decree-of-odin", "Honorary Viking Certificate — By Decree of Odin"],
  ["viking-girl", "58b09bfa-f815-4562-9149-65c8e7ebf129", "pillage-the-village-viking-girl-toddler-t-shirt", "Pillage the Village — Viking Girl Toddler T-Shirt"],
  ["yggdrasil", "92a7fc65-3048-48a9-9239-3d2cd68edeb9", "yggdrasil-root-and-crown-t-shirt", "Yggdrasil — Root and Crown T-Shirt"],
  ["yggdrasil", "b8c449c1-77f8-4051-8915-90b1033f9906", "yggdrasil-root-and-crown-mug", "Yggdrasil — Root and Crown Mug"],
];
export const verifiedOffers = listings.map(([designId,offerId,slug,title])=>({
  designId,offerId,title,url:storefront+'/products/'+slug,
  checkedAt:'2026-12-27',provider:'Fourthwall',status:'verified-live'
}));
export function offersForDesign(id, offers=verifiedOffers) {
 return offers.filter(offer => {
  if (offer.designId!==id || offer.provider!=='Fourthwall' || offer.status!=='verified-live' || !offer.offerId || !offer.title || !offer.checkedAt) return false;
  try { const url=new URL(offer.url); return url.origin===storefront && !url.username && !url.password && /^\/products\/[a-z0-9-]+$/.test(url.pathname) && !url.search && !url.hash; }
  catch { return false; }
 });
}
// Keep artwork on file when the last matching listing is hidden.
export const designs = artwork.filter(design=>offersForDesign(design.id).length);
export function designsInCollection(collection) {
 return collection==='All designs'?designs:designs.filter(d=>d.collections.includes(collection));
}
