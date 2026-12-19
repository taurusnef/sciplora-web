import { ExternalLink, PlayCircle, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type { YouTubeFeedVideo } from '../data/youtubeFeed';
import type { Language } from '../i18n/translations';

interface YouTubeFeedResponse {
  videos: YouTubeFeedVideo[];
  checkedAt?: string;
  error?: string;
}

interface LatestUploadsSectionProps {
  lang: Language;
}

export function LatestUploadsSection({ lang }: LatestUploadsSectionProps) {
  const [videos, setVideos] = useState<YouTubeFeedVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadVideos = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(false);

    try {
      const response = await fetch('/api/youtube-feed', {
        headers: { Accept: 'application/json' },
        signal,
      });

      if (!response.ok) throw new Error('Feed request failed.');

      const data = await response.json() as YouTubeFeedResponse;
      if (!Array.isArray(data.videos)) throw new Error('Invalid feed response.');

      setVideos(data.videos);
    } catch (caught) {
      if (caught instanceof Error && caught.name === 'AbortError') return;
      setError(true);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadVideos(controller.signal);
    return () => controller.abort();
  }, [loadVideos]);

  const title = lang === 'id' ? 'Video Terbaru SciPlora' : 'Latest from SciPlora';
  const subtitle = lang === 'id'
    ? 'Video terbaru dari channel YouTube SciPlora, diperbarui otomatis.'
    : 'Fresh uploads from the SciPlora YouTube channel, updated automatically.';
  const loadingLabel = lang === 'id' ? 'Memuat video terbaru…' : 'Loading latest videos…';
  const retryLabel = lang === 'id' ? 'Coba Lagi' : 'Try Again';
  const emptyLabel = lang === 'id'
    ? 'Belum ada video publik yang tersedia.'
    : 'No public videos are available yet.';
  const errorLabel = lang === 'id'
    ? 'Video terbaru belum dapat dimuat. Periksa koneksi dan coba lagi.'
    : 'Latest videos could not be loaded. Check your connection and try again.';
  const watchLabel = lang === 'id' ? 'Tonton di YouTube' : 'Watch on YouTube';

  return (
    <section
      aria-labelledby="latest-uploads-heading"
      className="border-b border-slate-200 bg-white py-10 text-slate-900 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-sm font-bold text-[#D81B60]">
              {lang === 'id' ? 'Baru di Channel' : 'Fresh from the Channel'}
            </p>
            <h2
              id="latest-uploads-heading"
              className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
            >
              {title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {subtitle}
            </p>
          </div>

          <a
            href="https://www.youtube.com/@SciPlora"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm font-semibold text-[#781FA2] hover:text-[#D81B60]"
          >
            {lang === 'id' ? 'Kunjungi Channel' : 'Visit Channel'}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {loading ? (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                aria-hidden="true"
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
              >
                <div className="aspect-video animate-pulse bg-slate-200" />
                <div className="space-y-2 p-4">
                  <div className="h-4 w-4/5 animate-pulse rounded bg-slate-200" />
                  <div className="h-3 w-2/5 animate-pulse rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="mt-5 flex flex-col items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-amber-900" role="status">
              {errorLabel}
            </p>
            <button
              type="button"
              onClick={() => void loadVideos()}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#0B192C] px-4 py-2 text-sm font-bold text-white hover:bg-[#13294B]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              {retryLabel}
            </button>
          </div>
        ) : videos.length === 0 ? (
          <p className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            {emptyLabel}
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {videos.slice(0, 6).map((video) => {
              const published = new Date(video.publishedAt);
              const dateLabel = Number.isFinite(published.getTime())
                ? new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }).format(published)
                : '';

              return (
                <article
                  key={video.videoId}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${watchLabel}: ${video.title}`}
                    className="group relative block aspect-video overflow-hidden bg-[#0B192C]"
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                      alt=""
                      width={480}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#0B192C]/10 transition-colors group-hover:bg-[#0B192C]/30">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D81B60] text-white shadow-lg">
                        <PlayCircle className="h-7 w-7" aria-hidden="true" />
                      </span>
                    </span>
                  </a>

                  <div className="p-4">
                    <h3 className="line-clamp-2 min-h-10 font-display text-sm font-bold leading-snug text-slate-900">
                      {video.title}
                    </h3>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-500">
                        {dateLabel}
                      </span>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-[#781FA2]"
                      >
                        {watchLabel}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
