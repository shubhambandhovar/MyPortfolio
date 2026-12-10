import * as XLSX from 'xlsx';

// ---------- Shared CSV Parser (handles quoted fields with commas cleanly) ----------
function parseCsvLines(text: string): string[][] {
  const rows: string[][] = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line || !line.trim()) continue;
    const cols: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let j = 0; j < line.length; j++) {
      const ch = line[j];
      if (ch === '"') {
        if (inQuotes && line[j + 1] === '"') {
          cur += '"';
          j++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        cols.push(cur);
        cur = '';
      } else {
        cur += ch;
      }
    }
    cols.push(cur);
    rows.push(cols);
  }
  return rows;
}

// ---------- Deterministic Mulberry32 PRNG ----------
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// =========================================================================
// 1. EXCEL STATE (Store Data Analysis.xlsx)
// =========================================================================
type StoreRow = {
  index: number;
  orderId: string;
  custId: string;
  gender: string;
  ageGroup: string;
  age: number;
  month: string;
  status: string;
  channel: string;
  category: string;
  size: string;
  qty: number;
  amount: number;
  city: string;
  state: string;
  b2b: string;
};

let excelSheetsCache: Record<string, { headers: string[]; rows: (string | number | boolean | null)[][] }> = {};
let excelSheetOrder: string[] = [];
let storeRecords: StoreRow[] = [];

const MONTH_ORDER = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

async function initExcel(url: string) {
  if (!excelSheetOrder.length) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to load Excel workbook (${res.status})`);
    const buf = await res.arrayBuffer();
    const wb = XLSX.read(buf, { type: 'array' });
    excelSheetOrder = [...wb.SheetNames];
    excelSheetsCache = {};
    for (const name of wb.SheetNames) {
      const ws = wb.Sheets[name];
      const matrix = XLSX.utils.sheet_to_json<(string | number | boolean | null)[]>(ws, {
        header: 1,
        defval: null,
      });
      const nonEmpty = matrix.filter((r) => r.some((c) => c !== null && c !== ''));
      const headers = (nonEmpty[0] || []).map((h, i) => (h !== null && h !== '' ? String(h).trim() : `Col ${i + 1}`));
      const rows = nonEmpty.slice(1);
      excelSheetsCache[name] = { headers, rows };

      if (name.trim() === 'Store data') {
        storeRecords = rows
          .filter((r) => r[0] !== null && r[1] !== null)
          .map((r) => ({
            index: Number(r[0]) || 0,
            orderId: String(r[1] ?? ''),
            custId: String(r[2] ?? ''),
            gender: String(r[3] ?? '').trim(),
            ageGroup: String(r[4] ?? '').trim(),
            age: Number(r[5]) || 0,
            month: String(r[7] ?? '').trim(),
            status: String(r[8] ?? '').trim(),
            channel: String(r[9] ?? '').trim(),
            category: String(r[11] ?? '').trim(),
            size: String(r[12] ?? '').trim(),
            qty: Number(r[13]) || 0,
            amount: Number(r[15]) || 0,
            city: String(r[16] ?? '').trim(),
            state: String(r[17] ?? '').trim(),
            b2b: r[20] ? 'True' : 'False',
          }));
      }
    }
  }

  const options = {
    months: MONTH_ORDER.filter((m) => storeRecords.some((r) => r.month === m)),
    channels: [...new Set(storeRecords.map((r) => r.channel).filter(Boolean))].sort(),
    categories: [...new Set(storeRecords.map((r) => r.category).filter(Boolean))].sort(),
    genders: [...new Set(storeRecords.map((r) => r.gender).filter(Boolean))].sort(),
    statuses: [...new Set(storeRecords.map((r) => r.status).filter(Boolean))].sort(),
  };

  return {
    sheetNames: excelSheetOrder,
    sheetCounts: Object.fromEntries(excelSheetOrder.map((s) => [s, excelSheetsCache[s]?.rows.length ?? 0])),
    options,
  };
}

function queryExcelDashboard(filters: {
  month: string;
  channel: string;
  category: string;
  gender: string;
  status: string;
}) {
  const filtered = storeRecords.filter((r) => {
    if (filters.month !== 'All' && r.month !== filters.month) return false;
    if (filters.channel !== 'All' && r.channel !== filters.channel) return false;
    if (filters.category !== 'All' && r.category !== filters.category) return false;
    if (filters.gender !== 'All' && r.gender !== filters.gender) return false;
    if (filters.status !== 'All' && r.status !== filters.status) return false;
    return true;
  });

  let totalSales = 0;
  let totalQty = 0;
  let deliveredCount = 0;
  const byMonth = new Map<string, { sales: number; orders: number }>();
  const byGender = new Map<string, { sales: number; orders: number }>();
  const byStatus = new Map<string, number>();
  const byState = new Map<string, number>();
  const byAgeGender = new Map<string, { Men: number; Women: number }>();
  const byChannel = new Map<string, { orders: number; sales: number }>();

  for (const r of filtered) {
    totalSales += r.amount;
    totalQty += r.qty;
    if (r.status === 'Delivered') deliveredCount++;

    const m = byMonth.get(r.month) ?? { sales: 0, orders: 0 };
    m.sales += r.amount;
    m.orders += 1;
    byMonth.set(r.month, m);

    const g = byGender.get(r.gender) ?? { sales: 0, orders: 0 };
    g.sales += r.amount;
    g.orders += 1;
    byGender.set(r.gender, g);

    byStatus.set(r.status, (byStatus.get(r.status) ?? 0) + 1);
    if (r.state) byState.set(r.state, (byState.get(r.state) ?? 0) + r.amount);

    const ag = byAgeGender.get(r.ageGroup) ?? { Men: 0, Women: 0 };
    if (r.gender === 'Men') ag.Men += 1;
    else if (r.gender === 'Women') ag.Women += 1;
    byAgeGender.set(r.ageGroup, ag);

    const ch = byChannel.get(r.channel) ?? { orders: 0, sales: 0 };
    ch.orders += 1;
    ch.sales += r.amount;
    byChannel.set(r.channel, ch);
  }

  const orderCount = filtered.length;
  return {
    kpis: {
      totalSales,
      orderCount,
      totalQty,
      avgOrderValue: orderCount ? Math.round(totalSales / orderCount) : 0,
      deliveredRate: orderCount ? Number(((deliveredCount / orderCount) * 100).toFixed(1)) : 0,
    },
    monthlySeries: MONTH_ORDER.map((m) => ({
      month: m.slice(0, 3),
      fullMonth: m,
      sales: byMonth.get(m)?.sales ?? 0,
      orders: byMonth.get(m)?.orders ?? 0,
    })).filter((d) => filters.month === 'All' || d.fullMonth === filters.month),
    genderSeries: [...byGender.entries()].map(([name, val]) => ({ name, ...val })),
    statusSeries: [...byStatus.entries()]
      .map(([name, count]) => ({
        name,
        count,
        pct: orderCount ? Number(((count / orderCount) * 100).toFixed(1)) : 0,
      }))
      .sort((a, b) => b.count - a.count),
    topStates: [...byState.entries()]
      .map(([state, sales]) => ({ state, sales }))
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 5),
    ageGenderSeries: ['Adult', 'Senior', 'TeenAger']
      .filter((k) => byAgeGender.has(k))
      .map((ageGroup) => {
        const entry = byAgeGender.get(ageGroup)!;
        return {
          ageGroup,
          Men: entry.Men,
          Women: entry.Women,
          MenPct: orderCount ? Number(((entry.Men / orderCount) * 100).toFixed(2)) : 0,
          WomenPct: orderCount ? Number(((entry.Women / orderCount) * 100).toFixed(2)) : 0,
        };
      }),
    channelSeries: [...byChannel.entries()]
      .map(([channel, val]) => ({
        channel,
        orders: val.orders,
        sales: val.sales,
        pct: orderCount ? Number(((val.orders / orderCount) * 100).toFixed(2)) : 0,
      }))
      .sort((a, b) => b.orders - a.orders),
  };
}

function queryExcelSheetPage(params: {
  sheetName: string;
  search: string;
  sortCol: number | null;
  sortDir: 'asc' | 'desc';
  page: number;
  pageSize: number;
}) {
  const sheet = excelSheetsCache[params.sheetName];
  if (!sheet) return { headers: [], rows: [], totalRows: 0 };

  let rows = sheet.rows;
  const q = params.search.trim().toLowerCase();
  if (q) {
    rows = rows.filter((r) => r.some((cell) => cell !== null && String(cell).toLowerCase().includes(q)));
  }

  if (params.sortCol !== null && params.sortCol >= 0) {
    const col = params.sortCol;
    const mul = params.sortDir === 'asc' ? 1 : -1;
    rows = [...rows].sort((a, b) => {
      const av = a[col];
      const bv = b[col];
      if (av === bv) return 0;
      if (av === null || av === undefined) return 1;
      if (bv === null || bv === undefined) return -1;
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * mul;
      return String(av).localeCompare(String(bv)) * mul;
    });
  }

  const totalRows = rows.length;
  const start = params.page * params.pageSize;
  const paged = rows.slice(start, start + params.pageSize);
  return { headers: sheet.headers, rows: paged, totalRows };
}

// =========================================================================
// 2. AIRBNB TABLEAU DATA (AB_NYC_2019.csv)
// =========================================================================
type AirbnbRow = {
  id: number;
  name: string;
  hostId: string;
  hostName: string;
  borough: string;
  neighbourhood: string;
  latitude: number;
  longitude: number;
  roomType: string;
  price: number;
  minimumNights: number;
  numberOfReviews: number;
  lastReview: string;
  lastReviewYear: string;
  reviewsPerMonth: number;
  availability365: number;
};

let airbnbRows: AirbnbRow[] = [];

async function initAirbnb(url: string) {
  if (!airbnbRows.length) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to load Airbnb dataset (${res.status})`);
    const text = await res.text();
    const matrix = parseCsvLines(text);
    airbnbRows = matrix.slice(1).map((c) => {
      const lr = (c[12] || '').trim();
      let yr = '';
      if (lr) {
        const parts = lr.split('/');
        if (parts.length === 3 && parts[2].length === 4) yr = parts[2];
        else if (lr.includes('-')) yr = lr.slice(0, 4);
      }
      return {
        id: Number(c[0]) || 0,
        name: c[1] || '',
        hostId: c[2] || '',
        hostName: c[3] || '',
        borough: c[4] || '',
        neighbourhood: c[5] || '',
        latitude: Number(c[6]) || 0,
        longitude: Number(c[7]) || 0,
        roomType: c[8] || '',
        price: Number(c[9]) || 0,
        minimumNights: Number(c[10]) || 0,
        numberOfReviews: Number(c[11]) || 0,
        lastReview: lr,
        lastReviewYear: yr,
        reviewsPerMonth: Number(c[13]) || 0,
        availability365: Number(c[15]) || 0,
      };
    });
  }

  return {
    totalRows: airbnbRows.length,
    boroughs: [...new Set(airbnbRows.map((r) => r.borough).filter(Boolean))].sort(),
    roomTypes: [...new Set(airbnbRows.map((r) => r.roomType).filter(Boolean))].sort(),
  };
}

function queryAirbnb(filters: {
  borough: string;
  roomType: string;
  maxPrice: number;
  search: string;
  sortKey: keyof AirbnbRow;
  sortDir: 'asc' | 'desc';
  page: number;
  pageSize: number;
}) {
  const q = filters.search.trim().toLowerCase();
  const filtered = airbnbRows.filter((r) => {
    if (filters.borough !== 'All' && r.borough !== filters.borough) return false;
    if (filters.roomType !== 'All' && r.roomType !== filters.roomType) return false;
    if (r.price > filters.maxPrice) return false;
    if (
      q &&
      !r.name.toLowerCase().includes(q) &&
      !r.neighbourhood.toLowerCase().includes(q) &&
      !r.hostName.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  const hosts = new Set<string>();
  const neighbourhoods = new Set<string>();
  let totalReviews = 0;
  let sumReviewsPerMonth = 0;
  let revMonthCount = 0;
  let sumPrice = 0;

  const byBorough = new Map<string, { count: number; priceSum: number; reviews: number }>();
  const byNeighbourhood = new Map<string, { count: number; priceSum: number; borough: string }>();
  const byYear = new Map<string, { reviews: number; listings: number }>();
  const matrix = new Map<string, Map<string, { count: number; priceSum: number }>>();

  for (const r of filtered) {
    if (r.hostId) hosts.add(r.hostId);
    if (r.neighbourhood) neighbourhoods.add(r.neighbourhood);
    totalReviews += r.numberOfReviews;
    sumPrice += r.price;
    if (r.reviewsPerMonth > 0) {
      sumReviewsPerMonth += r.reviewsPerMonth;
      revMonthCount++;
    }

    const b = byBorough.get(r.borough) ?? { count: 0, priceSum: 0, reviews: 0 };
    b.count++;
    b.priceSum += r.price;
    b.reviews += r.numberOfReviews;
    byBorough.set(r.borough, b);

    const n = byNeighbourhood.get(r.neighbourhood) ?? { count: 0, priceSum: 0, borough: r.borough };
    n.count++;
    n.priceSum += r.price;
    byNeighbourhood.set(r.neighbourhood, n);

    if (r.lastReviewYear && Number(r.lastReviewYear) >= 2011) {
      const y = byYear.get(r.lastReviewYear) ?? { reviews: 0, listings: 0 };
      y.reviews += r.numberOfReviews;
      y.listings += 1;
      byYear.set(r.lastReviewYear, y);
    }

    const rowMap = matrix.get(r.roomType) ?? new Map<string, { count: number; priceSum: number }>();
    const cell = rowMap.get(r.borough) ?? { count: 0, priceSum: 0 };
    cell.count++;
    cell.priceSum += r.price;
    rowMap.set(r.borough, cell);
    matrix.set(r.roomType, rowMap);
  }

  // Deterministic uniform sample <= 900 coordinates for smooth Tableau Geo Heatmap view
  const step = Math.max(1, Math.floor(filtered.length / 900));
  const geoSample: { lat: number; lon: number; borough: string; price: number; name: string }[] = [];
  for (let i = 0; i < filtered.length && geoSample.length < 900; i += step) {
    const r = filtered[i];
    if (r.latitude && r.longitude) {
      geoSample.push({ lat: r.latitude, lon: r.longitude, borough: r.borough, price: r.price, name: r.name });
    }
  }

  // Paginated & sorted table rows
  const mul = filters.sortDir === 'asc' ? 1 : -1;
  const sorted = [...filtered].sort((a, b) => {
    const av = a[filters.sortKey];
    const bv = b[filters.sortKey];
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * mul;
    return String(av).localeCompare(String(bv)) * mul;
  });
  const pagedRows = sorted.slice(filters.page * filters.pageSize, (filters.page + 1) * filters.pageSize);

  const boroughNames = [...byBorough.keys()].sort();
  const roomTypeNames = [...matrix.keys()].sort();

  return {
    kpis: {
      totalListings: filtered.length,
      totalHosts: hosts.size,
      totalNeighbourhoods: neighbourhoods.size,
      totalReviews,
      avgPrice: filtered.length ? Math.round(sumPrice / filtered.length) : 0,
      avgReviewsPerMonth: revMonthCount ? Number((sumReviewsPerMonth / revMonthCount).toFixed(2)) : 0,
    },
    boroughSeries: [...byBorough.entries()]
      .map(([borough, v]) => ({
        borough,
        listings: v.count,
        avgPrice: Math.round(v.priceSum / v.count),
        reviews: v.reviews,
      }))
      .sort((a, b) => b.listings - a.listings),
    topNeighbourhoods: [...byNeighbourhood.entries()]
      .filter(([, v]) => v.count >= 5)
      .map(([neighbourhood, v]) => ({
        neighbourhood,
        borough: v.borough,
        avgPrice: Math.round(v.priceSum / v.count),
        listings: v.count,
      }))
      .sort((a, b) => b.avgPrice - a.avgPrice)
      .slice(0, 12),
    yearSeries: [...byYear.entries()]
      .map(([year, v]) => ({ year, reviews: v.reviews, listings: v.listings }))
      .sort((a, b) => Number(a.year) - Number(b.year)),
    roomBoroughMatrix: {
      boroughs: boroughNames,
      rows: roomTypeNames.map((rt) => ({
        roomType: rt,
        cells: boroughNames.map((b) => {
          const c = matrix.get(rt)?.get(b);
          return {
            borough: b,
            count: c?.count ?? 0,
            avgPrice: c && c.count ? Math.round(c.priceSum / c.count) : 0,
          };
        }),
      })),
    },
    geoSample,
    table: {
      totalRows: filtered.length,
      rows: pagedRows,
    },
  };
}

// =========================================================================
// 3. COVID-19 DATASET & ML EVALUATION (knnproj.R + Naivebayesproj.R logic)
// =========================================================================
type CovidRow = {
  sno: number;
  date: string;
  state: string;
  cured: number;
  deaths: number;
  confirmed: number;
  label: 'High' | 'Low';
};

let covidRows: CovidRow[] = [];
let covidMedian = 0;

async function initCovid(url: string) {
  if (!covidRows.length) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to load COVID-19 dataset (${res.status})`);
    const text = await res.text();
    const lines = parseCsvLines(text).slice(1);
    const parsed: Omit<CovidRow, 'label'>[] = [];
    for (const c of lines) {
      if (c.length < 9) continue;
      const cured = Number(c[6]);
      const deaths = Number(c[7]);
      const confirmed = Number(c[8]);
      if (
        c[6] === '' || c[7] === '' || c[8] === '' ||
        Number.isNaN(cured) || Number.isNaN(deaths) || Number.isNaN(confirmed)
      ) {
        continue;
      }
      parsed.push({
        sno: Number(c[0]) || 0,
        date: (c[1] || '').trim(),
        state: (c[3] || '').trim(),
        cured,
        deaths,
        confirmed,
      });
    }
    const sortedConf = parsed.map((r) => r.confirmed).sort((a, b) => a - b);
    const n = sortedConf.length;
    covidMedian = n % 2 === 0 ? (sortedConf[n / 2 - 1] + sortedConf[n / 2]) / 2 : sortedConf[Math.floor(n / 2)];
    covidRows = parsed.map((r) => ({
      ...r,
      label: r.confirmed > covidMedian ? 'High' : 'Low',
    }));
  }

  return {
    cleanCount: covidRows.length,
    medianConfirmed: covidMedian,
    states: [...new Set(covidRows.map((r) => r.state).filter(Boolean))].sort(),
  };
}

function queryCovidDataset(params: {
  state: string;
  label: string;
  search: string;
  page: number;
  pageSize: number;
}) {
  const q = params.search.trim().toLowerCase();
  const filtered = covidRows.filter((r) => {
    if (params.state !== 'All' && r.state !== params.state) return false;
    if (params.label !== 'All' && r.label !== params.label) return false;
    if (q && !r.state.toLowerCase().includes(q) && !r.date.includes(q)) return false;
    return true;
  });
  return {
    totalRows: filtered.length,
    rows: filtered.slice(params.page * params.pageSize, (params.page + 1) * params.pageSize),
  };
}

function computeRocAndAuc(scores: { probHigh: number; actualHigh: boolean }[]) {
  const sorted = [...scores].sort((a, b) => b.probHigh - a.probHigh);
  const totalPos = sorted.filter((s) => s.actualHigh).length;
  const totalNeg = sorted.length - totalPos;
  if (!totalPos || !totalNeg) return { roc: [{ fpr: 0, tpr: 0 }, { fpr: 1, tpr: 1 }], auc: 0.5 };

  let tp = 0;
  let fp = 0;
  const rawPts: { fpr: number; tpr: number }[] = [{ fpr: 0, tpr: 0 }];
  let i = 0;
  while (i < sorted.length) {
    const curScore = sorted[i].probHigh;
    while (i < sorted.length && sorted[i].probHigh === curScore) {
      if (sorted[i].actualHigh) tp++;
      else fp++;
      i++;
    }
    rawPts.push({ fpr: fp / totalNeg, tpr: tp / totalPos });
  }
  rawPts.push({ fpr: 1, tpr: 1 });

  let auc = 0;
  for (let p = 1; p < rawPts.length; p++) {
    auc += ((rawPts[p].fpr - rawPts[p - 1].fpr) * (rawPts[p].tpr + rawPts[p - 1].tpr)) / 2;
  }

  // Downsample curve points nicely for chart rendering
  const step = Math.max(1, Math.floor(rawPts.length / 80));
  const roc = rawPts.filter((_, idx) => idx === 0 || idx === rawPts.length - 1 || idx % step === 0);
  return { roc, auc: Number(auc.toFixed(4)) };
}

function evalMetrics(preds: { predHigh: boolean; actualHigh: boolean }[]) {
  let tp = 0, fp = 0, tn = 0, fn = 0;
  for (const p of preds) {
    if (p.actualHigh && p.predHigh) tp++;
    else if (!p.actualHigh && p.predHigh) fp++;
    else if (!p.actualHigh && !p.predHigh) tn++;
    else fn++;
  }
  const total = preds.length || 1;
  const accuracy = (tp + tn) / total;
  const precision = tp + fp ? tp / (tp + fp) : 0;
  const recall = tp + fn ? tp / (tp + fn) : 0;
  const specificity = tn + fp ? tn / (tn + fp) : 0;
  const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
  return {
    tp, fp, tn, fn,
    accuracy: Number((accuracy * 100).toFixed(2)),
    precision: Number((precision * 100).toFixed(2)),
    recall: Number((recall * 100).toFixed(2)),
    specificity: Number((specificity * 100).toFixed(2)),
    f1: Number((f1 * 100).toFixed(2)),
  };
}

let cachedKnnNorm: { minC: number; maxC: number; minD: number; maxD: number; trainPts: { c: number; d: number; high: boolean }[] } | null = null;
let cachedNbStats: {
  pHigh: number;
  pLow: number;
  meanC_H: number; sdC_H: number; meanD_H: number; sdD_H: number;
  meanC_L: number; sdC_L: number; meanD_L: number; sdD_L: number;
} | null = null;
let lastK = 5;

function gaussianLogPdf(x: number, mean: number, sd: number) {
  const s = Math.max(sd, 1e-6);
  const z = (x - mean) / s;
  return -Math.log(Math.sqrt(2 * Math.PI) * s) - 0.5 * z * z;
}

function runCovidModels(params: { k: number; trainRatio: number; seed: number }) {
  lastK = Math.max(1, Math.min(25, Math.round(params.k)));
  const n = covidRows.length;
  const indices = Array.from({ length: n }, (_, i) => i);
  const rng = mulberry32(params.seed);
  // Fisher-Yates seeded shuffle matching reproducible split ratio
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  const trainCount = Math.floor(params.trainRatio * n);
  const trainIdx = indices.slice(0, trainCount);
  const testIdx = indices.slice(trainCount);

  // Min-max bounds matching knnproj.R normalize <- (x - min)/(max - min) across complete df
  let minC = Infinity, maxC = -Infinity, minD = Infinity, maxD = -Infinity;
  for (const r of covidRows) {
    if (r.cured < minC) minC = r.cured;
    if (r.cured > maxC) maxC = r.cured;
    if (r.deaths < minD) minD = r.deaths;
    if (r.deaths > maxD) maxD = r.deaths;
  }
  const spanC = maxC - minC || 1;
  const spanD = maxD - minD || 1;

  const trainNorm = trainIdx.map((idx) => {
    const r = covidRows[idx];
    return { c: (r.cured - minC) / spanC, d: (r.deaths - minD) / spanD, high: r.label === 'High' };
  });
  cachedKnnNorm = { minC, maxC, minD, maxD, trainPts: trainNorm };

  // Sort trainPts by c for ultra-fast bounded Euclidean search
  const trainSorted = [...trainNorm].sort((a, b) => a.c - b.c);

  const knnScores: { probHigh: number; predHigh: boolean; actualHigh: boolean }[] = [];
  for (const idx of testIdx) {
    const r = covidRows[idx];
    const tc = (r.cured - minC) / spanC;
    const td = (r.deaths - minD) / spanD;

    // Binary search nearest c starting point
    let lo = 0, hi = trainSorted.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (trainSorted[mid].c < tc) lo = mid + 1;
      else hi = mid;
    }

    // Track top-K distances expanding left and right! (Fast O(K log N) exact KNN)
    const bestDists: number[] = [];
    const bestHigh: boolean[] = [];
    const consider = (pt: { c: number; d: number; high: boolean }) => {
      const dist = (pt.c - tc) ** 2 + (pt.d - td) ** 2;
      if (bestDists.length < lastK) {
        bestDists.push(dist);
        bestHigh.push(pt.high);
      } else {
        let maxIdx = 0;
        for (let m = 1; m < bestDists.length; m++) {
          if (bestDists[m] > bestDists[maxIdx]) maxIdx = m;
        }
        if (dist < bestDists[maxIdx]) {
          bestDists[maxIdx] = dist;
          bestHigh[maxIdx] = pt.high;
        }
      }
    };

    const getWorstDist = () => {
      if (bestDists.length < lastK) return Infinity;
      let mx = 0;
      for (let m = 0; m < bestDists.length; m++) if (bestDists[m] > mx) mx = bestDists[m];
      return mx;
    };

    let l = lo - 1;
    let rPtr = lo;
    while (l >= 0 || rPtr < trainSorted.length) {
      const dL = l >= 0 ? (trainSorted[l].c - tc) ** 2 : Infinity;
      const dR = rPtr < trainSorted.length ? (trainSorted[rPtr].c - tc) ** 2 : Infinity;
      if (Math.min(dL, dR) > getWorstDist()) break;
      if (dL <= dR) consider(trainSorted[l--]);
      else consider(trainSorted[rPtr++]);
    }

    const highVotes = bestHigh.filter(Boolean).length;
    const probHigh = highVotes / lastK;
    knnScores.push({
      probHigh,
      predHigh: highVotes > lastK / 2,
      actualHigh: r.label === 'High',
    });
  }

  // Gaussian Naive Bayes matching e1071::naiveBayes on raw [Cured, Deaths]
  const highs = trainIdx.map((i) => covidRows[i]).filter((r) => r.label === 'High');
  const lows = trainIdx.map((i) => covidRows[i]).filter((r) => r.label === 'Low');
  const meanSd = (arr: number[]) => {
    const m = arr.reduce((s, v) => s + v, 0) / (arr.length || 1);
    const v = arr.reduce((s, x) => s + (x - m) ** 2, 0) / Math.max(1, arr.length - 1);
    return { mean: m, sd: Math.sqrt(v) };
  };
  const cH = meanSd(highs.map((r) => r.cured));
  const dH = meanSd(highs.map((r) => r.deaths));
  const cL = meanSd(lows.map((r) => r.cured));
  const dL = meanSd(lows.map((r) => r.deaths));
  const pHigh = highs.length / (trainCount || 1);
  const pLow = lows.length / (trainCount || 1);

  cachedNbStats = {
    pHigh, pLow,
    meanC_H: cH.mean, sdC_H: cH.sd, meanD_H: dH.mean, sdD_H: dH.sd,
    meanC_L: cL.mean, sdC_L: cL.sd, meanD_L: dL.mean, sdD_L: dL.sd,
  };

  const nbScores: { probHigh: number; predHigh: boolean; actualHigh: boolean }[] = [];
  for (const idx of testIdx) {
    const r = covidRows[idx];
    const logH = Math.log(pHigh || 1e-9) + gaussianLogPdf(r.cured, cH.mean, cH.sd) + gaussianLogPdf(r.deaths, dH.mean, dH.sd);
    const logL = Math.log(pLow || 1e-9) + gaussianLogPdf(r.cured, cL.mean, cL.sd) + gaussianLogPdf(r.deaths, dL.mean, dL.sd);
    const maxLog = Math.max(logH, logL);
    const expH = Math.exp(logH - maxLog);
    const expL = Math.exp(logL - maxLog);
    const probHigh = expH / (expH + expL);
    nbScores.push({
      probHigh,
      predHigh: probHigh >= 0.5,
      actualHigh: r.label === 'High',
    });
  }

  const knnEval = evalMetrics(knnScores);
  const nbEval = evalMetrics(nbScores);
  const knnRoc = computeRocAndAuc(knnScores);
  const nbRoc = computeRocAndAuc(nbScores);

  return {
    split: { trainCount, testCount: testIdx.length, medianThreshold: covidMedian, k: lastK },
    knn: { metrics: knnEval, auc: knnRoc.auc, roc: knnRoc.roc },
    naiveBayes: { metrics: nbEval, auc: nbRoc.auc, roc: nbRoc.roc },
  };
}

function predictSingleCovid(cured: number, deaths: number) {
  if (!cachedKnnNorm || !cachedNbStats) throw new Error('Run COVID-19 model first');
  const { minC, maxC, minD, maxD, trainPts } = cachedKnnNorm;
  const tc = (cured - minC) / (maxC - minC || 1);
  const td = (deaths - minD) / (maxD - minD || 1);
  const topK = trainPts
    .map((p) => ({ high: p.high, dist: Math.hypot(p.c - tc, p.d - td) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, lastK);
  const highVotes = topK.filter((p) => p.high).length;

  const s = cachedNbStats;
  const logH = Math.log(s.pHigh || 1e-9) + gaussianLogPdf(cured, s.meanC_H, s.sdC_H) + gaussianLogPdf(deaths, s.meanD_H, s.sdD_H);
  const logL = Math.log(s.pLow || 1e-9) + gaussianLogPdf(cured, s.meanC_L, s.sdC_L) + gaussianLogPdf(deaths, s.meanD_L, s.sdD_L);
  const m = Math.max(logH, logL);
  const pH = Math.exp(logH - m) / (Math.exp(logH - m) + Math.exp(logL - m));

  return {
    knnPrediction: highVotes > lastK / 2 ? 'High' : 'Low',
    knnConfidence: Number(((Math.max(highVotes, lastK - highVotes) / lastK) * 100).toFixed(1)),
    knnHighVotes: highVotes,
    k: lastK,
    nbPrediction: pH >= 0.5 ? 'High' : 'Low',
    nbProbHigh: Number((pH * 100).toFixed(1)),
  };
}

// =========================================================================
// WORKER MESSAGE DISPATCHER
// =========================================================================
self.onmessage = async (ev: MessageEvent) => {
  const { id, type, payload } = ev.data;
  try {
    let result: unknown;
    switch (type) {
      case 'excel:init':
        result = await initExcel(payload.url);
        break;
      case 'excel:dashboard':
        result = queryExcelDashboard(payload);
        break;
      case 'excel:sheet':
        result = queryExcelSheetPage(payload);
        break;
      case 'airbnb:init':
        result = await initAirbnb(payload.url);
        break;
      case 'airbnb:query':
        result = queryAirbnb(payload);
        break;
      case 'covid:init':
        result = await initCovid(payload.url);
        break;
      case 'covid:query':
        result = queryCovidDataset(payload);
        break;
      case 'covid:runML':
        result = runCovidModels(payload);
        break;
      case 'covid:predict':
        result = predictSingleCovid(payload.cured, payload.deaths);
        break;
      default:
        throw new Error(`Unknown worker action: ${type}`);
    }
    self.postMessage({ id, ok: true, result });
  } catch (err) {
    self.postMessage({ id, ok: false, error: err instanceof Error ? err.message : String(err) });
  }
};
