import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Copy,
  Disc3,
  FileText,
  FolderKanban,
  Github,
  Linkedin,
  Mail,
  Music,
  Search,
  Volume1,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from './ProjectsSection';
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
  playKeyTick,
  playSuccess,
  playTap,
  subscribeSoundMode,
  type SoundMode,
} from '../utils/soundEngine';
import { smoothScrollTo } from '../utils/smoothScroll';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface CommandAction {
  id: string;
  label: string;
  subtitle: string;
  group: 'Navigate' | 'Projects' | 'Actions';
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenContact,
  onOpenResume,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [soundMode, setSoundMode] = useState<SoundMode>(() => getSoundMode());
  const [bgmState, setBgmState] = useState<BgmState>(() => getBgmState());
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsubSound = subscribeSoundMode(setSoundMode);
    const unsubBgm = subscribeBgmState(setBgmState);
    return () => {
      unsubSound();
      unsubBgm();
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setToast(null);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const scrollToSection = (id: string) => {
    onClose();
    window.setTimeout(() => {
      smoothScrollTo(id);
    }, 80);
  };

  const copyValue = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      playSuccess();
      setToast(`${label} copied`);
      window.setTimeout(() => {
        setToast(null);
        onClose();
      }, 900);
    } catch {
      onClose();
    }
  };

  const actions = useMemo<CommandAction[]>(() => {
    const projectActions: CommandAction[] = PROJECTS.map((project) => ({
      id: `project-${project.number}`,
      label: project.name,
      subtitle: `${project.timeline} · Interactive sandbox & architecture`,
      group: 'Projects',
      keywords: `${project.name} ${project.techStack.join(' ')} sandbox`,
      icon: <FolderKanban className="w-4 h-4 text-[#BBCCD7]" />,
      run: () => {
        playTap();
        onClose();
        onSelectProject(project);
      },
    }));

    return [
      {
        id: 'nav-about',
        label: 'About & Experience',
        subtitle: '2.4 years production experience · Tarkik Tech',
        group: 'Navigate',
        keywords: 'about experience bio metrics education',
        icon: <ArrowUpRight className="w-4 h-4 text-[#BBCCD7]" />,
        run: () => {
          playTap();
          scrollToSection('about');
        },
      },
      {
        id: 'nav-skills',
        label: 'Technical Skills',
        subtitle: 'React, Next.js, Node.js, MySQL, AWS S3, Docker',
        group: 'Navigate',
        keywords: 'skills stack frontend backend database devops',
        icon: <ArrowUpRight className="w-4 h-4 text-[#BBCCD7]" />,
        run: () => {
          playTap();
          scrollToSection('services');
        },
      },
      {
        id: 'nav-projects',
        label: 'Featured Projects',
        subtitle: 'Election Management SaaS & Design 11/23 Poster App',
        group: 'Navigate',
        keywords: 'projects case studies work',
        icon: <ArrowUpRight className="w-4 h-4 text-[#BBCCD7]" />,
        run: () => {
          playTap();
          scrollToSection('projects');
        },
      },
      {
        id: 'nav-github',
        label: 'GitHub Activity',
        subtitle: 'Live repositories & Vercel deployments',
        group: 'Navigate',
        keywords: 'github repos open source code',
        icon: <Github className="w-4 h-4 text-[#BBCCD7]" />,
        run: () => {
          playTap();
          scrollToSection('github');
        },
      },
      ...projectActions,
      {
        id: 'act-resume',
        label: 'Open Resume & Download PDF',
        subtitle: 'Full ATS resume preview & PDF download',
        group: 'Actions',
        keywords: 'resume cv pdf download',
        icon: <FileText className="w-4 h-4 text-[#BBCCD7]" />,
        run: () => {
          playTap();
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-contact',
        label: 'Open Contact Form',
        subtitle: 'Send an inquiry or project brief',
        group: 'Actions',
        keywords: 'contact hire email message inquiry',
        icon: <Mail className="w-4 h-4 text-[#BBCCD7]" />,
        run: () => {
          playTap();
          onClose();
          onOpenContact();
        },
      },
      {
        id: 'act-copy-email',
        label: 'Copy Email Address',
        subtitle: 'bisureaniket@gmail.com',
        group: 'Actions',
        keywords: 'copy email gmail bisureaniket',
        icon: <Copy className="w-4 h-4 text-[#BBCCD7]" />,
        run: () => {
          void copyValue('bisureaniket@gmail.com', 'Email');
        },
      },
      {
        id: 'act-copy-phone',
        label: 'Copy Phone Number',
        subtitle: '+91 9763023224',
        group: 'Actions',
        keywords: 'copy phone mobile call',
        icon: <Copy className="w-4 h-4 text-[#BBCCD7]" />,
        run: () => {
          void copyValue('9763023224', 'Phone');
        },
      },
      {
        id: 'act-bgm',
        label: bgmState.playing
          ? 'Pause Background Music (40%)'
          : 'Play Background Music (40%)',
        subtitle: BGM_TRACK_TITLE,
        group: 'Actions',
        keywords: 'music song audio bgm lose my mind don toliver doja cat volume',
        icon: bgmState.playing ? (
          <Disc3 className="w-4 h-4 text-[#BBCCD7] animate-[spin_5s_linear_infinite] motion-reduce:animate-none" />
        ) : (
          <Music className="w-4 h-4 text-[#BBCCD7]" />
        ),
        run: () => {
          void toggleBgm();
        },
      },
      {
        id: 'act-sound',
        label: `Cycle Sound FX (${soundMode === 'muted' ? 'Off' : soundMode === 'synth' ? 'Synth FX' : 'Minimal'})`,
        subtitle: 'Switch between Synth FX, Minimal UI clicks, and Muted',
        group: 'Actions',
        keywords: 'sound audio mute volume synth fx',
        icon:
          soundMode === 'muted' ? (
            <VolumeX className="w-4 h-4 text-[#BBCCD7]" />
          ) : soundMode === 'synth' ? (
            <Volume2 className="w-4 h-4 text-[#BBCCD7]" />
          ) : (
            <Volume1 className="w-4 h-4 text-[#BBCCD7]" />
          ),
        run: () => {
          cycleSoundMode();
        },
      },
      {
        id: 'act-linkedin',
        label: 'Visit LinkedIn Profile',
        subtitle: 'linkedin.com/in/aniketbisure',
        group: 'Actions',
        keywords: 'linkedin profile social',
        icon: <Linkedin className="w-4 h-4 text-[#BBCCD7]" />,
        run: () => {
          playTap();
          window.open(
            'https://www.linkedin.com/in/aniketbisure/',
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
    ];
  }, [bgmState.playing, onClose, onOpenContact, onOpenResume, onSelectProject, soundMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-md p-4 pt-16 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[24px] border border-[#D7E2EA]/30 bg-[#0C0C0C] text-[#D7E2EA] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#D7E2EA]/15">
              <Search className="w-4 h-4 text-[#BBCCD7] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  playKeyTick();
                  setQuery(e.target.value);
                }}
                placeholder="Jump to section, open sandbox, copy email..."
                className="w-full bg-transparent text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:outline-none"
              />
              {toast && (
                <span className="text-[11px] uppercase tracking-wider text-emerald-300 whitespace-nowrap shrink-0">
                  {toast}
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="w-7 h-7 rounded-full border border-[#D7E2EA]/20 flex items-center justify-center text-[#D7E2EA]/70 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div data-lenis-prevent className="dark-scroll max-h-[58dvh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs uppercase tracking-widest text-[#D7E2EA]/50">
                  No matching commands
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => item.run()}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1A2024] text-white'
                          : 'text-[#D7E2EA]/80 hover:bg-[#141414]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-[#141414] border border-[#D7E2EA]/15 flex items-center justify-center shrink-0">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-sm font-medium truncate">
                            {item.label}
                          </span>
                          <span className="block text-xs font-light text-[#D7E2EA]/55 truncate">
                            {item.subtitle}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/40 shrink-0">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-t border-[#D7E2EA]/10 bg-[#101010] text-[11px] text-[#D7E2EA]/45">
              <span>Use ↑ ↓ to navigate · Enter to select</span>
              <span className="font-mono">ESC</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
