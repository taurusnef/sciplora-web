import { Gamepad2, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { SciPloraLogo } from './SciPloraLogo';

interface NavbarProps {
  onPlayGame: () => void;
}

export function Navbar({ onPlayGame }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B192C]/95 backdrop-blur-md text-slate-100">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-3.5 sm:gap-8 sm:px-6">
        {/* Zone 1: Official SciPlora Main Logo */}
        <a
          href="#top"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          aria-label="SciPlora home"
        >
          <SciPloraLogo size="sm" priority />
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-200" aria-label="Main navigation">
          <a
            href="#playlists"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F6C945] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          >
            Playlists
          </a>
          <a
            href="#episodes"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F6C945] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          >
            Episodes
          </a>
          <a
            href="#game"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F6C945] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          >
            SciPlora Game
          </a>
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F6C945] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          >
            About Phoebe
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onPlayGame();
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 sm:gap-2 rounded-xl bg-[#D81B60] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#BE185D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
          >
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            <span>Play Game</span>
          </button>

          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 text-slate-200 hover:bg-white/10 md:hidden cursor-pointer"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0B192C] px-4 py-3 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            <a
              href="#playlists"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
            >
              Playlists
            </a>
            <a
              href="#episodes"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
            >
              Episodes
            </a>
            <a
              href="#game"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
            >
              SciPlora Game
            </a>
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
            >
              About Phoebe
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
