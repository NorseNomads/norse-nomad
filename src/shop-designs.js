export const designTitle = 'Shop by Design';
export const designDescription = 'Choose a Norse Nomad illustration and see it on shirts, mugs, prints and more. Browse original artwork inspired by the myths of the North.';
export const designFilters = ['All designs', 'New designs', 'Certificates', 'Iron & beasts', 'Myth', 'Emblems', 'Humor'];
// Keep the stable design id independent of titles and product listing ids.
const entries = [
 ['see-you-in-valhalla','11-see-you-in-valhalla','See You in Valhalla',['Iron & beasts','Myth'],'Gold lettering above two ravens and a Viking helmet, sword and axes framed by Norse knotwork.'],
 ['still-heathen','08-still-heathen','Still Heathen',['Iron & beasts'],'A bearded warrior in an iron helmet with crossed axes and the words Still Heathen.'],
 ['fenrir-breaks-free','04-fenrir-breaks-free','Fenrir Breaks Free',['Iron & beasts','Myth'],'A dark wolf breaking through his chains under a red eclipse.'],
 ['the-last-longship','10-the-last-longship','The Last Longship',['Iron & beasts','Myth'],'A huge sea serpent rises behind a longship with a red sail.'],
 ['one-eye-on-midgard','06-one-eye-on-midgard','One Eye on Midgard',['Myth'],'A cloaked Odin below a raven and above green aurora lights.'],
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
  ["blue-silver-mjolnir","00c4cccc-ac9e-4a56-a980-f411c557d636","mjolnir-t-shirt-blue-and-silver-thor-hammer","Mjolnir T-Shirt — Blue and Silver Thor Hammer","T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/8a744a9e-d417-4d37-befb-635d2c936dfe.webp","2026-12-31"],
  ["blue-silver-mjolnir","25ff76f8-a034-44eb-b39b-540fb88bd9f5","mjolnir-blue-and-silver-mouse-pad","Mjolnir — Blue and Silver Mouse Pad","Mouse pad","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/36658225-8a96-4acc-873d-9b57452365a0.webp","2026-12-31"],
  ["blue-silver-mjolnir","838be898-fcfd-43f5-8151-4f38634ef4fc","mjolnir-black-mug-silver-and-blue","Mjolnir Black Mug — Silver and Blue","Mug","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/93e5f29b-4446-4564-91e6-7c55b9f71667.webp","2026-12-31"],
  ["cosmic-lighthouse","4c9b78b0-fa08-4f49-9195-37b340ad009a","cosmic-horror-lighthouse-poster-stormy-ocean-art","Cosmic Horror Lighthouse Poster — Stormy Ocean Art","Poster","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/1da69de5-bb7d-42ef-a4b2-8a5b568d1c14.webp","2026-12-31"],
  ["fenrir-breaks-free","61044e0f-e7dc-4441-a161-6a78ebee52ed","fenrir-breaks-free-mug","Fenrir Breaks Free Mug","Mug","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/01e62ace-e5e3-40a4-9e10-91b79656a194.webp","2026-12-31"],
  ["huginn-and-muninn","eb9b8a4f-3abd-4c84-ba78-fbff8ae870e6","huginn-and-muninn-raven-moon-t-shirt","Huginn and Muninn Raven Moon T-Shirt","T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/ba656833-1ccc-4934-8844-7d10dfab764d.webp","2026-12-31"],
  ["norse-nomad-logo","9d2c6c9a-bb8d-49f1-98cc-1c6f2cc818e3","mjolnir-mug-blue-and-silver-thor-hammer","Mjolnir Mug — Blue and Silver Thor Hammer","Mug","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/f93ed212-8930-45e3-b34b-3c0300f6de24.webp","2026-12-31"],
  ["one-eye-on-midgard","9f2301ad-a9d2-4449-b8e5-31affc18176d","one-eye-on-midgard-mug","One Eye on Midgard Mug","Mug","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/67ef9e50-fd62-4fa3-80ba-8038c35fbb28.webp","2026-12-31"],
  ["ravens-of-allfather","24762e03-8857-4b4e-8f05-7f9f6bfa337e","ravens-of-the-allfather-mjoelnir-serpent-knotwork-t-shirt","Ravens of the Allfather — Mjölnir & Serpent Knotwork T-Shirt","T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/7b91c8d2-bca8-4f6a-b28e-a2065a76ec02.webp","2026-12-31"],
  ["shield-maiden-certificate","30966658-e40a-414d-9913-83c16a5dfb2d","honorary-shield-maiden-certificate-by-decree-of-odin","Honorary Shield-Maiden Certificate — By Decree of Odin","Certificate print","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/682a37c5-0436-4457-80c7-fea71cb5ee82.webp","2026-12-31"],
  ["silver-knotwork-mjolnir","5449bd07-0897-4a1d-854a-2e1d5be7231f","silver-knotwork-mjoelnir-thors-hammer-t-shirt","Silver Knotwork Mjölnir — Thor’s Hammer T-Shirt","T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/c91527c2-0759-4b9e-9d7a-9f7207232d2a.webp","2026-12-31"],
  ["skal-brother","2e543273-ffd2-487b-9de6-02393e3c81f5","skaal-brother-viking-t-shirt-with-beer-mugs-and-norse-ravens","Skål Brother Viking T-Shirt with Beer Mugs and Norse Ravens","T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/124d162a-4463-4ac1-bcb3-50bdaa16b801.webp","2026-12-31"],
  ["still-heathen","379be83f-02ef-4c9b-9700-356753ce2ef3","still-heathen-t-shirt","Still Heathen T-Shirt","T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/fb59814f-5a63-4d66-ae49-bff2f895e9aa.webp","2026-12-31"],
  ["still-heathen","bca08a72-ace2-4310-9f3f-ce97fff7bf39","still-heathen-mug","Still Heathen Mug","Mug","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/fbcf798e-4f11-415c-8833-35f75b9957e8.webp","2026-12-31"],
  ["the-last-longship","f7595a93-d22c-433b-8588-ad624218cc91","the-last-longship-mug","The Last Longship Mug","Mug","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/4a353628-34df-42bb-ac7f-d21fcec14a54.webp","2026-12-31"],
  ["viking-baby","03c7ef91-b2ab-4bb5-87d4-81c895988379","pillage-the-village-viking-baby-bodysuit","Pillage the Village — Viking Baby Bodysuit","Bodysuit","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/b11d3059-87d8-4644-b81a-d2467e943de5.webp","2026-12-31"],
  ["viking-baby","9a662d2d-1e57-4570-b454-f7f678149a52","pillage-the-village-viking-baby-t-shirt","Pillage the Village — Viking Baby T-Shirt","Baby T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/e69415cd-defc-4db6-ac5e-7e71f724162a.webp","2026-12-31"],
  ["viking-boy","60dcfcf3-febe-4450-9e7d-3205f85aee21","pillage-the-village-viking-boy-toddler-t-shirt","Pillage the Village — Viking Boy Toddler T-Shirt","Toddler T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/28e3135d-341b-48eb-a41e-c6eeee5ef255.webp","2026-12-31"],
  ["viking-certificate","2824a296-138e-46cf-803d-8fecfdba2086","honorary-viking-certificate-by-decree-of-odin","Honorary Viking Certificate — By Decree of Odin","Certificate print","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/ace617c7-2280-44d8-9dca-e5a32574a49f.webp","2026-12-31"],
  ["viking-girl","58b09bfa-f815-4562-9149-65c8e7ebf129","pillage-the-village-viking-girl-toddler-t-shirt","Pillage the Village — Viking Girl Toddler T-Shirt","Toddler T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/5ef1895f-40af-4aae-a04a-30e1038e0fc7.webp","2026-12-31"],
  ["see-you-in-valhalla","ac2f7e29-b77a-456b-8ad9-a233d6c715ac","see-you-in-valhalla-t-shirt","See You in Valhalla T-Shirt","T-shirt","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/5f408a12-c4d8-4b5e-bd32-809382e010b8.webp","2026-12-31"],
  ["see-you-in-valhalla","a603607e-c3e1-4ae3-8863-dba671888ad5","see-you-in-valhalla-hoodie","See You in Valhalla Hoodie","Hoodie","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/5c6952f0-88d3-49d2-8332-436be8caf5c1.webp","2026-12-31"],
  ["see-you-in-valhalla","f071f370-8d21-492d-abae-4aa062373bf8","see-you-in-valhalla-black-glossy-mug","See You in Valhalla Black Glossy Mug","Black mug","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/7b8e61e2-9f9d-4bf6-b30f-e2a98580b2e8.webp","2026-12-31"],
  ["see-you-in-valhalla","851c8b60-a6a4-4e43-8f5f-608c6ce1ed32","see-you-in-valhalla-white-glossy-mug","See You in Valhalla White Glossy Mug","White mug","https://cdn.fourthwall.com/customizations/sh_f7b96c2c-7d77-4e4d-9a03-b48d281185c7/75ee647d-36f8-43d0-84fc-b432466d10dd.webp","2026-12-31"],
];
export const verifiedOffers = listings.map(([designId,offerId,slug,title,kind,previewImage,checkedAt='2026-12-28'])=>({
  designId,offerId,title,kind,previewImage,url:storefront+'/products/'+slug,
  checkedAt,provider:'Fourthwall',status:'verified-live'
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
