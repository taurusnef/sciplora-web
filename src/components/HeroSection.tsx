import { Gamepad2, Play } from 'lucide-react';
import { useState } from 'react';
import { PHOEBE_SPRITES, type PhoebePose } from '../data/phoebeSprites';
import { SCIPLORA_CHANNEL } from '../data/sciploraCatalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { AnimatedSkyBackdrop } from './AnimatedSkyBackdrop';
import { SciPloraLogo } from './SciPloraLogo';
import { SocialLinksRow } from './SocialLinks';

interface HeroSectionProps {
  lang: Language;
  onPlayGame: () => void;
}

const HERO_POSES: PhoebePose[] = ['point', 'aha', 'welcome', 'happy'];

export function HeroSection({ lang, onPlayGame }: HeroSectionProps) {
  const [poseIdx, setPoseIdx] = useState(0);
  const [fallbackPoses, setFallbackPoses] = useState<Partial<Record<PhoebePose, boolean>>>({});
  const t = TRANSLATIONS[lang].hero;
  const currentPose = HERO_POSES[poseIdx];
  const sprite = PHOEBE_SPRITES[currentPose];
  const useFallback = Boolean(fallbackPoses[currentPose]);

  const cyclePose = () => {
    setPoseIdx((prev) => (prev + 1) % HERO_POSES.length);
  };

  return (
    <section
      id="top"
      className="scroll-mt-16 relative overflow-hidden bg-gradient-to-b from-[#0B192C] via-[#102240] to-[#13294B] py-8 sm:py-16 lg:py-20"
    >
      <AnimatedSkyBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col items-center text-center justify-center sm:items-start sm:text-left lg:col-span-6">
            <div className="mb-3 sm:mb-4 flex justify-center sm:justify-start">
              <SciPloraLogo size="hero" priority />
            </div>

            <h1
              className="font-display text-[28px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h1>

            <p className="mt-3 sm:mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-lg">
              {lang === 'id' ? t.summary : SCIPLORA_CHANNEL.summary}
            </p>

            <div className="mt-5 sm:mt-7 grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#playlists"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F6C945] px-4 sm:px-6 py-3 text-xs sm:text-sm font-bold text-[#0B192C] shadow-sm hover:bg-[#FDE047] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                <span>{t.watchPlaylists}</span>
              </a>

              <button
                type="button"
                onClick={onPlayGame}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
              >
                <Gamepad2 className="h-4 w-4 text-[#2DD4BF] shrink-0" aria-hidden="true" />
                <span>{t.playGame}</span>
              </button>
            </div>

            {/* Clean channel summary & official social channels */}
            <div className="mt-6 w-full space-y-3 border-t border-white/10 pt-4 sm:mt-7 sm:pt-5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-300 tabular-nums">
                <span>{t.episodesStat}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>{t.playlistsStat}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>{t.ageStat}</span>
              </div>
              <SocialLinksRow tone="dark" />
            </div>
          </div>

          {/* Right Animated Phoebe Cosmic Stage */}
          <div className="relative flex flex-col justify-center lg:col-span-6">
            <div className="relative flex aspect-[16/10] sm:aspect-video w-full items-end justify-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#13294B] via-[#1B2252] to-[#0B192C] shadow-2xl lg:h-full">
              {/* Cosmic glow halo behind Phoebe */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 sm:h-72 sm:w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(246,201,69,0.45) 0%, rgba(233,30,99,0.28) 48%, transparent 75%)',
                }}
              />

              {/* Science lab props & orbiting planets SVG frame */}
              <svg
                aria-hidden="true"
                viewBox="0 0 640 360"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {/* Twinkling stars */}
                <g className="animate-twinkle">
                  <path d="M88 64 L92 74 L102 78 L92 82 L88 92 L84 82 L74 78 L84 74 Z" fill="#FACC15" />
                  <circle cx="155" cy="128" r="3" fill="#38BDF8" />
                  <circle cx="515" cy="70" r="3.5" fill="#FACC15" />
                  <path d="M555 128 L558 136 L566 139 L558 142 L555 150 L552 142 L544 139 L552 136 Z" fill="#F472B6" />
                </g>

                {/* Pastel ringed planet (top-left) */}
                <g className="animate-float-slow" style={{ transformOrigin: '115px 150px' }}>
                  <circle cx="115" cy="150" r="26" fill="#38BDF8" fillOpacity="0.28" stroke="#7DD3FC" strokeWidth="2" />
                  <ellipse
                    cx="115"
                    cy="150"
                    rx="44"
                    ry="10"
                    transform="rotate(-16 115 150)"
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth="2.5"
                    strokeOpacity="0.75"
                  />
                </g>

                {/* Purple Saturn planet (top-right) */}
                <g className="animate-float-reverse" style={{ transformOrigin: '530px 185px' }}>
                  <circle cx="530" cy="185" r="24" fill="#A855F7" fillOpacity="0.32" stroke="#D8B4FE" strokeWidth="2" />
                  <ellipse
                    cx="530"
                    cy="185"
                    rx="40"
                    ry="9"
                    transform="rotate(14 530 185)"
                    fill="none"
                    stroke="#F472B6"
                    strokeWidth="2.2"
                    strokeOpacity="0.7"
                  />
                </g>

                {/* Rising iridescent bubbles */}
                <g className="animate-bubble-rise">
                  <circle cx="148" cy="280" r="14" fill="#2DD4BF" fillOpacity="0.18" stroke="#5EEAD4" strokeWidth="1.5" />
                  <circle cx="492" cy="260" r="11" fill="#F472B6" fillOpacity="0.18" stroke="#F9A8D4" strokeWidth="1.5" />
                </g>

                {/* Soft glowing stage platform */}
                <ellipse cx="320" cy="342" rx="180" ry="20" fill="#781FA2" fillOpacity="0.35" />
                <ellipse cx="320" cy="340" rx="140" ry="12" fill="#2DD4BF" fillOpacity="0.22" />
              </svg>

              {/* Official Phoebe Sprite */}
              <button
                type="button"
                onClick={cyclePose}
                aria-label={`Phoebe (${lang === 'id' ? sprite.labelId : sprite.label}) — ${t.switchPoseAria}`}
                className="animate-float-slow relative z-10 flex h-[90%] sm:h-[88%] items-end justify-center px-6 pb-2.5 sm:pb-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C945]"
              >
                <img
                  src={useFallback ? sprite.fallbackSrc : sprite.src}
                  srcSet={useFallback ? undefined : sprite.srcSet}
                  sizes="(max-width: 640px) 220px, (max-width: 1024px) 340px, 380px"
                  width={sprite.width}
                  height={sprite.height}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onError={() =>
                    setFallbackPoses((prev) => ({ ...prev, [currentPose]: true }))
                  }
                  alt={lang === 'id' ? sprite.altId : sprite.alt}
                  className="h-full w-auto max-w-none object-contain drop-shadow-[0_14px_24px_rgba(7,16,32,0.65)] transition-transform duration-200 hover:scale-[1.03]"
                />
              </button>

              {/* Desktop overlay pose selector strip */}
              <div className="hidden lg:flex absolute top-3 right-3 z-20 items-center gap-1 rounded-xl border border-white/15 bg-[#071120]/85 p-1">
                {HERO_POSES.map((poseKey, idx) => {
                  const active = idx === poseIdx;
                  return (
                    <button
                      key={poseKey}
                      type="button"
                      onClick={() => setPoseIdx(idx)}
                      className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#F6C945] text-[#0B192C]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {lang === 'id' ? PHOEBE_SPRITES[poseKey].labelId : PHOEBE_SPRITES[poseKey].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile & Tablet Pose Selector Bar (cleanly below stage, never overlaps Phoebe's hair) */}
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden" aria-label={t.switchPoseAria}>
              {HERO_POSES.map((poseKey, idx) => {
                const active = idx === poseIdx;
                return (
                  <button
                    key={`mobile-pose-${poseKey}`}
                    type="button"
                    onClick={() => setPoseIdx(idx)}
                    className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-[#F6C945] bg-[#F6C945] text-[#0B192C]'
                        : 'border-white/15 bg-[#071120]/70 text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {lang === 'id' ? PHOEBE_SPRITES[poseKey].labelId : PHOEBE_SPRITES[poseKey].label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
