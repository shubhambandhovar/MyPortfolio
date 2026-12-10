import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { getResumeVariant, profile, resumeVariants, type ResumeRoleId } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { useMedia } from '../hooks/useMedia';
import { EASE } from './fx';

/**
 * Interactive PDF Resume Viewer with dark modal controls & dark role selector tabs.
 * Displays the white A4 corporate PDF only when intentionally opened here.
 */
export default function ResumeModal({
  role,
  onRoleChange,
  onClose,
}: {
  role: ResumeRoleId;
  onRoleChange: (r: ResumeRoleId) => void;
  onClose: () => void;
}) {
  useScrollLock(true);
  const small = useMedia('(max-width: 767px)');
  const modalRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeResume = getResumeVariant(role);

  useEffect(() => {
    setZoom(1);
  }, [role]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          void document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      }
    };
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [onClose]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && modalRef.current) {
        await modalRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  return (
    <motion.div
      ref={modalRef}
      className="fixed inset-0 z-[140] flex flex-col bg-black/92 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${profile.displayName} - ${activeResume.roleTitle} Resume`}
    >
      <div className="gutter flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-white/10 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="min-w-0">
          <p className="truncate font-display text-2xl leading-none tracking-wide text-bone">The Full Story</p>
          <p className="truncate text-[11px] text-mist">{activeResume.roleTitle} · 1-Page A4 PDF</p>
        </div>

        <div
          className="rail order-3 flex w-full gap-1.5 overflow-x-auto pb-1 xl:order-2 xl:w-auto xl:pb-0"
          role="tablist"
          aria-label="Resume tracks"
        >
          {resumeVariants.map((v) => {
            const active = v.id === role;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onRoleChange(v.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                  active
                    ? 'border border-crimson-2/85 bg-crimson/25 text-bone'
                    : 'border border-white/15 bg-ink-2 text-mist hover:border-white/35 hover:text-bone'
                }`}
              >
                {v.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="order-2 flex flex-wrap items-center gap-1.5 sm:gap-2 xl:order-3">
          <div className="inline-flex items-center rounded-lg border border-white/15 bg-ink-2 p-0.5 text-xs text-bone">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
              aria-label="Zoom out resume"
              className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-white/10"
            >
              -
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset resume zoom"
              className="px-2 text-[11px] font-semibold tabular-nums text-mist hover:text-bone"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.75, +(z + 0.25).toFixed(2)))}
              aria-label="Zoom in resume"
              className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-white/10"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Toggle fullscreen'}
            className="hidden h-9 items-center rounded-lg border border-white/15 bg-ink-2 px-3 text-xs font-semibold text-bone transition hover:border-crimson-2 hover:bg-crimson/20 sm:inline-flex"
          >
            {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>

          <a
            href={activeResume.pdfPath}
            download={activeResume.filename}
            className="inline-flex h-9 items-center rounded-lg border border-crimson/55 bg-ink-3 px-3.5 text-xs font-bold text-bone transition hover:border-crimson-2 hover:bg-crimson/25 hover:text-white"
          >
            ⤓ Download
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            data-cursor="close"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink-2 text-bone hover:border-white/35"
          >
            ✕
          </button>
        </div>
      </div>

      <motion.div
        data-lenis-prevent
        className="gutter flex-1 overflow-auto pb-6 pt-3"
        initial={{ opacity: 0, y: 30, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div
          className="mx-auto flex h-full w-full origin-top justify-center transition-transform duration-200"
          style={{ transform: `scale(${zoom})` }}
        >
          {small ? (
            <div className="flex w-full flex-col items-center gap-3 pb-4">
              <img
                key={activeResume.previewImage}
                src={activeResume.previewImage}
                alt={`${profile.displayName} - ${activeResume.roleTitle} resume`}
                className="w-full rounded-xl bg-white shadow-2xl"
              />
              <a
                href={activeResume.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center rounded-lg border border-white/20 bg-ink-2 text-sm font-semibold text-bone"
              >
                Open {activeResume.shortLabel} PDF in New Tab ↗
              </a>
            </div>
          ) : (
            <iframe
              key={activeResume.pdfPath}
              title={`${profile.displayName} - ${activeResume.roleTitle} resume (PDF)`}
              src={`${activeResume.pdfPath}#view=FitH`}
              className="h-[78vh] w-full max-w-5xl rounded-xl bg-white shadow-2xl"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
