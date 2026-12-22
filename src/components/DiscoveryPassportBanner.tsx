import {
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Pencil,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  Tv,
  X,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  EXPLORER_AVATARS,
  MAX_EXPLORER_PROFILES,
  SCIPLORA_BADGES,
  computeTotalGameStars,
  computeUnlockedBadges,
  type DiscoveryPassportState,
  type ExplorerProfile,
} from '../data/discoveryPassport';
import { SCIPLORA_EPISODES, type TopicCategory } from '../data/sciploraCatalog';
import { WORD_BUILDER_WORDS } from '../data/wordBuilderWords';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface DiscoveryPassportBannerProps {
  lang: Language;
  passport: DiscoveryPassportState;
  profiles: ExplorerProfile[];
  activeProfileId: string;
  onSelectProfile: (profileId: string) => void;
  onAddProfile: (name: string, avatarEmoji: string) => void;
  onRenameProfile: (profileId: string, name: string, avatarEmoji: string) => void;
  onDeleteProfile: (profileId: string) => void;
  onResetPassport: () => void;
}

const TOPICS: Array<Exclude<TopicCategory, 'All'>> = [
  'Space & Sky',
  'Nature & Animals',
  'Everyday Science',
  'Human Body',
];

export function DiscoveryPassportBanner({
  lang,
  passport,
  profiles,
  activeProfileId,
  onSelectProfile,
  onAddProfile,
  onRenameProfile,
  onDeleteProfile,
  onResetPassport,
}: DiscoveryPassportBannerProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [addingProfile, setAddingProfile] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAvatar, setNewAvatar] = useState<string>(EXPLORER_AVATARS[1]);
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAvatar, setEditAvatar] = useState<string>(EXPLORER_AVATARS[0]);
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<string | null>(null);

  const t = TRANSLATIONS[lang].passport;
  const topicLabels = TRANSLATIONS[lang].episodes.topics;
  const unlocked = computeUnlockedBadges(passport);
  const totalStars = computeTotalGameStars(passport);
  const watchedSet = new Set(passport.watchedVideoIds);
  const activeProfile = profiles.find((p) => p.id === activeProfileId) ?? profiles[0];

  const handleSubmitNewProfile = (e: FormEvent) => {
    e.preventDefault();
    onAddProfile(newName, newAvatar);
    setNewName('');
    setNewAvatar(EXPLORER_AVATARS[(profiles.length + 1) % EXPLORER_AVATARS.length]);
    setAddingProfile(false);
  };

  const handleStartRename = (profile: ExplorerProfile) => {
    setEditingProfileId(profile.id);
    setEditName(profile.name);
    setEditAvatar(profile.avatarEmoji);
    setConfirmingDeleteId(null);
  };

  const handleSubmitRename = (e: FormEvent) => {
    e.preventDefault();
    if (!editingProfileId) return;
    onRenameProfile(editingProfileId, editName, editAvatar);
    setEditingProfileId(null);
  };

  return (
    <div
      data-testid="discovery-passport-banner"
      className="mt-6 rounded-2xl border border-[#781FA2]/20 bg-gradient-to-r from-[#FDF4FF] via-[#FFFBEB] to-[#F0FDFA] p-4 sm:p-5 shadow-sm"
    >
      {/* Top Row: Title + Active Metrics + Toggle */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#781FA2]">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>{t.badgeLabel}</span>
          </div>
          <h3 className="mt-0.5 font-display text-lg sm:text-xl font-extrabold text-slate-900">
            {t.title}
          </h3>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-600">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 tabular-nums">
            <Tv className="h-3.5 w-3.5 text-[#D81B60]" aria-hidden="true" />
            <span data-testid="passport-watched-count">
              {t.episodesProgress(passport.watchedVideoIds.length, SCIPLORA_EPISODES.length)}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 tabular-nums">
            <Star className="h-3.5 w-3.5 fill-[#F6C945] text-[#B45309]" aria-hidden="true" />
            <span data-testid="passport-stars-count">{t.starsProgress(totalStars)}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 tabular-nums">
            <BookOpen className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
            <span data-testid="passport-word-builder-progress">
              {t.wordBuilderProgress(
                passport.wordBuilderWordsCompleted.length,
                WORD_BUILDER_WORDS.length,
                passport.wordBuilderLevelsCompleted.length
              )}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 tabular-nums">
            <Award className="h-3.5 w-3.5 text-[#781FA2]" aria-hidden="true" />
            <span data-testid="passport-badges-count">
              {t.badgesProgress(unlocked.size, SCIPLORA_BADGES.length)}
            </span>
          </div>

          <button
            type="button"
            data-testid="toggle-passport-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#781FA2] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#6A1B9A] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{expanded ? t.hidePassport : t.viewPassport}</span>
            {expanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Sibling / Explorer Crew Profile Switcher Strip */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3.5">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
          {t.profilesHeading}:
        </span>

        {profiles.map((profile) => {
          const isActive = profile.id === activeProfile.id;
          return (
            <button
              key={profile.id}
              type="button"
              data-testid={`profile-chip-${profile.id}`}
              aria-pressed={isActive}
              onClick={() => {
                onSelectProfile(profile.id);
                setEditingProfileId(null);
                setConfirmingDeleteId(null);
                setConfirmingReset(false);
              }}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-[#781FA2] bg-[#781FA2] text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#781FA2]/60'
              }`}
            >
              <span aria-hidden="true">{profile.avatarEmoji}</span>
              <span>{profile.name}</span>
            </button>
          );
        })}

        {profiles.length < MAX_EXPLORER_PROFILES && !addingProfile && (
          <button
            type="button"
            data-testid="add-explorer-btn"
            onClick={() => {
              setAddingProfile(true);
              setEditingProfileId(null);
            }}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-dashed border-[#781FA2]/50 bg-white/80 px-3 py-1 text-xs font-bold text-[#781FA2] hover:bg-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.addExplorer}</span>
          </button>
        )}
      </div>

      <p className="mt-3 border-t border-slate-200/70 pt-3 text-xs leading-relaxed text-slate-600">
        {t.parentNote}
      </p>

      {/* Inline Add Explorer Profile Form */}
      {addingProfile && (
        <form
          onSubmit={handleSubmitNewProfile}
          data-testid="add-explorer-form"
          className="mt-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-[#781FA2]/25 bg-white p-3"
        >
          <div className="flex items-center gap-1" role="radiogroup" aria-label={t.pickAvatar}>
            {EXPLORER_AVATARS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setNewAvatar(emoji)}
                aria-pressed={newAvatar === emoji}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border text-base cursor-pointer ${
                  newAvatar === emoji
                    ? 'border-[#781FA2] bg-[#FDF4FF] ring-1 ring-[#781FA2]'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>

          <input
            type="text"
            data-testid="new-explorer-name-input"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            maxLength={20}
            placeholder={t.namePlaceholder}
            className="min-h-[38px] min-w-[160px] flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:border-[#781FA2] focus:bg-white focus:outline-none"
          />

          <div className="flex items-center gap-1.5">
            <button
              type="submit"
              data-testid="save-explorer-btn"
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-[#781FA2] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#6A1B9A] cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.saveProfile}</span>
            </button>
            <button
              type="button"
              onClick={() => setAddingProfile(false)}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.cancel}</span>
            </button>
          </div>
        </form>
      )}

      {expanded && (
        <div
          data-testid="discovery-passport-details"
          className="mt-5 space-y-5 border-t border-slate-200/80 pt-5"
        >
          {/* Active Profile Management + Quiz Progress */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
            {editingProfileId === activeProfile.id ? (
              <form onSubmit={handleSubmitRename} className="flex flex-wrap items-center gap-2 w-full">
                <div className="flex items-center gap-1">
                  {EXPLORER_AVATARS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setEditAvatar(emoji)}
                      aria-pressed={editAvatar === emoji}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm cursor-pointer ${
                        editAvatar === emoji
                          ? 'border-[#781FA2] bg-[#FDF4FF]'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  maxLength={20}
                  className="min-h-[36px] min-w-[140px] flex-1 rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-900"
                />
                <button
                  type="submit"
                  className="min-h-[36px] rounded-lg bg-[#781FA2] px-3 py-1 text-xs font-bold text-white cursor-pointer"
                >
                  {t.saveProfile}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProfileId(null)}
                  className="min-h-[36px] rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  {t.cancel}
                </button>
              </form>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-slate-800">
                  <span className="text-lg" aria-hidden="true">
                    {activeProfile.avatarEmoji}
                  </span>
                  <span>{activeProfile.name}</span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#781FA2]" data-testid="passport-quizzes-count">
                    {t.quizzesProgress(passport.quizSolvedIds.length, SCIPLORA_EPISODES.length)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStartRename(activeProfile)}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#781FA2] cursor-pointer"
                  >
                    <Pencil className="h-3 w-3" aria-hidden="true" />
                    <span>{t.renameProfile}</span>
                  </button>

                  {profiles.length > 1 &&
                    (confirmingDeleteId === activeProfile.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setConfirmingDeleteId(null)}
                          className="min-h-[34px] rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 cursor-pointer"
                        >
                          {t.cancel}
                        </button>
                        <button
                          type="button"
                          data-testid="confirm-delete-profile-btn"
                          onClick={() => {
                            onDeleteProfile(activeProfile.id);
                            setConfirmingDeleteId(null);
                          }}
                          className="min-h-[34px] rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-bold text-white cursor-pointer"
                        >
                          {t.confirmDeleteProfile}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmingDeleteId(activeProfile.id)}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        <span>{t.deleteProfile}</span>
                      </button>
                    ))}
                </div>
              </>
            )}
          </div>

          {/* Topic Mastery Progress */}
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-slate-700">
              {t.topicMasteryTitle}
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {TOPICS.map((topicKey) => {
                const eps = SCIPLORA_EPISODES.filter((ep) => ep.topic === topicKey);
                const watchedInTopic = eps.filter((ep) => watchedSet.has(ep.videoId)).length;
                const pct = eps.length > 0 ? Math.round((watchedInTopic / eps.length) * 100) : 0;
                return (
                  <div
                    key={topicKey}
                    className="rounded-xl border border-slate-200 bg-white p-3"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                      <span className="truncate">{topicLabels[topicKey]}</span>
                      <span className="font-mono text-[#781FA2] tabular-nums">
                        {watchedInTopic}/{eps.length}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#781FA2] to-[#D81B60] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* All 10 SciPlora Star Badges */}
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-slate-700">
              {t.badgesTitle}
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {SCIPLORA_BADGES.map((badge) => {
                const isUnlocked = unlocked.has(badge.id);
                return (
                  <div
                    key={badge.id}
                    data-testid={`passport-badge-${badge.id}`}
                    data-unlocked={isUnlocked ? 'true' : 'false'}
                    className={`flex items-start gap-2.5 rounded-xl border p-3 transition-colors ${
                      isUnlocked
                        ? 'border-[#F6C945] bg-amber-50/80 shadow-sm'
                        : 'border-slate-200 bg-white/70 opacity-75'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg ${
                        isUnlocked ? 'bg-[#F6C945]/30' : 'bg-slate-100 grayscale'
                      }`}
                      aria-hidden="true"
                    >
                      {badge.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <p className="font-display text-xs font-extrabold leading-tight text-slate-900">
                          {lang === 'id' ? badge.titleId : badge.titleEn}
                        </p>
                        <span
                          className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                            isUnlocked
                              ? 'bg-[#2DD4BF]/20 text-[#0F766E]'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {isUnlocked ? t.earnedTag : t.lockedTag}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600">
                        {lang === 'id' ? badge.descId : badge.descEn}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Two-step Inline Reset Profile Progress */}
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200/70 pt-3">
            {confirmingReset ? (
              <>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="min-h-[36px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {t.cancelReset}
                </button>
                <button
                  type="button"
                  data-testid="confirm-reset-passport-btn"
                  onClick={() => {
                    onResetPassport();
                    setConfirmingReset(false);
                  }}
                  className="min-h-[36px] rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                >
                  {t.confirmReset}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.resetProgress}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
