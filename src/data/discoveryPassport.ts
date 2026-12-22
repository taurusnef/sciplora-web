import { WORD_BUILDER_WORDS } from './wordBuilderWords';

export interface BadgeSpec {
  id:
    | 'curious-viewer'
    | 'science-binge'
    | 'quiz-rookie'
    | 'quiz-whiz'
    | 'starlight-finder'
    | 'starlight-hero'
    | 'puzzle-spark'
    | 'puzzle-master'
    | 'color-starter'
    | 'rainbow-chemist'
    | 'word-builder-starter'
    | 'word-builder-reader';
  gameScope: 'episodes' | 'quiz' | 'starlight' | 'puzzle' | 'color-mixer' | 'word-builder';
  emoji: string;
  titleEn: string;
  titleId: string;
  descEn: string;
  descId: string;
}

export interface DiscoveryPassportState {
  watchedVideoIds: string[];
  lastWatchedVideoId: string | null;
  quizSolvedIds: string[];
  starlightBestScore: number;
  starlightStagesCleared: number;
  starlightWon: boolean;
  puzzleStarsByLevel: Record<string, number>;
  colorChallengesSolved: string[];
  colorFreeMixCount: number;
  wordBuilderLevelsCompleted: number[];
  wordBuilderWordsCompleted: string[];
  wordBuilderSessionsCompleted: number;
}

export interface ExplorerProfile {
  id: string;
  name: string;
  avatarEmoji: string;
  passport: DiscoveryPassportState;
}

export interface ExplorerProfilesStore {
  activeProfileId: string;
  profiles: ExplorerProfile[];
}

export const PASSPORT_STORAGE_KEY = 'sciplora_discovery_passport_v1';
export const PROFILES_STORAGE_KEY = 'sciplora_explorer_profiles_v1';
export const PUZZLE_PROGRESS_KEY = 'sciplora_puzzle_progress_v1';
export const BEST_SCORE_STORAGE_KEY = 'sciplora_game_best_score_v1';

export const EXPLORER_AVATARS = ['🦊', '🐼', '🦁', '🐰', '🦖', '🦋'] as const;
export const MAX_EXPLORER_PROFILES = 5;

export const SCIPLORA_BADGES: BadgeSpec[] = [
  {
    id: 'curious-viewer',
    gameScope: 'episodes',
    emoji: '📺',
    titleEn: 'First Curiosity',
    titleId: 'Penonton Penasaran',
    descEn: 'Watch your first SciPlora science episode.',
    descId: 'Tonton episode sains SciPlora pertamamu.',
  },
  {
    id: 'science-binge',
    gameScope: 'episodes',
    emoji: '🔭',
    titleEn: 'Science Explorer',
    titleId: 'Penjelajah Sains',
    descEn: 'Watch 5 or more science episodes with Phoebe.',
    descId: 'Tonton minimal 5 episode sains bersama Phoebe.',
  },
  {
    id: 'quiz-rookie',
    gameScope: 'quiz',
    emoji: '🧠',
    titleEn: 'Wonder Thinker',
    titleId: 'Pemikir Hebat',
    descEn: 'Answer your first Episode Wonder Quiz correctly.',
    descId: 'Jawab benar Kuis Penasaran pertamamu.',
  },
  {
    id: 'quiz-whiz',
    gameScope: 'quiz',
    emoji: '🌟',
    titleEn: 'Curiosity Whiz',
    titleId: 'Juara Kuis Sains',
    descEn: 'Solve 5 Episode Wonder Quizzes with Phoebe.',
    descId: 'Selesaikan 5 Kuis Penasaran episode bersama Phoebe.',
  },
  {
    id: 'starlight-finder',
    gameScope: 'starlight',
    emoji: '⭐',
    titleEn: 'Star Catcher',
    titleId: 'Penangkap Bintang',
    descEn: 'Score 300+ points in Starlight Lab.',
    descId: 'Raih 300+ poin di Lab Bintang.',
  },
  {
    id: 'starlight-hero',
    gameScope: 'starlight',
    emoji: '🏆',
    titleEn: 'Starlight Champion',
    titleId: 'Juara Lab Bintang',
    descEn: 'Complete both Starlight Lab adventure stages.',
    descId: 'Selesaikan kedua tahap petualangan Lab Bintang.',
  },
  {
    id: 'puzzle-spark',
    gameScope: 'puzzle',
    emoji: '💡',
    titleEn: 'Beam Connector',
    titleId: 'Penyambung Sinar',
    descEn: 'Solve your first Wonder Beam Science Puzzle.',
    descId: 'Selesaikan Teka-Teki Sinar pertamamu.',
  },
  {
    id: 'puzzle-master',
    gameScope: 'puzzle',
    emoji: '🧩',
    titleEn: 'Master Engineer',
    titleId: 'Insinyur Cilik',
    descEn: 'Earn 10+ Gold Stars across Science Puzzle stages.',
    descId: 'Kumpulkan 10+ Bintang Emas di Teka-Teki Sains.',
  },
  {
    id: 'color-starter',
    gameScope: 'color-mixer',
    emoji: '🎨',
    titleEn: 'Color Apprentice',
    titleId: 'Ahli Warna Pemula',
    descEn: 'Complete your first Color Mixer Lab mission.',
    descId: 'Selesaikan misi Campur Warna pertamamu.',
  },
  {
    id: 'rainbow-chemist',
    gameScope: 'color-mixer',
    emoji: '🌈',
    titleEn: 'Rainbow Chemist',
    titleId: 'Kimiawan Pelangi',
    descEn: 'Clear all 6 Color Mixer Lab missions.',
    descId: 'Selesaikan semua 6 misi Lab Campur Warna.',
  },
  {
    id: 'word-builder-starter',
    gameScope: 'word-builder',
    emoji: '🔤',
    titleEn: 'Word Builder',
    titleId: 'Penyusun Kata',
    descEn: 'Complete a Susun Kata! learning level.',
    descId: 'Selesaikan satu level belajar Susun Kata!',
  },
  {
    id: 'word-builder-reader',
    gameScope: 'word-builder',
    emoji: '📖',
    titleEn: 'Little Word Reader',
    titleId: 'Pembaca Kata Cilik',
    descEn: 'Build all 12 first words in Susun Kata!',
    descId: 'Susun semua 12 kata awal di Susun Kata!',
  },
];

export function createEmptyPassport(): DiscoveryPassportState {
  return {
    watchedVideoIds: [],
    lastWatchedVideoId: null,
    quizSolvedIds: [],
    starlightBestScore: 0,
    starlightStagesCleared: 0,
    starlightWon: false,
    puzzleStarsByLevel: {},
    colorChallengesSolved: [],
    colorFreeMixCount: 0,
    wordBuilderLevelsCompleted: [],
    wordBuilderWordsCompleted: [],
    wordBuilderSessionsCompleted: 0,
  };
}

function normalizePassport(parsed: Partial<DiscoveryPassportState> | null | undefined): DiscoveryPassportState {
  const base = createEmptyPassport();
  if (!parsed || typeof parsed !== 'object') return base;

  if (Array.isArray(parsed.watchedVideoIds)) {
    base.watchedVideoIds = parsed.watchedVideoIds.filter((id): id is string => typeof id === 'string');
  }
  base.lastWatchedVideoId =
    typeof parsed.lastWatchedVideoId === 'string'
      ? parsed.lastWatchedVideoId
      : base.watchedVideoIds[base.watchedVideoIds.length - 1] ?? null;
  if (Array.isArray(parsed.quizSolvedIds)) {
    base.quizSolvedIds = parsed.quizSolvedIds.filter((id): id is string => typeof id === 'string');
  }
  if (typeof parsed.starlightBestScore === 'number' && Number.isFinite(parsed.starlightBestScore)) {
    base.starlightBestScore = parsed.starlightBestScore;
  }
  if (typeof parsed.starlightStagesCleared === 'number' && Number.isFinite(parsed.starlightStagesCleared)) {
    base.starlightStagesCleared = parsed.starlightStagesCleared;
  }
  if (typeof parsed.starlightWon === 'boolean') {
    base.starlightWon = parsed.starlightWon;
  }
  if (parsed.puzzleStarsByLevel && typeof parsed.puzzleStarsByLevel === 'object') {
    base.puzzleStarsByLevel = { ...parsed.puzzleStarsByLevel };
  }
  if (Array.isArray(parsed.colorChallengesSolved)) {
    base.colorChallengesSolved = parsed.colorChallengesSolved.filter(
      (id): id is string => typeof id === 'string'
    );
  }
  if (typeof parsed.colorFreeMixCount === 'number' && Number.isFinite(parsed.colorFreeMixCount)) {
    base.colorFreeMixCount = parsed.colorFreeMixCount;
  }
  if (Array.isArray(parsed.wordBuilderLevelsCompleted)) {
    base.wordBuilderLevelsCompleted = Array.from(new Set(
      parsed.wordBuilderLevelsCompleted.filter(
        (level): level is number => typeof level === 'number' && Number.isInteger(level) && level >= 1 && level <= 5
      )
    )).sort((a, b) => a - b);
  }
  if (Array.isArray(parsed.wordBuilderWordsCompleted)) {
    const knownWordIds = new Set(WORD_BUILDER_WORDS.map((item) => item.id));
    base.wordBuilderWordsCompleted = Array.from(new Set(
      parsed.wordBuilderWordsCompleted.filter(
        (id): id is string => typeof id === 'string' && knownWordIds.has(id)
      )
    ));
  }
  if (
    typeof parsed.wordBuilderSessionsCompleted === 'number' &&
    Number.isFinite(parsed.wordBuilderSessionsCompleted) &&
    parsed.wordBuilderSessionsCompleted >= 0
  ) {
    base.wordBuilderSessionsCompleted = Math.floor(parsed.wordBuilderSessionsCompleted);
  }

  return base;
}

export function loadDiscoveryPassport(): DiscoveryPassportState {
  let base = createEmptyPassport();
  if (typeof window === 'undefined') return base;

  try {
    const raw = window.localStorage.getItem(PASSPORT_STORAGE_KEY);
    if (raw) {
      base = normalizePassport(JSON.parse(raw) as Partial<DiscoveryPassportState>);
    }

    // Hydrate from legacy storage keys so existing user progress is preserved seamlessly
    const legacyBest = Number.parseInt(window.localStorage.getItem(BEST_SCORE_STORAGE_KEY) ?? '0', 10);
    if (Number.isFinite(legacyBest) && legacyBest > base.starlightBestScore) {
      base.starlightBestScore = legacyBest;
    }

    const legacyPuzzleRaw = window.localStorage.getItem(PUZZLE_PROGRESS_KEY);
    if (legacyPuzzleRaw) {
      const parsedPuzzle = JSON.parse(legacyPuzzleRaw) as Record<string, number>;
      if (parsedPuzzle && typeof parsedPuzzle === 'object') {
        for (const [lvlId, stars] of Object.entries(parsedPuzzle)) {
          if (typeof stars === 'number') {
            base.puzzleStarsByLevel[lvlId] = Math.max(base.puzzleStarsByLevel[lvlId] ?? 0, stars);
          }
        }
      }
    }
  } catch {
    // Ignore storage parsing errors
  }

  return base;
}

export function saveDiscoveryPassport(state: DiscoveryPassportState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export function sanitizeExplorerName(rawName: string, fallback = 'Explorer'): string {
  const collapsed = rawName.trim().replace(/\s+/g, ' ').slice(0, 20);
  return collapsed || fallback;
}

export function createDefaultProfilesStore(
  starterPassport?: DiscoveryPassportState,
  starterName = 'Explorer 1'
): ExplorerProfilesStore {
  const starter: ExplorerProfile = {
    id: 'explorer-1',
    name: sanitizeExplorerName(starterName, 'Explorer 1'),
    avatarEmoji: EXPLORER_AVATARS[0],
    passport: starterPassport ?? createEmptyPassport(),
  };
  return {
    activeProfileId: starter.id,
    profiles: [starter],
  };
}

export function loadProfilesStore(): ExplorerProfilesStore {
  if (typeof window === 'undefined') {
    return createDefaultProfilesStore();
  }

  try {
    const raw = window.localStorage.getItem(PROFILES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ExplorerProfilesStore>;
      if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
        const cleanProfiles: ExplorerProfile[] = parsed.profiles
          .slice(0, MAX_EXPLORER_PROFILES)
          .filter((p): p is ExplorerProfile => Boolean(p && typeof p.id === 'string'))
          .map((p, idx) => ({
            id: p.id,
            name: sanitizeExplorerName(p.name, `Explorer ${idx + 1}`),
            avatarEmoji:
              typeof p.avatarEmoji === 'string' && p.avatarEmoji
                ? p.avatarEmoji
                : EXPLORER_AVATARS[idx % EXPLORER_AVATARS.length],
            passport: normalizePassport(p.passport),
          }));

        if (cleanProfiles.length > 0) {
          const activeId = cleanProfiles.some((p) => p.id === parsed.activeProfileId)
            ? (parsed.activeProfileId as string)
            : cleanProfiles[0].id;
          return { activeProfileId: activeId, profiles: cleanProfiles };
        }
      }
    }
  } catch {
    // Fall back to migrating single-child passport
  }

  const migrated = loadDiscoveryPassport();
  return createDefaultProfilesStore(migrated);
}

export function saveProfilesStore(store: ExplorerProfilesStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(store));
    const active = getActiveExplorerProfile(store);
    window.localStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(active.passport));
  } catch {
    // Ignore quota errors
  }
}

export function getActiveExplorerProfile(store: ExplorerProfilesStore): ExplorerProfile {
  return (
    store.profiles.find((p) => p.id === store.activeProfileId) ??
    store.profiles[0] ?? {
      id: 'explorer-1',
      name: 'Explorer 1',
      avatarEmoji: EXPLORER_AVATARS[0],
      passport: createEmptyPassport(),
    }
  );
}

export function addExplorerProfile(
  store: ExplorerProfilesStore,
  name: string,
  avatarEmoji: string
): ExplorerProfilesStore {
  if (store.profiles.length >= MAX_EXPLORER_PROFILES) return store;
  const fallbackName = `Explorer ${store.profiles.length + 1}`;
  const cleanName = sanitizeExplorerName(name, fallbackName);
  const chosenAvatar = avatarEmoji.trim() || EXPLORER_AVATARS[store.profiles.length % EXPLORER_AVATARS.length];
  const id = `explorer-${Date.now().toString(36)}-${store.profiles.length + 1}`;
  const newProfile: ExplorerProfile = {
    id,
    name: cleanName,
    avatarEmoji: chosenAvatar,
    passport: createEmptyPassport(),
  };

  return {
    activeProfileId: newProfile.id,
    profiles: [...store.profiles, newProfile],
  };
}

export function switchExplorerProfile(
  store: ExplorerProfilesStore,
  profileId: string
): ExplorerProfilesStore {
  if (store.activeProfileId === profileId) return store;
  if (!store.profiles.some((p) => p.id === profileId)) return store;
  return {
    ...store,
    activeProfileId: profileId,
  };
}

export function renameExplorerProfile(
  store: ExplorerProfilesStore,
  profileId: string,
  nextName: string,
  nextAvatar?: string
): ExplorerProfilesStore {
  return {
    ...store,
    profiles: store.profiles.map((p) =>
      p.id === profileId
        ? {
            ...p,
            name: sanitizeExplorerName(nextName, p.name),
            avatarEmoji: nextAvatar?.trim() || p.avatarEmoji,
          }
        : p
    ),
  };
}

export function deleteExplorerProfile(
  store: ExplorerProfilesStore,
  profileId: string
): ExplorerProfilesStore {
  if (store.profiles.length <= 1) return store;
  const remaining = store.profiles.filter((p) => p.id !== profileId);
  if (remaining.length === store.profiles.length) return store;
  const nextActiveId =
    store.activeProfileId === profileId ? remaining[0].id : store.activeProfileId;
  return {
    activeProfileId: nextActiveId,
    profiles: remaining,
  };
}

export function updateActiveProfilePassport(
  store: ExplorerProfilesStore,
  updater: (prev: DiscoveryPassportState) => DiscoveryPassportState
): ExplorerProfilesStore {
  let changed = false;
  const nextProfiles = store.profiles.map((p) => {
    if (p.id !== store.activeProfileId) return p;
    const nextPassport = updater(p.passport);
    if (nextPassport !== p.passport) {
      changed = true;
      return { ...p, passport: nextPassport };
    }
    return p;
  });

  if (!changed) return store;
  return {
    ...store,
    profiles: nextProfiles,
  };
}

export function toggleWatchedEpisode(
  state: DiscoveryPassportState,
  videoId: string,
  forceWatched?: boolean
): DiscoveryPassportState {
  const exists = state.watchedVideoIds.includes(videoId);
  if (forceWatched === true && exists) return state;
  if (forceWatched === false && !exists) return state;

  const nextWatched = exists
    ? state.watchedVideoIds.filter((id) => id !== videoId)
    : [...state.watchedVideoIds, videoId];

  return { ...state, watchedVideoIds: nextWatched };
}

export function recordLastWatchedEpisode(
  state: DiscoveryPassportState,
  videoId: string
): DiscoveryPassportState {
  const watchedVideoIds = state.watchedVideoIds.includes(videoId)
    ? state.watchedVideoIds
    : [...state.watchedVideoIds, videoId];

  if (
    state.lastWatchedVideoId === videoId &&
    watchedVideoIds === state.watchedVideoIds
  ) {
    return state;
  }

  return {
    ...state,
    watchedVideoIds,
    lastWatchedVideoId: videoId,
  };
}

export function recordQuizSolve(
  state: DiscoveryPassportState,
  videoId: string
): DiscoveryPassportState {
  if (state.quizSolvedIds.includes(videoId)) return state;
  return {
    ...state,
    quizSolvedIds: [...state.quizSolvedIds, videoId],
  };
}

export function recordStarlightRun(
  state: DiscoveryPassportState,
  score: number,
  stagesCleared: number,
  won: boolean
): DiscoveryPassportState {
  const nextBest = Math.max(state.starlightBestScore, score);
  const nextStages = Math.max(state.starlightStagesCleared, stagesCleared);
  const nextWon = state.starlightWon || won;
  if (
    nextBest === state.starlightBestScore &&
    nextStages === state.starlightStagesCleared &&
    nextWon === state.starlightWon
  ) {
    return state;
  }
  return {
    ...state,
    starlightBestScore: nextBest,
    starlightStagesCleared: nextStages,
    starlightWon: nextWon,
  };
}

export function recordPuzzleSolve(
  state: DiscoveryPassportState,
  levelId: string,
  earnedStars: number
): DiscoveryPassportState {
  const prevStars = state.puzzleStarsByLevel[levelId] ?? 0;
  if (earnedStars <= prevStars) return state;
  return {
    ...state,
    puzzleStarsByLevel: {
      ...state.puzzleStarsByLevel,
      [levelId]: earnedStars,
    },
  };
}

export function recordColorChallengeSolve(
  state: DiscoveryPassportState,
  challengeId: string
): DiscoveryPassportState {
  if (state.colorChallengesSolved.includes(challengeId)) return state;
  return {
    ...state,
    colorChallengesSolved: [...state.colorChallengesSolved, challengeId],
  };
}

export function recordWordBuilderLevelComplete(
  state: DiscoveryPassportState,
  level: number
): DiscoveryPassportState {
  if (!Number.isInteger(level) || level < 1 || level > 5 || state.wordBuilderLevelsCompleted.includes(level)) {
    return state;
  }
  return {
    ...state,
    wordBuilderLevelsCompleted: [...state.wordBuilderLevelsCompleted, level].sort((a, b) => a - b),
  };
}

export function recordWordBuilderWordComplete(
  state: DiscoveryPassportState,
  wordId: string
): DiscoveryPassportState {
  if (!WORD_BUILDER_WORDS.some((item) => item.id === wordId) || state.wordBuilderWordsCompleted.includes(wordId)) {
    return state;
  }
  return {
    ...state,
    wordBuilderWordsCompleted: [...state.wordBuilderWordsCompleted, wordId],
  };
}

export function recordWordBuilderSessionComplete(
  state: DiscoveryPassportState
): DiscoveryPassportState {
  return {
    ...state,
    wordBuilderSessionsCompleted: state.wordBuilderSessionsCompleted + 1,
  };
}

export function computeUnlockedBadges(state: DiscoveryPassportState): Set<BadgeSpec['id']> {
  const unlocked = new Set<BadgeSpec['id']>();
  const puzzleTotalStars = Object.values(state.puzzleStarsByLevel).reduce((s, n) => s + n, 0);
  const puzzleSolvedCount = Object.values(state.puzzleStarsByLevel).filter((n) => n > 0).length;

  if (state.watchedVideoIds.length >= 1) unlocked.add('curious-viewer');
  if (state.watchedVideoIds.length >= 5) unlocked.add('science-binge');
  if (state.quizSolvedIds.length >= 1) unlocked.add('quiz-rookie');
  if (state.quizSolvedIds.length >= 5) unlocked.add('quiz-whiz');
  if (state.starlightBestScore >= 300) unlocked.add('starlight-finder');
  if (state.starlightWon) unlocked.add('starlight-hero');
  if (puzzleSolvedCount >= 1) unlocked.add('puzzle-spark');
  if (puzzleTotalStars >= 10) unlocked.add('puzzle-master');
  if (state.colorChallengesSolved.length >= 1) unlocked.add('color-starter');
  if (state.colorChallengesSolved.length >= 6) unlocked.add('rainbow-chemist');
  if (state.wordBuilderLevelsCompleted.length >= 1) unlocked.add('word-builder-starter');
  if (state.wordBuilderWordsCompleted.length >= WORD_BUILDER_WORDS.length) unlocked.add('word-builder-reader');

  return unlocked;
}

export function computeTotalGameStars(state: DiscoveryPassportState): number {
  const puzzleStars = Object.values(state.puzzleStarsByLevel).reduce((s, n) => s + n, 0);
  const starlightStars =
    (state.starlightBestScore >= 300 ? 1 : 0) +
    (state.starlightStagesCleared >= 1 ? 1 : 0) +
    (state.starlightWon ? 1 : 0);
  const colorStars = state.colorChallengesSolved.length;
  const quizStars = state.quizSolvedIds.length;
  const wordBuilderStars = state.wordBuilderLevelsCompleted.length + state.wordBuilderWordsCompleted.length;
  return puzzleStars + starlightStars + colorStars + quizStars + wordBuilderStars;
}
