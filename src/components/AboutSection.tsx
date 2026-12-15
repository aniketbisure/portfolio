import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  FileText,
  MapPin,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { SplitReveal } from './ScrollMotionPrimitives';
import { playSuccess, playTap } from '../utils/soundEngine';
import { smoothScrollTo } from '../utils/smoothScroll';

interface AboutSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const ABOUT_COPY =
  'Full Stack Developer with 2.4 years of production experience across the MERN stack, Next.js, Node.js, and MySQL/MongoDB. At Tarkik Tech, I architected and shipped 20+ backend APIs for an Election Management SaaS serving paying external clients—focused on owning features end-to-end and shipping at scale.';

const IMPACT_METRICS = [
  {
    target: 2.4,
    decimals: 1,
    suffix: ' Yrs',
    label: 'Production Experience',
    context: 'Jul 2024 – 30 Nov 2026',
  },
  {
    target: 20,
    decimals: 0,
    suffix: '+',
    label: 'Shipped REST APIs',
    context: 'Swagger & Postman Documented',
  },
  {
    target: 500,
    decimals: 0,
    suffix: '+',
    label: 'Active SaaS Users',
    context: 'Web & Mobile Production',
  },
  {
    target: 5,
    decimals: 0,
    suffix: '+',
    label: 'Client Tenants',
    context: 'Isolated MySQL Schemas',
  },
];

interface FocusLens {
  id: string;
  label: string;
  summary: string;
  stack: string;
}

const FOCUS_LENSES: FocusLens[] = [
  {
    id: 'backend',
    label: 'Backend & SaaS',
    summary:
      'Designed multi-tenant MySQL schemas and shipped 20+ Express.js REST APIs with JWT authentication and strict 3-tier RBAC boundaries.',
    stack: 'Node.js · Express.js · MySQL · MongoDB · Redis · JWT & RBAC',
  },
  {
    id: 'frontend',
    label: 'Web, Mobile & Desktop',
    summary:
      'Built Next.js multi-tenant admin consoles, cross-platform React Native canvas editors, and Electron.js desktop utilities end-to-end.',
    stack: 'React.js · Next.js · TypeScript · React Native · Electron.js · Tailwind',
  },
  {
    id: 'cloud',
    label: 'Cloud & CI/CD',
    summary:
      'Managed backend hosting, Dockerized releases, GitHub Actions workflows, and AWS S3 storage for templates and high-res exports.',
    stack: 'Docker · GitHub Actions · AWS S3 · Render · Vercel · CWP Panel',
  },
  {
    id: 'ai',
    label: 'AI & Growth',
    summary:
      'Integrating Anthropic Claude API vision and text-extraction workflows while deepening Jest automated testing, Java, and Spring Boot.',
    stack: 'Anthropic Claude API · Jest · AWS Fundamentals · Java · Spring Boot',
  },
];

interface TimelineMilestone {
  id: string;
  index: string;
  period: string;
  role: string;
  org: string;
  location: string;
  summary: string;
  deliverables: string[];
  stack: string;
}

const TIMELINE: TimelineMilestone[] = [
  {
    id: 'poster-app',
    index: '01',
    period: 'Feb 2025 – Nov 2026',
    role: 'Full Stack Developer — Poster Studio & SaaS Delivery',
    org: 'Tarkik Tech',
    location: '4-Person Agile Team',
    summary:
      'Engineered the Design 11/23 Festival Poster Design App alongside backend infrastructure, S3 asset pipelines, and deployment workflows.',
    deliverables: [
      'Built cross-platform mobile canvas tools for typography, layers, filters, and branded business footers.',
      'Backed template libraries and high-resolution social exports with Node.js, MySQL, and AWS S3.',
      'Managed backend hosting, CI/CD releases, and Postman/Swagger documentation across sprints.',
    ],
    stack: 'React Native · Node.js · MySQL · AWS S3 · CI/CD',
  },
  {
    id: 'election-saas',
    index: '02',
    period: 'Jul 2024 – Jan 2025',
    role: 'Full Stack Developer — Election Management SaaS',
    org: 'Tarkik Tech',
    location: '5+ Paying Client Tenants',
    summary:
      'Architected a multi-tenant Election Management SaaS supporting Admin, Distributor, and Candidate hierarchies on a shared codebase.',
    deliverables: [
      'Shipped 20+ REST APIs enforcing JWT & RBAC permissions across Admin, Distributor, and Candidate roles.',
      'Designed isolated MySQL tenant schemas serving 500+ active users across 5+ paying client organizations.',
      'Built the Next.js admin panel for master voter lists, tenant governance, and candidate onboarding.',
    ],
    stack: 'Next.js · Node.js · Express.js · MySQL · JWT & RBAC',
  },
  {
    id: 'education',
    index: '03',
    period: 'Jun 2021 – Mar 2024',
    role: 'B.Sc. in Computer Science',
    org: 'Yashwantrao Chavan Institute of Science',
    location: 'Satara, Maharashtra',
    summary:
      'Built core foundations in data structures, relational databases, operating systems, and web application engineering.',
    deliverables: [
      'Completed undergraduate degree in Computer Science with hands-on software projects.',
      'Transitioned directly into full-stack production engineering in July 2024.',
    ],
    stack: 'Computer Science · Databases · Algorithms · Web Engineering',
  },
];

function AnimatedMetric({
  target,
  decimals,
  suffix,
}: {
  target: number;
  decimals: number;
  suffix: string;
}) {
  const [display, setDisplay] = useState<string>(() =>
    `${target.toFixed(decimals)}${suffix}`
  );
  const elRef = useRef<HTMLSpanElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animatedRef.current) return;
        animatedRef.current = true;
        const duration = 900;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          setDisplay(`${current.toFixed(decimals)}${suffix}`);
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplay(`${target.toFixed(decimals)}${suffix}`);
          }
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [decimals, suffix, target]);

  return (
    <span
      ref={elRef}
      className="text-2xl sm:text-3xl md:text-4xl font-black text-[#D7E2EA] tabular-nums"
    >
      {display}
    </span>
  );
}

const EXPLORING_NOW = [
  'TypeScript',
  'Jest Testing',
  'Anthropic Claude API',
  'AWS Fundamentals',
  'Java & Spring Boot',
];

function MumbaiTimeReadout() {
  const [timeStr, setTimeStr] = useState<string>(() =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date())
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeStr(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date())
      );
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-xl sm:text-2xl font-bold text-[#D7E2EA] tabular-nums uppercase">
      {timeStr} <span className="text-xs font-medium text-[#BBCCD7]">IST</span>
    </span>
  );
}

export function AboutSection({
  onOpenContact,
  onOpenResume,
}: AboutSectionProps) {
  const [activeLensId, setActiveLensId] = useState<string>(FOCUS_LENSES[0].id);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(
    TIMELINE[0].id
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeLens =
    FOCUS_LENSES.find((l) => l.id === activeLensId) ?? FOCUS_LENSES[0];
  const activeMilestone =
    TIMELINE.find((m) => m.id === activeMilestoneId) ?? TIMELINE[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('bisureaniket@gmail.com');
      playSuccess();
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const scrollToSection = (id: string) => {
    playTap();
    smoothScrollTo(id);
  };

  return (
    <section
      id="about"
      className="relative flex flex-col items-center justify-center px-4 sm:px-8 md:px-10 py-10 sm:py-14 md:py-16 overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-9 max-w-6xl w-full">
        {/* Heading + Scroll-Revealed Narrative */}
        <div className="flex flex-col items-center gap-6 sm:gap-8 max-w-4xl w-full">
          <SplitReveal>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
            >
              About me
            </h2>
          </SplitReveal>

          <AnimatedText
            text={ABOUT_COPY}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[680px] text-[clamp(1rem,2vw,1.35rem)]"
          />

          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60 text-center">
            <MapPin className="w-3.5 h-3.5 text-[#BBCCD7] shrink-0" />
            <span>Ghatkopar, Mumbai · Open to Full-Stack Roles</span>
          </p>
        </div>

        {/* Quantitative Proof Row */}
        <FadeIn
          delay={0.1}
          y={20}
          className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="rounded-[20px] sm:rounded-[24px] border border-[#D7E2EA]/12 bg-gradient-to-b from-[#14171A] to-[#0F1012] p-4 sm:p-5 flex flex-col items-start justify-between text-left hover:border-[#BBCCD7]/40 transition-colors"
            >
              <div className="w-full flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D7E2EA]/35 tabular-nums">
                  0{idx + 1}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#BBCCD7]/55" />
              </div>
              <AnimatedMetric
                target={metric.target}
                decimals={metric.decimals}
                suffix={metric.suffix}
              />
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/85 mt-1.5">
                {metric.label}
              </span>
              <span className="text-[11px] font-light text-[#D7E2EA]/50 mt-0.5">
                {metric.context}
              </span>
            </div>
          ))}
        </FadeIn>

        {/* Interactive Focus Lens Switcher */}
        <FadeIn
          delay={0.12}
          y={20}
          className="w-full rounded-[24px] sm:rounded-[30px] border border-[#D7E2EA]/15 bg-[#121212] p-5 sm:p-7"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#D7E2EA]/10">
            <div>
              <span className="block text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-1">
                Engineering Focus
              </span>
              <h3 className="text-base sm:text-lg font-semibold uppercase tracking-wide text-[#D7E2EA]">
                What I Ship In Production
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/15">
              {FOCUS_LENSES.map((lens) => {
                const active = lens.id === activeLens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    onClick={() => {
                      playTap();
                      setActiveLensId(lens.id);
                    }}
                    className={`relative px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'text-[#0C0C0C]'
                        : 'text-[#D7E2EA]/65 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="aboutFocusPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                      />
                    )}
                    <span className="relative z-10">{lens.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeLens.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <p className="text-sm sm:text-base font-light text-[#D7E2EA]/85 leading-relaxed max-w-2xl">
                {activeLens.summary}
              </p>
              <div className="flex items-center gap-4 min-w-0 lg:max-w-sm lg:text-right">
                <span className="text-xs uppercase tracking-wider text-[#BBCCD7]">
                  {activeLens.stack}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </FadeIn>

        {/* Interactive Career & Education Timeline */}
        <FadeIn
          delay={0.15}
          y={20}
          className="w-full grid grid-cols-1 lg:grid-cols-[0.95fr_1.35fr] gap-5 sm:gap-6 items-stretch"
        >
          {/* Left: Selectable Timeline Chapters */}
          <div className="flex flex-col gap-3">
            {TIMELINE.map((item) => {
              const active = item.id === activeMilestone.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playTap();
                    setActiveMilestoneId(item.id);
                  }}
                  aria-pressed={active}
                  className={`relative w-full text-left rounded-[22px] border p-4 sm:p-5 transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-br from-[#191F25] to-[#121417] border-[#BBCCD7]/65 text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
                      : 'bg-[#121212] border-[#D7E2EA]/15 text-[#D7E2EA]/75 hover:border-[#D7E2EA]/40 hover:bg-[#15171A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-widest text-[#BBCCD7]/85 mb-1.5 tabular-nums">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          active
                            ? 'bg-[#BBCCD7] shadow-[0_0_8px_rgba(187,204,215,0.9)]'
                            : 'bg-[#D7E2EA]/25'
                        }`}
                      />
                      {item.index} · {item.period}
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        active ? 'translate-x-0.5 text-white' : 'opacity-40'
                      }`}
                    />
                  </div>
                  <p className="text-sm sm:text-base font-semibold uppercase tracking-wide text-[#D7E2EA]">
                    {item.org}
                  </p>
                  <p className="text-xs font-light text-[#D7E2EA]/60 mt-0.5">
                    {item.role}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Selected Chapter Details */}
          <div className="rounded-[24px] sm:rounded-[30px] border border-[#D7E2EA]/15 bg-[#121212] p-5 sm:p-7 flex flex-col justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/55">
                  <span className="tabular-nums">{activeMilestone.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMilestone.org}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMilestone.location}</span>
                </div>

                <h3 className="text-lg sm:text-2xl font-bold uppercase tracking-tight text-[#D7E2EA]">
                  {activeMilestone.role}
                </h3>

                <p className="text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                  {activeMilestone.summary}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {activeMilestone.deliverables.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-light text-[#D7E2EA]/85 leading-relaxed"
                    >
                      <span className="text-[#BBCCD7] mt-0.5">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 border-t border-[#D7E2EA]/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs uppercase tracking-wider text-[#BBCCD7]">
                {activeMilestone.stack}
              </span>

              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                View Case Studies
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Live Mumbai Clock + Currently Exploring Bento Strip */}
        <FadeIn
          delay={0.18}
          y={20}
          className="w-full grid grid-cols-1 md:grid-cols-[0.9fr_1.4fr] gap-4 sm:gap-5"
        >
          <div className="rounded-[22px] sm:rounded-[28px] border border-[#D7E2EA]/15 bg-[#121212] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-widest text-[#D7E2EA]/55">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#BBCCD7]" />
                Local Time · Mumbai
              </span>
              <span>UTC+5:30</span>
            </div>
            <div>
              <MumbaiTimeReadout />
              <p className="text-xs font-light text-[#D7E2EA]/60 mt-1">
                Available for Full-Stack Roles · Remote &amp; Mumbai
              </p>
            </div>
          </div>

          <div className="rounded-[22px] sm:rounded-[28px] border border-[#D7E2EA]/15 bg-[#121212] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-widest text-[#D7E2EA]/55">
              <span>Currently Exploring</span>
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="inline-flex items-center gap-1 text-[#BBCCD7] hover:text-white transition-colors cursor-pointer"
              >
                Full Stack <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {EXPLORING_NOW.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="px-3 py-1.5 rounded-lg bg-[#0C0C0C] border border-[#D7E2EA]/15 text-xs uppercase tracking-wider text-[#D7E2EA]/80 hover:border-[#BBCCD7]/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Primary & Utility Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
          <Magnet>
            <ContactButton
              onClick={() => {
                playTap();
                onOpenContact();
              }}
            />
          </Magnet>

          <button
            type="button"
            onClick={() => {
              playTap();
              onOpenResume();
            }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3.5 text-xs sm:text-sm md:text-base whitespace-nowrap shrink-0 hover:bg-[#D7E2EA]/10 transition-colors duration-200 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            View Resume
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA]/85 font-medium uppercase tracking-widest px-5 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm whitespace-nowrap shrink-0 hover:border-[#D7E2EA] hover:text-white transition-colors duration-200 cursor-pointer"
          >
            {copiedEmail ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                Email Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Email
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
