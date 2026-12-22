import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_EXPLORER_PROFILES,
  SCIPLORA_BADGES,
  addExplorerProfile,
  computeTotalGameStars,
  computeUnlockedBadges,
  createDefaultProfilesStore,
  createEmptyPassport,
  deleteExplorerProfile,
  getActiveExplorerProfile,
  recordColorChallengeSolve,
  recordLastWatchedEpisode,
  recordPuzzleSolve,
  recordQuizSolve,
  recordStarlightRun,
  recordWordBuilderLevelComplete,
  recordWordBuilderSessionComplete,
  recordWordBuilderWordComplete,
  renameExplorerProfile,
  switchExplorerProfile,
  toggleWatchedEpisode,
  updateActiveProfilePassport,
} from './discoveryPassport';

test('passport tracks watched episodes, wonder quizzes, and unlocks episode/quiz badges', () => {
  let state = createEmptyPassport();
  assert.equal(computeUnlockedBadges(state).size, 0);

  state = toggleWatchedEpisode(state, '7HY22txAOaI', true);
  assert.equal(state.watchedVideoIds.length, 1);
  assert.ok(computeUnlockedBadges(state).has('curious-viewer'));

  // Force watched avoids duplicate toggle removal
  state = toggleWatchedEpisode(state, '7HY22txAOaI', true);
  assert.equal(state.watchedVideoIds.length, 1);

  for (const id of ['ep2', 'ep3', 'ep4', 'ep5']) {
    state = toggleWatchedEpisode(state, id, true);
  }
  assert.ok(computeUnlockedBadges(state).has('science-binge'));

  state = recordQuizSolve(state, '7HY22txAOaI');
  assert.ok(computeUnlockedBadges(state).has('quiz-rookie'));

  for (const qId of ['I0DbgSHS4is', 'BPLIBtu95Ac', 'oanyA_CmKZk', 'S3TfPGEFk0c']) {
    state = recordQuizSolve(state, qId);
  }
  assert.ok(computeUnlockedBadges(state).has('quiz-whiz'));
});

test('resume learning remembers the most recently selected episode', () => {
  let state = createEmptyPassport();

  state = recordLastWatchedEpisode(state, 'I0DbgSHS4is');
  assert.equal(state.lastWatchedVideoId, 'I0DbgSHS4is');
  assert.deepEqual(state.watchedVideoIds, ['I0DbgSHS4is']);

  state = recordLastWatchedEpisode(state, 'I0DbgSHS4is');
  assert.equal(state.watchedVideoIds.length, 1);

  state = recordLastWatchedEpisode(state, '7HY22txAOaI');
  assert.equal(state.lastWatchedVideoId, '7HY22txAOaI');
  assert.deepEqual(state.watchedVideoIds, ['I0DbgSHS4is', '7HY22txAOaI']);
});

test('passport aggregates game + quiz stars and unlocks Starlight, Puzzle, and Color badges', () => {
  let state = createEmptyPassport();
  state = recordStarlightRun(state, 450, 1, false);
  state = recordPuzzleSolve(state, 'rainbow-refraction', 3);
  state = recordPuzzleSolve(state, 'seed-hydration', 3);
  state = recordPuzzleSolve(state, 'storm-circuit', 3);
  state = recordPuzzleSolve(state, 'color-mixer', 2);
  state = recordColorChallengeSolve(state, 'leaf-green');
  state = recordQuizSolve(state, '7HY22txAOaI');

  const unlocked = computeUnlockedBadges(state);
  assert.ok(unlocked.has('starlight-finder'));
  assert.ok(!unlocked.has('starlight-hero'));
  assert.ok(unlocked.has('puzzle-spark'));
  assert.ok(unlocked.has('puzzle-master'));
  assert.ok(unlocked.has('color-starter'));
  assert.ok(unlocked.has('quiz-rookie'));
  assert.equal(unlocked.size, 5);

  // Starlight(2) + Puzzle(11) + Color(1) + Quiz(1) = 15 stars
  assert.equal(computeTotalGameStars(state), 15);
  assert.equal(SCIPLORA_BADGES.length, 12);
});

test('word builder progress records levels, words, sessions, stars, and reading badges', () => {
  let state = createEmptyPassport();
  state = recordWordBuilderLevelComplete(state, 3);
  state = recordWordBuilderLevelComplete(state, 1);
  state = recordWordBuilderLevelComplete(state, 3);
  state = recordWordBuilderLevelComplete(state, 8);
  state = recordWordBuilderWordComplete(state, 'bola');
  state = recordWordBuilderWordComplete(state, 'bola');
  state = recordWordBuilderWordComplete(state, 'not-a-word');
  state = recordWordBuilderSessionComplete(state);

  assert.deepEqual(state.wordBuilderLevelsCompleted, [1, 3]);
  assert.deepEqual(state.wordBuilderWordsCompleted, ['bola']);
  assert.equal(state.wordBuilderSessionsCompleted, 1);
  assert.ok(computeUnlockedBadges(state).has('word-builder-starter'));
  assert.ok(!computeUnlockedBadges(state).has('word-builder-reader'));
  assert.equal(computeTotalGameStars(state), 3);

  for (const word of ['buku', 'mata', 'sapi', 'topi', 'kaki', 'gigi', 'kuda', 'roti', 'pipi', 'susu', 'dasi']) {
    state = recordWordBuilderWordComplete(state, word);
  }
  assert.ok(computeUnlockedBadges(state).has('word-builder-reader'));
});

test('explorer profiles store isolates sibling progress and enforces limits', () => {
  let store = createDefaultProfilesStore(createEmptyPassport(), 'Phoebe Jr');
  assert.equal(store.profiles.length, 1);

  store = updateActiveProfilePassport(store, (prev) => recordQuizSolve(prev, '7HY22txAOaI'));
  assert.equal(getActiveExplorerProfile(store).passport.quizSolvedIds.length, 1);

  // Adding a second sibling profile switches cleanly to isolated empty passport
  store = addExplorerProfile(store, 'Lio', '🐼');
  assert.equal(store.profiles.length, 2);
  const lio = getActiveExplorerProfile(store);
  assert.equal(lio.name, 'Lio');
  assert.equal(lio.avatarEmoji, '🐼');
  assert.equal(lio.passport.quizSolvedIds.length, 0);

  // Rename and switch back
  store = renameExplorerProfile(store, lio.id, 'Lio Science', '🦁');
  assert.equal(getActiveExplorerProfile(store).name, 'Lio Science');
  store = switchExplorerProfile(store, 'explorer-1');
  assert.equal(getActiveExplorerProfile(store).passport.quizSolvedIds.length, 1);

  // Cannot delete last remaining profile, can delete extra profile
  store = deleteExplorerProfile(store, lio.id);
  assert.equal(store.profiles.length, 1);
  store = deleteExplorerProfile(store, 'explorer-1');
  assert.equal(store.profiles.length, 1);

  // Enforces MAX_EXPLORER_PROFILES
  for (let i = 0; i < 6; i++) {
    store = addExplorerProfile(store, `Kid ${i + 2}`, '🦊');
  }
  assert.equal(store.profiles.length, MAX_EXPLORER_PROFILES);
});
