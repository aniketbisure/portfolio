import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, GitFork, Github, Globe, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { FadeIn } from './FadeIn';
import { SplitReveal } from './ScrollMotionPrimitives';
import { TiltCard } from './TiltCard';
import { playTap } from '../utils/soundEngine';

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface GitHubUser {
  public_repos: number;
  followers: number;
  html_url: string;
}

const EXCLUDED_REPOS = new Set([
  'youtube',
  'amazon_clone',
  'portfolio_html_1',
  'online_book_store',
]);

const CURATED_DESCRIPTIONS: Record<string, string> = {
  'ToyBox-Ecommerce-Application':
    'Full-stack TypeScript e-commerce storefront deployed live on Vercel.',
  'Split-PDF':
    'Lightweight JavaScript web utility for splitting PDF pages, live on Vercel.',
  'Mrs.-Maltitai-Pacharne-Website':
    'Responsive informational website built with SCSS and deployed on Vercel.',
  'Reverse_Engineering_kit-':
    'TypeScript developer toolkit and reverse-engineering reference utilities.',
  Savit_Interactive:
    'Interactive TypeScript frontend application exploring modern web UI patterns.',
  trrip_task:
    'TypeScript full-stack engineering assessment focused on clean API and UI state.',
};

function toSafeExternalUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#7DD3FC',
  JavaScript: '#F5B841',
  SCSS: '#F472B6',
  HTML: '#FB923C',
  CSS: '#A78BFA',
};

const CACHE_KEY = 'aniket_github_cache_v1';
const CACHE_TTL_MS = 30 * 60 * 1000;

const FALLBACK_PROFILE: GitHubUser = {
  public_repos: 18,
  followers: 6,
  html_url: 'https://github.com/aniketbisure',
};

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: 'ToyBox-Ecommerce-Application',
    html_url: 'https://github.com/aniketbisure/ToyBox-Ecommerce-Application',
    homepage: 'https://toy-box-ecommerce-application.vercel.app',
    description: CURATED_DESCRIPTIONS['ToyBox-Ecommerce-Application'],
    language: 'TypeScript',
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-08-15T00:00:00Z',
    fork: false,
  },
  {
    id: 2,
    name: 'Split-PDF',
    html_url: 'https://github.com/aniketbisure/Split-PDF',
    homepage: 'https://split-pdf-delta.vercel.app',
    description: CURATED_DESCRIPTIONS['Split-PDF'],
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-07-10T00:00:00Z',
    fork: false,
  },
  {
    id: 3,
    name: 'Mrs.-Maltitai-Pacharne-Website',
    html_url: 'https://github.com/aniketbisure/Mrs.-Maltitai-Pacharne-Website',
    homepage: 'https://mrs-maltitai-pacharne-website.vercel.app',
    description: CURATED_DESCRIPTIONS['Mrs.-Maltitai-Pacharne-Website'],
    language: 'SCSS',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-05-20T00:00:00Z',
    fork: false,
  },
  {
    id: 4,
    name: 'Savit_Interactive',
    html_url: 'https://github.com/aniketbisure/Savit_Interactive',
    homepage: null,
    description: CURATED_DESCRIPTIONS.Savit_Interactive,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-06-12T00:00:00Z',
    fork: false,
  },
  {
    id: 5,
    name: 'trrip_task',
    html_url: 'https://github.com/aniketbisure/trrip_task',
    homepage: null,
    description: CURATED_DESCRIPTIONS.trrip_task,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-06-01T00:00:00Z',
    fork: false,
  },
  {
    id: 6,
    name: 'Reverse_Engineering_kit-',
    html_url: 'https://github.com/aniketbisure/Reverse_Engineering_kit-',
    homepage: null,
    description: CURATED_DESCRIPTIONS['Reverse_Engineering_kit-'],
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-04-18T00:00:00Z',
    fork: false,
  },
];

export function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [profile, setProfile] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isFallback, setIsFallback] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'live'>('all');

  useEffect(() => {
    let cancelled = false;

    async function loadGitHub() {
      try {
        const cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            ts?: number;
            profile?: GitHubUser;
            repos?: GitHubRepo[];
          };
          if (
            typeof cached.ts === 'number' &&
            Date.now() - cached.ts < CACHE_TTL_MS &&
            Array.isArray(cached.repos) &&
            cached.repos.length > 0
          ) {
            if (!cancelled) {
              if (cached.profile) setProfile(cached.profile);
              setRepos(cached.repos);
              setLoading(false);
            }
            return;
          }
        }
      } catch {
        // ignore cache read errors
      }

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/aniketbisure'),
          fetch(
            'https://api.github.com/users/aniketbisure/repos?sort=updated&per_page=30'
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API request failed');
        }

        const userData = (await userRes.json()) as Partial<GitHubUser>;
        const rawRepos = await reposRes.json();
        const repoData: GitHubRepo[] = Array.isArray(rawRepos) ? rawRepos : [];

        if (!cancelled) {
          const nextProfile: GitHubUser | null =
            typeof userData?.public_repos === 'number' &&
            typeof userData?.followers === 'number'
              ? {
                  public_repos: userData.public_repos,
                  followers: userData.followers,
                  html_url:
                    toSafeExternalUrl(userData.html_url) ??
                    'https://github.com/aniketbisure',
                }
              : null;

          if (nextProfile) {
            setProfile(nextProfile);
          }

          const filtered = repoData
            .filter(
              (r) =>
                r &&
                typeof r.name === 'string' &&
                !r.fork &&
                !EXCLUDED_REPOS.has(r.name.toLowerCase())
            )
            .sort((a, b) => {
              const aLive = toSafeExternalUrl(a.homepage) ? 1 : 0;
              const bLive = toSafeExternalUrl(b.homepage) ? 1 : 0;
              if (aLive !== bLive) return bLive - aLive;
              const aTs = a.language === 'TypeScript' ? 1 : 0;
              const bTs = b.language === 'TypeScript' ? 1 : 0;
              if (aTs !== bTs) return bTs - aTs;
              return (b.stargazers_count || 0) - (a.stargazers_count || 0);
            })
            .slice(0, 6);

          const finalRepos = filtered.length ? filtered : repoData.slice(0, 6);
          setRepos(finalRepos);
          setIsFallback(false);
          setLoading(false);

          try {
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({
                ts: Date.now(),
                profile: nextProfile,
                repos: finalRepos,
              })
            );
          } catch {
            // ignore storage quota errors
          }
        }
      } catch {
        if (!cancelled) {
          setProfile(FALLBACK_PROFILE);
          setRepos(FALLBACK_REPOS);
          setIsFallback(true);
          setError(false);
          setLoading(false);
        }
      }
    }

    loadGitHub();
    return () => {
      cancelled = true;
    };
  }, []);

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return '';
    }
  };

  const languageStats = useMemo(() => {
    const counts = new Map<string, number>();
    let total = 0;
    for (const repo of repos) {
      if (!repo.language) continue;
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      total += 1;
    }
    if (!total) return [];
    return Array.from(counts.entries())
      .map(([lang, count]) => ({
        lang,
        pct: Math.round((count / total) * 100),
        color: LANGUAGE_COLORS[lang] ?? '#BBCCD7',
      }))
      .sort((a, b) => b.pct - a.pct);
  }, [repos]);

  const visibleRepos = useMemo(() => {
    if (filterMode === 'live') {
      return repos.filter((r) => Boolean(toSafeExternalUrl(r.homepage)));
    }
    return repos;
  }, [filterMode, repos]);

  return (
    <section
      id="github"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-2 pb-10 sm:pb-14 relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn
          delay={0}
          y={30}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-6 sm:mb-8 pb-5 border-b border-[#D7E2EA]/15"
        >
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/55 mb-2">
              Open Source &amp; Deployed Builds
            </p>
            <SplitReveal>
              <h2 className="hero-heading text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-none">
                GitHub Activity
              </h2>
            </SplitReveal>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-6">
            {profile && (
              <div className="flex items-center gap-4 sm:gap-5 text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                <span className="tabular-nums">
                  {profile.public_repos} Repositories
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {profile.followers} Followers
                </span>
                {isFallback && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#BBCCD7]">Cached Snapshot</span>
                  </>
                )}
              </div>
            )}

            <a
              href="https://github.com/aniketbisure"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTap()}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/70 px-5 py-2 sm:px-6 sm:py-2.5 text-[11px] sm:text-xs uppercase tracking-widest font-medium text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap max-w-full"
            >
              <Github className="w-4 h-4 shrink-0" />
              <span className="truncate">github.com/aniketbisure</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </FadeIn>

        {!loading && !error && repos.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            {languageStats.length > 0 && (
              <div className="flex-1 max-w-md space-y-2">
                <div className="h-1.5 w-full rounded-full bg-[#181818] overflow-hidden flex">
                  {languageStats.map((item) => (
                    <div
                      key={item.lang}
                      style={{
                        width: `${item.pct}%`,
                        backgroundColor: item.color,
                      }}
                      title={`${item.lang} ${item.pct}%`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-wider text-[#D7E2EA]/65 tabular-nums">
                  {languageStats.map((item) => (
                    <span key={item.lang} className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>
                        {item.lang} · {item.pct}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="inline-flex flex-wrap sm:flex-nowrap max-w-full items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-[#121212] border border-[#D7E2EA]/15 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setFilterMode('all');
                }}
                className={`relative px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  filterMode === 'all'
                    ? 'text-[#0C0C0C]'
                    : 'text-[#D7E2EA]/65 hover:text-white'
                }`}
              >
                {filterMode === 'all' && (
                  <motion.span
                    layoutId="githubFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                  />
                )}
                <span className="relative z-10">
                  All Highlighted ({repos.length})
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setFilterMode('live');
                }}
                className={`relative px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  filterMode === 'live'
                    ? 'text-[#0C0C0C]'
                    : 'text-[#D7E2EA]/65 hover:text-white'
                }`}
              >
                {filterMode === 'live' && (
                  <motion.span
                    layoutId="githubFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                  />
                )}
                <span className="relative z-10">Live Deployments</span>
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-48 rounded-[22px] sm:rounded-[28px] border border-[#D7E2EA]/10 bg-[#121212] p-5 sm:p-6 animate-pulse flex flex-col justify-between"
              >
                <div className="h-4 w-1/2 bg-[#D7E2EA]/10 rounded" />
                <div className="h-3 w-5/6 bg-[#D7E2EA]/10 rounded" />
                <div className="h-3 w-1/3 bg-[#D7E2EA]/10 rounded" />
              </div>
            ))}
          </div>
        ) : error || repos.length === 0 ? (
          <div className="rounded-[22px] sm:rounded-[28px] border border-[#D7E2EA]/15 bg-[#121212] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold uppercase text-[#D7E2EA] mb-1">
                Explore Repositories on GitHub
              </h3>
              <p className="text-sm font-light text-[#D7E2EA]/65">
                Live GitHub repository preview is temporarily unavailable. Visit github.com/aniketbisure directly to view code and commits.
              </p>
            </div>
            <a
              href="https://github.com/aniketbisure"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs uppercase tracking-widest font-medium text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap shrink-0"
            >
              Open GitHub <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : visibleRepos.length === 0 ? (
          <div className="rounded-[22px] sm:rounded-[28px] border border-[#D7E2EA]/15 bg-[#121212] p-6 text-center text-sm text-[#D7E2EA]/65">
            No live-hosted repositories matched this filter. Switch back to All Highlighted to view all repositories.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleRepos.map((repo, idx) => {
              const summary =
                CURATED_DESCRIPTIONS[repo.name] ??
                (repo.description && repo.description.trim() !== repo.name
                  ? repo.description
                  : `${repo.language || 'Full-stack'} project repository by Aniket Bisure.`);
              const safeRepoUrl =
                toSafeExternalUrl(repo.html_url) ??
                'https://github.com/aniketbisure';
              const safeLiveUrl = toSafeExternalUrl(repo.homepage);

              return (
                <FadeIn key={repo.id} delay={idx * 0.06} y={20} className="min-w-0">
                  <TiltCard
                    maxTilt={4}
                    className="h-full rounded-[22px] sm:rounded-[28px]"
                  >
                    <div
                      data-cursor="Open"
                      className="h-full rounded-[22px] sm:rounded-[28px] border border-[#D7E2EA]/15 bg-[#121212] p-5 sm:p-6 flex flex-col justify-between gap-5 hover:border-[#D7E2EA]/45 transition-colors min-w-0"
                    >
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-2 min-w-0">
                        <a
                          href={safeRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base sm:text-lg font-semibold text-[#D7E2EA] hover:text-white truncate min-w-0"
                        >
                          {repo.name}
                        </a>
                        <div className="flex items-center gap-2.5 text-xs text-[#D7E2EA]/60 tabular-nums shrink-0 mt-0.5">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-[#BBCCD7]" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ForkIcon />
                            {repo.forks_count}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/65 line-clamp-2 leading-relaxed">
                        {summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#D7E2EA]/10 text-xs min-w-0">
                      <div className="flex items-center gap-2 text-[#D7E2EA]/55 truncate min-w-0">
                        <span>{repo.language || 'Code'}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatDate(repo.updated_at)}</span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 uppercase tracking-wider font-medium">
                        {safeLiveUrl && (
                          <a
                            href={safeLiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playTap()}
                            className="inline-flex items-center gap-1 text-[#BBCCD7] hover:text-white transition-colors"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            Live
                          </a>
                        )}
                        <a
                          href={safeRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playTap()}
                          className="inline-flex items-center gap-1 text-[#D7E2EA]/75 hover:text-white transition-colors"
                        >
                          Code
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                  </TiltCard>
                </FadeIn>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function ForkIcon() {
  return <GitFork className="w-3.5 h-3.5 text-[#BBCCD7]" />;
}
