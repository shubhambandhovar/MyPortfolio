import { motion } from 'framer-motion';
import { portfolioStats, researchPapers, type ResearchPaper } from '../data/portfolio';
import { type ResearchModalTab } from './ResearchModal';
import { EASE, Magnetic, SectionHeading } from './fx';

/**
 * Dedicated Research & Academic Work section (intentionally separate from the 5 featured projects).
 */
export default function Research({
  onOpenPaper,
}: {
  onOpenPaper: (paper: ResearchPaper, tab: ResearchModalTab) => void;
}) {
  const paper = researchPapers[0];

  return (
    <>
      <SectionHeading
        kicker="Academic Research"
        title="Research & Academic Work"
        aside="Capstone AI & machine learning study — distinct from the five featured engineering projects."
      />

      <div className="gutter space-y-8">
        {/* Dynamic portfolio metrics bar */}
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            { value: String(portfolioStats.projectsCount), label: 'Total Projects', note: `${portfolioStats.featuredProjectsCount} Featured • ${portfolioStats.additionalProjectsCount} Additional` },
            { value: String(portfolioStats.credentialsCount), label: 'Certificates & Credentials', note: '7 verified categories' },
            { value: String(portfolioStats.researchCount), label: 'Academic Research Paper', note: 'Capstone First Author' },
            { value: `${portfolioStats.volunteeringHours} Hours`, label: 'Community Volunteering', note: 'BRASS SANSTHAAN NGO' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-ink-2 p-4 ring-1 ring-white/10">
              <dd className="font-display text-3xl leading-none text-bone sm:text-4xl">{stat.value}</dd>
              <dt className="mt-1.5 text-xs font-semibold text-bone/90">{stat.label}</dt>
              <p className="mt-0.5 text-[11px] text-smoke">{stat.note}</p>
            </div>
          ))}
        </dl>

        {/* Main Academic Paper Showcase Card */}
        <motion.article
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.75, ease: EASE }}
          className="overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/15"
        >
          <div className="grid lg:grid-cols-[300px_1fr]">
            {/* Paper first-page thumbnail */}
            <button
              type="button"
              onClick={() => onOpenPaper(paper, 'reader')}
              aria-label={`Read ${paper.title}`}
              className="group relative flex items-center justify-center bg-black/50 p-5 text-left transition hover:bg-black/70"
            >
              <img
                src={paper.thumbnail}
                alt={`${paper.title} first page preview`}
                loading="lazy"
                className="max-h-[340px] w-auto rounded-lg object-contain shadow-2xl ring-1 ring-white/15 transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-bone ring-1 ring-white/20">
                PDF · 6 Pages
              </span>
            </button>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">
                  <span>{paper.documentType}</span>
                  <span aria-hidden>·</span>
                  <span className="text-[#d9b46a]">{paper.institution}</span>
                </div>

                <h3 className="mt-2 font-serif text-2xl leading-snug text-bone sm:text-3xl">{paper.title}</h3>
                <p className="mt-1.5 text-xs font-medium text-mist">{paper.contribution}</p>
                <p className="mt-3 text-sm leading-relaxed text-bone/80">{paper.shortDescription}</p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-black/35 p-3 ring-1 ring-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-smoke">Best Supervised</p>
                    <p className="mt-1 font-display text-2xl leading-none text-bone">99.32%</p>
                    <p className="mt-0.5 text-[11px] text-mist">Random Forest (F1 0.99)</p>
                  </div>
                  <div className="rounded-xl bg-black/35 p-3 ring-1 ring-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-smoke">Hybrid Fuzzy Match</p>
                    <p className="mt-1 font-display text-2xl leading-none text-bone">79.77%</p>
                    <p className="mt-0.5 text-[11px] text-mist">K-Means Top-3 Ranked Score</p>
                  </div>
                  <div className="rounded-xl bg-black/35 p-3 ring-1 ring-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-smoke">Dataset Scope</p>
                    <p className="mt-1 font-display text-2xl leading-none text-bone">2,200</p>
                    <p className="mt-0.5 text-[11px] text-mist">Samples · 22 Crops · 7 Features</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {paper.skillsDemonstrated.slice(0, 7).map((skill) => (
                    <span key={skill} className="rounded-md bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-mist ring-1 ring-white/10">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => onOpenPaper(paper, 'details')}
                    className="inline-flex min-h-10 items-center rounded-lg bg-bone px-4 py-2 text-xs font-bold text-ink transition hover:bg-white"
                  >
                    View Research Details
                  </button>
                </Magnetic>
                <button
                  type="button"
                  onClick={() => onOpenPaper(paper, 'reader')}
                  className="inline-flex min-h-10 items-center rounded-lg border border-white/25 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-bone transition hover:border-white/50 hover:bg-white/[0.1]"
                >
                  Read Research Paper
                </button>
                <a
                  href={paper.publicDocumentUrl}
                  download
                  className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-mist transition hover:border-white/35 hover:text-bone"
                >
                  ⤓ Download Paper
                </a>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </>
  );
}
