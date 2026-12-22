import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WORD_BUILDER_WORDS,
  WORD_BUILDER_LEVEL_2_SYLLABLES,
  WORD_BUILDER_VOWELS,
  getWordBuilderSyllableChoices,
  getWordBuilderWordChoices,
} from './wordBuilderWords';

test('word builder starts with all twelve correctly divided Indonesian words', () => {
  assert.equal(WORD_BUILDER_WORDS.length, 12);
  assert.deepEqual(WORD_BUILDER_VOWELS, ['A', 'I', 'U', 'E', 'O']);

  for (const item of WORD_BUILDER_WORDS) {
    assert.equal(item.syllables.join(''), item.word, `${item.word} syllables should form the word`);
    assert.ok(item.illustration, `${item.word} should have an illustration`);
    assert.ok(item.illustrationAltId, `${item.word} should have Indonesian alt text`);
    assert.ok(item.pronunciation.includes(item.word.toLowerCase()));
  }
});

test('level five word choices contain one answer and two different distractors', () => {
  for (const [index, item] of WORD_BUILDER_WORDS.entries()) {
    const choices = getWordBuilderWordChoices(item, index);
    assert.equal(choices.length, 3);
    assert.equal(new Set(choices.map((choice) => choice.id)).size, 3);
    assert.ok(choices.some((choice) => choice.id === item.id));
  }
});

test('level two practises all five vowels in three consonant families', () => {
  assert.deepEqual(WORD_BUILDER_LEVEL_2_SYLLABLES, [
    'BA', 'BI', 'BU', 'BE', 'BO',
    'LA', 'LI', 'LU', 'LE', 'LO',
    'MA', 'MI', 'MU', 'ME', 'MO',
  ]);
});

test('syllable banks include the answer and requested distractors, including repeated syllables', () => {
  const repeated = WORD_BUILDER_WORDS.find((item) => item.id === 'gigi');
  assert.ok(repeated);
  const choices = getWordBuilderSyllableChoices(repeated, 4, 4);
  assert.equal(choices.length, 5);
  assert.ok(choices.includes('GI'));
  assert.equal(new Set(choices).size, choices.length);
});
