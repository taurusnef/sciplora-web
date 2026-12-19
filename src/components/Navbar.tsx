import { Gamepad2, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { SciPloraLogo } from './SciPloraLogo';

interface NavbarProps {
  lang: Language;
  onSetLang: (lang: Language) => void;
  onPlayGame: () => void;
}

export function Navbar({ lang, onSetLang, onPlayGame }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  return (
    <header className="relative z-40 border-b border-white/10 bg-[#0B192C]/95 text-slate-100 md:sticky md:top-0 md:backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-6 sm:px-6">
        {/* Zone 1: Official SciPlora Main Logo */}
        <a
          href="#top"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          aria-label="SciPlora home"
        >
          <SciPloraLogo size="sm" priority />
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200" aria-label="Main navigation">
          <a
            href="#playlists"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F6C945] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          >
            {t.playlists}
          </a>
          <a
            href="#episodes"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F6C945] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          >
            {t.episodes}
          </a>
          <a
            href="#game"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F6C945] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          >
            {t.game}
          </a>
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F6C945] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6C945]"
          >
            {t.about}
          </a>
        </nav>

        {/* Zone 3: Language toggle + Primary CTA + Mobile menu */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={t.langLabel}
            className="inline-flex items-center rounded-xl border border-white/15 bg-[#071120] p-0.5"
          >
            <button
              type="button"
              data-testid="lang-toggle-en"
              aria-pressed={lang === 'en'}
              onClick={() => onSetLang('en')}
              className={`min-h-[38px] rounded-lg px-2 sm:px-2.5 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#F6C945] text-[#0B192C]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              data-testid="lang-toggle-id"
              aria-pressed={lang === 'id'}
              onClick={() => onSetLang('id')}
              className={`min-h-[38px] rounded-lg px-2 sm:px-2.5 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer ${
                lang === 'id'
                  ? 'bg-[#F6C945] text-[#0B192C]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onPlayGame();
            }}
            className="hidden min-h-[42px] items-center gap-1.5 rounded-xl bg-[#D81B60] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#BE185D] md:inline-flex md:shrink-0 md:whitespace-nowrap md:cursor-pointer md:focus-visible:outline-2 md:focus-visible:outline-offset-2 md:focus-visible:outline-[#F6C945]"
          >
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            <span>{t.playGame}</span>
          </button>

          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 text-slate-200 hover:bg-white/10 md:hidden cursor-pointer"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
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
              {t.playlists}
            </a>
            <a
              href="#episodes"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
            >
              {t.episodes}
            </a>
            <a
              href="#game"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
            >
              {t.game}
            </a>
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
            >
              {t.about}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
