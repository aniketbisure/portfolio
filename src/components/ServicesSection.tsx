import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FadeIn } from './FadeIn';
import { SplitReveal } from './ScrollMotionPrimitives';
import { playTap } from '../utils/soundEngine';

interface SkillGroup {
  number: string;
  name: string;
  description: string;
  tools: string[];
  productionContext: string;
}

const SKILLS: SkillGroup[] = [
  {
    number: '01',
    name: 'Frontend, Desktop & Mobile',
    description:
      'React.js, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Electron.js, and React Native — building responsive web admin panels, desktop apps, and interactive editors.',
    tools: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Electron.js', 'React Native'],
    productionContext:
      'Built the Next.js multi-tenant admin panel for Election Management SaaS alongside Electron.js desktop utilities and interactive canvas editors.',
  },
  {
    number: '02',
    name: 'Backend & Security',
    description:
      'Node.js, Express.js, Socket.IO, and REST API design — architected 20+ production APIs with JWT authentication, OAuth basics, and Role-Based Access Control (RBAC).',
    tools: ['Node.js', 'Express.js', 'Socket.IO', 'REST APIs', 'JWT', 'OAuth', 'RBAC'],
    productionContext:
      'Shipped 20+ documented REST APIs serving web and mobile clients with strict 3-role tenant permissions (Admin, Distributor, Candidate).',
  },
  {
    number: '03',
    name: 'Databases & Cloud Storage',
    description:
      'MySQL, MongoDB, Redis, and AWS S3 — designing isolated multi-tenant relational schemas, document stores, caching layers, and media asset storage.',
    tools: ['MySQL', 'MongoDB', 'Redis', 'AWS S3'],
    productionContext:
      'Designed multi-tenant MySQL schemas keeping 5+ client tenants isolated on a shared codebase, paired with AWS S3 template and export storage.',
  },
  {
    number: '04',
    name: 'DevOps & Deployment',
    description:
      'Docker, GitHub Actions, CI/CD pipelines, Render, Vercel, CWP Panel, Git, Postman, and Swagger — managing hosting, release workflows, and API documentation.',
    tools: ['Docker', 'GitHub Actions', 'CI/CD', 'Render', 'Vercel', 'CWP Panel', 'Postman', 'Swagger'],
    productionContext:
      'Managed backend hosting, CI/CD releases, and interactive Swagger/Postman documentation across a 4-person Agile team.',
  },
  {
    number: '05',
    name: 'AI & Continuous Growth',
    description:
      'Anthropic Claude API (vision + text extraction) and prompt-based application workflows, alongside automated testing (Jest), AWS Cloud Fundamentals, Java, and Spring Boot.',
    tools: ['Anthropic Claude API', 'Vision + Text Extraction', 'Jest', 'AWS Fundamentals', 'Java', 'Spring Boot'],
    productionContext:
      'Integrating AI-assisted vision/text extraction workflows while deepening TypeScript rigor, Jest test coverage, and Java/Spring Boot architecture.',
  },
];

export function ServicesSection() {
  const [expanded, setExpanded] = useState<string>('01');

  return (
    <section
      id="services"
      className="bg-white text-[#0C0C0C] rounded-t-[32px] sm:rounded-t-[50px] md:rounded-t-[60px] px-4 sm:px-8 md:px-10 pt-10 sm:pt-12 md:pt-14 pb-16 sm:pb-20 md:pb-22"
    >
      <SplitReveal className="mb-6 sm:mb-8 md:mb-10">
        <h2
          className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
        >
          Skills
        </h2>
      </SplitReveal>

      <div className="max-w-5xl mx-auto">
        {SKILLS.map((skill, i) => {
          const isOpen = expanded === skill.number;
          return (
            <FadeIn
              key={skill.number}
              delay={i * 0.1}
              y={30}
              className="group/row relative border-t border-[#0C0C0C]/15 last:border-b overflow-hidden transition-colors duration-300 rounded-[20px] sm:rounded-[28px] px-3 sm:px-6 hover:bg-[#0C0C0C] hover:border-transparent"
            >
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setExpanded(isOpen ? '' : skill.number);
                }}
                aria-expanded={isOpen}
                className={`w-full text-left pt-6 sm:pt-7 cursor-pointer group ${
                  isOpen ? 'pb-4 sm:pb-5' : 'pb-6 sm:pb-7'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-12 md:gap-16">
                  <span
                    className="font-black leading-none text-[#0C0C0C] group-hover/row:text-[#BBCCD7] transition-colors duration-300 tabular-nums shrink-0 sm:w-[1.5em]"
                    style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                  >
                    {skill.number}
                  </span>

                  <div className="flex-1 flex flex-col gap-2 sm:gap-2.5 min-w-0">
                    <div className="flex items-center justify-between gap-4">
                      <h3
                        className="font-medium uppercase text-[#0C0C0C] group-hover/row:text-[#D7E2EA] transition-colors duration-300 leading-tight"
                        style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                      >
                        {skill.name}
                      </h3>
                      <ChevronDown
                        className={`w-5 h-5 transition-all duration-200 shrink-0 ${
                          isOpen
                            ? 'rotate-180 text-[#0C0C0C] group-hover/row:text-[#BBCCD7]'
                            : 'text-[#0C0C0C]/50 group-hover/row:text-[#BBCCD7]'
                        }`}
                      />
                    </div>
                    <p
                      className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/60 group-hover/row:text-[#D7E2EA]/75 transition-colors duration-300"
                      style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                    >
                      {skill.description}
                    </p>
                  </div>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 sm:pb-7 sm:pl-[calc(clamp(3rem,10vw,140px)*1.5+3rem)] md:pl-[calc(clamp(3rem,10vw,140px)*1.5+4rem)] flex flex-col gap-2.5">
                      <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-[#0C0C0C]/80 group-hover/row:text-[#BBCCD7] transition-colors duration-300">
                        {skill.tools.join(' · ')}
                      </p>
                      <p className="text-sm sm:text-base font-light text-[#0C0C0C]/70 group-hover/row:text-[#D7E2EA]/75 transition-colors duration-300 max-w-2xl leading-relaxed">
                        {skill.productionContext}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
