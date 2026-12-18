import { ArrowRight, CheckCircle2, Droplets, RotateCcw, Sparkles, Star, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SCIPLORA_BADGES, computeUnlockedBadges, createEmptyPassport } from '../data/discoveryPassport';
import { PHOEBE_SPRITES } from '../data/phoebeSprites';
import {
  COLOR_CHALLENGES,
  COLOR_MIX_RECIPES,
  PIGMENTS,
  evaluateColorMix,
  type ColorMixOutcome,
  type PigmentId,
} from '../game/colorMixerEngine';
import { gameAudio } from '../game/sound';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { ReadAloudButton } from './ReadAloudButton';

interface ColorMixerGameProps {
  lang: Language;
  solvedChallenges: string[];
  onChallengeSolved: (challengeId: string) => void;
  onFreeMix: () => void;
}

export function ColorMixerGame({
  lang,
  solvedChallenges,
  onChallengeSolved,
  onFreeMix,
}: ColorMixerGameProps) {
  const t = TRANSLATIONS[lang].colorGame;
  const [mode, setMode] = useState<'challenge' | 'free'>('challenge');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [drops, setDrops] = useState<PigmentId[]>([]);
  const [mixResult, setMixResult] = useState<ColorMixOutcome | null>(null);
  const [isSwirling, setIsSwirling] = useState(false);
  const [muted, setMuted] = useState(false);
  const [usePhoebeFallback, setUsePhoebeFallback] = useState(false);

  useEffect(() => {
    gameAudio.muted = muted;
  }, [muted]);

  const activeChallenge = COLOR_CHALLENGES[challengeIdx];
  const targetOutcome = Object.values(COLOR_MIX_RECIPES).find(
    (r) => r.id === activeChallenge.targetOutcomeId
  );

  const isTargetMatched =
    mode === 'challenge' &&
    mixResult !== null &&
    mixResult.id === activeChallenge.targetOutcomeId;

  const isChallengeWrongTry =
    mode === 'challenge' &&
    mixResult !== null &&
    mixResult.id !== activeChallenge.targetOutcomeId;

  const handleAddDrop = (id: PigmentId) => {
    if (drops.length >= 3) return;
    gameAudio.playCollect();
    setDrops((prev) => [...prev, id]);
    setMixResult(null);
  };

  const handleClear = () => {
    setDrops([]);
    setMixResult(null);
    setIsSwirling(false);
  };

  const handleMix = () => {
    if (drops.length === 0) return;
    const outcome = evaluateColorMix(drops);
    if (!outcome) return;

    setIsSwirling(true);
    window.setTimeout(() => setIsSwirling(false), 550);
    setMixResult(outcome);

    if (mode === 'challenge' && outcome.id === activeChallenge.targetOutcomeId) {
      gameAudio.playVictory();
      onChallengeSolved(activeChallenge.id);
    } else {
      gameAudio.playShield();
      onFreeMix();
    }
  };

  const handleSelectChallenge = (idx: number) => {
    setChallengeIdx(idx);
    setMode('challenge');
    setDrops([]);
    setMixResult(null);
  };

  const handleNextChallenge = () => {
    const nextIdx = (challengeIdx + 1) % COLOR_CHALLENGES.length;
    handleSelectChallenge(nextIdx);
  };

  const unlockedColorBadges = computeUnlockedBadges({
    ...createEmptyPassport(),
    colorChallengesSolved: solvedChallenges,
  });
  const colorBadges = SCIPLORA_BADGES.filter((b) => b.gameScope === 'color-mixer');

  const phoebePose = isTargetMatched
    ? PHOEBE_SPRITES.happy
    : mixResult !== null
      ? PHOEBE_SPRITES.aha
      : PHOEBE_SPRITES.point;

  const liquidColor = mixResult
    ? mixResult.hex
    : drops.length > 0
      ? PIGMENTS.find((p) => p.id === drops[drops.length - 1])?.hex ?? '#38BDF8'
      : 'rgba(148, 163, 184, 0.2)';

  const fillPercent = mixResult ? 76 : Math.min(72, Math.max(14, drops.length * 24));

  return (
    <div
      data-testid="sciplora-color-mixer"
      className="overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#071120] via-[#131F44] to-[#23194D] p-3.5 sm:p-6 shadow-2xl"
    >
      {/* Top Bar: Mode Tabs, Telemetry & Audio */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-3.5 sm:flex-row sm:items-center sm:justify-between sm:pb-4">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
            {t.eyebrow}
          </p>
          <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-extrabold text-white">
            {t.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1 rounded-xl border border-white/15 bg-[#071120] p-1">
            <button
              type="button"
              onClick={() => {
                setMode('challenge');
                setMixResult(null);
              }}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'challenge'
                  ? 'bg-[#F6C945] text-[#071120]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.modeChallenge}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('free');
                setMixResult(null);
              }}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'free'
                  ? 'bg-[#2DD4BF] text-[#071120]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.modeFreeMix}
            </button>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#071120]/80 px-3 py-2 text-xs font-semibold">
            <span className="font-mono text-[#F6C945] tabular-nums" data-testid="color-mixer-progress">
              {t.challengesCleared(solvedChallenges.length, COLOR_CHALLENGES.length)}
            </span>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <span className="font-mono text-[#2DD4BF] tabular-nums">
              {t.starsEarned(solvedChallenges.length)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMuted((prev) => !prev)}
            aria-label={muted ? 'Unmute color lab audio' : 'Mute color lab audio'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mission Selector Strip (Challenge Mode) */}
      {mode === 'challenge' && (
        <div
          className="mt-4 grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-2"
          role="tablist"
          aria-label={t.modeChallenge}
        >
          {COLOR_CHALLENGES.map((ch, idx) => {
            const active = idx === challengeIdx;
            const cleared = solvedChallenges.includes(ch.id);
            const title = lang === 'id' ? ch.titleId : ch.titleEn;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`color-mission-${ch.id}`}
                onClick={() => handleSelectChallenge(idx)}
                className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'border-[#F6C945] bg-[#F6C945] text-[#071120] shadow-sm'
                    : cleared
                      ? 'border-[#2DD4BF]/40 bg-[#2DD4BF]/10 text-[#5EEAD4] hover:bg-[#2DD4BF]/20'
                      : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <span aria-hidden="true">{ch.emoji}</span>
                <span className="truncate">{lang === 'id' ? `Misi ${ch.number}` : `M${ch.number}`}</span>
                {cleared && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-label="Cleared" />}
                <span className="sr-only">{title}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Split: Interactive Mixing Bench + Phoebe Companion */}
      <div className="mt-5 grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
        {/* Left: Pigment Bottles + Swirling Beaker */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-white/15 bg-[#071120]/90 p-4 sm:p-6">
            {/* Mission or Free Mix Banner */}
            {mode === 'challenge' && targetOutcome ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0F213B] px-3.5 py-2.5">
                <div className="flex items-center gap-3">
                  <span
                    className="h-8 w-8 shrink-0 rounded-full border-2 border-white/80 shadow-inner"
                    style={{ backgroundColor: targetOutcome.hex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {t.targetChallenge}
                    </p>
                    <p className="font-display text-sm sm:text-base font-extrabold text-white">
                      {activeChallenge.emoji}{' '}
                      {lang === 'id' ? activeChallenge.titleId : activeChallenge.titleEn}
                    </p>
                  </div>
                </div>
                <p className="text-xs font-medium text-[#F6C945]">
                  {lang === 'id' ? activeChallenge.hintId : activeChallenge.hintEn}
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 px-3.5 py-2.5">
                <p className="font-display text-sm sm:text-base font-extrabold text-[#5EEAD4]">
                  ✨ {t.freeMixHeading}
                </p>
                <p className="text-xs text-slate-200">{t.freeMixSub}</p>
              </div>
            )}

            {/* Beaker + Pigment Picker Grid */}
            <div className="mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
              {/* Pigment Drop Buttons */}
              <div className="sm:col-span-6 space-y-2.5">
                <p className="text-xs font-semibold text-slate-300">{t.pickDropsLabel}</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {PIGMENTS.map((pigment) => {
                    const label = lang === 'id' ? pigment.nameId : pigment.nameEn;
                    const countInBeaker = drops.filter((d) => d === pigment.id).length;
                    return (
                      <button
                        key={pigment.id}
                        type="button"
                        data-testid={`pigment-btn-${pigment.id}`}
                        disabled={drops.length >= 3}
                        onClick={() => handleAddDrop(pigment.id)}
                        className="group relative flex min-h-[54px] items-center gap-2.5 rounded-xl border border-white/15 bg-[#13294B] px-3 py-2.5 text-left transition-all hover:border-white/40 hover:bg-[#1A3561] active:scale-95 disabled:opacity-45 cursor-pointer"
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 shadow-sm"
                          style={{
                            backgroundColor: pigment.hex,
                            borderColor: pigment.ringHex,
                          }}
                          aria-hidden="true"
                        >
                          <Droplets
                            className={`h-4 w-4 ${
                              pigment.id === 'white' || pigment.id === 'yellow'
                                ? 'text-slate-900'
                                : 'text-white'
                            }`}
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block truncate font-display text-sm font-bold text-white">
                            {label}
                          </span>
                          {countInBeaker > 0 && (
                            <span className="font-mono text-[11px] font-bold text-[#F6C945]">
                              ×{countInBeaker}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Science Beaker */}
              <div className="sm:col-span-6 flex flex-col items-center">
                <div
                  className={`relative flex h-44 w-36 flex-col justify-end overflow-hidden rounded-b-[2.2rem] rounded-t-xl border-4 border-slate-300/75 bg-[#0B192C]/80 shadow-inner transition-transform duration-300 ${
                    isSwirling ? 'scale-105 rotate-2' : ''
                  }`}
                  aria-label="Science mixing beaker"
                >
                  {/* Liquid Fill */}
                  <div
                    className="w-full transition-all duration-500 ease-out"
                    style={{
                      height: `${fillPercent}%`,
                      backgroundColor: liquidColor,
                    }}
                  />
                  {/* Glass highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2.5 bottom-3 w-2.5 rounded-full bg-white/20"
                  />
                  {/* Measurement lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-4 right-2 flex flex-col justify-between"
                  >
                    <span className="h-0.5 w-3 bg-white/40" />
                    <span className="h-0.5 w-4 bg-white/50" />
                    <span className="h-0.5 w-3 bg-white/40" />
                  </div>

                  {/* Drops Indicator Dots */}
                  <div className="absolute top-3 inset-x-0 flex justify-center gap-1.5">
                    {[0, 1, 2].map((slot) => {
                      const dropId = drops[slot];
                      const pInfo = dropId ? PIGMENTS.find((p) => p.id === dropId) : null;
                      return (
                        <span
                          key={slot}
                          className="h-4 w-4 rounded-full border border-white/60 shadow-sm transition-transform"
                          style={{
                            backgroundColor: pInfo ? pInfo.hex : 'rgba(15, 23, 42, 0.7)',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                <p className="mt-2.5 text-center text-xs font-medium text-slate-300" data-testid="beaker-status">
                  {mixResult
                    ? lang === 'id'
                      ? mixResult.nameId
                      : mixResult.nameEn
                    : drops.length === 0
                      ? t.beakerPromptEmpty
                      : t.beakerPromptReady(drops.length)}
                </p>

                {/* Mix & Clear Buttons */}
                <div className="mt-3 flex w-full gap-2">
                  <button
                    type="button"
                    onClick={handleClear}
                    disabled={drops.length === 0 && !mixResult}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.clearBeaker}</span>
                  </button>
                  <button
                    type="button"
                    data-testid="mix-colors-btn"
                    onClick={handleMix}
                    disabled={drops.length === 0}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#D81B60] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#BE185D] disabled:opacity-45 cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>{t.mixNow}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Phoebe Science Reaction + Star Badges */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-white/15 bg-[#0B192C]/90 p-4 sm:p-5">
            <div className="flex items-center gap-3.5">
              <img
                src={usePhoebeFallback ? phoebePose.fallbackSrc : phoebePose.srcSmall}
                width={320}
                height={480}
                loading="lazy"
                decoding="async"
                onError={() => setUsePhoebeFallback(true)}
                alt={lang === 'id' ? phoebePose.altId : phoebePose.alt}
                className="h-24 w-auto shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(7,16,32,0.7)]"
              />
              <div className="min-w-0 flex-1 text-xs sm:text-sm leading-relaxed text-slate-200">
                {mixResult ? (
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-white"
                          style={{ backgroundColor: mixResult.hex }}
                          aria-hidden="true"
                        />
                        <p className="font-display font-bold text-[#F6C945] truncate">
                          {lang === 'id' ? mixResult.nameId : mixResult.nameEn}
                        </p>
                      </div>
                      <ReadAloudButton
                        id={`color-outcome-${mixResult.id}`}
                        text={`${lang === 'id' ? mixResult.nameId : mixResult.nameEn}. ${
                          lang === 'id' ? mixResult.factId : mixResult.factEn
                        }`}
                        lang={lang}
                        tone="dark"
                        compact
                        testId="color-read-aloud-btn"
                      />
                    </div>
                    <p className="mt-1 text-xs text-slate-200">
                      {lang === 'id' ? mixResult.factId : mixResult.factEn}
                    </p>
                    {isTargetMatched && (
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#2DD4BF]/40 bg-[#2DD4BF]/15 px-2.5 py-2">
                        <span className="text-xs font-bold text-[#5EEAD4]">
                          ★ {t.successBanner}
                        </span>
                        <button
                          type="button"
                          onClick={handleNextChallenge}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#2DD4BF] px-2.5 py-1 text-xs font-bold text-[#071120] hover:bg-[#5EEAD4] cursor-pointer"
                        >
                          <span>{t.nextChallenge}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                    {isChallengeWrongTry && (
                      <p className="mt-2 text-xs font-medium text-amber-300">{t.tryAgainHint}</p>
                    )}
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display font-bold text-white">
                        {lang === 'id'
                          ? 'Ayo bereksperimen bersama Phoebe!'
                          : 'Let’s experiment with Phoebe!'}
                      </p>
                      <ReadAloudButton
                        id={`color-mission-${activeChallenge.id}-${mode}`}
                        text={
                          mode === 'challenge'
                            ? `${lang === 'id' ? activeChallenge.titleId : activeChallenge.titleEn}. ${
                                lang === 'id' ? activeChallenge.hintId : activeChallenge.hintEn
                              }`
                            : t.freeMixSub
                        }
                        lang={lang}
                        tone="dark"
                        compact
                        testId="color-read-aloud-btn"
                      />
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{t.episodeLinkNote}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Color Mixer Star Badges Strip */}
          <div className="rounded-2xl border border-white/15 bg-[#0B192C]/90 p-4">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#F6C945]">
              {t.badgesHeading}
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {colorBadges.map((badge) => {
                const earned = unlockedColorBadges.has(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs ${
                      earned
                        ? 'border-[#F6C945]/50 bg-[#F6C945]/10 text-white'
                        : 'border-white/10 bg-white/5 text-slate-400'
                    }`}
                  >
                    <span className={`text-lg ${earned ? '' : 'grayscale opacity-50'}`} aria-hidden="true">
                      {badge.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold leading-snug">
                        {lang === 'id' ? badge.titleId : badge.titleEn}
                      </p>
                      <p className="text-[11px] leading-snug opacity-80">
                        {lang === 'id' ? badge.descId : badge.descEn}
                      </p>
                    </div>
                    {earned && <Star className="h-4 w-4 shrink-0 fill-[#F6C945] text-[#F6C945]" aria-hidden="true" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
