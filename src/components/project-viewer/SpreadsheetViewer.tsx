import { useEffect, useState } from 'react';
import { callAnalyticsWorker } from '../../workers/useAnalyticsWorker';

type InitResult = {
  sheetNames: string[];
  sheetCounts: Record<string, number>;
};

type PageResult = {
  headers: string[];
  rows: (string | number | boolean | null)[][];
  totalRows: number;
};

export default function SpreadsheetViewer({ workbookUrl }: { workbookUrl: string }) {
  const [initData, setInitData] = useState<InitResult | null>(null);
  const [activeSheet, setActiveSheet] = useState<string>('');
  const [pageData, setPageData] = useState<PageResult>({ headers: [], rows: [], totalRows: 0 });
  const [search, setSearch] = useState('');
  const [sortCol, setSortCol] = useState<number | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const pageSize = 40;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    callAnalyticsWorker<InitResult>('excel:init', { url: workbookUrl })
      .then((res) => {
        if (cancelled) return;
        setInitData(res);
        setActiveSheet(res.sheetNames.find((n) => n.trim() === 'Store data') || res.sheetNames[0] || '');
        setLoading(false);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load Excel workbook');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [workbookUrl]);

  useEffect(() => {
    if (!activeSheet || !initData) return;
    let cancelled = false;
    callAnalyticsWorker<PageResult>('excel:sheet', {
      sheetName: activeSheet,
      search,
      sortCol,
      sortDir,
      page,
      pageSize,
    })
      .then((res) => {
        if (!cancelled) setPageData(res);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Sheet query error');
      });
    return () => {
      cancelled = true;
    };
  }, [activeSheet, initData, search, sortCol, sortDir, page]);

  const toggleSort = (colIdx: number) => {
    setPage(0);
    if (sortCol === colIdx) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortCol(colIdx);
      setSortDir('asc');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[45vh] items-center justify-center gap-3 rounded-2xl border border-white/10 bg-surface p-8 text-sm text-mist">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-crimson-2 border-t-transparent" />
        <span>Parsing Store Data Analysis.xlsx via SheetJS Web Worker...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-6 text-sm text-rose-200">
        {error}
      </div>
    );
  }

  const totalPages = Math.max(1, Math.ceil(pageData.totalRows / pageSize));

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-ink-2 p-3">
        <div className="flex flex-wrap gap-1.5">
          {initData?.sheetNames.map((name) => {
            const active = name === activeSheet;
            return (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setActiveSheet(name);
                  setPage(0);
                  setSortCol(null);
                }}
                className={`focus-ring rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-crimson text-white'
                    : 'bg-white/5 text-mist hover:bg-white/10 hover:text-bone'
                }`}
              >
                {name.trim()} ({(initData.sheetCounts[name] ?? 0).toLocaleString()})
              </button>
            );
          })}
        </div>

        <a
          href={workbookUrl}
          download
          className="focus-ring rounded-md bg-bone px-3 py-1.5 text-xs font-bold text-ink hover:bg-white"
        >
          ⤓ Download Original .xlsx
        </a>
      </div>

      {/* Search & Stats Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
          placeholder={`Search rows in "${activeSheet.trim()}"...`}
          className="focus-ring w-full rounded-xl border border-white/15 bg-ink-2 px-4 py-2 text-xs text-bone sm:max-w-xs"
        />

        <div className="flex items-center gap-3 text-xs text-mist">
          <span>
            Showing <strong className="text-bone">{pageData.totalRows.toLocaleString()}</strong> rows
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="rounded border border-white/15 px-2.5 py-1 text-bone hover:bg-white/10 disabled:opacity-35"
            >
              Prev
            </button>
            <span className="font-mono text-[11px]">
              {page + 1} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page + 1 >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded border border-white/15 px-2.5 py-1 text-bone hover:bg-white/10 disabled:opacity-35"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Virtualized/Paginated Table */}
      <div className="max-h-[54vh] overflow-auto rounded-2xl border border-white/10 bg-[#06070b]">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="sticky top-0 z-10 bg-surface-2 text-[11px] uppercase tracking-wider text-bone">
            <tr>
              {pageData.headers.map((h, i) => (
                <th key={`${h}-${i}`} className="border-b border-white/10 px-3 py-2.5 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => toggleSort(i)}
                    className="inline-flex items-center gap-1 font-bold hover:text-crimson-2"
                  >
                    <span>{h}</span>
                    {sortCol === i && <span>{sortDir === 'asc' ? '▲' : '▼'}</span>}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.rows.map((r, rIdx) => (
              <tr key={rIdx} className="border-b border-white/5 hover:bg-white/[0.03]">
                {pageData.headers.map((_, cIdx) => {
                  const val = r[cIdx];
                  return (
                    <td key={cIdx} className="whitespace-nowrap px-3 py-2 text-bone/85">
                      {val === null || val === undefined ? '—' : String(val)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
