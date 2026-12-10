import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { getCredentialValidity, type Certification } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { useMedia } from '../hooks/useMedia';
import { EASE } from './fx';

/**
 * Interactive Certificate & Credential Viewer modal.
 * Supports PDF & image viewing, zoom controls, fullscreen mode, keyboard navigation,
 * credential-specific verification links, and privacy-reviewed public downloads.
 */
export default function CertificateModal({
  certs,
  index,
  onNavigate,
  onClose,
}: {
  certs: Certification[];
  index: number;
  onNavigate: (nextIndex: number) => void;
  onClose: () => void;
}) {
  useScrollLock(true);
  const small = useMedia('(max-width: 767px)');
  const modalRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const cert = certs[index] ?? certs[0];
  const validity = getCredentialValidity(cert);
  const prevIdx = (index - 1 + certs.length) % certs.length;
  const nextIdx = (index + 1) % certs.length;

  useEffect(() => {
    setZoom(1);
  }, [cert.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          void document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && certs.length > 1) {
        onNavigate(prevIdx);
      } else if (e.key === 'ArrowRight' && certs.length > 1) {
        onNavigate(nextIdx);
      }
    };
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [onClose, onNavigate, prevIdx, nextIdx, certs.length]);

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

  const dateText =
    cert.completionDate ??
    (cert.startDate && cert.endDate ? `${cert.startDate} – ${cert.endDate}` : cert.issueDate ?? cert.year);

  const isPdf = cert.fileType === 'pdf';
  const showImageFallback = !isPdf || small;

  return (
    <motion.div
      ref={modalRef}
      className="fixed inset-0 z-[140] flex flex-col bg-black/92 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} — Certificate Viewer`}
    >
      {/* Top toolbar */}
      <div className="gutter flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-white/10 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="min-w-0 max-w-full sm:max-w-[44%]">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
            <span style={{ color: cert.accent }}>{cert.category}</span>
            <span aria-hidden>·</span>
            <span>{index + 1} / {certs.length}</span>
          </div>
          <h2 className="truncate font-display text-xl leading-tight tracking-wide text-bone sm:text-2xl">
            {cert.title}
          </h2>
          <p className="truncate text-[11px] text-mist">
            {cert.issuer}
            {cert.platform && cert.platform !== cert.issuer ? ` · ${cert.platform}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Zoom controls */}
          <div className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.04] p-0.5 text-xs text-bone">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
              aria-label="Zoom out"
              className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-white/10"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="px-2 text-[11px] font-semibold tabular-nums text-mist hover:text-bone"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2, +(z + 0.25).toFixed(2)))}
              aria-label="Zoom in"
              className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-white/10"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Toggle fullscreen'}
            className="hidden h-9 items-center rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold text-bone transition hover:border-white/35 sm:inline-flex"
          >
            {isFullscreen ? 'Exit Fullscreen' : '⛶ Fullscreen'}
          </button>

          {certs.length > 1 && (
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => onNavigate(prevIdx)}
                aria-label="Previous certificate"
                className="flex h-9 items-center rounded-lg border border-white/15 bg-white/[0.04] px-2.5 text-xs font-semibold text-bone hover:border-white/35"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => onNavigate(nextIdx)}
                aria-label="Next certificate"
                className="flex h-9 items-center rounded-lg border border-white/15 bg-white/[0.04] px-2.5 text-xs font-semibold text-bone hover:border-white/35"
              >
                Next →
              </button>
            </div>
          )}

          {cert.verificationUrl && (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-lg border border-crimson-2/50 bg-crimson/20 px-3 text-xs font-semibold text-bone transition hover:bg-crimson"
            >
              Verify ↗
            </a>
          )}

          <a
            href={cert.publicDocumentUrl}
            download
            className="inline-flex h-9 items-center rounded-lg bg-bone px-3 text-xs font-bold text-ink transition hover:bg-white"
          >
            ⤓ Download
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate viewer"
            data-cursor="close"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Main body: document viewer + metadata panel */}
      <motion.div
        data-lenis-prevent
        className="gutter grid flex-1 gap-4 overflow-y-auto py-4 lg:grid-cols-[1fr_320px]"
        initial={{ opacity: 0, y: 28, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        {/* Document stage */}
        <div
          data-lenis-prevent
          className="relative flex min-h-[340px] flex-col items-center justify-center overflow-auto rounded-2xl bg-ink-2 p-3 ring-1 ring-white/15 sm:p-5"
        >
          <div
            className="flex origin-center justify-center transition-transform duration-200"
            style={{
              transform: `scale(${zoom})`,
              width: '100%',
              height: showImageFallback ? 'auto' : '100%',
            }}
          >
            {showImageFallback ? (
              <div className="flex flex-col items-center gap-3">
                <img
                  src={isPdf ? cert.thumbnail : cert.publicDocumentUrl}
                  alt={cert.title}
                  loading="lazy"
                  className="max-h-[68vh] w-auto max-w-full rounded-lg bg-white object-contain shadow-2xl"
                />
                {isPdf && small && (
                  <a
                    href={cert.publicDocumentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center rounded-md border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-bone"
                  >
                    Open Original PDF Document ↗
                  </a>
                )}
              </div>
            ) : (
              <iframe
                key={cert.id}
                src={`${cert.publicDocumentUrl}#view=FitH`}
                title={`${cert.title} PDF Preview`}
                loading="lazy"
                className="h-[72vh] w-full rounded-lg bg-white"
              />
            )}
          </div>
        </div>

        {/* Metadata sidebar */}
        <aside className="flex flex-col gap-4 rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">Credential Summary</p>
            <h3 className="mt-1.5 text-base font-semibold leading-snug text-bone">{cert.title}</h3>
            <p className="mt-1 text-xs text-mist">{cert.credentialType}</p>
          </div>

          <dl className="grid gap-2.5 border-y border-white/10 py-3.5 text-xs">
            <div className="flex justify-between gap-3">
              <dt className="text-smoke">Issuer</dt>
              <dd className="text-right font-medium text-bone">{cert.issuer}</dd>
            </div>
            {cert.platform && (
              <div className="flex justify-between gap-3">
                <dt className="text-smoke">Platform</dt>
                <dd className="text-right text-bone/90">{cert.platform}</dd>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <dt className="text-smoke">Date</dt>
              <dd className="text-right text-bone/90">{dateText}</dd>
            </div>
            {cert.issueDate && cert.issueDate !== dateText && (
              <div className="flex justify-between gap-3">
                <dt className="text-smoke">Issued</dt>
                <dd className="text-right text-bone/90">{cert.issueDate}</dd>
              </div>
            )}
            {cert.durationHours && (
              <div className="flex justify-between gap-3">
                <dt className="text-smoke">Duration</dt>
                <dd className="text-right text-bone/90">{cert.durationHours} Hours</dd>
              </div>
            )}
            {cert.durationWeeks && (
              <div className="flex justify-between gap-3">
                <dt className="text-smoke">Duration</dt>
                <dd className="text-right text-bone/90">{cert.durationWeeks} Weeks</dd>
              </div>
            )}
            {cert.credentialId && (
              <div className="flex justify-between gap-3">
                <dt className="text-smoke">Credential ID</dt>
                <dd className="text-right font-mono text-[11px] text-bone/90">{cert.credentialId}</dd>
              </div>
            )}
            {validity.hasExpiration && (
              <div className="flex items-center justify-between gap-3">
                <dt className="text-smoke">Validity</dt>
                <dd
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                    validity.isActive
                      ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/35'
                      : 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/35'
                  }`}
                >
                  {validity.label}
                </dd>
              </div>
            )}
          </dl>

          {cert.completedCourses && cert.completedCourses.length > 0 && (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
                Specialization Courses ({cert.completedCourses.length})
              </p>
              <ul className="mt-2 space-y-1 text-xs text-bone/85">
                {cert.completedCourses.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson-2" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">Relevant Topics</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {cert.relevantTopics.map((topic) => (
                <span key={topic} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] text-bone/85 ring-1 ring-white/10">
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {cert.note && (
            <p className="rounded-lg bg-white/[0.04] p-3 text-[11px] leading-relaxed text-mist ring-1 ring-white/10">
              {cert.note}
            </p>
          )}

          {cert.verificationPortal && !cert.verificationUrl && (
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-[11px] leading-relaxed text-mist">
              <strong className="font-semibold text-bone">QR Verification:</strong> Use the QR code printed on the certificate image/PDF with the official{' '}
              <span className="text-bone/90">{cert.verificationPortal.replace('https://', '')}</span> portal.
            </div>
          )}
        </aside>
      </motion.div>
    </motion.div>
  );
}
