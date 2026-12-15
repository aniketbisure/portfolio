/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection, type ProjectItem } from './components/ProjectsSection';
import { GitHubSection } from './components/GitHubSection';
import { FooterSection } from './components/FooterSection';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { FloatingNav } from './components/FloatingNav';
import { CommandPalette } from './components/CommandPalette';
import { PointerSpotlight } from './components/PointerSpotlight';
import { LenisScrollProvider } from './components/LenisScrollProvider';
import { IntroCurtain } from './components/IntroCurtain';
import { SectionRail } from './components/SectionRail';
import { initBgm } from './utils/bgmEngine';
import { initLivingPortrait } from './utils/livingPortraitEngine';
import { setSmoothScrollPaused } from './utils/smoothScroll';
import { playWhoosh } from './utils/soundEngine';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const anyModalOpen =
    contactOpen || resumeOpen || commandOpen || Boolean(selectedProject);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setSmoothScrollPaused(anyModalOpen);
    if (!anyModalOpen) return;
    playWhoosh('open');
    const prevFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      playWhoosh('close');
      setSmoothScrollPaused(false);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus({ preventScroll: true });
      }
    };
  }, [anyModalOpen]);

  useEffect(() => {
    const cleanupPortrait = initLivingPortrait();
    const cleanupBgm = initBgm();
    return () => {
      cleanupPortrait();
      cleanupBgm();
    };
  }, []);

  return (
    <LenisScrollProvider>
      <div
        className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA]"
        style={{ overflowX: 'clip' }}
      >
      <IntroCurtain />
      <PointerSpotlight />
      <div
        aria-hidden="true"
        className="film-grain fixed inset-0 pointer-events-none z-30 opacity-[0.032]"
      />
      <ScrollProgressBar />
      <SectionRail />
      <FloatingNav
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />
      <HeroSection
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />
      <MarqueeSection />
      <AboutSection
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />
      <ServicesSection />
      <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
      <GitHubSection />
      <FooterSection
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onSelectProject={(project) => setSelectedProject(project)}
      />
      </div>
    </LenisScrollProvider>
  );
}
