import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createGameWorld,
  startGameWorld,
  stepGameWorld,
  type InputSnapshot,
} from './engine';

const IDLE_INPUT: InputSnapshot = {
  left: false,
  right: false,
  jumpHeld: false,
  jumpJustPressed: false,
  jumpJustReleased: false,
};

test('world survives 5 seconds without input and stays on ground', () => {
  let world = startGameWorld(createGameWorld());
  for (let i = 0; i < 300; i++) {
    world = stepGameWorld(world, 1 / 60, IDLE_INPUT);
  }
  assert.equal(world.phase, 'playing');
  assert.equal(world.hp, 3);
  assert.equal(world.player.onGround, true);
});

test('player can jump and move horizontally with coyote time', () => {
  let world = startGameWorld(createGameWorld());
  const startY = world.player.y;
  world = stepGameWorld(world, 1 / 60, {
    ...IDLE_INPUT,
    right: true,
    jumpHeld: true,
    jumpJustPressed: true,
  });
  assert.ok(world.player.vy < 0);
  world = stepGameWorld(world, 1 / 60, {
    ...IDLE_INPUT,
    right: true,
    jumpHeld: true,
  });
  assert.ok(world.player.y < startY);
  assert.ok(world.player.vx > 0);
});

test('collecting star and prism updates score and bestScore', () => {
  let world = startGameWorld(createGameWorld(50));
  const star = world.collectibles.find((c) => c.kind === 'star')!;
  const prism = world.collectibles.find((c) => c.kind === 'prism')!;

  world.player.x = star.x - world.player.w / 2;
  world.player.y = star.y - world.player.h / 2;
  world = stepGameWorld(world, 1 / 60, IDLE_INPUT);
  assert.equal(world.score, 100);
  assert.equal(world.bestScore, 100);
  assert.equal(world.starsCollected, 1);

  world.player.x = prism.x - world.player.w / 2;
  world.player.y = prism.y - world.player.h / 2;
  world = stepGameWorld(world, 1 / 60, IDLE_INPUT);
  assert.equal(world.score, 350);
});

test('bubble shield absorbs hazard collision without losing HP', () => {
  let world = startGameWorld(createGameWorld());
  world.player.invulnTimer = 0;
  world.player.shieldTimer = 4.0;
  const hazard = world.hazards[0];
  world.player.x = hazard.x - world.player.w / 2;
  world.player.y = hazard.y - world.player.h / 2;

  world = stepGameWorld(world, 1 / 60, IDLE_INPUT);
  assert.equal(world.hp, 3);
  assert.equal(world.player.shieldTimer, 0);
});

test('hazards reduce HP when unshielded and trigger defeat at 0 HP', () => {
  let world = startGameWorld(createGameWorld());
  world.hp = 1;
  world.player.invulnTimer = 0;
  const hazard = world.hazards[0];
  world.player.x = hazard.x - world.player.w / 2;
  world.player.y = hazard.y - world.player.h / 2;

  world = stepGameWorld(world, 1 / 60, IDLE_INPUT);
  assert.equal(world.hp, 0);
  assert.equal(world.phase, 'gameover');
  assert.equal(world.outcome, 'defeat');
});

test('completing stage 2 triggers victory outcome', () => {
  let world = startGameWorld(createGameWorld());
  world.level = 2;
  // Collect all but last collectible
  for (let i = 0; i < world.collectibles.length - 1; i++) {
    world.collectibles[i].collected = true;
    world.starsCollected += 1;
  }
  const last = world.collectibles[world.collectibles.length - 1];
  world.player.x = last.x - world.player.w / 2;
  world.player.y = last.y - world.player.h / 2;

  world = stepGameWorld(world, 1 / 60, IDLE_INPUT);
  assert.equal(world.phase, 'gameover');
  assert.equal(world.outcome, 'victory');
});
