import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CREDENTIAL_CATEGORIES,
  VOLUNTEERING_HOURS,
  achievements,
  certifications,
  getCredentialValidity,
  portfolioStats,
  type Certification,
  type CredentialCategory,
} from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

type CategoryFilter = 'All' | CredentialCategory;

function Laurel({ side }: { side: 'l' | 'r' }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d9b46a] ${side === 'r' ? '-scale-x-100' : ''}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse
          key={y}
          cx={i < 2 ? 9 : 8 + i * 1.6}
          cy={y}
          rx="5"
          ry="2.2"
          fill="currentColor"
          opacity="0.85"
          transform={`rotate(-40 ${8 + i * 1.6} ${y})`}
        />
      ))}
    </svg>
  );
}

function getCardDate(c: Certification): string {
  if (c.completionDate) return c.completionDate;
  if (c.startDate && c.endDate) return `${c.startDate} – ${c.endDate}`;
  return c.issueDate ?? c.year;
}

export default function Achievements({
  onOpenCertificate,
}: {
  onOpenCertificate?: (certs: Certification[], index: number) => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredCount = useMemo(() => certifications.filter((c) => c.featured).length, []);

  const categoryCounts = useMemo(() => {
    const counts = new Map<CategoryFilter, number>();
    counts.set('All', certifications.length);
    for (const cat of CREDENTIAL_CATEGORIES) {
      counts.set(cat, certifications.filter((c) => c.category === cat).length);
    }
    return counts;
  }, []);

  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const isFiltering = selectedCategory !== 'All' || q.length > 0;

    return [...certifications]
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .filter((c) => {
        if (!showAll && !isFiltering && !c.featured) return false;
        if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;
        if (!q) return true;
        const haystack = [
          c.title,
          c.issuer,
          c.platform ?? '',
          c.category,
          c.credentialType,
          ...c.relevantTopics,
          ...(c.completedCourses ?? []),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
  }, [showAll, selectedCategory, searchQuery]);

  const handleCategoryClick = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    if (cat !== 'All') setShowAll(true);
  };

  return (
    <>
      <SectionHeading kicker="Highlights" title="Key Milestones" />

      <div className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [perspective:1400px]">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 50, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.9, delay: i * 0.06, ease: EASE }}
          >
            <Tilt max={8} className="group h-full rounded-2xl">
              <article className="relative flex h-full min-h-[300px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-5 pb-6 pt-7 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />
                <div className="relative flex items-center gap-1">
                  <Laurel side="l" />
                  <div className="px-1">
                    <p className="text-[9px] font-bold uppercase leading-tight tracking-[0.24em] text-[#d9b46a]">{a.laurel}</p>
                  </div>
                  <Laurel side="r" />
                </div>
                <h3 className="relative mt-5 font-display text-[1.95rem] leading-[0.94] tracking-wide text-bone">{a.title}</h3>
                <p className="relative mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9b46a]">{a.org}</p>
                <p className="relative mt-3.5 text-[13px] leading-relaxed text-bone/70">{a.detail}</p>
                {a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="relative mt-auto inline-flex min-h-10 items-center gap-1 pt-4 text-xs font-semibold tracking-wide text-bone underline decoration-[#d9b46a]/60 underline-offset-4 hover:decoration-[#d9b46a]"
                  >
                    Verify ↗
                  </a>
                )}
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* Certifications & Credentials Showcase */}
      <div id="credentials" className="gutter mt-20">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-crimson-2">Verified Portfolio</p>
            <h3 className="mt-1.5 font-display text-[clamp(2rem,4vw,3.1rem)] leading-none tracking-wide text-bone">
              Certifications &amp; Credentials
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-mist">
              Continuous learning across software engineering, artificial intelligence, data analytics, cloud computing, and product development.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { value: `${portfolioStats.credentialsCount}`, label: 'Credentials' },
              { value: `${featuredCount}`, label: 'Featured' },
              { value: `${portfolioStats.researchCount}`, label: 'Research Paper' },
              { value: `${VOLUNTEERING_HOURS}h`, label: 'Volunteering' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-ink-2 px-3.5 py-2 text-left"
              >
                <p className="font-display text-lg leading-none text-bone">{stat.value}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-smoke">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Search + View Toggle + Category Filters */}
        <div className="mt-5 flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <label htmlFor="cert-search" className="sr-only">
                Search certificates by title, issuer, platform, topic, or category
              </label>
              <input
                id="cert-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim()) setShowAll(true);
                }}
                placeholder="Search credentials by title, issuer, platform, or skill…"
                className="w-full rounded-xl border border-white/15 bg-ink-2 px-4 py-2.5 pr-9 text-sm text-bone placeholder:text-smoke focus:border-crimson-2 focus:outline-none focus:ring-1 focus:ring-crimson-2"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full px-1.5 py-0.5 text-xs text-mist hover:text-bone"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowAll(false);
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  !showAll && selectedCategory === 'All' && !searchQuery
                    ? 'bg-crimson text-bone'
                    : 'border border-white/15 bg-ink-2 text-mist hover:border-white/35 hover:text-bone'
                }`}
              >
                Featured ({featuredCount})
              </button>
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  showAll && selectedCategory === 'All'
                    ? 'bg-bone text-ink'
                    : 'border border-white/15 bg-ink-2 text-mist hover:border-white/35 hover:text-bone'
                }`}
              >
                View All Credentials ({certifications.length})
              </button>
            </div>
          </div>

          <div className="rail flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter credentials by category">
            {(['All', ...CREDENTIAL_CATEGORIES] as CategoryFilter[]).map((cat) => {
              const active = selectedCategory === cat;
              const count = categoryCounts.get(cat) ?? 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-bone text-ink font-semibold'
                      : 'border border-white/10 bg-ink-2 text-mist hover:border-white/30 hover:text-bone'
                  }`}
                >
                  {cat} <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate grid */}
        {filteredCerts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-white/10 bg-ink-2 p-8 text-center">
            <p className="text-sm text-mist">No credentials match &ldquo;{searchQuery}&rdquo; in {selectedCategory}.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setShowAll(true);
              }}
              className="mt-4 rounded-md bg-bone px-4 py-2 text-xs font-bold text-ink hover:bg-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert, idx) => {
              const validity = getCredentialValidity(cert);
              return (
                <article
                  key={cert.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10 transition duration-300 hover:-translate-y-0.5 hover:ring-white/30"
                >
                  {/* Thumbnail preserving aspect ratio without cropping certificate text */}
                  <button
                    type="button"
                    onClick={() => onOpenCertificate?.(filteredCerts, idx)}
                    className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-black/50 p-2 text-left"
                    aria-label={`View ${cert.title} certificate`}
                  >
                    <img
                      src={cert.thumbnail}
                      alt={`${cert.title} — ${cert.issuer}`}
                      loading="lazy"
                      className="h-full w-full rounded object-contain transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-2 top-2 flex items-center justify-between gap-2">
                      <span
                        className="rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-bone backdrop-blur-sm ring-1 ring-white/15"
                        style={{ borderLeft: `3px solid ${cert.accent}` }}
                      >
                        {cert.issuerBadge}
                      </span>
                      {cert.featured && (
                        <span className="rounded-md bg-crimson/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-bone">
                          Featured
                        </span>
                      )}
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-smoke">
                      <span>{cert.category}</span>
                      <span>{getCardDate(cert)}</span>
                    </div>

                    <h4 className="mt-2 text-base font-semibold leading-snug text-bone">{cert.title}</h4>
                    <p className="mt-1 text-xs text-mist">
                      {cert.issuer}
                      {cert.platform && cert.platform !== cert.issuer ? ` · ${cert.platform}` : ''}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-bone/85">
                        {cert.credentialType}
                      </span>
                      {validity.hasExpiration && (
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                            validity.isActive
                              ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30'
                              : 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30'
                          }`}
                        >
                          {validity.label}
                        </span>
                      )}
                      {cert.durationHours && (
                        <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[10px] text-mist">
                          {cert.durationHours} Hours
                        </span>
                      )}
                      {cert.durationWeeks && (
                        <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[10px] text-mist">
                          {cert.durationWeeks} Weeks
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cert.relevantTopics.slice(0, 4).map((topic) => (
                        <span key={topic} className="rounded-md bg-black/40 px-2 py-0.5 text-[10px] text-mist ring-1 ring-white/5">
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5 mt-4">
                      <button
                        type="button"
                        onClick={() => onOpenCertificate?.(filteredCerts, idx)}
                        className="inline-flex min-h-9 flex-1 items-center justify-center rounded-lg bg-bone px-3 py-1.5 text-xs font-bold text-ink transition hover:bg-white"
                      >
                        View Certificate
                      </button>

                      {cert.verificationUrl ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center justify-center rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-bone transition hover:border-white/50 hover:bg-white/[0.06]"
                        >
                          Verify ↗
                        </a>
                      ) : cert.verificationPortal ? (
                        <span
                          title={`Verify via on-certificate QR code at ${cert.verificationPortal}`}
                          className="inline-flex min-h-9 items-center rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px] font-medium text-smoke"
                        >
                          QR on Cert
                        </span>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
