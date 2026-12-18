import { ExternalLink, FolderUp, Gamepad2, Globe, Puzzle } from 'lucide-react';
import { Suspense, lazy, useState, type FormEvent } from 'react';
import { validateWebExportUrl } from '../data/sciploraCatalog';

const SciPloraCanvasGame = lazy(() =>
  import('./SciPloraCanvasGame').then((mod) => ({ default: mod.SciPloraCanvasGame }))
);
const SciPloraPuzzleGame = lazy(() =>
  import('./SciPloraPuzzleGame').then((mod) => ({ default: mod.SciPloraPuzzleGame }))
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
  autostart?: boolean;
  isFullscreen: boolean;
  onSetFullscreen: (val: boolean) => void;
}

export function SciPloraGameSection({
  autostart = false,
  isFullscreen,
  onSetFullscreen,
}: SciPloraGameSectionProps) {
  const [arcadeTab, setArcadeTab] = useState<'playable' | 'puzzle' | 'web-export'>('playable');
  const [exportInput, setExportInput] = useState('./game/index.html');
  const [activeExportUrl, setActiveExportUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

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
      className="bg-gradient-to-b from-[#0B192C] via-[#102344] to-[#0B192C] py-12 text-slate-100 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-display text-sm font-bold text-[#F6C945]">
              SciPlora: The Web Game Project
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Play &amp; Host SciPlora Web Builds
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Jump into the Starlight Lab adventure, solve Wonder Beam science puzzles with Phoebe, or switch to the Web Export Slot to launch your exported Unity, Godot, or HTML5 build.
            </p>
          </div>

          {/* Arcade Mode Segmented Tabs */}
          <div
            className="grid w-full grid-cols-3 gap-1 rounded-xl border border-white/10 bg-[#071120] p-1 sm:flex sm:w-auto sm:shrink-0 sm:items-center sm:p-1.5"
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
              className={`inline-flex min-h-[44px] sm:min-h-[40px] flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-lg px-2 py-2 sm:px-3.5 text-[11px] sm:text-sm font-semibold leading-tight text-center transition-colors sm:whitespace-nowrap shrink-0 cursor-pointer ${
                arcadeTab === 'playable'
                  ? 'bg-[#D81B60] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Gamepad2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Play Starlight Lab</span>
            </button>

            <button
              id="arcade-tab-puzzle"
              type="button"
              role="tab"
              aria-selected={arcadeTab === 'puzzle'}
              aria-controls="arcade-tabpanel"
              onClick={() => setArcadeTab('puzzle')}
              className={`inline-flex min-h-[44px] sm:min-h-[40px] flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-lg px-2 py-2 sm:px-3.5 text-[11px] sm:text-sm font-semibold leading-tight text-center transition-colors sm:whitespace-nowrap shrink-0 cursor-pointer ${
                arcadeTab === 'puzzle'
                  ? 'bg-[#F6C945] text-[#071120]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Puzzle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Science Puzzle</span>
            </button>

            <button
              id="arcade-tab-web-export"
              type="button"
              role="tab"
              aria-selected={arcadeTab === 'web-export'}
              aria-controls="arcade-tabpanel"
              onClick={() => setArcadeTab('web-export')}
              className={`inline-flex min-h-[44px] sm:min-h-[40px] flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-lg px-2 py-2 sm:px-3.5 text-[11px] sm:text-sm font-semibold leading-tight text-center transition-colors sm:whitespace-nowrap shrink-0 cursor-pointer ${
                arcadeTab === 'web-export'
                  ? 'bg-[#781FA2] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <FolderUp className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Web Export Slot</span>
            </button>
          </div>
        </div>

        {/* Arcade Viewport */}
        <div
          id="arcade-tabpanel"
          role="tabpanel"
          aria-labelledby={`arcade-tab-${arcadeTab}`}
          className="mt-6 sm:mt-8"
        >
          {arcadeTab === 'playable' ? (
            <Suspense fallback={<GameLoadingPlaceholder label="Loading Starlight Lab…" />}>
              <SciPloraCanvasGame
                autostart={autostart}
                isFullscreen={isFullscreen}
                onToggleFullscreen={() => onSetFullscreen(!isFullscreen)}
              />
            </Suspense>
          ) : arcadeTab === 'puzzle' ? (
            <Suspense fallback={<GameLoadingPlaceholder label="Loading Science Puzzle…" />}>
              <SciPloraPuzzleGame />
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
                        Ready for Your SciPlora Web Export
                      </h3>
                      <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-slate-300">
                        Place your exported HTML5/WebGL game files inside <code className="font-mono text-[#F6C945]">public/game/</code> and launch <code className="font-mono text-[#F6C945]">./game/index.html</code>, or paste a hosted build URL below.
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
                      Launch Exported Build
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">
                      Test your Unity WebGL, Godot HTML5, or Construct/Phaser export directly inside this frame.
                    </p>

                    <form onSubmit={handleLoadExport} className="mt-4 space-y-3" noValidate>
                      <div>
                        <label htmlFor="web-export-url" className="block text-xs font-semibold text-slate-200">
                          Game Build Path or URL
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
                          Load Build
                        </button>
                        {activeExportUrl && (
                          <a
                            href={activeExportUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open exported game in new tab"
                            className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-white/20 px-3 text-slate-200 hover:bg-white/10"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </form>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-300 space-y-2">
                    <p className="font-semibold text-[#F6C945]">Export Tips for Web:</p>
                    <p>1. Export with relative asset paths and gzip/brotli disabled or standard HTTP headers.</p>
                    <p>2. Copy the folder containing <code className="font-mono text-white">index.html</code> into <code className="font-mono text-white">public/game/</code>.</p>
                    <p>3. Click Load Build above to playtest inside the SciPlora portal.</p>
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
