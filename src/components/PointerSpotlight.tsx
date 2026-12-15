import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function PointerSpotlight() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    setEnabled(true);

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const { clientX, clientY } = e;
      const target = e.target instanceof Element ? e.target : null;
      const tagged = target?.closest('[data-cursor]');
      const label = tagged?.getAttribute('data-cursor') || null;
      setCursorLabel((prev) => (prev === label ? prev : label));

      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setPos({ x: clientX, y: clientY });
      });
    };

    const onLeave = () => {
      setCursorLabel(null);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(187, 204, 215, 0.055), transparent 72%)`,
        }}
      />

      <AnimatePresence>
        {cursorLabel && pos.x > 0 && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 pointer-events-none z-50 px-3 py-1 rounded-full bg-[#D7E2EA] text-[#0C0C0C] text-[10px] font-bold uppercase tracking-[0.18em] shadow-lg whitespace-nowrap"
            style={{
              transform: `translate3d(${pos.x + 16}px, ${pos.y + 16}px, 0)`,
            }}
          >
            {cursorLabel}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
