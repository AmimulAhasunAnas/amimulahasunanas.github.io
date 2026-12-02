/* Real-user speed tracking (RUM) with zero third-party requests.
   Collects LCP, CLS, INP (event timing), FCP and TTFB via
   PerformanceObserver, keeps the last 20 visits in localStorage under
   "rum-v1", and logs a one-line summary to the console. To send these
   to a backend later, POST the summary object in `flush()` — the
   shape is stable: { ts, path, ttfb, fcp, lcp, cls, inp, conn }. */

type RumSummary = {
  ts: number;
  path: string;
  ttfb: number | null;
  fcp: number | null;
  lcp: number | null;
  cls: number;
  inp: number | null;
  conn: string | null;
};

export function initRum() {
  try {
    if (typeof window === "undefined" || !("PerformanceObserver" in window)) return;

    const summary: RumSummary = {
      ts: Date.now(),
      path: location.pathname,
      ttfb: null,
      fcp: null,
      lcp: null,
      cls: 0,
      inp: null,
      conn:
        (navigator as Navigator & { connection?: { effectiveType?: string } }).connection
          ?.effectiveType ?? null,
    };

    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (nav) summary.ttfb = Math.round(nav.responseStart);

    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (e.name === "first-contentful-paint") summary.fcp = Math.round(e.startTime);
      }
    }).observe({ type: "paint", buffered: true });

    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const last = entries[entries.length - 1];
      if (last) summary.lcp = Math.round(last.startTime);
    }).observe({ type: "largest-contentful-paint", buffered: true });

    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as PerformanceEntry[]) {
        const shift = e as PerformanceEntry & { value?: number; hadRecentInput?: boolean };
        if (!shift.hadRecentInput && typeof shift.value === "number") {
          summary.cls += shift.value;
        }
      }
    }).observe({ type: "layout-shift", buffered: true });

    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        const dur = Math.round(e.duration);
        if (summary.inp === null || dur > summary.inp) summary.inp = dur;
      }
    }).observe({ type: "event", buffered: true, durationThreshold: 40 } as PerformanceObserverInit);

    let flushed = false;
    const flush = () => {
      if (flushed) return;
      flushed = true;
      summary.cls = Math.round(summary.cls * 1000) / 1000;
      try {
        const key = "rum-v1";
        const prev = JSON.parse(localStorage.getItem(key) ?? "[]") as RumSummary[];
        prev.push(summary);
        localStorage.setItem(key, JSON.stringify(prev.slice(-20)));
      } catch {
        /* storage unavailable — console only */
      }
      console.info("[rum]", summary);
    };

    addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flush();
    });
    addEventListener("pagehide", flush);
  } catch {
    /* RUM must never break the page */
  }
}
