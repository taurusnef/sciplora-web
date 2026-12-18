export type Direction = 'N' | 'E' | 'S' | 'W';

export type TileKind = 'source' | 'target' | 'straight' | 'corner' | 'tee' | 'cross' | 'block' | 'empty';

export interface PuzzleTile {
  row: number;
  col: number;
  kind: TileKind;
  /** 0 = 0deg, 1 = 90deg CW, 2 = 180deg, 3 = 270deg */
  rotation: number;
  locked: boolean;
  hasStar?: boolean;
  powered: boolean;
  isSolutionHint?: boolean;
}

export interface PuzzleLevelSpec {
  id: string;
  number: number;
  title: string;
  titleId: string;
  episodeQuestion: string;
  scienceFact: string;
  scienceFactId: string;
  sourceEmoji: string;
  sourceLabel: string;
  sourceLabelId: string;
  targetEmoji: string;
  targetLabel: string;
  targetLabelId: string;
  themeColor: string;
  parMoves: number;
  size: number;
  /** Compact cell layout rows; each char defines tile type & base orientation. */
  layout: string[];
  /** Target solution rotations (0..3) per row*size + col for non-locked tiles, used for verification & hints. */
  solutionRotations: number[];
  /** Initial scrambled rotations (0..3) per row*size + col. */
  initialRotations: number[];
}

export interface PuzzleState {
  levelIndex: number;
  level: PuzzleLevelSpec;
  tiles: PuzzleTile[];
  moves: number;
  solved: boolean;
  starsLit: number;
  starsTotal: number;
  earnedRating: 0 | 1 | 2 | 3;
  hintTileIndex: number | null;
}

const OPPOSITE: Record<Direction, Direction> = {
  N: 'S',
  E: 'W',
  S: 'N',
  W: 'E',
};

const DELTA: Record<Direction, { dr: number; dc: number }> = {
  N: { dr: -1, dc: 0 },
  E: { dr: 0, dc: 1 },
  S: { dr: 1, dc: 0 },
  W: { dr: 0, dc: -1 },
};

const DIRS_CLOCKWISE: Direction[] = ['N', 'E', 'S', 'W'];

export function rotateDirection(dir: Direction, steps: number): Direction {
  const idx = DIRS_CLOCKWISE.indexOf(dir);
  const norm = ((steps % 4) + 4) % 4;
  return DIRS_CLOCKWISE[(idx + norm) % 4];
}

const BASE_PORTS: Record<TileKind, Direction[]> = {
  source: ['E'],
  target: ['W'],
  straight: ['N', 'S'],
  corner: ['N', 'E'],
  tee: ['N', 'E', 'S'],
  cross: ['N', 'E', 'S', 'W'],
  block: [],
  empty: [],
};

export function getTilePorts(kind: TileKind, rotation: number): Direction[] {
  const base = BASE_PORTS[kind];
  if (base.length === 0 || base.length === 4) return [...base];
  return base.map((d) => rotateDirection(d, rotation));
}

function parseCellChar(ch: string): { kind: TileKind; hasStar: boolean } {
  switch (ch) {
    case 'S':
      return { kind: 'source', hasStar: false };
    case 'T':
      return { kind: 'target', hasStar: false };
    case 'I':
      return { kind: 'straight', hasStar: false };
    case 'i':
      return { kind: 'straight', hasStar: true };
    case 'L':
      return { kind: 'corner', hasStar: false };
    case 'l':
      return { kind: 'corner', hasStar: true };
    case 'Y':
      return { kind: 'tee', hasStar: false };
    case 'y':
      return { kind: 'tee', hasStar: true };
    case 'X':
      return { kind: 'cross', hasStar: false };
    case 'x':
      return { kind: 'cross', hasStar: true };
    case '#':
      return { kind: 'block', hasStar: false };
    default:
      return { kind: 'empty', hasStar: false };
  }
}

export const PUZZLE_LEVELS: PuzzleLevelSpec[] = [
  {
    id: 'rainbow-refraction',
    number: 1,
    title: 'Rainbow Refraction',
    titleId: 'Pembiasan Pelangi',
    episodeQuestion: 'Bagaimana Pelangi Terbentuk?',
    scienceFact:
      'Sunlight bends and splits inside tiny raindrops, separating white light into seven colorful rainbow bands.',
    scienceFactId:
      'Cahaya matahari membelok dan terpecah di dalam tetes hujan kecil menjadi tujuh pita warna pelangi.',
    sourceEmoji: '☀️',
    sourceLabel: 'Sunlight',
    sourceLabelId: 'Sinar Matahari',
    targetEmoji: '🌈',
    targetLabel: 'Rainbow Prism',
    targetLabelId: 'Prisma Pelangi',
    themeColor: '#F6C945',
    parMoves: 7,
    size: 4,
    // Path (4x4):
    // (0,0)S[E] -> (0,1)I[1:E-W] -> (0,2)L[2:S-W]
    //                                  v
    //              (1,1)l[1:E-S] <- (1,2)Y[2:S-W-N -> wait: W,S,N=rot2]
    //                 v
    //              (2,1)L[0:N-E] -> (2,2)i[1:E-W] -> (2,3)L[2:S-W]
    //                                                  v
    //                                               (3,3)T[0 or 3:N] -> wait target base is W! Let's orient target by solutionRotations!
    layout: [
      'SIL.',
      '.lY#',
      '.LiL',
      '..#T',
    ],
    // Let's trace exact ports carefully:
    // source at (0,0): rot=1 -> E (wait base S is ['E'], so rot=0 is E!)
    // (0,1) I: rot=1 -> E,W
    // (0,2) L: base N,E -> rot=2 -> S,W (connects W to (0,1) and S to (1,2))
    // (1,2) Y: base N,E,S -> rot=2 -> S,W,N (connects N to (0,2), W to (1,1))
    // (1,1) l (star!): base N,E -> rot=1 -> E,S (connects E to (1,2), S to (2,1))
    // (2,1) L: base N,E -> rot=0 -> N,E (connects N to (1,1), E to (2,2))
    // (2,2) i (star!): base N,S -> rot=1 -> E,W (connects W to (2,1), E to (2,3))
    // (2,3) L: base N,E -> rot=2 -> S,W (connects W to (2,2), S to (3,3))
    // (3,3) T (target): base W -> rot=1 -> N!
    solutionRotations: [
      0, 1, 2, 0,
      0, 1, 2, 0,
      0, 0, 1, 2,
      0, 0, 0, 1,
    ],
    initialRotations: [
      0, 0, 0, 0,
      0, 2, 0, 0,
      0, 1, 0, 3,
      0, 0, 0, 1,
    ],
  },
  {
    id: 'seed-hydration',
    number: 2,
    title: 'Garden Seed Hydration',
    titleId: 'Irigasi Biji Tanaman',
    episodeQuestion: 'Bagaimana Tanaman Tumbuh?',
    scienceFact:
      'Little seeds drink water through soil channels, swell awake, and send green leaves toward the sun.',
    scienceFactId:
      'Biji kecil menyerap air dari jalur tanah, terbangun, dan menumbuhkan daun hijau ke arah matahari.',
    sourceEmoji: '💧',
    sourceLabel: 'Raindrop',
    sourceLabelId: 'Tetes Hujan',
    targetEmoji: '🌱',
    targetLabel: 'Sprout',
    targetLabelId: 'Tunas Hijau',
    themeColor: '#2DD4BF',
    parMoves: 9,
    size: 4,
    // (0,0)S[rot1->S]
    // (1,0)I[rot0->N,S]
    // (2,0)l[rot0->N,E] -> (2,1)I[rot1->E,W] -> (2,2)Y[rot3->W,N,E] -> (1,2)L[rot1->E,S] -> (1,3)l[rot2->S,W] -> (2,3)I[rot0->N,S] -> (3,3)T[rot1->N]
    // Wait: let's keep it clean:
    // (0,0)S[1:S]
    // (1,0)I[0:N,S]
    // (2,0)l[0:N,E] -> (2,1)Y[3:W,N,E] -> (2,2)i[1:E,W] -> (2,3)L[2:S,W] -> (3,3)T[1:N]
    // Also (1,1) can be bonus star off Y! (2,1)Y goes N to (1,1)l[rot1:E,S] -> (1,2)L[rot2:S,W]? Let's just put star at (1,1) with L or end-cap? No, star on main path or Y branch!
    // Wait: if (1,1) is `l` with rot=1 (E,S) and (1,2) is `L` with rot=2 (S,W) and (2,2) is `Y` with rot=3 (W,N,E)! Then (1,1) and (1,2) connect back into (2,2)!
    // Let's trace:
    // Row 0: S(1->S), #, #, .
    // Row 1: I(0->N,S), l(1->E,S), L(2->S,W), .
    // Row 2: l(0->N,E), Y(3->W,N,E), Y(3->W,N,E), L(2->S,W)
    // Row 3: #, ., ., T(1->N)
    layout: [
      'S##.',
      'IlL.',
      'lYYL',
      '#..T',
    ],
    solutionRotations: [
      1, 0, 0, 0,
      0, 1, 2, 0,
      0, 3, 3, 2,
      0, 0, 0, 1,
    ],
    initialRotations: [
      1, 0, 0, 0,
      1, 3, 0, 0,
      2, 0, 1, 3,
      0, 0, 0, 1,
    ],
  },
  {
    id: 'storm-circuit',
    number: 3,
    title: 'Storm Spark Circuit',
    titleId: 'Sirkuit Kilat Badai',
    episodeQuestion: 'Kenapa Ada Guntur dan Petir?',
    scienceFact:
      'Storm clouds build tiny electric charges that leap across paths to equalize energy in a bright flash.',
    scienceFactId:
      'Awan badai mengumpulkan muatan listrik yang meloncat menyusuri jalur hingga memancarkan kilatan cahaya terang.',
    sourceEmoji: '⚡',
    sourceLabel: 'Cloud Charge',
    sourceLabelId: 'Muatan Awan',
    targetEmoji: '💡',
    targetLabel: 'Lab Lamp',
    targetLabelId: 'Lampu Lab',
    themeColor: '#A855F7',
    parMoves: 10,
    size: 4,
    // Row 0: .(empty), l(1:E,S), I(1:E,W), L(2:S,W)
    // Row 1: S(0:E), Y(2:S,W,N), #, I(0:N,S)
    // Row 2: #, I(0:N,S), l(1:E,S), L(3:W,N) -> connects W to (2,2)? (2,2)l has E,S, so (2,2) connects E to (2,3) and S to (3,2)! Wait:
    // Let's make a clean non-loop path:
    // (1,0)S[0:E] -> (1,1)Y[2:S,W,N]
    //   Branch N: (0,1)l[1:E,S] -> (0,2)I[1:E,W] -> (0,3)L[2:S,W] -> (1,3)I[0:N,S] -> (2,3)L[3:W,N] -> (2,2)i[1:E,W] -> (2,1)L[0:N,E] (meets (1,1)Y South!)
    // Wait: let's reach T at (3,2)!
    // Put Y at (2,2)y[2:S,W,N] -> S to (3,2)T[1:N]!
    // Let's trace:
    // (1,0)S[0:E] -> (1,1)Y[3:W,N,E]? Let's use (1,1)I[1:E,W] -> (1,2)L[3:W,N] -> (0,2)l[1:E,S] -> (0,3)L[2:S,W] -> (1,3)I[0:N,S] -> (2,3)L[3:W,N] -> (2,2)y[2:S,W,N] -> W to (2,1)l[1:E,S] -> (3,1)L[0:N,E] -> (3,2)T[2:W]!
    // Wait: check (2,2)y[2]: base ['N','E','S'] rot 2 -> ['S','W','N']. Connects W to (2,1) and S to (3,2)! If T is at (3,2) with rot 1 -> N, both (2,2)->(3,2) AND (2,1)->(3,1)->(3,2) work? Actually just make (2,1) have star and stop or flow directly!
    // Even simpler:
    // (1,0)S[0:E] -> (1,1)L[3:W,N] -> (0,1)l[1:E,S] -> (0,2)I[1:E,W] -> (0,3)L[2:S,W] -> (1,3)I[0:N,S] -> (2,3)L[3:W,N] -> (2,2)i[1:E,W] -> (2,1)L[1:E,S] -> (3,1)L[0:N,E] -> (3,2)T[2:W]!
    layout: [
      '.lIL',
      'SL#I',
      '#LiL',
      '.LT#',
    ],
    solutionRotations: [
      0, 1, 1, 2,
      0, 3, 0, 0,
      0, 1, 1, 3,
      0, 0, 0, 0,
    ],
    initialRotations: [
      0, 3, 0, 1,
      0, 1, 0, 1,
      0, 2, 0, 0,
      0, 2, 0, 0,
    ],
  },
  {
    id: 'color-mixer',
    number: 4,
    title: 'Color Lab Mixer',
    titleId: 'Jalur Pencampur Warna',
    episodeQuestion: 'Kenapa Warna Bisa Dicampur?',
    scienceFact:
      'Mixing blue and yellow light filters absorbs red wavelengths so our eyes discover vibrant emerald green!',
    scienceFactId:
      'Mencampur warna biru dan kuning menyerap cahaya merah sehingga mata kita melihat hijau zamrud yang cerah!',
    sourceEmoji: '🎨',
    sourceLabel: 'Pigment Beam',
    sourceLabelId: 'Sinar Pigmen',
    targetEmoji: '🧪',
    targetLabel: 'Emerald Flask',
    targetLabelId: 'Tabung Hijau',
    themeColor: '#EC4899',
    parMoves: 13,
    size: 5,
    // 5x5 grid:
    // (0,0)S[0:E] -> (0,1)I[1:E,W] -> (0,2)l[2:S,W]
    //                                    v
    //                                  (1,2)L[0:N,E] -> (1,3)I[1:E,W] -> (1,4)L[2:S,W]
    //                                                                       v
    // (2,0)l[1:E,S] <- (2,1)I[1:E,W] <- (2,2)L[1:E,S]? wait: (2,4)L[3:W,N] -> (2,3)i[1:E,W] -> (2,2)L[1:E,S]
    //   v                                                                                       v
    // (3,0)L[0:N,E] -> (3,1)I[1:E,W] -> (3,2)Y[3:W,N,E] -> (3,3)L[2:S,W] -> (4,3)L[0:N,E] -> (4,4)T[2:W]
    // Let's trace (2,2) -> (3,2): (2,2)L[1:E,S] connects E to (2,3) and S to (3,2)!
    // (3,2)Y[3:W,N,E] connects N to (2,2), E to (3,3), AND W to (3,1)I[1:E,W] -> (3,0)L[3:W,N]? Wait: if (3,1) is `i` (star) and (3,0) is `L`[rot0:N,E] -> (2,0)l[rot1:E,S] (dead end star!), then the path splits at (3,2)Y: W reaches bonus star (3,0)->(2,0)l, while E goes (3,3)->(4,3)->(4,4)T!
    // Wait let's make sure (2,0) doesn't need (2,1): put `#` at (2,1)!
    layout: [
      'SIL.#',
      '.#LIL',
      'l#LiL',
      'LiYL#',
      '..#LT',
    ],
    // Let's verify every cell in 5x5:
    // Row 0: S(0:E), I(1:E,W), L(2:S,W), ., #
    // Row 1: ., #, L(0:N,E), I(1:E,W), L(2:S,W)
    // Row 2: l(1:E,S) [star reachable from S via (3,0)N], #, L(1:E,S), i(1:E,W) [star], L(3:W,N)
    // Row 3: L(0:N,E), i(1:E,W) [star], Y(3:W,N,E), L(2:S,W), L(0) unused or make (3,4) `#`! Yes, make (3,4) `#`!
    // Wait: let's check layout row 3: 'LiYL#'
    // Row 4: ., ., #, L(0:N,E), T(2:W)
    solutionRotations: [
      0, 1, 2, 0, 0,
      0, 0, 0, 1, 2,
      1, 0, 1, 1, 3,
      0, 1, 3, 2, 0,
      0, 0, 0, 0, 0,
    ],
    initialRotations: [
      0, 0, 1, 0, 0,
      0, 0, 2, 0, 0,
      3, 0, 3, 0, 1,
      2, 0, 1, 0, 0,
      0, 0, 0, 2, 0,
    ],
  },
  {
    id: 'moon-explorer',
    number: 5,
    title: 'Moon Rover Link',
    titleId: 'Jalur Penjelajah Bulan',
    episodeQuestion: 'Kenapa Bulan Seolah Mengikuti Kita?',
    scienceFact:
      'Because the Moon orbits far from Earth, our viewing angle stays steady as we walk—helping explorers navigate!',
    scienceFactId:
      'Karena Bulan mengorbit jauh dari Bumi, sudut pandang kita tetap stabil saat berjalan—membantu penjelajah!',
    sourceEmoji: '🚀',
    sourceLabel: 'Launch Pad',
    sourceLabelId: 'Landasan Roket',
    targetEmoji: '🌕',
    targetLabel: 'Moon Rover',
    targetLabelId: 'Rover Bulan',
    themeColor: '#38BDF8',
    parMoves: 15,
    size: 5,
    // 5x5 cosmic maze:
    // (0,0)S[1:S]
    // (1,0)I[0:N,S]
    // (2,0)L[0:N,E] -> (2,1)X[0:N,E,S,W]
    //   X branches:
    //     N -> (1,1)l[1:E,S] -> (1,2)L[2:S,W] -> (2,2)I? Wait:
    //     Let's avoid loops if unnecessary, or X is fine!
    //     From (2,1)X:
    //       N -> (1,1)l[1:E,S] -> (1,2)I[1:E,W] -> (1,3)L[2:S,W] -> (2,3)I[0:N,S] -> (3,3)L[0:N,E] -> (3,4)L[2:S,W] -> (4,4)T[1:N]
    //       S -> (3,1)L[0:N,E] -> (3,2)i[1:E,W] -> connects? Wait if we want ALL stars on mandatory/branch paths:
    //       Put star on (1,1)l, (3,2)i, and (0,3)l!
    //     Let's trace clean path:
    //     (0,0)S[1:S] -> (1,0)I[0:N,S] -> (2,0)L[0:N,E] -> (2,1)Y[0:N,E,S]
    //       S from (2,1) -> (3,1)L[0:N,E] -> (3,2)i[1:E,W] (star!) -> (3,3)L[3:W,N] -> (2,3)? Wait let's make (2,1) -> E -> (2,2)I[1:E,W] -> (2,3)Y[3:W,N,E] -> N -> (1,3)I[0:N,S] -> (0,3)l[1:E,S] (star!) -> (0,4)L[2:S,W] -> (1,4)I[0:N,S] -> (2,4)I[0:N,S] -> (3,4)I[0:N,S] -> (4,4)T[1:N]!
    //     Wait if (2,1)Y goes S to (3,1)->(3,2)i->(3,3)L[3:W,N]->(2,3)Y, then either branch reaches T OR Y reaches star! Even better: make (2,1)L[0:N,E]?? Wait: (2,0) is E to (2,1), so (2,1) MUST connect W!
    //     Base Y = ['N','E','S']. Rot 1 = ['E','S','W'], Rot 2 = ['S','W','N'], Rot 3 = ['W','N','E'].
    //     So (2,1)Y with Rot 1 = ['E','S','W']: connects W to (2,0), S to (3,1), E to (2,2)!
    //     Wait: if (2,2) is `#`, then (2,1)Y[1] wouldn't go E, instead let's make:
    //     (2,1)L[3:W,N] -> (1,1)l[1:E,S] -> (1,2)I[1:E,W] -> (1,3)Y[1:E,S,W] -> E -> (1,4)L[2:S,W] -> (2,4)I[0:N,S] -> (3,4)L[3:W,N] -> (3,3)i[1:E,W] -> (3,2)L[1:E,S] -> (4,2)L[0:N,E] -> (4,3)I[1:E,W] -> (4,4)T[2:W]!
    //     And off (1,3)Y[1:E,S,W]: S goes to (2,3)l[1:E,S] (star!)! That's 3 stars: (1,1), (2,3), (3,3)!
    layout: [
      'S.#..',
      'IlIYL',
      'LL#lI',
      '#LiIL',
      '.LIIT',
    ],
    solutionRotations: [
      1, 0, 0, 0, 0,
      0, 1, 1, 1, 2,
      0, 3, 0, 0, 0,
      0, 1, 1, 1, 3,
      0, 0, 1, 1, 0,
    ],
    initialRotations: [
      1, 0, 0, 0, 0,
      1, 3, 0, 3, 0,
      2, 1, 0, 2, 1,
      0, 3, 0, 0, 1,
      0, 2, 0, 0, 0,
    ],
  },
];

export function createPuzzleLevel(levelIndex: number): PuzzleState {
  const safeIndex = Math.max(0, Math.min(PUZZLE_LEVELS.length - 1, levelIndex));
  const level = PUZZLE_LEVELS[safeIndex];
  const tiles: PuzzleTile[] = [];

  for (let r = 0; r < level.size; r++) {
    const rowStr = level.layout[r] ?? '';
    for (let c = 0; c < level.size; c++) {
      const idx = r * level.size + c;
      const parsed = parseCellChar(rowStr[c] ?? '.');
      const locked = parsed.kind === 'source' || parsed.kind === 'target' || parsed.kind === 'block' || parsed.kind === 'empty';
      tiles.push({
        row: r,
        col: c,
        kind: parsed.kind,
        rotation: locked ? level.solutionRotations[idx] : level.initialRotations[idx],
        locked,
        hasStar: parsed.hasStar,
        powered: false,
      });
    }
  }

  return evaluatePuzzleFlow({
    levelIndex: safeIndex,
    level,
    tiles,
    moves: 0,
    solved: false,
    starsLit: 0,
    starsTotal: tiles.filter((t) => t.hasStar).length,
    earnedRating: 0,
    hintTileIndex: null,
  });
}

export function evaluatePuzzleFlow(state: PuzzleState): PuzzleState {
  const size = state.level.size;
  const tiles = state.tiles.map((t) => ({ ...t, powered: false }));

  const sourceIdx = tiles.findIndex((t) => t.kind === 'source');
  const queue: number[] = [];
  if (sourceIdx !== -1) {
    tiles[sourceIdx].powered = true;
    queue.push(sourceIdx);
  }

  while (queue.length > 0) {
    const currIdx = queue.shift()!;
    const curr = tiles[currIdx];
    const ports = getTilePorts(curr.kind, curr.rotation);

    for (const dir of ports) {
      const nr = curr.row + DELTA[dir].dr;
      const nc = curr.col + DELTA[dir].dc;
      if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
      const nextIdx = nr * size + nc;
      const next = tiles[nextIdx];
      if (next.powered) continue;

      const nextPorts = getTilePorts(next.kind, next.rotation);
      if (nextPorts.includes(OPPOSITE[dir])) {
        next.powered = true;
        queue.push(nextIdx);
      }
    }
  }

  const targetTile = tiles.find((t) => t.kind === 'target');
  const solved = Boolean(targetTile?.powered);
  const starsLit = tiles.filter((t) => t.hasStar && t.powered).length;
  const starsTotal = tiles.filter((t) => t.hasStar).length;

  let earnedRating: 0 | 1 | 2 | 3 = 0;
  if (solved) {
    if (starsLit === starsTotal && state.moves <= state.level.parMoves + 4) {
      earnedRating = 3;
    } else if (starsLit >= Math.max(1, starsTotal - 1)) {
      earnedRating = 2;
    } else {
      earnedRating = 1;
    }
  }

  return {
    ...state,
    tiles,
    solved,
    starsLit,
    starsTotal,
    earnedRating,
  };
}

export function rotatePuzzleTile(state: PuzzleState, index: number): PuzzleState {
  if (state.solved) return state;
  const tile = state.tiles[index];
  if (!tile || tile.locked) return state;

  const nextTiles = state.tiles.map((t, i) =>
    i === index ? { ...t, rotation: (t.rotation + 1) % 4 } : t
  );

  return evaluatePuzzleFlow({
    ...state,
    tiles: nextTiles,
    moves: state.moves + 1,
    hintTileIndex: state.hintTileIndex === index ? null : state.hintTileIndex,
  });
}

export function requestPuzzleHint(state: PuzzleState): PuzzleState {
  if (state.solved) return state;
  const candidateIdx = state.tiles.findIndex((tile, idx) => {
    if (tile.locked) return false;
    const expected = state.level.solutionRotations[idx];
    if (tile.kind === 'straight') {
      return tile.rotation % 2 !== expected % 2;
    }
    return tile.rotation % 4 !== expected % 4;
  });

  return {
    ...state,
    hintTileIndex: candidateIdx === -1 ? null : candidateIdx,
  };
}
