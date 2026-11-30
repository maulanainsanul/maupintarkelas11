const MUTE_KEY = 'saspintar_11ips_sfx_muted';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

export function isSfxMuted(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(MUTE_KEY) === '1';
}

export function setSfxMuted(muted: boolean): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
}

function playTone(
  freq: number,
  durationMs: number,
  type: OscillatorType = 'square',
  gainVal = 0.055,
  delayMs = 0
): void {
  if (isSfxMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delayMs / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationMs / 1000 + 0.02);
}

export const mcSound = {
  click() {
    playTone(520, 45, 'square', 0.045);
  },
  select() {
    playTone(620, 55, 'triangle', 0.06);
    playTone(780, 55, 'triangle', 0.04, 40);
  },
  flag() {
    playTone(440, 60, 'square', 0.045);
    playTone(587, 70, 'square', 0.045, 55);
  },
  violation() {
    playTone(210, 140, 'sawtooth', 0.065);
    playTone(165, 180, 'sawtooth', 0.065, 110);
  },
  submitSuccess() {
    playTone(523.25, 90, 'square', 0.05, 0);
    playTone(659.25, 90, 'square', 0.05, 90);
    playTone(783.99, 120, 'square', 0.05, 180);
    playTone(1046.5, 220, 'triangle', 0.065, 280);
  },
};
