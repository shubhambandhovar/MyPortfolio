import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { callAnalyticsWorker } from '../../workers/useAnalyticsWorker';

const COLORS = ['#e5132b', '#38bdf8', '#f59e0b', '#34d399', '#a855f7', '#fb7185'];

export default function AnalyticsDashboard({
  mode,
  assetUrl,
}: {
  mode: 'excel' | 'airbnb';
  assetUrl: string;
}) {
  return mode === 'excel' ? (
    <ExcelDashboard workbookUrl={assetUrl} />
  ) : (
    <AirbnbDashboard csvUrl={assetUrl} />
  );
}

// =========================================================================
// STORE DATA ANALYSIS (EXCEL RECREATION)
// =========================================================================
function ExcelDashboard({ workbookUrl }: { workbookUrl: string }) {
  const [options, setOptions] = useState<{
    months: string[];
    channels: string[];
    categories: string[];
    genders: string[];
    statuses: string[];
  }>({ months: [], channels: [], categories: [], genders: [], statuses: [] });
  const [month, setMonth] = useState('All');
  const [channel, setChannel] = useState('All');
  const [category, setCategory] = useState('All');
  const [gender, setGender] = useState('All');
  const [status, setStatus] = useState('All');

  const [data, setData] = useState<{
    kpis: { totalSales: number; orderCount: number; totalQty: number; avgOrderValue: number; deliveredRate: number };
    monthlySeries: { month: string; sales: number; orders: number }[];
    genderSeries: { name: string; sales: number; orders: number }[];
    statusSeries: { name: string; count: number; pct: number }[];
    topStates: { state: string; sales: number }[];
    ageGenderSeries: { ageGroup: string; Men: number; Women: number }[];
    channelSeries: { channel: string; orders: number; pct: number }[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    callAnalyticsWorker<{ options: typeof options }>('excel:init', { url: workbookUrl })
      .then((res) => {
        if (!cancelled) {
          setOptions(res.options);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to parse Excel workbook');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [workbookUrl]);

  useEffect(() => {
    if (loading) return;
    let cancelled = false;
    callAnalyticsWorker<NonNullable<typeof data>>('excel:dashboard', {
      month,
      channel,
      category,
      gender,
      status,
    }).then((res) => {
      if (!cancelled) setData(res);
    });
    return () => {
      cancelled = true;
    };
  }, [loading, month, channel, category, gender, status]);

  if (loading || !data) {
    return (
      <div className="flex min-h-[45vh] items-center justify-center gap-3 rounded-2xl border border-white/10 bg-surface p-8 text-sm text-mist">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-crimson-2 border-t-transparent" />
        <span>Loading Store Data Analysis.xlsx &amp; building Pivot metrics...</span>
      </div>
    );
  }
  if (error) {
    return <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-5 text-sm text-rose-200">{error}</p>;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-400/20 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-100">
        <span>
          Recreated Browser Dashboard powered directly by SheetJS calculations from all 31,047 rows of <strong>Store Data Analysis.xlsx</strong>.
        </span>
        <a href={workbookUrl} download className="rounded-md bg-bone px-3 py-1 text-xs font-bold text-ink">
          ⤓ Download Original .xlsx
        </a>
      </div>

      {/* Slicer Controls */}
      <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        <SelectFilter label="Month Slicer" value={month} onChange={setMonth} items={options.months} />
        <SelectFilter label="Channel Slicer" value={channel} onChange={setChannel} items={options.channels} />
        <SelectFilter label="Category Slicer" value={category} onChange={setCategory} items={options.categories} />
        <SelectFilter label="Gender" value={gender} onChange={setGender} items={options.genders} />
        <SelectFilter label="Order Status" value={status} onChange={setStatus} items={options.statuses} />
        <button
          type="button"
          onClick={() => {
            setMonth('All');
            setChannel('All');
            setCategory('All');
            setGender('All');
            setStatus('All');
          }}
          className="self-end rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-bone hover:bg-white/15"
        >
          ↺ Reset Slicers
        </button>
      </div>

      {/* KPI Row */}
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Total Sales (INR)" value={`₹${data.kpis.totalSales.toLocaleString('en-IN')}`} />
        <KpiCard label="Total Orders" value={data.kpis.orderCount.toLocaleString()} />
        <KpiCard label="Average Order Value" value={`₹${data.kpis.avgOrderValue.toLocaleString('en-IN')}`} />
        <KpiCard label="Delivered Rate" value={`${data.kpis.deliveredRate}%`} />
      </dl>

      {/* Recreated Charts matching Workbook Pivot Sheets */}
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartCard title="Orders vs Sales by Month" subtitle="Recreated from Pivot Sheet: Order vs sells">
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={data.monthlySeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff14" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={11} />
              <YAxis yAxisId="left" stroke="#9ca3af" fontSize={11} tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`} />
              <YAxis yAxisId="right" orientation="right" stroke="#38bdf8" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8, color: '#f5f5f5' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar yAxisId="left" dataKey="sales" name="Sales (INR)" fill="#e5132b" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="orders" name="Orders" stroke="#38bdf8" strokeWidth={2} dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top 5 States by Sales (INR)" subtitle="Recreated from Pivot Sheet: Top 5 Sales">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.topStates} layout="vertical" margin={{ left: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff14" />
              <XAxis type="number" stroke="#9ca3af" fontSize={11} tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`} />
              <YAxis type="category" dataKey="state" stroke="#d1d5db" fontSize={10} width={110} />
              <Tooltip contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8 }} />
              <Bar dataKey="sales" name="Sales (INR)" fill="#f59e0b" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Order Channels Breakdown" subtitle="Recreated from Pivot Sheet: order channel">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.channelSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff14" />
              <XAxis dataKey="channel" stroke="#9ca3af" fontSize={11} />
              <YAxis stroke="#9ca3af" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8 }} />
              <Bar dataKey="orders" name="Orders" fill="#34d399" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Men vs Women & Age Demographics" subtitle="Recreated from Pivot Sheets: men vs women & OrdersAge Vs Gender">
          <div className="grid h-[250px] grid-cols-1 gap-3 sm:grid-cols-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.genderSeries} dataKey="sales" nameKey="name" innerRadius={42} outerRadius={72} paddingAngle={3}>
                  {data.genderSeries.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.ageGenderSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff14" />
                <XAxis dataKey="ageGroup" stroke="#9ca3af" fontSize={11} />
                <YAxis stroke="#9ca3af" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8 }} />
                <Bar dataKey="Women" fill="#e5132b" />
                <Bar dataKey="Men" fill="#38bdf8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}

// =========================================================================
// AIRBNB TABLEAU RECREATION
// =========================================================================
function AirbnbDashboard({ csvUrl }: { csvUrl: string }) {
  const [boroughs, setBoroughs] = useState<string[]>([]);
  const [roomTypes, setRoomTypes] = useState<string[]>([]);
  const [borough, setBorough] = useState('All');
  const [roomType, setRoomType] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [data, setData] = useState<{
    kpis: {
      totalListings: number;
      totalHosts: number;
      totalNeighbourhoods: number;
      totalReviews: number;
      avgPrice: number;
      avgReviewsPerMonth: number;
    };
    boroughSeries: { borough: string; listings: number; avgPrice: number; reviews: number }[];
    topNeighbourhoods: { neighbourhood: string; avgPrice: number; listings: number }[];
    yearSeries: { year: string; reviews: number; listings: number }[];
    roomBoroughMatrix: {
      boroughs: string[];
      rows: { roomType: string; cells: { borough: string; count: number; avgPrice: number }[] }[];
    };
    geoSample: { lat: number; lon: number; borough: string; price: number; name: string }[];
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    callAnalyticsWorker<{ boroughs: string[]; roomTypes: string[] }>('airbnb:init', { url: csvUrl })
      .then((res) => {
        if (!cancelled) {
          setBoroughs(res.boroughs);
          setRoomTypes(res.roomTypes);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load Airbnb dataset');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [csvUrl]);

  useEffect(() => {
    if (loading) return;
    let cancelled = false;
    callAnalyticsWorker<NonNullable<typeof data>>('airbnb:query', {
      borough,
      roomType,
      maxPrice,
      search: '',
      sortKey: 'numberOfReviews',
      sortDir: 'desc',
      page: 0,
      pageSize: 10,
    }).then((res) => {
      if (!cancelled) setData(res);
    });
    return () => {
      cancelled = true;
    };
  }, [loading, borough, roomType, maxPrice]);

  if (loading || !data) {
    return (
      <div className="flex min-h-[45vh] items-center justify-center gap-3 rounded-2xl border border-white/10 bg-surface p-8 text-sm text-mist">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-crimson-2 border-t-transparent" />
        <span>Loading 48,895 NYC listings from AB_NYC_2019.csv in Web Worker...</span>
      </div>
    );
  }
  if (error) {
    return <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-5 text-sm text-rose-200">{error}</p>;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-400/20 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-100">
        <span>
          Web Adaptation reproducing verified views from <strong>Tableau Project.twb</strong> (`Dashboard 1`, calculated KPIs, `Sheet 1–9`) using public `AB_NYC_2019.csv`.
        </span>
        <div className="flex gap-2">
          <a href="/project-assets/airbnb/Tableau Project.twb" download className="rounded-md bg-bone px-2.5 py-1 text-xs font-bold text-ink">
            ⤓ .twb
          </a>
          <a href={csvUrl} download className="rounded-md border border-white/25 bg-black/30 px-2.5 py-1 text-xs font-semibold text-white">
            ⤓ CSV
          </a>
        </div>
      </div>

      {/* Filters */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <SelectFilter label="Borough (Neighbourhood Group)" value={borough} onChange={setBorough} items={boroughs} />
        <SelectFilter label="Room Type" value={roomType} onChange={setRoomType} items={roomTypes} />
        <div className="rounded-xl border border-white/10 bg-ink-2 px-3.5 py-2">
          <div className="flex justify-between text-[11px] font-semibold text-mist">
            <span>Max Price Cap</span>
            <span className="font-mono text-bone">${maxPrice === 10000 ? 'All' : maxPrice}</span>
          </div>
          <input
            type="range"
            min={50}
            max={1000}
            step={25}
            value={Math.min(1000, maxPrice)}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="mt-2 w-full accent-[#e5132b]"
          />
        </div>
        <button
          type="button"
          onClick={() => { setBorough('All'); setRoomType('All'); setMaxPrice(10000); }}
          className="self-end rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-bone hover:bg-white/15"
        >
          ↺ Show All Price Tiers ($10k)
        </button>
      </div>

      {/* Calculated KPI Row (mirrors Tableau Calculated Fields) */}
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <KpiCard label="Total Listings" value={data.kpis.totalListings.toLocaleString()} />
        <KpiCard label="Total Hosts (Unique)" value={data.kpis.totalHosts.toLocaleString()} />
        <KpiCard label="Total Neighbourhoods" value={data.kpis.totalNeighbourhoods.toLocaleString()} />
        <KpiCard label="Total Reviews" value={data.kpis.totalReviews.toLocaleString()} />
        <KpiCard label="Avg Price / Night" value={`$${data.kpis.avgPrice}`} />
      </dl>

      {/* Charts */}
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartCard title="Sheet 5 · Listings & Avg Price by Borough" subtitle="Bar / price breakdown across NYC neighbourhood groups">
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={data.boroughSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff14" />
              <XAxis dataKey="borough" stroke="#9ca3af" fontSize={11} />
              <YAxis yAxisId="left" stroke="#9ca3af" fontSize={11} />
              <YAxis yAxisId="right" orientation="right" stroke="#f59e0b" fontSize={11} tickFormatter={(v) => `$${v}`} />
              <Tooltip contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar yAxisId="left" dataKey="listings" name="Listings" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="avgPrice" name="Avg Price ($)" stroke="#f59e0b" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Sheet 1 · Geographic Distribution (Sampled Coordinates)" subtitle="Latitude vs Longitude scatter colored by Borough">
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff14" />
              <XAxis type="number" dataKey="lon" name="Longitude" domain={['auto', 'auto']} stroke="#9ca3af" fontSize={10} />
              <YAxis type="number" dataKey="lat" name="Latitude" domain={['auto', 'auto']} stroke="#9ca3af" fontSize={10} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8 }} />
              <Scatter name="Listings Sample" data={data.geoSample} fill="#e5132b" fillOpacity={0.65} />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Sheet 8 · Top Neighbourhoods by Average Price" subtitle="Minimum 5 listings threshold for fair averages">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.topNeighbourhoods} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff14" />
              <XAxis type="number" stroke="#9ca3af" fontSize={11} tickFormatter={(v) => `$${v}`} />
              <YAxis type="category" dataKey="neighbourhood" stroke="#d1d5db" fontSize={10} width={115} />
              <Tooltip contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8 }} />
              <Bar dataKey="avgPrice" name="Avg Price ($)" fill="#a855f7" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Sheet 6 · Review Volume by Last Review Year" subtitle="Yearly review activity across matching NYC listings">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data.yearSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff14" />
              <XAxis dataKey="year" stroke="#9ca3af" fontSize={11} />
              <YAxis stroke="#9ca3af" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8 }} />
              <Line type="monotone" dataKey="reviews" name="Total Reviews" stroke="#34d399" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Sheet 9: Square Matrix (Room Type x Borough) */}
      <ChartCard title="Sheet 9 · Room Type vs Borough Matrix" subtitle="Listing count & average nightly price per segment">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-mist">
                <th className="py-2 pr-3">Room Type</th>
                {data.roomBoroughMatrix.boroughs.map((b) => (
                  <th key={b} className="px-3 py-2">{b}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.roomBoroughMatrix.rows.map((row) => (
                <tr key={row.roomType} className="border-b border-white/5">
                  <td className="py-2.5 pr-3 font-semibold text-bone">{row.roomType}</td>
                  {row.cells.map((cell) => (
                    <td key={cell.borough} className="px-3 py-2.5">
                      <span className="font-mono font-bold text-bone">{cell.count.toLocaleString()}</span>
                      <span className="ml-1.5 text-[11px] text-amber-300">(${cell.avgPrice})</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}

function SelectFilter({
  label,
  value,
  onChange,
  items,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  items: string[];
}) {
  return (
    <label className="block rounded-xl border border-white/10 bg-ink-2 px-3 py-2">
      <span className="block text-[10px] font-bold uppercase tracking-wider text-mist">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full bg-transparent text-xs font-semibold text-bone focus:outline-none"
      >
        <option value="All" className="bg-ink text-bone">All</option>
        {items.map((item) => (
          <option key={item} value={item} className="bg-ink text-bone">
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-surface p-3.5">
      <dt className="text-[10px] font-bold uppercase tracking-wider text-mist">{label}</dt>
      <dd className="mt-1 font-display text-2xl tracking-wide text-bone">{value}</dd>
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-surface p-4 sm:p-5">
      <h4 className="text-sm font-bold text-bone">{title}</h4>
      <p className="mb-4 text-[11px] text-mist">{subtitle}</p>
      {children}
    </section>
  );
}
