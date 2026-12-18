import { CheckCircle2, Sparkles, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  evaluateWonderQuizAnswer,
  getWonderQuizForEpisode,
} from '../data/wonderQuizzes';
import { gameAudio } from '../game/sound';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { ReadAloudButton } from './ReadAloudButton';

interface WonderQuizCardProps {
  videoId: string;
  lang: Language;
  isSolved: boolean;
  onSolveQuiz: (videoId: string) => void;
}

export function WonderQuizCard({
  videoId,
  lang,
  isSolved,
  onSolveQuiz,
}: WonderQuizCardProps) {
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [wrongGuess, setWrongGuess] = useState(false);

  useEffect(() => {
    setSelectedChoice(null);
    setWrongGuess(false);
  }, [videoId]);

  const quiz = getWonderQuizForEpisode(videoId);
  if (!quiz) return null;

  const t = TRANSLATIONS[lang].wonderQuiz;
  const questionText = lang === 'id' ? quiz.questionId : quiz.questionEn;
  const celebrationText = lang === 'id' ? quiz.celebrationId : quiz.celebrationEn;
  const choicesReadout = quiz.choices
    .map((c) => (lang === 'id' ? c.labelId : c.labelEn))
    .join(', ');

  const showSolved = isSolved || selectedChoice === quiz.correctIndex;

  const handleSelectChoice = (idx: number) => {
    setSelectedChoice(idx);
    if (evaluateWonderQuizAnswer(quiz, idx)) {
      setWrongGuess(false);
      gameAudio.playVictory();
      onSolveQuiz(videoId);
    } else {
      setWrongGuess(true);
      gameAudio.playCollect();
    }
  };

  return (
    <div
      data-testid="wonder-quiz-card"
      data-video-id={videoId}
      className="mt-4 rounded-xl border border-[#781FA2]/20 bg-gradient-to-br from-[#FDF4FF] via-white to-[#FFFBEB] p-3.5 sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#781FA2]">
            {t.eyebrow}
          </p>
          <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
            {t.title}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span
            data-testid="wonder-quiz-status"
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              showSolved
                ? 'bg-[#2DD4BF]/25 text-[#0F766E]'
                : 'bg-[#F6C945]/30 text-[#78350F]'
            }`}
          >
            <Star className={`h-3 w-3 ${showSolved ? 'fill-current' : ''}`} aria-hidden="true" />
            <span>{showSolved ? t.solvedBadge : t.earnStarPrompt}</span>
          </span>

          <ReadAloudButton
            id={`quiz-${videoId}`}
            text={`${questionText}. ${choicesReadout}`}
            lang={lang}
            testId="wonder-quiz-read-btn"
          />
        </div>
      </div>

      <p className="mt-2.5 font-display text-sm sm:text-base font-bold leading-snug text-slate-900">
        {questionText}
      </p>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {quiz.choices.map((choice, idx) => {
          const isCorrect = idx === quiz.correctIndex;
          const isPicked = selectedChoice === idx;
          const highlightCorrect = showSolved && isCorrect;
          const highlightWrong = isPicked && !isCorrect;
          const choiceLabel = lang === 'id' ? choice.labelId : choice.labelEn;

          return (
            <button
              key={choiceLabel}
              type="button"
              data-testid={`wonder-quiz-choice-${idx}`}
              onClick={() => handleSelectChoice(idx)}
              className={`flex min-h-[50px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                highlightCorrect
                  ? 'border-[#2DD4BF] bg-[#2DD4BF]/20 text-[#0F766E] ring-1 ring-[#2DD4BF]'
                  : highlightWrong
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-[#781FA2] hover:bg-[#FDF4FF]'
              }`}
            >
              <span className="text-xl shrink-0" aria-hidden="true">
                {choice.emoji}
              </span>
              <span className="flex-1 leading-tight">{choiceLabel}</span>
              {highlightCorrect && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {showSolved && (
        <div
          data-testid="wonder-quiz-celebration"
          className="mt-3 flex items-start gap-2 rounded-lg border border-[#2DD4BF]/40 bg-[#2DD4BF]/15 px-3 py-2 text-xs font-semibold text-[#0F766E]"
        >
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <p>
            <strong>{t.celebrationPrefix}</strong> {celebrationText}
          </p>
        </div>
      )}

      {!showSolved && wrongGuess && (
        <p className="mt-2.5 text-xs font-semibold text-amber-700" role="status">
          {t.tryAgainHint}
        </p>
      )}
    </div>
  );
}
