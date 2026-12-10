import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { type ResearchPaper } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { useMedia } from '../hooks/useMedia';
import { EASE } from './fx';

export type ResearchModalTab = 'details' | 'reader';

/**
 * Interactive Research Paper modal showing structured capstone details,
 * directly verified evaluation results, and an embedded reader for the redacted public PDF.
 */
export default function ResearchModal({
  paper,
  initialTab = 'details',
  onClose,
}: {
  paper: ResearchPaper;
  initialTab?: ResearchModalTab;
  onClose: () => void;
}) {
  useScrollLock(true);
  const small = useMedia('(max-width: 767px)');
  const [tab, setTab] = useState<ResearchModalTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, paper.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[140] flex flex-col bg-black/92 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${paper.title} — Research Viewer`}
    >
      {/* Header */}
      <div className="gutter flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="min-w-0 max-w-full lg:max-w-[50%]">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">
            {paper.documentType} · {paper.institution}
          </p>
          <h2 className="truncate font-display text-xl leading-tight tracking-wide text-bone sm:text-2xl">
            {paper.shortTitle}
          </h2>
          <p className="truncate text-[11px] text-mist">{paper.contribution}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-0.5" role="tablist" aria-label="Research view tabs">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'details'}
              onClick={() => setTab('details')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                tab === 'details' ? 'bg-bone text-ink' : 'text-mist hover:text-bone'
              }`}
            >
              Overview &amp; Results
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'reader'}
              onClick={() => setTab('reader')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                tab === 'reader' ? 'bg-bone text-ink' : 'text-mist hover:text-bone'
              }`}
            >
              Read Paper PDF
            </button>
          </div>

          <a
            href={paper.publicDocumentUrl}
            download
            className="inline-flex h-9 items-center rounded-lg bg-bone px-3.5 text-xs font-bold text-ink transition hover:bg-white"
          >
            ⤓ Download Paper
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close research viewer"
            data-cursor="close"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Body */}
      <motion.div
        data-lenis-prevent
        className="gutter flex-1 overflow-y-auto py-6"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        {tab === 'reader' ? (
          <div className="mx-auto flex h-full max-w-5xl flex-col items-center gap-4">
            {small ? (
              <div className="w-full rounded-2xl bg-ink-2 p-4 text-center ring-1 ring-white/10">
                <img
                  src={paper.thumbnail}
                  alt={paper.title}
                  loading="lazy"
                  className="mx-auto max-h-[60vh] rounded-lg object-contain shadow-xl"
                />
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <a
                    href={paper.publicDocumentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center rounded-lg bg-bone px-4 py-2 text-xs font-bold text-ink"
                  >
                    Open Full 6-Page PDF ↗
                  </a>
                  <a
                    href={paper.publicDocumentUrl}
                    download
                    className="inline-flex min-h-10 items-center rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-bone"
                  >
                    ⤓ Download Copy
                  </a>
                </div>
              </div>
            ) : (
              <iframe
                src={`${paper.publicDocumentUrl}#view=FitH`}
                title={paper.title}
                loading="lazy"
                className="h-[74vh] w-full rounded-2xl bg-white ring-1 ring-white/15"
              />
            )}
          </div>
        ) : (
          <div className="mx-auto max-w-5xl space-y-6 pb-8">
            <div className="rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-crimson-2">{paper.domain}</p>
              <h3 className="mt-2 font-serif text-2xl leading-snug text-bone sm:text-3xl">{paper.title}</h3>
              <p className="mt-2 text-xs text-mist">{paper.authorsLabel}</p>
              <p className="mt-3 inline-block rounded-lg border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 text-[11px] text-amber-200">
                {paper.statusNote}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-bone/85">{paper.shortDescription}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10">
                <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-smoke">Research Objective</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-bone/85">{paper.objective}</p>
                <h4 className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-smoke">Dataset Scope</h4>
                <p className="mt-2 text-sm leading-relaxed text-mist">{paper.datasetSummary}</p>
              </div>
              <div className="rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10">
                <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-smoke">Problem Statement</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-bone/85">{paper.problemStatement}</p>
              </div>
            </div>

            {/* Verified empirical results */}
            <div className="rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-crimson-2">Verified Collaborative Findings</h4>
                  <p className="mt-1 text-xs text-mist">
                    Metrics recorded directly from the Capstone Research Paper experiments (80/20 stratified split, 2,200 records).
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {paper.evaluationMetrics.map((m) => (
                    <span key={m} className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-bone/90">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/15 text-[10px] uppercase tracking-[0.18em] text-smoke">
                      <th className="py-2.5 pr-4">Model / Method</th>
                      <th className="py-2.5 pr-4">Metric</th>
                      <th className="py-2.5 pr-4">Reported Result</th>
                      <th className="py-2.5">Experimental Scope</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {paper.verifiedResults.map((row) => (
                      <tr key={row.model} className="text-bone/85">
                        <td className="py-2.5 pr-4 font-semibold text-bone">{row.model}</td>
                        <td className="py-2.5 pr-4 text-mist">{row.metric}</td>
                        <td className="py-2.5 pr-4 font-mono text-crimson-2">{row.value}</td>
                        <td className="py-2.5 text-mist">{row.scope}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10">
                <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-smoke">Research Methodology</h4>
                <ul className="mt-3 space-y-1.5 text-xs text-bone/85">
                  {paper.methodology.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-2" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10">
                <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-smoke">Key Research Highlights</h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-bone/85">
                  {paper.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9b46a]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10">
              <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-smoke">Skills Demonstrated</h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {paper.skillsDemonstrated.map((skill) => (
                  <span key={skill} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-xs text-bone/90 ring-1 ring-white/10">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
