import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Download,
  FileText,
  Printer,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { playSuccess, playTap } from '../utils/soundEngine';
import {
  downloadResumePdf,
  getVerifiedResumeBlobUrl,
  RESUME_PREVIEW_IMAGE,
} from '../utils/resumeDownload';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'structured' | 'pdf'>('structured');
  const [zoom, setZoom] = useState<number>(100);
  const [downloading, setDownloading] = useState(false);
  const [downloadNote, setDownloadNote] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    setDownloadNote('');
    getVerifiedResumeBlobUrl();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadNote('');
    const ok = await downloadResumePdf();
    if (ok) {
      playSuccess();
      setDownloadNote('Resume PDF downloaded.');
    } else {
      playTap();
      setDownloadNote('Direct download blocked in preview — use Print / Save PDF.');
    }
    setDownloading(false);
  };

  const handlePrint = () => {
    playTap();
    window.print();
  };

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 md:p-10"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-[24px] sm:rounded-[36px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-4 sm:p-8 text-[#D7E2EA] max-h-[92dvh] flex flex-col"
          >
            {/* Header */}
            <div className="flex flex-col gap-3 sm:gap-4 pb-4 sm:pb-5 border-b border-[#D7E2EA]/15 shrink-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
                    Curriculum Vitae
                  </p>
                  <h2
                    id="resume-modal-title"
                    className="text-lg sm:text-3xl font-black uppercase tracking-tight truncate"
                  >
                    Aniket Tanaji Bisure
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="w-9 h-9 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center p-1 rounded-full bg-[#141414] border border-[#D7E2EA]/20">
                  <button
                    type="button"
                    onClick={() => {
                      playTap();
                      setViewMode('structured');
                    }}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'structured'
                        ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                        : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
                    }`}
                  >
                    Live ATS View
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playTap();
                      setViewMode('pdf');
                    }}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'pdf'
                        ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                        : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
                    }`}
                  >
                    Original Scan
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full border border-[#D7E2EA]/30 text-[11px] sm:text-xs uppercase tracking-wider font-medium hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloading}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-full border border-[#D7E2EA]/50 text-[11px] sm:text-xs uppercase tracking-wider font-medium hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  {downloading ? 'Saving...' : 'Download PDF'}
                </button>
              </div>
            </div>

            {downloadNote && (
              <p className="text-xs text-[#BBCCD7] pt-3 shrink-0">
                {downloadNote}
              </p>
            )}

            {/* Body */}
            <div
              data-lenis-prevent
              className="dark-scroll overflow-y-auto pt-5 pr-1 space-y-6 text-sm font-light leading-relaxed"
            >
              {viewMode === 'pdf' ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 px-1">
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                      <FileText className="w-3.5 h-3.5 text-[#BBCCD7]" />
                      ATS Resume · 1 Page
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          playTap();
                          setZoom((z) => Math.max(75, z - 25));
                        }}
                        aria-label="Zoom out resume"
                        className="p-1.5 rounded-lg border border-[#D7E2EA]/20 text-[#D7E2EA]/80 hover:text-white hover:border-[#D7E2EA]/50 cursor-pointer"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs tabular-nums text-[#D7E2EA]/75 w-11 text-center">
                        {zoom}%
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          playTap();
                          setZoom((z) => Math.min(175, z + 25));
                        }}
                        aria-label="Zoom in resume"
                        className="p-1.5 rounded-lg border border-[#D7E2EA]/20 text-[#D7E2EA]/80 hover:text-white hover:border-[#D7E2EA]/50 cursor-pointer"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div
                    data-lenis-prevent
                    className="dark-scroll rounded-2xl border border-[#D7E2EA]/20 bg-[#141414] p-2.5 sm:p-5 overflow-auto max-h-[58dvh] sm:max-h-[65dvh] flex justify-center items-start"
                  >
                    <img
                      src={RESUME_PREVIEW_IMAGE}
                      alt="Aniket Tanaji Bisure Full Stack Developer Resume"
                      style={{ width: `${zoom}%` }}
                      className="max-w-none h-auto rounded-lg shadow-2xl bg-white"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="text-xs sm:text-sm text-[#D7E2EA]/75 flex flex-wrap gap-x-4 gap-y-1">
                    <span>Full Stack Developer</span>
                    <span aria-hidden="true">·</span>
                    <span>Ghatkopar, Mumbai, Maharashtra</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">9763023224 / 7588244575</span>
                    <span aria-hidden="true">·</span>
                    <span>bisureaniket@gmail.com</span>
                  </div>

                  <section>
                    <h3 className="text-xs uppercase tracking-widest text-[#BBCCD7] font-semibold mb-2">
                      Career Objective
                    </h3>
                    <p className="text-[#D7E2EA]/85">
                      Full Stack Developer with 2.4 years of production
                      experience across the MERN stack (JavaScript, TypeScript,
                      React.js, Next.js, Node.js, Express.js) and MySQL/MongoDB.
                      At Tarkik Tech, architected and shipped 20+ backend APIs
                      for an Election Management SaaS serving paying external
                      clients. Currently strengthening TypeScript, automated
                      testing (Jest), and AWS fundamentals while exploring
                      AI-integrated development. Seeking a full stack role to
                      own features end-to-end and ship at scale.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xs uppercase tracking-widest text-[#BBCCD7] font-semibold mb-3">
                      Technical Skills
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <p>
                        <strong className="font-medium text-[#D7E2EA]">
                          Languages:
                        </strong>{' '}
                        JavaScript, TypeScript, HTML5, CSS3
                      </p>
                      <p>
                        <strong className="font-medium text-[#D7E2EA]">
                          Frontend &amp; Desktop:
                        </strong>{' '}
                        React.js, Next.js, Tailwind CSS, Electron.js, React Native
                      </p>
                      <p>
                        <strong className="font-medium text-[#D7E2EA]">
                          Backend:
                        </strong>{' '}
                        Node.js, Express.js, Socket.IO, REST API Design
                      </p>
                      <p>
                        <strong className="font-medium text-[#D7E2EA]">
                          Databases:
                        </strong>{' '}
                        MySQL, MongoDB, Redis
                      </p>
                      <p>
                        <strong className="font-medium text-[#D7E2EA]">
                          DevOps &amp; Tools:
                        </strong>{' '}
                        Docker, GitHub Actions, CI/CD, AWS S3, Render, Vercel,
                        CWP Panel, Git, Postman, Swagger
                      </p>
                      <p>
                        <strong className="font-medium text-[#D7E2EA]">
                          Security &amp; AI:
                        </strong>{' '}
                        JWT, OAuth basics, RBAC, Anthropic Claude API (vision +
                        text extraction)
                      </p>
                      <p className="sm:col-span-2">
                        <strong className="font-medium text-[#D7E2EA]">
                          Currently Learning:
                        </strong>{' '}
                        Automated Testing (Jest), AWS Cloud Fundamentals, Java,
                        Spring Boot
                      </p>
                    </div>
                  </section>

                  <section>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-xs uppercase tracking-widest text-[#BBCCD7] font-semibold">
                        Professional Experience — Tarkik Tech
                      </h3>
                      <span className="text-xs text-[#D7E2EA]/60">
                        July 2024 – 30 Nov 2026
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-[#D7E2EA]/85 mb-4">
                      <li>
                        — Engineered 3+ full-stack applications for 500+ users
                        across 5 client tenants using JavaScript, Node.js,
                        Express.js, MySQL, and MongoDB.
                      </li>
                      <li>
                        — Implemented JWT authentication and role-based access
                        control (RBAC), and documented REST APIs for frontend
                        and mobile integration.
                      </li>
                      <li>
                        — Managed backend deployment and hosting, and contributed
                        to backend development as part of a 4-person Agile team.
                      </li>
                    </ul>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div className="rounded-2xl bg-[#141414] border border-[#D7E2EA]/15 p-4">
                        <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
                          Jul 2024 – Jan 2025
                        </p>
                        <h4 className="font-semibold uppercase text-[#D7E2EA] mb-2">
                          Election Management SaaS
                        </h4>
                        <p className="text-xs text-[#BBCCD7] mb-2">
                          Next.js · Node.js · MySQL · JWT &amp; RBAC
                        </p>
                        <p className="text-xs text-[#D7E2EA]/75">
                          Multi-tenant backend supporting Admin, Distributor, and
                          Candidate roles across 5+ client tenants, Next.js admin
                          panel, and isolated MySQL schemas.
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#141414] border border-[#D7E2EA]/15 p-4">
                        <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
                          Feb 2025 – Nov 2026
                        </p>
                        <h4 className="font-semibold uppercase text-[#D7E2EA] mb-2">
                          Design 11/23 Festival Poster Design App
                        </h4>
                        <p className="text-xs text-[#BBCCD7] mb-2">
                          React Native · Node.js · MySQL · AWS S3
                        </p>
                        <p className="text-xs text-[#D7E2EA]/75">
                          Cross-platform poster design app with template library,
                          drag/resize/layer canvas, image filters, branded
                          business footer, AWS S3 storage, and social export.
                        </p>
                      </div>
                    </div>
                  </section>

                  <section className="pt-2 border-t border-[#D7E2EA]/15">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-xs uppercase tracking-widest text-[#BBCCD7] font-semibold mb-1">
                          Education
                        </h3>
                        <p className="text-[#D7E2EA] font-medium">
                          Yashwantrao Chavan Institute of Science — B.Sc. in
                          Computer Science
                        </p>
                        <p className="text-xs text-[#D7E2EA]/65">
                          Satara, Maharashtra
                        </p>
                      </div>
                      <span className="text-xs text-[#D7E2EA]/60">
                        Jun 2021 – Mar 2024
                      </span>
                    </div>
                  </section>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const rootEl = typeof document !== 'undefined' ? document.getElementById('root') : null;
  const printSheet = rootEl
    ? createPortal(
        <div id="printable-resume-sheet" aria-hidden="true">
          <div style={{ borderBottom: '2px solid #111', paddingBottom: '10px', marginBottom: '12px' }}>
            <h1 style={{ fontSize: '22px', fontWeight: 800, textTransform: 'uppercase', margin: 0 }}>
              Aniket Tanaji Bisure
            </h1>
            <p style={{ fontSize: '12px', color: '#333', marginTop: '4px' }}>
              Full Stack Developer · Ghatkopar, Mumbai, Maharashtra · 9763023224 / 7588244575 · bisureaniket@gmail.com
            </p>
            <p style={{ fontSize: '11px', color: '#444', marginTop: '2px' }}>
              github.com/aniketbisure · linkedin.com/in/aniketbisure
            </p>
          </div>

          <div style={{ marginBottom: '12px' }}>
            <h2 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid #ccc', paddingBottom: '3px', marginBottom: '6px' }}>
              Career Objective
            </h2>
            <p style={{ fontSize: '11.5px', lineHeight: 1.45, color: '#222' }}>
              Full Stack Developer with 2.4 years of production experience across the MERN stack (JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js) and MySQL/MongoDB. At Tarkik Tech, architected and shipped 20+ backend APIs for an Election Management SaaS serving paying external clients. Currently strengthening TypeScript, automated testing (Jest), and AWS fundamentals while exploring AI-integrated development.
            </p>
          </div>

          <div style={{ marginBottom: '12px' }}>
            <h2 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid #ccc', paddingBottom: '3px', marginBottom: '6px' }}>
              Technical Skills
            </h2>
            <p style={{ fontSize: '11.5px', lineHeight: 1.5, color: '#222' }}>
              <strong>Languages:</strong> JavaScript, TypeScript, HTML5, CSS3 ·{' '}
              <strong>Frontend &amp; Mobile:</strong> React.js, Next.js, Tailwind CSS, Electron.js, React Native ·{' '}
              <strong>Backend:</strong> Node.js, Express.js, Socket.IO, REST API Design ·{' '}
              <strong>Databases:</strong> MySQL, MongoDB, Redis ·{' '}
              <strong>DevOps &amp; Cloud:</strong> Docker, GitHub Actions, CI/CD, AWS S3, Render, Vercel, CWP Panel, Postman, Swagger ·{' '}
              <strong>Security &amp; AI:</strong> JWT, OAuth basics, RBAC, Anthropic Claude API
            </p>
          </div>

          <div style={{ marginBottom: '12px' }}>
            <h2 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid #ccc', paddingBottom: '3px', marginBottom: '6px' }}>
              Professional Experience — Tarkik Tech (July 2024 – 30 Nov 2026)
            </h2>
            <ul style={{ fontSize: '11.5px', lineHeight: 1.45, color: '#222', paddingLeft: '14px', marginBottom: '8px' }}>
              <li>Engineered 3+ full-stack applications for 500+ users across 5 client tenants using JavaScript, Node.js, Express.js, MySQL, and MongoDB.</li>
              <li>Implemented JWT authentication and role-based access control (RBAC), and documented REST APIs for frontend and mobile integration.</li>
              <li>Managed backend deployment and hosting, and contributed to backend development as part of a 4-person Agile team.</li>
            </ul>
            <p style={{ fontSize: '11.5px', lineHeight: 1.45, color: '#222', marginBottom: '4px' }}>
              <strong>Election Management SaaS (Jul 2024 – Jan 2025):</strong> Multi-tenant backend supporting Admin, Distributor, and Candidate roles across 5+ client tenants, Next.js admin panel, and isolated MySQL schemas.
            </p>
            <p style={{ fontSize: '11.5px', lineHeight: 1.45, color: '#222' }}>
              <strong>Design 11/23 Festival Poster Design App (Feb 2025 – Nov 2026):</strong> Cross-platform poster design app with template library, drag/resize/layer canvas, image filters, branded business footer, AWS S3 storage, and social export.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid #ccc', paddingBottom: '3px', marginBottom: '6px' }}>
              Education (Jun 2021 – Mar 2024)
            </h2>
            <p style={{ fontSize: '11.5px', color: '#222' }}>
              <strong>Yashwantrao Chavan Institute of Science</strong> — B.Sc. in Computer Science · Satara, Maharashtra
            </p>
          </div>
        </div>,
        rootEl
      )
    : null;

  return (
    <>
      {modalContent}
      {printSheet}
    </>
  );
}
