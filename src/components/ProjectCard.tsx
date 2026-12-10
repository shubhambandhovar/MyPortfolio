import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { getProjectPreviewSpec, type ProjectPreviewMode } from '../data/projectPreviews';
import { Tilt } from './fx';
import { ProjectArt } from './Poster';

/**
 * Individual Origin poster card. Never gated behind horizontal `opacity: 0` whileInView
 * so offscreen horizontal cards remain guaranteed visible throughout scroll transitions.
 */
export default function ProjectCard({
  project,
  index,
  onOpen,
  onPreview,
  cardRef,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
  onPreview?: (mode?: ProjectPreviewMode) => void;
  cardRef?: (el: HTMLElement | null) => void;
}) {
  const num = String(index + 1).padStart(2, '0');
  const previewSpec = getProjectPreviewSpec(project.id);

  return (
    <article
      ref={cardRef}
      className="w-[86vw] shrink-0 snap-start sm:w-[66vw] md:w-[52vw] lg:w-[44vw] xl:w-[39vw] max-w-[600px]"
    >
      <Tilt max={5} className="group rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="view"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Open Project ${num}: ${project.title}`}
          className="focus-ring relative aspect-[4/5] min-h-[410px] overflow-hidden rounded-2xl ring-1 ring-white/15 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] group-hover:ring-white/35 sm:aspect-[16/12] sm:min-h-[390px] lg:aspect-auto lg:h-[min(60vh,540px)] lg:min-h-[420px]"
        >
          <motion.div layoutId={`art-${project.id}`} className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.06]">
              <ProjectArt project={project} />
            </div>
          </motion.div>

          {/* High-contrast scrim so light artwork never washes out bottom text */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070a]/95 via-[#07070a]/60 to-[#07070a]/20"
          />

          {/* Top badges */}
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-2 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-xl leading-none text-crimson-2">S</span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-bone/85">ORIGINAL {num}</span>
              {project.isLatest && (
                <span className="rounded-full bg-crimson px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white">
                  Latest Project
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="hidden rounded border border-white/20 bg-black/55 px-2 py-0.5 text-[10px] font-medium text-mist backdrop-blur-sm sm:inline-block">
                {project.status}
              </span>
              <span className="whitespace-nowrap rounded border border-white/30 bg-black/50 px-2 py-0.5 text-[10px] font-bold text-bone backdrop-blur-sm">
                {project.duration ?? project.year}
              </span>
            </div>
          </div>

          {/* Bottom content block */}
          <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 [transform:translateZ(36px)]">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-mist sm:text-[11px]">
              {project.genre}
            </p>
            <motion.h3
              layoutId={`title-${project.id}`}
              className="font-display text-[clamp(2.1rem,4.4vw,4.1rem)] leading-[0.88] tracking-wide text-bone"
            >
              {project.title}
            </motion.h3>
            <p className="mt-1.5 text-xs font-semibold text-bone/95 sm:text-sm">{project.subtitle}</p>
            <p className="mt-2 line-clamp-2 max-w-md text-xs leading-relaxed text-bone/80 sm:line-clamp-3 sm:text-sm">
              {project.logline}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 5).map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-medium text-bone/90 ring-1 ring-white/10 backdrop-blur-sm sm:text-[11px]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="flex min-h-10 items-center gap-1.5 rounded-md bg-bone px-3.5 text-xs font-bold text-ink transition group-hover:bg-white sm:min-h-11 sm:px-4 sm:text-[13px]">
                ▶ View Details
              </span>
              {previewSpec && onPreview && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPreview(previewSpec.primaryMode);
                  }}
                  aria-label={`${previewSpec.primaryButtonLabel} for ${project.title}`}
                  className="focus-ring flex min-h-10 items-center gap-1.5 rounded-md border border-crimson-2/75 bg-crimson/85 px-3.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-crimson sm:min-h-11 sm:px-4 sm:text-[13px]"
                >
                  {previewSpec.primaryButtonLabel}
                </button>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  aria-label={`Visit ${project.title} Live Website`}
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-10 items-center gap-1.5 rounded-md border border-white/25 bg-black/55 px-3.5 text-xs font-semibold text-bone backdrop-blur-sm transition hover:border-bone hover:bg-black/80 sm:min-h-11 sm:px-4 sm:text-[13px]"
                >
                  Live Site ↗
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  aria-label={`Open ${project.title} GitHub repository`}
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-10 items-center gap-1.5 rounded-md border border-white/25 bg-black/55 px-3.5 text-xs font-semibold text-bone backdrop-blur-sm transition hover:border-bone hover:bg-black/80 sm:min-h-11 sm:px-4 sm:text-[13px]"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </article>
  );
}
