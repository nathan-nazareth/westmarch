// ─── Concurrency probe — is the browser's latency DNS, connections, or the
// server itself? Fetches the same static files with different transport
// choices and reports per-request latency for each.
//
//   node scripts/probe-concurrency.mjs http://localhost:3123
import { request } from "node:http";
import { Agent } from "node:http";

const BASE = process.argv[2] || "http://localhost:3000";
const u = new URL(BASE);
const FILES = [
  "/theme.css", "/guide.css", "/feedback.css",
  "/js/guide/boot.js", "/js/guide/main.js", "/js/feedback.js",
  "/js/guide/core.js", "/js/guide/home.js", "/js/guide/pages.js",
];

function hit(path, { agent, host, close } = {}) {
  return new Promise((resolve) => {
    const started = process.hrtime.bigint();
    const req = request({
      hostname: host || u.hostname,
      port: u.port,
      path,
      agent,
      headers: close ? { connection: "close" } : {},
    }, (res) => {
      let bytes = 0;
      res.on("data", (c) => { bytes += c.length; });
      res.on("end", () => resolve({ ms: Number(process.hrtime.bigint() - started) / 1e6, bytes }));
    });
    req.on("error", (e) => resolve({ ms: -1, bytes: 0, err: e.message }));
    req.end();
  });
}

async function scenario(label, opts) {
  const results = await Promise.all(FILES.map((f) => hit(f, opts)));
  const times = results.map((r) => r.ms).sort((a, b) => a - b);
  const total = Math.max(...results.map((r) => r.ms));
  console.log(
    label.padEnd(40),
    "first=" + results[0].ms.toFixed(0).padStart(5) + "ms",
    "median=" + times[Math.floor(times.length / 2)].toFixed(0).padStart(5) + "ms",
    "last=" + total.toFixed(0).padStart(5) + "ms",
  );
}

console.log("9 parallel static requests, different transports:\n");
await scenario("warm-up (sequential)", {});
await scenario("parallel, keep-alive agent", { agent: new Agent({ keepAlive: true, maxSockets: 6 }) });
await scenario("parallel, no agent (new socket ea.)", {});
await scenario("parallel, Connection: close", { close: true });
await scenario("parallel, 127.0.0.1 (no DNS)", { host: "127.0.0.1" });
await scenario("parallel, keepalive + 127.0.0.1", { agent: new Agent({ keepAlive: true, maxSockets: 6 }), host: "127.0.0.1" });

console.log("\nDNS resolution cost:");
for (const h of ["localhost", "127.0.0.1"]) {
  const t = process.hrtime.bigint();
  await new Promise((res) => require("node:dns").lookup(h, (e, a) => res(a)));
  console.log(`  lookup ${h.padEnd(12)} ${(Number(process.hrtime.bigint() - t) / 1e6).toFixed(1)}ms`);
}
