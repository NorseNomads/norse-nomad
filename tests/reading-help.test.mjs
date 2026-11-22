import test from 'node:test';
import assert from 'node:assert/strict';
import {addReadingHelp,withReadingHelp} from '../src/reading-help.js';
import {articles} from '../src/content.js';

test('pronunciation and meaning appear only once for aliases in an article',()=>{
 const a=withReadingHelp({sections:[['One','Jörmungandr meets Thor.'],['Two','Jormungandr appears again.']]});
 assert.match(a.sections[0][1],/Jörmungandr \(YOUR-moon-gand; the World Serpent\)/);
 assert.equal(a.sections[1][1],'Jormungandr appears again.');
 const b=withReadingHelp({sections:[['One','Jörmungandr meets Thor.']]});
 assert.match(b.sections[0][1],/YOUR-moon-gand/);
});

test('reading aids keep useful terms and respect word boundaries and explanations',()=>{
 assert.equal(addReadingHelp('microcosmology'), 'microcosmology');
 assert.equal(addReadingHelp('Cosmology is the study of the universe.'),'Cosmology is the study of the universe.');
 assert.match(addReadingHelp('Explore material culture.'),/material culture \(the physical things/);
 assert.equal(addReadingHelp('Týr (TEER) meets Thor.'),'Týr (TEER) meets Thor.');
 assert.equal(addReadingHelp('The Prose Edda explains a story.'),'The Prose Edda explains a story.');
 assert.equal(addReadingHelp('Archaeology—the study of objects from the past—helps us.'),'Archaeology—the study of objects from the past—helps us.');
 assert.equal(addReadingHelp('These warriors are called the einherjar.'),'These warriors are called the einherjar (ayn-HAIR-yar).');
});

test('the two rewritten features keep their depth, paragraphs and source links',()=>{
 for(const slug of ['odin-wanderer-king-seeker','fenrir-the-great-wolf']){
  const a=articles.find(a=>a.slug===slug);
  assert.ok(a.sections.map(s=>s[1]).join(' ').split(/\s+/).length>=2000,slug);
  assert.ok(a.sections.every(s=>s[1].includes('\n\n')),slug);
  assert.ok(a.sourceLinks.length>=2,slug);
  assert.ok(!a.summary.includes('minute read'),slug);
 }
});

