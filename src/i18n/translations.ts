import type { TopicCategory } from '../data/sciploraCatalog';

export type Language = 'en' | 'id';

export const LANGUAGE_STORAGE_KEY = 'sciplora_lang_v1';

export function loadInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export function saveLanguage(lang: Language) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
}

export interface TranslationStrings {
  skipToMain: string;
  nav: {
    playlists: string;
    episodes: string;
    game: string;
    about: string;
    playGame: string;
    openMenu: string;
    closeMenu: string;
    langLabel: string;
  };
  hero: {
    title: string;
    summary: string;
    watchPlaylists: string;
    playGame: string;
    episodesStat: string;
    playlistsStat: string;
    ageStat: string;
    switchPoseAria: string;
  };
  playlists: {
    eyebrow: string;
    title: string;
    subtitle: string;
    startHere: string;
    stepWatchEpisode: string;
    stepAnswerQuiz: string;
    stepTryGame: string;
    videoParentNote: string;
    openOnYouTube: string;
    allEpisodesLabel: string;
    playingSelected: string;
    tapToPlay: string;
    fullPlaylist: (count: number) => string;
    returnQueue: string;
    upNextIn: (title: string) => string;
    shownCount: (count: number) => string;
  };
  episodes: {
    eyebrow: string;
    title: (count: number) => string;
    subtitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearch: string;
    showingCount: (shown: number, total: number) => string;
    noMatchTitle: (query: string) => string;
    noMatchCopy: string;
    resetFilters: string;
    watchEpisode: string;
    playingInTheater: string;
    watchedBadge: string;
    markWatched: string;
    showFewer: string;
    showAll: (total: number, more: number) => string;
    topics: Record<TopicCategory, string>;
  };
  readAloud: {
    listen: string;
    stop: string;
    ariaSpeak: string;
    ariaStop: string;
  };
  wonderQuiz: {
    eyebrow: string;
    title: string;
    solvedBadge: string;
    earnStarPrompt: string;
    tryAgainHint: string;
    celebrationPrefix: string;
    readQuiz: string;
  };
  passport: {
    badgeLabel: string;
    title: string;
    subtitle: string;
    episodesProgress: (watched: number, total: number) => string;
    starsProgress: (stars: number) => string;
    badgesProgress: (unlocked: number, total: number) => string;
    viewPassport: string;
    hidePassport: string;
    resetProgress: string;
    confirmReset: string;
    cancelReset: string;
    earnedTag: string;
    lockedTag: string;
    topicMasteryTitle: string;
    badgesTitle: string;
    profilesHeading: string;
    addExplorer: string;
    namePlaceholder: string;
    pickAvatar: string;
    saveProfile: string;
    cancel: string;
    renameProfile: string;
    deleteProfile: string;
    confirmDeleteProfile: string;
    quizzesProgress: (solved: number, total: number) => string;
    wordBuilderProgress: (words: number, totalWords: number, levels: number) => string;
    parentNote: string;
  };
  gameSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabStarlight: string;
    tabPuzzle: string;
    tabColorMixer: string;
    tabMagnet: string;
    tabWordBuilder: string;
    tabWebExport: string;
    loadingStarlight: string;
    loadingPuzzle: string;
    loadingColorMixer: string;
    loadingMagnet: string;
    loadingWordBuilder: string;
    enterFullscreen: string;
    exitFullscreen: string;
    exportReadyTitle: string;
    exportReadyCopyPrefix: string;
    exportReadyCopyMid: string;
    exportReadyCopySuffix: string;
    exportPanelTitle: string;
    exportPanelCopy: string;
    exportUrlLabel: string;
    loadBuild: string;
    openNewTab: string;
    exportTipsTitle: string;
    exportTip1: string;
    exportTip2: string;
    exportTip3: string;
  };
  wordBuilderGame: {
    eyebrow: string;
    title: string;
    intro: string;
    chooseLevel: string;
    levelNames: [string, string, string, string, string];
    levelDescriptions: [string, string, string, string, string];
    completed: string;
    startLevel: string;
    backToLevels: string;
    progress: (current: number, total: number) => string;
    familyProgress: (consonant: string, vowelIndex: number) => string;
    tapOrDrag: string;
    vowelPrompt: string;
    syllableQuestion: (consonant: string, vowel: string) => string;
    firstSyllableQuestion: (consonant: string, vowel: string) => string;
    nextSyllableQuestion: (consonant: string, vowel: string) => string;
    consonantPrompt: string;
    vowelChoicePrompt: string;
    picturePrompt: string;
    pictureBuildPrompt: string;
    combineWordQuestion: (firstSyllable: string, secondSyllable: string) => string;
    wordMatchPrompt: string;
    assembleWordQuestion: (word: string) => string;
    tryAgain: string;
    correct: string;
    levelCompleteTitle: string;
    levelCompleteCopy: string;
    sessionComplete: string;
    playAgain: string;
    next: string;
    finish: string;
    wordReadLabel: string;
    vowelsCollected: (count: number) => string;
    syllableBuilt: (syllable: string) => string;
    wordBuilt: (word: string) => string;
    choosePictureWord: string;
  };
  starlightGame: {
    subtitle: string;
    description: string;
    startAdventure: string;
    fullscreen: string;
    exitFullscreen: string;
    mobileHint: string;
    desktopHint: string;
    bestScore: string;
    stars: string;
    stage: string;
    score: string;
    discoveryNote: string;
    pausedTitle: string;
    pausedCopy: string;
    resumeAdventure: string;
    restartStage: string;
    backToTitle: string;
    victoryEyebrow: string;
    defeatEyebrow: string;
    victoryTitle: string;
    defeatTitle: string;
    best: string;
    playAgain: string;
    tryAgain: string;
    titleScreen: string;
    moveLeft: string;
    moveRight: string;
    jump: string;
    badgesHeading: string;
  };
  puzzleGame: {
    stagesLabel: string;
    stageShort: (n: number) => string;
    stageLong: (n: number) => string;
    moves: string;
    stars: string;
    total: string;
    hint: string;
    reset: string;
    tapHintDesktop: string;
    tapHintMobile: string;
    stageBanner: (num: number, total: number) => string;
    episodeTheme: string;
    discoveryComplete: string;
    hintPromptPrefix: string;
    hintPromptBold: string;
    hintPromptSuffix: string;
    connectPrompt: (src: string, dst: string, stars: number) => string;
    movesSummary: (moves: number, par: number) => string;
    replay: string;
    nextPuzzle: string;
    stageOne: string;
    tipLine: (maxMoves: number) => string;
    badgesHeading: string;
  };
  colorGame: {
    eyebrow: string;
    title: string;
    modeChallenge: string;
    modeFreeMix: string;
    challengesCleared: (done: number, total: number) => string;
    starsEarned: (stars: number) => string;
    pickDropsLabel: string;
    clearBeaker: string;
    mixNow: string;
    beakerPromptEmpty: string;
    beakerPromptReady: (count: number) => string;
    targetChallenge: string;
    freeMixHeading: string;
    freeMixSub: string;
    successBanner: string;
    tryAgainHint: string;
    nextChallenge: string;
    episodeLinkNote: string;
    badgesHeading: string;
  };
  magnetGame: {
    eyebrow: string;
    title: string;
    intro: string;
    progress: (current: number, total: number) => string;
    magnet: string;
    prompt: string;
    pulls: string;
    stays: string;
    correct: string;
    tryAgain: string;
    next: string;
    results: string;
    score: (score: number, total: number) => string;
    scienceFact: string;
    closingFact: string;
    playAgain: string;
    starsLabel: (score: number, total: number) => string;
  };
  about: {
    eyebrow: string;
    title: string;
    bodyStart: string;
    bodyEnd: string;
    pillars: Array<{ title: string; copy: string }>;
    subscribeYouTube: string;
  };
  footer: {
    taglineSuffix: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  en: {
    skipToMain: 'Skip to main content',
    nav: {
      playlists: 'Playlists',
      episodes: 'Episodes',
      game: 'SciPlora Game',
      about: 'About Phoebe',
      playGame: 'Play Game',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langLabel: 'Switch website language',
    },
    hero: {
      title: 'Curious Science Adventures with Phoebe',
      summary:
        'Little Adventures, Big Discoveries! Bite-sized science stories hosted by Phoebe that turn everyday childhood questions into joyful discoveries.',
      watchPlaylists: 'Start with an Episode',
      playGame: 'Play SciPlora Game',
      episodesStat: '28 Science Episodes',
      playlistsStat: '4 Playlists',
      ageStat: 'Ages 3–5 Safe',
      switchPoseAria: 'Switch Phoebe pose',
    },
    playlists: {
      eyebrow: 'Official YouTube Playlists',
      title: 'Watch SciPlora! Series',
      subtitle:
        'Switch between our four YouTube playlists or pick any episode below to play it right here.',
      startHere: 'A little learning adventure',
      stepWatchEpisode: 'Watch an episode',
      stepAnswerQuiz: 'Answer Phoebe’s question',
      stepTryGame: 'Try a science game',
      videoParentNote:
        'Parent note: Videos are provided by YouTube. Please supervise viewing and use YouTube’s family settings.',
      openOnYouTube: 'Open Playlist on YouTube',
      allEpisodesLabel: 'All Episodes',
      playingSelected: 'Playing Selected Episode',
      tapToPlay: 'Tap to play',
      fullPlaylist: (count) => `Full Playlist (${count} videos)`,
      returnQueue: 'Return to Playlist Queue',
      upNextIn: (title) => `Up Next in ${title}`,
      shownCount: (count) => `${count} shown`,
    },
    episodes: {
      eyebrow: 'Explore by Curiosity',
      title: (count) => `All ${count} Science Episodes`,
      subtitle:
        'Filter by science topic or search for a question like rainbow, dinosaur, bubble, or moon.',
      searchLabel: 'Search SciPlora episodes',
      searchPlaceholder: 'Search topics (e.g. rainbow, pelangi, cat)...',
      clearSearch: 'Clear episode search',
      showingCount: (shown, total) => `Showing ${shown} of ${total} episodes`,
      noMatchTitle: (query) => `No episodes match "${query}"`,
      noMatchCopy: 'Try searching for rainbow, bubbles, stars, plants, or reset your filter.',
      resetFilters: 'Reset Filters',
      watchEpisode: 'Watch Episode',
      playingInTheater: 'Playing in Theater',
      watchedBadge: 'Watched',
      markWatched: 'Mark watched',
      showFewer: 'Show Fewer Episodes',
      showAll: (total, more) => `Show All ${total} Episodes (${more} more)`,
      topics: {
        All: 'All',
        'Space & Sky': 'Space & Sky',
        'Nature & Animals': 'Nature & Animals',
        'Everyday Science': 'Everyday Science',
        'Human Body': 'Human Body',
      },
    },
    readAloud: {
      listen: 'Listen',
      stop: 'Stop',
      ariaSpeak: 'Read aloud',
      ariaStop: 'Stop reading aloud',
    },
    wonderQuiz: {
      eyebrow: '1-Question Check',
      title: 'Phoebe’s Wonder Quiz',
      solvedBadge: 'Quiz Solved +1★',
      earnStarPrompt: 'Tap the right picture to earn +1★!',
      tryAgainHint: 'Good guess! Try tapping another picture.',
      celebrationPrefix: 'Awesome!',
      readQuiz: 'Read quiz aloud',
    },
    passport: {
      badgeLabel: 'Explorer Progress',
      title: 'Phoebe’s Discovery Passport',
      subtitle: 'Switch explorer profiles, watch episodes, solve Wonder Quizzes, and earn Gold Stars!',
      episodesProgress: (watched, total) => `${watched}/${total} Episodes Watched`,
      starsProgress: (stars) => `${stars} Total Stars`,
      badgesProgress: (unlocked, total) => `${unlocked}/${total} Badges`,
      viewPassport: 'Open Passport & Badges',
      hidePassport: 'Hide Details',
      resetProgress: 'Reset Profile',
      confirmReset: 'Confirm Reset',
      cancelReset: 'Cancel',
      earnedTag: 'Unlocked',
      lockedTag: 'Locked',
      topicMasteryTitle: 'Episode Topics Explored',
      badgesTitle: 'SciPlora Star Badges',
      profilesHeading: 'Explorer Crew Profiles',
      addExplorer: 'Add Explorer',
      namePlaceholder: 'Child name (e.g. Lio)',
      pickAvatar: 'Choose avatar:',
      saveProfile: 'Save',
      cancel: 'Cancel',
      renameProfile: 'Rename',
      deleteProfile: 'Remove',
      confirmDeleteProfile: 'Remove profile?',
      quizzesProgress: (solved, total) => `${solved}/${total} Wonder Quizzes`,
      wordBuilderProgress: (words, totalWords, levels) => `${words}/${totalWords} Words · ${levels}/5 Levels`,
      parentNote:
        'Parent note: Explorer names and progress are stored only in this browser on this device; they are not synced to an account.',
    },
    gameSection: {
      eyebrow: 'SciPlora: The Web Game Project',
      title: 'Play & Host SciPlora Web Builds',
      subtitle:
        'Jump into Starlight Lab, solve Wonder Beam puzzles, mix colors, explore magnet science, build Indonesian words, or load your own exported game build.',
      tabStarlight: 'Starlight Lab',
      tabPuzzle: 'Science Puzzle',
      tabColorMixer: 'Color Mixer Lab',
      tabMagnet: 'Magnet Detective',
      tabWordBuilder: 'Word Builder',
      tabWebExport: 'Web Export Slot',
      loadingStarlight: 'Loading Starlight Lab…',
      loadingPuzzle: 'Loading Science Puzzle…',
      loadingColorMixer: 'Loading Color Mixer Lab…',
      loadingMagnet: 'Loading Magnet Detective…',
      loadingWordBuilder: 'Loading Word Builder…',
      enterFullscreen: 'Play fullscreen',
      exitFullscreen: 'Exit fullscreen',
      exportReadyTitle: 'Ready for Your SciPlora Web Export',
      exportReadyCopyPrefix: 'Place your exported HTML5/WebGL game files inside',
      exportReadyCopyMid: 'and launch',
      exportReadyCopySuffix: ', or paste a hosted build URL below.',
      exportPanelTitle: 'Launch Exported Build',
      exportPanelCopy:
        'Test your Unity WebGL, Godot HTML5, or Construct/Phaser export directly inside this frame.',
      exportUrlLabel: 'Game Build Path or URL',
      loadBuild: 'Load Build',
      openNewTab: 'Open exported game in new tab',
      exportTipsTitle: 'Export Tips for Web:',
      exportTip1: '1. Export with relative asset paths and gzip/brotli disabled or standard HTTP headers.',
      exportTip2: '2. Copy the folder containing index.html into public/game/.',
      exportTip3: '3. Click Load Build above to playtest inside the SciPlora portal.',
    },
    wordBuilderGame: {
      eyebrow: 'Early literacy · Indonesian words',
      title: 'SciPlora: Word Builder!',
      intro: 'Play with vowels, build syllables, and put familiar words together with Phoebe.',
      chooseLevel: 'Choose a level',
      levelNames: ['Vowel Garden', 'Syllable Workshop', 'Two Syllables Make a Word', 'Picture Word Builder', 'Word Match Challenge'],
      levelDescriptions: ['Meet the five vowels A, I, U, E, O.', 'Join a consonant and a vowel to make a syllable.', 'Put two syllables in order to name the picture.', 'Build each picture word from syllable tiles.', 'Match the picture, then build the word.'],
      completed: 'Complete',
      startLevel: 'Start level',
      backToLevels: 'All levels',
      progress: (current, total) => `${current} of ${total}`,
      familyProgress: (consonant, vowelIndex) => `Letter family ${consonant} · vowel ${vowelIndex} of 5`,
      tapOrDrag: 'Tap a tile, or drag it into a space.',
      vowelPrompt: 'Tap a vowel to hear its sound.',
      syllableQuestion: (consonant, vowel) => `Can you put ${consonant} and ${vowel} together to make a syllable?`,
      firstSyllableQuestion: (consonant, vowel) => `Can you make the first syllable from ${consonant} and ${vowel}?`,
      nextSyllableQuestion: (consonant, vowel) => `Now make the next syllable from ${consonant} and ${vowel}.`,
      consonantPrompt: 'Choose the first letter.',
      vowelChoicePrompt: 'Now choose a vowel.',
      picturePrompt: 'Look at the picture as you build the word.',
      pictureBuildPrompt: 'Build the word that matches the picture from syllable tiles.',
      combineWordQuestion: (firstSyllable, secondSyllable) => `Put ${firstSyllable} and ${secondSyllable} together. What word does it make?`,
      wordMatchPrompt: 'Choose the word that names this picture.',
      assembleWordQuestion: (word) => `Now put the syllables together to spell ${word}.`,
      tryAgain: 'Good try! Have another go.',
      correct: 'You did it!',
      levelCompleteTitle: 'Level complete!',
      levelCompleteCopy: 'You earned a bright star for your explorer passport.',
      sessionComplete: 'Wonderful learning, Explorer!',
      playAgain: 'Play this level again',
      next: 'Next',
      finish: 'See all levels',
      wordReadLabel: 'Hear the word',
      vowelsCollected: (count) => `${count} of 5 vowels discovered`,
      syllableBuilt: (syllable) => `You made ${syllable}!`,
      wordBuilt: (word) => `You made ${word}!`,
      choosePictureWord: 'Look closely at the picture.',
    },
    starlightGame: {
      subtitle: 'A SciPlora! Web Adventure with Phoebe',
      description:
        'Leap across cloud platforms to gather Discovery Stars, Rainbow Prisms, and Bubble Shields while unlocking real science facts.',
      startAdventure: 'Start Adventure',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit Fullscreen',
      mobileHint: 'Touch D-Pad & Jump · ',
      desktopHint: 'A / D or Arrows Move · Space / W Jump · P Pause · ',
      bestScore: 'Best Score:',
      stars: 'Stars',
      stage: 'Stage',
      score: 'Score',
      discoveryNote: 'Discovery Note:',
      pausedTitle: 'Adventure Paused',
      pausedCopy: 'Take a science break or hop right back in with Phoebe.',
      resumeAdventure: 'Resume Adventure',
      restartStage: 'Restart Stage',
      backToTitle: 'Back to Title',
      victoryEyebrow: 'All Stages Complete',
      defeatEyebrow: 'Lab Energy Depleted',
      victoryTitle: 'Super Scientist!',
      defeatTitle: 'Great Effort, Explorer!',
      best: 'Best',
      playAgain: 'Play Again',
      tryAgain: 'Try Again',
      titleScreen: 'Title Screen',
      moveLeft: 'Move Left',
      moveRight: 'Move Right',
      jump: 'Jump',
      badgesHeading: 'Starlight Lab Badges',
    },
    puzzleGame: {
      stagesLabel: 'Science puzzle stages',
      stageShort: (n) => `S${n}`,
      stageLong: (n) => `Stage ${n}`,
      moves: 'Moves:',
      stars: 'Stars:',
      total: 'Total:',
      hint: 'Hint',
      reset: 'Reset',
      tapHintDesktop: 'Tap tiles to rotate 90°',
      tapHintMobile: 'Tap any pipe tile to rotate it 90°',
      stageBanner: (num, total) => `Stage ${num} of ${total} · Wonder Beam Puzzle`,
      episodeTheme: 'Episode theme:',
      discoveryComplete: 'Discovery Complete!',
      hintPromptPrefix: 'Phoebe says:',
      hintPromptBold: 'Look at the glowing gold tile',
      hintPromptSuffix: '—try rotating it to line up the beam!',
      connectPrompt: (src, dst, stars) =>
        `Connect ${src} to ${dst} and light up all ${stars} Discovery Stars along the way!`,
      movesSummary: (moves, par) => `${moves} moves (Par ${par})`,
      replay: 'Replay',
      nextPuzzle: 'Next Puzzle',
      stageOne: 'Stage 1',
      tipLine: (maxMoves) =>
        `Tip: Complete the path within ${maxMoves} moves with all stars lit to earn 3 Gold Stars.`,
      badgesHeading: 'Science Puzzle Badges',
    },
    colorGame: {
      eyebrow: 'Interactive Color Chemistry · Ages 3–5',
      title: 'Phoebe’s Color Mixer Lab',
      modeChallenge: 'Color Missions',
      modeFreeMix: 'Free Mix Studio',
      challengesCleared: (done, total) => `${done}/${total} Missions`,
      starsEarned: (stars) => `${stars}★ Earned`,
      pickDropsLabel: 'Tap 2 or 3 pigment drops to pour into the beaker:',
      clearBeaker: 'Empty Beaker',
      mixNow: 'Swirl & Mix!',
      beakerPromptEmpty: 'Pick color drops on the left to start mixing!',
      beakerPromptReady: (count) => `${count} drop${count === 1 ? '' : 's'} in beaker — add more or mix!`,
      targetChallenge: 'Target Color Mission:',
      freeMixHeading: 'Free Discovery Mix',
      freeMixSub: 'Combine any 2 or 3 colors to discover what new hue appears!',
      successBanner: 'Awesome Color Discovery!',
      tryAgainHint: 'Neat color! Try matching the target recipe to clear this mission.',
      nextChallenge: 'Next Mission',
      episodeLinkNote: 'Inspired by Episode 1: "Kenapa Warna Bisa Dicampur?"',
      badgesHeading: 'Color Mixer Badges',
    },
    magnetGame: {
      eyebrow: 'Science Experiment · Ages 3–5',
      title: 'Phoebe’s Magnet Detective',
      intro: 'Can the magnet pull this object? What do you think?',
      progress: (current, total) => `Object ${current} of ${total}`,
      magnet: 'MAGNET',
      prompt: 'What will happen?',
      pulls: 'Yes, it sticks!',
      stays: 'No, it stays here.',
      correct: 'Good detective work!',
      tryAgain: 'Good guess! Let’s find out why.',
      next: 'Next object',
      results: 'Experiment complete!',
      score: (score, total) => `You got ${score} of ${total} right!`,
      scienceFact: 'Science fact',
      closingFact: 'Magnets pull some metals, like iron and steel.',
      playAgain: 'Play again',
      starsLabel: (score, total) => `${score} of ${total} answers correct`,
    },
    about: {
      eyebrow: 'Meet Your Science Guide',
      title: 'Learning Made Cheerful for Ages 3–5',
      bodyStart: 'On',
      bodyEnd:
        ', Phoebe turns everyday curiosity into short, joyful stories. From why rainbows bend sunlight to how little seeds wake up and grow, every episode is crafted to feel safe, warm, and spark wonder at home or in preschool.',
      pillars: [
        {
          title: '01. Play',
          copy: 'Interactive adventures and hands-on questions designed around kids’ natural play.',
        },
        {
          title: '02. Explore',
          copy: 'Real phenomena from sky, animals, bubbles, and the human body explained clearly.',
        },
        {
          title: '03. Discover',
          copy: 'Bite-sized under-one-minute episodes that leave young explorers eager to observe more.',
        },
      ],
      subscribeYouTube: 'Subscribe on YouTube',
    },
    footer: {
      taglineSuffix: 'Little Adventures, Big Discoveries',
    },
  },
  id: {
    skipToMain: 'Langsung ke konten utama',
    nav: {
      playlists: 'Playlist',
      episodes: 'Episode',
      game: 'Game SciPlora',
      about: 'Tentang Phoebe',
      playGame: 'Main Game',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      langLabel: 'Ubah bahasa situs',
    },
    hero: {
      title: 'Petualangan Sains Seru bersama Phoebe',
      summary:
        'Petualangan Kecil, Penemuan Besar! Cerita sains singkat bersama Phoebe yang mengubah rasa ingin tahu anak menjadi penemuan penuh tawa.',
      watchPlaylists: 'Mulai dengan Episode',
      playGame: 'Main Game SciPlora',
      episodesStat: '28 Episode Sains',
      playlistsStat: '4 Playlist',
      ageStat: 'Ramah Anak Usia 3–5',
      switchPoseAria: 'Ganti pose Phoebe',
    },
    playlists: {
      eyebrow: 'Playlist Resmi YouTube',
      title: 'Tonton Seri SciPlora!',
      subtitle:
        'Pilih salah satu dari empat playlist YouTube kami atau tekan episode di bawah untuk langsung menonton.',
      startHere: 'Petualangan belajar singkat',
      stepWatchEpisode: 'Tonton episode',
      stepAnswerQuiz: 'Jawab pertanyaan Phoebe',
      stepTryGame: 'Coba permainan sains',
      videoParentNote:
        'Catatan orang tua: Video disediakan oleh YouTube. Dampingi anak saat menonton dan gunakan setelan keluarga YouTube.',
      openOnYouTube: 'Buka Playlist di YouTube',
      allEpisodesLabel: 'Semua Episode',
      playingSelected: 'Memutar Episode Terpilih',
      tapToPlay: 'Tekan untuk memutar',
      fullPlaylist: (count) => `Playlist Lengkap (${count} video)`,
      returnQueue: 'Kembali ke Daftar Playlist',
      upNextIn: (title) => `Berikutnya di ${title}`,
      shownCount: (count) => `${count} episode`,
    },
    episodes: {
      eyebrow: 'Jelajahi Lewat Rasa Ingin Tahu',
      title: (count) => `Semua ${count} Episode Sains`,
      subtitle:
        'Saring berdasarkan topik sains atau cari pertanyaan seperti pelangi, dinosaurus, gelembung, atau bulan.',
      searchLabel: 'Cari episode SciPlora',
      searchPlaceholder: 'Cari topik (mis. pelangi, kucing, gunung)...',
      clearSearch: 'Hapus pencarian episode',
      showingCount: (shown, total) => `Menampilkan ${shown} dari ${total} episode`,
      noMatchTitle: (query) => `Tidak ada episode yang cocok dengan "${query}"`,
      noMatchCopy: 'Coba cari pelangi, gelembung, bintang, tanaman, atau atur ulang filter.',
      resetFilters: 'Atur Ulang Filter',
      watchEpisode: 'Tonton Episode',
      playingInTheater: 'Sedang Diputar',
      watchedBadge: 'Ditonton',
      markWatched: 'Tandai ditonton',
      showFewer: 'Tampilkan Lebih Sedikit',
      showAll: (total, more) => `Lihat Semua ${total} Episode (${more} lainnya)`,
      topics: {
        All: 'Semua',
        'Space & Sky': 'Antariksa & Langit',
        'Nature & Animals': 'Alam & Hewan',
        'Everyday Science': 'Sains Sehari-hari',
        'Human Body': 'Tubuh Manusia',
      },
    },
    readAloud: {
      listen: 'Dengar',
      stop: 'Berhenti',
      ariaSpeak: 'Bacakan dengan suara',
      ariaStop: 'Hentikan suara',
    },
    wonderQuiz: {
      eyebrow: 'Kuis 1 Pertanyaan',
      title: 'Kuis Penasaran Phoebe',
      solvedBadge: 'Terjawab +1★',
      earnStarPrompt: 'Pilih gambar yang tepat untuk +1★!',
      tryAgainHint: 'Hampir tepat! Coba pilih gambar lainnya ya.',
      celebrationPrefix: 'Hebat!',
      readQuiz: 'Bacakan pertanyaan kuis',
    },
    passport: {
      badgeLabel: 'Progres Penjelajah',
      title: 'Paspor Penemuan Phoebe',
      subtitle: 'Ganti profil anak, tonton episode, jawab Kuis Penasaran, dan kumpulkan Bintang Emas!',
      episodesProgress: (watched, total) => `${watched}/${total} Episode Ditonton`,
      starsProgress: (stars) => `${stars} Total Bintang`,
      badgesProgress: (unlocked, total) => `${unlocked}/${total} Lencana`,
      viewPassport: 'Lihat Paspor & Lencana',
      hidePassport: 'Tutup Detail',
      resetProgress: 'Reset Profil',
      confirmReset: 'Konfirmasi Reset',
      cancelReset: 'Batal',
      earnedTag: 'Terbuka',
      lockedTag: 'Terkunci',
      topicMasteryTitle: 'Eksplorasi Topik Episode',
      badgesTitle: 'Lencana Bintang SciPlora',
      profilesHeading: 'Profil Penjelajah Cilik',
      addExplorer: 'Tambah Anak',
      namePlaceholder: 'Nama anak (mis. Lio)',
      pickAvatar: 'Pilih avatar:',
      saveProfile: 'Simpan',
      cancel: 'Batal',
      renameProfile: 'Ubah Nama',
      deleteProfile: 'Hapus',
      confirmDeleteProfile: 'Hapus profil?',
      quizzesProgress: (solved, total) => `${solved}/${total} Kuis Penasaran`,
      wordBuilderProgress: (words, totalWords, levels) => `${words}/${totalWords} Kata · ${levels}/5 Level`,
      parentNote:
        'Catatan untuk orang tua: Nama penjelajah dan progres hanya tersimpan di browser ini pada perangkat ini; data tidak disinkronkan ke akun.',
    },
    gameSection: {
      eyebrow: 'SciPlora: Proyek Game Web',
      title: 'Mainkan & Uji Build Web SciPlora',
      subtitle:
        'Jelajahi Lab Bintang, pecahkan Teka-Teki Sains, campur warna, coba sains magnet, susun kata bahasa Indonesia, atau muat build game ekspor.',
      tabStarlight: 'Lab Bintang',
      tabPuzzle: 'Teka-Teki Sains',
      tabColorMixer: 'Lab Campur Warna',
      tabMagnet: 'Detektif Magnet',
      tabWordBuilder: 'Susun Kata',
      tabWebExport: 'Slot Ekspor Web',
      loadingStarlight: 'Memuat Lab Bintang…',
      loadingPuzzle: 'Memuat Teka-Teki Sains…',
      loadingColorMixer: 'Memuat Lab Campur Warna…',
      loadingMagnet: 'Memuat Detektif Magnet…',
      loadingWordBuilder: 'Memuat Susun Kata…',
      enterFullscreen: 'Main layar penuh',
      exitFullscreen: 'Keluar layar penuh',
      exportReadyTitle: 'Siap untuk Build Ekspor Web SciPlora',
      exportReadyCopyPrefix: 'Letakkan file game HTML5/WebGL hasil ekspor ke folder',
      exportReadyCopyMid: 'lalu jalankan',
      exportReadyCopySuffix: ', atau tempel URL build di bawah ini.',
      exportPanelTitle: 'Jalankan Build Ekspor',
      exportPanelCopy:
        'Uji ekspor Unity WebGL, Godot HTML5, atau Construct/Phaser langsung di dalam bingkai ini.',
      exportUrlLabel: 'Jalur Build atau URL Game',
      loadBuild: 'Muat Build',
      openNewTab: 'Buka game ekspor di tab baru',
      exportTipsTitle: 'Tips Ekspor Web:',
      exportTip1: '1. Gunakan jalur aset relatif dan nonaktifkan gzip/brotli atau gunakan header HTTP standar.',
      exportTip2: '2. Salin folder yang berisi index.html ke dalam public/game/.',
      exportTip3: '3. Klik Muat Build di atas untuk bermain langsung di portal SciPlora.',
    },
    wordBuilderGame: {
      eyebrow: 'Literasi dini · Kata bahasa Indonesia',
      title: 'SciPlora: Susun Kata!',
      intro: 'Kenali huruf vokal, susun suku kata, lalu bentuk kata bersama Phoebe.',
      chooseLevel: 'Pilih level',
      levelNames: ['Taman Vokal', 'Bengkel Suku Kata', 'Dua Suku Jadi Kata', 'Susun Kata Bergambar', 'Tantangan Cocok Kata'],
      levelDescriptions: ['Kenali lima vokal A, I, U, E, O.', 'Gabungkan konsonan dan vokal menjadi suku kata.', 'Urutkan dua suku kata untuk menamai gambar.', 'Susun kata dari keping suku kata bergambar.', 'Cocokkan gambar, lalu susun katanya.'],
      completed: 'Selesai',
      startLevel: 'Mulai level',
      backToLevels: 'Semua level',
      progress: (current, total) => `${current} dari ${total}`,
      familyProgress: (consonant, vowelIndex) => `Keluarga huruf ${consonant} · vokal ${vowelIndex} dari 5`,
      tapOrDrag: 'Ketuk keping atau seret ke kotak.',
      vowelPrompt: 'Ketuk huruf vokal untuk mendengar bunyinya.',
      syllableQuestion: (consonant, vowel) => `Coba gabungkan huruf ${consonant} dan ${vowel} menjadi suku kata.`,
      firstSyllableQuestion: (consonant, vowel) => `Coba susun huruf ${consonant} dan ${vowel} menjadi suku kata pertama.`,
      nextSyllableQuestion: (consonant, vowel) => `Sekarang susun huruf ${consonant} dan ${vowel} menjadi suku kata berikutnya.`,
      consonantPrompt: 'Pilih huruf pertama.',
      vowelChoicePrompt: 'Sekarang pilih huruf vokal.',
      picturePrompt: 'Perhatikan gambar sambil menyusun katanya.',
      pictureBuildPrompt: 'Susun kata yang cocok dengan gambar dari keping suku kata.',
      combineWordQuestion: (firstSyllable, secondSyllable) => `Gabungkan ${firstSyllable} dan ${secondSyllable}. Kata apa yang terbentuk?`,
      wordMatchPrompt: 'Pilih kata yang sesuai dengan gambar ini.',
      assembleWordQuestion: (word) => `Sekarang gabungkan suku katanya menjadi ${word}.`,
      tryAgain: 'Tidak apa-apa, coba sekali lagi!',
      correct: 'Hebat, berhasil!',
      levelCompleteTitle: 'Level selesai!',
      levelCompleteCopy: 'Kamu mendapat bintang untuk paspor penjelajahmu.',
      sessionComplete: 'Belajar yang hebat, Penjelajah!',
      playAgain: 'Mainkan level ini lagi',
      next: 'Lanjut',
      finish: 'Lihat semua level',
      wordReadLabel: 'Dengarkan kata',
      vowelsCollected: (count) => `${count} dari 5 vokal ditemukan`,
      syllableBuilt: (syllable) => `Kamu menyusun ${syllable}!`,
      wordBuilt: (word) => `Kamu menyusun ${word}!`,
      choosePictureWord: 'Perhatikan gambarnya baik-baik.',
    },
    starlightGame: {
      subtitle: 'Petualangan Web SciPlora! bersama Phoebe',
      description:
        'Lompati awan untuk mengumpulkan Bintang Penemuan, Prisma Pelangi, dan Perisai Gelembung sambil membuka fakta sains seru.',
      startAdventure: 'Mulai Petualangan',
      fullscreen: 'Layar Penuh',
      exitFullscreen: 'Keluar Layar Penuh',
      mobileHint: 'Tombol Panah & Lompat · ',
      desktopHint: 'A / D atau Panah Gerak · Spasi / W Lompat · P Jeda · ',
      bestScore: 'Skor Terbaik:',
      stars: 'Bintang',
      stage: 'Tahap',
      score: 'Skor',
      discoveryNote: 'Catatan Sains:',
      pausedTitle: 'Petualangan Dijeda',
      pausedCopy: 'Istirahat sebentar atau lanjutkan petualangan bersama Phoebe.',
      resumeAdventure: 'Lanjutkan',
      restartStage: 'Ulangi Tahap',
      backToTitle: 'Kembali ke Awal',
      victoryEyebrow: 'Semua Tahap Selesai',
      defeatEyebrow: 'Energi Lab Habis',
      victoryTitle: 'Ilmuwan Hebat!',
      defeatTitle: 'Usaha Bagus, Penjelajah!',
      best: 'Terbaik',
      playAgain: 'Main Lagi',
      tryAgain: 'Coba Lagi',
      titleScreen: 'Layar Awal',
      moveLeft: 'Geser Kiri',
      moveRight: 'Geser Kanan',
      jump: 'Lompat',
      badgesHeading: 'Lencana Lab Bintang',
    },
    puzzleGame: {
      stagesLabel: 'Tahap teka-teki sains',
      stageShort: (n) => `T${n}`,
      stageLong: (n) => `Tahap ${n}`,
      moves: 'Langkah:',
      stars: 'Bintang:',
      total: 'Total:',
      hint: 'Petunjuk',
      reset: 'Ulangi',
      tapHintDesktop: 'Ketuk pipa untuk memutar 90°',
      tapHintMobile: 'Ketuk pipa untuk memutar 90°',
      stageBanner: (num, total) => `Tahap ${num} dari ${total} · Teka-Teki Sinar`,
      episodeTheme: 'Tema episode:',
      discoveryComplete: 'Penemuan Berhasil!',
      hintPromptPrefix: 'Kata Phoebe:',
      hintPromptBold: 'Lihat kotak bercahaya emas',
      hintPromptSuffix: '—coba putar agar jalurnya tersambung!',
      connectPrompt: (src, dst, stars) =>
        `Hubungkan ${src} ke ${dst} dan nyalakan semua ${stars} Bintang Penemuan di jalurnya!`,
      movesSummary: (moves, par) => `${moves} langkah (Target ${par})`,
      replay: 'Ulangi',
      nextPuzzle: 'Teka-Teki Berikutnya',
      stageOne: 'Tahap 1',
      tipLine: (maxMoves) =>
        `Tips: Selesaikan dalam maksimal ${maxMoves} langkah dengan semua bintang menyala untuk 3 Bintang Emas.`,
      badgesHeading: 'Lencana Teka-Teki Sains',
    },
    colorGame: {
      eyebrow: 'Eksperimen Warna Interaktif · Usia 3–5',
      title: 'Lab Campur Warna Phoebe',
      modeChallenge: 'Misi Warna',
      modeFreeMix: 'Campur Bebas',
      challengesCleared: (done, total) => `${done}/${total} Misi`,
      starsEarned: (stars) => `${stars}★ Terkumpul`,
      pickDropsLabel: 'Ketuk 2 atau 3 tetes warna untuk dimasukkan ke gelas lab:',
      clearBeaker: 'Kosongkan Gelas',
      mixNow: 'Aduk & Campur!',
      beakerPromptEmpty: 'Pilih tetes warna di kiri untuk mulai mencampur!',
      beakerPromptReady: (count) => `${count} tetes di dalam gelas — tambah lagi atau aduk!`,
      targetChallenge: 'Target Misi Warna:',
      freeMixHeading: 'Studio Campur Bebas',
      freeMixSub: 'Gabungkan 2 atau 3 warna apa saja dan lihat warna baru yang muncul!',
      successBanner: 'Penemuan Warna Hebat!',
      tryAgainHint: 'Warna yang keren! Coba cocokkan resep warna target untuk menyelesaikan misi.',
      nextChallenge: 'Misi Berikutnya',
      episodeLinkNote: 'Terinspirasi dari Episode 1: "Kenapa Warna Bisa Dicampur?"',
      badgesHeading: 'Lencana Campur Warna',
    },
    magnetGame: {
      eyebrow: 'Eksperimen Sains · Usia 3–5',
      title: 'Detektif Magnet Phoebe',
      intro: 'Menurutmu, apakah magnet bisa menarik benda ini?',
      progress: (current, total) => `Benda ${current} dari ${total}`,
      magnet: 'MAGNET',
      prompt: 'Apa yang akan terjadi?',
      pulls: 'Ya, menempel!',
      stays: 'Tidak, tetap di sini.',
      correct: 'Tebakanmu tepat!',
      tryAgain: 'Tebakan yang bagus! Yuk, lihat alasannya.',
      next: 'Benda berikutnya',
      results: 'Eksperimen selesai!',
      score: (score, total) => `Kamu menjawab ${score} dari ${total} dengan tepat!`,
      scienceFact: 'Fakta sains',
      closingFact: 'Magnet dapat menarik beberapa jenis logam, seperti besi dan baja.',
      playAgain: 'Main lagi',
      starsLabel: (score, total) => `${score} dari ${total} jawaban tepat`,
    },
    about: {
      eyebrow: 'Kenalan dengan Pemandu Sainsmu',
      title: 'Belajar Jadi Ceria untuk Usia 3–5 Tahun',
      bodyStart: 'Di',
      bodyEnd:
        ', Phoebe mengubah rasa ingin tahu sehari-hari menjadi kisah singkat penuh kegembiraan. Dari alasan pelangi membelokkan cahaya hingga cara biji kecil tumbuh, setiap episode dibuat aman, hangat, dan memicu rasa kagum anak.',
      pillars: [
        {
          title: '01. Bermain',
          copy: 'Petualangan interaktif dan pertanyaan seru yang dirancang mengikuti cara anak bermain.',
        },
        {
          title: '02. Menjelajah',
          copy: 'Fenomena nyata tentang langit, hewan, gelembung, dan tubuh manusia dijelaskan sederhana.',
        },
        {
          title: '03. Menemukan',
          copy: 'Episode singkat di bawah satu menit yang membuat penjelajah cilik gemar mengamati alam.',
        },
      ],
      subscribeYouTube: 'Subscribe di YouTube',
    },
    footer: {
      taglineSuffix: 'Petualangan Kecil, Penemuan Besar',
    },
  },
};
