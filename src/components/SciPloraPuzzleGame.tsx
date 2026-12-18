import { Lightbulb, RotateCcw, Sparkles, Star, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  SCIPLORA_BADGES,
  computeUnlockedBadges,
  createEmptyPassport,
} from '../data/discoveryPassport';
import { PHOEBE_SPRITES } from '../data/phoebeSprites';
import {
  PUZZLE_LEVELS,
  createPuzzleLevel,
  getTilePorts,
  requestPuzzleHint,
  rotatePuzzleTile,
  type Direction,
  type PuzzleState,
  type PuzzleTile,
} from '../game/puzzleEngine';
import { gameAudio } from '../game/sound';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { ReadAloudButton } from './ReadAloudButton';

const PUZZLE_PROGRESS_KEY = 'sciplora_puzzle_progress_v1';

type ProgressMap = Record<string, number>;

function savePuzzleProgress(progress: ProgressMap) {
  try {
    window.localStorage.setItem(PUZZLE_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

const PORT_ENDPOINTS: Record<Direction, { x: number; y: number }> = {
  N: { x: 50, y: 0 },
  E: { x: 100, y: 50 },
  S: { x: 50, y: 100 },
  W: { x: 0, y: 50 },
};

function PuzzleTileVisual({
  tile,
  themeColor,
  sourceEmoji,
  targetEmoji,
}: {
  tile: PuzzleTile;
  themeColor: string;
  sourceEmoji: string;
  targetEmoji: string;
}) {
  if (tile.kind === 'empty') {
    return (
      <div
        aria-hidden="true"
        className="h-2 w-2 rounded-full bg-white/10"
      />
    );
  }

  if (tile.kind === 'block') {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full p-2" aria-hidden="true">
        <path
          d="M24 70 L18 46 L34 25 L66 22 L82 44 L76 74 L48 80 Z"
          fill="#1E293B"
          stroke="#475569"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="42" cy="44" r="5" fill="#334155" />
        <circle cx="60" cy="58" r="4" fill="#334155" />
      </svg>
    );
  }

  const ports = getTilePorts(tile.kind, tile.rotation);
  const casingColor = tile.powered ? '#1E293B' : '#0F172A';
  const borderPipeColor = tile.powered ? themeColor : '#475569';
  const innerFlowColor = tile.powered ? '#FFFDF5' : '#1E293B';

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        {/* Outer pipe shadow/casing */}
        {ports.map((dir) => (
          <line
            key={`casing-${dir}`}
            x1="50"
            y1="50"
            x2={PORT_ENDPOINTS[dir].x}
            y2={PORT_ENDPOINTS[dir].y}
            stroke={borderPipeColor}
            strokeWidth="26"
            strokeLinecap="round"
          />
        ))}
        <circle cx="50" cy="50" r="14" fill={borderPipeColor} />

        {/* Inner pipe channel */}
        {ports.map((dir) => (
          <line
            key={`core-${dir}`}
            x1="50"
            y1="50"
            x2={PORT_ENDPOINTS[dir].x}
            y2={PORT_ENDPOINTS[dir].y}
            stroke={tile.powered ? themeColor : casingColor}
            strokeWidth="16"
            strokeLinecap="round"
          />
        ))}
        <circle
          cx="50"
          cy="50"
          r="9"
          fill={tile.powered ? innerFlowColor : casingColor}
          opacity={tile.powered ? 0.92 : 1}
        />

        {/* Source & Target end-caps */}
        {(tile.kind === 'source' || tile.kind === 'target') && (
          <circle
            cx="50"
            cy="50"
            r="31"
            fill={tile.powered ? themeColor : '#1E293B'}
            fillOpacity={tile.powered ? 0.25 : 0.95}
            stroke={tile.powered ? themeColor : '#64748B'}
            strokeWidth="4"
          />
        )}
      </svg>

      {/* Emoji badge for source/target */}
      {tile.kind === 'source' && (
        <span className="pointer-events-none absolute text-xl sm:text-2xl select-none" aria-hidden="true">
          {sourceEmoji}
        </span>
      )}
      {tile.kind === 'target' && (
        <span
          className={`pointer-events-none absolute text-xl sm:text-2xl select-none transition-transform duration-300 ${
            tile.powered ? 'scale-125' : 'opacity-80'
          }`}
          aria-hidden="true"
        >
          {targetEmoji}
        </span>
      )}

      {/* Collectible Star Node */}
      {tile.hasStar && (
        <span
          className={`pointer-events-none absolute flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition-all ${
            tile.powered
              ? 'scale-110 border-[#92400E] bg-[#FACC15] text-[#78350F]'
              : 'border-slate-500 bg-[#0B192C]/90 text-slate-400'
          }`}
          aria-hidden="true"
        >
          <Star className={`h-3.5 w-3.5 ${tile.powered ? 'fill-current' : ''}`} />
        </span>
      )}
    </div>
  );
}

interface SciPloraPuzzleGameProps {
  lang: Language;
  progressByLevel: ProgressMap;
  onPuzzleSolved: (levelId: string, earnedRating: number) => void;
}

export function SciPloraPuzzleGame({
  lang,
  progressByLevel,
  onPuzzleSolved,
}: SciPloraPuzzleGameProps) {
  const [puzzle, setPuzzle] = useState<PuzzleState>(() => createPuzzleLevel(0));
  const [muted, setMuted] = useState(false);
  const [usePhoebeFallback, setUsePhoebeFallback] = useState(false);

  const t = TRANSLATIONS[lang].puzzleGame;

  useEffect(() => {
    gameAudio.muted = muted;
  }, [muted]);

  const totalEarnedStars = Object.values(progressByLevel).reduce((sum, s) => sum + s, 0);
  const maxTotalStars = PUZZLE_LEVELS.length * 3;

  const handleSelectLevel = (idx: number) => {
    setPuzzle(createPuzzleLevel(idx));
  };

  const handleRotateTile = (index: number) => {
    const prevStars = puzzle.starsLit;
    const prevSolved = puzzle.solved;
    const next = rotatePuzzleTile(puzzle, index);
    if (next === puzzle) return;

    setPuzzle(next);

    if (!prevSolved && next.solved) {
      gameAudio.playVictory();
      const bestForLevel = Math.max(progressByLevel[next.level.id] ?? 0, next.earnedRating);
      savePuzzleProgress({ ...progressByLevel, [next.level.id]: bestForLevel });
      onPuzzleSolved(next.level.id, next.earnedRating);
    } else if (next.starsLit > prevStars) {
      gameAudio.playShield();
    } else {
      gameAudio.playCollect();
    }
  };

  const handleHint = () => {
    setPuzzle((prev) => requestPuzzleHint(prev));
  };

  const handleReset = () => {
    setPuzzle((prev) => createPuzzleLevel(prev.levelIndex));
  };

  const handleNextLevel = () => {
    const nextIdx = (puzzle.levelIndex + 1) % PUZZLE_LEVELS.length;
    setPuzzle(createPuzzleLevel(nextIdx));
  };

  const phoebePose = puzzle.solved
    ? PHOEBE_SPRITES.happy
    : puzzle.hintTileIndex !== null || puzzle.starsLit > 0
      ? PHOEBE_SPRITES.aha
      : PHOEBE_SPRITES.point;

  const levelBestStars = progressByLevel[puzzle.level.id] ?? 0;
  const sourceLabel = lang === 'id' ? puzzle.level.sourceLabelId : puzzle.level.sourceLabel;
  const targetLabel = lang === 'id' ? puzzle.level.targetLabelId : puzzle.level.targetLabel;
  const levelTitle = lang === 'id' ? puzzle.level.titleId : puzzle.level.title;
  const scienceFact = lang === 'id' ? puzzle.level.scienceFactId : puzzle.level.scienceFact;
  const unlockedPuzzleBadges = computeUnlockedBadges({
    ...createEmptyPassport(),
    puzzleStarsByLevel: progressByLevel,
  });
  const puzzleBadges = SCIPLORA_BADGES.filter((b) => b.gameScope === 'puzzle');

  return (
    <div
      data-testid="sciplora-puzzle-game"
      className="overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#071120] via-[#0F213B] to-[#1A1A40] p-3.5 sm:p-6 shadow-2xl"
    >
      {/* Top Bar: Stage Selector & Telemetry */}
      <div className="flex flex-col gap-3 sm:gap-4 border-b border-white/10 pb-3.5 sm:pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-5 gap-1.5 sm:flex sm:flex-wrap sm:items-center" role="tablist" aria-label={t.stagesLabel}>
          {PUZZLE_LEVELS.map((lvl, idx) => {
            const active = idx === puzzle.levelIndex;
            const stars = progressByLevel[lvl.id] ?? 0;
            return (
              <button
                key={lvl.id}
                id={`puzzle-tab-${lvl.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="puzzle-stage-panel"
                onClick={() => handleSelectLevel(idx)}
                className={`inline-flex min-h-[42px] sm:min-h-[38px] flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 rounded-xl px-1.5 py-1.5 sm:px-3 text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#F6C945] text-[#071120]'
                    : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <span>
                  <span className="sm:hidden">{t.stageShort(lvl.number)}</span>
                  <span className="hidden sm:inline">{t.stageLong(lvl.number)}</span>
                </span>
                {stars > 0 && (
                  <span
                    className={`inline-flex items-center gap-0.5 text-[10px] sm:text-xs tabular-nums ${
                      active ? 'text-[#78350F]' : 'text-[#F6C945]'
                    }`}
                  >
                    <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-current" aria-hidden="true" />
                    {stars}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex w-full sm:w-auto items-center justify-between gap-2.5 sm:gap-3 rounded-xl border border-white/10 bg-[#071120]/80 px-3 py-2 sm:py-1.5 text-xs font-semibold">
            <span className="text-slate-400">
              {t.moves}{' '}
              <strong className="font-mono text-white tabular-nums" data-testid="puzzle-moves">
                {puzzle.moves}
              </strong>
            </span>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <span className="text-slate-400">
              {t.stars}{' '}
              <strong className="font-mono text-[#F6C945] tabular-nums" data-testid="puzzle-stars">
                {puzzle.starsLit}/{puzzle.starsTotal}
              </strong>
            </span>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <span className="text-slate-400">
              {t.total}{' '}
              <strong className="font-mono text-[#2DD4BF] tabular-nums">
                {totalEarnedStars}/{maxTotalStars}★
              </strong>
            </span>
          </div>

          <div className="grid grid-cols-[1fr_1fr_44px] gap-2 sm:flex sm:items-center">
            <button
              type="button"
              onClick={handleHint}
              disabled={puzzle.solved}
              className="inline-flex min-h-[42px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[#F6C945]/40 bg-[#F6C945]/10 px-3 py-1.5 text-xs font-bold text-[#F6C945] hover:bg-[#F6C945]/20 disabled:opacity-40 cursor-pointer"
            >
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.hint}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[42px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.reset}</span>
            </button>

            <button
              type="button"
              onClick={() => setMuted((prev) => !prev)}
              aria-label={muted ? 'Unmute puzzle audio' : 'Mute puzzle audio'}
              className="inline-flex min-h-[42px] w-full sm:min-h-[38px] sm:w-[38px] items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: Puzzle Grid + Phoebe Companion Panel */}
      <div
        id="puzzle-stage-panel"
        role="tabpanel"
        aria-labelledby={`puzzle-tab-${puzzle.level.id}`}
        className="mt-4 sm:mt-6 grid grid-cols-1 items-center gap-5 sm:gap-6 lg:grid-cols-12"
      >
        {/* Left: Interactive Grid */}
        <div className="flex flex-col items-center lg:col-span-7">
          <div className="mb-2.5 sm:mb-3 flex w-full max-w-[420px] items-center justify-between gap-2 text-xs font-semibold text-slate-300">
            <span className="truncate">
              {puzzle.level.sourceEmoji} {sourceLabel}
            </span>
            <span className="hidden sm:inline text-slate-400">{t.tapHintDesktop}</span>
            <span className="truncate text-right">
              {puzzle.level.targetEmoji} {targetLabel}
            </span>
          </div>

          <div
            data-testid="puzzle-grid"
            data-solved={puzzle.solved ? 'true' : 'false'}
            className="grid w-full max-w-[420px] gap-1.5 sm:gap-2 rounded-2xl border border-white/15 bg-[#071120] p-2 sm:p-3 shadow-inner touch-manipulation"
            style={{
              gridTemplateColumns: `repeat(${puzzle.level.size}, minmax(0, 1fr))`,
            }}
          >
            {puzzle.tiles.map((tile, idx) => {
              const isHint = puzzle.hintTileIndex === idx;
              const isInteractive = !tile.locked && !puzzle.solved;
              const stateLabel =
                tile.kind === 'source'
                  ? `${puzzle.level.sourceLabel} start`
                  : tile.kind === 'target'
                    ? `${puzzle.level.targetLabel} goal`
                    : tile.kind === 'block'
                      ? 'Obstacle'
                      : tile.kind === 'empty'
                        ? 'Empty lab space'
                        : `${tile.kind} pipe rotated ${tile.rotation * 90} degrees${
                            tile.powered ? ', powered' : ''
                          }${tile.hasStar ? ', holds discovery star' : ''}`;

              return (
                <button
                  key={`${puzzle.level.id}-${tile.row}-${tile.col}`}
                  type="button"
                  data-testid={`puzzle-tile-${tile.row}-${tile.col}`}
                  disabled={!isInteractive}
                  onClick={() => handleRotateTile(idx)}
                  aria-label={`Row ${tile.row + 1} Column ${tile.col + 1}: ${stateLabel}`}
                  className={`relative aspect-square w-full touch-manipulation select-none overflow-hidden rounded-xl border transition-all ${
                    isHint
                      ? 'border-[#FACC15] ring-2 ring-[#FACC15] bg-[#1E293B]'
                      : tile.powered
                        ? 'border-white/30 bg-[#13294B]'
                        : tile.kind === 'empty' || tile.kind === 'block'
                          ? 'border-white/5 bg-[#0B192C]/70'
                          : 'border-white/15 bg-[#0F213B] hover:border-white/35'
                  } ${isInteractive ? 'cursor-pointer active:scale-95' : 'cursor-default'}`}
                >
                  <PuzzleTileVisual
                    tile={tile}
                    themeColor={puzzle.level.themeColor}
                    sourceEmoji={puzzle.level.sourceEmoji}
                    targetEmoji={puzzle.level.targetEmoji}
                  />
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-center text-[11px] font-medium text-slate-400 sm:hidden">
            {t.tapHintMobile}
          </p>
        </div>

        {/* Right: Phoebe Science Companion & Discovery Result */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#0B192C]/90 p-4 sm:p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
                    {t.stageBanner(puzzle.level.number, PUZZLE_LEVELS.length)}
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-white">
                    {levelTitle}
                  </h3>
                </div>

                {levelBestStars > 0 && (
                  <div className="flex items-center gap-0.5 rounded-lg border border-[#F6C945]/30 bg-[#F6C945]/10 px-2.5 py-1 text-xs font-bold text-[#F6C945]">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${i < levelBestStars ? 'fill-current' : 'opacity-30'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                )}
              </div>

              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#F6C945]">
                {t.episodeTheme} <span lang="id">{puzzle.level.episodeQuestion}</span>
              </p>

              {/* Phoebe Sprite Card */}
              <div className="mt-3.5 sm:mt-4 flex items-center gap-3.5 sm:gap-4 rounded-xl border border-white/10 bg-[#071120]/80 p-3 sm:p-3.5">
                <img
                  src={usePhoebeFallback ? phoebePose.fallbackSrc : phoebePose.srcSmall}
                  width={320}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  onError={() => setUsePhoebeFallback(true)}
                  alt={lang === 'id' ? phoebePose.altId : phoebePose.alt}
                  className="h-20 sm:h-24 w-auto shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(7,16,32,0.7)]"
                />
                <div className="min-w-0 flex-1 text-xs sm:text-sm leading-relaxed text-slate-200">
                  {puzzle.solved ? (
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="flex items-center gap-1.5 font-display font-bold text-[#F6C945]">
                          <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{t.discoveryComplete}</span>
                        </p>
                        <ReadAloudButton
                          id={`puzzle-fact-${puzzle.level.id}`}
                          text={`${t.discoveryComplete} ${scienceFact}`}
                          lang={lang}
                          tone="dark"
                          compact
                          testId="puzzle-read-aloud-btn"
                        />
                      </div>
                      <p className="mt-1 text-xs text-slate-200">{scienceFact}</p>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {puzzle.hintTileIndex !== null ? (
                          <p>
                            {t.hintPromptPrefix}{' '}
                            <strong className="text-[#F6C945]">{t.hintPromptBold}</strong>{' '}
                            {t.hintPromptSuffix}
                          </p>
                        ) : (
                          <p>{t.connectPrompt(sourceLabel, targetLabel, puzzle.starsTotal)}</p>
                        )}
                      </div>
                      <ReadAloudButton
                        id={`puzzle-prompt-${puzzle.level.id}`}
                        text={
                          puzzle.hintTileIndex !== null
                            ? `${t.hintPromptPrefix} ${t.hintPromptBold} ${t.hintPromptSuffix}`
                            : t.connectPrompt(sourceLabel, targetLabel, puzzle.starsTotal)
                        }
                        lang={lang}
                        tone="dark"
                        compact
                        testId="puzzle-read-aloud-btn"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {puzzle.solved ? (
              <div className="mt-4 sm:mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex items-center gap-1" aria-label={`Earned ${puzzle.earnedRating} of 3 stars`}>
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-5 w-5 ${
                        idx < puzzle.earnedRating
                          ? 'fill-[#FACC15] text-[#FACC15]'
                          : 'text-slate-600'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-xs font-semibold text-slate-300">
                    {t.movesSummary(puzzle.moves, puzzle.level.parMoves)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[42px] sm:min-h-[40px] rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                  >
                    {t.replay}
                  </button>
                  <button
                    type="button"
                    onClick={handleNextLevel}
                    className="min-h-[42px] sm:min-h-[40px] rounded-xl bg-[#D81B60] px-4 py-2 text-xs font-bold text-white hover:bg-[#BE185D] cursor-pointer"
                  >
                    {puzzle.levelIndex < PUZZLE_LEVELS.length - 1 ? t.nextPuzzle : t.stageOne}
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-4 sm:mt-5 border-t border-white/10 pt-3.5 sm:pt-4 text-xs text-slate-400">
                {t.tipLine(puzzle.level.parMoves + 4)}
              </p>
            )}
          </div>

          {/* Science Puzzle Star Badges Strip */}
          <div className="rounded-2xl border border-white/15 bg-[#0B192C]/90 p-4">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#F6C945]">
              {t.badgesHeading}
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {puzzleBadges.map((badge) => {
                const earned = unlockedPuzzleBadges.has(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs ${
                      earned
                        ? 'border-[#F6C945]/50 bg-[#F6C945]/10 text-white'
                        : 'border-white/10 bg-white/5 text-slate-400'
                    }`}
                  >
                    <span className={`text-lg ${earned ? '' : 'grayscale opacity-50'}`} aria-hidden="true">
                      {badge.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold leading-snug">
                        {lang === 'id' ? badge.titleId : badge.titleEn}
                      </p>
                      <p className="text-[11px] leading-snug opacity-80">
                        {lang === 'id' ? badge.descId : badge.descEn}
                      </p>
                    </div>
                    {earned && (
                      <Star className="h-4 w-4 shrink-0 fill-[#F6C945] text-[#F6C945]" aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
