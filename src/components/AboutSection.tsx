import { FileText } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { playTap } from '../utils/soundEngine';

interface AboutSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const ABOUT_COPY =
  'Full Stack Developer with 2.4 years of production experience across the MERN stack, Next.js, Node.js, and MySQL/MongoDB. At Tarkik Tech, I architected and shipped 20+ backend APIs for an Election Management SaaS serving paying external clients—focused on owning features end-to-end and shipping at scale.';

const IMPACT_METRICS = [
  { value: '2.4 Yrs', label: 'Production Experience' },
  { value: '20+', label: 'Shipped REST APIs' },
  { value: '500+', label: 'Active SaaS Users' },
  { value: '5+', label: 'Client Tenants' },
];

export function AboutSection({
  onOpenContact,
  onOpenResume,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative flex flex-col items-center justify-center px-4 sm:px-8 md:px-10 py-14 sm:py-20 overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-10 max-w-4xl w-full">
        <div className="flex flex-col items-center gap-6 sm:gap-8">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_COPY}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[640px] text-[clamp(1rem,2vw,1.35rem)]"
          />
        </div>

        {/* Quantitative Proof Row */}
        <FadeIn
          delay={0.1}
          y={20}
          className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-[#D7E2EA]/15 text-center"
        >
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-black text-[#D7E2EA] tabular-nums">
                {metric.value}
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/55 mt-1">
                {metric.label}
              </span>
            </div>
          ))}
        </FadeIn>

        {/* Clean 2-Column Experience & Education Strip */}
        <FadeIn
          delay={0.15}
          y={20}
          className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6 border-y border-[#D7E2EA]/15 py-6 text-left"
        >
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/55 mb-1">
              Experience · Jul 2024 – 15 Oct 2026
            </p>
            <p className="text-base sm:text-lg font-medium uppercase text-[#D7E2EA]">
              Tarkik Tech — Full Stack Developer
            </p>
            <ul className="space-y-1 text-xs sm:text-sm font-light text-[#D7E2EA]/70 mt-2">
              <li>— 3+ full-stack apps for 500+ users across 5 client tenants.</li>
              <li>— JWT &amp; RBAC security, REST APIs, and 4-person Agile delivery.</li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/55 mb-1">
              Education · Jun 2021 – Mar 2024
            </p>
            <p className="text-base sm:text-lg font-medium uppercase text-[#D7E2EA]">
              B.Sc. in Computer Science
            </p>
            <p className="text-sm font-light text-[#D7E2EA]/65 mt-2">
              Yashwantrao Chavan Institute of Science · Satara, Maharashtra
            </p>
          </div>
        </FadeIn>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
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
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-9 sm:py-3.5 text-xs sm:text-sm md:text-base whitespace-nowrap shrink-0 hover:bg-[#D7E2EA]/10 transition-colors duration-200 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            View Resume
          </button>
        </div>
      </div>
    </section>
  );
}
