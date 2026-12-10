import { useMemo, useState } from 'react';
import {
  allProjects,
  PROJECT_FILTER_CATEGORIES,
  type Project,
  type ProjectFilterCategory,
} from '../data/portfolio';
import { getProjectPreviewSpec, type ProjectPreviewMode } from '../data/projectPreviews';
import { ProjectArt } from './Poster';

/**
 * Responsive catalog of all 12 portfolio projects with category filtering,
 * defaulting to the 7 additional projects immediately following Featured Originals.
 */
export default function MoreProjects({
  onOpen,
  onPreview,
}: {
  onOpen: (project: Project) => void;
  onPreview?: (project: Project, mode?: ProjectPreviewMode) => void;
}) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('More Projects');

  const orderedAll = useMemo(
    () => [...allProjects].sort((a, b) => a.displayOrder - b.displayOrder),
    []
  );

  const filterMatches = (project: Project, filter: ProjectFilterCategory): boolean => {
    if (filter === 'All Projects') return true;
    if (filter === 'More Projects') return !project.featured;
    if (filter === 'Featured') return Boolean(project.featured);
    return Boolean(project.filterCategories?.includes(filter));
  };

  const countsByFilter = useMemo(() => {
    const map: Record<string, number> = {};
    for (const f of PROJECT_FILTER_CATEGORIES) {
      map[f] = orderedAll.filter((p) => filterMatches(p, f)).length;
    }
    return map;
  }, [orderedAll]);

  const visibleProjects = useMemo(
    () => orderedAll.filter((p) => filterMatches(p, activeFilter)),
    [orderedAll, activeFilter]
  );

  return (
    <div
      aria-labelledby="more-projects-heading"
      className="gutter"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-crimson-2">
              5 FEATURED · 7 ADDITIONAL · {orderedAll.length} TOTAL PROJECTS
            </p>
            <h2
              id="more-projects-heading"
              className="mt-2 font-display text-[clamp(2.4rem,5.5vw,4.6rem)] leading-[0.9] tracking-wide text-bone"
            >
              MORE PROJECTS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">
              Exploring the journey from programming fundamentals to data analytics, predictive
              modeling, and application development.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 self-start rounded-xl border border-white/10 bg-surface px-4 py-2.5 text-xs text-mist md:self-auto">
            <span className="font-mono text-sm font-bold text-bone">
              {String(visibleProjects.length).padStart(2, '0')}
            </span>
            <span aria-hidden className="text-white/25">/</span>
            <span>Showing {activeFilter}</span>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_FILTER_CATEGORIES.map((filter) => {
            const active = activeFilter === filter;
            const count = countsByFilter[filter] ?? 0;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter)}
                className={`focus-ring inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-crimson text-white shadow-[0_6px_20px_-6px_rgba(229,19,43,0.75)]'
                    : 'bg-surface text-mist ring-1 ring-white/10 hover:bg-surface-2 hover:text-bone hover:ring-white/25'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono ${
                    active ? 'bg-black/25 text-white' : 'bg-white/5 text-mist/80'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const num = String(project.displayOrder).padStart(2, '0');
            const preview = project.screenshots?.[0];
            const previewSpec = getProjectPreviewSpec(project.id);
            const isFoundational = project.filterCategories?.includes('Foundational Projects');
            const isPrivateRepo = project.sourceStatus === 'Private Repository';

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition duration-300 hover:border-white/25 hover:bg-surface-2 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.75)]"
              >
                {/* Visual Top Frame */}
                <div
                  role="button"
                  tabIndex={0}
                  data-cursor="view"
                  onClick={() => onOpen(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpen(project);
                    }
                  }}
                  aria-label={`Open Project ${num}: ${project.title}`}
                  className="focus-ring relative h-44 w-full shrink-0 overflow-hidden bg-ink text-left sm:h-48"
                >
                  {preview ? (
                    <img
                      src={preview.src}
                      alt={preview.caption}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="h-full w-full transition duration-700 group-hover:scale-[1.04]">
                      <ProjectArt project={project} />
                    </div>
                  )}

                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-black/35 to-black/20"
                  />

                  {/* Badges Overlay */}
                  <div className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-2 p-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] font-bold text-bone ring-1 ring-white/15 backdrop-blur-sm">
                        #{num}
                      </span>
                      {project.featured && (
                        <span className="rounded-full bg-crimson/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white">
                          Featured
                        </span>
                      )}
                      {isFoundational && (
                        <span className="rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-mist ring-1 ring-white/15 backdrop-blur-sm">
                          Foundational
                        </span>
                      )}
                      {isPrivateRepo && (
                        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-amber-200 ring-1 ring-amber-400/30 backdrop-blur-sm">
                          Private Repo
                        </span>
                      )}
                    </div>

                    <span className="whitespace-nowrap rounded bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-bone ring-1 ring-white/15 backdrop-blur-sm">
                      {project.duration ?? project.year}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-crimson-2">
                      {project.genre}
                    </p>
                    <h3 className="mt-1 font-display text-2xl leading-tight tracking-wide text-bone">
                      {project.shortTitle ?? project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-bone/85">{project.subtitle}</p>
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-mist">
                      {project.logline}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-black/40 px-2.5 py-0.5 text-[10px] font-medium text-bone/85 ring-1 ring-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 4 && (
                        <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-medium text-mist">
                          +{project.stack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onOpen(project)}
                      className="focus-ring inline-flex min-h-9 items-center gap-1.5 rounded-md bg-bone px-3 py-1.5 text-xs font-bold text-ink transition hover:bg-white"
                    >
                      ▶ View Details
                    </button>

                    {previewSpec && onPreview && (
                      <button
                        type="button"
                        onClick={() => onPreview(project, previewSpec.primaryMode)}
                        className="focus-ring inline-flex min-h-9 items-center gap-1 rounded-md border border-crimson-2/75 bg-crimson/85 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-crimson"
                      >
                        {previewSpec.primaryButtonLabel}
                      </button>
                    )}

                    {previewSpec?.reportPdfUrl && onPreview && (
                      <button
                        type="button"
                        onClick={() => onPreview(project, 'report')}
                        className="focus-ring inline-flex min-h-9 items-center gap-1 rounded-md border border-white/20 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-bone transition hover:bg-white/15"
                      >
                        View Report
                      </button>
                    )}

                    {previewSpec?.excelWorkbookUrl && onPreview && (
                      <button
                        type="button"
                        onClick={() => onPreview(project, 'spreadsheet')}
                        className="focus-ring inline-flex min-h-9 items-center gap-1 rounded-md border border-white/20 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-bone transition hover:bg-white/15"
                      >
                        Spreadsheet
                      </button>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} Live Website`}
                        className="focus-ring inline-flex min-h-9 items-center gap-1 rounded-md border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-bone transition hover:border-bone hover:bg-black/70"
                      >
                        Visit Live ↗
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} GitHub repository`}
                        className="focus-ring inline-flex min-h-9 items-center gap-1 rounded-md border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-bone transition hover:border-bone hover:bg-black/70"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
