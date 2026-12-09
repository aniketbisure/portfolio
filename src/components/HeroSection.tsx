import { useEffect, useState } from 'react';
import { Github, Linkedin, Search, Volume2, VolumeX } from 'lucide-react';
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
  isSoundMuted,
  playTap,
  subscribeSoundState,
  toggleSoundMuted,
} from '../utils/soundEngine';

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
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());

  useEffect(() => {
    return subscribeSoundState(setMuted);
  }, []);

  const scrollToSection = (id: string) => {
    playTap();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="min-h-[100dvh] lg:h-screen flex flex-col justify-between relative"
      style={{ overflowX: 'clip' }}
    >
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
                onClick={() => toggleSoundMuted()}
                aria-label={muted ? 'Enable UI sound effects' : 'Mute UI sound effects'}
                title={muted ? 'Sound Off' : 'Sound On'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#D7E2EA]/25 flex items-center justify-center text-[#D7E2EA]/75 hover:text-white hover:border-[#D7E2EA]/60 transition-colors cursor-pointer"
              >
                {muted ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#BBCCD7]" />
                )}
              </button>
            </div>
          </div>
        </FadeIn>

        <div className="mt-4 sm:mt-5 md:mt-3 px-4">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap w-full text-center text-[10.5vw] sm:text-[10.8vw] md:text-[11vw] select-none">
              Hi, i&rsquo;m aniket
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Floating Interactive Portrait + Resume Visual Stack */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center relative z-10 px-4">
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

          <div className="hero-portrait-wrap" id="magnetWrap">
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
          {[...LEFT_STACK, ...RIGHT_STACK].map((item) => (
            <button
              key={item.id}
              type="button"
              title={item.name}
              aria-label={`${item.name} — view technical skills`}
              onClick={() => {
                playTap();
                scrollToSection('services');
              }}
              className="w-8 h-8 rounded-xl border border-[#D7E2EA]/15 bg-[#121212]/80 flex items-center justify-center text-[#BBCCD7]/80 hover:text-white hover:border-[#D7E2EA]/45 transition-colors cursor-pointer"
            >
              <span className="scale-[0.82]">{item.icon}</span>
            </button>
          ))}
        </div>
      </div>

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

          <div className="flex flex-col items-center sm:flex-row sm:items-end gap-3 sm:gap-5">
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[290px] sm:max-w-[260px] md:max-w-[340px]"
              style={{ fontSize: 'clamp(0.75rem, 1.35vw, 1.35rem)' }}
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
