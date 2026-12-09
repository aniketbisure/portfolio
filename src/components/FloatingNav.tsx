import { useEffect, useState } from 'react';
import { Search, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  isSoundMuted,
  playTap,
  subscribeSoundState,
  toggleSoundMuted,
} from '../utils/soundEngine';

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
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());

  useEffect(() => {
    return subscribeSoundState(setMuted);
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
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Quick section navigation"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]"
        >
          <div className="flex items-center gap-0.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#0C0C0C]/90 backdrop-blur-md border border-[#D7E2EA]/25 shadow-xl">
            {NAV_SECTIONS.map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`px-2 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs uppercase tracking-wider font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              className="px-2 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs uppercase tracking-wider font-medium text-[#D7E2EA]/75 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
              className="p-1.5 rounded-full text-[#D7E2EA]/75 hover:text-white hover:bg-[#D7E2EA]/10 transition-colors shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => toggleSoundMuted()}
              aria-label={muted ? 'Enable interface sounds' : 'Mute interface sounds'}
              title={muted ? 'Sound Off' : 'Sound On'}
              className="p-1.5 rounded-full text-[#D7E2EA]/75 hover:text-white hover:bg-[#D7E2EA]/10 transition-colors shrink-0 cursor-pointer"
            >
              {muted ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#BBCCD7]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playTap();
                onOpenContact();
              }}
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-transform hover:scale-[1.03]"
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
