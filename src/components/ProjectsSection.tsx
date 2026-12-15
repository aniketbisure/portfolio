import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, type MotionValue, useScroll, useTransform } from 'motion/react';
import { LiveProjectButton } from './LiveProjectButton';
import { ParallaxMedia, SplitReveal } from './ScrollMotionPrimitives';
import { TiltCard } from './TiltCard';
import { playTap } from '../utils/soundEngine';

export interface ProjectTab {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
}

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  timeline: string;
  techStack: string[];
  metricBadge: string;
  architectureSummary: string;
  mockupImage: string;
  summary: string;
  highlights: string[];
  tabs: ProjectTab[];
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Election Management SaaS',
    category: 'Tarkik Tech',
    timeline: 'Jul 2024 – Jan 2025',
    techStack: ['Next.js', 'Node.js', 'MySQL', 'JWT & RBAC'],
    metricBadge: '20+ REST APIs · 5+ Tenants · 500+ Users',
    architectureSummary:
      'Shared Node.js codebase with isolated MySQL tenant schemas and Next.js admin control panel.',
    mockupImage: '/src/assets/images/project_election_saas_1796734825628.jpg',
    summary:
      'Multi-tenant Election Management SaaS supporting Admin, Distributor, and Candidate roles across 5+ paying client tenants and 500+ users on a single isolated codebase.',
    highlights: [
      'Developed the backend for a multi-tenant Election Management SaaS supporting three user roles — Admin, Distributor, and Candidate — across 5+ client tenants.',
      'Built the Admin module to create Distributor accounts, manage master voter lists, and assign lists to Distributors with read/write access.',
      'Built the Distributor module to onboard Candidate applications with photo, party name, and party logo, and assign voter lists to Candidates.',
      'Enabled Candidates to share their app with campaign co-workers for door-to-door visits, letting co-workers share election information with voters.',
      'Built the Next.js admin panel for managing tenants, distributors, and candidate data across the platform.',
      'Designed the MySQL schema to keep each tenant’s data isolated while sharing a common codebase.',
    ],
    tabs: [
      {
        id: 'admin',
        label: 'Admin',
        title: 'Tenant & Master Voter Control',
        description: 'Platform-wide governance inside the Next.js admin panel.',
        points: [
          'Create & manage Distributor accounts across client tenants',
          'Maintain master voter lists and assign scoped read/write access',
          'Monitor tenant isolation across shared MySQL infrastructure',
        ],
      },
      {
        id: 'distributor',
        label: 'Distributor',
        title: 'Candidate Onboarding & Assignment',
        description: 'Mid-tier campaign distribution and credential management.',
        points: [
          'Onboard Candidate apps with photo, party name & party logo',
          'Assign segmented voter lists directly to Candidate accounts',
          'Enforce JWT & RBAC boundary checks on every endpoint',
        ],
      },
      {
        id: 'candidate',
        label: 'Candidate',
        title: 'Door-to-Door Co-Worker Sync',
        description: 'Field outreach powered by the companion mobile app.',
        points: [
          'Share candidate app access with campaign co-workers',
          'Look up and share election details with voters in the field',
          'Real-time sync with tenant-isolated Node.js + MySQL APIs',
        ],
      },
    ],
  },
  {
    number: '02',
    name: 'Design 11/23 Festival Poster Design App',
    category: 'Tarkik Tech',
    timeline: 'Feb 2025 – Nov 2026',
    techStack: ['React Native', 'Node.js', 'MySQL', 'AWS S3'],
    metricBadge: 'Canvas Studio · AWS S3 · Social Export',
    architectureSummary:
      'Cross-platform mobile canvas editor backed by Node.js, MySQL APIs, and AWS S3 storage.',
    mockupImage: '/src/assets/images/project_poster_editor_1796734826075.jpg',
    summary:
      'Cross-platform mobile design studio for festivals, promotions, greetings, and daily business posts — backed by Node.js, MySQL, and AWS S3 template & export storage.',
    highlights: [
      'Built a cross-platform mobile design app with a ready-to-use template library for festivals, promotions, greetings, and daily business posts.',
      'Built customization tools for editing text, fonts, colors, spacing, alignment, and transparency.',
      'Added image editing tools — camera/gallery uploads, template image replacement, filters, brightness/contrast adjustment, and flip/rotate.',
      'Built footer and business-profile sections so users can add branded information for consistent, professional-looking designs.',
      'Built drag, resize, layer, and positioning controls so users can freely arrange design elements.',
      'Enabled high-quality export and direct sharing to Instagram, Facebook, WhatsApp, and other platforms.',
      'Used Node.js and MySQL for backend APIs and AWS S3 for storing templates, images, and exported designs.',
    ],
    tabs: [
      {
        id: 'templates',
        label: 'Templates',
        title: 'Festival & Business Library',
        description: 'Ready-to-customize layouts stored and served via AWS S3.',
        points: [
          'Curated categories for festivals, promos, greetings & daily posts',
          'Automated business-profile & footer injection for brand consistency',
          'Fast template delivery through Node.js & MySQL metadata APIs',
        ],
      },
      {
        id: 'editor',
        label: 'Editor',
        title: 'Layers, Typography & Image Studio',
        description: 'Full creative control inside the interactive mobile canvas.',
        points: [
          'Drag, resize, layer ordering & alignment guides for every element',
          'Custom fonts, colors, spacing, transparency & text styling',
          'Camera/gallery image swap, filters, brightness/contrast & flip/rotate',
        ],
      },
      {
        id: 'export',
        label: 'Export',
        title: 'AWS S3 & Direct Social Sharing',
        description: 'High-resolution rendering built for instant distribution.',
        points: [
          'One-tap direct sharing to Instagram, Facebook & WhatsApp',
          'AWS S3 persistence for uploaded assets & exported designs',
          'Consistent print-ready and social-ready aspect ratios',
        ],
      },
    ],
  },
];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}: ProjectCardProps) {
  const [activeTabId, setActiveTabId] = useState(project.tabs[0].id);
  const currentTab =
    project.tabs.find((t) => t.id === activeTabId) ?? project.tabs[0];

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      className="lg:sticky flex items-start justify-center"
      style={{ top: `${88 + index * 24}px` }}
    >
      <motion.article
        style={{ scale }}
        className="relative w-full max-w-6xl min-w-0 rounded-[28px] sm:rounded-[44px] md:rounded-[56px] border-2 border-[#D7E2EA]/85 bg-gradient-to-b from-[#131518] via-[#0C0C0C] to-[#0C0C0C] shadow-[0_28px_80px_rgba(0,0,0,0.7)] p-4 sm:p-6 md:p-8 origin-top"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="flex items-center gap-3 sm:gap-6 md:gap-8 min-w-0">
            <span
              className="font-black leading-none text-[#D7E2EA] tabular-nums shrink-0"
              style={{ fontSize: 'clamp(2.25rem, 6vw, 5.5rem)' }}
            >
              {project.number}
            </span>

            <div className="flex flex-col min-w-0">
              <span className="text-[#D7E2EA]/60 text-[11px] sm:text-sm uppercase tracking-widest font-light">
                {project.category} · {project.timeline}
              </span>
              <h3 className="text-[#D7E2EA] text-base sm:text-2xl md:text-3xl font-medium uppercase tracking-tight leading-snug">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton
            label="Explore Project"
            className="w-full sm:w-auto"
            onClick={() => {
              playTap();
              onSelectProject(project);
            }}
          />
        </div>

        {/* Bottom Row: Left 42% interactive summary & tabs, Right 58% generated UI mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-[42fr_58fr] gap-3 sm:gap-4 items-stretch">
          <div className="flex flex-col gap-3 sm:gap-4 min-w-0">
            {/* Top-left Architecture Summary */}
            <div className="rounded-[22px] sm:rounded-[32px] bg-[#141414] border border-[#D7E2EA]/15 p-4 sm:p-5 flex flex-col gap-3">
              <span className="text-[11px] sm:text-xs uppercase tracking-widest text-[#BBCCD7] font-medium">
                {project.metricBadge}
              </span>
              <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                {project.architectureSummary}
              </p>
              <div className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 pt-2 border-t border-[#D7E2EA]/10">
                {project.techStack.join(' · ')}
              </div>
            </div>

            {/* Bottom-left Interactive Role / Feature Switcher */}
            <div className="flex-1 rounded-[22px] sm:rounded-[32px] bg-[#141414] border border-[#D7E2EA]/15 p-4 sm:p-5 flex flex-col justify-start gap-4">
              <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/15">
                {project.tabs.map((tab) => {
                  const isActive = tab.id === currentTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        playTap();
                        setActiveTabId(tab.id);
                      }}
                      className={`relative py-1.5 px-1 sm:px-3 rounded-full text-[9.5px] sm:text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer truncate ${
                        isActive
                          ? 'text-[#0C0C0C]'
                          : 'text-[#D7E2EA]/65 hover:text-[#D7E2EA]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`projectCardTab-${project.number}`}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div>
                <h4 className="text-sm sm:text-base font-semibold uppercase text-[#D7E2EA] mb-2">
                  {currentTab.title}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm font-light text-[#D7E2EA]/70">
                  {currentTab.points.map((point) => (
                    <li key={point} className="leading-snug">
                      — {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right 58% Visual UI Product Mockup */}
          <TiltCard
            maxTilt={3.5}
            className="rounded-[22px] sm:rounded-[36px] lg:h-full lg:min-h-[340px]"
          >
            <button
              type="button"
              data-cursor="Inspect"
              onClick={() => {
                playTap();
                onSelectProject(project);
              }}
              aria-label={`Inspect ${project.name} UI mockup`}
              className="relative block w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px] overflow-hidden rounded-[22px] sm:rounded-[36px] bg-[#141414] border border-[#D7E2EA]/15 group-hover:border-[#D7E2EA]/35 cursor-pointer group focus-visible:outline-2 focus-visible:outline-white transition-colors"
            >
              <ParallaxMedia className="w-full h-full" shift={16}>
                <img
                  src={project.mockupImage}
                  alt={`${project.name} interface mockup`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </ParallaxMedia>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/55 via-transparent to-transparent"
              />
              <span className="pointer-events-none absolute top-3.5 right-3.5 sm:top-4 sm:right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0C0C0C]/75 backdrop-blur-md border border-[#D7E2EA]/25 text-[10px] sm:text-[11px] uppercase tracking-widest font-medium text-[#D7E2EA] opacity-85 group-hover:opacity-100 group-hover:border-[#BBCCD7]/60 transition-all">
                <span>Interactive Sandbox</span>
                <ArrowUpRight className="w-3 h-3 text-[#BBCCD7]" />
              </span>
            </button>
          </TiltCard>
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[32px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-4 sm:px-8 md:px-10 pt-10 sm:pt-12 md:pt-14 pb-10 sm:pb-14"
    >
      <SplitReveal className="mb-6 sm:mb-8 md:mb-10">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
        >
          Projects
        </h2>
      </SplitReveal>

      <div ref={containerRef} className="relative space-y-6 md:space-y-8">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
