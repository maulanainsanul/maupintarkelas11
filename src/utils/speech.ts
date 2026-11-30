import type { AudioLang } from '../types';

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore speech cancel errors
  }
}

export function speakText(
  text: string,
  lang: AudioLang = 'id-ID',
  options?: { rate?: number; onStart?: () => void; onEnd?: () => void; onError?: () => void }
): boolean {
  if (!isSpeechSupported() || !text.trim()) {
    options?.onError?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = options?.rate ?? (lang === 'en-US' ? 0.96 : 1.0);
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const prefix = lang.split('-')[0].toLowerCase();
    const matched =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
    if (matched) {
      utterance.voice = matched;
    }

    if (options?.onStart) utterance.onstart = options.onStart;
    if (options?.onEnd) utterance.onend = options.onEnd;
    if (options?.onError) utterance.onerror = () => options.onError?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options?.onError?.();
    return false;
  }
}

export function shuffleCryptographic<T>(items: readonly T[]): T[] {
  const arr = [...items];
  const randomUint = new Uint32Array(arr.length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(randomUint);
  } else {
    for (let i = 0; i < arr.length; i++) {
      randomUint[i] = Math.floor(Math.random() * 0xffffffff);
    }
  }
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomUint[i] % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}
