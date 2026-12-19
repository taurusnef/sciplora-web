import { Play } from 'lucide-react';
import {
  SCIPLORA_EPISODES,
  type SciPloraEpisode,
} from '../data/sciploraCatalog';
import type { Language } from '../i18n/translations';

interface ResumeLearningCardProps {
  lang: Language;
  lastWatchedVideoId: string | null;
  onContinue: (episode: SciPloraEpisode) => void;
}

export function ResumeLearningCard({
  lang,
  lastWatchedVideoId,
  onContinue,
}: ResumeLearningCardProps) {
  const episode = lastWatchedVideoId
    ? SCIPLORA_EPISODES.find((item) => item.videoId === lastWatchedVideoId)
    : undefined;

  if (!episode) return null;

  const title = lang === 'id' ? episode.title : episode.englishTitle;
  const copy = lang === 'id'
    ? 'Yuk, lanjutkan petualangan sains terakhir bersama Phoebe.'
    : 'Pick up your last science adventure with Phoebe.';
  const heading = lang === 'id' ? 'Lanjutkan Belajar' : 'Continue Learning';
  const action = lang === 'id' ? 'Lanjutkan' : 'Continue';

  return (
    <section
      aria-label={heading}
      className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6 sm:py-5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 rounded-2xl border border-[#781FA2]/15 bg-gradient-to-r from-[#FDF4FF] via-white to-[#FFFBEB] p-3 shadow-sm sm:flex-row sm:items-center sm:gap-4 sm:p-4">
        <img
          src={`https://i.ytimg.com/vi/${episode.videoId}/hqdefault.jpg`}
          alt=""
          width={160}
          height={90}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-24 w-full rounded-xl object-cover sm:h-20 sm:w-36"
        />

        <div className="min-w-0 flex-1">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#781FA2]">
            {heading}
          </p>
          <h2 className="mt-1 line-clamp-2 font-display text-base font-extrabold text-slate-900 sm:text-lg">
            {title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {copy}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onContinue(episode)}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D81B60] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#BE185D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781FA2]"
        >
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          <span>{action}</span>
        </button>
      </div>
    </section>
  );
}
