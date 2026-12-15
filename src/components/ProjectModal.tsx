import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, FileText, Layers, X } from 'lucide-react';
import type { ProjectItem } from './ProjectsSection';
import {
  ElectionRbacSandbox,
  EngineeringNotes,
  PosterStudioSandbox,
} from './ProjectSandbox';
import { playTap } from '../utils/soundEngine';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const ARCHITECTURE_FLOWS: Record<
  '01' | '02',
  { id: string; layer: string; tech: string; detail: string }[]
> = {
  '01': [
    {
      id: 'clients',
      layer: 'Clients',
      tech: 'Next.js Panel & Mobile App',
      detail:
        'Next.js admin dashboard manages client tenants and master voter lists while the companion mobile app powers Distributors, Candidates, and door-to-door co-workers.',
    },
    {
      id: 'api',
      layer: 'API & Auth',
      tech: 'Node.js · Express · JWT/RBAC',
      detail:
        '20+ documented REST APIs verify tenant claims and enforce Admin, Distributor, and Candidate RBAC permission boundaries on every request.',
    },
    {
      id: 'db',
      layer: 'Database',
      tech: 'Isolated MySQL Schemas',
      detail:
        'Shared application codebase routes queries to isolated MySQL tenant schemas so 5+ client tenants and 500+ users remain strictly separated.',
    },
  ],
  '02': [
    {
      id: 'editor',
      layer: 'Mobile Studio',
      tech: 'Cross-Platform Canvas Editor',
      detail:
        'Custom layer, drag/resize, typography, filter, brightness/contrast, flip/rotate, and branded business-footer engine running natively on mobile.',
    },
    {
      id: 'backend',
      layer: 'Metadata API',
      tech: 'Node.js & MySQL',
      detail:
        'Serves festival, promo, greeting, and daily post categories, user business profiles, and template definitions via fast REST endpoints.',
    },
    {
      id: 'storage',
      layer: 'Cloud & Share',
      tech: 'AWS S3 & Social Export',
      detail:
        'Stores raw templates, uploaded camera/gallery media, and high-res renders on AWS S3 with direct sharing to Instagram, Facebook, and WhatsApp.',
    },
  ],
};

export function ProjectModal({
  project,
  onClose,
  onOpenContact,
  onOpenResume,
}: ProjectModalProps) {
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [activeArchIdx, setActiveArchIdx] = useState<number>(0);

  useEffect(() => {
    if (project?.tabs?.length) {
      setActiveTabId(project.tabs[0].id);
      setActiveArchIdx(0);
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const activeTab =
    project?.tabs.find((t) => t.id === activeTabId) ?? project?.tabs[0];

  const isElectionProject = project?.number === '01';
  const archNodes = isElectionProject
    ? ARCHITECTURE_FLOWS['01']
    : ARCHITECTURE_FLOWS['02'];
  const activeArchNode = archNodes[activeArchIdx] ?? archNodes[0];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 md:p-10"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-[24px] sm:rounded-[36px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] text-[#D7E2EA] max-h-[92dvh] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="shrink-0 flex items-start justify-between gap-3 sm:gap-4 px-4 pt-4 pb-4 sm:px-8 sm:pt-7 sm:pb-5 border-b border-[#D7E2EA]/10">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5">
                  <span className="tabular-nums">{project.number}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{project.timeline}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="text-xl sm:text-4xl font-black uppercase tracking-tight text-[#D7E2EA]"
                >
                  {project.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="dark-scroll flex-1 overflow-y-auto px-4 py-5 sm:px-8 sm:py-6 md:px-10"
            >
            {/* UI Showcase Image + Interactive Module Explorer */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-5 sm:gap-6 mb-6 sm:mb-8 items-stretch">
              <div className="rounded-[20px] sm:rounded-[28px] overflow-hidden bg-[#141414] border border-[#D7E2EA]/15 aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[320px] min-w-0">
                <img
                  src={project.mockupImage}
                  alt={`${project.name} product mockup`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-[20px] sm:rounded-[28px] bg-[#141414] border border-[#D7E2EA]/15 p-4 sm:p-6 flex flex-col justify-between gap-5 min-w-0">
                <div className="min-w-0">
                  <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/55 mb-3">
                    Interactive Architecture Explorer
                  </span>

                  <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/15 mb-4">
                    {project.tabs.map((tab) => {
                      const active = tab.id === activeTab?.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            playTap();
                            setActiveTabId(tab.id);
                          }}
                          className={`relative py-2 px-1 sm:px-3 rounded-full text-[9.5px] sm:text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer truncate ${
                            active
                              ? 'text-[#0C0C0C]'
                              : 'text-[#D7E2EA]/65 hover:text-[#D7E2EA]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="projectModalTab"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {activeTab && (
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold uppercase text-[#D7E2EA] mb-1.5">
                        {activeTab.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/65 mb-4">
                        {activeTab.description}
                      </p>
                      <ul className="space-y-2.5 text-sm font-light text-[#D7E2EA]/85">
                        {activeTab.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#BBCCD7] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#D7E2EA]/10 text-xs uppercase tracking-widest text-[#BBCCD7]">
                  {project.techStack.join(' · ')}
                </div>
              </div>
            </div>

            {/* Interactive System Architecture Flow */}
            <div className="rounded-[20px] sm:rounded-[28px] bg-[#121212] border border-[#D7E2EA]/15 p-4 sm:p-6 mb-6 sm:mb-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#BBCCD7]" />
                  <h3 className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-[#D7E2EA]">
                    System Architecture Flow
                  </h3>
                </div>
                <span className="text-xs text-[#D7E2EA]/55 uppercase tracking-wider">
                  Select a layer to inspect
                </span>
              </div>

              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5 mb-4">
                {archNodes.map((node, idx) => {
                  const active = idx === activeArchIdx;
                  return (
                    <div key={node.id} className="contents">
                      <button
                        type="button"
                        onClick={() => {
                          playTap();
                          setActiveArchIdx(idx);
                        }}
                        className={`flex-1 text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1D2428] border-[#BBCCD7] text-white'
                            : 'bg-[#0C0C0C] border-[#D7E2EA]/15 text-[#D7E2EA]/75 hover:border-[#D7E2EA]/45'
                        }`}
                      >
                        <span className="block text-[10px] uppercase tracking-widest text-[#BBCCD7] mb-1">
                          0{idx + 1} · {node.layer}
                        </span>
                        <span className="block text-sm font-semibold">
                          {node.tech}
                        </span>
                      </button>
                      {idx < archNodes.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[#D7E2EA]/40 self-center rotate-90 md:rotate-0 shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="rounded-xl bg-[#0C0C0C] border border-[#D7E2EA]/10 px-4 py-3 text-xs sm:text-sm font-light text-[#D7E2EA]/80 leading-relaxed">
                <strong className="font-medium text-[#BBCCD7] mr-2">
                  {activeArchNode.tech}:
                </strong>
                {activeArchNode.detail}
              </p>
            </div>

            {/* Interactive Sandbox */}
            {isElectionProject ? (
              <ElectionRbacSandbox />
            ) : (
              <PosterStudioSandbox />
            )}

            {/* Engineering Decisions & Tradeoffs */}
            <EngineeringNotes projectNumber={project.number} />

            {/* Full Highlights List */}
            <div className="space-y-2.5 mb-8">
              <h3 className="text-xs uppercase tracking-widest text-[#D7E2EA]/55 mb-3">
                Complete Engineering Deliverables
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                {project.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-light text-[#D7E2EA]/80 leading-relaxed"
                  >
                    <span className="text-[#BBCCD7] mt-0.5">—</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#D7E2EA]/15">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  onClose();
                  onOpenResume();
                }}
                className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/75 hover:text-[#D7E2EA] underline underline-offset-4 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Open Full Resume
              </button>

              <button
                type="button"
                onClick={() => {
                  playTap();
                  onClose();
                  onOpenContact();
                }}
                className="w-full sm:w-auto px-7 py-3 rounded-full border-2 border-[#D7E2EA] text-xs uppercase tracking-widest font-medium text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
              >
                Discuss This Project
              </button>
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
