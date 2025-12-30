import fetch from "node-fetch";
import { performance } from "perf_hooks";

const URL = process.env.BENCH_URL || "http://localhost:3000/blog";
const REQUESTS = parseInt(process.env.BENCH_REQUESTS || "10", 10);

async function requestOnce() {
  const start = performance.now();
  const res = await fetch(URL);
  const ttfb = performance.now();
  // read body fully
  await res.text();
  const end = performance.now();
  return { status: res.status, ttfb: ttfb - start, total: end - start };
}

(async () => {
  console.log(`Running ${REQUESTS} requests against ${URL}`);

  // Warmup
  try {
    console.log("Warmup request...");
    const w = await requestOnce();
    console.log(
      `Warmup: status=${w.status} ttfb=${Math.round(
        w.ttfb
      )}ms total=${Math.round(w.total)}ms`
    );
  } catch (e) {
    console.error("Warmup failed:", e);
    process.exit(1);
  }

  const results = [];
  for (let i = 0; i < REQUESTS; i++) {
    try {
      const r = await requestOnce();
      console.log(
        `Req #${i + 1}: status=${r.status} ttfb=${Math.round(
          r.ttfb
        )}ms total=${Math.round(r.total)}ms`
      );
      results.push(r);
    } catch (e) {
      console.error(`Req #${i + 1} failed:`, e);
    }
  }

  const avg = (arr, key) =>
    Math.round(arr.reduce((s, x) => s + x[key], 0) / arr.length);
  console.log("--- Summary ---");
  console.log(`Requests: ${results.length}`);
  console.log(`Avg TTFB: ${avg(results, "ttfb")}ms`);
  console.log(`Avg Total: ${avg(results, "total")}ms`);
})();
