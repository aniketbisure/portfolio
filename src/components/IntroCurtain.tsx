import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export function IntroCurtain() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !reduced);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 560;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 680);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(hideTimer);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 bg-[#0C0C0C] flex flex-col justify-between p-6 sm:p-10 pointer-events-none select-none border-b border-[#D7E2EA]/20"
        >
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.24em] text-[#D7E2EA]/55">
            <span>Aniket Bisure</span>
            <span>Portfolio · 2026</span>
          </div>

          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-baseline gap-3"
            >
              <span className="hero-heading text-4xl sm:text-6xl font-black uppercase tracking-tight">
                AB
              </span>
              <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.28em] text-[#BBCCD7]">
                Full Stack
              </span>
            </motion.div>

            <div className="w-40 sm:w-56 h-[2px] rounded-full bg-[#D7E2EA]/15 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#BBCCD7] to-[#D7E2EA] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.24em] text-[#D7E2EA]/45 tabular-nums">
            <span>Mumbai · IN</span>
            <span>{String(progress).padStart(3, '0')}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
