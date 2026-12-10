import { useEffect, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { callAnalyticsWorker } from '../../workers/useAnalyticsWorker';

type EvalMetrics = {
  tp: number;
  fp: number;
  tn: number;
  fn: number;
  accuracy: number;
  precision: number;
  recall: number;
  specificity: number;
  f1: number;
};

type MLResult = {
  split: { trainCount: number; testCount: number; medianThreshold: number; k: number };
  knn: { metrics: EvalMetrics; auc: number; roc: { fpr: number; tpr: number }[] };
  naiveBayes: { metrics: EvalMetrics; auc: number; roc: { fpr: number; tpr: number }[] };
};

export default function MachineLearningDemo({ csvUrl }: { csvUrl: string }) {
  const [cleanCount, setCleanCount] = useState(0);
  const [medianConfirmed, setMedianConfirmed] = useState(0);
  const [k, setK] = useState(5);
  const [trainRatio, setTrainRatio] = useState(0.7);
  const [seed, setSeed] = useState(1);

  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mlResult, setMlResult] = useState<MLResult | null>(null);

  const [curedInput, setCuredInput] = useState(35000);
  const [deathsInput, setDeathsInput] = useState(650);
  const [singlePred, setSinglePred] = useState<{
    knnPrediction: string;
    knnConfidence: number;
    knnHighVotes: number;
    k: number;
    nbPrediction: string;
    nbProbHigh: number;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    callAnalyticsWorker<{ cleanCount: number; medianConfirmed: number }>('covid:init', { url: csvUrl })
      .then((res) => {
        if (cancelled) return;
        setCleanCount(res.cleanCount);
        setMedianConfirmed(res.medianConfirmed);
        return callAnalyticsWorker<MLResult>('covid:runML', { k: 5, trainRatio: 0.7, seed: 1 });
      })
      .then((ml) => {
        if (cancelled || !ml) return;
        setMlResult(ml);
        setLoading(false);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to execute ML worker');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [csvUrl]);

  useEffect(() => {
    if (!mlResult) return;
    let cancelled = false;
    callAnalyticsWorker<NonNullable<typeof singlePred>>('covid:predict', {
      cured: curedInput,
      deaths: deathsInput,
    })
      .then((p) => {
        if (!cancelled) setSinglePred(p);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [mlResult, curedInput, deathsInput]);

  const rerunPipeline = () => {
    setRunning(true);
    callAnalyticsWorker<MLResult>('covid:runML', { k, trainRatio, seed })
      .then((res) => {
        setMlResult(res);
        setRunning(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Pipeline run failed');
        setRunning(false);
      });
  };

  if (loading || !mlResult) {
    return (
      <div className="flex min-h-[45vh] items-center justify-center gap-3 rounded-2xl border border-white/10 bg-surface p-8 text-sm text-mist">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-crimson-2 border-t-transparent" />
        <span>Executing KNN (k=5) &amp; Gaussian Naive Bayes on covid_19_india.csv inside Web Worker...</span>
      </div>
    );
  }
  if (error) {
    return <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-5 text-sm text-rose-200">{error}</p>;
  }

  // Merge ROC points on common grid [0..1] for overlaid visual comparison
  const rocSeries = Array.from({ length: 21 }, (_, idx) => {
    const fprGrid = Number((idx * 0.05).toFixed(2));
    const sampleTpr = (pts: { fpr: number; tpr: number }[]) => {
      const hit = pts.find((p) => p.fpr >= fprGrid) ?? pts[pts.length - 1];
      return Number(hit.tpr.toFixed(3));
    };
    return {
      fpr: fprGrid,
      knnTpr: sampleTpr(mlResult.knn.roc),
      nbTpr: sampleTpr(mlResult.naiveBayes.roc),
      baseline: fprGrid,
    };
  });

  return (
    <div className="space-y-5">
      {/* Educational & Runtime Disclaimer */}
      <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-100">
        <strong>Educational ML Adaptation Note:</strong> Executed live in a browser Web Worker using TypeScript implementations matching <code>knnproj.R</code> (min-max normalized `[Cured, Deaths]`, Euclidean KNN) and <code>Naivebayesproj.R</code> (Gaussian Naive Bayes) across {cleanCount.toLocaleString()} clean records from <code>covid_19_india.csv</code> (`Confirmed &gt; {medianConfirmed.toLocaleString()}` median split). Note: `Report.pdf` documents methodology without printed metric tables; metrics below are computed directly from this reproducible execution. Not a clinical or public-health forecasting service.
      </div>

      {/* Pipeline Parameters */}
      <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-white/10 bg-ink-2 p-4">
        <label className="block">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-mist">KNN Neighbors (`k`)</span>
          <select
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="mt-1 rounded-lg border border-white/15 bg-ink px-3 py-1.5 text-xs font-semibold text-bone"
          >
            {[1, 3, 5, 7, 9, 11, 15].map((kv) => (
              <option key={kv} value={kv}>k = {kv}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-mist">Train / Test Split</span>
          <select
            value={trainRatio}
            onChange={(e) => setTrainRatio(Number(e.target.value))}
            className="mt-1 rounded-lg border border-white/15 bg-ink px-3 py-1.5 text-xs font-semibold text-bone"
          >
            <option value={0.6}>60% Train / 40% Test</option>
            <option value={0.7}>70% Train / 30% Test (Original)</option>
            <option value={0.8}>80% Train / 20% Test</option>
          </select>
        </label>

        <label className="block">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-mist">Shuffle Seed</span>
          <select
            value={seed}
            onChange={(e) => setSeed(Number(e.target.value))}
            className="mt-1 rounded-lg border border-white/15 bg-ink px-3 py-1.5 text-xs font-semibold text-bone"
          >
            <option value={1}>Seed 1</option>
            <option value={42}>Seed 42</option>
            <option value={2024}>Seed 2024</option>
          </select>
        </label>

        <button
          type="button"
          onClick={rerunPipeline}
          disabled={running}
          className="focus-ring rounded-lg bg-crimson px-4 py-2 text-xs font-bold text-white hover:bg-crimson/90 disabled:opacity-50"
        >
          {running ? 'Evaluating...' : '▶ Run Model Pipeline'}
        </button>

        <span className="ml-auto text-[11px] text-mist">
          Train: <strong className="text-bone">{mlResult.split.trainCount.toLocaleString()}</strong> · Test: <strong className="text-bone">{mlResult.split.testCount.toLocaleString()}</strong>
        </span>
      </div>

      {/* Model Comparison Cards + Confusion Matrices */}
      <div className="grid gap-5 lg:grid-cols-2">
        <ModelMetricCard
          title={`K-Nearest Neighbors (k = ${mlResult.split.k})`}
          accent="border-sky-400/25"
          auc={mlResult.knn.auc}
          metrics={mlResult.knn.metrics}
        />
        <ModelMetricCard
          title="Gaussian Naive Bayes"
          accent="border-emerald-400/25"
          auc={mlResult.naiveBayes.auc}
          metrics={mlResult.naiveBayes.metrics}
        />
      </div>

      {/* ROC Curve + Interactive Case Predictor */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-surface p-5">
          <h4 className="text-sm font-bold text-bone">ROC Curve Comparison (KNN vs Naive Bayes)</h4>
          <p className="mb-3 text-[11px] text-mist">
            True Positive Rate vs False Positive Rate across classification thresholds (AUC: KNN {mlResult.knn.auc} · NB {mlResult.naiveBayes.auc})
          </p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={rocSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff14" />
              <XAxis dataKey="fpr" stroke="#9ca3af" fontSize={11} />
              <YAxis stroke="#9ca3af" fontSize={11} domain={[0, 1]} />
              <Tooltip contentStyle={{ backgroundColor: '#11131a', border: '1px solid #2b2f42', borderRadius: 8 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="knnTpr" name={`KNN (AUC ${mlResult.knn.auc})`} stroke="#38bdf8" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="nbTpr" name={`Naive Bayes (AUC ${mlResult.naiveBayes.auc})`} stroke="#34d399" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="baseline" name="Random Baseline (0.5)" stroke="#6b7280" strokeDasharray="4 4" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </section>

        {/* Live Single-Record Classifier */}
        <section className="space-y-4 rounded-2xl border border-white/10 bg-surface p-5">
          <div>
            <h4 className="text-sm font-bold text-bone">Interactive Single-Record Classifier</h4>
            <p className="mt-0.5 text-[11px] text-mist">
              Test how both trained models classify custom <code>Cured</code> and <code>Deaths</code> inputs relative to the median Confirmed threshold ({medianConfirmed.toLocaleString()}).
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block rounded-xl border border-white/10 bg-ink p-3">
              <span className="text-[11px] font-semibold text-mist">Cured Count</span>
              <input
                type="number"
                min={0}
                value={curedInput}
                onChange={(e) => setCuredInput(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full bg-transparent font-mono text-base font-bold text-bone focus:outline-none"
              />
            </label>
            <label className="block rounded-xl border border-white/10 bg-ink p-3">
              <span className="text-[11px] font-semibold text-mist">Deaths Count</span>
              <input
                type="number"
                min={0}
                value={deathsInput}
                onChange={(e) => setDeathsInput(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full bg-transparent font-mono text-base font-bold text-bone focus:outline-none"
              />
            </label>
          </div>

          {singlePred && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-sky-400/25 bg-ink p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  KNN (k = {singlePred.k})
                </p>
                <p className="mt-1 font-display text-2xl text-bone">{singlePred.knnPrediction} Case Level</p>
                <p className="mt-0.5 text-[11px] text-mist">
                  {singlePred.knnHighVotes}/{singlePred.k} nearest neighbors High ({singlePred.knnConfidence}% vote)
                </p>
              </div>
              <div className="rounded-xl border border-emerald-400/25 bg-ink p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Naive Bayes Posterior
                </p>
                <p className="mt-1 font-display text-2xl text-bone">{singlePred.nbPrediction} Case Level</p>
                <p className="mt-0.5 text-[11px] text-mist">
                  P(High | Cured, Deaths) = {singlePred.nbProbHigh}%
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function ModelMetricCard({
  title,
  accent,
  auc,
  metrics,
}: {
  title: string;
  accent: string;
  auc: number;
  metrics: EvalMetrics;
}) {
  return (
    <section className={`rounded-2xl border bg-surface p-5 ${accent}`}>
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-bone">{title}</h4>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-xs font-bold text-bone">
          AUC {auc}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-4 gap-2 text-center">
        {[
          { k: 'Accuracy', v: `${metrics.accuracy}%` },
          { k: 'Precision', v: `${metrics.precision}%` },
          { k: 'Recall', v: `${metrics.recall}%` },
          { k: 'F1 Score', v: `${metrics.f1}%` },
        ].map((item) => (
          <div key={item.k} className="rounded-lg border border-white/10 bg-ink px-2 py-2">
            <dt className="text-[10px] text-mist">{item.k}</dt>
            <dd className="font-mono text-sm font-bold text-bone">{item.v}</dd>
          </div>
        ))}
      </dl>

      {/* Confusion Matrix */}
      <div className="mt-4">
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-mist">Confusion Matrix (Test Split)</p>
        <div className="grid grid-cols-2 gap-2 text-center text-xs">
          <div className="rounded-lg border border-emerald-400/20 bg-emerald-500/10 p-2">
            <span className="block text-[10px] text-emerald-200">True Positive (High)</span>
            <strong className="font-mono text-base text-bone">{metrics.tp}</strong>
          </div>
          <div className="rounded-lg border border-amber-400/20 bg-amber-500/10 p-2">
            <span className="block text-[10px] text-amber-200">False Positive</span>
            <strong className="font-mono text-base text-bone">{metrics.fp}</strong>
          </div>
          <div className="rounded-lg border border-rose-400/20 bg-rose-500/10 p-2">
            <span className="block text-[10px] text-rose-200">False Negative</span>
            <strong className="font-mono text-base text-bone">{metrics.fn}</strong>
          </div>
          <div className="rounded-lg border border-sky-400/20 bg-sky-500/10 p-2">
            <span className="block text-[10px] text-sky-200">True Negative (Low)</span>
            <strong className="font-mono text-base text-bone">{metrics.tn}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
