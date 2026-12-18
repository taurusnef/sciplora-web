import type { Language } from '../i18n/translations';
import { gameAudio } from '../game/sound';

type SpeakingListener = (activeId: string | null) => void;

let currentSpeakingId: string | null = null;
const listeners = new Set<SpeakingListener>();

function notifyListeners() {
  for (const fn of listeners) {
    fn(currentSpeakingId);
  }
}

export function subscribeSpeakingState(listener: SpeakingListener): () => void {
  listeners.add(listener);
  listener(currentSpeakingId);
  return () => {
    listeners.delete(listener);
  };
}

export function getCurrentSpeakingId(): string | null {
  return currentSpeakingId;
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors in restricted environments
    }
  }
  if (currentSpeakingId !== null) {
    currentSpeakingId = null;
    notifyListeners();
  }
}

export function speakBilingualText(id: string, text: string, lang: Language): void {
  if (typeof window === 'undefined') return;
  const trimmed = text.trim();
  if (!trimmed) return;

  if (currentSpeakingId === id) {
    stopSpeaking();
    return;
  }

  stopSpeaking();

  const hasSpeech =
    'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';

  if (!hasSpeech) {
    gameAudio.playCollect();
    currentSpeakingId = id;
    notifyListeners();
    window.setTimeout(() => {
      if (currentSpeakingId === id) {
        currentSpeakingId = null;
        notifyListeners();
      }
    }, 1200);
    return;
  }

  try {
    const utterance = new window.SpeechSynthesisUtterance(trimmed);
    const targetPrefix = lang === 'id' ? 'id' : 'en';
    utterance.lang = lang === 'id' ? 'id-ID' : 'en-US';
    utterance.rate = 0.94;
    utterance.pitch = 1.06;

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith(`${targetPrefix}-`)) ??
      voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    currentSpeakingId = id;
    notifyListeners();

    const clearIfActive = () => {
      if (currentSpeakingId === id) {
        currentSpeakingId = null;
        notifyListeners();
      }
    };

    utterance.onend = clearIfActive;
    utterance.onerror = clearIfActive;

    window.speechSynthesis.speak(utterance);

    // Safety timeout in case a headless/sandboxed browser never fires onend
    window.setTimeout(() => {
      if (currentSpeakingId === id && !window.speechSynthesis.speaking) {
        clearIfActive();
      }
    }, 2500);
  } catch {
    gameAudio.playCollect();
    currentSpeakingId = null;
    notifyListeners();
  }
}
