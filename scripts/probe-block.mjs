// ─── Does one slow route block the whole server? ───────────────────────────
// Fires a slow request and, while it is in flight, asks for a static asset
// and the same route again. If the static asset is slow while the slow
// request is outstanding, the server is single-threaded and the slow route
// is blocking the event loop for every other visitor.
//
//   node scripts/probe-block.mjs http://localhost:3123
import { request } from "node:http";

const BASE = process.argv[2] || "http://localhost:3000";
const u = new URL(BASE);

function hit(path, headers = {}) {
  return new Promise((resolve) => {
    const started = process.hrtime.bigint();
    const req = request({ hostname: u.hostname, port: u.port, path, headers }, (res) => {
      let bytes = 0;
      res.on("data", (c) => { bytes += c.length; });
      res.on("end", () => resolve({ ms: Number(process.hrtime.bigint() - started) / 1e6, bytes }));
    });
    req.on("error", (e) => resolve({ ms: -1, bytes: 0, err: e.message }));
    req.end();
  });
}

async function timeit(label, fn) {
  const r = await fn();
  console.log(`${label.padEnd(46)} ${r.ms.toFixed(1).padStart(8)}ms  ${String(r.bytes).padStart(7)}B`);
  return r;
}

console.log("--- baseline: static asset, idle server ---");
await timeit("/theme.css (idle)", () => hit("/theme.css"));

console.log("\n--- the slow route, and a static asset beside it ---");
const slow = hit("/api/guide/hints");
await new Promise((r) => setTimeout(r, 60));
await timeit("/theme.css (while /api/guide/hints in flight)", () => hit("/theme.css"));
await timeit("/api/stats (while /api/guide/hints in flight)", () => hit("/api/stats"));
const s = await slow;
console.log(`${"/api/guide/hints (concurrent)".padEnd(46)} ${s.ms.toFixed(1).padStart(8)}ms  ${String(s.bytes).padStart(7)}B`);

console.log("\n--- the same route again, warm ---");
await timeit("/api/guide/hints (2nd call)", () => hit("/api/guide/hints"));
await timeit("/api/guide/hints (3rd call)", () => hit("/api/guide/hints"));

console.log("\n--- static asset after the slow route ---");
await timeit("/theme.css (idle again)", () => hit("/theme.css"));
