import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;
let pendingPaused = false;

export function registerLenisInstance(instance: Lenis | null): void {
  lenisInstance = instance;
  if (!lenisInstance) return;
  if (pendingPaused) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}

export function setSmoothScrollPaused(paused: boolean): void {
  pendingPaused = paused;
  if (!lenisInstance) return;
  if (paused) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}

export function smoothScrollTo(target: string | number): void {
  if (typeof window === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (lenisInstance && !reduced) {
    if (typeof target === 'number') {
      lenisInstance.scrollTo(target);
      return;
    }
    const el = document.getElementById(target);
    if (el) {
      lenisInstance.scrollTo(el, { offset: -12 });
    }
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
    return;
  }
  const el = document.getElementById(target);
  if (el) {
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
}
