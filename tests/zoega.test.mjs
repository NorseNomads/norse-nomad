import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {makeDictionary, searchDictionary} from '../src/zoega-search.js';

const require = createRequire(import.meta.url);
const dictionary = makeDictionary(require('old-icelandic-zoega/json/zoega-no-markup.json'));
test('Loads the historical dictionary and ranks core English glosses', () => {
  assert.ok(dictionary.length > 29000);
  for (const [term, headword] of [['Mother', 'móðir'], ['father', 'faðir'], ['raven','hrafn'], ['horse','hestr']]) {
    assert.ok(searchDictionary(dictionary,'en',term).slice(0,4).some(x => x.word === headword), term);
  }
  assert.equal(searchDictionary(dictionary,'en','Mother')[0].word,'móðir');
});
test('Searches inflection accents and unaccented Old Norse spellings', () => {
  assert.equal(searchDictionary(dictionary,'on','mo\u0301ðir')[0].word,'móðir');
  assert.equal(searchDictionary(dictionary,'on','modir')[0].word,'móðir');
  assert.ok(searchDictionary(dictionary,'on','sverð')[0].definitions.join(' ').includes('sword'));
});
test('Unknown and empty input cannot produce an invented translation', () => {
  assert.deepEqual(searchDictionary(dictionary,'en','zzzznotaword'),[]);
  assert.deepEqual(searchDictionary(dictionary,'on',''),[]);
});
