type PendingCall = {
  resolve: (value: unknown) => void;
  reject: (err: Error) => void;
};

let workerInstance: Worker | null = null;
let callCounter = 0;
const pending = new Map<number, PendingCall>();

function getWorker(): Worker {
  if (!workerInstance) {
    workerInstance = new Worker(new URL('./dataAnalytics.worker.ts', import.meta.url), {
      type: 'module',
    });
    workerInstance.onmessage = (ev: MessageEvent<{ id: number; ok: boolean; result?: unknown; error?: string }>) => {
      const { id, ok, result, error } = ev.data;
      const entry = pending.get(id);
      if (!entry) return;
      pending.delete(id);
      if (ok) entry.resolve(result);
      else entry.reject(new Error(error || 'Worker task failed'));
    };
    workerInstance.onerror = (err) => {
      for (const [id, entry] of pending.entries()) {
        pending.delete(id);
        entry.reject(new Error(err.message || 'Data analytics worker failed'));
      }
      workerInstance = null;
    };
  }
  return workerInstance;
}

export function callAnalyticsWorker<T>(type: string, payload: unknown): Promise<T> {
  const id = ++callCounter;
  const w = getWorker();
  return new Promise<T>((resolve, reject) => {
    pending.set(id, {
      resolve: (val) => resolve(val as T),
      reject,
    });
    w.postMessage({ id, type, payload });
  });
}
