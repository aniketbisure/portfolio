const STORAGE_KEY = 'aniket_portfolio_sound';

let audioCtx: AudioContext | null = null;
let muted = true;

try {
  muted = localStorage.getItem(STORAGE_KEY) !== 'on';
} catch {
  muted = true;
}

type Listener = (isMuted: boolean) => void;
const listeners = new Set<Listener>();

function getContext(): AudioContext | null {
  if (typeof window === 'undefined' || muted) return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundMuted(): boolean {
  return muted;
}

export function subscribeSoundState(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function toggleSoundMuted(): boolean {
  muted = !muted;
  try {
    localStorage.setItem(STORAGE_KEY, muted ? 'muted' : 'on');
  } catch {
    // ignore storage errors
  }
  listeners.forEach((fn) => fn(muted));
  if (!muted) {
    playSuccess();
  }
  return muted;
}

/** Subtle crisp tactile UI click for buttons, tabs, and accordions */
export function playTap(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);

  gain.gain.setValueAtTime(0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);
}

/** Soft harmonic chime for copy actions, form prepare, and sound enable */
export function playSuccess(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [587.33, 880]; // D5 -> A5

  notes.forEach((freq, i) => {
    const start = now + i * 0.065;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.055, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.17);
  });
}

/** Playful elastic pop when tapping or grabbing the interactive portrait */
export function playPortraitPoke(intensity = 1): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const baseFreq = 260 + Math.min(1.5, Math.max(0.5, intensity)) * 110;

  osc.type = 'sine';
  osc.frequency.setValueAtTime(baseFreq * 0.72, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.06);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, now + 0.12);

  gain.gain.setValueAtTime(0.065, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.14);
}
