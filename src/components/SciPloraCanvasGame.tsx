import { Maximize2, Minimize2, Pause, Play, RotateCcw, Star, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  SCIPLORA_BADGES,
  computeUnlockedBadges,
  createEmptyPassport,
} from '../data/discoveryPassport';
import { PHOEBE_SPRITES } from '../data/phoebeSprites';
import { SciPloraLogo } from './SciPloraLogo';
import {
  WORLD_HEIGHT,
  WORLD_WIDTH,
  createGameWorld,
  startGameWorld,
  stepGameWorld,
  type GameOutcome,
  type GamePhase,
  type GameWorld,
  type Particle,
} from '../game/engine';
import { gameAudio } from '../game/sound';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface HudSnapshot {
  phase: GamePhase;
  outcome: GameOutcome;
  score: number;
  bestScore: number;
  hp: number;
  maxHp: number;
  starsCollected: number;
  starsTarget: number;
  level: number;
  activeFact: string;
  activeFactId: string;
}

const BEST_SCORE_STORAGE_KEY = 'sciplora_game_best_score_v1';

function saveBestScore(score: number) {
  try {
    window.localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(score));
  } catch {
    // Ignore storage quota errors
  }
}

interface SciPloraCanvasGameProps {
  lang: Language;
  starlightBestScore: number;
  starlightWon: boolean;
  autostart?: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStarlightProgress: (score: number, stagesCleared: number, won: boolean) => void;
}

export function SciPloraCanvasGame({
  lang,
  starlightBestScore,
  starlightWon,
  autostart = false,
  isFullscreen,
  onToggleFullscreen,
  onStarlightProgress,
}: SciPloraCanvasGameProps) {
  const t = TRANSLATIONS[lang].starlightGame;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef<GameWorld>(
    createGameWorld(starlightBestScore, autostart ? 'playing' : 'title')
  );
  const progressCbRef = useRef(onStarlightProgress);
  progressCbRef.current = onStarlightProgress;
  const lastReportedRef = useRef({ score: starlightBestScore, stages: 0, won: starlightWon });
  const particlesRef = useRef<Particle[]>(
    Array.from({ length: 96 }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      size: 4,
      color: '#F6C945',
    }))
  );
  const keysRef = useRef<Set<string>>(new Set());
  const touchInputRef = useRef({ left: false, right: false, jumpHeld: false });
  const prevJumpHeldRef = useRef(false);
  const celebrateTimerRef = useRef(0);
  const spritesRef = useRef<Partial<Record<'neutral' | 'point' | 'aha' | 'happy', HTMLImageElement>>>({});
  const spritesLoadedRef = useRef(false);
  const [muted, setMuted] = useState(false);
  const [titlePhoebeFallback, setTitlePhoebeFallback] = useState(false);
  const [modalPhoebeFallback, setModalPhoebeFallback] = useState(false);

  const [hud, setHud] = useState<HudSnapshot>(() => {
    const w = worldRef.current;
    return {
      phase: w.phase,
      outcome: w.outcome,
      score: w.score,
      bestScore: w.bestScore,
      hp: w.hp,
      maxHp: w.maxHp,
      starsCollected: w.starsCollected,
      starsTarget: w.starsTarget,
      level: w.level,
      activeFact: w.activeFact,
      activeFactId: w.activeFactId,
    };
  });

  const syncHudFromWorld = useCallback((w: GameWorld) => {
    document.body.dataset.state = w.phase;
    setHud((prev) => {
      if (
        prev.phase === w.phase &&
        prev.outcome === w.outcome &&
        prev.score === w.score &&
        prev.bestScore === w.bestScore &&
        prev.hp === w.hp &&
        prev.starsCollected === w.starsCollected &&
        prev.starsTarget === w.starsTarget &&
        prev.level === w.level &&
        prev.activeFact === w.activeFact &&
        prev.activeFactId === w.activeFactId
      ) {
        return prev;
      }
      return {
        phase: w.phase,
        outcome: w.outcome,
        score: w.score,
        bestScore: w.bestScore,
        hp: w.hp,
        maxHp: w.maxHp,
        starsCollected: w.starsCollected,
        starsTarget: w.starsTarget,
        level: w.level,
        activeFact: w.activeFact,
        activeFactId: w.activeFactId,
      };
    });
  }, []);

  const spawnParticleBurst = useCallback((x: number, y: number, color: string, count: number) => {
    const pool = particlesRef.current;
    let spawned = 0;
    for (let i = 0; i < pool.length && spawned < count; i++) {
      if (!pool[i].active) {
        const angle = (Math.PI * 2 * spawned) / count + Math.random() * 0.4;
        const speed = 70 + Math.random() * 170;
        pool[i].active = true;
        pool[i].x = x;
        pool[i].y = y;
        pool[i].vx = Math.cos(angle) * speed;
        pool[i].vy = Math.sin(angle) * speed - 40;
        pool[i].life = 0.45 + Math.random() * 0.25;
        pool[i].maxLife = pool[i].life;
        pool[i].size = 3 + Math.random() * 4;
        pool[i].color = color;
        spawned++;
      }
    }
  }, []);

  const handleStartGame = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    keysRef.current.clear();
    prevJumpHeldRef.current = false;
    worldRef.current = startGameWorld(worldRef.current);
    syncHudFromWorld(worldRef.current);
    canvasRef.current?.focus();
  }, [syncHudFromWorld]);

  const handleTogglePause = useCallback(() => {
    const w = worldRef.current;
    if (w.phase === 'playing') {
      w.phase = 'paused';
      keysRef.current.clear();
    } else if (w.phase === 'paused') {
      w.phase = 'playing';
      canvasRef.current?.focus();
    }
    syncHudFromWorld(w);
  }, [syncHudFromWorld]);

  const handleReturnToTitle = useCallback(() => {
    keysRef.current.clear();
    worldRef.current = createGameWorld(worldRef.current.bestScore, 'title');
    syncHudFromWorld(worldRef.current);
  }, [syncHudFromWorld]);

  const handleToggleMute = useCallback(() => {
    gameAudio.muted = !gameAudio.muted;
    setMuted(gameAudio.muted);
  }, []);

  // Keyboard listeners & focus-loss release
  useEffect(() => {
    document.body.dataset.state = worldRef.current.phase;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const code = e.code;
      const w = worldRef.current;

      if (w.phase === 'title' && (code === 'Enter' || code === 'Space')) {
        // Only intercept Space/Enter when fullscreen or focused on game area
        if (isFullscreen || document.activeElement === canvasRef.current) {
          e.preventDefault();
          handleStartGame();
        }
        return;
      }

      if (w.phase === 'playing' || w.phase === 'paused') {
        if (code === 'KeyP' || code === 'Escape') {
          e.preventDefault();
          handleTogglePause();
          return;
        }
        if (code === 'KeyR') {
          e.preventDefault();
          handleStartGame();
          return;
        }
        if (code === 'KeyM') {
          e.preventDefault();
          handleToggleMute();
          return;
        }
      }

      if (
        code === 'ArrowLeft' ||
        code === 'ArrowRight' ||
        code === 'ArrowUp' ||
        code === 'Space' ||
        code === 'KeyA' ||
        code === 'KeyD' ||
        code === 'KeyW'
      ) {
        if (w.phase === 'playing') {
          e.preventDefault();
        }
        keysRef.current.add(code);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code);
    };

    const releaseAll = () => {
      keysRef.current.clear();
      touchInputRef.current.left = false;
      touchInputRef.current.right = false;
      touchInputRef.current.jumpHeld = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', releaseAll);
    document.addEventListener('visibilitychange', releaseAll);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', releaseAll);
      document.removeEventListener('visibilitychange', releaseAll);
    };
  }, [handleStartGame, handleToggleMute, handleTogglePause, isFullscreen]);

  // Defer loading compact WebP Canvas2D sprites until the player enters gameplay
  useEffect(() => {
    if (hud.phase !== 'playing' || spritesLoadedRef.current) return;
    spritesLoadedRef.current = true;
    const keys: Array<'neutral' | 'point' | 'aha' | 'happy'> = ['neutral', 'point', 'aha', 'happy'];
    keys.forEach((k) => {
      const img = new Image();
      img.decoding = 'async';
      img.onerror = () => {
        if (img.src !== PHOEBE_SPRITES[k].fallbackSrc) {
          img.src = PHOEBE_SPRITES[k].fallbackSrc;
        }
      };
      img.src = PHOEBE_SPRITES[k].srcSmall;
      spritesRef.current[k] = img;
    });
  }, [hud.phase]);

  // Isolated 60fps simulation and Canvas2D renderer (runs rAF only during active gameplay)
  useEffect(() => {
    const drawCurrentFrame = (timeSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      drawWorld(
        ctx,
        worldRef.current,
        particlesRef.current,
        timeSec,
        spritesRef.current,
        celebrateTimerRef.current
      );
    };

    drawCurrentFrame(performance.now() / 1000);

    if (hud.phase !== 'playing') {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);

      const keys = keysRef.current;
      const touch = touchInputRef.current;
      const left = keys.has('ArrowLeft') || keys.has('KeyA') || touch.left;
      const right = keys.has('ArrowRight') || keys.has('KeyD') || touch.right;
      const jumpHeld =
        keys.has('Space') ||
        keys.has('ArrowUp') ||
        keys.has('KeyW') ||
        touch.jumpHeld;

      const jumpJustPressed = jumpHeld && !prevJumpHeldRef.current;
      const jumpJustReleased = !jumpHeld && prevJumpHeldRef.current;
      prevJumpHeldRef.current = jumpHeld;

      const world = stepGameWorld(worldRef.current, dt, {
        left,
        right,
        jumpHeld,
        jumpJustPressed,
        jumpJustReleased,
      });

      // Dispatch audio and pooled particles for discrete events
      for (const ev of world.events) {
        if (ev.type === 'jump') {
          gameAudio.playJump();
          if (ev.x !== undefined && ev.y !== undefined) {
            spawnParticleBurst(ev.x, ev.y, ev.color ?? '#F6C945', 5);
          }
        } else if (ev.type === 'collect') {
          gameAudio.playCollect();
          celebrateTimerRef.current = 0.65;
          if (ev.x !== undefined && ev.y !== undefined) {
            spawnParticleBurst(ev.x, ev.y, ev.color ?? '#F6C945', 10);
          }
        } else if (ev.type === 'shield') {
          gameAudio.playShield();
          celebrateTimerRef.current = 0.75;
          if (ev.x !== undefined && ev.y !== undefined) {
            spawnParticleBurst(ev.x, ev.y, '#2DD4BF', 12);
          }
        } else if (ev.type === 'hurt') {
          gameAudio.playHurt();
          if (ev.x !== undefined && ev.y !== undefined) {
            spawnParticleBurst(ev.x, ev.y, '#EF4444', 14);
          }
        } else if (ev.type === 'victory') {
          gameAudio.playVictory();
          saveBestScore(world.bestScore);
          if (ev.x !== undefined && ev.y !== undefined) {
            spawnParticleBurst(ev.x, ev.y, '#F6C945', 22);
          }
        } else if (ev.type === 'defeat') {
          saveBestScore(world.bestScore);
        }
      }

      if (world.score > 0 && world.score >= world.bestScore) {
        saveBestScore(world.bestScore);
      }

      // Report discrete Passport milestones cleanly without triggering extra React re-renders every frame
      const stagesCleared = world.outcome === 'victory' ? 2 : world.level >= 2 ? 1 : 0;
      const won = world.outcome === 'victory';
      const milestoneCrossed =
        (world.bestScore >= 300 && lastReportedRef.current.score < 300) ||
        stagesCleared > lastReportedRef.current.stages ||
        (won && !lastReportedRef.current.won) ||
        (world.phase === 'gameover' && world.bestScore > lastReportedRef.current.score);
      if (milestoneCrossed) {
        lastReportedRef.current = {
          score: Math.max(lastReportedRef.current.score, world.bestScore),
          stages: Math.max(lastReportedRef.current.stages, stagesCleared),
          won: lastReportedRef.current.won || won,
        };
        progressCbRef.current(
          lastReportedRef.current.score,
          lastReportedRef.current.stages,
          lastReportedRef.current.won
        );
      }

      // Update pooled particles in-place
      const pool = particlesRef.current;
      for (let i = 0; i < pool.length; i++) {
        const pt = pool[i];
        if (!pt.active) continue;
        pt.life -= dt;
        if (pt.life <= 0) {
          pt.active = false;
          continue;
        }
        pt.vy += 320 * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
      }

      celebrateTimerRef.current = Math.max(0, celebrateTimerRef.current - dt);
      syncHudFromWorld(world);
      drawCurrentFrame(now / 1000);

      if (world.phase === 'playing') {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [hud.phase, spawnParticleBurst, syncHudFromWorld]);

  const needsExpandedMobileShell = !isFullscreen && hud.phase !== 'playing';
  const activeFactDisplay = lang === 'id' ? hud.activeFactId : hud.activeFact;
  const unlockedStarlightBadges = computeUnlockedBadges({
    ...createEmptyPassport(),
    starlightBestScore: Math.max(starlightBestScore, hud.bestScore),
    starlightWon: starlightWon || hud.outcome === 'victory',
  });
  const starlightBadges = SCIPLORA_BADGES.filter((b) => b.gameScope === 'starlight');

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#071120] p-2 sm:p-4'
          : 'relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#091426] shadow-2xl'
      }
    >
      {/* Mobile Dedicated Top HUD Bar (keeps 16:9 canvas unobstructed when playing inline on phones) */}
      {!isFullscreen && (hud.phase === 'playing' || hud.phase === 'paused') && (
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#071120] px-2.5 py-2 text-white sm:hidden">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <div className="flex items-center gap-0.5 shrink-0" aria-label={`Health ${hud.hp} of ${hud.maxHp}`}>
              {Array.from({ length: hud.maxHp }).map((_, idx) => {
                const filled = idx < hud.hp;
                return (
                  <svg key={`m-hp-${idx}`} viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
                    <path
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                      fill={filled ? '#E91E63' : 'rgba(255,255,255,0.18)'}
                    />
                  </svg>
                );
              })}
            </div>
            <span className="font-mono text-[11px] font-bold text-[#F6C945] tabular-nums whitespace-nowrap">
              ★{hud.starsCollected}/{hud.starsTarget}
            </span>
            <span className="font-mono text-[11px] font-bold text-[#2DD4BF] tabular-nums whitespace-nowrap">
              S{hud.level}/2
            </span>
            <span className="font-mono text-[11px] font-bold text-white tabular-nums whitespace-nowrap">
              {hud.score}pt
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              tabIndex={-1}
              onClick={handleToggleMute}
              aria-label={muted ? 'Unmute game audio [M]' : 'Mute game audio [M]'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white cursor-pointer"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              tabIndex={-1}
              onClick={handleTogglePause}
              aria-label={hud.phase === 'paused' ? 'Resume game [P]' : 'Pause game [P]'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white cursor-pointer"
            >
              {hud.phase === 'paused' ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              tabIndex={-1}
              onClick={handleStartGame}
              aria-label="Restart game [R]"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              tabIndex={-1}
              onClick={onToggleFullscreen}
              aria-label="Enter fullscreen"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white cursor-pointer"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div
        className={`relative mx-auto w-full overflow-hidden rounded-xl bg-[#0B192C] ${
          isFullscreen
            ? 'max-h-[94vh] max-w-[167vh] aspect-video'
            : needsExpandedMobileShell
              ? 'min-h-[370px] sm:min-h-0 sm:aspect-video'
              : 'aspect-video'
        }`}
      >
        <canvas
          ref={canvasRef}
          data-testid="sciplora-game-canvas"
          width={WORLD_WIDTH}
          height={WORLD_HEIGHT}
          tabIndex={0}
          aria-label="SciPlora Starlight Lab 2D game canvas"
          onClick={() => canvasRef.current?.focus()}
          className="block h-full w-full outline-none"
        />

        {/* TITLE SCREEN OVERLAY */}
        {hud.phase === 'title' && (
          <div className="absolute inset-0 z-20 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071120] via-[#13254A] to-[#23194D]">
            {/* Animated starry rainbow backdrop & floating official Phoebe */}
            <svg
              aria-hidden="true"
              viewBox="0 0 960 540"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="rainbowArc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E91E63" stopOpacity="0.15" />
                  <stop offset="35%" stopColor="#FACC15" stopOpacity="0.7" />
                  <stop offset="70%" stopColor="#2DD4BF" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#A855F7" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <path
                d="M370 360 Q640 85 910 295"
                fill="none"
                stroke="url(#rainbowArc)"
                strokeWidth="22"
                strokeLinecap="round"
                opacity="0.72"
              />
              <circle cx="80" cy="86" r="2.2" fill="#FACC15" opacity="0.7" />
              <circle cx="220" cy="64" r="1.8" fill="#7DD3FC" opacity="0.65" />
              <circle cx="485" cy="96" r="2.5" fill="#FACC15" opacity="0.85" />
              <circle cx="860" cy="98" r="3" fill="#F472B6" opacity="0.8" />
              {/* Discovery stars & prism on right */}
              <path
                d="M840 120 L878 190 L802 190 Z"
                fill="#E91E63"
                fillOpacity="0.85"
                stroke="#FFFDF5"
                strokeWidth="3"
              />
              <path
                d="M782 72 L790 90 L810 92 L795 105 L799 124 L782 114 L765 124 L769 105 L754 92 L774 90 Z"
                fill="#FACC15"
                stroke="#92400E"
                strokeWidth="2.5"
              />
              <path
                d="M895 215 L901 229 L916 231 L905 241 L908 256 L895 248 L882 256 L885 241 L874 231 L889 229 Z"
                fill="#FACC15"
                stroke="#92400E"
                strokeWidth="2"
              />
              {/* Soft twilight clouds */}
              <ellipse cx="690" cy="462" rx="190" ry="34" fill="#EEF2FF" fillOpacity="0.16" />
              <ellipse cx="520" cy="415" rx="90" ry="20" fill="#EEF2FF" fillOpacity="0.14" />
            </svg>

            {/* Official Phoebe character art on right third */}
            <img
              src={titlePhoebeFallback ? PHOEBE_SPRITES.point.fallbackSrc : PHOEBE_SPRITES.point.src}
              srcSet={titlePhoebeFallback ? undefined : PHOEBE_SPRITES.point.srcSet}
              sizes="(max-width: 640px) 160px, 320px"
              width={PHOEBE_SPRITES.point.width}
              height={PHOEBE_SPRITES.point.height}
              loading="lazy"
              decoding="async"
              onError={() => setTitlePhoebeFallback(true)}
              alt={lang === 'id' ? PHOEBE_SPRITES.point.altId : PHOEBE_SPRITES.point.alt}
              className="hidden animate-float-slow pointer-events-none absolute right-2 bottom-12 z-10 h-[52%] w-auto object-contain opacity-90 drop-shadow-[0_18px_28px_rgba(7,16,32,0.7)] sm:block sm:right-6 sm:bottom-6 sm:h-[82%] sm:opacity-100"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071120]/95 via-[#071120]/75 to-[#071120]/30 sm:via-[#071120]/65 sm:to-transparent"
            />

            <div className="relative z-10 flex h-full flex-col justify-between gap-4 p-5 sm:p-10">
              <div className="max-w-md pt-0.5 sm:pt-2">
                <SciPloraLogo size="sm" className="mb-2" />
                <svg viewBox="0 0 360 74" className="h-12 w-auto sm:h-16" role="img" aria-label="SciPlora Starlight Lab">
                  <text
                    x="0"
                    y="38"
                    fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
                    fontWeight="800"
                    fontSize="36"
                    fill="#F6C945"
                  >
                    Starlight Lab
                  </text>
                  <text
                    x="2"
                    y="62"
                    fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                    fontWeight="700"
                    fontSize="15"
                    fill="#F8FAFC"
                  >
                    {t.subtitle}
                  </text>
                </svg>

                <p className="mt-2 sm:mt-3 max-w-[260px] sm:max-w-sm text-xs sm:text-sm leading-relaxed text-slate-200">
                  {t.description}
                </p>

                <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    data-start="true"
                    onClick={handleStartGame}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D81B60] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-lg hover:bg-[#BE185D] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>{t.startAdventure}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleFullscreen}
                    aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-[#0B192C]/85 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#13294B] cursor-pointer"
                  >
                    {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                    <span>{isFullscreen ? t.exitFullscreen : t.fullscreen}</span>
                  </button>
                </div>
              </div>

              <p className="text-[11px] sm:text-xs font-medium text-slate-300">
                <span className="sm:hidden">{t.mobileHint}</span>
                <span className="hidden sm:inline">{t.desktopHint}</span>
                {t.bestScore} <span className="font-mono text-[#F6C945] tabular-nums">{hud.bestScore}</span>
              </p>
            </div>
          </div>
        )}

        {/* PLAYING HUD OVERLAY (Desktop/Tablet always, or Mobile Fullscreen only) */}
        {(hud.phase === 'playing' || hud.phase === 'paused') && (
          <div
            className={`pointer-events-none absolute inset-0 z-10 flex-col justify-between p-2.5 sm:p-4 ${
              isFullscreen ? 'flex' : 'hidden sm:flex'
            }`}
          >
            <div className="flex items-start justify-between gap-2 sm:gap-4">
              {/* Top-left vitality & telemetry */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 rounded-xl border border-white/15 bg-[#071120]/85 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-white shadow-md">
                <div className="flex items-center gap-1" aria-label={`Health ${hud.hp} of ${hud.maxHp}`}>
                  {Array.from({ length: hud.maxHp }).map((_, idx) => {
                    const filled = idx < hud.hp;
                    return (
                      <svg key={idx} viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true">
                        <path
                          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                          fill={filled ? '#E91E63' : 'rgba(255,255,255,0.18)'}
                          stroke="#071120"
                          strokeWidth="1.5"
                        />
                      </svg>
                    );
                  })}
                </div>

                <div className="h-4 w-px bg-white/15 sm:h-5" aria-hidden="true" />

                <div className="flex items-baseline gap-1">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">{t.stars}</span>
                  <span className="font-mono text-xs sm:text-base font-bold text-[#F6C945] tabular-nums" data-testid="hud-stars">
                    {hud.starsCollected}/{hud.starsTarget}
                  </span>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">{t.stage}</span>
                  <span className="font-mono text-xs sm:text-base font-bold text-[#2DD4BF] tabular-nums">
                    {hud.level}/2
                  </span>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">{t.score}</span>
                  <span className="font-mono text-xs sm:text-base font-bold text-white tabular-nums" data-testid="hud-score">
                    {hud.score}
                  </span>
                </div>
              </div>

              {/* Top-right utility buttons */}
              <div className="pointer-events-auto flex items-center gap-1.5">
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleToggleMute();
                  }}
                  aria-label={muted ? 'Unmute game audio [M]' : 'Mute game audio [M]'}
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-white/15 bg-[#071120]/85 text-white hover:bg-[#13294B] cursor-pointer"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleTogglePause();
                  }}
                  aria-label={hud.phase === 'paused' ? 'Resume game [P]' : 'Pause game [P]'}
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-white/15 bg-[#071120]/85 text-white hover:bg-[#13294B] cursor-pointer"
                >
                  {hud.phase === 'paused' ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleStartGame();
                  }}
                  aria-label="Restart game [R]"
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-white/15 bg-[#071120]/85 text-white hover:bg-[#13294B] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onToggleFullscreen();
                  }}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-white/15 bg-[#071120]/85 text-white hover:bg-[#13294B] cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Bottom bar: Science fact banner + fullscreen mobile touch buttons */}
            <div className="flex items-end justify-between gap-4">
              {isFullscreen && (
                <div className="pointer-events-auto flex items-center gap-2 sm:hidden">
                  <button
                    type="button"
                    aria-label="Move Left"
                    onPointerDown={() => { touchInputRef.current.left = true; }}
                    onPointerUp={() => { touchInputRef.current.left = false; }}
                    onPointerCancel={() => { touchInputRef.current.left = false; }}
                    onPointerLeave={() => { touchInputRef.current.left = false; }}
                    className="flex h-12 w-12 touch-none select-none items-center justify-center rounded-xl border border-white/25 bg-[#071120]/80 text-base font-bold text-white active:bg-white/20"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    aria-label="Move Right"
                    onPointerDown={() => { touchInputRef.current.right = true; }}
                    onPointerUp={() => { touchInputRef.current.right = false; }}
                    onPointerCancel={() => { touchInputRef.current.right = false; }}
                    onPointerLeave={() => { touchInputRef.current.right = false; }}
                    className="flex h-12 w-12 touch-none select-none items-center justify-center rounded-xl border border-white/25 bg-[#071120]/80 text-base font-bold text-white active:bg-white/20"
                  >
                    &rarr;
                  </button>
                </div>
              )}

              <div className="mx-auto hidden max-w-xl rounded-lg border border-white/10 bg-[#071120]/85 px-4 py-1.5 text-center text-xs font-medium text-slate-200 sm:block">
                <span className="font-bold text-[#F6C945]">{t.discoveryNote} </span>
                <span>{activeFactDisplay}</span>
              </div>

              {isFullscreen && (
                <div className="pointer-events-auto sm:hidden">
                  <button
                    type="button"
                    aria-label={t.jump}
                    onPointerDown={() => { touchInputRef.current.jumpHeld = true; }}
                    onPointerUp={() => { touchInputRef.current.jumpHeld = false; }}
                    onPointerCancel={() => { touchInputRef.current.jumpHeld = false; }}
                    onPointerLeave={() => { touchInputRef.current.jumpHeld = false; }}
                    className="flex h-12 touch-none select-none items-center justify-center rounded-xl bg-[#D81B60]/95 px-5 text-sm font-bold text-white active:bg-[#BE185D]"
                  >
                    {t.jump}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PAUSED MODAL */}
        {hud.phase === 'paused' && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#071120]/85 p-4">
            <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#0F213B] p-5 sm:p-6 text-center text-white shadow-2xl">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#F6C945]">
                {t.pausedTitle}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                {t.pausedCopy}
              </p>

              <div className="mt-5 sm:mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleTogglePause}
                  className="min-h-[44px] w-full rounded-xl bg-[#D81B60] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#BE185D] cursor-pointer"
                >
                  {t.resumeAdventure}
                </button>
                <button
                  type="button"
                  onClick={handleStartGame}
                  className="min-h-[44px] w-full rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15 cursor-pointer"
                >
                  {t.restartStage}
                </button>
                <button
                  type="button"
                  onClick={handleReturnToTitle}
                  className="min-h-[44px] w-full rounded-xl px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
                >
                  {t.backToTitle}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VICTORY / GAME OVER MODAL */}
        {hud.phase === 'gameover' && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#071120]/88 p-4">
            <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0F213B] p-5 sm:p-6 text-center text-white shadow-2xl">
              <img
                src={
                  modalPhoebeFallback
                    ? hud.outcome === 'victory'
                      ? PHOEBE_SPRITES.happy.fallbackSrc
                      : PHOEBE_SPRITES.gentle.fallbackSrc
                    : hud.outcome === 'victory'
                      ? PHOEBE_SPRITES.happy.srcSmall
                      : PHOEBE_SPRITES.gentle.srcSmall
                }
                width={320}
                height={480}
                loading="lazy"
                decoding="async"
                onError={() => setModalPhoebeFallback(true)}
                alt={
                  hud.outcome === 'victory'
                    ? lang === 'id'
                      ? PHOEBE_SPRITES.happy.altId
                      : PHOEBE_SPRITES.happy.alt
                    : lang === 'id'
                      ? PHOEBE_SPRITES.gentle.altId
                      : PHOEBE_SPRITES.gentle.alt
                }
                className="mx-auto mb-2 h-20 sm:h-24 w-auto object-contain"
              />
              <p className="font-display text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
                {hud.outcome === 'victory' ? t.victoryEyebrow : t.defeatEyebrow}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#F6C945]">
                {hud.outcome === 'victory' ? t.victoryTitle : t.defeatTitle}
              </h3>

              <div className="mt-4 sm:mt-5 grid grid-cols-3 gap-2.5 sm:gap-3 rounded-xl border border-white/10 bg-[#081324] p-3.5 sm:p-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase text-slate-400">{t.score}</p>
                  <p className="mt-1 font-mono text-lg sm:text-xl font-bold text-white tabular-nums">{hud.score}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase text-slate-400">{t.best}</p>
                  <p className="mt-1 font-mono text-lg sm:text-xl font-bold text-[#F6C945] tabular-nums">{hud.bestScore}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase text-slate-400">{t.stage}</p>
                  <p className="mt-1 font-mono text-lg sm:text-xl font-bold text-[#2DD4BF] tabular-nums">{hud.level}/2</p>
                </div>
              </div>

              <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-2.5 sm:flex">
                <button
                  type="button"
                  data-start="true"
                  onClick={handleStartGame}
                  className="min-h-[44px] flex-1 rounded-xl bg-[#D81B60] px-4 sm:px-5 py-2.5 text-sm font-bold text-white hover:bg-[#BE185D] cursor-pointer"
                >
                  {hud.outcome === 'victory' ? t.playAgain : t.tryAgain}
                </button>
                <button
                  type="button"
                  onClick={handleReturnToTitle}
                  className="min-h-[44px] rounded-xl border border-white/20 bg-white/10 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15 cursor-pointer"
                >
                  {t.titleScreen}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Dedicated Arcade Controller Deck Below Canvas (clear canvas, roomy thumb buttons + Discovery Note) */}
      {!isFullscreen && hud.phase === 'playing' && (
        <div className="border-t border-white/10 bg-[#071120] p-3 text-white sm:hidden">
          <div className="mb-2.5 rounded-lg border border-white/10 bg-[#0F213B] px-3 py-1.5 text-xs text-slate-200">
            <span className="font-bold text-[#F6C945]">{t.discoveryNote} </span>
            <span>{activeFactDisplay}</span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label={t.moveLeft}
                onPointerDown={() => { touchInputRef.current.left = true; }}
                onPointerUp={() => { touchInputRef.current.left = false; }}
                onPointerCancel={() => { touchInputRef.current.left = false; }}
                onPointerLeave={() => { touchInputRef.current.left = false; }}
                className="flex h-13 w-16 touch-none select-none items-center justify-center rounded-xl border border-white/20 bg-[#13294B] text-xl font-bold text-white active:bg-[#2DD4BF] active:text-[#071120]"
              >
                &larr;
              </button>
              <button
                type="button"
                aria-label={t.moveRight}
                onPointerDown={() => { touchInputRef.current.right = true; }}
                onPointerUp={() => { touchInputRef.current.right = false; }}
                onPointerCancel={() => { touchInputRef.current.right = false; }}
                onPointerLeave={() => { touchInputRef.current.right = false; }}
                className="flex h-13 w-16 touch-none select-none items-center justify-center rounded-xl border border-white/20 bg-[#13294B] text-xl font-bold text-white active:bg-[#2DD4BF] active:text-[#071120]"
              >
                &rarr;
              </button>
            </div>

            <button
              type="button"
              aria-label={t.jump}
              onPointerDown={() => { touchInputRef.current.jumpHeld = true; }}
              onPointerUp={() => { touchInputRef.current.jumpHeld = false; }}
              onPointerCancel={() => { touchInputRef.current.jumpHeld = false; }}
              onPointerLeave={() => { touchInputRef.current.jumpHeld = false; }}
              className="flex h-13 min-w-[112px] touch-none select-none items-center justify-center rounded-xl bg-[#D81B60] px-6 text-sm font-extrabold uppercase tracking-wide text-white shadow-md active:bg-[#BE185D]"
            >
              {t.jump}
            </button>
          </div>
        </div>
      )}

      {/* Starlight Lab Star Badges Footer Strip (when inline) */}
      {!isFullscreen && (
        <div className="border-t border-white/10 bg-[#071120]/90 px-4 py-3 sm:px-6">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#F6C945]">
              {t.badgesHeading}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
              {starlightBadges.map((badge) => {
                const earned = unlockedStarlightBadges.has(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs ${
                      earned
                        ? 'border-[#F6C945]/50 bg-[#F6C945]/10 text-white'
                        : 'border-white/10 bg-white/5 text-slate-400'
                    }`}
                  >
                    <span className={earned ? '' : 'grayscale opacity-50'} aria-hidden="true">
                      {badge.emoji}
                    </span>
                    <span className="font-bold">
                      {lang === 'id' ? badge.titleId : badge.titleEn}
                    </span>
                    <span className="hidden md:inline text-[11px] opacity-80">
                      — {lang === 'id' ? badge.descId : badge.descEn}
                    </span>
                    {earned && (
                      <Star className="h-3.5 w-3.5 shrink-0 fill-[#F6C945] text-[#F6C945]" aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function drawWorld(
  ctx: CanvasRenderingContext2D,
  world: GameWorld,
  particles: Particle[],
  timeSec: number,
  sprites: Partial<Record<'neutral' | 'point' | 'aha' | 'happy', HTMLImageElement>>,
  celebrateTimer: number
) {
  ctx.save();

  // Apply subtle trauma screen shake
  if (world.trauma > 0.01) {
    const mag = world.trauma * world.trauma * 10;
    const sx = (Math.sin(timeSec * 57) * mag);
    const sy = (Math.cos(timeSec * 43) * mag);
    ctx.translate(sx, sy);
  }

  // Deep starry twilight sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, world.height);
  skyGrad.addColorStop(0, '#091529');
  skyGrad.addColorStop(0.55, '#12264A');
  skyGrad.addColorStop(1, '#1B2D59');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, world.width, world.height);

  // Ambient twinkling background stars
  for (let i = 0; i < 28; i++) {
    const sx = ((i * 173) % (world.width - 40)) + 20;
    const sy = ((i * 97) % 340) + 20;
    const alpha = 0.25 + 0.55 * Math.abs(Math.sin(timeSec * 1.6 + i));
    ctx.fillStyle = i % 3 === 0 ? `rgba(250, 204, 21, ${alpha})` : `rgba(186, 230, 253, ${alpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, i % 4 === 0 ? 2.5 : 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant ringed planet matching SciPlora branding
  ctx.save();
  ctx.translate(790, 108);
  ctx.fillStyle = 'rgba(168, 85, 247, 0.32)';
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(246, 201, 69, 0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 56, 13, -0.25, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Platforms
  for (const plat of world.platforms) {
    if (plat.id === 1) {
      // Main ground lab deck
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
      ctx.fillStyle = '#2DD4BF';
      ctx.fillRect(plat.x, plat.y, plat.w, 6);
    } else {
      // Floating cloud-lab platforms
      ctx.fillStyle = '#EEF2FF';
      ctx.beginPath();
      ctx.roundRect(plat.x, plat.y, plat.w, plat.h, 11);
      ctx.fill();
      ctx.fillStyle = '#C7D2FE';
      ctx.fillRect(plat.x + 12, plat.y + plat.h - 6, plat.w - 24, 4);
    }
  }

  // Collectibles (Stars, Rainbow Prisms, Bubble Shields)
  for (const item of world.collectibles) {
    if (item.collected) continue;
    const bobY = item.y + Math.sin(timeSec * 3.5 + item.bobPhase) * 5;
    ctx.save();
    ctx.translate(item.x, bobY);

    if (item.kind === 'star') {
      drawFivePointStar(ctx, 0, 0, item.r, item.r * 0.48, '#FACC15', '#92400E');
    } else if (item.kind === 'prism') {
      // Rainbow glowing crystal prism
      ctx.fillStyle = '#E91E63';
      ctx.strokeStyle = '#FFFDF5';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -item.r);
      ctx.lineTo(item.r, item.r * 0.75);
      ctx.lineTo(-item.r, item.r * 0.75);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Soap bubble shield orb
      ctx.fillStyle = 'rgba(45, 212, 191, 0.28)';
      ctx.strokeStyle = '#5EEAD4';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, item.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath();
      ctx.arc(-5, -5, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Hazards (3 distinct silhouettes & colors)
  for (const h of world.hazards) {
    ctx.save();
    ctx.translate(h.x, h.y);
    if (h.policy === 'patroller') {
      // Storm cloud puff
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, h.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Angry little eyes
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-7, -3, 4, 4);
      ctx.fillRect(3, -3, 4, 4);
    } else if (h.policy === 'zigzag') {
      // Electric lightning orb
      ctx.rotate(timeSec * 3);
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2;
      drawFivePointStar(ctx, 0, 0, h.r + 2, h.r * 0.45, '#F59E0B', '#78350F');
    } else {
      // Bouncing grumpy germ
      ctx.fillStyle = '#EF4444';
      ctx.strokeStyle = '#7F1D1D';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, h.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-5, -3, 3.5, 0, Math.PI * 2);
      ctx.arc(5, -3, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Pooled particles
  for (let i = 0; i < particles.length; i++) {
    const pt = particles[i];
    if (!pt.active) continue;
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Player (Official Phoebe Character Sprite)
  const p = world.player;
  const hurtBlink = p.invulnTimer > 0 && Math.floor(timeSec * 14) % 2 === 0;
  ctx.save();
  ctx.translate(p.x + p.w / 2, p.y + p.h);
  ctx.scale(p.scaleX * p.facing, p.scaleY);
  if (hurtBlink) {
    ctx.globalAlpha = 0.52;
  }

  // Bubble shield ring
  if (p.shieldTimer > 0) {
    ctx.strokeStyle = '#5EEAD4';
    ctx.fillStyle = 'rgba(45, 212, 191, 0.16)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -34, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  const poseKey: 'neutral' | 'point' | 'aha' | 'happy' =
    celebrateTimer > 0
      ? 'happy'
      : !p.onGround
        ? 'aha'
        : Math.abs(p.vx) > 25
          ? 'point'
          : 'neutral';

  const spriteImg = sprites[poseKey] ?? sprites.neutral;
  if (spriteImg && spriteImg.complete && spriteImg.naturalWidth > 0) {
    const targetH = 74;
    const aspect = spriteImg.naturalWidth / spriteImg.naturalHeight;
    const targetW = targetH * aspect;
    const strideBob = p.onGround && Math.abs(p.vx) > 25 ? Math.abs(Math.sin(p.walkDistance * 0.12)) * 4 : 0;
    ctx.drawImage(spriteImg, -targetW / 2, -targetH - strideBob + 3, targetW, targetH);
  } else {
    // Minimal fallback while PNG finishes decoding on initial frame
    ctx.fillStyle = '#F472B6';
    ctx.beginPath();
    ctx.roundRect(-14, -40, 28, 36, 8);
    ctx.fill();
  }

  ctx.restore();

  ctx.restore();
}

function drawFivePointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  fill: string,
  stroke: string
) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.stroke();
}
