import { ArrowUp, Gamepad2, PlayCircle, Clapperboard } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Language } from '../i18n/translations';

interface MobileQuickNavProps {
  lang: Language;
}

export function MobileQuickNav({ lang }: MobileQuickNavProps) {
  const [gameSectionVisible, setGameSectionVisible] = useState(false);
  const labels = lang === 'id'
    ? { top: 'Atas', videos: 'Video', episodes: 'Episode', games: 'Game' }
    : { top: 'Top', videos: 'Videos', episodes: 'Episodes', games: 'Games' };

  useEffect(() => {
    const gameSection = document.getElementById('game');
    if (!gameSection || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      setGameSectionVisible(entry.isIntersecting);
    }, { threshold: 0.01 });
    observer.observe(gameSection);
    return () => observer.disconnect();
  }, []);

  if (gameSectionVisible) return null;

  return (
    <nav
      aria-label={lang === 'id' ? 'Navigasi cepat' : 'Quick navigation'}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0B192C]/95 shadow-[0_-8px_24px_rgba(7,16,32,0.18)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-4 gap-1 px-2 pt-2">
        <a
          href="#top"
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[10px] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          <span>{labels.top}</span>
        </a>
        <a
          href="#playlists"
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[10px] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
        >
          <PlayCircle className="h-4 w-4" aria-hidden="true" />
          <span>{labels.videos}</span>
        </a>
        <a
          href="#episodes"
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[10px] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
        >
          <Clapperboard className="h-4 w-4" aria-hidden="true" />
          <span>{labels.episodes}</span>
        </a>
        <a
          href="#game"
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[10px] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
        >
          <Gamepad2 className="h-4 w-4" aria-hidden="true" />
          <span>{labels.games}</span>
        </a>
      </div>
    </nav>
  );
}
