export const BGM_VOLUME = 0.2;
export const BGM_TRACK_SRC =
  '/assets/aistudio/Don_Toliver_-_Lose_My_Mind_feat._Doja_Cat_From_F1_The_Movie__mp3.pm__4e5d2711.mp3';
export const BGM_TRACK_TITLE = 'Lose My Mind — Don Toliver ft. Doja Cat';

export interface BgmState {
  playing: boolean;
  pausedByUser: boolean;
  waitingForGesture: boolean;
  volume: number;
}

type BgmListener = (state: BgmState) => void;

const listeners = new Set<BgmListener>();

let audioEl: HTMLAudioElement | null = null;
let pausedByUser = false;
let waitingForGesture = false;
let gestureListenersAttached = false;
let lifecycleListenersAttached = false;
let activeMounts = 0;

function isAudible(audio: HTMLAudioElement | null): boolean {
  return Boolean(audio && !audio.paused && !audio.ended && !audio.muted);
}

function getSnapshot(): BgmState {
  return {
    playing: isAudible(audioEl),
    pausedByUser,
    waitingForGesture,
    volume: BGM_VOLUME,
  };
}

function notify() {
  const snapshot = getSnapshot();
  listeners.forEach((fn) => fn(snapshot));
}

function ensureAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!audioEl) {
    const audio = new Audio(BGM_TRACK_SRC);
    audio.autoplay = true;
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = BGM_VOLUME;
    audio.setAttribute('playsinline', '');
    audio.setAttribute('webkit-playsinline', '');
    audio.setAttribute('aria-hidden', 'true');
    audio.style.display = 'none';

    if (document.body) {
      document.body.appendChild(audio);
    }

    audio.addEventListener('play', () => {
      if (!audio.muted) {
        waitingForGesture = false;
        removeGestureListeners();
      }
      notify();
    });

    audio.addEventListener('pause', () => {
      notify();
    });

    audio.addEventListener('volumechange', () => {
      if (!audio.paused && !audio.muted) {
        waitingForGesture = false;
        removeGestureListeners();
      }
      notify();
    });

    audio.addEventListener('ended', () => {
      notify();
    });

    audio.addEventListener('canplaythrough', () => {
      if (!pausedByUser && (audio.paused || audio.muted)) {
        void tryStartPlayback();
      }
    });

    audioEl = audio;
  } else if (document.body && !audioEl.isConnected) {
    document.body.appendChild(audioEl);
  }
  audioEl.volume = BGM_VOLUME;
  return audioEl;
}

async function prewarmMuted(audio: HTMLAudioElement): Promise<void> {
  if (pausedByUser || !audio.paused) return;
  try {
    audio.muted = true;
    audio.volume = BGM_VOLUME;
    await audio.play();
  } catch {
    // ignore if even muted play is restricted
  }
}

async function tryStartPlayback(): Promise<boolean> {
  const audio = ensureAudio();
  if (!audio || pausedByUser) return false;

  audio.muted = false;
  audio.volume = BGM_VOLUME;

  if (!audio.paused) {
    waitingForGesture = false;
    removeGestureListeners();
    notify();
    return true;
  }

  try {
    await audio.play();
    waitingForGesture = false;
    removeGestureListeners();
    notify();
    return true;
  } catch {
    waitingForGesture = true;
    attachGestureListeners();
    await prewarmMuted(audio);
    notify();
    return false;
  }
}

function handleFirstGesture(event: Event) {
  if (pausedByUser) {
    removeGestureListeners();
    return;
  }
  if (
    event.target instanceof Element &&
    event.target.closest('[data-bgm-control="true"]')
  ) {
    return;
  }
  const audio = ensureAudio();
  if (!audio) return;

  audio.muted = false;
  audio.volume = BGM_VOLUME;

  if (!audio.paused) {
    waitingForGesture = false;
    removeGestureListeners();
    notify();
    return;
  }

  void tryStartPlayback();
}

function handleLifecycleRetry() {
  if (pausedByUser) return;
  if (typeof document !== 'undefined' && document.hidden) return;
  const audio = ensureAudio();
  if (audio && (audio.paused || audio.muted)) {
    void tryStartPlayback();
  }
}

function attachGestureListeners() {
  if (typeof window === 'undefined' || gestureListenersAttached) return;
  gestureListenersAttached = true;
  const opts: AddEventListenerOptions = { capture: true, passive: true };
  window.addEventListener('pointerdown', handleFirstGesture, opts);
  window.addEventListener('mousedown', handleFirstGesture, opts);
  window.addEventListener('touchstart', handleFirstGesture, opts);
  window.addEventListener('touchend', handleFirstGesture, opts);
  window.addEventListener('click', handleFirstGesture, opts);
  window.addEventListener('keydown', handleFirstGesture, opts);
}

function removeGestureListeners() {
  if (typeof window === 'undefined' || !gestureListenersAttached) return;
  gestureListenersAttached = false;
  const opts: EventListenerOptions = { capture: true };
  window.removeEventListener('pointerdown', handleFirstGesture, opts);
  window.removeEventListener('mousedown', handleFirstGesture, opts);
  window.removeEventListener('touchstart', handleFirstGesture, opts);
  window.removeEventListener('touchend', handleFirstGesture, opts);
  window.removeEventListener('click', handleFirstGesture, opts);
  window.removeEventListener('keydown', handleFirstGesture, opts);
}

function attachLifecycleListeners() {
  if (typeof window === 'undefined' || lifecycleListenersAttached) return;
  lifecycleListenersAttached = true;
  window.addEventListener('load', handleLifecycleRetry);
  window.addEventListener('pageshow', handleLifecycleRetry);
  window.addEventListener('focus', handleLifecycleRetry);
  document.addEventListener('visibilitychange', handleLifecycleRetry);
}

function removeLifecycleListeners() {
  if (typeof window === 'undefined' || !lifecycleListenersAttached) return;
  lifecycleListenersAttached = false;
  window.removeEventListener('load', handleLifecycleRetry);
  window.removeEventListener('pageshow', handleLifecycleRetry);
  window.removeEventListener('focus', handleLifecycleRetry);
  document.removeEventListener('visibilitychange', handleLifecycleRetry);
}

export function getBgmState(): BgmState {
  return getSnapshot();
}

export function subscribeBgmState(fn: BgmListener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export async function setBgmPlaying(play: boolean): Promise<boolean> {
  const audio = ensureAudio();
  if (!audio) return false;

  if (play) {
    pausedByUser = false;
    audio.muted = false;
    audio.volume = BGM_VOLUME;
    return tryStartPlayback();
  }

  pausedByUser = true;
  waitingForGesture = false;
  removeGestureListeners();
  audio.pause();
  audio.muted = false;
  notify();
  return false;
}

export async function toggleBgm(): Promise<boolean> {
  const audio = ensureAudio();
  return setBgmPlaying(!isAudible(audio));
}

export function initBgm(): () => void {
  activeMounts += 1;
  pausedByUser = false;
  ensureAudio();
  attachLifecycleListeners();
  void tryStartPlayback();

  const retryAfterCurtain = window.setTimeout(() => {
    if (!pausedByUser && !isAudible(audioEl)) {
      void tryStartPlayback();
    }
  }, 750);

  return () => {
    window.clearTimeout(retryAfterCurtain);
    activeMounts = Math.max(0, activeMounts - 1);
    if (activeMounts === 0) {
      removeGestureListeners();
      removeLifecycleListeners();
    }
  };
}
