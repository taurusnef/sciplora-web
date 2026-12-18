import { ExternalLink, ListVideo, Play } from 'lucide-react';
import {
  SCIPLORA_EPISODES,
  SCIPLORA_PLAYLISTS,
  buildPlaylistEmbedUrl,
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
  const playlistEpisodes = selectedPlaylist.videoIds
    .map((id) => SCIPLORA_EPISODES.find((ep) => ep.videoId === id))
    .filter((ep): ep is NonNullable<typeof ep> => Boolean(ep));

  const currentEpisode = activeVideoId
    ? SCIPLORA_EPISODES.find((ep) => ep.videoId === activeVideoId) ?? playlistEpisodes[0]
    : playlistEpisodes[0];

  const activeVideoInPlaylist = activeVideoId
    ? selectedPlaylist.videoIds.includes(activeVideoId)
    : false;

  const embedUrl = activeVideoId
    ? buildVideoEmbedUrl(activeVideoId)
    : buildPlaylistEmbedUrl(selectedPlaylist.id);

  const theaterTitle =
    activeVideoId && currentEpisode
      ? lang === 'id'
        ? currentEpisode.title
        : currentEpisode.englishTitle
      : selectedPlaylist.title;

  const theaterBody =
    activeVideoId && currentEpisode
      ? lang === 'id'
        ? currentEpisode.scienceFactId
        : currentEpisode.scienceFact
      : lang === 'id'
        ? selectedPlaylist.subtitleId
        : selectedPlaylist.subtitle;

  return (
    <section id="playlists" className="bg-[#F8FAFC] py-12 text-slate-900 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <div>
            <p className="font-display text-sm font-bold text-[#781FA2]">
              {t.eyebrow}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
              {t.subtitle}
            </p>
          </div>

          <a
            href={`https://www.youtube.com/playlist?list=${selectedPlaylist.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-[#781FA2] hover:text-[#E91E63] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.openOnYouTube}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Playlist Switcher Tabs */}
        <div
          className="mt-6 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-200/75 p-1.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-2"
          role="tablist"
          aria-label="SciPlora YouTube playlists"
        >
          {SCIPLORA_PLAYLISTS.map((pl) => {
            const isSelected = pl.id === selectedPlaylist.id;
            return (
              <button
                key={pl.id}
                id={`playlist-tab-${pl.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="playlists-player"
                onClick={() => onSelectPlaylist(pl)}
                className={`min-h-[42px] rounded-lg px-3 py-2 text-xs sm:px-4 sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781FA2] ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {pl.title}
              </button>
            );
          })}
        </div>

        {/* Embedded Video Theater + Episode Queue */}
        <div
          id="playlists-player"
          role="tabpanel"
          aria-labelledby={`playlist-tab-${selectedPlaylist.id}`}
          className="mt-5 sm:mt-6 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12"
        >
          {/* Left: Embedded 16:9 YouTube Player */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="aspect-video w-full bg-[#0B192C]">
                <iframe
                  key={embedUrl}
                  data-testid="youtube-playlist-iframe"
                  src={embedUrl}
                  title={
                    activeVideoId && currentEpisode
                      ? currentEpisode.title
                      : `${selectedPlaylist.title} YouTube playlist`
                  }
                  className="h-full w-full border-0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span>
                      {activeVideoId && !activeVideoInPlaylist
                        ? t.allEpisodesLabel
                        : selectedPlaylist.title}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {activeVideoId
                        ? t.playingSelected
                        : t.fullPlaylist(selectedPlaylist.episodeCount)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <ReadAloudButton
                      id={`theater-${currentEpisode?.videoId ?? selectedPlaylist.id}`}
                      text={`${theaterTitle}. ${theaterBody}`}
                      lang={lang}
                      testId="theater-read-aloud-btn"
                    />
                    {activeVideoId && (
                      <button
                        type="button"
                        onClick={() => onSelectVideo(null)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ListVideo className="h-3.5 w-3.5 text-[#781FA2]" aria-hidden="true" />
                        <span>{t.returnQueue}</span>
                      </button>
                    )}
                  </div>
                </div>

                <h3
                  className="mt-2 font-display text-xl font-bold text-slate-900"
                  lang={activeVideoId && currentEpisode ? 'id' : undefined}
                >
                  {theaterTitle}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {theaterBody}
                </p>

                {currentEpisode && (
                  <WonderQuizCard
                    videoId={currentEpisode.videoId}
                    lang={lang}
                    isSolved={quizSolvedIds.includes(currentEpisode.videoId)}
                    onSolveQuiz={onSolveQuiz}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right: Playlist Episode List */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  {t.upNextIn(selectedPlaylist.title)}
                </h3>
                <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                  {t.shownCount(playlistEpisodes.length)}
                </span>
              </div>

              <div className="mt-3 flex max-h-[380px] flex-col gap-2 overflow-y-auto pr-1">
                {playlistEpisodes.map((ep, idx) => {
                  const isPlaying = activeVideoId === ep.videoId;
                  return (
                    <button
                      key={ep.videoId}
                      type="button"
                      onClick={() => onSelectVideo(ep.videoId)}
                      className={`group flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#781FA2] ${
                        isPlaying
                          ? 'border-[#781FA2] bg-[#781FA2]/5'
                          : 'border-slate-100 bg-slate-50/70 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums ${
                          isPlaying
                            ? 'bg-[#781FA2] text-white'
                            : 'bg-white text-slate-600 border border-slate-200'
                        }`}
                      >
                        {isPlaying ? <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> : idx + 1}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-semibold text-slate-900 group-hover:text-[#781FA2]">
                          {lang === 'id' ? ep.title : ep.englishTitle}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 tabular-nums">
                          {topicLabels[ep.topic]} · {ep.duration}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
