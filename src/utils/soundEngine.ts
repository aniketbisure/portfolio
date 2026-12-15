export type SoundMode = 'muted' | 'minimal' | 'synth';

const STORAGE_KEY = 'aniket_portfolio_sound';

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let mode: SoundMode = 'muted';

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'on' || saved === 'synth') mode = 'synth';
  else if (saved === 'minimal') mode = 'minimal';
  else mode = 'muted';
} catch {
  mode = 'muted';
}

type MuteListener = (isMuted: boolean) => void;
type ModeListener = (soundMode: SoundMode) => void;
const muteListeners = new Set<MuteListener>();
const modeListeners = new Set<ModeListener>();

function getContext(): AudioContext | null {
  if (typeof window === 'undefined' || mode === 'muted') return null;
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

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.28);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function notifyListeners() {
  const muted = mode === 'muted';
  muteListeners.forEach((fn) => fn(muted));
  modeListeners.forEach((fn) => fn(mode));
}

export function isSoundMuted(): boolean {
  return mode === 'muted';
}

export function getSoundMode(): SoundMode {
  return mode;
}

export function subscribeSoundState(fn: MuteListener): () => void {
  muteListeners.add(fn);
  return () => {
    muteListeners.delete(fn);
  };
}

export function subscribeSoundMode(fn: ModeListener): () => void {
  modeListeners.add(fn);
  return () => {
    modeListeners.delete(fn);
  };
}

export function setSoundMode(next: SoundMode): SoundMode {
  mode = next;
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // ignore storage errors
  }
  notifyListeners();
  if (mode !== 'muted') {
    playSuccess();
  }
  return mode;
}

export function cycleSoundMode(): SoundMode {
  const next: SoundMode =
    mode === 'muted' ? 'synth' : mode === 'synth' ? 'minimal' : 'muted';
  return setSoundMode(next);
}

export function toggleSoundMuted(): boolean {
  const next: SoundMode = mode === 'muted' ? 'synth' : 'muted';
  setSoundMode(next);
  return next === 'muted';
}

/** Tactile UI click for buttons, tabs, and accordions */
export function playTap(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (mode === 'synth') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.055);
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.058);
  } else {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.042);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
  }

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.065);
}

/** Soft harmonic chime (or shimmering synth arpeggio in Synth FX mode) */
export function playSuccess(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes =
    mode === 'synth' ? [523.25, 659.25, 783.99, 1046.5] : [587.33, 880];

  notes.forEach((freq, i) => {
    const start = now + i * (mode === 'synth' ? 0.052 : 0.065);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = mode === 'synth' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(
      mode === 'synth' ? 0.065 : 0.048,
      start + 0.012
    );
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.23);
  });
}

/** Musical C-minor pentatonic synth note across floating tech icons (index 0..7) */
const PENTATONIC_SCALE = [
  523.25, // C5
  622.25, // Eb5
  698.46, // F5
  783.99, // G5
  932.33, // Bb5
  1046.5, // C6
  1244.51, // Eb6
  1396.91, // F6
];

export function playTechNote(index: number): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freq =
    PENTATONIC_SCALE[
      ((index % PENTATONIC_SCALE.length) + PENTATONIC_SCALE.length) %
        PENTATONIC_SCALE.length
    ];

  const mainOsc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  mainOsc.type = mode === 'synth' ? 'sawtooth' : 'sine';
  mainOsc.frequency.setValueAtTime(freq, now);
  if (mode === 'synth') {
    mainOsc.frequency.exponentialRampToValueAtTime(freq * 1.008, now + 0.14);
  }

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(mode === 'synth' ? freq * 3.8 : freq * 2.2, now);
  filter.frequency.exponentialRampToValueAtTime(freq * 1.2, now + 0.18);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(mode === 'synth' ? 0.055 : 0.035, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  mainOsc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  mainOsc.start(now);
  mainOsc.stop(now + 0.21);

  if (mode === 'synth') {
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(freq * 0.5, now);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.035, now + 0.01);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 0.19);
  }
}

/** Playful elastic pop when tapping or grabbing the interactive portrait */
export function playPortraitPoke(intensity = 1): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const baseFreq = 260 + Math.min(1.5, Math.max(0.5, intensity)) * 110;

  osc.type = mode === 'synth' ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(baseFreq * 0.72, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.06);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.88, now + 0.13);

  gain.gain.setValueAtTime(mode === 'synth' ? 0.08 : 0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}

/** Rubbery pitch-drop boing when releasing a stretched portrait grab */
export function playElasticRelease(pullDistance = 0.1): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const clamped = Math.min(0.28, Math.max(0.04, pullDistance));
  const peak = 320 + clamped * 1400;

  osc.type = mode === 'synth' ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(peak, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.11);
  osc.frequency.exponentialRampToValueAtTime(290, now + 0.18);
  osc.frequency.exponentialRampToValueAtTime(125, now + 0.25);

  gain.gain.setValueAtTime(mode === 'synth' ? 0.08 : 0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.27);
}

/** Filtered white-noise air sweep when opening or closing modals */
export function playWhoosh(direction: 'open' | 'close' = 'open'): void {
  const ctx = getContext();
  if (!ctx || mode !== 'synth') return;

  const now = ctx.currentTime;
  const source = ctx.createBufferSource();
  source.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(1.8, now);
  if (direction === 'open') {
    filter.frequency.setValueAtTime(280, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.18);
  } else {
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(240, now + 0.15);
  }

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.055, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(now);
  source.stop(now + 0.2);
}

/** Ultra-crisp mechanical key tick for Command Palette & Studio inputs */
export function playKeyTick(): void {
  const ctx = getContext();
  if (!ctx || mode !== 'synth') return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const jitter = 950 + Math.random() * 240;

  osc.type = 'square';
  osc.frequency.setValueAtTime(jitter, now);
  osc.frequency.exponentialRampToValueAtTime(260, now + 0.018);

  gain.gain.setValueAtTime(0.025, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.022);
}
