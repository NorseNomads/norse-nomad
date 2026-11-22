// English reading aids, not reconstructed Old Norse pronunciations.
// Name guide: https://usborne.com/media/usborne/files/quicklinks-library/extracts/norse-myths-pronunciation.pdf
// Keep the original terms. Explain each only on its first appearance in an article.
export const readingTerms = [
 {words:['Fenrir'],say:'FEN-rir'},
 {words:['Jörmungandr','Jormungandr','Jǫrmungandr'],say:'YOUR-moon-gand',meaning:'the World Serpent'},
 {words:['Yggdrasil','Yggdrasill'],say:'EEG-dras-il',meaning:'the world tree'},
 {words:['Mjölnir','Mjollnir'],say:'MEE-ol-neer',meaning:'Thor’s hammer'},
 {words:['Ragnarök','Ragnarok'],say:'RAG-na-rok',meaning:'the destruction and final battle of the gods'},
 {words:['Týr'],say:'TEER'},
 {words:['Freyja'],say:'FRAY-uh'},
 {words:['Freyr'],say:'FRAYR'},
 {words:['Mímir'],say:'MEE-meer'},
 {words:['Bifröst'],say:'BEE-frost'},
 {words:['Jötunheimr','Jötunheim'],say:'YOUR-tun-haym',meaning:'a home of the jötnar'},
 {words:['Sleipnir'],say:'SLAYP-neer'},
 {words:['Víðarr'],say:'VEE-dar'},
 {words:['Ymir'],say:'EE-meer'},
 {words:['Heimdall'],say:'HAYM-dahl'},
 {words:['Æsir'],meaning:'one of the families of Norse gods'},
 {words:['Vanir'],meaning:'the family of gods that includes Freyja, Freyr, and Njörðr'},
 {words:['jötnar'],meaning:'beings often called giants; not all are huge or enemies of the gods'},
 {words:['jötunn'],meaning:'one of the beings often called giants'},
 {words:['cosmology'],meaning:'ideas about how the universe began and how it is arranged'},
 {words:['divination'],meaning:'trying to learn about the future or hidden things through signs or rituals'},
 {words:['material culture'],meaning:'the physical things people make and use, such as tools, clothing, and houses'},
 {words:['seiðr'],meaning:'a form of magic described in Norse stories'},
 {words:['völva'],meaning:'a woman believed to see the future and perform magic'},
 {words:['völur'],meaning:'women believed to see the future and perform magic'},
 {words:['skaldic poetry','skaldic verse'],meaning:'poetry made by Norse poets called skalds, often for rulers'},
 {words:['kennings'],meaning:'poetic descriptions that stand for something else, such as “whale-road” for the sea'},
 {words:['kenning'],meaning:'a poetic description that stands for something else'},
 {words:['alliteration'],meaning:'repeating the same starting sound in nearby words'},
 {words:['meter'],meaning:'the pattern of beats in a poem'},
 {words:['transliteration'],meaning:'changing letters from one writing system to another without translating the words'},
 {words:['recombination'],meaning:'the mixing of DNA passed down from parents'},
 {words:['autosomal DNA'],meaning:'DNA from most of your chromosomes, inherited from both parents'},
 {words:['genome'],meaning:'a person’s complete set of DNA'},
 {words:['haplogroup'],meaning:'a group of related DNA lines that share changes inherited from a distant ancestor'},
 {words:['mitochondrial DNA'],meaning:'DNA usually passed from a mother to her children'},
 {words:['onomastics'],meaning:'the study of names'},
 {words:['revenants','revenant'],meaning:'dead people who return to trouble the living'},
 {words:['clinker-built'],meaning:'built with overlapping wooden planks'},
 {words:['knarrs'],meaning:'broad Norse cargo ships'},
 {words:['knarr'],meaning:'a broad Norse cargo ship'},
 {words:['hacksilver'],meaning:'pieces of silver valued by weight'},
 {words:['dirhams'],meaning:'silver coins from the Islamic world'},
 {words:['grave goods'],meaning:'objects placed in a grave with the dead'},
 {words:['outlawry'],meaning:'being placed outside the protection of the law'},
 {words:['fosterage'],meaning:'raising a child in another household'},
 {words:['einherjar'],say:'ayn-HAIR-yar',meaning:'the dead warriors gathered in Valhalla'},
 {words:['archaeology'],meaning:'the study of the past through objects, buildings, and other remains'},
 {words:['inscriptions'],meaning:'writing carved or placed on an object'},
 {words:['prose'],meaning:'writing in ordinary sentences rather than verse'}
];
const escaped=s=>s.replace(/[.*+?^$\{\}()|[\]\\]/g,'\\$&');
const byWord=new Map(readingTerms.flatMap(term=>term.words.map(word=>[word.toLocaleLowerCase(),term])));
const pattern=new RegExp('(?<![\\p{L}])('+[...byWord.keys()].sort((a,b)=>b.length-a.length).map(escaped).join('|')+')(?![\\p{L}])','giu');
export function addReadingHelp(text,seen=new Set()){
 if(typeof text!=='string')return text;
 return text.replace(pattern,(word,_,offset)=>{
  const entry=byWord.get(word.toLocaleLowerCase());
  if(word.toLowerCase()==='prose'&&/^\s+Edda\b/.test(text.slice(offset+word.length)))return word;
  if(seen.has(entry))return word;
  seen.add(entry);
  const following=text.slice(offset+word.length);
  // Leave existing immediate explanations in place.
  if(/^\s*\(/.test(following))return word;
  const explained=/^\s*(?:[,—–]\s*(?:a|an|the|one)\b|(?:is|are|means|refers? to)\s+(?:a|an|the|writing|trying|ideas|DNA|people|women|beings)\b)/i.test(following)
   ||/\b(?:is|are)\s+(?:called|known as)\s+(?:the\s+)?$/i.test(text.slice(0,offset));
  if(!entry.say&&explained)return word;
  const explanation=[entry.say,explained?null:entry.meaning].filter(Boolean).join('; ');
  return word+' ('+explanation+')';
 });
}
export function withReadingHelp(article){
 const seen=new Set();
 return {...article,sections:article.sections.map(([heading,text])=>[heading,addReadingHelp(text,seen)])};
}

