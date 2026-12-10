import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { allProjects, type Project } from '../data/portfolio';
import { getProjectPreviewSpec, type ProjectPreviewMode } from '../data/projectPreviews';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, Magnetic } from './fx';
import { ProjectArt } from './Poster';

const block = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: EASE } },
};

type DetailTab = 'overview' | 'modules' | 'architecture' | 'strategy';

export default function ProjectModal({
  project,
  onClose,
  onSwitch,
  onOpenViewer,
}: {
  project: Project;
  onClose: () => void;
  onSwitch: (p: Project) => void;
  onOpenViewer?: (p: Project, mode?: ProjectPreviewMode) => void;
}) {
  useScrollLock(true);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [tab, setTab] = useState<DetailTab>('overview');
  const [openModule, setOpenModule] = useState<string | null>(null);
  const previewSpec = getProjectPreviewSpec(project.id);

  const ordered = [...allProjects].sort((a, b) => a.displayOrder - b.displayOrder);
  const idx = ordered.findIndex((p) => p.id === project.id);
  const prevProject = ordered[(idx - 1 + ordered.length) % ordered.length];
  const nextProject = ordered[(idx + 1) % ordered.length];
  const more = ordered.filter((p) => p.id !== project.id);

  const hasFeaturesTab = Boolean(
    project.features?.length || project.plannedCapabilities?.length || project.modules?.length,
  );

  const hasArchitectureTab = Boolean(
    project.implementedTechnologies?.length ||
      project.proposedTechnologies?.length ||
      project.architecture ||
      project.technicalHighlights?.length ||
      project.workflows ||
      project.conceptualDataModel?.length ||
      project.safetyAndTrust?.length,
  );

  const hasStrategyTab = Boolean(
    project.aiCapabilities?.length ||
      project.ecosystem?.length ||
      project.productAnalysis?.length ||
      project.analyticsMetrics?.length ||
      project.roadmap?.length,
  );

  const tabs: { id: DetailTab; label: string }[] = [
    { id: 'overview', label: 'Overview & Problem' },
    ...(hasFeaturesTab ? [{ id: 'modules' as const, label: 'Features & Modules' }] : []),
    ...(hasArchitectureTab ? [{ id: 'architecture' as const, label: 'Tech & Architecture' }] : []),
    ...(hasStrategyTab ? [{ id: 'strategy' as const, label: 'AI, Product & Roadmap' }] : []),
  ];

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSwitch(nextProject);
      if (e.key === 'ArrowLeft') onSwitch(prevProject);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose, onSwitch, nextProject, prevProject]);

  useEffect(() => {
    setTab('overview');
    setOpenModule(project.modules?.[0]?.name ?? null);
    scroller.current?.scrollTo({ top: 0 });
  }, [project]);

  return (
    <motion.div className="fixed inset-0 z-[140]" role="dialog" aria-modal="true" aria-labelledby={`title-${project.id}-modal`}>
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <div ref={scroller} data-lenis-prevent className="absolute inset-0 overflow-y-auto overscroll-contain" onClick={onClose}>
        <motion.div
          className="relative mx-auto min-h-full max-w-5xl bg-ink-2 shadow-2xl sm:my-10 sm:min-h-0 sm:rounded-2xl"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 30, transition: { duration: 0.3 } }}
        >
          {/* billboard */}
          <div className="relative h-[50vh] min-h-[320px] overflow-hidden sm:rounded-t-2xl">
            <motion.div layoutId={`art-${project.id}`} className="absolute inset-0" transition={{ duration: 0.7, ease: EASE }}>
              <ProjectArt project={project} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/35 to-transparent" />

            <div className="absolute left-5 top-[max(1rem,env(safe-area-inset-top))] z-10 flex items-center gap-2 sm:left-10">
              <button
                type="button"
                onClick={() => onSwitch(prevProject)}
                aria-label={`Previous project: ${prevProject.title}`}
                className="rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-semibold text-bone backdrop-blur transition hover:border-white/60"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => onSwitch(nextProject)}
                aria-label={`Next project: ${nextProject.title}`}
                className="rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-semibold text-bone backdrop-blur transition hover:border-white/60"
              >
                Next →
              </button>
              <span className="hidden rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-mist backdrop-blur sm:inline-block">
                {String(idx + 1).padStart(2, '0')} / {String(ordered.length).padStart(2, '0')}
              </span>
            </div>

            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              data-cursor="close"
              aria-label="Close project"
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-lg text-bone backdrop-blur transition hover:bg-black"
            >
              ✕
            </button>

            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-10">
              <motion.div className="mb-2 flex flex-wrap items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
                <span className="font-display text-xl tracking-normal text-crimson-2">S</span>
                <span className="text-[11px] font-bold tracking-[0.34em] text-bone/80">ORIGINAL</span>
                {project.isLatest && (
                  <span className="rounded-full bg-crimson px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white">
                    Latest Project
                  </span>
                )}
                <span className="rounded-full border border-white/25 bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold text-bone/90 backdrop-blur">
                  {project.status}
                </span>
              </motion.div>
              <motion.h2
                id={`title-${project.id}-modal`}
                layoutId={`title-${project.id}`}
                className="font-display text-[clamp(2.6rem,7.5vw,5.6rem)] leading-[0.86] tracking-wide text-bone"
                transition={{ duration: 0.7, ease: EASE }}
              >
                {project.title}
              </motion.h2>
              <p className="mt-1.5 text-sm font-medium text-bone/85 sm:text-base">{project.subtitle}</p>
            </div>
          </div>

          <motion.div className="px-5 pb-12 sm:px-10" initial="hidden" animate="show" transition={{ staggerChildren: 0.06, delayChildren: 0.15 }}>
            <motion.div variants={block} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mist">
              <span className="font-semibold text-[#46e3a8]">{project.duration ?? project.year}</span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span>{project.projectType}</span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span>{project.genre}</span>
            </motion.div>

            <motion.p variants={block} className="mt-4 max-w-3xl text-base leading-relaxed text-bone sm:text-lg">
              {project.logline}
            </motion.p>

            {(previewSpec || project.github || project.liveUrl || project.sourceStatus === 'Private Repository') && (
              <motion.div variants={block} className="mt-5 flex flex-wrap items-center gap-2.5">
                {previewSpec && onOpenViewer &&
                  previewSpec.tabs.map((viewerTab, idx) => (
                    <Magnetic key={viewerTab.id}>
                      <button
                        type="button"
                        onClick={() => onOpenViewer(project, viewerTab.id)}
                        className={`flex min-h-11 items-center gap-2 rounded-md px-4 text-xs font-bold transition sm:text-sm ${
                          idx === 0
                            ? 'border border-crimson-2/75 bg-crimson/85 text-white hover:bg-crimson'
                            : 'border border-white/20 bg-white/10 text-bone hover:bg-white/20'
                        }`}
                      >
                        {viewerTab.label}
                      </button>
                    </Magnetic>
                  ))}
                {project.liveUrl && (
                  <Magnetic>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      aria-label={`Visit ${project.title} Live Website`}
                      className="flex min-h-11 items-center gap-2 rounded-md bg-bone px-4 text-xs font-bold text-ink transition hover:bg-white sm:text-sm"
                    >
                      Visit Live Website ↗
                    </a>
                  </Magnetic>
                )}
                {project.github && (
                  <Magnetic>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      className="flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-ink px-4 text-xs font-bold text-bone transition hover:border-bone hover:bg-black sm:text-sm"
                    >
                      GitHub ↗
                    </a>
                  </Magnetic>
                )}
                {previewSpec?.downloads.map((d) => (
                  <a
                    key={d.url}
                    href={d.url}
                    download
                    className="flex min-h-11 items-center gap-1.5 rounded-md border border-white/15 bg-black/50 px-3.5 text-xs font-semibold text-mist transition hover:border-white/30 hover:text-bone"
                  >
                    ⤓ {d.label}
                  </a>
                ))}
                {!project.github && project.sourceStatus === 'Private Repository' && (
                  <span className="inline-flex min-h-11 items-center rounded-md border border-amber-400/30 bg-amber-500/10 px-4 text-xs font-semibold text-amber-200">
                    Private GitHub Repository (Local Source Verified)
                  </span>
                )}
              </motion.div>
            )}

            {/* project scope */}
            {project.proofPoints && project.proofPoints.length > 0 && (
              <motion.section variants={block} className="mt-8">
                <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Project Scope</h3>
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-4">
                  {project.proofPoints.map((m, i) => (
                    <div key={m.label} className="bg-ink p-4">
                      <p className="font-display text-2xl leading-none tracking-wide text-bone sm:text-3xl" style={{ color: i === 0 ? project.palette.accent : undefined }}>
                        {m.value}
                      </p>
                      <p className="mt-2 text-xs leading-snug text-mist">{m.label}</p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* detail navigation tabs */}
            <div className="rail mt-10 flex gap-2 overflow-x-auto border-b border-white/10 pb-3" role="tablist" aria-label="Project detail sections">
              {tabs.map((t) => {
                const active = t.id === tab;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(t.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                      active ? 'bg-bone text-ink' : 'border border-white/10 text-mist hover:border-white/30 hover:text-bone'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {tab === 'overview' && (
                <motion.div
                  key="tab-overview"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-8 space-y-10"
                >
                  <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
                    <section>
                      <ModalHeading>Project Overview</ModalHeading>
                      <p className="text-sm leading-relaxed text-bone/85 sm:text-[15px]">{project.overview}</p>

                      <ModalHeading className="mt-8">Problem Statement</ModalHeading>
                      <BulletList items={project.problemStatement} accent={project.palette.accent} />

                      <ModalHeading className="mt-8">
                        {project.status.toLowerCase().includes('planning') ? 'Proposed Solution' : 'Solution & Approach'}
                      </ModalHeading>
                      <p className="text-sm leading-relaxed text-bone/85 sm:text-[15px]">{project.solution}</p>
                    </section>

                    <section className="space-y-8">
                      <div>
                        <ModalHeading>Contributions</ModalHeading>
                        <BulletList items={project.build} accent={project.palette.accent} />
                      </div>
                      <div>
                        <ModalHeading>Skills Demonstrated</ModalHeading>
                        <div className="flex flex-wrap gap-2">
                          {project.demonstratedSkills.map((s) => (
                            <span key={s} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-bone">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      {project.futureScope && project.futureScope.length > 0 && (
                        <div>
                          <ModalHeading>Future Scope</ModalHeading>
                          <BulletList items={project.futureScope} accent={project.palette.accent} />
                        </div>
                      )}
                      {project.limitations && project.limitations.length > 0 && (
                        <div className="rounded-xl border border-amber-400/20 bg-amber-500/5 p-4">
                          <ModalHeading className="mb-2 text-amber-200">Scope &amp; Verification Notes</ModalHeading>
                          <BulletList items={project.limitations} accent={project.palette.accent} />
                        </div>
                      )}
                    </section>
                  </div>

                  {project.screenshots && project.screenshots.length > 0 && (
                    <section>
                      <ModalHeading>Verified Visual Preview</ModalHeading>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {project.screenshots.map((shot) => (
                          <figure
                            key={shot.src}
                            className="overflow-hidden rounded-xl border border-white/10 bg-ink"
                          >
                            <img
                              src={shot.src}
                              alt={shot.caption}
                              loading="lazy"
                              className="h-56 w-full object-cover"
                            />
                            <figcaption className="border-t border-white/10 px-4 py-2.5 text-xs text-mist">
                              {shot.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </section>
                  )}
                </motion.div>
              )}

              {tab === 'modules' && (
                <motion.div
                  key="tab-modules"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-8 space-y-10"
                >
                  <div className="grid gap-8 lg:grid-cols-2">
                    <section>
                      <ModalHeading>
                        {project.status.toLowerCase().includes('planning') ? 'Proposed Core Features' : 'Key Features'}
                      </ModalHeading>
                      <ul className="space-y-2.5">
                        {project.features.map((f) => (
                          <li key={f} className="flex items-start gap-3 text-sm leading-relaxed text-bone/85">
                            <span className="text-crimson-2">✓</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    {project.plannedCapabilities && project.plannedCapabilities.length > 0 && (
                      <section>
                        <ModalHeading>Planned Capabilities</ModalHeading>
                        <BulletList items={project.plannedCapabilities} accent={project.palette.accent} />
                      </section>
                    )}
                  </div>

                  {project.modules && project.modules.length > 0 && (
                    <section>
                      <ModalHeading>Core Modules (Select to Expand)</ModalHeading>
                      <div className="space-y-2.5">
                        {project.modules.map((mod) => {
                          const expanded = openModule === mod.name;
                          return (
                            <div key={mod.name} className="overflow-hidden rounded-xl border border-white/10 bg-ink">
                              <button
                                type="button"
                                aria-expanded={expanded}
                                onClick={() => setOpenModule(expanded ? null : mod.name)}
                                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/[0.03]"
                              >
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-sm font-semibold text-bone">{mod.name}</span>
                                    {mod.tag && (
                                      <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] font-semibold text-mist">
                                        {mod.tag}
                                      </span>
                                    )}
                                  </div>
                                  <p className="mt-1 text-xs text-mist">{mod.summary}</p>
                                </div>
                                <span className="shrink-0 text-sm text-mist">{expanded ? '−' : '+'}</span>
                              </button>
                              {expanded && (
                                <div className="border-t border-white/10 px-5 py-4">
                                  <BulletList items={mod.items} accent={project.palette.accent} />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  )}
                </motion.div>
              )}

              {tab === 'architecture' && (
                <motion.div
                  key="tab-architecture"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-8 space-y-10"
                >
                  <div className="grid gap-8 lg:grid-cols-2">
                    {project.implementedTechnologies && project.implementedTechnologies.length > 0 && (
                      <section>
                        <ModalHeading>Implemented Technologies</ModalHeading>
                        <div className="flex flex-wrap gap-2">
                          {project.implementedTechnologies.map((t) => (
                            <span key={t} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-bone">
                              {t}
                            </span>
                          ))}
                        </div>
                      </section>
                    )}

                    {project.proposedTechnologies && project.proposedTechnologies.length > 0 && (
                      <section>
                        <ModalHeading>Proposed Technology Stack (Planning / Roadmap)</ModalHeading>
                        <div className="flex flex-wrap gap-2">
                          {project.proposedTechnologies.map((t) => (
                            <span key={t} className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-mist">
                              {t}
                            </span>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>

                  {project.architecture && (
                    <section className="rounded-xl border border-white/10 bg-ink p-5 sm:p-6">
                      <ModalHeading className="mt-0">{project.architecture.label}</ModalHeading>
                      {project.architecture.note && <p className="mb-4 text-xs text-mist">{project.architecture.note}</p>}
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {project.architecture.components.map((comp, i) => (
                          <div key={comp} className="flex items-start gap-3 rounded-lg border border-white/10 bg-ink-2 px-4 py-3 text-xs leading-relaxed text-bone/90">
                            <span className="font-display text-lg leading-none text-crimson-2">0{i + 1}</span>
                            <span>{comp}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {project.technicalHighlights && project.technicalHighlights.length > 0 && (
                    <section>
                      <ModalHeading>Technical Highlights</ModalHeading>
                      <BulletList items={project.technicalHighlights} accent={project.palette.accent} />
                    </section>
                  )}

                  {project.workflows && (
                    <section>
                      <ModalHeading>{project.workflows.title}</ModalHeading>
                      <BulletList items={project.workflows.steps} accent={project.palette.accent} />
                    </section>
                  )}

                  {project.conceptualDataModel && project.conceptualDataModel.length > 0 && (
                    <section>
                      <ModalHeading>Conceptual Database Design (Planning)</ModalHeading>
                      <div className="grid gap-4 sm:grid-cols-3">
                        {project.conceptualDataModel.map((grp) => (
                          <div key={grp.title} className="rounded-xl border border-white/10 bg-ink p-4">
                            <p className="text-xs font-bold uppercase tracking-wider text-bone">{grp.title}</p>
                            <p className="mt-2 text-xs leading-relaxed text-mist">{grp.items.join(' • ')}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {project.safetyAndTrust && project.safetyAndTrust.length > 0 && (
                    <section>
                      <ModalHeading>Proposed Safety, Security &amp; Trust Framework</ModalHeading>
                      <BulletList items={project.safetyAndTrust} accent={project.palette.accent} />
                    </section>
                  )}
                </motion.div>
              )}

              {tab === 'strategy' && hasStrategyTab && (
                <motion.div
                  key="tab-strategy"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-8 space-y-10"
                >
                  {project.aiCapabilities && project.aiCapabilities.length > 0 && (
                    <section>
                      <ModalHeading>Proposed AI &amp; Machine Learning Architecture</ModalHeading>
                      <div className="grid gap-4 sm:grid-cols-3">
                        {project.aiCapabilities.map((grp) => (
                          <div key={grp.title} className="rounded-xl border border-white/10 bg-ink p-4">
                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-bone">{grp.title}</p>
                            <BulletList items={grp.items} accent={project.palette.accent} />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {project.ecosystem && project.ecosystem.length > 0 && (
                    <section>
                      <ModalHeading>Proposed Application Ecosystem</ModalHeading>
                      <div className="grid gap-4 sm:grid-cols-3">
                        {project.ecosystem.map((grp) => (
                          <div key={grp.title} className="rounded-xl border border-white/10 bg-ink p-4">
                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-bone">{grp.title}</p>
                            <BulletList items={grp.items} accent={project.palette.accent} />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {project.productAnalysis && project.productAnalysis.length > 0 && (
                    <section>
                      <ModalHeading>Product Management &amp; Business Analysis</ModalHeading>
                      <BulletList items={project.productAnalysis} accent={project.palette.accent} />
                    </section>
                  )}

                  {project.analyticsMetrics && project.analyticsMetrics.length > 0 && (
                    <section>
                      <ModalHeading>Proposed Analytics &amp; Planned KPIs (Not Achieved Results)</ModalHeading>
                      <div className="grid gap-4 sm:grid-cols-3">
                        {project.analyticsMetrics.map((grp) => (
                          <div key={grp.title} className="rounded-xl border border-white/10 bg-ink p-4">
                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-bone">{grp.title}</p>
                            <BulletList items={grp.items} accent={project.palette.accent} />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {project.roadmap && project.roadmap.length > 0 && (
                    <section>
                      <ModalHeading>Proposed Phased Development Roadmap</ModalHeading>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {project.roadmap.map((phase) => (
                          <div key={phase.title} className="rounded-xl border border-white/10 bg-ink p-4">
                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-bone">{phase.title}</p>
                            <BulletList items={phase.items} accent={project.palette.accent} />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* sequential prev / next footer */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() => onSwitch(prevProject)}
                className="glass rounded-lg px-4 py-2.5 text-left text-xs font-semibold text-bone transition hover:bg-white/10"
              >
                ← Previous: {prevProject.title}
              </button>
              <button
                type="button"
                onClick={() => onSwitch(nextProject)}
                className="glass rounded-lg px-4 py-2.5 text-right text-xs font-semibold text-bone transition hover:bg-white/10"
              >
                Next: {nextProject.title} →
              </button>
            </div>

            {/* more like this */}
            <motion.section variants={block} className="mt-10 border-t border-white/10 pt-8">
              <h3 className="mb-4 font-sans text-lg font-semibold text-bone">All Projects in Sequence</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {more.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    data-cursor="view"
                    onClick={() => onSwitch(p)}
                    className="group relative aspect-video overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition hover:ring-white/30"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                      <ProjectArt project={p} />
                    </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />
                      <div className="absolute inset-x-0 bottom-0 p-3.5">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-mist">
                          #{String(p.displayOrder).padStart(2, '0')} · {p.featured ? 'Featured' : 'Archive'}
                        </p>
                        <p className="font-display text-xl leading-tight tracking-wide text-bone">
                          {p.shortTitle ?? p.title}
                        </p>
                      </div>
                  </button>
                ))}
              </div>
            </motion.section>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function ModalHeading({ children, className = '' }: { children: string; className?: string }) {
  return <h3 className={`mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2 ${className}`}>{children}</h3>;
}

function BulletList({ items, accent }: { items: string[]; accent: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-xs leading-relaxed text-bone/85 sm:text-sm">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
