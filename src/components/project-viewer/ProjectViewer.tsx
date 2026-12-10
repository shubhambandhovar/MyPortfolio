import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { Project } from '../../data/portfolio';
import {
  getProjectPreviewSpec,
  type ProjectPreviewMode,
} from '../../data/projectPreviews';
import { useScrollLock } from '../../hooks/smoothScroll';

const WebsitePreview = lazy(() => import('./WebsitePreview'));
const SpreadsheetViewer = lazy(() => import('./SpreadsheetViewer'));
const AnalyticsDashboard = lazy(() => import('./AnalyticsDashboard'));
const DatasetExplorer = lazy(() => import('./DatasetExplorer'));
const PDFViewer = lazy(() => import('./PDFViewer'));
const SourceCodeViewer = lazy(() => import('./SourceCodeViewer'));
const TerminalDemo = lazy(() => import('./TerminalDemo'));
const NumberGuessingDemo = lazy(() => import('./NumberGuessingDemo'));
const MachineLearningDemo = lazy(() => import('./MachineLearningDemo'));

function ViewerFallback({ label }: { label: string }) {
  return (
    <div className="flex min-h-[45vh] items-center justify-center gap-3 rounded-2xl border border-white/10 bg-surface p-8 text-sm text-mist">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-crimson-2 border-t-transparent" />
      <span>Loading {label}...</span>
    </div>
  );
}

export default function ProjectViewer({
  project,
  initialMode,
  onBackToDetails,
  onClose,
}: {
  project: Project;
  initialMode?: ProjectPreviewMode;
  onBackToDetails: () => void;
  onClose: () => void;
}) {
  useScrollLock(true);
  const spec = getProjectPreviewSpec(project.id);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [mode, setMode] = useState<ProjectPreviewMode>(
    initialMode && spec?.tabs.some((t) => t.id === initialMode)
      ? initialMode
      : spec?.primaryMode ?? 'source-code'
  );
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!spec) return;
    if (initialMode && spec.tabs.some((t) => t.id === initialMode)) {
      setMode(initialMode);
    } else {
      setMode(spec.primaryMode);
    }
  }, [project.id, initialMode, spec]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
        setExpanded(true);
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
        setExpanded(false);
      } else {
        setExpanded((v) => !v);
      }
    } catch {
      setExpanded((v) => !v);
    }
  };

  useEffect(() => {
    const onFs = () => setExpanded(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  if (!spec) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} interactive viewer`}
      className="fixed inset-0 z-[150] flex flex-col bg-black/95 backdrop-blur-md"
    >
      {/* Top Bar */}
      <header className="gutter flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-ink-2/95 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBackToDetails}
            className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-bone transition hover:bg-white/15"
          >
            ← Back to Details
          </button>

          <div className="min-w-0">
            <p className="truncate text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">
              {spec.previewCategory}
            </p>
            <h2 className="truncate font-display text-xl leading-tight tracking-wide text-bone sm:text-2xl">
              {project.shortTitle ?? project.title}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex h-9 items-center rounded-lg border border-white/20 bg-white/5 px-3 text-xs font-semibold text-bone hover:bg-white/15"
            >
              GitHub ↗
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex h-9 items-center rounded-lg border border-crimson-2/70 bg-crimson/85 px-3 text-xs font-semibold text-white hover:bg-crimson"
            >
              Visit Live Website ↗
            </a>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={expanded ? 'Exit expanded viewer' : 'Expand viewer'}
            className="focus-ring hidden h-9 items-center rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-semibold text-bone hover:bg-white/15 sm:inline-flex"
          >
            {expanded ? 'Collapse' : '⛶ Fullscreen'}
          </button>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project viewer"
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-bone transition hover:bg-white/20"
          >
            ✕
          </button>
        </div>
      </header>

      {/* Mode Switcher + Original Downloads Bar */}
      <div className="gutter flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-ink py-2.5">
        <div role="tablist" aria-label="Project viewer modes" className="flex flex-wrap gap-1.5">
          {spec.tabs.map((tab) => {
            const active = tab.id === mode;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`focus-ring inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-bone text-ink'
                    : 'border border-white/10 bg-surface text-mist hover:border-white/25 hover:text-bone'
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                      active ? 'bg-ink/15 text-ink' : 'bg-white/5 text-mist'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {spec.downloads.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {spec.downloads.map((d) => (
              <a
                key={d.url}
                href={d.url}
                download
                className="focus-ring inline-flex items-center gap-1 rounded-md border border-white/15 bg-surface px-2.5 py-1 text-[11px] font-semibold text-bone hover:border-white/30 hover:bg-surface-2"
              >
                ⤓ {d.label}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Main Scrollable Stage */}
      <div data-lenis-prevent className="gutter flex-1 overflow-y-auto py-5">
        <div className={`mx-auto space-y-4 ${expanded ? 'max-w-none' : 'max-w-7xl'}`}>
          {spec.adaptationNote && (
            <p className="rounded-xl border border-white/10 bg-surface px-4 py-2 text-xs leading-relaxed text-mist">
              {spec.adaptationNote}
            </p>
          )}

          <Suspense fallback={<ViewerFallback label={project.shortTitle ?? project.title} />}>
            {mode === 'live-preview' && spec.websiteUrl && (
              <WebsitePreview
                url={spec.websiteUrl}
                title={project.title}
                isLocalStaticSite={spec.isLocalStaticSite}
                sandboxPermissions={spec.sandboxPermissions}
              />
            )}

            {mode === 'interactive-demo' && project.id === 'fitness-management-system' && (
              <TerminalDemo />
            )}

            {mode === 'interactive-demo' && project.id === 'number-guessing-game' && (
              <NumberGuessingDemo />
            )}

            {mode === 'dashboard' && project.id === 'store-data-analysis' && spec.excelWorkbookUrl && (
              <AnalyticsDashboard mode="excel" assetUrl={spec.excelWorkbookUrl} />
            )}

            {mode === 'dashboard' && project.id === 'airbnb-tableau' && spec.datasetCsvUrl && (
              <AnalyticsDashboard mode="airbnb" assetUrl={spec.datasetCsvUrl} />
            )}

            {mode === 'spreadsheet' && spec.excelWorkbookUrl && (
              <SpreadsheetViewer workbookUrl={spec.excelWorkbookUrl} />
            )}

            {mode === 'dataset' && spec.datasetCsvUrl && spec.datasetType && (
              <DatasetExplorer datasetType={spec.datasetType} csvUrl={spec.datasetCsvUrl} />
            )}

            {mode === 'ml-demo' && spec.datasetCsvUrl && (
              <MachineLearningDemo csvUrl={spec.datasetCsvUrl} />
            )}

            {mode === 'report' && spec.reportPdfUrl && (
              <PDFViewer pdfUrl={spec.reportPdfUrl} title={`${project.shortTitle ?? project.title} — Project Report`} />
            )}

            {mode === 'original-preview' && spec.originalScreenshotUrl && (
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-surface">
                <img
                  src={spec.originalScreenshotUrl}
                  alt={spec.originalScreenshotCaption || project.title}
                  className="mx-auto max-h-[65vh] w-full object-contain bg-ink p-4"
                />
                {spec.originalScreenshotCaption && (
                  <figcaption className="border-t border-white/10 px-5 py-3 text-xs text-mist">
                    {spec.originalScreenshotCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {mode === 'source-code' && spec.sourceFiles && (
              <SourceCodeViewer files={spec.sourceFiles} />
            )}
          </Suspense>
        </div>
      </div>
    </div>
  );
}
