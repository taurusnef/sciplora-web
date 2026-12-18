import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import {
  speakBilingualText,
  stopSpeaking,
  subscribeSpeakingState,
} from '../utils/readAloud';

interface ReadAloudButtonProps {
  id: string;
  text: string;
  lang: Language;
  tone?: 'light' | 'dark';
  compact?: boolean;
  labelOverride?: string;
  testId?: string;
}

export function ReadAloudButton({
  id,
  text,
  lang,
  tone = 'light',
  compact = false,
  labelOverride,
  testId,
}: ReadAloudButtonProps) {
  const [activeSpeakingId, setActiveSpeakingId] = useState<string | null>(null);
  const t = TRANSLATIONS[lang].readAloud;

  useEffect(() => {
    return subscribeSpeakingState(setActiveSpeakingId);
  }, []);

  useEffect(() => {
    return () => {
      if (activeSpeakingId === id) {
        stopSpeaking();
      }
    };
  }, [activeSpeakingId, id]);

  const isSpeaking = activeSpeakingId === id;
  const label = labelOverride ?? (isSpeaking ? t.stop : t.listen);

  const toneClasses =
    tone === 'dark'
      ? isSpeaking
        ? 'border-[#2DD4BF] bg-[#2DD4BF] text-[#071120]'
        : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
      : isSpeaking
        ? 'border-[#781FA2] bg-[#781FA2] text-white'
        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#781FA2] hover:text-[#781FA2]';

  return (
    <button
      type="button"
      data-testid={testId ?? `read-aloud-${id}`}
      aria-pressed={isSpeaking}
      aria-label={isSpeaking ? t.ariaStop : t.ariaSpeak}
      title={isSpeaking ? t.ariaStop : t.ariaSpeak}
      onClick={() => speakBilingualText(id, text, lang)}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border font-bold transition-colors whitespace-nowrap cursor-pointer ${
        compact ? 'min-h-[40px] px-2.5 py-1.5 text-xs' : 'min-h-[38px] px-3 py-1.5 text-xs'
      } ${toneClasses}`}
    >
      {isSpeaking ? (
        <VolumeX className="h-3.5 w-3.5 shrink-0 animate-pulse" aria-hidden="true" />
      ) : (
        <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {!compact && <span>{label}</span>}
    </button>
  );
}
