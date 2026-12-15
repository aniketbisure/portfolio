import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Music, Search, Volume1, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import {
  HeroBackdropNodes,
  LEFT_STACK,
  RIGHT_STACK,
  TechIconTile,
} from './HeroTechVisuals';
import {
  BGM_TRACK_TITLE,
  getBgmState,
  setBgmPlaying,
  subscribeBgmState,
  toggleBgm,
  type BgmState,
} from '../utils/bgmEngine';
import {
  cycleSoundMode,
  getSoundMode,
  playTap,
  playTechNote,
  subscribeSoundMode,
  type SoundMode,
} from '../utils/soundEngine';
import { smoothScrollTo } from '../utils/smoothScroll';

interface HeroSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
  onOpenCommand: () => void;
}

export function HeroSection({
  onOpenContact,
  onOpenResume,
  onOpenCommand,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [soundMode, setSoundMode] = useState<SoundMode>(() => getSoundMode());
  const [bgmState, setBgmState] = useState<BgmState>(() => getBgmState());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  useEffect(() => {
    const unsubSound = subscribeSoundMode(setSoundMode);
    const unsubBgm = subscribeBgmState(setBgmState);
    return () => {
      unsubSound();
      unsubBgm();
    };
  }, []);

  const scrollToSection = (id: string) => {
    playTap();
    smoothScrollTo(id);
  };

  return (
    <section
      ref={heroRef}
      className="min-h-[100dvh] flex flex-col justify-between relative"
      style={{ overflowX: 'clip' }}
    >
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 z-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 h-[52vh] bg-[radial-gradient(ellipse_at_center,rgba(187,204,215,0.08),transparent_65%)] z-0"
      />
      {/* Top Header + Massive Display Heading */}
      <div className="shrink-0 relative z-20">
        <FadeIn as="nav" delay={0} y={-20} className="px-4 sm:px-6 md:px-10 pt-5 md:pt-8">
          <div className="flex flex-wrap items-center justify-between w-full gap-x-2 gap-y-2 sm:gap-3">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('services');
              }}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              Skills
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <button
              type="button"
              onClick={() => {
                playTap();
                onOpenResume();
              }}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0"
            >
              Resume
            </button>
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  onOpenContact();
                }}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0"
              >
                Contact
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
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                  bgmState.playing
                    ? 'border-[#BBCCD7]/70 bg-[#1B2227]/80 text-white'
                    : bgmState.waitingForGesture
                      ? 'border-[#BBCCD7]/60 text-[#D7E2EA] ring-1 ring-[#BBCCD7]/40 animate-pulse'
                      : 'border-[#D7E2EA]/25 text-[#D7E2EA]/65 hover:text-white hover:border-[#D7E2EA]/60'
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
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#D7E2EA]/25 flex items-center justify-center text-[#D7E2EA]/75 hover:text-white hover:border-[#D7E2EA]/60 transition-colors cursor-pointer"
              >
                {soundMode === 'muted' ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : soundMode === 'synth' ? (
                  <Volume2 className="w-3.5 h-3.5 text-[#BBCCD7]" />
                ) : (
                  <Volume1 className="w-3.5 h-3.5 text-[#BBCCD7]" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {bgmState.waitingForGesture &&
              !bgmState.playing &&
              !bgmState.pausedByUser && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="flex justify-end mt-2 sm:mt-1.5 sm:absolute sm:right-6 md:right-10 sm:top-full z-30"
                >
                  <button
                    type="button"
                    data-bgm-control="true"
                    onClick={() => void setBgmPlaying(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121518]/90 backdrop-blur-md border border-[#BBCCD7]/40 text-[10px] font-mono uppercase tracking-[0.16em] text-[#D7E2EA] hover:border-[#BBCCD7] hover:text-white transition-colors cursor-pointer shadow-lg"
                  >
                    <Music className="w-3 h-3 text-[#BBCCD7]" />
                    <span>Tap anywhere for sound · 20%</span>
                  </button>
                </motion.div>
              )}
          </AnimatePresence>
        </FadeIn>

        <div className="mt-4 sm:mt-5 md:mt-3 px-3 sm:px-4">
          <FadeIn delay={0.15} y={40}>
            <h1
              className="hero-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap w-full text-center select-none"
              style={{ fontSize: 'clamp(2rem, 10.6vw, 10.5rem)' }}
            >
              Hi, i&rsquo;m aniket
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Floating Interactive Portrait + Resume Visual Stack */}
      <motion.div
        style={reduced ? undefined : { y: stageY, scale: stageScale }}
        className="flex-1 min-h-0 flex flex-col items-center justify-center relative z-10 px-4 will-change-transform"
      >
        <HeroBackdropNodes />

        <div className="relative z-10 w-full max-w-5xl flex items-center justify-center gap-6 lg:gap-14 xl:gap-20">
          {/* Left Tech Stack Icons (Tablet/Desktop) */}
          <div className="hidden md:flex flex-col items-center gap-3.5 lg:gap-4 shrink-0">
            {LEFT_STACK.map((item, idx) => (
              <TechIconTile
                key={item.id}
                item={item}
                index={idx}
                side="left"
                onInspectSkills={() => scrollToSection('services')}
              />
            ))}
          </div>

          <div className="hero-portrait-wrap" id="magnetWrap" data-cursor="Drag">
            <FadeIn
              delay={0.6}
              y={30}
              className="hero-portrait-inner"
              id="magnetInner"
            >
              <img
                id="faceFallback"
                src="/src/assets/images/aniket_hero_portrait_1796734552655.jpg"
                alt="Aniket Tanaji Bisure — Full Stack Developer"
              />
              <canvas id="faceGl" aria-hidden="true" />
            </FadeIn>
            <p
              id="portraitHint"
              className="text-center text-[11px] uppercase tracking-[0.22em] text-[#D7E2EA]/40 mt-2 pointer-events-none select-none transition-opacity duration-500"
            >
              Hover, tap or drag portrait
            </p>
          </div>

          {/* Right Tech Stack Icons (Tablet/Desktop) */}
          <div className="hidden md:flex flex-col items-center gap-3.5 lg:gap-4 shrink-0">
            {RIGHT_STACK.map((item, idx) => (
              <TechIconTile
                key={item.id}
                item={item}
                index={idx}
                side="right"
                onInspectSkills={() => scrollToSection('services')}
              />
            ))}
          </div>
        </div>

        {/* Compact Tech Icon Strip on Mobile */}
        <div className="md:hidden relative z-10 flex items-center justify-center gap-2 flex-wrap max-w-[320px] mt-2">
          {[...LEFT_STACK, ...RIGHT_STACK].map((item, idx) => (
            <button
              key={item.id}
              type="button"
              title={item.name}
              aria-label={`${item.name} — view technical skills`}
              onClick={() => {
                playTechNote(idx);
                smoothScrollTo('services');
              }}
              className="w-8 h-8 rounded-xl border border-[#D7E2EA]/15 bg-[#121212]/80 flex items-center justify-center text-[#BBCCD7]/80 hover:text-white hover:border-[#D7E2EA]/45 active:scale-95 transition-all cursor-pointer"
            >
              <span className="scale-[0.82]">{item.icon}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Bottom Bar */}
      <div className="shrink-0 relative z-20 flex flex-col items-center text-center sm:text-left sm:flex-row sm:justify-between sm:items-end gap-4 px-4 sm:px-6 md:px-10 pb-6 sm:pb-8 md:pb-10">
        <FadeIn
          delay={0.35}
          y={20}
          className="flex flex-col items-center sm:items-start gap-2.5"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#BBCCD7]/85">
            Open to Full-Stack Roles · Mumbai &amp; Remote
          </p>

          <div className="flex flex-col items-center sm:items-start lg:flex-row lg:items-end gap-3 lg:gap-5">
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[300px] sm:max-w-[320px] md:max-w-[360px]"
              style={{ fontSize: 'clamp(0.75rem, 1.35vw, 1.25rem)' }}
            >
              a full stack developer with 2.4 years building scalable mern &amp; multi-tenant saas apps
            </p>

            {/* Minimalist Social & Quick Command Dock */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="https://github.com/aniketbisure"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTap()}
                aria-label="Aniket Bisure on GitHub"
                title="GitHub"
                className="w-9 h-9 rounded-full border border-[#D7E2EA]/20 bg-[#121212]/75 flex items-center justify-center text-[#D7E2EA]/75 hover:text-white hover:border-[#D7E2EA]/55 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/aniketbisure/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTap()}
                aria-label="Aniket Bisure on LinkedIn"
                title="LinkedIn"
                className="w-9 h-9 rounded-full border border-[#D7E2EA]/20 bg-[#121212]/75 flex items-center justify-center text-[#D7E2EA]/75 hover:text-white hover:border-[#D7E2EA]/55 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  onOpenCommand();
                }}
                aria-label="Open quick command palette (Ctrl+K)"
                title="Quick Jump (⌘K)"
                className="h-9 px-3 rounded-full border border-[#D7E2EA]/20 bg-[#121212]/75 inline-flex items-center gap-1.5 text-[11px] font-mono text-[#D7E2EA]/75 hover:text-white hover:border-[#D7E2EA]/55 transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">⌘K</span>
              </button>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <Magnet>
            <ContactButton
              onClick={() => {
                playTap();
                onOpenContact();
              }}
            />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}
