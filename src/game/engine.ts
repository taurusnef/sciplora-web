export type GamePhase = 'title' | 'playing' | 'paused' | 'gameover';
export type GameOutcome = 'none' | 'victory' | 'defeat';

export type CollectibleKind = 'star' | 'prism' | 'bubble';
export type HazardPolicy = 'patroller' | 'zigzag' | 'bouncer';

export interface Platform {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Collectible {
  id: number;
  kind: CollectibleKind;
  x: number;
  y: number;
  r: number;
  collected: boolean;
  bobPhase: number;
  factText: string;
  factTextId: string;
}

export interface Hazard {
  id: number;
  policy: HazardPolicy;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  minX: number;
  maxX: number;
  baseY: number;
  phase: number;
}

export interface PlayerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  facing: 1 | -1;
  onGround: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;
  invulnTimer: number;
  shieldTimer: number;
  scaleX: number;
  scaleY: number;
  walkDistance: number;
}

export interface InputSnapshot {
  left: boolean;
  right: boolean;
  jumpHeld: boolean;
  jumpJustPressed: boolean;
  jumpJustReleased: boolean;
}

export interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export interface GameEvent {
  type: 'jump' | 'land' | 'collect' | 'hurt' | 'shield' | 'victory' | 'defeat';
  value?: number;
  factText?: string;
  factTextId?: string;
  x?: number;
  y?: number;
  color?: string;
}

export interface GameWorld {
  width: number;
  height: number;
  phase: GamePhase;
  outcome: GameOutcome;
  level: number;
  score: number;
  bestScore: number;
  starsCollected: number;
  starsTarget: number;
  hp: number;
  maxHp: number;
  elapsedTime: number;
  hitstopTimer: number;
  trauma: number;
  activeFact: string;
  activeFactId: string;
  factTimer: number;
  player: PlayerState;
  platforms: Platform[];
  collectibles: Collectible[];
  hazards: Hazard[];
  events: GameEvent[];
}

export const WORLD_WIDTH = 960;
export const WORLD_HEIGHT = 540;
export const GRAVITY = 1480;
export const MOVE_ACCEL = 2400;
export const MOVE_MAX_SPEED = 320;
export const JUMP_VELOCITY = -620;
export const COYOTE_TIME = 0.11;
export const JUMP_BUFFER_TIME = 0.12;

const SCIENCE_FACTS = [
  'Rainbows appear when sunlight bends inside tiny raindrops!',
  'Soap bubbles pull into spheres to hold air using the least surface.',
  'Air molecules scatter blue sunlight across the sky!',
  'Seeds wake up with water and stretch toward sunlight.',
  'The moon looks like it follows you because it is super far away!',
  'Honeybees turn flower nectar into sweet golden honey!',
  'Fish breathe dissolved oxygen from water using feathery gills.',
  'Gecko toes grip walls using millions of microscopic hairs!',
];

const SCIENCE_FACTS_ID = [
  'Pelangi muncul saat sinar matahari membelok di dalam tetes hujan kecil!',
  'Gelembung sabun berbentuk bulat agar bisa menahan udara dengan tegangan permukaan terkecil.',
  'Molekul udara menyebarkan cahaya biru matahari ke seluruh langit!',
  'Biji tanaman bangun saat terkena air dan tumbuh menuju sinar matahari.',
  'Bulan tampak mengikuti kita karena jaraknya sangat jauh dari Bumi!',
  'Lebah madu mengubah nektar bunga menjadi madu keemasan yang manis!',
  'Ikan menghirup oksigen terlarut dari air menggunakan insang berbulu halusnya.',
  'Jari cicak menempel di dinding memakai jutaan rambut mikroskopis!',
];

export function createInitialPlatforms(): Platform[] {
  return [
    { id: 1, x: 0, y: 478, w: 960, h: 62 },
    { id: 2, x: 90, y: 368, w: 190, h: 22 },
    { id: 3, x: 385, y: 325, w: 190, h: 22 },
    { id: 4, x: 680, y: 368, w: 190, h: 22 },
    { id: 5, x: 220, y: 215, w: 175, h: 22 },
    { id: 6, x: 565, y: 215, w: 175, h: 22 },
  ];
}

export function createLevelCollectibles(level: number): Collectible[] {
  const spots: Array<{ x: number; y: number; kind: CollectibleKind }> = [
    { x: 185, y: 325, kind: 'star' },
    { x: 480, y: 280, kind: 'prism' },
    { x: 775, y: 325, kind: 'star' },
    { x: 305, y: 170, kind: 'star' },
    { x: 650, y: 170, kind: 'bubble' },
    { x: 480, y: 430, kind: 'star' },
    { x: 250, y: 430, kind: 'star' },
    { x: 830, y: 430, kind: 'star' },
    { x: 480, y: 118, kind: 'prism' },
    { x: 720, y: 132, kind: 'star' },
  ];

  return spots.map((spot, idx) => ({
    id: level * 100 + idx + 1,
    kind: spot.kind,
    x: spot.x,
    y: spot.y,
    r: spot.kind === 'prism' ? 17 : 15,
    collected: false,
    bobPhase: idx * 0.7,
    factText: SCIENCE_FACTS[(idx + level) % SCIENCE_FACTS.length],
    factTextId: SCIENCE_FACTS_ID[(idx + level) % SCIENCE_FACTS_ID.length],
  }));
}

export function createLevelHazards(level: number): Hazard[] {
  const speedScale = 1 + (level - 1) * 0.16;
  const hazards: Hazard[] = [
    {
      id: 1,
      policy: 'patroller',
      x: 680,
      y: 454,
      vx: -95 * speedScale,
      vy: 0,
      r: 18,
      minX: 295,
      maxX: 890,
      baseY: 454,
      phase: 0,
    },
    {
      id: 2,
      policy: 'zigzag',
      x: 780,
      y: 230,
      vx: -115 * speedScale,
      vy: 0,
      r: 16,
      minX: 220,
      maxX: 850,
      baseY: 240,
      phase: 1.2,
    },
    {
      id: 3,
      policy: 'bouncer',
      x: 560,
      y: 260,
      vx: 105 * speedScale,
      vy: -140,
      r: 17,
      minX: 270,
      maxX: 880,
      baseY: 456,
      phase: 0.4,
    },
  ];

  if (level >= 2) {
    hazards.push({
      id: 4,
      policy: 'patroller',
      x: 420,
      y: 302,
      vx: 88 * speedScale,
      vy: 0,
      r: 16,
      minX: 395,
      maxX: 560,
      baseY: 302,
      phase: 2.1,
    });
  }

  return hazards;
}

export function createGameWorld(bestScore = 0, phase: GamePhase = 'title'): GameWorld {
  const platforms = createInitialPlatforms();
  const collectibles = createLevelCollectibles(1);
  const hazards = createLevelHazards(1);
  return {
    width: WORLD_WIDTH,
    height: WORLD_HEIGHT,
    phase,
    outcome: 'none',
    level: 1,
    score: 0,
    bestScore,
    starsCollected: 0,
    starsTarget: collectibles.length,
    hp: 3,
    maxHp: 3,
    elapsedTime: 0,
    hitstopTimer: 0,
    trauma: 0,
    activeFact: 'Help Phoebe collect Discovery Stars and Rainbow Prisms!',
    activeFactId: 'Bantu Phoebe mengumpulkan Bintang Penemuan dan Prisma Pelangi!',
    factTimer: 4,
    player: {
      x: 130,
      y: 424,
      vx: 0,
      vy: 0,
      w: 38,
      h: 50,
      facing: 1,
      onGround: true,
      coyoteTimer: COYOTE_TIME,
      jumpBufferTimer: 0,
      invulnTimer: 0,
      shieldTimer: 0,
      scaleX: 1,
      scaleY: 1,
      walkDistance: 0,
    },
    platforms,
    collectibles,
    hazards,
    events: [],
  };
}

export function startGameWorld(world: GameWorld): GameWorld {
  const fresh = createGameWorld(world.bestScore, 'playing');
  return fresh;
}

export function stepGameWorld(
  world: GameWorld,
  rawDt: number,
  input: InputSnapshot
): GameWorld {
  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  world.events = [];

  if (world.phase !== 'playing') {
    return world;
  }

  // Decay visual timers even during hitstop
  world.trauma = Math.max(0, world.trauma - dt * 1.8);
  world.factTimer = Math.max(0, world.factTimer - dt);

  if (world.hitstopTimer > 0) {
    world.hitstopTimer = Math.max(0, world.hitstopTimer - dt);
    return world;
  }

  world.elapsedTime += dt;
  const p = world.player;

  p.invulnTimer = Math.max(0, p.invulnTimer - dt);
  p.shieldTimer = Math.max(0, p.shieldTimer - dt);

  // Relax squash and stretch back toward 1.0
  const damp = 1 - Math.exp(-14 * dt);
  p.scaleX += (1 - p.scaleX) * damp;
  p.scaleY += (1 - p.scaleY) * damp;

  // Horizontal movement
  const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (moveDir !== 0) {
    p.facing = moveDir > 0 ? 1 : -1;
    p.vx += moveDir * MOVE_ACCEL * dt;
    if (p.vx > MOVE_MAX_SPEED) p.vx = MOVE_MAX_SPEED;
    if (p.vx < -MOVE_MAX_SPEED) p.vx = -MOVE_MAX_SPEED;
  } else {
    const friction = Math.exp(-16 * dt);
    p.vx *= friction;
    if (Math.abs(p.vx) < 4) p.vx = 0;
  }

  // Coyote time & jump buffer
  if (p.onGround) {
    p.coyoteTimer = COYOTE_TIME;
  } else {
    p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
  }

  if (input.jumpJustPressed) {
    p.jumpBufferTimer = JUMP_BUFFER_TIME;
  } else {
    p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);
  }

  if (p.jumpBufferTimer > 0 && p.coyoteTimer > 0) {
    p.vy = JUMP_VELOCITY;
    p.onGround = false;
    p.coyoteTimer = 0;
    p.jumpBufferTimer = 0;
    p.scaleX = 0.84;
    p.scaleY = 1.18;
    world.events.push({ type: 'jump', x: p.x + p.w / 2, y: p.y + p.h, color: '#F6C945' });
  }

  if (input.jumpJustReleased && p.vy < -140) {
    p.vy *= 0.48;
  }

  // Gravity
  p.vy = Math.min(980, p.vy + GRAVITY * dt);

  // Move X & clamp arena bounds
  p.x += p.vx * dt;
  if (p.x < 12) {
    p.x = 12;
    p.vx = 0;
  } else if (p.x + p.w > world.width - 12) {
    p.x = world.width - 12 - p.w;
    p.vx = 0;
  }
  if (p.onGround) {
    p.walkDistance += Math.abs(p.vx) * dt;
  }

  // Move Y & resolve one-way / solid platforms
  const prevBottom = p.y + p.h;
  const wasOnGround = p.onGround;
  p.y += p.vy * dt;
  p.onGround = false;

  for (const plat of world.platforms) {
    const overlapsX = p.x + p.w > plat.x + 6 && p.x < plat.x + plat.w - 6;
    if (!overlapsX) continue;
    const newBottom = p.y + p.h;
    if (p.vy >= 0 && prevBottom <= plat.y + 10 && newBottom >= plat.y) {
      p.y = plat.y - p.h;
      if (!wasOnGround && p.vy > 180) {
        p.scaleX = 1.22;
        p.scaleY = 0.78;
        world.events.push({ type: 'land', x: p.x + p.w / 2, y: plat.y, color: '#94A3B8' });
      }
      p.vy = 0;
      p.onGround = true;
      break;
    }
  }

  // Update hazards with 3 distinct policies
  for (const h of world.hazards) {
    h.phase += dt * 3.2;
    if (h.policy === 'patroller') {
      h.x += h.vx * dt;
      if (h.x - h.r <= h.minX) {
        h.x = h.minX + h.r;
        h.vx = Math.abs(h.vx);
      } else if (h.x + h.r >= h.maxX) {
        h.x = h.maxX - h.r;
        h.vx = -Math.abs(h.vx);
      }
    } else if (h.policy === 'zigzag') {
      h.x += h.vx * dt;
      h.y = h.baseY + Math.sin(h.phase) * 46;
      if (h.x - h.r <= h.minX) {
        h.x = h.minX + h.r;
        h.vx = Math.abs(h.vx);
      } else if (h.x + h.r >= h.maxX) {
        h.x = h.maxX - h.r;
        h.vx = -Math.abs(h.vx);
      }
    } else {
      // bouncer
      h.vy += 580 * dt;
      h.x += h.vx * dt;
      h.y += h.vy * dt;
      if (h.x - h.r <= h.minX) {
        h.x = h.minX + h.r;
        h.vx = Math.abs(h.vx);
      } else if (h.x + h.r >= h.maxX) {
        h.x = h.maxX - h.r;
        h.vx = -Math.abs(h.vx);
      }
      if (h.y + h.r >= 478) {
        h.y = 478 - h.r;
        h.vy = -340;
      }
    }
  }

  // Player center for collision checks
  const px = p.x + p.w / 2;
  const py = p.y + p.h / 2;

  // Check collectibles
  for (const item of world.collectibles) {
    if (item.collected) continue;
    item.bobPhase += dt * 3;
    const dx = px - item.x;
    const dy = py - item.y;
    const hitDist = item.r + 22;
    if (dx * dx + dy * dy <= hitDist * hitDist) {
      item.collected = true;
      world.starsCollected += 1;
      const points = item.kind === 'prism' ? 250 : item.kind === 'bubble' ? 150 : 100;
      world.score += points;
      if (world.score > world.bestScore) {
        world.bestScore = world.score;
      }
      if (item.kind === 'bubble') {
        p.shieldTimer = 5.0;
        world.events.push({
          type: 'shield',
          value: points,
          factText: item.factText,
          factTextId: item.factTextId,
          x: item.x,
          y: item.y,
          color: '#2DD4BF',
        });
      } else {
        world.events.push({
          type: 'collect',
          value: points,
          factText: item.factText,
          factTextId: item.factTextId,
          x: item.x,
          y: item.y,
          color: item.kind === 'prism' ? '#E91E63' : '#F6C945',
        });
      }
      world.activeFact = item.factText;
      world.activeFactId = item.factTextId;
      world.factTimer = 4.5;
    }
  }

  // Check level clear / victory
  if (world.starsCollected >= world.starsTarget) {
    if (world.level < 2) {
      world.level += 1;
      world.score += 300;
      if (world.score > world.bestScore) world.bestScore = world.score;
      const nextCollectibles = createLevelCollectibles(world.level);
      world.collectibles = nextCollectibles;
      world.starsCollected = 0;
      world.starsTarget = nextCollectibles.length;
      world.hazards = createLevelHazards(world.level);
      p.invulnTimer = 1.6;
      world.activeFact = 'Stage 2: Meteor Shower Lab! Collect all 10 discoveries!';
      world.activeFactId = 'Tahap 2: Lab Hujan Meteor! Kumpulkan 10 penemuan!';
      world.factTimer = 4.5;
      world.hitstopTimer = 0.06;
      world.events.push({ type: 'collect', value: 300, x: px, y: py, color: '#2DD4BF' });
    } else {
      world.phase = 'gameover';
      world.outcome = 'victory';
      world.score += world.hp * 150;
      if (world.score > world.bestScore) world.bestScore = world.score;
      world.events.push({ type: 'victory', value: world.score, x: px, y: py, color: '#F6C945' });
      return world;
    }
  }

  // Check hazard collisions
  if (p.invulnTimer <= 0) {
    for (const h of world.hazards) {
      const dx = px - h.x;
      const dy = py - h.y;
      const hitDist = h.r + 16;
      if (dx * dx + dy * dy <= hitDist * hitDist) {
        if (p.shieldTimer > 0) {
          p.shieldTimer = 0;
          p.invulnTimer = 1.1;
          world.hitstopTimer = 0.04;
          world.trauma = Math.min(1, world.trauma + 0.35);
          world.events.push({ type: 'land', x: px, y: py, color: '#2DD4BF' });
        } else {
          world.hp = Math.max(0, world.hp - 1);
          p.invulnTimer = 1.3;
          p.vy = -340;
          p.vx = dx >= 0 ? 220 : -220;
          world.hitstopTimer = 0.065;
          world.trauma = Math.min(1, world.trauma + 0.65);
          world.events.push({ type: 'hurt', x: px, y: py, color: '#EF4444' });
          if (world.hp <= 0) {
            world.phase = 'gameover';
            world.outcome = 'defeat';
            world.events.push({ type: 'defeat', value: world.score, x: px, y: py, color: '#EF4444' });
          }
        }
        break;
      }
    }
  }

  return world;
}
