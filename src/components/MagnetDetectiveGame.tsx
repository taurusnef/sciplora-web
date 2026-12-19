import { CheckCircle2, Magnet, RotateCcw, Sparkles, Star } from 'lucide-react';
import { useState } from 'react';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface MagnetObject {
  id: string;
  emoji: string;
  nameEn: string;
  nameId: string;
  isMagnetic: boolean;
  factEn: string;
  factId: string;
}

const MAGNET_OBJECTS: MagnetObject[] = [
  {
    id: 'paperclip',
    emoji: '🖇️',
    nameEn: 'Paper clip',
    nameId: 'Penjepit kertas',
    isMagnetic: true,
    factEn: 'This paper clip is made of steel, so the magnet can pull it.',
    factId: 'Penjepit kertas ini terbuat dari baja, jadi bisa ditarik magnet.',
  },
  {
    id: 'wood',
    emoji: '🪵',
    nameEn: 'Wood block',
    nameId: 'Balok kayu',
    isMagnetic: false,
    factEn: 'Wood is not a metal, so the magnet leaves it where it is.',
    factId: 'Kayu bukan logam, jadi magnet membiarkannya di tempat.',
  },
  {
    id: 'screw',
    emoji: '🔩',
    nameEn: 'Steel screw',
    nameId: 'Sekrup baja',
    isMagnetic: true,
    factEn: 'Steel contains iron, which a magnet can attract.',
    factId: 'Baja mengandung besi yang dapat ditarik magnet.',
  },
  {
    id: 'leaf',
    emoji: '🍃',
    nameEn: 'Leaf',
    nameId: 'Daun',
    isMagnetic: false,
    factEn: 'A leaf is made by a plant, not metal, so it does not stick.',
    factId: 'Daun berasal dari tumbuhan, bukan logam, jadi tidak menempel.',
  },
  {
    id: 'bottle',
    emoji: '🧴',
    nameEn: 'Plastic bottle',
    nameId: 'Botol plastik',
    isMagnetic: false,
    factEn: 'Plastic is not a metal, so the magnet cannot pull this bottle.',
    factId: 'Plastik bukan logam, jadi magnet tidak dapat menarik botol ini.',
  },
];

type Answer = 'pulls' | 'stays';

interface MagnetDetectiveGameProps {
  lang: Language;
}

export function MagnetDetectiveGame({ lang }: MagnetDetectiveGameProps) {
  const isIndonesian = lang === 'id';
  const [objectIndex, setObjectIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const t = TRANSLATIONS[lang].magnetGame;

  const isComplete = objectIndex >= MAGNET_OBJECTS.length;
  const currentObject = MAGNET_OBJECTS[objectIndex];
  const answeredCorrectly =
    answer !== null && currentObject !== undefined && (answer === 'pulls') === currentObject.isMagnetic;

  const handleAnswer = (choice: Answer) => {
    if (!currentObject || answer !== null) return;
    setAnswer(choice);
    if ((choice === 'pulls') === currentObject.isMagnetic) {
      setCorrectCount((count) => count + 1);
    }
  };

  const handleNext = () => {
    setObjectIndex((index) => index + 1);
    setAnswer(null);
  };

  const handleReplay = () => {
    setObjectIndex(0);
    setAnswer(null);
    setCorrectCount(0);
  };

  return (
    <div
      data-testid="sciplora-magnet-detective"
      className="overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#071120] via-[#131F44] to-[#23194D] p-4 shadow-2xl sm:p-6"
    >
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
            {t.eyebrow}
          </p>
          <h3 className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl">
            {t.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">{t.intro}</p>
        </div>
        {!isComplete && (
          <div className="flex items-center gap-3">
            <p className="rounded-xl border border-white/10 bg-[#071120]/80 px-3 py-2 text-xs font-bold text-[#F6C945]">
              {t.progress(objectIndex + 1, MAGNET_OBJECTS.length)}
            </p>
            <button
              type="button"
              onClick={handleReplay}
              aria-label={t.playAgain}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {isComplete ? (
        <div className="mt-5 rounded-2xl border border-[#F6C945]/30 bg-[#071120]/80 p-5 text-center sm:p-8" role="status">
          <div role="img" className="flex justify-center gap-1" aria-label={t.starsLabel(correctCount, MAGNET_OBJECTS.length)}>
            {MAGNET_OBJECTS.map((item, index) => (
              <Star
                key={item.id}
                className={`h-7 w-7 ${index < correctCount ? 'fill-[#F6C945] text-[#F6C945]' : 'text-slate-600'}`}
                aria-hidden="true"
              />
            ))}
          </div>
          <h4 className="mt-4 font-display text-2xl font-extrabold text-white">{t.results}</h4>
          <p className="mt-2 text-base font-bold text-[#F6C945]">
            {t.score(correctCount, MAGNET_OBJECTS.length)}
          </p>
          <div className="mx-auto mt-5 max-w-lg rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#2DD4BF]">{t.scienceFact}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{t.closingFact}</p>
          </div>
          <button
            type="button"
            onClick={handleReplay}
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F6C945] px-5 py-3 text-sm font-extrabold text-[#071120] transition-colors hover:bg-[#FDE047] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t.playAgain}
          </button>
        </div>
      ) : currentObject ? (
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-white/10 bg-[#071120]/80 p-4 text-center sm:p-6">
              <div className="mx-auto flex min-h-40 max-w-md flex-col items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-b from-[#102344] to-[#0B192C] p-4 sm:min-h-48">
                <span className="text-6xl leading-none sm:text-7xl" aria-hidden="true">
                  {currentObject.emoji}
                </span>
                <p className="mt-3 font-display text-lg font-extrabold text-white sm:text-xl">
                  {isIndonesian ? currentObject.nameId : currentObject.nameEn}
                </p>
              </div>

              <p className="mt-4 text-sm font-semibold text-slate-300">{t.prompt}</p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => handleAnswer('pulls')}
                  disabled={answer !== null}
                  className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default ${
                    answer === 'pulls'
                      ? currentObject.isMagnetic
                        ? 'border-[#2DD4BF] bg-[#2DD4BF] text-[#071120]'
                        : 'border-rose-400 bg-rose-500/20 text-white'
                      : 'border-[#2DD4BF]/40 bg-[#2DD4BF]/10 text-[#99F6E4] hover:bg-[#2DD4BF]/20'
                  }`}
                >
                  <Magnet className="h-4 w-4" aria-hidden="true" />
                  {t.pulls}
                </button>
                <button
                  type="button"
                  onClick={() => handleAnswer('stays')}
                  disabled={answer !== null}
                  className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default ${
                    answer === 'stays'
                      ? !currentObject.isMagnetic
                        ? 'border-[#F6C945] bg-[#F6C945] text-[#071120]'
                        : 'border-rose-400 bg-rose-500/20 text-white'
                      : 'border-[#F6C945]/40 bg-[#F6C945]/10 text-[#FDE68A] hover:bg-[#F6C945]/20'
                  }`}
                >
                  <span className="text-lg" aria-hidden="true">👐</span>
                  {t.stays}
                </button>
              </div>

              {answer !== null && (
                <div
                  className={`mt-4 rounded-xl border p-4 text-left ${
                    answeredCorrectly
                      ? 'border-[#2DD4BF]/30 bg-[#2DD4BF]/10'
                      : 'border-[#F6C945]/30 bg-[#F6C945]/10'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex items-center gap-2">
                    {answeredCorrectly ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-5 w-5 shrink-0 text-[#F6C945]" aria-hidden="true" />
                    )}
                    <p className="font-display text-sm font-extrabold text-white">
                      {answeredCorrectly ? t.correct : t.tryAgain}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {isIndonesian ? currentObject.factId : currentObject.factEn}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#071120] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
                  >
                    {objectIndex === MAGNET_OBJECTS.length - 1 ? t.results : t.next}
                  </button>
                </div>
              )}
            </div>
          </div>

          <aside className="flex flex-col items-center justify-center rounded-2xl border border-[#2DD4BF]/20 bg-[#0F213B] p-5 text-center lg:col-span-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#2DD4BF]/25 bg-[#2DD4BF]/10 text-[#2DD4BF]">
              <Magnet className="h-11 w-11" aria-hidden="true" />
            </div>
            <p className="mt-3 font-display text-sm font-extrabold tracking-widest text-[#2DD4BF]">{t.magnet}</p>
            <div role="img" className="mt-4 flex items-center gap-1" aria-label={t.starsLabel(correctCount, MAGNET_OBJECTS.length)}>
              {MAGNET_OBJECTS.map((item, index) => (
                <Star
                  key={item.id}
                  className={`h-5 w-5 ${index < correctCount ? 'fill-[#F6C945] text-[#F6C945]' : 'text-slate-600'}`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
