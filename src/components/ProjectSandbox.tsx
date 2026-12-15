import { useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Download,
  Lock,
  Palette,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { playKeyTick, playSuccess, playTap } from '../utils/soundEngine';

type RoleId = 'admin' | 'distributor' | 'candidate';
type TenantId = 'ward14' | 'northzone';

interface EndpointCheck {
  method: 'GET' | 'POST' | 'PATCH';
  path: string;
  scope: string;
  roles: RoleId[];
}

const RBAC_ENDPOINTS: EndpointCheck[] = [
  {
    method: 'POST',
    path: '/api/v1/distributors',
    scope: 'Create Distributor & assign master voter list',
    roles: ['admin'],
  },
  {
    method: 'POST',
    path: '/api/v1/candidates',
    scope: 'Onboard Candidate app with party name & logo',
    roles: ['admin', 'distributor'],
  },
  {
    method: 'PATCH',
    path: '/api/v1/voters/assign',
    scope: 'Assign scoped voter segments to Candidate',
    roles: ['admin', 'distributor'],
  },
  {
    method: 'GET',
    path: '/api/v1/voters/field-list',
    scope: 'Fetch tenant-isolated voter records for outreach',
    roles: ['admin', 'distributor', 'candidate'],
  },
  {
    method: 'POST',
    path: '/api/v1/coworkers/share',
    scope: 'Share Candidate app access with campaign workers',
    roles: ['candidate'],
  },
];

const TENANTS: Record<TenantId, { label: string; schema: string; voters: string }> = {
  ward14: {
    label: 'Tenant A · Ward 14',
    schema: 'tenant_ward14_db',
    voters: '18,420 records',
  },
  northzone: {
    label: 'Tenant B · North Zone',
    schema: 'tenant_northzone_db',
    voters: '24,150 records',
  },
};

export function ElectionRbacSandbox() {
  const [role, setRole] = useState<RoleId>('distributor');
  const [tenant, setTenant] = useState<TenantId>('ward14');
  const activeTenant = TENANTS[tenant];

  return (
    <div className="rounded-[20px] sm:rounded-[28px] bg-[#121212] border border-[#D7E2EA]/15 p-4 sm:p-6 mb-6 sm:mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#BBCCD7] shrink-0" />
          <h3 className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-[#D7E2EA]">
            Interactive RBAC &amp; Tenant Simulator
          </h3>
        </div>
        <span className="text-xs text-[#D7E2EA]/55">
          Switch role &amp; tenant to test endpoint permissions
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        <div>
          <span className="block text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
            Active JWT Role
          </span>
          <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/15">
            {(['admin', 'distributor', 'candidate'] as RoleId[]).map((item) => {
              const active = role === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    playTap();
                    setRole(item);
                  }}
                  className={`relative py-2 px-2 rounded-full text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[#0C0C0C]'
                      : 'text-[#D7E2EA]/65 hover:text-[#D7E2EA]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="rbacRolePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
            Isolated Client Tenant
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 p-1 rounded-2xl sm:rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/15">
            {(['ward14', 'northzone'] as TenantId[]).map((id) => {
              const active = tenant === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    playTap();
                    setTenant(id);
                  }}
                  className={`py-2 px-2.5 rounded-full text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer truncate ${
                    active
                      ? 'bg-[#1D2428] text-white border border-[#BBCCD7]/50'
                      : 'text-[#D7E2EA]/65 hover:text-[#D7E2EA]'
                  }`}
                >
                  {TENANTS[id].label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-[#0C0C0C] border border-[#D7E2EA]/10 px-4 py-2.5 mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D7E2EA]/75">
        <span>
          Schema Routed:{' '}
          <code className="font-mono text-[#BBCCD7]">{activeTenant.schema}</code>
        </span>
        <span className="tabular-nums text-[#D7E2EA]/55">
          Scope: {activeTenant.voters} · JWT claim: role={role}
        </span>
      </div>

      <div className="divide-y divide-[#D7E2EA]/10 rounded-xl border border-[#D7E2EA]/10 bg-[#0C0C0C] overflow-hidden">
        {RBAC_ENDPOINTS.map((ep) => {
          const allowed = ep.roles.includes(role);
          return (
            <div
              key={ep.path}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2.5 text-xs"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[11px] text-[#BBCCD7]">
                    {ep.method}
                  </span>
                  <code className="font-mono text-[#D7E2EA] truncate">
                    {ep.path}
                  </code>
                </div>
                <p className="text-[#D7E2EA]/55 font-light mt-0.5">{ep.scope}</p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums shrink-0 ${
                  allowed ? 'text-emerald-300' : 'text-[#D7E2EA]/40'
                }`}
              >
                {allowed ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    200 OK
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    403 Forbidden
                  </>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface PosterPreset {
  id: string;
  label: string;
  tag: string;
  headline: string;
  subline: string;
  bgStart: string;
  bgEnd: string;
  accent: string;
}

const POSTER_PRESETS: PosterPreset[] = [
  {
    id: 'diwali',
    label: 'Diwali Festive',
    tag: 'Festive Offer',
    headline: 'Bright Savings This Diwali',
    subline: 'Flat 25% off across all signature collections until Sunday',
    bgStart: '#1D0916',
    bgEnd: '#631D38',
    accent: '#F5B841',
  },
  {
    id: 'promo',
    label: 'Daily Business',
    tag: 'New Launch',
    headline: 'Fresh Arrivals In Store',
    subline: 'Handcrafted quality delivered same day across Mumbai',
    bgStart: '#0D1726',
    bgEnd: '#1E3A5F',
    accent: '#7DD3FC',
  },
  {
    id: 'greeting',
    label: 'Grand Opening',
    tag: 'Community Event',
    headline: 'Join Us This Weekend',
    subline: 'Special showcase, live demos & inaugural member perks',
    bgStart: '#111C18',
    bgEnd: '#1E4637',
    accent: '#86EFAC',
  },
];

export function PosterStudioSandbox() {
  const [presetId, setPresetId] = useState<string>('diwali');
  const [headline, setHeadline] = useState<string>(POSTER_PRESETS[0].headline);
  const [subline, setSubline] = useState<string>(POSTER_PRESETS[0].subline);
  const [brandName, setBrandName] = useState<string>('Design 11/23 Studio');
  const [showFooter, setShowFooter] = useState<boolean>(true);
  const [accentOverride, setAccentOverride] = useState<string>(POSTER_PRESETS[0].accent);
  const [exported, setExported] = useState<boolean>(false);
  const exportTimeoutRef = useRef<number | null>(null);

  const activePreset =
    POSTER_PRESETS.find((p) => p.id === presetId) ?? POSTER_PRESETS[0];

  const selectPreset = (preset: PosterPreset) => {
    playTap();
    setPresetId(preset.id);
    setHeadline(preset.headline);
    setSubline(preset.subline);
    setAccentOverride(preset.accent);
  };

  const resetStudio = () => {
    playTap();
    selectPreset(POSTER_PRESETS[0]);
    setBrandName('Design 11/23 Studio');
    setShowFooter(true);
  };

  const handleExportPng = () => {
    playSuccess();
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 800, 1000);
    grad.addColorStop(0, activePreset.bgStart);
    grad.addColorStop(1, activePreset.bgEnd);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 1000);

    // Subtle geometric frame
    ctx.strokeStyle = `${accentOverride}55`;
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, 716, 916);

    // Kicker
    ctx.fillStyle = accentOverride;
    ctx.font = '600 22px sans-serif';
    ctx.fillText(activePreset.tag.toUpperCase(), 78, 125);

    // Headline wrapped cleanly
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '800 64px sans-serif';
    const words = (headline.trim() || activePreset.headline).split(' ');
    let line = '';
    let y = 260;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 640) {
        ctx.fillText(line, 78, y);
        line = word;
        y += 78;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 78, y);

    // Subline
    ctx.fillStyle = 'rgba(248, 250, 252, 0.8)';
    ctx.font = '400 28px sans-serif';
    const subWords = (subline.trim() || activePreset.subline).split(' ');
    let subLine = '';
    let subY = y + 72;
    for (const word of subWords) {
      const test = subLine ? `${subLine} ${word}` : word;
      if (ctx.measureText(test).width > 640) {
        ctx.fillText(subLine, 78, subY);
        subLine = word;
        subY += 40;
      } else {
        subLine = test;
      }
    }
    if (subLine) ctx.fillText(subLine, 78, subY);

    if (showFooter) {
      ctx.fillStyle = 'rgba(12, 12, 12, 0.72)';
      ctx.fillRect(42, 845, 716, 113);
      ctx.fillStyle = accentOverride;
      ctx.font = '700 26px sans-serif';
      ctx.fillText(brandName.trim() || 'Design 11/23 Studio', 78, 902);
      ctx.fillStyle = 'rgba(248, 250, 252, 0.72)';
      ctx.font = '400 20px sans-serif';
      ctx.fillText('Mumbai · Ready for Instagram & WhatsApp Export', 78, 935);
    }

    const link = document.createElement('a');
    link.download = `poster-${activePreset.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    setExported(true);
    if (exportTimeoutRef.current) window.clearTimeout(exportTimeoutRef.current);
    exportTimeoutRef.current = window.setTimeout(() => setExported(false), 2400);
  };

  return (
    <div className="rounded-[20px] sm:rounded-[28px] bg-[#121212] border border-[#D7E2EA]/15 p-4 sm:p-6 mb-6 sm:mb-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-[#BBCCD7] shrink-0" />
          <h3 className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-[#D7E2EA]">
            Interactive Mini Poster Studio
          </h3>
        </div>
        <button
          type="button"
          onClick={resetStudio}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5 items-stretch">
        {/* Controls */}
        <div className="flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div>
              <span className="block text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
                Template Category
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 p-1 rounded-2xl sm:rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/15">
                {POSTER_PRESETS.map((preset) => {
                  const active = preset.id === presetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => selectPreset(preset)}
                      className={`relative py-2 px-2 rounded-full text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer truncate ${
                        active
                          ? 'text-[#0C0C0C]'
                          : 'text-[#D7E2EA]/65 hover:text-[#D7E2EA]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="posterPresetPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                        />
                      )}
                      <span className="relative z-10">{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="sandbox-headline"
                className="block text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-1.5"
              >
                Poster Headline
              </label>
              <input
                id="sandbox-headline"
                type="text"
                maxLength={48}
                value={headline}
                onChange={(e) => {
                  playKeyTick();
                  setHeadline(e.target.value);
                }}
                className="w-full rounded-xl bg-[#0C0C0C] border border-[#D7E2EA]/20 px-3.5 py-2 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#BBCCD7]"
              />
            </div>

            <div>
              <label
                htmlFor="sandbox-subline"
                className="block text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-1.5"
              >
                Supporting Copy
              </label>
              <input
                id="sandbox-subline"
                type="text"
                maxLength={85}
                value={subline}
                onChange={(e) => {
                  playKeyTick();
                  setSubline(e.target.value);
                }}
                className="w-full rounded-xl bg-[#0C0C0C] border border-[#D7E2EA]/20 px-3.5 py-2 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#BBCCD7]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="sandbox-brand"
                  className="block text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-1.5"
                >
                  Business Footer Name
                </label>
                <input
                  id="sandbox-brand"
                  type="text"
                  maxLength={36}
                  value={brandName}
                  onChange={(e) => {
                    playKeyTick();
                    setBrandName(e.target.value);
                  }}
                  className="w-full rounded-xl bg-[#0C0C0C] border border-[#D7E2EA]/20 px-3.5 py-2 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#BBCCD7]"
                />
              </div>

              <div>
                <span className="block text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-1.5">
                  Accent &amp; Footer
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#0C0C0C] border border-[#D7E2EA]/20 px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    {['#F5B841', '#7DD3FC', '#86EFAC', '#F472B6'].map((swatch) => (
                      <button
                        key={swatch}
                        type="button"
                        onClick={() => {
                          playTap();
                          setAccentOverride(swatch);
                        }}
                        aria-label={`Select accent color ${swatch}`}
                        className={`w-5 h-5 rounded-full cursor-pointer transition-transform ${
                          accentOverride === swatch
                            ? 'scale-110 ring-2 ring-white'
                            : 'opacity-75 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: swatch }}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playTap();
                      setShowFooter((prev) => !prev);
                    }}
                    className={`text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                      showFooter
                        ? 'bg-[#D7E2EA] text-[#0C0C0C] font-medium'
                        : 'text-[#D7E2EA]/60 hover:text-white'
                    }`}
                  >
                    {showFooter ? 'Footer On' : 'Footer Off'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExportPng}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-5 py-2.5 text-xs uppercase tracking-widest font-medium text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            {exported ? 'PNG Exported' : 'Export Live PNG'}
          </button>
        </div>

        {/* Live Poster Canvas Preview */}
        <div
          className="rounded-2xl border border-[#D7E2EA]/20 p-5 flex flex-col justify-between min-h-[300px] relative overflow-hidden"
          style={{
            background: `linear-gradient(155deg, ${activePreset.bgStart} 0%, ${activePreset.bgEnd} 100%)`,
          }}
        >
          <div
            className="border p-4 rounded-xl flex-1 flex flex-col justify-between"
            style={{ borderColor: `${accentOverride}44` }}
          >
            <div>
              <span
                className="block text-[10px] uppercase tracking-[0.22em] font-semibold mb-3"
                style={{ color: accentOverride }}
              >
                {activePreset.tag}
              </span>
              <h4 className="text-xl font-black uppercase leading-tight text-white mb-2 break-words">
                {headline.trim() || activePreset.headline}
              </h4>
              <p className="text-xs text-white/80 font-light leading-relaxed break-words">
                {subline.trim() || activePreset.subline}
              </p>
            </div>

            {showFooter && (
              <div className="mt-5 rounded-lg bg-black/55 px-3 py-2.5 border border-white/10">
                <p
                  className="text-xs font-bold uppercase tracking-wider truncate"
                  style={{ color: accentOverride }}
                >
                  {brandName.trim() || 'Design 11/23 Studio'}
                </p>
                <p className="text-[10px] text-white/65 truncate">
                  Instagram · WhatsApp · Print Ready
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface DecisionNote {
  title: string;
  tradeoff: string;
  outcome: string;
}

const ENGINEERING_NOTES: Record<'01' | '02', DecisionNote[]> = {
  '01': [
    {
      title: 'Isolated MySQL Schemas vs. Shared tenant_id Column',
      tradeoff:
        'Choosing isolated schemas per tenant over a single shared-row table eliminated cross-tenant query leak risks and simplified per-client backups on a single Node.js codebase.',
      outcome: 'Zero cross-tenant leakage across 5+ paying clients and 500+ active users.',
    },
    {
      title: '3-Tier JWT + RBAC Middleware Chain',
      tradeoff:
        'Enforced role claims and tenant boundaries inside dedicated Express middleware rather than per-controller checks so new endpoints inherit strict access rules automatically.',
      outcome: 'Shipped 20+ documented REST APIs consistently across Next.js and mobile clients.',
    },
  ],
  '02': [
    {
      title: 'Client-Side Canvas Manipulation + S3 Asset Pipeline',
      tradeoff:
        'Keeping drag, resize, layer ordering, and filter previews local in React Native avoided server round-trips during editing while persisting final templates and exports in AWS S3.',
      outcome: 'Smooth real-time canvas responsiveness with instant Instagram, Facebook & WhatsApp export.',
    },
    {
      title: 'Reusable Business-Profile & Footer Metadata Injection',
      tradeoff:
        'Separated brand footer profiles in MySQL from static festival artwork so users update contact details once and auto-apply them across all template categories.',
      outcome: 'Consistent, branded exports without manually re-entering business details per poster.',
    },
  ],
};

export function EngineeringNotes({ projectNumber }: { projectNumber: string }) {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const notes =
    projectNumber === '01' ? ENGINEERING_NOTES['01'] : ENGINEERING_NOTES['02'];

  return (
    <div className="rounded-[20px] sm:rounded-[28px] bg-[#121212] border border-[#D7E2EA]/15 p-4 sm:p-6 mb-6 sm:mb-8">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="w-4 h-4 text-[#BBCCD7] shrink-0" />
        <h3 className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-[#D7E2EA]">
          Engineering Decisions &amp; Tradeoffs
        </h3>
      </div>

      <div className="divide-y divide-[#D7E2EA]/10">
        {notes.map((note, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={note.title} className="py-3 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setOpenIndex(isOpen ? -1 : idx);
                }}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <span className="text-sm font-medium text-[#D7E2EA] min-w-0">
                  {note.title}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#BBCCD7] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="mt-2.5 space-y-1.5 text-xs sm:text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                  <p>{note.tradeoff}</p>
                  <p className="text-[#BBCCD7]">Outcome: {note.outcome}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
