import { useEffect, useRef, useState } from 'react';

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
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const updateOffset = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    updateOffset();
    window.addEventListener('scroll', updateOffset, { passive: true });
    window.addEventListener('resize', updateOffset, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOffset);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-10 sm:pt-14 md:pt-16 pb-6 sm:pb-8 overflow-hidden"
    >
      <div className="flex flex-col items-center gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {TRIPLED_ROW_1.map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="w-[280px] sm:w-[400px] min-h-[168px] sm:min-h-[184px] shrink-0 rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] p-5 sm:p-6 flex flex-col justify-between gap-5"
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
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {TRIPLED_ROW_2.map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="w-[280px] sm:w-[400px] min-h-[168px] sm:min-h-[184px] shrink-0 rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] p-5 sm:p-6 flex flex-col justify-between gap-5"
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
        </div>
      </div>
    </section>
  );
}
