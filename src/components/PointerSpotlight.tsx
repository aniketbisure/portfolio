import { useEffect, useState } from 'react';

export function PointerSpotlight() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    setEnabled(true);

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const { clientX, clientY } = e;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setPos({ x: clientX, y: clientY });
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-10 transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(187, 204, 215, 0.055), transparent 72%)`,
      }}
    />
  );
}
