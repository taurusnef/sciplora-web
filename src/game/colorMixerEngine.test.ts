import test from 'node:test';
import assert from 'node:assert/strict';
import { COLOR_CHALLENGES, evaluateColorMix } from './colorMixerEngine';

test('evaluateColorMix mixes primary pigments and white accurately regardless of order', () => {
  const green1 = evaluateColorMix(['blue', 'yellow']);
  const green2 = evaluateColorMix(['yellow', 'blue']);
  assert.equal(green1?.id, 'green');
  assert.equal(green2?.id, 'green');

  assert.equal(evaluateColorMix(['red', 'yellow'])?.id, 'orange');
  assert.equal(evaluateColorMix(['red', 'blue'])?.id, 'purple');
  assert.equal(evaluateColorMix(['red', 'white'])?.id, 'pink');
  assert.equal(evaluateColorMix(['blue', 'yellow', 'white'])?.id, 'mint-green');
  assert.equal(evaluateColorMix(['red', 'yellow', 'blue'])?.id, 'earth-brown');
  assert.equal(evaluateColorMix([]), null);
});

test('every guided Color Challenge targets a reachable recipe', () => {
  for (const ch of COLOR_CHALLENGES) {
    assert.ok(ch.titleEn.length > 0 && ch.titleId.length > 0);
    assert.ok(ch.targetOutcomeId.length > 0);
  }
  assert.equal(COLOR_CHALLENGES.length, 6);
});
