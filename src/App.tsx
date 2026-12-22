import { useEffect, useState } from 'react';
import { AboutPhoebeSection } from './components/AboutPhoebeSection';
import { EpisodesExplorer } from './components/EpisodesExplorer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LatestUploadsSection } from './components/LatestUploadsSection';
import { Navbar } from './components/Navbar';
import { MobileQuickNav } from './components/MobileQuickNav';
import { PlaylistsSection } from './components/PlaylistsSection';
import { ResumeLearningCard } from './components/ResumeLearningCard';
import { SciPloraGameSection } from './components/SciPloraGameSection';
import {
  BEST_SCORE_STORAGE_KEY,
  PUZZLE_PROGRESS_KEY,
  addExplorerProfile,
  createEmptyPassport,
  deleteExplorerProfile,
  getActiveExplorerProfile,
  loadProfilesStore,
  recordColorChallengeSolve,
  recordLastWatchedEpisode,
  recordPuzzleSolve,
  recordQuizSolve,
  recordStarlightRun,
  recordWordBuilderLevelComplete,
  recordWordBuilderSessionComplete,
  recordWordBuilderWordComplete,
  renameExplorerProfile,
  saveProfilesStore,
  switchExplorerProfile,
  toggleWatchedEpisode,
  updateActiveProfilePassport,
  type DiscoveryPassportState,
  type ExplorerProfilesStore,
} from './data/discoveryPassport';
import {
  SCIPLORA_PLAYLISTS,
  type SciPloraEpisode,
  type SciPloraPlaylist,
} from './data/sciploraCatalog';
import {
  TRANSLATIONS,
  loadInitialLanguage,
  saveLanguage,
  type Language,
} from './i18n/translations';

function getInitialAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const [autostart] = useState<boolean>(getInitialAutostart);
  const [isGameFullscreen, setIsGameFullscreen] = useState<boolean>(getInitialAutostart);
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [profilesStore, setProfilesStore] = useState<ExplorerProfilesStore>(loadProfilesStore);
  const [selectedPlaylist, setSelectedPlaylist] = useState<SciPloraPlaylist>(
    SCIPLORA_PLAYLISTS[0]
  );
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLanguage(lang);
  }, [lang]);

  const activeProfile = getActiveExplorerProfile(profilesStore);
  const passport = activeProfile.passport;

  const commitStore = (updater: (prev: ExplorerProfilesStore) => ExplorerProfilesStore) => {
    setProfilesStore((prev) => {
      const next = updater(prev);
      if (next !== prev) {
        saveProfilesStore(next);
      }
      return next;
    });
  };

  const updatePassport = (
    updater: (prev: DiscoveryPassportState) => DiscoveryPassportState
  ) => {
    commitStore((store) => updateActiveProfilePassport(store, updater));
  };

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

  const handleSelectVideo = (videoId: string | null) => {
    setActiveVideoId(videoId);
    if (videoId) {
      updatePassport((prev) => recordLastWatchedEpisode(prev, videoId));
    }
  };

  const handleWatchEpisode = (episode: SciPloraEpisode) => {
    const matchingPlaylist = SCIPLORA_PLAYLISTS.find((pl) =>
      pl.videoIds.includes(episode.videoId)
    );
    if (matchingPlaylist) {
      setSelectedPlaylist(matchingPlaylist);
    }
    setActiveVideoId(episode.videoId);
    updatePassport((prev) => recordLastWatchedEpisode(prev, episode.videoId));
    const playerEl = document.getElementById('playlists-player');
    if (playerEl) {
      playerEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleToggleWatched = (videoId: string) => {
    updatePassport((prev) => toggleWatchedEpisode(prev, videoId));
  };

  const handleSolveQuiz = (videoId: string) => {
    updatePassport((prev) => recordQuizSolve(prev, videoId));
  };

  const handleStarlightProgress = (score: number, stagesCleared: number, won: boolean) => {
    updatePassport((prev) => recordStarlightRun(prev, score, stagesCleared, won));
  };

  const handlePuzzleSolved = (levelId: string, earnedRating: number) => {
    updatePassport((prev) => recordPuzzleSolve(prev, levelId, earnedRating));
  };

  const handleColorChallengeSolved = (challengeId: string) => {
    updatePassport((prev) => recordColorChallengeSolve(prev, challengeId));
  };

  const handleColorFreeMix = () => {
    updatePassport((prev) => ({
      ...prev,
      colorFreeMixCount: prev.colorFreeMixCount + 1,
    }));
  };

  const handleWordBuilderLevelComplete = (level: number) => {
    updatePassport((prev) => recordWordBuilderLevelComplete(prev, level));
  };

  const handleWordBuilderWordComplete = (wordId: string) => {
    updatePassport((prev) => recordWordBuilderWordComplete(prev, wordId));
  };

  const handleWordBuilderSessionComplete = () => {
    updatePassport((prev) => recordWordBuilderSessionComplete(prev));
  };

  const handleSelectProfile = (profileId: string) => {
    commitStore((store) => switchExplorerProfile(store, profileId));
  };

  const handleAddProfile = (name: string, avatarEmoji: string) => {
    commitStore((store) => addExplorerProfile(store, name, avatarEmoji));
  };

  const handleRenameProfile = (profileId: string, name: string, avatarEmoji: string) => {
    commitStore((store) => renameExplorerProfile(store, profileId, name, avatarEmoji));
  };

  const handleDeleteProfile = (profileId: string) => {
    commitStore((store) => deleteExplorerProfile(store, profileId));
  };

  const handleResetPassport = () => {
    try {
      window.localStorage.removeItem(PUZZLE_PROGRESS_KEY);
      window.localStorage.removeItem(BEST_SCORE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    updatePassport(() => createEmptyPassport());
  };

  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen flex flex-col font-sans pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      {!isGameFullscreen && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#F6C945] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#0B192C] focus:shadow-lg"
        >
          {t.skipToMain}
        </a>
      )}
      {!isGameFullscreen && (
        <Navbar lang={lang} onSetLang={setLang} onPlayGame={scrollToGame} />
      )}

      <main id="main-content" className="flex-1">
        {!isGameFullscreen && (
          <>
            <HeroSection lang={lang} onPlayGame={scrollToGame} />
            <ResumeLearningCard
              lang={lang}
              lastWatchedVideoId={passport.lastWatchedVideoId}
              onContinue={handleWatchEpisode}
            />
            <PlaylistsSection
              lang={lang}
              selectedPlaylist={selectedPlaylist}
              activeVideoId={activeVideoId}
              quizSolvedIds={passport.quizSolvedIds}
              onSelectPlaylist={handleSelectPlaylist}
              onSelectVideo={handleSelectVideo}
              onSolveQuiz={handleSolveQuiz}
            />
            <LatestUploadsSection lang={lang} />
            <EpisodesExplorer
              lang={lang}
              activeVideoId={activeVideoId}
              passport={passport}
              profiles={profilesStore.profiles}
              activeProfileId={activeProfile.id}
              onSelectProfile={handleSelectProfile}
              onAddProfile={handleAddProfile}
              onRenameProfile={handleRenameProfile}
              onDeleteProfile={handleDeleteProfile}
              onWatchEpisode={handleWatchEpisode}
              onToggleWatched={handleToggleWatched}
              onResetPassport={handleResetPassport}
            />
          </>
        )}

        <SciPloraGameSection
          key={activeProfile.id}
          lang={lang}
          passport={passport}
          autostart={autostart}
          isFullscreen={isGameFullscreen}
          onSetFullscreen={setIsGameFullscreen}
          onStarlightProgress={handleStarlightProgress}
          onPuzzleSolved={handlePuzzleSolved}
          onColorChallengeSolved={handleColorChallengeSolved}
          onColorFreeMix={handleColorFreeMix}
          onWordBuilderLevelComplete={handleWordBuilderLevelComplete}
          onWordBuilderWordComplete={handleWordBuilderWordComplete}
          onWordBuilderSessionComplete={handleWordBuilderSessionComplete}
        />

        {!isGameFullscreen && <AboutPhoebeSection lang={lang} />}
      </main>

      {!isGameFullscreen && <Footer lang={lang} />}
      {!isGameFullscreen && <MobileQuickNav lang={lang} />}
    </div>
  );
}
