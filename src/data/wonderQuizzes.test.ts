import test from 'node:test';
import assert from 'node:assert/strict';
import { SCIPLORA_EPISODES } from './sciploraCatalog';
import {
  WONDER_QUIZZES,
  evaluateWonderQuizAnswer,
  getWonderQuizForEpisode,
} from './wonderQuizzes';

test('every SciPlora episode has a complete bilingual Wonder Quiz', () => {
  assert.equal(Object.keys(WONDER_QUIZZES).length, SCIPLORA_EPISODES.length);

  for (const ep of SCIPLORA_EPISODES) {
    const quiz = getWonderQuizForEpisode(ep.videoId);
    assert.ok(quiz, `Missing Wonder Quiz for episode ${ep.videoId}`);
    assert.ok(quiz.questionEn.trim().length > 5);
    assert.ok(quiz.questionId.trim().length > 5);
    assert.equal(quiz.choices.length, 3);
    assert.ok([0, 1, 2].includes(quiz.correctIndex));
    for (const choice of quiz.choices) {
      assert.ok(choice.emoji.trim().length > 0);
      assert.ok(choice.labelEn.trim().length > 0);
      assert.ok(choice.labelId.trim().length > 0);
    }
  }
});

test('evaluateWonderQuizAnswer validates right and wrong choices cleanly', () => {
  const quiz = getWonderQuizForEpisode('7HY22txAOaI');
  assert.ok(quiz);
  assert.equal(evaluateWonderQuizAnswer(quiz, quiz.correctIndex), true);
  assert.equal(evaluateWonderQuizAnswer(quiz, (quiz.correctIndex + 1) % 3), false);
});
