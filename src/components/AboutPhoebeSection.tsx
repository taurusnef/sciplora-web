import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { PHOEBE_SPRITES, type PhoebePose } from '../data/phoebeSprites';
import { SCIPLORA_CHANNEL, SCIPLORA_SOCIAL_LINKS } from '../data/sciploraCatalog';
import { SocialPlatformIcon } from './SocialLinks';

const PILLARS: Array<{ title: string; copy: string; pose: PhoebePose }> = [
  {
    title: '01. Play',
    copy: 'Interactive adventures and hands-on questions designed around kids’ natural play.',
    pose: 'happy',
  },
  {
    title: '02. Explore',
    copy: 'Real phenomena from sky, animals, bubbles, and the human body explained clearly.',
    pose: 'point',
  },
  {
    title: '03. Discover',
    copy: 'Bite-sized under-one-minute episodes that leave young explorers eager to observe more.',
    pose: 'aha',
  },
];

export function AboutPhoebeSection() {
  const [selectedPose, setSelectedPose] = useState<PhoebePose>('welcome');
  const [fallbackPoses, setFallbackPoses] = useState<Partial<Record<PhoebePose, boolean>>>({});
  const sprite = PHOEBE_SPRITES[selectedPose];
  const useFallback = Boolean(fallbackPoses[selectedPose]);

  return (
    <section id="about" className="bg-[#F8FAFC] py-12 text-slate-900 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          {/* Official Phoebe Portrait Stage */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-sm">
              <div className="relative flex aspect-[4/4.6] sm:aspect-[4/5] w-full items-end justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#EDE9FE] via-[#E0F2FE] to-[#FEF3C7] pt-4">
                {/* Subtle starry backdrop behind Phoebe */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 400"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
                >
                  <circle cx="52" cy="64" r="14" fill="#A855F7" fillOpacity="0.2" stroke="#9333EA" strokeOpacity="0.35" />
                  <ellipse cx="52" cy="64" rx="24" ry="6" transform="rotate(-15 52 64)" fill="none" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1.8" />
                  <circle cx="268" cy="96" r="10" fill="#0EA5E9" fillOpacity="0.22" stroke="#0284C7" strokeOpacity="0.35" />
                  <path d="M250 42 L253 49 L260 52 L253 55 L250 62 L247 55 L240 52 L247 49 Z" fill="#F59E0B" fillOpacity="0.7" />
                  <path d="M76 140 L78 145 L83 147 L78 149 L76 154 L74 149 L69 147 L74 145 Z" fill="#EC4899" fillOpacity="0.6" />
                </svg>

                <img
                  src={useFallback ? sprite.fallbackSrc : sprite.src}
                  srcSet={useFallback ? undefined : sprite.srcSet}
                  sizes="(max-width: 640px) 300px, 384px"
                  width={sprite.width}
                  height={sprite.height}
                  loading="lazy"
                  decoding="async"
                  onError={() =>
                    setFallbackPoses((prev) => ({ ...prev, [selectedPose]: true }))
                  }
                  alt={sprite.alt}
                  className="relative z-10 h-[92%] w-auto object-contain drop-shadow-[0_10px_18px_rgba(15,23,42,0.18)]"
                />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center">
                {(['welcome', 'point', 'aha', 'happy'] as PhoebePose[]).map((poseKey) => {
                  const active = selectedPose === poseKey;
                  return (
                    <button
                      key={poseKey}
                      type="button"
                      onClick={() => setSelectedPose(poseKey)}
                      className={`min-h-[42px] sm:min-h-[36px] rounded-xl sm:rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#781FA2] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {PHOEBE_SPRITES[poseKey].label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Story & Channel Info */}
          <div className="lg:col-span-7">
            <p className="font-display text-sm font-bold text-[#781FA2]">
              Meet Your Science Guide
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Learning Made Cheerful for Ages 3–5
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
              On <strong className="font-semibold text-slate-900">{SCIPLORA_CHANNEL.name}</strong>, Phoebe turns everyday curiosity into short, joyful stories. From why rainbows bend sunlight to how little seeds wake up and grow, every episode is crafted to feel safe, warm, and spark wonder at home or in preschool.
            </p>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-3 sm:gap-4 border-t border-slate-200 pt-5 sm:pt-6 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const isSelected = selectedPose === pillar.pose;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() => setSelectedPose(pillar.pose)}
                    className={`rounded-xl border p-3.5 sm:p-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#781FA2] bg-[#781FA2]/5'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <p className="font-display text-base font-bold text-slate-900">{pillar.title}</p>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600">{pillar.copy}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={SCIPLORA_CHANNEL.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#D81B60] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#BE185D] transition-colors whitespace-nowrap"
              >
                <SocialPlatformIcon id="youtube" className="h-4 w-4 shrink-0" />
                <span>Subscribe on YouTube</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center">
                {SCIPLORA_SOCIAL_LINKS.filter((item) => item.id !== 'youtube').map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2.5 sm:px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 hover:border-[#781FA2] hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    <SocialPlatformIcon id={item.id} className="h-4 w-4 text-[#781FA2] shrink-0" />
                    <span className="truncate">{item.name}</span>
                    <ExternalLink className="hidden sm:inline h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
