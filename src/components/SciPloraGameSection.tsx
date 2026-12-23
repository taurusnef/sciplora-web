import { BookOpenText, ExternalLink, FolderUp, Gamepad2, Globe, Magnet, Maximize2, Minimize2, Palette, Puzzle } from 'lucide-react';
import { Suspense, lazy, useEffect, useState, type FormEvent } from 'react';
import type { DiscoveryPassportState } from '../data/discoveryPassport';
import { validateWebExportUrl } from '../data/sciploraCatalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';

const SciPloraCanvasGame = lazy(() =>
  import('./SciPloraCanvasGame').then((mod) => ({ default: mod.SciPloraCanvasGame }))
);
const SciPloraPuzzleGame = lazy(() =>
  import('./SciPloraPuzzleGame').then((mod) => ({ default: mod.SciPloraPuzzleGame }))
);
const ColorMixerGame = lazy(() =>
  import('./ColorMixerGame').then((mod) => ({ default: mod.ColorMixerGame }))
);
const MagnetDetectiveGame = lazy(() =>
  import('./MagnetDetectiveGame').then((mod) => ({ default: mod.MagnetDetectiveGame }))
);
const WordBuilderGame = lazy(() =>
  import('./WordBuilderGame').then((mod) => ({ default: mod.WordBuilderGame }))
);

function GameLoadingPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex min-h-[320px] sm:aspect-video w-full flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#071120] p-6 text-center text-slate-300">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-[#F6C945]" aria-hidden="true" />
      <p className="mt-3 font-display text-sm font-semibold text-white">{label}</p>
    </div>
  );
}

interface SciPloraGameSectionProps {
  lang: Language;
  passport: DiscoveryPassportState;
  autostart?: boolean;
  isFullscreen: boolean;
  onSetFullscreen: (val: boolean) => void;
  onStarlightProgress: (score: number, stagesCleared: number, won: boolean) => void;
  onPuzzleSolved: (levelId: string, earnedRating: number) => void;
  onColorChallengeSolved: (challengeId: string) => void;
  onColorFreeMix: () => void;
  onWordBuilderLevelComplete: (level: number) => void;
  onWordBuilderWordComplete: (wordId: string) => void;
  onWordBuilderSessionComplete: () => void;
}

export function SciPloraGameSection({
  lang,
  passport,
  autostart = false,
  isFullscreen,
  onSetFullscreen,
  onStarlightProgress,
  onPuzzleSolved,
  onColorChallengeSolved,
  onColorFreeMix,
  onWordBuilderLevelComplete,
  onWordBuilderWordComplete,
  onWordBuilderSessionComplete,
}: SciPloraGameSectionProps) {
  const [arcadeTab, setArcadeTab] = useState<'playable' | 'puzzle' | 'color-mixer' | 'magnet' | 'word-builder' | 'web-export'>('playable');
  const [exportInput, setExportInput] = useState('./game/index.html');
  const [activeExportUrl, setActiveExportUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const t = TRANSLATIONS[lang].gameSection;
  const activeGameTitle = arcadeTab === 'playable'
    ? t.tabStarlight
    : arcadeTab === 'puzzle'
      ? t.tabPuzzle
      : arcadeTab === 'color-mixer'
        ? t.tabColorMixer
        : arcadeTab === 'magnet'
          ? t.tabMagnet
          : arcadeTab === 'word-builder'
            ? t.tabWordBuilder
            : t.tabWebExport;

  useEffect(() => {
    if (!isFullscreen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isFullscreen]);

  const handleLoadExport = (e: FormEvent) => {
    e.preventDefault();
    const res = validateWebExportUrl(exportInput);
    if (!res.valid) {
      setExportError(res.error ?? 'Invalid build path.');
      return;
    }
    setExportError(null);
    setActiveExportUrl(res.normalizedUrl);
  };

  return (
    <section
      id="game"
      className={`bg-gradient-to-b from-[#0B192C] via-[#102344] to-[#0B192C] text-slate-100 ${isFullscreen ? 'fixed inset-0 z-50 h-[100dvh] overflow-y-auto overscroll-contain py-2 sm:py-4' : 'scroll-mt-20 py-12 sm:py-20'}`}
    >
      <div className={`mx-auto w-full px-4 sm:px-6 ${isFullscreen ? 'flex min-h-full max-w-none flex-col' : 'max-w-6xl'}`}>
        {isFullscreen && (
          <div className="mb-2 flex min-h-12 items-center justify-between gap-3 border-b border-white/10 pb-2">
            <p className="truncate font-display text-sm font-bold text-white sm:text-base">{activeGameTitle}</p>
            {arcadeTab !== 'playable' && (
              <button
                type="button"
                onClick={() => onSetFullscreen(false)}
                aria-label={t.exitFullscreen}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm font-bold text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6C945]"
              >
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.exitFullscreen}</span>
              </button>
            )}
          </div>
        )}
        <div className={`flex flex-col gap-5 sm:gap-6 ${isFullscreen ? 'hidden' : ''}`}>
          <div className="w-full">
            <p className="font-display text-sm font-bold text-[#F6C945]">
              {t.eyebrow}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-2 w-full text-sm sm:text-base text-slate-300">
              {t.subtitle}
            </p>
          </div>

          {/* Arcade Mode Segmented Tabs (4 balanced mobile buttons in 2x2 grid) */}
          <div
            className="grid w-full grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#071120] p-1.5 sm:grid-cols-3 lg:grid-cols-6"
            role="tablist"
            aria-label="SciPlora game arcade modes"
          >
            <button
              id="arcade-tab-playable"
              type="button"
              role="tab"
              aria-selected={arcadeTab === 'playable'}
              aria-controls="arcade-tabpanel"
              onClick={() => setArcadeTab('playable')}
              className={`inline-flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 sm:px-3 py-2 text-[11px] sm:text-sm font-semibold leading-tight text-center transition-colors cursor-pointer ${
                arcadeTab === 'playable'
                  ? 'bg-[#D81B60] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Gamepad2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">{t.tabStarlight}</span>
            </button>

            <button
              id="arcade-tab-puzzle"
              type="button"
              role="tab"
              aria-selected={arcadeTab === 'puzzle'}
              aria-controls="arcade-tabpanel"
              onClick={() => setArcadeTab('puzzle')}
              className={`inline-flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 sm:px-3 py-2 text-[11px] sm:text-sm font-semibold leading-tight text-center transition-colors cursor-pointer ${
                arcadeTab === 'puzzle'
                  ? 'bg-[#F6C945] text-[#071120]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Puzzle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">{t.tabPuzzle}</span>
            </button>

            <button
              id="arcade-tab-color-mixer"
              type="button"
              role="tab"
              aria-selected={arcadeTab === 'color-mixer'}
              aria-controls="arcade-tabpanel"
              onClick={() => setArcadeTab('color-mixer')}
              className={`inline-flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 sm:px-3 py-2 text-[11px] sm:text-sm font-semibold leading-tight text-center transition-colors cursor-pointer ${
                arcadeTab === 'color-mixer'
                  ? 'bg-[#2DD4BF] text-[#071120]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Palette className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">{t.tabColorMixer}</span>
            </button>

            <button
              id="arcade-tab-magnet"
              type="button"
              role="tab"
              aria-selected={arcadeTab === 'magnet'}
              aria-controls="arcade-tabpanel"
              onClick={() => setArcadeTab('magnet')}
              className={`inline-flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 sm:px-3 py-2 text-[11px] sm:text-sm font-semibold leading-tight text-center transition-colors cursor-pointer ${
                arcadeTab === 'magnet'
                  ? 'bg-[#F472B6] text-[#071120]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Magnet className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">{t.tabMagnet}</span>
            </button>

            <button
              id="arcade-tab-word-builder"
              type="button"
              role="tab"
              aria-selected={arcadeTab === 'word-builder'}
              aria-controls="arcade-tabpanel"
              onClick={() => setArcadeTab('word-builder')}
              className={`inline-flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 sm:px-3 py-2 text-[11px] sm:text-sm font-semibold leading-tight text-center transition-colors cursor-pointer ${
                arcadeTab === 'word-builder'
                  ? 'bg-[#2DD4BF] text-[#071120]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <BookOpenText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">{t.tabWordBuilder}</span>
            </button>

            <button
              id="arcade-tab-web-export"
              type="button"
              role="tab"
              aria-selected={arcadeTab === 'web-export'}
              aria-controls="arcade-tabpanel"
              onClick={() => setArcadeTab('web-export')}
              className={`inline-flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 sm:px-3 py-2 text-[11px] sm:text-sm font-semibold leading-tight text-center transition-colors cursor-pointer ${
                arcadeTab === 'web-export'
                  ? 'bg-[#781FA2] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <FolderUp className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">{t.tabWebExport}</span>
            </button>
          </div>
        </div>

        {/* Arcade Viewport */}
        <div
          id="arcade-tabpanel"
          role="tabpanel"
          aria-labelledby={`arcade-tab-${arcadeTab}`}
          className={isFullscreen ? 'flex min-h-0 flex-1 flex-col' : 'mt-6 sm:mt-8'}
        >
          {!isFullscreen && arcadeTab !== 'playable' && (
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => onSetFullscreen(true)}
                aria-label={t.enterFullscreen}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 bg-[#071120]/80 px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6C945]"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.enterFullscreen}</span>
              </button>
            </div>
          )}
          {arcadeTab === 'playable' ? (
            <Suspense fallback={<GameLoadingPlaceholder label={t.loadingStarlight} />}>
              <SciPloraCanvasGame
                lang={lang}
                starlightBestScore={passport.starlightBestScore}
                starlightWon={passport.starlightWon}
                autostart={autostart}
                isFullscreen={isFullscreen}
                onToggleFullscreen={() => onSetFullscreen(!isFullscreen)}
                onStarlightProgress={onStarlightProgress}
              />
            </Suspense>
          ) : arcadeTab === 'puzzle' ? (
            <Suspense fallback={<GameLoadingPlaceholder label={t.loadingPuzzle} />}>
              <SciPloraPuzzleGame
                lang={lang}
                progressByLevel={passport.puzzleStarsByLevel}
                onPuzzleSolved={onPuzzleSolved}
              />
            </Suspense>
          ) : arcadeTab === 'color-mixer' ? (
            <Suspense fallback={<GameLoadingPlaceholder label={t.loadingColorMixer} />}>
              <ColorMixerGame
                lang={lang}
                solvedChallenges={passport.colorChallengesSolved}
                onChallengeSolved={onColorChallengeSolved}
                onFreeMix={onColorFreeMix}
              />
            </Suspense>
          ) : arcadeTab === 'magnet' ? (
            <Suspense fallback={<GameLoadingPlaceholder label={t.loadingMagnet} />}>
              <MagnetDetectiveGame lang={lang} />
            </Suspense>
          ) : arcadeTab === 'word-builder' ? (
            <Suspense fallback={<GameLoadingPlaceholder label={t.loadingWordBuilder} />}>
              <WordBuilderGame
                lang={lang}
                completedLevels={passport.wordBuilderLevelsCompleted}
                completedWords={passport.wordBuilderWordsCompleted}
                completedSessions={passport.wordBuilderSessionsCompleted}
                onLevelComplete={onWordBuilderLevelComplete}
                onWordComplete={onWordBuilderWordComplete}
                onSessionComplete={onWordBuilderSessionComplete}
              />
            </Suspense>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
              {/* Left: Export Launcher Viewport */}
              <div className="lg:col-span-8">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#071120]">
                  {activeExportUrl ? (
                    <div className="aspect-video w-full bg-black">
                      <iframe
                        src={activeExportUrl}
                        title="SciPlora Exported Web Game"
                        className="h-full w-full border-0"
                        allow="autoplay; fullscreen; gamepad"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="flex min-h-[260px] sm:aspect-video w-full flex-col items-center justify-center p-6 sm:p-8 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-[#2DD4BF]">
                        <Globe className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-lg sm:text-xl font-bold text-white">
                        {t.exportReadyTitle}
                      </h3>
                      <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-slate-300">
                        {t.exportReadyCopyPrefix}{' '}
                        <code className="font-mono text-[#F6C945]">public/game/</code>{' '}
                        {t.exportReadyCopyMid}{' '}
                        <code className="font-mono text-[#F6C945]">./game/index.html</code>
                        {t.exportReadyCopySuffix}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Export Configuration & Engine Checklist */}
              <div className="lg:col-span-4">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#0F213B] p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {t.exportPanelTitle}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">
                      {t.exportPanelCopy}
                    </p>

                    <form onSubmit={handleLoadExport} className="mt-4 space-y-3" noValidate>
                      <div>
                        <label htmlFor="web-export-url" className="block text-xs font-semibold text-slate-200">
                          {t.exportUrlLabel}
                        </label>
                        <input
                          id="web-export-url"
                          type="text"
                          value={exportInput}
                          onChange={(e) => setExportInput(e.target.value)}
                          placeholder="./game/index.html or https://..."
                          className="mt-1.5 min-h-[42px] w-full rounded-xl border border-white/20 bg-[#071120] px-3.5 py-2 font-mono text-xs text-white placeholder:text-slate-500 focus:border-[#F6C945] focus:outline-none"
                        />
                        {exportError && (
                          <p className="mt-1.5 text-xs font-medium text-rose-400" role="alert">
                            {exportError}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="submit"
                          className="min-h-[42px] flex-1 rounded-xl bg-[#2DD4BF] px-4 py-2 text-sm font-bold text-[#071120] hover:bg-[#5EEAD4] transition-colors cursor-pointer"
                        >
                          {t.loadBuild}
                        </button>
                        {activeExportUrl && (
                          <a
                            href={activeExportUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t.openNewTab}
                            className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-white/20 px-3 text-slate-200 hover:bg-white/10"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </form>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-300 space-y-2">
                    <p className="font-semibold text-[#F6C945]">{t.exportTipsTitle}</p>
                    <p>{t.exportTip1}</p>
                    <p>{t.exportTip2}</p>
                    <p>{t.exportTip3}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
