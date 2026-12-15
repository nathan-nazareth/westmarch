// ─── Endpoint benchmark — warm timings and wire sizes ─────────────────────
// Measures each API route over the loopback: warm median, bytes on the wire,
// and whether the response was compressed.
//
//   node scripts/bench-endpoints.mjs http://localhost:3123
import { request } from "node:http";

const BASE = process.argv[2] || "http://localhost:3000";
const u = new URL(BASE);
const PATHS = [
  "/api/roster",
  "/api/guide/hints",
  "/api/guide/glossary",
  "/api/guide/timeline",
  "/api/guide/places",
  "/api/search?q=gandalf",
  "/api/stats",
  "/api/portrait/gollum",
  "/api/portrait/old-noakes",
  "/theme.css",
  "/style.css",
  "/guide.css",
  "/js/arena/picker.js",
  "/js/arena/main.js",
  "/",
];

function hit(path, acceptGzip) {
  return new Promise((resolve) => {
    const headers = acceptGzip ? { "accept-encoding": "gzip" } : {};
    const started = process.hrtime.bigint();
    const req = request({ hostname: u.hostname, port: u.port, path, headers }, (res) => {
      let bytes = 0;
      res.on("data", (c) => { bytes += c.length; });
      res.on("end", () => {
        const ms = Number(process.hrtime.bigint() - started) / 1e6;
        resolve({ ms, bytes, enc: res.headers["content-encoding"] || "-", status: res.statusCode });
      });
    });
    req.on("error", () => resolve({ ms: -1, bytes: 0, enc: "ERR", status: 0 }));
    req.end();
  });
}

const rows = [];
for (const p of PATHS) {
  await hit(p, false); // warm
  const runs = [];
  for (let i = 0; i < 5; i++) runs.push(await hit(p, true));
  runs.sort((a, b) => a.ms - b.ms);
  const med = runs[2];
  const raw = await hit(p, false);
  rows.push({ path: p, ms: med.ms, wire: med.bytes, rawBytes: raw.bytes, enc: med.enc, status: med.status });
}

console.log("path".padEnd(28), "ms".padStart(8), "wire".padStart(9), "raw".padStart(9), "enc".padStart(6), "saved".padStart(7));
for (const r of rows) {
  const saved = r.rawBytes > 0 ? (100 - (r.wire / r.rawBytes) * 100).toFixed(0) + "%" : "-";
  console.log(
    r.path.padEnd(28),
    r.ms.toFixed(1).padStart(8),
    (r.wire / 1024).toFixed(1).padStart(8) + "K",
    (r.rawBytes / 1024).toFixed(1).padStart(8) + "K",
    r.enc.padStart(6),
    saved.padStart(7),
    r.status === 200 ? "" : "HTTP " + r.status,
  );
}
const totalWire = rows.reduce((s, r) => s + r.wire, 0);
const totalRaw = rows.reduce((s, r) => s + r.rawBytes, 0);
console.log(`\ntotal wire ${(totalWire / 1024).toFixed(0)}K of raw ${(totalRaw / 1024).toFixed(0)}K`);
