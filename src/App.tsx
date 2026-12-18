import { useState } from 'react';
import { AboutPhoebeSection } from './components/AboutPhoebeSection';
import { EpisodesExplorer } from './components/EpisodesExplorer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PlaylistsSection } from './components/PlaylistsSection';
import { SciPloraGameSection } from './components/SciPloraGameSection';
import {
  SCIPLORA_PLAYLISTS,
  type SciPloraEpisode,
  type SciPloraPlaylist,
} from './data/sciploraCatalog';

function getInitialAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const [autostart] = useState<boolean>(getInitialAutostart);
  const [isGameFullscreen, setIsGameFullscreen] = useState<boolean>(getInitialAutostart);
  const [selectedPlaylist, setSelectedPlaylist] = useState<SciPloraPlaylist>(
    SCIPLORA_PLAYLISTS[0]
  );
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const scrollToGame = () => {
    const el = document.getElementById('game');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPlaylist = (playlist: SciPloraPlaylist) => {
    setSelectedPlaylist(playlist);
    setActiveVideoId(null);
  };

  const handleWatchEpisode = (episode: SciPloraEpisode) => {
    const matchingPlaylist = SCIPLORA_PLAYLISTS.find((pl) =>
      pl.videoIds.includes(episode.videoId)
    );
    if (matchingPlaylist) {
      setSelectedPlaylist(matchingPlaylist);
    }
    setActiveVideoId(episode.videoId);
    const playerEl = document.getElementById('playlists-player');
    if (playerEl) {
      playerEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {!isGameFullscreen && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#F6C945] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#0B192C] focus:shadow-lg"
        >
          Skip to main content
        </a>
      )}
      {!isGameFullscreen && <Navbar onPlayGame={scrollToGame} />}

      <main id="main-content" className="flex-1">
        {!isGameFullscreen && (
          <>
            <HeroSection onPlayGame={scrollToGame} />
            <PlaylistsSection
              selectedPlaylist={selectedPlaylist}
              activeVideoId={activeVideoId}
              onSelectPlaylist={handleSelectPlaylist}
              onSelectVideo={setActiveVideoId}
            />
            <EpisodesExplorer
              activeVideoId={activeVideoId}
              onWatchEpisode={handleWatchEpisode}
            />
          </>
        )}

        <SciPloraGameSection
          autostart={autostart}
          isFullscreen={isGameFullscreen}
          onSetFullscreen={setIsGameFullscreen}
        />

        {!isGameFullscreen && <AboutPhoebeSection />}
      </main>

      {!isGameFullscreen && <Footer />}
    </div>
  );
}
