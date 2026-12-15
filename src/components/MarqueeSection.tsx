import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';

interface StackTile {
  label: string;
  category: string;
  detail: string;
  metric: string;
}

const ROW_1_ITEMS: StackTile[] = [
  {
    label: 'React.js & Next.js',
    category: 'Frontend Architecture',
    detail: 'TypeScript, Tailwind CSS, SSR/CSR admin panels & responsive web apps',
    metric: '2.4 yrs prod',
  },
  {
    label: 'Node.js & Express.js',
    category: 'Backend Engineering',
    detail: '20+ REST APIs shipped for multi-tenant SaaS serving paying external clients',
    metric: '20+ APIs',
  },
  {
    label: 'MySQL & MongoDB',
    category: 'Data & Isolation',
    detail: 'Isolated tenant relational schemas, Redis caching & document modeling',
    metric: '5+ Tenants',
  },
  {
    label: 'JWT & RBAC Security',
    category: 'Access Control',
    detail: 'Multi-role authentication across Admin, Distributor, and Candidate workflows',
    metric: '500+ Users',
  },
  {
    label: 'Electron.js & React Native',
    category: 'Desktop & Mobile',
    detail: 'Cross-platform desktop and mobile apps with canvas editors and native integrations',
    metric: '3+ Apps',
  },
];

const ROW_2_ITEMS: StackTile[] = [
  {
    label: 'Docker & GitHub Actions',
    category: 'DevOps & CI/CD',
    detail: 'Automated build pipelines, hosting on AWS S3, Render, Vercel & CWP Panel',
    metric: 'CI/CD',
  },
  {
    label: 'Anthropic Claude API',
    category: 'AI Integration',
    detail: 'Vision + text extraction and prompt-based application workflows',
    metric: 'Vision + Text',
  },
  {
    label: 'Socket.IO & Redis',
    category: 'Realtime Systems',
    detail: 'Low-latency event sync, session state, and API throughput optimization',
    metric: 'Realtime',
  },
  {
    label: 'Swagger & Postman',
    category: 'API Governance',
    detail: 'End-to-end REST API documentation for web and mobile engineering teams',
    metric: '4-Person Agile',
  },
  {
    label: 'Jest, AWS & Spring Boot',
    category: 'Continuous Growth',
    detail: 'Strengthening automated testing, cloud fundamentals, and Java backend skills',
    metric: 'TypeScript',
  },
];

const TRIPLED_ROW_1 = [...ROW_1_ITEMS, ...ROW_1_ITEMS, ...ROW_1_ITEMS];
const TRIPLED_ROW_2 = [...ROW_2_ITEMS, ...ROW_2_ITEMS, ...ROW_2_ITEMS];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const row1X = useTransform(scrollYProgress, [0, 1], [-260, 180]);
  const row2X = useTransform(scrollYProgress, [0, 1], [180, -260]);
  const scrollVelocity = useVelocity(scrollYProgress);
  const rawSkew = useTransform(scrollVelocity, [-1.5, 0, 1.5], [3, 0, -3]);
  const skewX = useSpring(rawSkew, { stiffness: 280, damping: 28, mass: 0.4 });

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0C0C0C] pt-8 sm:pt-10 md:pt-12 pb-4 sm:pb-6 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#0C0C0C] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#0C0C0C] to-transparent z-10"
      />
      <div className="flex flex-col items-center gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <motion.div
          className="flex gap-3 w-max will-change-transform"
          style={{ x: row1X, skewX }}
        >
          {TRIPLED_ROW_1.map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="w-[280px] sm:w-[400px] min-h-[168px] sm:min-h-[184px] shrink-0 rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] hover:border-[#BBCCD7]/40 hover:bg-[#16191D] transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-widest text-[#D7E2EA]/55">
                <span>{item.category}</span>
                <span className="tabular-nums text-[#BBCCD7]">{item.metric}</span>
              </div>

              <div>
                <h3 className="text-lg sm:text-2xl font-bold uppercase tracking-tight text-[#D7E2EA] mb-1.5">
                  {item.label}
                </h3>
                <p className="text-xs sm:text-sm font-light leading-relaxed text-[#D7E2EA]/65">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Row 2: moves LEFT on scroll */}
        <motion.div
          className="flex gap-3 w-max will-change-transform"
          style={{ x: row2X, skewX }}
        >
          {TRIPLED_ROW_2.map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="w-[280px] sm:w-[400px] min-h-[168px] sm:min-h-[184px] shrink-0 rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] hover:border-[#BBCCD7]/40 hover:bg-[#16191D] transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-widest text-[#D7E2EA]/55">
                <span>{item.category}</span>
                <span className="tabular-nums text-[#BBCCD7]">{item.metric}</span>
              </div>

              <div>
                <h3 className="text-lg sm:text-2xl font-bold uppercase tracking-tight text-[#D7E2EA] mb-1.5">
                  {item.label}
                </h3>
                <p className="text-xs sm:text-sm font-light leading-relaxed text-[#D7E2EA]/65">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
