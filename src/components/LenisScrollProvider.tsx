import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ReactLenis, type LenisRef } from 'lenis/react';
import 'lenis/dist/lenis.css';
import { cancelFrame, frame, MotionConfig } from 'motion/react';
import { registerLenisInstance } from '../utils/smoothScroll';

interface LenisScrollProviderProps {
  children: ReactNode;
}

export function LenisScrollProvider({ children }: LenisScrollProviderProps) {
  const lenisRef = useRef<LenisRef>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      registerLenisInstance(null);
      return;
    }

    let registered = false;

    function update(data: { timestamp: number }) {
      const lenis = lenisRef.current?.lenis;
      if (lenis) {
        if (!registered) {
          registerLenisInstance(lenis);
          registered = true;
        }
        lenis.raf(data.timestamp);
      }
    }

    frame.update(update, true);
    return () => {
      cancelFrame(update);
      registerLenisInstance(null);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        ref={lenisRef}
        options={{
          autoRaf: false,
          lerp: 0.085,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.5,
          anchors: true,
        }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
