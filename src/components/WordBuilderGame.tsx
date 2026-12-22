import { ArrowLeft, Check, Star } from 'lucide-react';
import { useEffect, useState, type DragEvent } from 'react';
import { ReadAloudButton } from './ReadAloudButton';
import { PHOEBE_SPRITES } from '../data/phoebeSprites';
import { speakBilingualText } from '../utils/readAloud';
import {
  WORD_BUILDER_CONSONANTS,
  WORD_BUILDER_LEVEL_2_SYLLABLES,
  WORD_BUILDER_VOWELS,
  WORD_BUILDER_WORDS,
  getWordBuilderSyllableChoices,
  getWordBuilderWordChoices,
  type WordBuilderWord,
} from '../data/wordBuilderWords';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface WordBuilderGameProps {
  lang: Language;
  completedLevels: number[];
  completedWords: string[];
  completedSessions: number;
  onLevelComplete: (level: number) => void;
  onWordComplete: (wordId: string) => void;
  onSessionComplete: () => void;
}

type GamePhase = 'play' | 'success' | 'level-complete';
type DropTile = { kind: 'consonant' | 'vowel' | 'syllable'; value: string };

const levelRoundCount = (level: number) => (level === 1 ? 5 : level === 2 ? WORD_BUILDER_LEVEL_2_SYLLABLES.length : 5);
const letterNames: Record<string, string> = {
  B: 'be', L: 'el', M: 'em', S: 'es', T: 'te', K: 'ka', G: 'ge', D: 'de', R: 'er', P: 'pe',
  A: 'a', I: 'i', U: 'u', E: 'e', O: 'o',
};

function wordForRound(level: number, round: number): WordBuilderWord {
  const start = Math.max(0, (level - 3) * 4);
  return WORD_BUILDER_WORDS[(start + round) % WORD_BUILDER_WORDS.length];
}

export function WordBuilderGame({
  lang,
  completedLevels,
  completedWords,
  completedSessions,
  onLevelComplete,
  onWordComplete,
  onSessionComplete,
}: WordBuilderGameProps) {
  const t = TRANSLATIONS[lang].wordBuilderGame;
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [roundIndex, setRoundIndex] = useState(0);
  const [phase, setPhase] = useState<GamePhase>('play');
  const [visitedVowels, setVisitedVowels] = useState<string[]>([]);
  const [selectedConsonant, setSelectedConsonant] = useState<string | null>(null);
  const [selectedVowel, setSelectedVowel] = useState<string | null>(null);
  const [selectedSyllables, setSelectedSyllables] = useState<string[]>([]);
  const [syllableBuildStep, setSyllableBuildStep] = useState(0);
  const [builtSyllables, setBuiltSyllables] = useState<string[]>([]);
  const [syllableFeedback, setSyllableFeedback] = useState<string | null>(null);
  const [wordChosen, setWordChosen] = useState(false);
  const [feedback, setFeedback] = useState<'try' | 'correct' | null>(null);

  const resetRoundState = () => {
    setSelectedConsonant(null);
    setSelectedVowel(null);
    setSelectedSyllables([]);
    setSyllableBuildStep(0);
    setBuiltSyllables([]);
    setSyllableFeedback(null);
    setWordChosen(false);
    setFeedback(null);
    setPhase('play');
  };

  const startLevel = (level: number) => {
    setActiveLevel(level);
    setRoundIndex(0);
    setVisitedVowels([]);
    resetRoundState();
  };

  const roundCount = activeLevel === null ? 0 : levelRoundCount(activeLevel);
  const currentWord = activeLevel !== null && activeLevel >= 3
    ? wordForRound(activeLevel, roundIndex)
    : null;
  const targetSyllable = activeLevel === 2 ? WORD_BUILDER_LEVEL_2_SYLLABLES[roundIndex] : null;
  const targetLetterSyllable = activeLevel === 2
    ? targetSyllable
    : activeLevel === 3 && syllableBuildStep < 2
      ? currentWord?.syllables[syllableBuildStep] ?? null
      : null;
  const syllableOptions = currentWord
    ? activeLevel === 3
      ? [...currentWord.syllables].reverse()
      : getWordBuilderSyllableChoices(currentWord, roundIndex + activeLevel! * 2, 4)
    : [];
  const wordOptions = currentWord ? getWordBuilderWordChoices(currentWord, roundIndex + activeLevel! * 3) : [];
  const promptText = activeLevel === 1
    ? t.vowelPrompt
    : activeLevel === 2 && targetSyllable
      ? t.syllableQuestion(targetSyllable[0], targetSyllable[1])
      : activeLevel === 3 && currentWord && syllableBuildStep === 0
        ? t.firstSyllableQuestion(currentWord.syllables[0][0], currentWord.syllables[0][1])
        : activeLevel === 3 && currentWord && syllableBuildStep === 1
          ? t.nextSyllableQuestion(currentWord.syllables[1][0], currentWord.syllables[1][1])
          : activeLevel === 3 && currentWord
            ? t.combineWordQuestion(currentWord.syllables[0], currentWord.syllables[1])
            : activeLevel === 4
              ? t.pictureBuildPrompt
              : activeLevel === 5 && !wordChosen
                ? t.wordMatchPrompt
                : activeLevel === 5 && currentWord
                  ? t.assembleWordQuestion(currentWord.word)
                  : t.pictureBuildPrompt;
  const promptSpeechId = activeLevel === null
    ? null
    : `word-builder-instruction-${activeLevel}-${roundIndex}-${wordChosen}-${syllableBuildStep}`;

  useEffect(() => {
    if (activeLevel === null || phase !== 'play' || !promptSpeechId) return;
    speakBilingualText(promptSpeechId, promptText, lang);
  }, [activeLevel, lang, phase, promptSpeechId, promptText, roundIndex, targetSyllable]);

  const finishLevel = () => {
    if (activeLevel === null) return;
    onLevelComplete(activeLevel);
    onSessionComplete();
    setPhase('level-complete');
  };

  const nextRound = () => {
    if (activeLevel === null) return;
    if (activeLevel === 1 && visitedVowels.length >= WORD_BUILDER_VOWELS.length) {
      finishLevel();
      return;
    }
    if (roundIndex + 1 >= roundCount) {
      finishLevel();
      return;
    }
    setRoundIndex((value) => value + 1);
    resetRoundState();
  };

  const markWordCorrect = () => {
    if (currentWord) {
      onWordComplete(currentWord.id);
      speakBilingualText(`word-builder-word-${currentWord.id}`, currentWord.pronunciation, 'id');
    }
    setFeedback('correct');
    setPhase('success');
  };

  const completeLetterSyllable = (syllable: string) => {
    speakBilingualText(`word-builder-syllable-${activeLevel}-${roundIndex}-${syllableBuildStep}`, syllable, 'id');
    setFeedback('correct');
    if (activeLevel === 3) {
      setBuiltSyllables((previous) => [...previous, syllable]);
      setSyllableFeedback(syllable);
      return;
    }
    setPhase('success');
  };

  const continueSyllableBuild = () => {
    setSyllableBuildStep((step) => step + 1);
    setSyllableFeedback(null);
    setSelectedConsonant(null);
    setSelectedVowel(null);
    setFeedback(null);
  };

  const selectVowel = (vowel: string) => {
    if (phase !== 'play') return;
    speakBilingualText(`word-builder-vowel-${vowel}`, vowel, 'id');
    setSelectedVowel(vowel);
    setVisitedVowels((previous) => previous.includes(vowel) ? previous : [...previous, vowel]);
    setFeedback('correct');
    setPhase('success');
  };

  const chooseConsonant = (letter: string) => {
    if (phase !== 'play' || syllableFeedback) return;
    speakBilingualText(`word-builder-letter-${letter}`, letterNames[letter] ?? letter, 'id');
    const candidateVowel = selectedVowel;
    setSelectedConsonant(letter);
    if (candidateVowel) {
      if (`${letter}${candidateVowel}` === targetLetterSyllable) {
        setSelectedVowel(candidateVowel);
        completeLetterSyllable(targetLetterSyllable ?? '');
      } else {
        setSelectedConsonant(null);
        setSelectedVowel(null);
        setFeedback('try');
      }
    } else {
      setFeedback(null);
    }
  };

  const chooseSyllable = (syllable: string) => {
    if (phase !== 'play' || !currentWord) return;
    const next = [...selectedSyllables, syllable].slice(0, 2);
    setSelectedSyllables(next);
    setFeedback(null);
    if (next.length === 2) {
      if (next[0] === currentWord.syllables[0] && next[1] === currentWord.syllables[1]) {
        markWordCorrect();
      } else {
        setSelectedSyllables([]);
        setFeedback('try');
      }
    }
  };

  const chooseTile = (tile: DropTile) => {
    if (tile.kind === 'consonant') {
      chooseConsonant(tile.value);
      return;
    }
    if (tile.kind === 'vowel') {
      if (activeLevel === 1) selectVowel(tile.value);
      else if (phase === 'play' && !syllableFeedback) {
        speakBilingualText(`word-builder-letter-${tile.value}`, letterNames[tile.value] ?? tile.value, 'id');
        setSelectedVowel(tile.value);
        if (selectedConsonant) {
          if (`${selectedConsonant}${tile.value}` === targetLetterSyllable) {
            completeLetterSyllable(targetLetterSyllable ?? '');
          } else {
            setSelectedConsonant(null);
            setSelectedVowel(null);
            setFeedback('try');
          }
        }
      }
      return;
    }
    chooseSyllable(tile.value);
  };

  const dropTile = (event: DragEvent<HTMLElement>, expectedKind: DropTile['kind']) => {
    event.preventDefault();
    try {
      const parsed = JSON.parse(event.dataTransfer.getData('application/x-word-builder-tile')) as DropTile;
      if (parsed.kind === expectedKind) chooseTile(parsed);
    } catch {
      // Ignore a drop that did not come from a game tile.
    }
  };

  const tileProps = (tile: DropTile) => ({
    draggable: true,
    onDragStart: (event: DragEvent<HTMLButtonElement>) => {
      event.dataTransfer.setData('application/x-word-builder-tile', JSON.stringify(tile));
      event.dataTransfer.effectAllowed = 'move';
    },
    onClick: () => chooseTile(tile),
  });

  const selectWord = (word: WordBuilderWord) => {
    if (phase !== 'play') return;
    if (currentWord?.id !== word.id) {
      setFeedback('try');
      return;
    }
    setWordChosen(true);
    setFeedback(null);
  };

  const phoebe = PHOEBE_SPRITES[phase === 'level-complete' ? 'happy' : phase === 'success' ? 'present' : 'welcome'];
  const completedWordCount = completedWords.length;

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#09172a] shadow-[0_24px_70px_rgba(0,0,0,0.25)]">
      <div className="bg-[radial-gradient(circle_at_88%_8%,rgba(45,212,191,0.2),transparent_26%),linear-gradient(135deg,#102b4c,#0d1c32_65%,#17204c)] px-4 py-6 sm:px-8 sm:py-8">
        {activeLevel === null ? (
          <>
            <div className="flex items-center gap-4 sm:gap-6">
              <img src={phoebe.srcSmall} srcSet={phoebe.srcSet} sizes="(max-width: 640px) 82px, 110px" alt={lang === 'id' ? phoebe.altId : phoebe.alt} className="h-24 w-16 shrink-0 object-contain sm:h-32 sm:w-24" />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#2DD4BF]">{t.eyebrow}</p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-4xl">{t.title}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">{t.intro}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="font-bold text-white">{t.chooseLevel}</p>
              <p className="text-xs font-semibold text-slate-300">⭐ {completedWordCount}/{WORD_BUILDER_WORDS.length} {lang === 'id' ? 'kata ditemukan' : 'words found'} · {completedSessions} {lang === 'id' ? 'sesi' : 'sessions'}</p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {t.levelNames.map((name, index) => {
                const level = index + 1;
                const isDone = completedLevels.includes(level);
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => startLevel(level)}
                    className="group min-h-32 rounded-2xl border border-white/10 bg-[#10233d] p-4 text-left transition-colors hover:border-[#2DD4BF]/60 hover:bg-[#142c4b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2DD4BF]/15 font-display font-extrabold text-[#5EEAD4]">{level}</span>
                      {isDone && <span className="inline-flex items-center gap-1 rounded-full bg-[#F6C945]/15 px-2 py-1 text-[10px] font-bold text-[#F6C945]"><Check className="h-3 w-3" />{t.completed}</span>}
                    </div>
                    <span className="mt-3 block font-display text-base font-bold text-white">{name}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate-400">{t.levelDescriptions[index]}</span>
                  </button>
                );
              })}
            </div>
          </>
        ) : phase === 'level-complete' ? (
          <div className="mx-auto flex max-w-2xl flex-col items-center py-5 text-center">
            <img src={phoebe.srcSmall} alt={lang === 'id' ? phoebe.altId : phoebe.alt} className="h-32 w-24 object-contain sm:h-40 sm:w-32" />
            <div className="mt-2 flex gap-2 text-[#F6C945]" aria-hidden="true"><Star className="h-7 w-7 fill-current" /><Star className="h-9 w-9 fill-current" /><Star className="h-7 w-7 fill-current" /></div>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">{completedSessions > 0 ? t.sessionComplete : t.levelCompleteTitle}</h2>
            <p className="mt-2 text-sm text-slate-300">{t.levelCompleteCopy}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => startLevel(activeLevel)} className="min-h-12 rounded-xl bg-[#2DD4BF] px-5 py-3 text-sm font-extrabold text-[#071120] hover:bg-[#5EEAD4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">{t.playAgain}</button>
              <button type="button" onClick={() => { setActiveLevel(null); setPhase('play'); }} className="min-h-12 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">{t.finish}</button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3">
              <button type="button" onClick={() => { setActiveLevel(null); setPhase('play'); }} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]">
                <ArrowLeft className="h-4 w-4" />{t.backToLevels}
              </button>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-200">{t.levelNames[activeLevel - 1]}</span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/25" role="progressbar" aria-valuemin={0} aria-valuemax={roundCount} aria-valuenow={activeLevel === 1 ? visitedVowels.length : roundIndex}>
                <div className="h-full rounded-full bg-[#F6C945] transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${((activeLevel === 1 ? visitedVowels.length : roundIndex) / roundCount) * 100}%` }} />
              </div>
              <span className="text-xs font-bold text-slate-300">{t.progress(activeLevel === 1 ? visitedVowels.length : roundIndex + 1, roundCount)}</span>
            </div>

            <div className="mx-auto mt-5 grid max-w-4xl gap-4 sm:mt-7 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="rounded-2xl border border-white/10 bg-[#0a1425]/80 p-4 sm:p-6">
                <div className="flex min-h-16 items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold text-white sm:text-xl">{promptText}</h3>
                  <ReadAloudButton id={promptSpeechId ?? 'word-builder-instruction'} text={promptText} lang={lang} tone="dark" compact labelOverride={lang === 'id' ? 'Ulangi arahan' : 'Repeat instructions'} />
                  <p className="hidden text-right text-xs text-slate-400 sm:block">{t.tapOrDrag}</p>
                </div>

                {activeLevel === 1 && (
                  <>
                    <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
                      {WORD_BUILDER_VOWELS.map((vowel) => {
                        const seen = visitedVowels.includes(vowel);
                        return <button key={vowel} type="button" onClick={() => selectVowel(vowel)} aria-label={`${vowel}${seen ? ` · ${t.completed}` : ''}`} disabled={seen || phase !== 'play'} className={`min-h-16 rounded-2xl border-2 font-display text-3xl font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-default sm:min-h-20 sm:text-4xl ${seen ? 'border-[#2DD4BF] bg-[#2DD4BF] text-[#071120]' : 'border-white/15 bg-[#193452] text-white hover:border-[#2DD4BF] hover:bg-[#214464]'}`}>{vowel}</button>;
                      })}
                    </div>
                    <p className="mt-3 text-center text-xs text-slate-400">{t.vowelsCollected(visitedVowels.length)}</p>
                  </>
                )}

                {activeLevel === 2 && (
                  <>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#2DD4BF]/20 bg-[#2DD4BF]/[0.07] px-3 py-2.5">
                      <span className="text-xs font-extrabold text-[#5EEAD4]">{t.familyProgress(targetSyllable?.[0] ?? '', (roundIndex % 5) + 1)}</span>
                      <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300"><span aria-hidden="true">🎧</span>{lang === 'id' ? 'Dengarkan suku kata' : 'Listen to the syllable'}</span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-white/5 p-3">
                      <span className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 font-display text-2xl font-extrabold ${selectedConsonant ? 'border-[#2DD4BF] bg-[#2DD4BF]/20 text-[#5EEAD4]' : 'border-dashed border-white/25 text-slate-500'}`} onDragOver={(event) => event.preventDefault()} onDrop={(event) => dropTile(event, 'consonant')}>{selectedConsonant ?? '?'}</span>
                      <span className="font-display text-2xl font-extrabold text-slate-500">+</span>
                      <span className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 font-display text-2xl font-extrabold ${selectedVowel ? 'border-[#F6C945] bg-[#F6C945]/15 text-[#F6C945]' : 'border-dashed border-white/25 text-slate-500'}`} onDragOver={(event) => event.preventDefault()} onDrop={(event) => dropTile(event, 'vowel')}>{selectedVowel ?? '?'}</span>
                      <span className="font-display text-2xl font-extrabold text-slate-500">=</span>
                      <span className={`flex h-14 min-w-16 items-center justify-center rounded-xl border-2 px-2 font-display text-xl font-extrabold ${phase === 'success' ? 'border-[#F6C945] bg-[#F6C945]/15 text-[#F6C945] motion-safe:animate-bounce' : 'border-dashed border-white/25 text-slate-600'}`}>{phase === 'success' ? targetSyllable : '··'}</span>
                    </div>
                    <div className="mt-4">
                      <p className="mb-2 text-center text-xs font-bold text-slate-400">{selectedConsonant ? t.vowelChoicePrompt : t.consonantPrompt}</p>
                      <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                        {(selectedConsonant ? WORD_BUILDER_VOWELS : WORD_BUILDER_CONSONANTS).map((letter) => {
                          const kind = selectedConsonant ? 'vowel' : 'consonant';
                          return <button key={letter} type="button" {...tileProps({ kind, value: letter })} disabled={phase !== 'play'} className="min-h-12 rounded-xl border border-white/15 bg-[#193452] font-display text-lg font-extrabold text-white transition-colors hover:border-[#2DD4BF] hover:bg-[#214464] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] disabled:opacity-70">{letter}</button>;
                        })}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-center gap-3">
                      <ReadAloudButton id={`word-builder-syllable-replay-${roundIndex}`} text={targetSyllable ?? ''} lang="id" tone="dark" labelOverride={lang === 'id' ? 'Dengarkan lagi' : 'Hear again'} />
                    </div>
                  </>
                )}

                {currentWord && activeLevel >= 3 && (
                  <>
                    <div className="mt-4 flex flex-col items-center rounded-2xl bg-[linear-gradient(140deg,rgba(45,212,191,0.12),rgba(120,31,162,0.12))] px-4 py-4 text-center">
                      <span role="img" aria-label={lang === 'id' ? currentWord.illustrationAltId : currentWord.word.toLowerCase()} className="text-6xl leading-none sm:text-7xl">{currentWord.illustration}</span>
                      <p className="mt-2 text-xs font-semibold text-slate-300">{activeLevel === 5 ? t.choosePictureWord : t.picturePrompt}</p>
                    </div>

                    {activeLevel === 3 && syllableBuildStep < 2 ? (
                      <>
                        <div className="mt-4 flex items-center justify-center gap-2" aria-label={lang === 'id' ? 'Suku kata yang sudah disusun' : 'Syllables built so far'}>
                          {currentWord.syllables.map((_, index) => (
                            <span key={index} className="contents">
                              {index > 0 && <span className="font-display text-xl font-extrabold text-slate-500">+</span>}
                              <span className={`flex h-12 min-w-16 items-center justify-center rounded-xl border-2 px-3 font-display text-lg font-extrabold ${builtSyllables[index] ? 'border-[#2DD4BF] bg-[#2DD4BF]/15 text-[#5EEAD4]' : 'border-dashed border-white/25 text-slate-600'}`}>{builtSyllables[index] ?? '· ·'}</span>
                            </span>
                          ))}
                        </div>
                        {syllableFeedback ? (
                          <div className="mt-4 rounded-xl border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 p-4 text-center">
                            <p className="font-display text-xl font-extrabold text-[#5EEAD4]">{selectedConsonant} + {selectedVowel} = {syllableFeedback}</p>
                            <button type="button" onClick={continueSyllableBuild} className="mt-3 min-h-11 rounded-xl bg-[#F6C945] px-5 py-2.5 text-sm font-extrabold text-[#071120] hover:bg-[#F9D66B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">{t.next}</button>
                          </div>
                        ) : (
                          <>
                            <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white/5 p-3">
                              <span className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 font-display text-2xl font-extrabold ${selectedConsonant ? 'border-[#2DD4BF] bg-[#2DD4BF]/20 text-[#5EEAD4]' : 'border-dashed border-white/25 text-slate-500'}`} onDragOver={(event) => event.preventDefault()} onDrop={(event) => dropTile(event, 'consonant')}>{selectedConsonant ?? '?'}</span>
                              <span className="font-display text-2xl font-extrabold text-slate-500">+</span>
                              <span className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 font-display text-2xl font-extrabold ${selectedVowel ? 'border-[#F6C945] bg-[#F6C945]/15 text-[#F6C945]' : 'border-dashed border-white/25 text-slate-500'}`} onDragOver={(event) => event.preventDefault()} onDrop={(event) => dropTile(event, 'vowel')}>{selectedVowel ?? '?'}</span>
                            </div>
                            <div className="mt-4">
                              <p className="mb-2 text-center text-xs font-bold text-slate-400">{selectedConsonant ? t.vowelChoicePrompt : t.consonantPrompt}</p>
                              <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                                {(selectedConsonant ? WORD_BUILDER_VOWELS : WORD_BUILDER_CONSONANTS).map((letter) => {
                                  const kind = selectedConsonant ? 'vowel' : 'consonant';
                                  return <button key={letter} type="button" {...tileProps({ kind, value: letter })} disabled={phase !== 'play'} className="min-h-12 rounded-xl border border-white/15 bg-[#193452] font-display text-lg font-extrabold text-white transition-colors hover:border-[#2DD4BF] hover:bg-[#214464] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] disabled:opacity-70">{letter}</button>;
                                })}
                              </div>
                            </div>
                            <div className="mt-4 flex justify-center">
                              <ReadAloudButton id={`word-builder-word-syllable-${currentWord.id}-${syllableBuildStep}`} text={targetLetterSyllable ?? ''} lang="id" tone="dark" labelOverride={lang === 'id' ? 'Dengarkan suku kata' : 'Hear syllable'} />
                            </div>
                          </>
                        )}
                      </>
                    ) : activeLevel === 5 && !wordChosen ? (
                      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {wordOptions.map((word) => <button key={word.id} type="button" onClick={() => selectWord(word)} disabled={phase !== 'play'} className="min-h-14 rounded-xl border border-white/15 bg-[#193452] px-3 font-display text-lg font-extrabold tracking-wide text-white transition-colors hover:border-[#F6C945] hover:bg-[#214464] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6C945] disabled:opacity-70">{word.word}</button>)}
                      </div>
                    ) : (
                      <>
                        <div className="mt-4 flex items-center justify-center gap-2" aria-label={lang === 'id' ? 'Kotak susunan suku kata' : 'Syllable slots'}>
                          {[0, 1].map((position) => <span key={position} onDragOver={(event) => event.preventDefault()} onDrop={(event) => dropTile(event, 'syllable')} className={`flex h-14 min-w-20 items-center justify-center rounded-xl border-2 px-3 font-display text-xl font-extrabold ${selectedSyllables[position] ? 'border-[#2DD4BF] bg-[#2DD4BF]/15 text-[#5EEAD4]' : 'border-dashed border-white/25 text-slate-600'}`}>{selectedSyllables[position] ?? '· ·'}</span>)}
                          <span className="font-display text-xl font-extrabold text-slate-500">=</span>
                          <span className="flex h-14 min-w-24 items-center justify-center rounded-xl border border-[#F6C945]/30 bg-[#F6C945]/10 px-3 font-display text-xl font-extrabold text-[#F6C945]">{phase === 'success' ? currentWord.word : '???'}</span>
                        </div>
                        {activeLevel === 3 && <div className="mt-3 flex justify-center"><ReadAloudButton id={`word-builder-model-${currentWord.id}`} text={currentWord.pronunciation} lang="id" tone="dark" labelOverride={t.wordReadLabel} /></div>}
                        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
                          {syllableOptions.map((syllable, index) => <button key={`${syllable}-${index}`} type="button" {...tileProps({ kind: 'syllable', value: syllable })} disabled={phase !== 'play'} className="min-h-12 rounded-xl border border-white/15 bg-[#193452] font-display text-base font-extrabold text-white transition-colors hover:border-[#2DD4BF] hover:bg-[#214464] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] disabled:opacity-70">{syllable}</button>)}
                        </div>
                      </>
                    )}
                  </>
                )}

                <div className="mt-4 min-h-8 text-center" aria-live="polite" aria-atomic="true">
                  {feedback === 'try' && <p className="text-sm font-bold text-[#F6C945]">{t.tryAgain}</p>}
                  {activeLevel === 3 && syllableFeedback && phase === 'play' && <p className="text-sm font-extrabold text-[#5EEAD4]" role="status">{t.syllableBuilt(syllableFeedback)}</p>}
                  {phase === 'success' && <div className="inline-flex flex-wrap items-center justify-center gap-2 text-sm font-extrabold text-[#5EEAD4]">{activeLevel === 1 ? `${t.correct} ${selectedVowel ?? ''}` : activeLevel === 2 ? t.syllableBuilt(targetSyllable ?? '') : t.wordBuilt(currentWord?.word ?? '')}{currentWord && <ReadAloudButton id={`word-builder-answer-${currentWord.id}`} text={currentWord.pronunciation} lang="id" tone="dark" compact labelOverride={t.wordReadLabel} />}</div>}
                </div>
              </div>

              <div className="hidden w-28 justify-center self-end sm:flex lg:w-36">
                <img src={phoebe.srcSmall} srcSet={phoebe.srcSet} sizes="140px" alt={lang === 'id' ? phoebe.altId : phoebe.alt} className="max-h-48 object-contain" />
              </div>
            </div>
            {phase === 'success' && <div className="mt-4 flex justify-center"><button type="button" onClick={nextRound} className="min-h-12 min-w-36 rounded-xl bg-[#F6C945] px-6 py-3 font-extrabold text-[#071120] shadow-lg shadow-black/15 transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transform-none">{roundIndex + 1 >= roundCount || (activeLevel === 1 && visitedVowels.length >= 5) ? t.finish : t.next}</button></div>}
          </>
        )}
      </div>
    </div>
  );
}
