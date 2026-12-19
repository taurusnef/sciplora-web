import { ExternalLink, ListVideo, Play } from 'lucide-react';

import {
  SCIPLORA_EPISODES,
  SCIPLORA_PLAYLISTS,
  buildVideoEmbedUrl,
  type SciPloraPlaylist,
} from '../data/sciploraCatalog';

import { TRANSLATIONS, type Language } from '../i18n/translations';
import { ReadAloudButton } from './ReadAloudButton';
import { WonderQuizCard } from './WonderQuizCard';

interface PlaylistsSectionProps {
  lang: Language;
  selectedPlaylist: SciPloraPlaylist;
  activeVideoId: string | null;
  quizSolvedIds: string[];

  onSelectPlaylist: (playlist: SciPloraPlaylist) => void;
  onSelectVideo: (videoId: string | null) => void;
  onSolveQuiz: (videoId: string) => void;
}

export function PlaylistsSection({
  lang,
  selectedPlaylist,
  activeVideoId,
  quizSolvedIds,
  onSelectPlaylist,
  onSelectVideo,
  onSolveQuiz,
}: PlaylistsSectionProps) {
  const t = TRANSLATIONS[lang].playlists;
  const topicLabels = TRANSLATIONS[lang].episodes.topics;

  // ==========================================
  // RESOLVE PLAYLIST EPISODES
  // ==========================================

  const playlistEpisodes = selectedPlaylist.videoIds
    .map((id) =>
      SCIPLORA_EPISODES.find((episode) => episode.videoId === id)
    )
    .filter(
      (episode): episode is NonNullable<typeof episode> =>
        Boolean(episode)
    );

  // ==========================================
  // DEFAULT VIDEO SELECTION
  // ==========================================
  //
  // IMPORTANT:
  // When activeVideoId is null, use the playlist's
  // featuredVideoId instead of embedding the playlist.
  //
  // This makes the featured episode appear immediately
  // when the website loads or a playlist is selected.
  // ==========================================

  const playerVideoId =
    activeVideoId ??
    selectedPlaylist.featuredVideoId ??
    playlistEpisodes[0]?.videoId;

  // ==========================================
  // CURRENT EPISODE
  // ==========================================

  const currentEpisode = SCIPLORA_EPISODES.find(
    (episode) => episode.videoId === playerVideoId
  ) ?? playlistEpisodes[0];

  // ==========================================
  // PLAYLIST VALIDATION
  // ==========================================

  const activeVideoInPlaylist = playerVideoId
    ? selectedPlaylist.videoIds.includes(playerVideoId)
    : false;

  // ==========================================
  // YOUTUBE VIDEO EMBED
  // ==========================================

  const embedUrl = playerVideoId
    ? buildVideoEmbedUrl(playerVideoId)
    : '';

  // ==========================================
  // EPISODE INFORMATION
  // ==========================================

  const theaterTitle = currentEpisode
    ? lang === 'id'
      ? currentEpisode.title
      : currentEpisode.englishTitle
    : selectedPlaylist.title;

  const theaterBody = currentEpisode
    ? lang === 'id'
      ? currentEpisode.scienceFactId
      : currentEpisode.scienceFact
    : lang === 'id'
      ? selectedPlaylist.subtitleId
      : selectedPlaylist.subtitle;

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      id="playlists"
      className="scroll-mt-20 bg-[#F8FAFC] py-12 text-slate-900 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">

        {/* SECTION HEADER */}

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">

          <div>
            <p className="font-display text-sm font-bold text-[#781FA2]">
              {t.eyebrow}
            </p>

            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.title}
            </h2>

            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {t.subtitle}
            </p>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-500">
              {t.videoParentNote}
            </p>
          </div>

          <a
            href={`https://www.youtube.com/playlist?list=${encodeURIComponent(selectedPlaylist.id)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#781FA2] transition-colors hover:text-[#E91E63]"
          >
            <span>{t.openOnYouTube}</span>

            <ExternalLink
              className="h-4 w-4"
              aria-hidden="true"
            />
          </a>

        </div>

        <div className="mt-5 rounded-2xl border border-[#781FA2]/15 bg-gradient-to-r from-[#FDF4FF] via-white to-[#FFFBEB] p-4 sm:mt-6 sm:p-5">
          <p className="font-display text-sm font-extrabold text-slate-900 sm:text-base">
            {t.startHere}
          </p>
          <ol aria-label={t.startHere} className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
            <li>
              <button
                type="button"
                onClick={() => {
                  if (!playerVideoId) return;
                  onSelectVideo(playerVideoId);
                  document.getElementById('playlists-player')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className="flex min-h-12 w-full items-center gap-2.5 rounded-xl border border-[#781FA2]/20 bg-white px-3 py-2 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-[#781FA2] hover:bg-[#FDF4FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781FA2]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#781FA2] text-xs font-extrabold text-white">1</span>
                <span>{t.stepWatchEpisode}</span>
              </button>
            </li>
            <li>
              <a
                href="#wonder-quiz"
                className="flex min-h-12 items-center gap-2.5 rounded-xl border border-[#781FA2]/20 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#781FA2] hover:bg-[#FDF4FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781FA2]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D81B60] text-xs font-extrabold text-white">2</span>
                <span>{t.stepAnswerQuiz}</span>
              </a>
            </li>
            <li>
              <a
                href="#game"
                className="flex min-h-12 items-center gap-2.5 rounded-xl border border-[#781FA2]/20 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#781FA2] hover:bg-[#FDF4FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781FA2]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-xs font-extrabold text-white">3</span>
                <span>{t.stepTryGame}</span>
              </a>
            </li>
          </ol>
        </div>

        {/* PLAYLIST SWITCHER */}

        <div
          className="mt-6 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-200/75 p-1.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-2"
          role="tablist"
          aria-label="SciPlora YouTube playlists"
        >
          {SCIPLORA_PLAYLISTS.map((playlist) => {
            const isSelected =
              playlist.id === selectedPlaylist.id;

            return (
              <button
                key={playlist.id}
                id={`playlist-tab-${playlist.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="playlists-player"
                onClick={() => onSelectPlaylist(playlist)}
                className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781FA2] sm:px-4 sm:text-sm ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {playlist.title}
              </button>
            );
          })}
        </div>

        {/* VIDEO PLAYER + EPISODE QUEUE */}

        <div
          id="playlists-player"
          role="tabpanel"
          aria-labelledby={`playlist-tab-${selectedPlaylist.id}`}
          className="mt-5 scroll-mt-20 grid grid-cols-1 gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-12"
        >

          {/* YOUTUBE PLAYER */}

          <div className="lg:col-span-8">

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              {/* RESPONSIVE 16:9 PLAYER */}

              <div className="relative aspect-video w-full overflow-hidden bg-[#0B192C]">

                {activeVideoId === playerVideoId && embedUrl ? (
                  <iframe
                    key={playerVideoId}
                    data-testid="youtube-playlist-iframe"
                    src={embedUrl}
                    title={theaterTitle}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    data-testid="youtube-player-load"
                    onClick={() => playerVideoId && onSelectVideo(playerVideoId)}
                    aria-label={`${t.tapToPlay}: ${theaterTitle}`}
                    className="group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center bg-[#0B192C] text-white focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#F6C945]"
                  >
                    {playerVideoId && (
                      <img
                        src={`https://i.ytimg.com/vi/${playerVideoId}/hqdefault.jpg`}
                        alt=""
                        width={480}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                    <span className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/75 via-[#0B192C]/10 to-[#0B192C]/15" />
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-[#D81B60] shadow-xl transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
                    </span>
                    <span className="absolute inset-x-3 bottom-3 text-center text-xs font-bold text-white drop-shadow sm:text-sm">
                      {t.tapToPlay}
                    </span>
                  </button>
                )}

              </div>

              {/* VIDEO INFORMATION */}

              <div className="p-4 sm:p-6">

                <div className="flex flex-wrap items-center justify-between gap-2.5">

                  {/* PLAYLIST STATUS */}

                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">

                    <span>
                      {playerVideoId && !activeVideoInPlaylist
                        ? t.allEpisodesLabel
                        : selectedPlaylist.title}
                    </span>

                    <span aria-hidden="true">·</span>

                    <span>
                      {activeVideoId === playerVideoId ? t.playingSelected : t.tapToPlay}
                    </span>

                  </div>

                  {/* PLAYER CONTROLS */}

                  <div className="flex flex-wrap items-center gap-2">

                    <ReadAloudButton
                      id={`theater-${currentEpisode?.videoId ?? selectedPlaylist.id}`}
                      text={`${theaterTitle}. ${theaterBody}`}
                      lang={lang}
                      testId="theater-read-aloud-btn"
                    />

                    {/* RETURN TO FEATURED EPISODE */}

                    {activeVideoId &&
                      activeVideoId !== selectedPlaylist.featuredVideoId && (
                        <button
                          type="button"
                          onClick={() => onSelectVideo(null)}
                          className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          <ListVideo
                            className="h-3.5 w-3.5 text-[#781FA2]"
                            aria-hidden="true"
                          />

                          <span>{t.returnQueue}</span>
                        </button>
                      )}

                  </div>

                </div>

                {/* EPISODE TITLE */}

                <h3
                  className="mt-2 font-display text-xl font-bold text-slate-900"
                  lang={currentEpisode ? lang : undefined}
                >
                  {theaterTitle}
                </h3>

                {/* SCIENCE EXPLANATION */}

                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {theaterBody}
                </p>

</div>
            </div>
          </div>

          {/* EPISODE QUEUE */}

          <div className="lg:col-span-4">

            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5">

              {/* QUEUE HEADER */}

              <div className="flex items-center justify-between border-b border-slate-100 pb-3">

                <h3 className="font-display text-base font-bold text-slate-900">
                  {t.upNextIn(selectedPlaylist.title)}
                </h3>

                <span className="font-mono text-xs font-medium tabular-nums text-slate-500">
                  {t.shownCount(playlistEpisodes.length)}
                </span>

              </div>

              {/* EPISODE LIST */}

              <div className="mt-3 flex max-h-[380px] flex-col gap-2 overflow-y-auto pr-1">

                {playlistEpisodes.map((episode, index) => {

                  const isPlaying =
                    playerVideoId === episode.videoId;

                  return (
                    <button
                      key={episode.videoId}
                      type="button"
                      onClick={() => {
                        onSelectVideo(episode.videoId);

                        // On mobile, return to the player after choosing
                        // an episode from the queue below it.
                        if (
                          window.matchMedia('(max-width: 1023px)').matches
                        ) {
                          document
                            .getElementById('playlists-player')
                            ?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'start',
                            });
                        }
                      }}
                      aria-current={
                        isPlaying ? 'true' : undefined
                      }
                      className={`group flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#781FA2] ${
                        isPlaying
                          ? 'border-[#781FA2] bg-[#781FA2]/5'
                          : 'border-slate-100 bg-slate-50/70 hover:border-slate-300 hover:bg-white'
                      }`}
                    >

                      {/* EPISODE NUMBER */}

                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums ${
                          isPlaying
                            ? 'bg-[#781FA2] text-white'
                            : 'border border-slate-200 bg-white text-slate-600'
                        }`}
                      >

                        {isPlaying ? (
                          <Play
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ) : (
                          index + 1
                        )}

                      </span>

                      {/* EPISODE DETAILS */}

                      <div className="min-w-0 flex-1">

                        <p className="line-clamp-2 text-sm font-semibold text-slate-900 group-hover:text-[#781FA2]">
                          {lang === 'id'
                            ? episode.title
                            : episode.englishTitle}
                        </p>

                        <p className="mt-1 text-xs tabular-nums text-slate-500">
                          {topicLabels[episode.topic]} · {episode.duration}
                        </p>

                      </div>

                    </button>
                  );
                })}

              </div>

            </div>
          </div>

        </div>

        {/* WONDER QUIZ
            Keep the quiz after the episode queue on mobile so the
            video player and playlist remain together while browsing. */}

        {currentEpisode && (
          <div id="wonder-quiz" className="mt-5 scroll-mt-24 sm:mt-6">
            <WonderQuizCard
              videoId={currentEpisode.videoId}
              lang={lang}
              isSolved={quizSolvedIds.includes(
                currentEpisode.videoId
              )}
              onSolveQuiz={onSolveQuiz}
            />
          </div>
        )}
      </div>
    </section>
  );
}
