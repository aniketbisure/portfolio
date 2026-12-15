import { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { playSuccess, playTap } from '../utils/soundEngine';
import { smoothScrollTo } from '../utils/smoothScroll';

interface FooterSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function FooterSection({
  onOpenContact,
  onOpenResume,
}: FooterSectionProps) {
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('bisureaniket@gmail.com');
      playSuccess();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted frames
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('9763023224');
      playSuccess();
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // ignore clipboard errors in restricted frames
    }
  };

  const scrollToSection = (id: string) => {
    smoothScrollTo(id);
  };

  const scrollToTop = () => {
    smoothScrollTo(0);
  };

  return (
    <footer className="relative z-20 overflow-hidden bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-5 sm:px-8 md:px-10 pt-10 sm:pt-12 pb-8 sm:pb-10 text-[#D7E2EA]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[220px] bg-[radial-gradient(ellipse_at_center,rgba(187,204,215,0.08),transparent_70%)]"
      />
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-7 sm:gap-9">
        {/* Top Row: Identity + Primary Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/55 mb-2">
              <MapPin className="w-3.5 h-3.5 text-[#BBCCD7] shrink-0" />
              <span>Ghatkopar, Mumbai, Maharashtra</span>
            </p>
            <h2 className="hero-heading text-[26px] sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-none">
              Aniket Tanaji Bisure
            </h2>
            <p className="text-sm sm:text-base font-light text-[#D7E2EA]/70 mt-3 max-w-lg">
              Full Stack Developer · 2.4 Years Experience · MERN, Next.js, Node.js, MySQL, MongoDB &amp; Multi-Tenant SaaS.
            </p>
            <p className="text-xs uppercase tracking-widest text-[#BBCCD7]/80 mt-2">
              Open to Full-Stack Developer Roles · Mumbai &amp; Remote
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                playTap();
                onOpenContact();
              }}
              className="contact-btn group relative overflow-hidden rounded-full text-white font-medium uppercase tracking-widest px-5 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_10px_28px_rgba(182,0,168,0.35)] active:scale-[0.98] whitespace-nowrap"
              style={{
                background:
                  'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow:
                  '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                outline: '2px solid #FFFFFF',
                outlineOffset: '-3px',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
              />
              <span className="relative z-10">Contact Me</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTap();
                onOpenResume();
              }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/70 text-[#D7E2EA] font-medium uppercase tracking-widest px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              View Resume
            </button>
          </div>
        </div>

        {/* Middle Row: Direct Contact & Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 pt-6 sm:pt-8 border-t border-[#D7E2EA]/10">
          {/* Email */}
          <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] hover:border-[#D7E2EA]/35 transition-colors p-4 flex flex-col justify-between gap-2 min-w-0">
            <span className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50">
              Email
            </span>
            <div className="flex items-center justify-between gap-2 min-w-0">
              <a
                href="mailto:bisureaniket@gmail.com"
                className="inline-flex items-center gap-2 text-sm text-[#D7E2EA] hover:text-white truncate min-w-0"
              >
                <Mail className="w-4 h-4 text-[#BBCCD7] shrink-0" />
                <span className="truncate">bisureaniket@gmail.com</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-1.5 rounded-lg text-[#D7E2EA]/60 hover:text-white hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#BBCCD7]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] hover:border-[#D7E2EA]/35 transition-colors p-4 flex flex-col justify-between gap-2 min-w-0">
            <span className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50">
              Phone
            </span>
            <div className="flex items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-2 text-sm text-[#D7E2EA] tabular-nums min-w-0">
                <Phone className="w-4 h-4 text-[#BBCCD7] shrink-0" />
                <div className="flex items-center gap-1.5 flex-wrap">
                  <a href="tel:+919763023224" className="hover:underline">
                    9763023224
                  </a>
                  <span className="text-[#D7E2EA]/40">/</span>
                  <a href="tel:+917588244575" className="hover:underline">
                    7588244575
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
                className="p-1.5 rounded-lg text-[#D7E2EA]/60 hover:text-white hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
              >
                {copiedPhone ? (
                  <Check className="w-4 h-4 text-[#BBCCD7]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* GitHub */}
          <a
            href="https://github.com/aniketbisure"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] p-4 flex flex-col justify-between gap-2 hover:border-[#D7E2EA]/45 transition-colors group min-w-0"
          >
            <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#D7E2EA]/50">
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex items-center gap-2 text-sm text-[#D7E2EA] group-hover:text-white min-w-0">
              <Github className="w-4 h-4 text-[#BBCCD7] shrink-0" />
              <span className="truncate">github.com/aniketbisure</span>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/aniketbisure/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] p-4 flex flex-col justify-between gap-2 hover:border-[#D7E2EA]/45 transition-colors group min-w-0"
          >
            <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#D7E2EA]/50">
              <span>LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex items-center gap-2 text-sm text-[#D7E2EA] group-hover:text-white min-w-0">
              <Linkedin className="w-4 h-4 text-[#BBCCD7] shrink-0" />
              <span className="truncate">linkedin.com/in/aniketbisure/</span>
            </div>
          </a>
        </div>

        {/* Bottom Row: Navigation + Copyright + Top */}
        <div className="pt-6 border-t border-[#D7E2EA]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs uppercase tracking-widest text-[#D7E2EA]/55">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-6">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="hover:text-[#D7E2EA] transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="hover:text-[#D7E2EA] transition-colors cursor-pointer"
            >
              Skills
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="hover:text-[#D7E2EA] transition-colors cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('github')}
              className="hover:text-[#D7E2EA] transition-colors cursor-pointer"
            >
              GitHub
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-[#D7E2EA] transition-colors cursor-pointer"
            >
              Resume
            </button>
          </div>

          <div className="flex items-center justify-between w-full sm:w-auto gap-6">
            <span>&copy; 2026 Aniket Bisure</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-[#D7E2EA]/80 hover:text-white transition-colors cursor-pointer"
            >
              Back to Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Oversized Editorial Footer Signature */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-8 sm:mt-10 -mb-10 sm:-mb-12 overflow-hidden select-none pointer-events-none"
      >
        <p
          className="font-black uppercase tracking-tighter leading-[0.82] text-center whitespace-nowrap text-[#D7E2EA]/[0.045]"
          style={{ fontSize: 'clamp(2.6rem, 11.4vw, 11rem)' }}
        >
          Aniket Bisure
        </p>
      </div>
    </footer>
  );
}
