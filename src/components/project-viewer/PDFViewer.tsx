import { useState } from 'react';
import { useMedia } from '../../hooks/useMedia';

export default function PDFViewer({
  pdfUrl,
  title,
  downloadLabel = 'Download Report.pdf',
}: {
  pdfUrl: string;
  title: string;
  downloadLabel?: string;
}) {
  const small = useMedia('(max-width: 767px)');
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-ink-2 px-4 py-2.5">
        <div>
          <p className="text-xs font-semibold text-bone">{title}</p>
          <p className="text-[11px] text-mist">Embedded original PDF document (`Report.pdf`)</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-md border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-bone hover:bg-white/15"
          >
            Open PDF Tab ↗
          </a>
          <a
            href={pdfUrl}
            download
            className="focus-ring rounded-md bg-bone px-3 py-1.5 text-xs font-bold text-ink hover:bg-white"
          >
            ⤓ {downloadLabel}
          </a>
        </div>
      </div>

      {small ? (
        <div className="rounded-2xl border border-white/10 bg-surface p-6 text-center">
          <p className="text-sm font-medium text-bone">Mobile PDF Reader Ready</p>
          <p className="mt-2 text-xs leading-relaxed text-mist">
            Mobile browsers render multi-page PDF documents fastest in your native PDF tab. Tap below to inspect or download all 30 pages cleanly.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-crimson px-5 py-2.5 text-xs font-bold text-white"
            >
              Open Full Report PDF ↗
            </a>
            <a
              href={pdfUrl}
              download
              className="rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold text-bone"
            >
              ⤓ Download
            </a>
          </div>
        </div>
      ) : (
        <div className="relative h-[68vh] overflow-hidden rounded-2xl border border-white/10 bg-white">
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-ink text-xs text-mist">
              Loading embedded Report.pdf...
            </div>
          )}
          <iframe
            src={`${pdfUrl}#view=FitH`}
            title={`${title} PDF`}
            onLoad={() => setLoaded(true)}
            className="h-full w-full"
          />
        </div>
      )}
    </div>
  );
}
