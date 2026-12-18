import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PUZZLE_LEVELS,
  createPuzzleLevel,
  evaluatePuzzleFlow,
  getTilePorts,
  requestPuzzleHint,
  rotatePuzzleTile,
} from './puzzleEngine';

test('all puzzle levels start unsolved and become solved with all stars lit under solutionRotations', () => {
  for (let i = 0; i < PUZZLE_LEVELS.length; i++) {
    const initial = createPuzzleLevel(i);
    assert.equal(initial.solved, false, `Level ${i + 1} should not start solved`);

    const solvedState = evaluatePuzzleFlow({
      ...initial,
      moves: initial.level.parMoves,
      tiles: initial.tiles.map((tile, idx) => ({
        ...tile,
        rotation: initial.level.solutionRotations[idx],
      })),
    });

    assert.equal(solvedState.solved, true, `Level ${i + 1} (${initial.level.title}) should solve cleanly`);
    assert.equal(
      solvedState.starsLit,
      solvedState.starsTotal,
      `Level ${i + 1} should light all ${solvedState.starsTotal} stars along the solution`
    );
    assert.equal(solvedState.earnedRating, 3, `Level ${i + 1} should earn 3 stars at par moves`);
  }
});

test('rotatePuzzleTile rotates unlocked tiles, increments moves, and ignores locked tiles', () => {
  const state = createPuzzleLevel(0);
  const sourceIdx = state.tiles.findIndex((t) => t.kind === 'source');
  const afterLocked = rotatePuzzleTile(state, sourceIdx);
  assert.equal(afterLocked.moves, 0);

  const unlockedIdx = state.tiles.findIndex((t) => !t.locked);
  const beforeRot = state.tiles[unlockedIdx].rotation;
  const afterRotate = rotatePuzzleTile(state, unlockedIdx);
  assert.equal(afterRotate.moves, 1);
  assert.equal(afterRotate.tiles[unlockedIdx].rotation, (beforeRot + 1) % 4);
});

test('getTilePorts maps pipe openings accurately across rotations', () => {
  assert.deepEqual(getTilePorts('straight', 0), ['N', 'S']);
  assert.deepEqual(getTilePorts('straight', 1), ['E', 'W']);
  assert.deepEqual(getTilePorts('corner', 0), ['N', 'E']);
  assert.deepEqual(getTilePorts('corner', 2), ['S', 'W']);
  assert.deepEqual(getTilePorts('tee', 3), ['W', 'N', 'E']);
});

test('requestPuzzleHint identifies a misaligned tile until fixed', () => {
  const state = createPuzzleLevel(0);
  const hinted = requestPuzzleHint(state);
  assert.ok(hinted.hintTileIndex !== null);
  const idx = hinted.hintTileIndex!;
  let cur = hinted;
  for (let step = 0; step < 4; step++) {
    if (cur.tiles[idx].rotation === cur.level.solutionRotations[idx]) break;
    cur = rotatePuzzleTile(cur, idx);
  }
  assert.equal(cur.tiles[idx].rotation, cur.level.solutionRotations[idx]);
});
