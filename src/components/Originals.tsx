import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { profile, projects, type Project } from '../data/portfolio';
import type { ProjectPreviewMode } from '../data/projectPreviews';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { useDesktop, useReducedMotionPref } from '../hooks/useMedia';
import { RevealText } from './fx';
import ProjectCard from './ProjectCard';

const INTRO_COPY =
  'Explore five projects spanning artificial intelligence, healthcare, collaborative technology, enterprise software, and on-demand human assistance. From emerging concepts to ongoing development, each project reflects a commitment to solving real-world problems through technology.';

/**
 * ORIGINALS — on desktop (with normal motion) vertical scrolling translates smoothly
 * into a horizontal showcase across all 5 projects. On tablet, mobile, and reduced-motion,
 * falls back cleanly to a native accessible horizontal snap carousel with prev/next controls.
 */
export default function Originals({
  onOpen,
  onPreview,
}: {
  onOpen: (p: Project) => void;
  onPreview?: (p: Project, mode?: ProjectPreviewMode) => void;
}) {
  const desktop = useDesktop();
  const reduced = useReducedMotionPref();
  return desktop && !reduced ? (
    <PinnedOriginals onOpen={onOpen} onPreview={onPreview} />
  ) : (
    <RailOriginals onOpen={onOpen} onPreview={onPreview} />
  );
}

function Intro({ pinned }: { pinned?: boolean }) {
  return (
    <div className={pinned ? 'flex w-[32vw] max-w-[440px] shrink-0 flex-col justify-center pr-2' : 'flex w-full flex-col justify-center'}>
      <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-crimson-2">
        <span className="h-px w-8 bg-crimson-2" /> {String(projects.length).padStart(2, '0')} ORIGINALS · FEATURED WORK
      </p>
      <RevealText as="h2" text="ORIGINALS" className="font-display text-[clamp(3.2rem,8.2vw,7.4rem)] leading-[0.85] text-bone" />
      <p className="mt-4 max-w-md text-sm leading-relaxed text-mist sm:text-[15px]">{INTRO_COPY}</p>
      <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] text-smoke">
        {pinned ? 'SCROLL TO EXPLORE →' : 'SWIPE OR USE CONTROLS →'}
      </p>
    </div>
  );
}

function Outro() {
  return (
    <a
      href={profile.links.github}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="link"
      className="group flex aspect-[4/5] min-h-[410px] w-[76vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/15 px-4 text-center transition hover:border-crimson-2/60 sm:aspect-[16/12] sm:min-h-[390px] sm:w-[46vw] lg:aspect-auto lg:h-[min(60vh,540px)] lg:min-h-[420px] lg:w-[24vw]"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">
        ↗
      </span>
      <span className="font-display text-3xl tracking-wide text-bone">More on GitHub</span>
      <span className="text-xs text-mist">{profile.links.github.replace('https://', '')}</span>
    </a>
  );
}

function ProgressControls({
  activeIndex,
  progressRatio,
  onPrev,
  onNext,
  onSelect,
}: {
  activeIndex: number;
  progressRatio?: import('framer-motion').MotionValue<number>;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}) {
  const total = projects.length;
  const formattedCurrent = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');
  const activeProject = projects[activeIndex] ?? projects[0];
  const fallbackScale = total > 1 ? (activeIndex + 1) / total : 1;

  return (
    <div className="gutter flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="font-mono text-xs font-bold tracking-[0.2em] text-bone tabular-nums">
          {formattedCurrent} / {formattedTotal}
        </span>
        <span className="hidden truncate text-xs text-mist sm:inline">
          · {activeProject.title}
        </span>
      </div>

      <div className="hidden h-[2px] flex-1 max-w-md overflow-hidden rounded bg-white/10 md:block">
        {progressRatio ? (
          <motion.div className="h-full origin-left bg-crimson" style={{ scaleX: progressRatio }} />
        ) : (
          <div
            className="h-full origin-left bg-crimson transition-transform duration-300"
            style={{ transform: `scaleX(${fallbackScale})` }}
          />
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1 sm:flex" role="tablist" aria-label="Jump to project">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Project ${idx + 1}: ${p.title}`}
              onClick={() => onSelect(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex ? 'w-6 bg-crimson' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onPrev}
          disabled={activeIndex === 0}
          aria-label="Previous project"
          className="inline-flex h-9 items-center gap-1 rounded-full border border-white/20 bg-white/[0.04] px-3 text-xs font-semibold text-bone transition hover:border-white/50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← <span className="hidden sm:inline">Prev</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={activeIndex === total - 1}
          aria-label="Next project"
          className="inline-flex h-9 items-center gap-1 rounded-full border border-white/20 bg-white/[0.04] px-3 text-xs font-semibold text-bone transition hover:border-white/50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">Next</span> →
        </button>
      </div>
    </div>
  );
}

function PinnedOriginals({
  onOpen,
  onPreview,
}: {
  onOpen: (p: Project) => void;
  onPreview?: (p: Project, mode?: ProjectPreviewMode) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const { scrollTo } = useSmoothScroll();

  const [metrics, setMetrics] = useState({ travel: 2200, viewportH: 900 });
  const [activeIndex, setActiveIndex] = useState(0);

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    const viewportW = wrap.clientWidth || window.innerWidth;
    const viewportH = window.innerHeight;
    const trackW = track.scrollWidth;
    const travel = Math.max(0, Math.ceil(trackW - viewportW));
    setMetrics((prev) =>
      prev.travel === travel && prev.viewportH === viewportH ? prev : { travel, viewportH },
    );
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    let mounted = true;
    document.fonts?.ready?.then(() => {
      if (mounted) measure();
    });
    const t = window.setTimeout(measure, 250);
    return () => {
      mounted = false;
      window.clearTimeout(t);
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
    };
  }, [measure]);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -metrics.travel]);
  const bar = useTransform(scrollYProgress, [0, 1], [1 / projects.length, 1]);

  const updateActiveFromViewport = useCallback(
    (progress: number) => {
      if (progress <= 0.02) {
        setActiveIndex(0);
        return;
      }
      if (progress >= 0.98) {
        setActiveIndex(projects.length - 1);
        return;
      }
      const center = window.innerWidth / 2;
      let bestIdx = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      for (let i = 0; i < cardRefs.current.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      setActiveIndex(bestIdx);
    },
    [],
  );

  useMotionValueEvent(scrollYProgress, 'change', updateActiveFromViewport);

  const goToCard = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(projects.length - 1, targetIdx));
      const wrap = wrapRef.current;
      const card = cardRefs.current[clamped];
      if (!wrap || !card) return;
      const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
      const viewportW = wrap.clientWidth || window.innerWidth;
      const desiredOffset = Math.max(
        0,
        Math.min(metrics.travel, card.offsetLeft + card.offsetWidth / 2 - viewportW / 2),
      );
      setActiveIndex(clamped);
      scrollTo(wrapTop + desiredOffset, { offset: 0 });
    },
    [metrics.travel, scrollTo],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToCard(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToCard(activeIndex - 1);
    }
  };

  useEffect(() => {
    updateActiveFromViewport(scrollYProgress.get());
  }, [metrics.travel, scrollYProgress, updateActiveFromViewport]);

  return (
    <div
      ref={wrapRef}
      style={{ height: `${metrics.viewportH + metrics.travel}px` }}
      onKeyDown={handleKeyDown}
      className="relative"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden pb-6 pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgba(229,19,43,0.10),transparent_70%)]"
        />

        <div className="relative flex flex-1 items-center">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="gutter relative flex w-max shrink-0 items-center gap-6 pr-[8vw] lg:gap-8"
          >
            <Intro pinned />
            {projects.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                cardRef={(el) => {
                  cardRefs.current[i] = el;
                }}
                onOpen={() => onOpen(p)}
                onPreview={onPreview ? (mode) => onPreview(p, mode) : undefined}
              />
            ))}
            <Outro />
          </motion.div>
        </div>

        <div className="relative z-10">
          <ProgressControls
            activeIndex={activeIndex}
            progressRatio={bar}
            onPrev={() => goToCard(activeIndex - 1)}
            onNext={() => goToCard(activeIndex + 1)}
            onSelect={goToCard}
          />
        </div>
      </div>
    </div>
  );
}

function RailOriginals({
  onOpen,
  onPreview,
}: {
  onOpen: (p: Project) => void;
  onPreview?: (p: Project, mode?: ProjectPreviewMode) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const reduced = useReducedMotionPref();
  const [activeIndex, setActiveIndex] = useState(0);

  const syncVisibleCard = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const center = rail.getBoundingClientRect().left + rail.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < cardRefs.current.length; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const dist = Math.abs(rect.left + rect.width / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    setActiveIndex(bestIdx);
  }, []);

  const goToCard = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, targetIdx));
    const rail = railRef.current;
    const card = cardRefs.current[clamped];
    if (!rail || !card) return;
    const gutterOffset = parseFloat(getComputedStyle(rail).paddingLeft || '16') || 16;
    rail.scrollTo({
      left: Math.max(0, card.offsetLeft - gutterOffset),
      behavior: reduced ? 'auto' : 'smooth',
    });
    setActiveIndex(clamped);
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="gutter mb-6">
        <Intro />
      </div>

      <div className="mb-4">
        <ProgressControls
          activeIndex={activeIndex}
          onPrev={() => goToCard(activeIndex - 1)}
          onNext={() => goToCard(activeIndex + 1)}
          onSelect={goToCard}
        />
      </div>

      <div
        ref={railRef}
        onScroll={syncVisibleCard}
        className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-5"
      >
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            index={i}
            cardRef={(el) => {
              cardRefs.current[i] = el;
            }}
            onOpen={() => onOpen(p)}
            onPreview={onPreview ? (mode) => onPreview(p, mode) : undefined}
          />
        ))}
        <Outro />
      </div>
    </div>
  );
}
