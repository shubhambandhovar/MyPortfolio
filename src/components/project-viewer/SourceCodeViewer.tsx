import { useEffect, useState } from 'react';
import type { ProjectSourceFile } from '../../data/projectPreviews';

export default function SourceCodeViewer({
  files,
}: {
  files: ProjectSourceFile[];
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [codeMap, setCodeMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const active = files[selectedIdx] ?? files[0];

  useEffect(() => {
    if (!active) return;
    setError(null);
    if (active.content !== undefined) {
      setCodeMap((prev) => ({ ...prev, [active.filename]: active.content! }));
      return;
    }
    if (!active.url || codeMap[active.filename] !== undefined) return;

    let cancelled = false;
    setLoading(true);
    fetch(active.url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((txt) => {
        if (!cancelled) {
          setCodeMap((prev) => ({ ...prev, [active.filename]: txt }));
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load source file');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [active, codeMap]);

  if (!active) {
    return <p className="text-sm text-mist">No source files available for inspection.</p>;
  }

  const code = active.content ?? codeMap[active.filename] ?? '';
  const lines = code ? code.split(/\r?\n/) : [];

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted contexts; fail silently
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {/* File Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-ink-2 p-2.5">
        <div className="flex flex-wrap gap-1.5">
          {files.map((f, idx) => (
            <button
              key={f.filename}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`focus-ring rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
                idx === selectedIdx
                  ? 'bg-crimson text-white'
                  : 'bg-white/5 text-mist hover:bg-white/10 hover:text-bone'
              }`}
            >
              {f.filename}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded border border-white/15 bg-black/40 px-2 py-0.5 font-mono text-[10px] uppercase text-mist">
            {active.language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!code}
            className="focus-ring rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-bone hover:bg-white/15 disabled:opacity-40"
          >
            {copied ? '✓ Copied' : 'Copy Code'}
          </button>
          {active.url && (
            <a
              href={active.url}
              download
              className="focus-ring rounded-md bg-bone px-2.5 py-1 text-xs font-bold text-ink hover:bg-white"
            >
              ⤓ Download
            </a>
          )}
        </div>
      </div>

      {active.note && (
        <p className="rounded-xl border border-white/10 bg-surface px-4 py-2.5 text-xs leading-relaxed text-mist">
          {active.note}
        </p>
      )}

      {/* Code Pane */}
      <div className="max-h-[60vh] overflow-auto rounded-2xl border border-white/10 bg-[#05060a] font-mono text-xs leading-6">
        {loading && (
          <div className="flex items-center gap-2.5 p-6 text-mist">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-crimson-2 border-t-transparent" />
            <span>Loading {active.filename}...</span>
          </div>
        )}
        {error && <p className="p-6 text-rose-300">Could not load {active.filename}: {error}</p>}
        {!loading && !error && (
          <table className="w-full border-collapse">
            <tbody>
              {lines.map((line, i) => (
                <tr key={i} className="hover:bg-white/[0.03]">
                  <td className="w-12 select-none border-r border-white/10 px-3 py-0.5 text-right text-[11px] text-smoke">
                    {i + 1}
                  </td>
                  <td className="whitespace-pre px-4 py-0.5 text-bone/90">{line || ' '}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
