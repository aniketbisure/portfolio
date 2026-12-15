import { useEffect, useState } from 'react';
import { Music, Search, Volume1, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BGM_TRACK_TITLE,
  getBgmState,
  subscribeBgmState,
  toggleBgm,
  type BgmState,
} from '../utils/bgmEngine';
import {
  cycleSoundMode,
  getSoundMode,
  playTap,
  subscribeSoundMode,
  type SoundMode,
} from '../utils/soundEngine';
import { smoothScrollTo } from '../utils/smoothScroll';

interface FloatingNavProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
  onOpenCommand: () => void;
}

const NAV_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
];

export function FloatingNav({
  onOpenResume,
  onOpenContact,
  onOpenCommand,
}: FloatingNavProps) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>('about');
  const [soundMode, setSoundMode] = useState<SoundMode>(() => getSoundMode());
  const [bgmState, setBgmState] = useState<BgmState>(() => getBgmState());

  useEffect(() => {
    const unsubSound = subscribeSoundMode(setSoundMode);
    const unsubBgm = subscribeBgmState(setBgmState);
    return () => {
      unsubSound();
      unsubBgm();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    for (const sec of NAV_SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    playTap();
    smoothScrollTo(id);
  };

  const activeIndex = Math.max(
    1,
    NAV_SECTIONS.findIndex((item) => item.id === activeId) + 1
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Quick section navigation"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-12px)]"
        >
          <div className="flex items-center justify-center gap-0.5 sm:gap-1.5 px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#0C0C0C]/90 backdrop-blur-md border border-[#D7E2EA]/25 shadow-xl">
            <span className="hidden md:inline-flex items-center pl-1 pr-1.5 text-[10px] font-mono tracking-widest text-[#BBCCD7]/75 tabular-nums shrink-0 border-r border-[#D7E2EA]/15 mr-0.5">
              0{activeIndex}/0{NAV_SECTIONS.length}
            </span>
            {NAV_SECTIONS.map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-xs uppercase tracking-wider font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    item.id === 'github' ? 'hidden sm:inline-flex' : ''
                  } ${
                    active
                      ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                      : 'text-[#D7E2EA]/75 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                playTap();
                onOpenResume();
              }}
              className="px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-xs uppercase tracking-wider font-medium text-[#D7E2EA]/75 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Resume
            </button>

            <button
              type="button"
              onClick={() => {
                playTap();
                onOpenCommand();
              }}
              aria-label="Open quick command palette (Ctrl+K)"
              title="Quick Command (⌘K)"
              className="hidden sm:inline-flex p-1.5 rounded-full text-[#D7E2EA]/75 hover:text-white hover:bg-[#D7E2EA]/10 transition-colors shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              data-bgm-control="true"
              onClick={() => void toggleBgm()}
              aria-label={
                bgmState.playing
                  ? `Pause background music: ${BGM_TRACK_TITLE} at 20% volume`
                  : `Play background music: ${BGM_TRACK_TITLE} at 20% volume`
              }
              aria-pressed={bgmState.playing}
              title={
                bgmState.playing
                  ? `Music Playing (20%): ${BGM_TRACK_TITLE} — Click to Pause`
                  : `Music Paused (20%): ${BGM_TRACK_TITLE} — Click to Play`
              }
              className={`p-1 sm:p-1.5 rounded-full transition-colors shrink-0 cursor-pointer ${
                bgmState.playing
                  ? 'text-white bg-[#D7E2EA]/15'
                  : bgmState.waitingForGesture
                    ? 'text-[#D7E2EA] ring-1 ring-[#BBCCD7]/40 animate-pulse'
                    : 'text-[#D7E2EA]/65 hover:text-white hover:bg-[#D7E2EA]/10'
              }`}
            >
              {bgmState.playing ? (
                <span aria-hidden="true" className="flex items-end gap-[2px] h-3.5">
                  <span className="w-[2px] h-full rounded-full bg-[#BBCCD7] eq-bar" />
                  <span
                    className="w-[2px] h-full rounded-full bg-[#BBCCD7] eq-bar"
                    style={{ animationDelay: '0.22s' }}
                  />
                  <span
                    className="w-[2px] h-full rounded-full bg-[#BBCCD7] eq-bar"
                    style={{ animationDelay: '0.45s' }}
                  />
                </span>
              ) : (
                <Music className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => cycleSoundMode()}
              aria-label={`Sound mode: ${soundMode}. Click to switch`}
              title={
                soundMode === 'muted'
                  ? 'Sound: Off (Click for Synth FX)'
                  : soundMode === 'synth'
                    ? 'Sound: Synth FX (Click for Minimal)'
                    : 'Sound: Minimal (Click to Mute)'
              }
              className="p-1 sm:p-1.5 rounded-full text-[#D7E2EA]/75 hover:text-white hover:bg-[#D7E2EA]/10 transition-colors shrink-0 cursor-pointer"
            >
              {soundMode === 'muted' ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : soundMode === 'synth' ? (
                <Volume2 className="w-3.5 h-3.5 text-[#BBCCD7]" />
              ) : (
                <Volume1 className="w-3.5 h-3.5 text-[#BBCCD7]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playTap();
                onOpenContact();
              }}
              className="px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-xs uppercase tracking-wider font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-transform hover:scale-[1.03]"
              style={{
                background:
                  'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              }}
            >
              Contact
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
