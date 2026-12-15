import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { playTechNote } from '../utils/soundEngine';

export interface TechBadgeItem {
  id: string;
  name: string;
  accent: string;
  icon: ReactNode;
}

export const LEFT_STACK: TechBadgeItem[] = [
  {
    id: 'react',
    name: 'React & React Native',
    accent: '#61DAFB',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    accent: '#FFFFFF',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 16V8L16.8 18.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 8V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    accent: '#3178C6',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7.5 11.5H12.5M10 11.5V17.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path
          d="M17.2 12.6C16.8 11.9 16 11.5 15.1 11.5C13.9 11.5 13.2 12.1 13.2 12.9C13.2 13.8 14 14.1 15.2 14.4C16.5 14.8 17.3 15.1 17.3 16.1C17.3 17 16.4 17.6 15.2 17.6C14.1 17.6 13.3 17.1 12.9 16.4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'electronjs',
    name: 'Electron.js',
    accent: '#9FEAF9',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.2" ry="4.2" transform="rotate(48 12 12)" />
        <ellipse cx="12" cy="12" rx="9.2" ry="4.2" transform="rotate(-48 12 12)" />
        <circle cx="5.2" cy="12" r="1.25" fill="currentColor" stroke="none" />
        <circle cx="18.8" cy="12" r="1.25" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export const RIGHT_STACK: TechBadgeItem[] = [
  {
    id: 'nodejs',
    name: 'Node.js & Express',
    accent: '#6CC24A',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <polygon points="12 2.8 20 7.4 20 16.6 12 21.2 4 16.6 4 7.4" />
        <path d="M9.5 14.5V9.5L14.5 14.5V9.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'mysql',
    name: 'MySQL',
    accent: '#4FA3D1',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" />
        <path d="M4.5 6.5V17.5C4.5 19.05 7.86 20.3 12 20.3C16.14 20.3 19.5 19.05 19.5 17.5V6.5" />
        <path d="M4.5 12C4.5 13.55 7.86 14.8 12 14.8C16.14 14.8 19.5 13.55 19.5 12" />
      </svg>
    ),
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    accent: '#47A248',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3C15.5 6.8 17 10.2 17 13.2C17 16.5 14.8 18.8 12 20.2C9.2 18.8 7 16.5 7 13.2C7 10.2 8.5 6.8 12 3Z" />
        <path d="M12 9V21.5" />
      </svg>
    ),
  },
  {
    id: 'docker',
    name: 'Docker & AWS',
    accent: '#2496ED',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="10" width="3" height="2.6" rx="0.4" />
        <rect x="9" y="10" width="3" height="2.6" rx="0.4" />
        <rect x="13" y="10" width="3" height="2.6" rx="0.4" />
        <rect x="9" y="6.6" width="3" height="2.6" rx="0.4" />
        <rect x="13" y="6.6" width="3" height="2.6" rx="0.4" />
        <path d="M3.5 14.2H18.5C19.6 14.2 20.8 13.5 21.3 12.4C20.2 12 19.2 12.1 18.6 12.6C18.2 16.8 15 19.5 10.4 19.5C5.9 19.5 3.5 17 3.5 14.2Z" />
      </svg>
    ),
  },
];

export function HeroBackdropNodes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center"
    >
      {/* Soft radial spotlight framing portrait */}
      <div
        className="w-[min(86vw,540px)] h-[min(86vw,540px)] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(187,204,215,0.16) 0%, rgba(118,33,176,0.08) 42%, rgba(12,12,12,0) 72%)',
        }}
      />

      {/* Subtle architectural connection lines */}
      <svg
        viewBox="0 0 1200 500"
        className="hidden md:block absolute inset-0 w-full h-full opacity-[0.08]"
        fill="none"
      >
        <circle cx="600" cy="250" r="195" stroke="#BBCCD7" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="600" cy="250" r="280" stroke="#BBCCD7" strokeWidth="0.75" strokeDasharray="2 10" />
        <path d="M110 120 H320 L405 190" stroke="#BBCCD7" strokeWidth="1" />
        <path d="M90 250 H335" stroke="#BBCCD7" strokeWidth="1" />
        <path d="M130 380 H320 L405 310" stroke="#BBCCD7" strokeWidth="1" />
        <path d="M1090 120 H880 L795 190" stroke="#BBCCD7" strokeWidth="1" />
        <path d="M1110 250 H865" stroke="#BBCCD7" strokeWidth="1" />
        <path d="M1070 380 H880 L795 310" stroke="#BBCCD7" strokeWidth="1" />
        <circle cx="320" cy="120" r="3.5" fill="#BBCCD7" />
        <circle cx="335" cy="250" r="3.5" fill="#BBCCD7" />
        <circle cx="320" cy="380" r="3.5" fill="#BBCCD7" />
        <circle cx="880" cy="120" r="3.5" fill="#BBCCD7" />
        <circle cx="865" cy="250" r="3.5" fill="#BBCCD7" />
        <circle cx="880" cy="380" r="3.5" fill="#BBCCD7" />
      </svg>
    </div>
  );
}

interface TechIconTileProps {
  item: TechBadgeItem;
  index: number;
  side: 'left' | 'right';
  onInspectSkills: () => void;
}

export function TechIconTile({
  item,
  index,
  side,
  onInspectSkills,
}: TechIconTileProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [rippleKey, setRippleKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const noteIndex = side === 'left' ? index : index + 4;
  const arcOffset =
    index === 0 || index === 3
      ? side === 'left'
        ? 'md:translate-x-5 lg:translate-x-7'
        : 'md:-translate-x-5 lg:-translate-x-7'
      : '';

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    setReducedMotion(reduced);
    if (reduced || !fine) return;

    const depth = (index % 2 === 0 ? 1 : 0.6) * (side === 'left' ? 1 : -1);
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setParallax({
          x: nx * 12 * depth,
          y: ny * 10 * (index % 2 === 0 ? 1 : -1),
        });
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [index, side]);

  const handleTileMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion) return;
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setPull({ x: dx, y: dy });
  };

  const triggerPulseAndNote = () => {
    playTechNote(noteIndex);
    setRippleKey((k) => k + 1);
  };

  const floatAmp = reducedMotion ? 0 : 6 + (index % 2) * 3;
  const floatDuration = 3.4 + index * 0.45;
  const floatRotate = reducedMotion ? 0 : side === 'left' ? 2.5 : -2.5;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.45 + index * 0.08 }}
      className={arcOffset}
    >
      <div
        style={{
          transform: `translate3d(${(parallax.x + pull.x).toFixed(1)}px, ${(parallax.y + pull.y).toFixed(1)}px, 0)`,
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [-floatAmp, floatAmp, -floatAmp],
                  rotate: [-floatRotate, floatRotate, -floatRotate],
                }
          }
          transition={{
            duration: floatDuration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.35 + (side === 'right' ? 0.5 : 0),
          }}
        >
        <button
          ref={btnRef}
          type="button"
          title={item.name}
          aria-label={`${item.name} — view technical skills`}
          onPointerEnter={() => {
            setHovered(true);
            triggerPulseAndNote();
          }}
          onPointerMove={handleTileMove}
          onPointerLeave={() => {
            setHovered(false);
            setPull({ x: 0, y: 0 });
          }}
          onClick={() => {
            triggerPulseAndNote();
            onInspectSkills();
          }}
          className="group relative w-11 h-11 lg:w-12 lg:h-12 rounded-2xl border border-[#D7E2EA]/20 bg-[#121212]/85 backdrop-blur-md flex items-center justify-center text-[#BBCCD7]/80 hover:border-[#D7E2EA]/60 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
          style={{
            boxShadow: hovered
              ? `0 0 24px ${item.accent}35, inset 0 0 12px ${item.accent}18`
              : undefined,
          }}
        >
          <AnimatePresence>
            {rippleKey > 0 && (
              <motion.span
                key={rippleKey}
                aria-hidden="true"
                initial={{ opacity: 0.75, scale: 0.9 }}
                animate={{ opacity: 0, scale: 1.85 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-0 rounded-2xl border"
                style={{ borderColor: item.accent }}
              />
            )}
          </AnimatePresence>

          <span
            className="relative z-10 transition-colors duration-200"
            style={{ color: hovered ? item.accent : undefined }}
          >
            {item.icon}
          </span>

          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#0C0C0C]/95 border border-[#D7E2EA]/25 text-[10px] font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap transition-all duration-150 ${
              side === 'left' ? 'left-full ml-2.5' : 'right-full mr-2.5'
            } ${
              hovered
                ? 'opacity-100 translate-x-0'
                : side === 'left'
                  ? 'opacity-0 -translate-x-1.5'
                  : 'opacity-0 translate-x-1.5'
            }`}
          >
            {item.name}
          </span>
        </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
