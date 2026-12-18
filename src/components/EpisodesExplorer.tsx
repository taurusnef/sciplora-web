import { Play, Search, X } from 'lucide-react';
import { useState } from 'react';
import {
  SCIPLORA_EPISODES,
  filterEpisodes,
  type SciPloraEpisode,
  type TopicCategory,
} from '../data/sciploraCatalog';

const TOPIC_OPTIONS: TopicCategory[] = [
  'All',
  'Space & Sky',
  'Nature & Animals',
  'Everyday Science',
  'Human Body',
];

interface EpisodesExplorerProps {
  activeVideoId: string | null;
  onWatchEpisode: (episode: SciPloraEpisode) => void;
}

function EpisodeCard({
  episode,
  isPlaying,
  onWatch,
  hiddenOnMobile = false,
}: {
  episode: SciPloraEpisode;
  isPlaying: boolean;
  onWatch: () => void;
  hiddenOnMobile?: boolean;
}) {
  const [thumbFailed, setThumbFailed] = useState(false);

  return (
    <article
      className={`${hiddenOnMobile ? 'hidden sm:flex' : 'flex'} flex-row sm:flex-col overflow-hidden rounded-2xl border bg-white transition-shadow hover:shadow-md ${
        isPlaying ? 'border-[#E91E63] ring-1 ring-[#E91E63]/30' : 'border-slate-200'
      }`}
    >
      <div className="relative w-32 shrink-0 sm:w-full sm:aspect-video overflow-hidden bg-[#0B192C]">
        {!thumbFailed ? (
          <img
            src={`https://i.ytimg.com/vi/${episode.videoId}/hqdefault.jpg`}
            alt={episode.englishTitle}
            width={480}
            height={360}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setThumbFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#13294B] to-[#0B192C] p-3 text-center">
            <span className="font-display text-sm sm:text-base font-bold text-[#F6C945]">SciPlora!</span>
            <span className="mt-1 text-[11px] sm:text-xs text-slate-300">{episode.topic}</span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/80 to-transparent"
        />
        <span className="absolute right-2 bottom-1.5 sm:right-3 sm:bottom-2.5 font-mono text-[11px] sm:text-xs font-semibold text-white tabular-nums">
          {episode.duration}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-5">
        <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-500">
          <span className="truncate">{episode.topic}</span>
          <span aria-hidden="true">·</span>
          <span>Phoebe</span>
        </div>

        <h3 className="mt-1 sm:mt-2 font-display text-sm sm:text-base font-bold leading-snug text-slate-900 line-clamp-2">
          {episode.englishTitle}
        </h3>

        <p lang="id" className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs font-medium text-slate-500 line-clamp-1">
          {episode.title}
        </p>

        <p className="mt-2 hidden sm:block flex-1 text-sm leading-relaxed text-slate-600 line-clamp-2">
          {episode.scienceFact}
        </p>

        <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onWatch}
            className={`inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781FA2] ${
              isPlaying
                ? 'bg-[#D81B60] text-white'
                : 'bg-slate-900 text-white hover:bg-[#781FA2]'
            }`}
          >
            <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
            <span>{isPlaying ? 'Playing in Theater' : 'Watch Episode'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

const MOBILE_INITIAL_LIMIT = 6;

export function EpisodesExplorer({ activeVideoId, onWatchEpisode }: EpisodesExplorerProps) {
  const [topic, setTopic] = useState<TopicCategory>('All');
  const [query, setQuery] = useState('');
  const [showAllMobile, setShowAllMobile] = useState(false);

  const visibleEpisodes = filterEpisodes(SCIPLORA_EPISODES, topic, query);
  const isFiltered = topic !== 'All' || query.trim().length > 0;
  const hasCollapsedMobile = !isFiltered && !showAllMobile && visibleEpisodes.length > MOBILE_INITIAL_LIMIT;

  return (
    <section id="episodes" className="border-t border-slate-200 bg-white py-12 text-slate-900 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-sm font-bold text-[#D81B60]">
              Explore by Curiosity
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              All {SCIPLORA_EPISODES.length} Science Episodes
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-600">
              Filter by science topic or search for a question like rainbow, dinosaur, bubble, or moon.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="episode-search" className="sr-only">
              Search SciPlora episodes
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="episode-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics (e.g. rainbow, cat)..."
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#781FA2] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear episode search"
                  className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Topic Filter Buttons */}
        <div className="mt-5 sm:mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5">
            {TOPIC_OPTIONS.map((opt) => {
              const active = topic === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setTopic(opt)}
                  className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs sm:px-3.5 sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs font-medium text-slate-500 tabular-nums" data-testid="episode-count">
            Showing {visibleEpisodes.length} of {SCIPLORA_EPISODES.length} episodes
          </p>
        </div>

        {/* Episode Grid or Empty State */}
        {visibleEpisodes.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-10 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              No episodes match &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Try searching for rainbow, bubbles, stars, plants, or reset your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setTopic('All');
                setQuery('');
              }}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-[#781FA2] px-5 py-2 text-sm font-semibold text-white hover:bg-[#6A1B9A] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {visibleEpisodes.map((ep, idx) => (
                <EpisodeCard
                  key={ep.videoId}
                  episode={ep}
                  isPlaying={activeVideoId === ep.videoId}
                  onWatch={() => onWatchEpisode(ep)}
                  hiddenOnMobile={hasCollapsedMobile && idx >= MOBILE_INITIAL_LIMIT}
                />
              ))}
            </div>

            {!isFiltered && visibleEpisodes.length > MOBILE_INITIAL_LIMIT && (
              <div className="mt-5 sm:hidden">
                <button
                  type="button"
                  onClick={() => setShowAllMobile((prev) => !prev)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  {showAllMobile
                    ? 'Show Fewer Episodes'
                    : `Show All ${visibleEpisodes.length} Episodes (${visibleEpisodes.length - MOBILE_INITIAL_LIMIT} more)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
