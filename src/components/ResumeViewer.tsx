import { motion } from 'framer-motion';
import {
  certifications,
  getResumeVariant,
  normalizeAsciiHyphens,
  portfolioStats,
  researchPapers,
  resumeContact,
  resumeEducation,
  resumeResearch,
  resumeVariants,
  formatResumeCertification,
  type ResumeRoleId,
} from '../data/portfolio';
import { EASE, Magnetic, SectionHeading } from './fx';

/**
 * THE FULL STORY — dark cinematic resume overview + Active Track actions.
 * The pure white A4 document opens only when the visitor intentionally clicks
 * "View PDF" or "Download Resume", keeping the portfolio landing experience 100% dark.
 */
export default function ResumeSection({
  role,
  onRoleChange,
  onView,
}: {
  role: ResumeRoleId;
  onRoleChange: (r: ResumeRoleId) => void;
  onView: () => void;
}) {
  const activeResume = getResumeVariant(role);

  return (
    <>
      <SectionHeading
        kicker="The screenplay"
        title="The Full Story"
        aside={
          <p className="max-w-xs text-sm text-mist">
            Select a target role track to inspect the tailored overview, open the white 1-page A4 PDF, or download directly.
          </p>
        }
      />

      {/* Dark role selector tabs — never white-filled even when active */}
      <div className="rail gutter mb-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Resume role tracks">
        {resumeVariants.map((variant) => {
          const active = variant.id === role;
          return (
            <button
              key={variant.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onRoleChange(variant.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                active
                  ? 'border border-crimson-2/85 bg-crimson/20 text-bone shadow-[0_0_24px_rgba(229,19,43,0.22)]'
                  : 'border border-white/10 bg-ink-2 text-mist hover:border-white/25 hover:text-bone'
              }`}
            >
              <span className="relative">{variant.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <ResumeOverviewPanel role={role} />
        </motion.div>

        {/* Sticky dark Active Track panel */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">Active Track</p>
          <p className="mt-1.5 font-serif text-3xl italic leading-tight text-bone">{activeResume.roleTitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-mist">{activeResume.trackDescription}</p>

          <div className="mt-6 flex flex-col gap-3">
            <Magnetic className="w-full">
              <button
                type="button"
                data-cursor="view"
                onClick={onView}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-ink-3 px-6 text-sm font-bold text-bone transition hover:border-crimson-2 hover:bg-crimson/20 hover:text-white"
              >
                ▶ View {activeResume.shortLabel} PDF
              </button>
            </Magnetic>
            <Magnetic className="w-full">
              <a
                href={activeResume.pdfPath}
                download={activeResume.filename}
                data-cursor="link"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-crimson/45 bg-ink-2 px-6 text-sm font-semibold text-bone transition hover:border-crimson-2 hover:bg-crimson/25 hover:text-white"
              >
                ⤓ Download {activeResume.shortLabel} Resume
              </a>
            </Magnetic>
          </div>

          {/* 2x2 crisp dark stats grid so every label stays legible without clipping */}
          <dl className="mt-8 grid grid-cols-2 gap-2.5">
            {[
              { v: String(portfolioStats.projectsCount), k: 'PROJECTS' },
              { v: String(certifications.length), k: 'CREDENTIALS' },
              { v: String(researchPapers.length), k: 'RESEARCH' },
              { v: String(resumeVariants.length), k: 'RESUMES' },
            ].map((s) => (
              <div
                key={s.k}
                className="rounded-xl border border-white/10 bg-ink-2 px-3.5 py-3.5 text-center transition hover:border-white/25"
              >
                <dd className="font-display text-3xl leading-none text-bone">{s.v}</dd>
                <dt className="mt-1.5 whitespace-nowrap text-[10px] font-bold tracking-[0.16em] text-smoke">
                  {s.k}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}

/**
 * Dark cinematic overview card presenting the selected role's structured resume data
 * on dark surfaces without embedding a white PDF sheet in the main page.
 */
export function ResumeOverviewPanel({ role = 'sde' }: { role?: ResumeRoleId }) {
  const variant = getResumeVariant(role);

  return (
    <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#121218,#0b0b10)] p-6 shadow-2xl sm:p-8">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent"
      />

      {/* Candidate header (strictly no coding profiles, no fixed role subtitle below name) */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">
            {variant.roleTitle} Track · 1-Page A4 PDF
          </p>
          <h3 className="mt-1.5 font-display text-[clamp(1.85rem,4vw,2.9rem)] leading-none tracking-wide text-bone">
            {resumeContact.fullName}
          </h3>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-mist">
            <a href={resumeContact.phoneHref} className="hover:text-bone">
              {resumeContact.phone}
            </a>
            <span aria-hidden className="text-smoke">|</span>
            <a href={resumeContact.emailHref} className="hover:text-bone">
              {resumeContact.email}
            </a>
            <span aria-hidden className="text-smoke">|</span>
            <a href={resumeContact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
              {resumeContact.linkedinLabel} ↗
            </a>
            <span aria-hidden className="text-smoke">|</span>
            <a href={resumeContact.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
              {resumeContact.githubLabel} ↗
            </a>
          </div>
        </div>

        <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[10px] text-mist">
          A4 · Single Column
        </span>
      </header>

      {/* Summary */}
      <section className="mt-5">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Professional Summary</h4>
        <p className="mt-2 text-xs leading-relaxed text-bone/85 sm:text-[13px]">
          {normalizeAsciiHyphens(variant.summary)}
        </p>
      </section>

      {/* Skills */}
      <section className="mt-6 border-t border-white/10 pt-5">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">
          {variant.id === 'business' || variant.id === 'product-analyst' || variant.id === 'apm'
            ? 'Core Competencies & Skills'
            : 'Technical Skills'}
        </h4>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {variant.skills.map((group) => (
            <div key={group.label} className="rounded-xl border border-white/10 bg-black/30 p-3.5">
              <p className="text-[11px] font-semibold text-bone">{normalizeAsciiHyphens(group.label)}</p>
              <p className="mt-1 text-xs leading-relaxed text-mist">{normalizeAsciiHyphens(group.items)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Overview */}
      <section className="mt-6 border-t border-white/10 pt-5">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">
          Projects (Latest First)
        </h4>
        <div className="mt-3 space-y-3">
          {variant.projects.map((p, idx) => (
            <div key={p.title} className="rounded-xl border border-white/10 bg-black/25 p-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-bone">
                  <span className="mr-1.5 font-mono text-[10px] text-crimson-2">0{idx + 1}</span>
                  {p.title}{' '}
                  <span className="font-normal text-mist">- {normalizeAsciiHyphens(p.subtitle)}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="whitespace-nowrap font-medium text-smoke">
                    {normalizeAsciiHyphens(p.period)}
                  </span>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded border border-crimson-2/50 bg-crimson/20 px-2 py-0.5 text-[10px] font-semibold text-bone transition hover:bg-crimson"
                    >
                      Live ↗
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded border border-white/15 bg-black/40 px-2 py-0.5 text-[10px] font-medium text-mist transition hover:border-white/40 hover:text-bone"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
              {p.status && (
                <p className="mt-0.5 text-[11px] font-medium text-[#d9b46a]">Status: {p.status}</p>
              )}
              <p className="mt-1 text-[11px] text-mist">{normalizeAsciiHyphens(p.stack)}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-bone/80">
                {normalizeAsciiHyphens(p.bullets[0])}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education + Selected Credentials */}
      <section className="mt-6 grid gap-5 border-t border-white/10 pt-5 md:grid-cols-2">
        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Education</h4>
          <div className="mt-2.5 space-y-2">
            {resumeEducation.map((ed, idx) => (
              <div key={ed.institution} className="text-xs">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-semibold text-bone">{ed.institution}</p>
                  <span className="shrink-0 font-mono text-[11px] text-smoke">{ed.period}</span>
                </div>
                <p className="text-[11px] text-mist">{ed.qualification}</p>
                {idx === 0 && (
                  <p className="mt-1 text-[11px] leading-relaxed text-bone/75">
                    <span className="font-semibold text-bone/90">Relevant Coursework:</span>{' '}
                    {variant.relevantCoursework.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">
            Training &amp; Certifications ({variant.certificationsAndTraining.length})
          </h4>
          <ul className="mt-2.5 space-y-1.5 text-xs text-mist">
            {variant.certificationsAndTraining.map((c) => (
              <li key={c.title} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson-2" />
                <span>{formatResumeCertification(c)}</span>
              </li>
            ))}
          </ul>
          {variant.includeResearch && (
            <p className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] text-mist">
              <strong className="text-bone">Includes Research:</strong> {resumeResearch.title}
            </p>
          )}
        </div>
      </section>
    </article>
  );
}
