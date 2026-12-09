// Geir T. Zoëga, A Concise Dictionary of Old Icelandic (1910).
export const tidyWord = s => s.normalize('NFC').toLowerCase().trim().replace(/\s+/g, ' ');
export const foldWord = s => tidyWord(s).replace(/ð/g,'d').replace(/þ/g,'th').replace(/æ/g,'ae')
  .replace(/œ/g,'oe').replace(/ø/g,'o').normalize('NFD').replace(/\p{M}/gu,'');
const searchText = s => tidyWord(s).replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
function glosses(lines) {
  return lines.flatMap(line => line.replace(/\([^()]*\)/g,' ').replace(/\b\d+[.)]\s*/g,' ').split(/[,;.:]/u).map(searchText)).filter(Boolean);
}
export function makeDictionary(rows) {
  return rows.filter(row => typeof row.word === 'string' && row.definitions?.length)
    .map(({word, definitions}) => ({
      word, definitions, key: searchText(word), folded: foldWord(searchText(word)),
      glosses: glosses(definitions),
      full: ' ' + searchText(definitions.join(' ')) + ' ',
    }));
}
const commonHeadwords = new Map([['mother','móðir'],['father','faðir'],['horse','hestr'],['raven','hrafn']]);
export function searchDictionary(dictionary, mode, raw) {
  const key = searchText(raw);
  if (!key || key.length > 120) return [];
  const fold = foldWord(key);
  const hits = [];
  for (const row of dictionary) {
    let rank = Infinity;
    if (mode === 'on') {
      if (row.key === key) rank = 0;
      else if (row.folded === fold) rank = 1;
      else if (key.length > 1 && row.key.startsWith(key)) rank = 2;
      else if (fold.length > 1 && row.folded.startsWith(fold)) rank = 3;
    } else if (key.length > 1) {
      if (row.glosses.includes(key)) rank = 0;
      else if (row.glosses.includes('to ' + key)) rank = 1;
      else if (row.glosses.some(gloss => gloss === 'a ' + key || gloss === 'the ' + key)) rank = 2;
      else if (row.full.includes(' ' + key + ' ')) rank = 3;
    }
    if (mode === 'en' && rank < Infinity && row.key === commonHeadwords.get(key)) rank = -1;
    if (rank !== Infinity) hits.push({word: row.word, definitions: row.definitions, rank});
  }
  return hits.sort((a,b) => a.rank - b.rank || a.word.length - b.word.length || a.word.localeCompare(b.word, 'is'));
}
