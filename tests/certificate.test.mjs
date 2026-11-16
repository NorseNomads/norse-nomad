import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {certificateDetails} from '../src/certificate-model.js';

test('each title path selects an existing illustration and keeps its earned title', () => {
  for (const [gender, title, image] of [
    ['female', 'HONORARY SHIELD-MAIDEN', 'shieldmaiden'],
    ['male', 'HONORARY VIKING', 'viking'],
    ['other', 'HONORARY NORSE NOMAD', 'viking'],
  ]) {
    const result = certificateDetails({name:'  Erin  ', gender}, 'wisdom');
    assert.equal(result.title, title);
    assert.equal(result.image, `/images/certificates/${image}.webp`);
    assert.ok(existsSync(new URL(`../public${result.image}`, import.meta.url)));
    assert.equal(result.name, 'Erin');
    assert.equal(result.virtue, 'WISDOM');
  }
});
test('earned virtues remain personalized instead of the example COURAGE text', () => {
  for (const rank of ['honor','wisdom','truth','courage']) {
    assert.equal(certificateDetails({name:'Þóra',gender:'female'}, rank).virtue, rank.toUpperCase());
  }
  assert.equal(certificateDetails({}, 'unknown').name, 'The Nameless Traveler');
  assert.equal(certificateDetails({}, 'unknown').virtue, 'COURAGE');
  assert.equal(certificateDetails({name:'<script>Example</script>'}, 'truth').name, '<script>Example</script>');
});
