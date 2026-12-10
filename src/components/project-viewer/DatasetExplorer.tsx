import { useEffect, useState } from 'react';
import { callAnalyticsWorker } from '../../workers/useAnalyticsWorker';

type DatasetKind = 'airbnb' | 'covid';

export default function DatasetExplorer({
  datasetType,
  csvUrl,
}: {
  datasetType: DatasetKind;
  csvUrl: string;
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const pageSize = 40;

  // Airbnb filters
  const [boroughs, setBoroughs] = useState<string[]>([]);
  const [roomTypes, setRoomTypes] = useState<string[]>([]);
  const [borough, setBorough] = useState('All');
  const [roomType, setRoomType] = useState('All');

  // COVID filters
  const [states, setStates] = useState<string[]>([]);
  const [stateFilter, setStateFilter] = useState('All');
  const [labelFilter, setLabelFilter] = useState('All');
  const [medianConfirmed, setMedianConfirmed] = useState<number | null>(null);

  const [totalRows, setTotalRows] = useState(0);
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    if (datasetType === 'airbnb') {
      callAnalyticsWorker<{ totalRows: number; boroughs: string[]; roomTypes: string[] }>('airbnb:init', { url: csvUrl })
        .then((res) => {
          if (cancelled) return;
          setBoroughs(res.boroughs);
          setRoomTypes(res.roomTypes);
          setLoading(false);
        })
        .catch((err) => {
          if (!cancelled) {
            setError(err instanceof Error ? err.message : 'Unable to load dataset');
            setLoading(false);
          }
        });
    } else {
      callAnalyticsWorker<{ cleanCount: number; medianConfirmed: number; states: string[] }>('covid:init', { url: csvUrl })
        .then((res) => {
          if (cancelled) return;
          setStates(res.states);
          setMedianConfirmed(res.medianConfirmed);
          setLoading(false);
        })
        .catch((err) => {
          if (!cancelled) {
            setError(err instanceof Error ? err.message : 'Unable to load dataset');
            setLoading(false);
          }
        });
    }
    return () => {
      cancelled = true;
    };
  }, [datasetType, csvUrl]);

  useEffect(() => {
    if (loading) return;
    let cancelled = false;
    if (datasetType === 'airbnb') {
      callAnalyticsWorker<{ table: { totalRows: number; rows: Record<string, unknown>[] } }>('airbnb:query', {
        borough,
        roomType,
        maxPrice: 100000,
        search,
        sortKey: 'numberOfReviews',
        sortDir: 'desc',
        page,
        pageSize,
      }).then((res) => {
        if (!cancelled) {
          setTotalRows(res.table.totalRows);
          setRows(res.table.rows);
        }
      });
    } else {
      callAnalyticsWorker<{ totalRows: number; rows: Record<string, unknown>[] }>('covid:query', {
        state: stateFilter,
        label: labelFilter,
        search,
        page,
        pageSize,
      }).then((res) => {
        if (!cancelled) {
          setTotalRows(res.totalRows);
          setRows(res.rows);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [loading, datasetType, borough, roomType, stateFilter, labelFilter, search, page]);

  if (loading) {
    return (
      <div className="flex min-h-[45vh] items-center justify-center gap-3 rounded-2xl border border-white/10 bg-surface p-8 text-sm text-mist">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-crimson-2 border-t-transparent" />
        <span>Streaming CSV records inside isolated Web Worker...</span>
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

  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-ink-2 p-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder={datasetType === 'airbnb' ? 'Search listing, neighbourhood, host...' : 'Search state or YYYY-MM-DD...'}
            className="focus-ring rounded-lg border border-white/15 bg-ink px-3 py-1.5 text-xs text-bone"
          />

          {datasetType === 'airbnb' ? (
            <>
              <select
                aria-label="Filter by Borough"
                value={borough}
                onChange={(e) => { setBorough(e.target.value); setPage(0); }}
                className="focus-ring rounded-lg border border-white/15 bg-ink px-3 py-1.5 text-xs text-bone"
              >
                <option value="All">All Boroughs</option>
                {boroughs.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <select
                aria-label="Filter by Room Type"
                value={roomType}
                onChange={(e) => { setRoomType(e.target.value); setPage(0); }}
                className="focus-ring rounded-lg border border-white/15 bg-ink px-3 py-1.5 text-xs text-bone"
              >
                <option value="All">All Room Types</option>
                {roomTypes.map((rt) => <option key={rt} value={rt}>{rt}</option>)}
              </select>
            </>
          ) : (
            <>
              <select
                aria-label="Filter by State"
                value={stateFilter}
                onChange={(e) => { setStateFilter(e.target.value); setPage(0); }}
                className="focus-ring rounded-lg border border-white/15 bg-ink px-3 py-1.5 text-xs text-bone"
              >
                <option value="All">All States / UTs</option>
                {states.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <select
                aria-label="Filter by Class Label"
                value={labelFilter}
                onChange={(e) => { setLabelFilter(e.target.value); setPage(0); }}
                className="focus-ring rounded-lg border border-white/15 bg-ink px-3 py-1.5 text-xs text-bone"
              >
                <option value="All">All Classes (Median Split)</option>
                <option value="High">High (&gt; {medianConfirmed})</option>
                <option value="Low">Low (&le; {medianConfirmed})</option>
              </select>
            </>
          )}
        </div>

        <a
          href={csvUrl}
          download
          className="focus-ring rounded-md bg-bone px-3 py-1.5 text-xs font-bold text-ink hover:bg-white"
        >
          ⤓ Download Original CSV
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-mist">
        <span>
          Total Matching Records: <strong className="text-bone">{totalRows.toLocaleString()}</strong>
          {medianConfirmed !== null && ` · Median Confirmed Threshold: ${medianConfirmed.toLocaleString()}`}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="rounded border border-white/15 px-2.5 py-1 text-bone hover:bg-white/10 disabled:opacity-35"
          >
            Prev
          </button>
          <span className="font-mono text-[11px]">{page + 1} / {totalPages}</span>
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

      <div className="max-h-[54vh] overflow-auto rounded-2xl border border-white/10 bg-[#06070b]">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="sticky top-0 z-10 bg-surface-2 text-[11px] uppercase tracking-wider text-bone">
            {datasetType === 'airbnb' ? (
              <tr>
                <th className="border-b border-white/10 px-3 py-2.5">ID</th>
                <th className="border-b border-white/10 px-3 py-2.5">Listing Name</th>
                <th className="border-b border-white/10 px-3 py-2.5">Borough</th>
                <th className="border-b border-white/10 px-3 py-2.5">Neighbourhood</th>
                <th className="border-b border-white/10 px-3 py-2.5">Room Type</th>
                <th className="border-b border-white/10 px-3 py-2.5">Price ($)</th>
                <th className="border-b border-white/10 px-3 py-2.5">Reviews</th>
                <th className="border-b border-white/10 px-3 py-2.5">Availability</th>
              </tr>
            ) : (
              <tr>
                <th className="border-b border-white/10 px-3 py-2.5">Sno</th>
                <th className="border-b border-white/10 px-3 py-2.5">Date</th>
                <th className="border-b border-white/10 px-3 py-2.5">State / UT</th>
                <th className="border-b border-white/10 px-3 py-2.5">Cured</th>
                <th className="border-b border-white/10 px-3 py-2.5">Deaths</th>
                <th className="border-b border-white/10 px-3 py-2.5">Confirmed</th>
                <th className="border-b border-white/10 px-3 py-2.5">Class Label</th>
              </tr>
            )}
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/[0.03]">
                {datasetType === 'airbnb' ? (
                  <>
                    <td className="px-3 py-2 font-mono text-mist">{String(r.id)}</td>
                    <td className="max-w-[240px] truncate px-3 py-2 text-bone">{String(r.name)}</td>
                    <td className="px-3 py-2 text-bone/85">{String(r.borough)}</td>
                    <td className="px-3 py-2 text-mist">{String(r.neighbourhood)}</td>
                    <td className="px-3 py-2 text-bone/85">{String(r.roomType)}</td>
                    <td className="px-3 py-2 font-mono text-emerald-300">${String(r.price)}</td>
                    <td className="px-3 py-2 font-mono text-bone/85">{String(r.numberOfReviews)}</td>
                    <td className="px-3 py-2 font-mono text-mist">{String(r.availability365)}d</td>
                  </>
                ) : (
                  <>
                    <td className="px-3 py-2 font-mono text-mist">{String(r.sno)}</td>
                    <td className="px-3 py-2 font-mono text-bone/85">{String(r.date)}</td>
                    <td className="px-3 py-2 text-bone">{String(r.state)}</td>
                    <td className="px-3 py-2 font-mono text-emerald-300">{Number(r.cured).toLocaleString()}</td>
                    <td className="px-3 py-2 font-mono text-rose-300">{Number(r.deaths).toLocaleString()}</td>
                    <td className="px-3 py-2 font-mono text-bone">{Number(r.confirmed).toLocaleString()}</td>
                    <td className="px-3 py-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          r.label === 'High'
                            ? 'bg-crimson/20 text-crimson-2'
                            : 'bg-sky-500/20 text-sky-300'
                        }`}
                      >
                        {String(r.label)}
                      </span>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
