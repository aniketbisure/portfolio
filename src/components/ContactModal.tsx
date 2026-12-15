import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send, X } from 'lucide-react';
import { playSuccess, playTap } from '../utils/soundEngine';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

interface SavedInquiry {
  name: string;
  email: string;
  topics: string[];
  brief: string;
  sentAt: string;
}

const INQUIRY_TOPICS = [
  'Full-Stack Role',
  'MERN / Next.js',
  'Node.js APIs',
  'Electron.js App',
  'AI Integration',
];

const STORAGE_KEY = 'aniket_portfolio_last_inquiry';

function parseSavedInquiry(raw: string): SavedInquiry | null {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return null;
    const obj = parsed as Record<string, unknown>;
    if (
      typeof obj.name !== 'string' ||
      typeof obj.email !== 'string' ||
      !obj.name.trim() ||
      !obj.email.trim()
    ) {
      return null;
    }
    const topics = Array.isArray(obj.topics)
      ? obj.topics
          .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
          .slice(0, 10)
          .map((item) => item.slice(0, 60))
      : ['General Inquiry'];

    return {
      name: obj.name.trim().slice(0, 120),
      email: obj.email.trim().slice(0, 160),
      topics: topics.length ? topics : ['General Inquiry'],
      brief: typeof obj.brief === 'string' ? obj.brief.trim().slice(0, 2000) : '',
      sentAt: typeof obj.sentAt === 'string' ? obj.sentAt.slice(0, 20) : '',
    };
  } catch {
    return null;
  }
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['Full-Stack Role']);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = parseSavedInquiry(raw);
        if (parsed) {
          setSubmitted(parsed);
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((item) => item !== topic)
        : [...prev, topic]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim().slice(0, 120);
    const cleanEmail = email.trim().slice(0, 160);
    const cleanBrief = brief.trim().slice(0, 2000);
    if (!cleanName || !cleanEmail) return;
    const payload: SavedInquiry = {
      name: cleanName,
      email: cleanEmail,
      topics: selectedTopics.length ? selectedTopics.slice(0, 10) : ['General Inquiry'],
      brief: cleanBrief,
      sentAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setSubmitted(payload);
    playSuccess();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('bisureaniket@gmail.com');
      playSuccess();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('9763023224');
      playSuccess();
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleCopyFormattedBrief = async () => {
    if (!submitted) return;
    const text = `To: bisureaniket@gmail.com\nSubject: Portfolio Inquiry (${submitted.topics.join(', ')}) from ${submitted.name}\n\nFrom: ${submitted.name} (${submitted.email})\n\n${submitted.brief || 'Interested in connecting regarding a full-stack opportunity.'}`;
    try {
      await navigator.clipboard.writeText(text);
      playSuccess();
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleNewMessage = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setBrief('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const subjectText = submitted
    ? `Portfolio Inquiry (${submitted.topics.join(', ')}) from ${submitted.name}`
    : '';
  const bodyText = submitted
    ? `Hi Aniket,\n\nName: ${submitted.name}\nEmail: ${submitted.email}\nFocus: ${submitted.topics.join(', ')}\n\n${submitted.brief}`
    : '';

  const gmailUrl = submitted
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=bisureaniket@gmail.com&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`
    : '#';

  const mailtoUrl = submitted
    ? `mailto:bisureaniket@gmail.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`
    : '#';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-[24px] sm:rounded-[32px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] text-[#D7E2EA] max-h-[92dvh] flex flex-col overflow-hidden"
          >
            <div className="shrink-0 flex items-start justify-between gap-4 px-5 pt-5 pb-4 sm:px-8 sm:pt-7 sm:pb-5 border-b border-[#D7E2EA]/10">
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
                  Aniket Tanaji Bisure · Full Stack Developer
                </p>
                <h2
                  id="contact-modal-title"
                  className="hero-heading text-2xl sm:text-4xl font-black uppercase tracking-tight"
                >
                  Get In Touch
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="dark-scroll flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6"
            >

            {/* Direct Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-5 mb-5 border-b border-[#D7E2EA]/15 text-xs sm:text-sm text-[#D7E2EA]/80">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[#BBCCD7] shrink-0" />
                <a href="mailto:bisureaniket@gmail.com" className="hover:underline truncate">
                  bisureaniket@gmail.com
                </a>
              </div>
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
                  <Phone className="w-4 h-4 text-[#BBCCD7] shrink-0" />
                  <a href="tel:+919763023224" className="tabular-nums hover:underline">
                    9763023224 / 7588244575
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="p-1 rounded-md text-[#D7E2EA]/60 hover:text-white hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
                >
                  {copiedPhone ? (
                    <Check className="w-3.5 h-3.5 text-[#BBCCD7]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#BBCCD7] shrink-0" />
                <span>Ghatkopar, Mumbai, Maharashtra</span>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://github.com/aniketbisure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  GitHub <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/aniketbisure/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  LinkedIn <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {submitted ? (
              <div className="py-6 text-center flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-[#D7E2EA] flex items-center justify-center">
                  <Check className="w-6 h-6 text-[#D7E2EA]" />
                </div>
                <h3 className="text-xl font-medium uppercase tracking-wide">
                  Message Prepared ({submitted.sentAt})
                </h3>
                <p className="text-sm sm:text-base text-[#D7E2EA]/70 max-w-md leading-relaxed">
                  Thanks {submitted.name}. Your brief is formatted — click <strong className="text-[#D7E2EA] font-medium">Send via Gmail</strong> or <strong className="text-[#D7E2EA] font-medium">Default Mail App</strong> below to complete sending, or copy the text directly.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mt-2 w-full">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D7E2EA] text-[#0C0C0C] text-xs uppercase tracking-widest font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send via Gmail
                  </a>

                  <a
                    href={mailtoUrl}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-[#D7E2EA] text-xs uppercase tracking-widest font-medium hover:bg-[#D7E2EA]/10 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Default Mail App
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyFormattedBrief}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#D7E2EA]/35 text-xs uppercase tracking-widest font-medium hover:border-[#D7E2EA] transition-colors cursor-pointer"
                  >
                    {copiedMsg ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedMsg ? 'Copied' : 'Copy Brief'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleNewMessage}
                  className="mt-2 text-xs uppercase tracking-widest text-[#D7E2EA]/55 hover:text-[#D7E2EA] underline underline-offset-4 cursor-pointer"
                >
                  Write Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2.5">
                    Inquiry Focus
                  </span>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {INQUIRY_TOPICS.map((topic) => {
                      const active = selectedTopics.includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => {
                            playTap();
                            toggleTopic(topic);
                          }}
                          className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA]'
                              : 'bg-transparent text-[#D7E2EA]/80 border-[#D7E2EA]/30 hover:border-[#D7E2EA]/70'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                      Email
                    </span>
                    <input
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                    Message
                  </span>
                  <textarea
                    rows={3}
                    maxLength={2000}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share role details, project scope, or interview availability..."
                    className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141414] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA] resize-none"
                  />
                </label>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" />
                        Copied bisureaniket@gmail.com
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" />
                        Copy bisureaniket@gmail.com
                      </>
                    )}
                  </button>

                  <button
                    type="submit"
                    className="w-full sm:w-auto rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 text-xs sm:text-sm cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow:
                        '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                      outline: '2px solid #FFFFFF',
                      outlineOffset: '-3px',
                    }}
                  >
                    Prepare Message
                  </button>
                </div>
              </form>
            )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
