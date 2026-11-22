#!/usr/bin/env node
// ─── Security audit — dependency scan + live endpoint probes ───────────────
// Run: `npm run security:audit` with the app already serving at BASE
//      (default http://localhost:3000), or set BASE to any deployment.
//
// Two halves, both of which must pass:
//
//   1. Dependencies — `npm audit` at high severity. A known-vulnerable
//      package is the cheapest way in, so it fails the run.
//   2. Endpoints — the hostile inputs a scanner sends. Every one must be
//      refused with a 4xx: a 5xx means an unhandled throw (the bug this
//      script was written for), and a 2xx means the input reached a query.
//
// Exit code is non-zero on any fault, so it can gate CI.

import { execFileSync } from "node:child_process";

const BASE = (process.env.BASE || "http://localhost:3000").replace(/\/$/, "");
let faults = 0;

const pass = (label) => console.log(`✓ ${label}`);
const fail = (label, detail) => {
  faults++;
  console.log(`✗ FAIL ${label}${detail ? ` — ${detail}` : ""}`);
};

// ── 1. Dependencies ────────────────────────────────────────────────────────
console.log("── Dependency audit ──\n");
try {
  const out = execFileSync("npm", ["audit", "--audit-level=high", "--json"], {
    encoding: "utf-8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  const report = JSON.parse(out);
  const vulns = Object.values(report.vulnerabilities ?? {});
  if (vulns.length === 0) pass("npm audit: no known vulnerabilities");
  else for (const v of vulns) fail(`npm audit: ${v.name}`, `${v.severity} — ${v.title ?? ""}`);
} catch (err) {
  // npm audit exits 1 when it finds something; the JSON is still on stdout.
  let parsed = null;
  try { parsed = JSON.parse(err.stdout ?? ""); } catch { /* not JSON */ }
  const vulns = Object.values(parsed?.vulnerabilities ?? {});
  if (vulns.length) {
    for (const v of vulns) fail(`npm audit: ${v.name}`, `${v.severity} — ${v.title ?? ""}`);
  } else {
    fail("npm audit could not run", String(err.message ?? err).split("\n")[0]);
  }
}

// ── 2. Endpoint probes ─────────────────────────────────────────────────────
// Each entry is a path sent verbatim (no client-side normalisation) and the
// statuses that would mean the server handled it correctly. Anything else —
// above all a 5xx — is a fault.
const PROBES = [
  // Malformed percent-escapes: decodeURIComponent throws on these.
  { path: "/api/character/%", expect: [400, 404], why: "truncated escape" },
  { path: "/api/character/%zz", expect: [400, 404], why: "invalid hex escape" },
  { path: "/api/character/%E0%A4%A", expect: [400, 404], why: "truncated UTF-8" },
  { path: "/api/portrait/%", expect: [400, 404], why: "portrait: truncated escape" },
  { path: "/api/portrait/%C3", expect: [400, 404], why: "portrait: truncated UTF-8" },
  { path: "/api/guide/character/%", expect: [400, 404], why: "guide: truncated escape" },
  { path: "/api/guide/place/%zz", expect: [400, 404], why: "guide: invalid hex escape" },
  { path: "/api/guide/article/%E0%A4%A", expect: [400, 404], why: "guide: truncated UTF-8" },
  // Encoded traversal and NUL: decoded once, then refused as a slug.
  { path: "/api/guide/character/..%2f..%2fetc%2fpasswd", expect: [400, 404], why: "encoded traversal" },
  { path: "/api/character/gandalf%00", expect: [400, 404], why: "NUL byte" },
  { path: "/api/character/%3Cscript%3E", expect: [400, 404], why: "markup in a slug" },
  // Overlong segment: bounded before it reaches a query.
  { path: `/api/character/${"a".repeat(200)}`, expect: [400, 404], why: "overlong slug" },
  // The routes still work.
  { path: "/api/character/gandalf", expect: [200], why: "a real character still resolves" },
  { path: "/api/guide/character/gandalf", expect: [200], why: "a real guide page still resolves" },
  { path: "/api/guide/place/rohan", expect: [200], why: "a real place still resolves" },
  { path: "/api/stats", expect: [200], why: "stats still answer" },
];

console.log("\n── Endpoint probes ──\n");
try {
  const health = await fetch(`${BASE}/api/stats`);
  if (!health.ok) throw new Error(`GET /api/stats → ${health.status}`);
  pass(`server is up at ${BASE}`);
} catch (err) {
  fail(`server is not reachable at ${BASE}`, String(err.message ?? err));
  console.log(`\n${faults} fault(s) — FAIL`);
  process.exit(1);
}

for (const probe of PROBES) {
  let status;
  try {
    // `redirect: "manual"` keeps a 308 from being followed into a 200.
    const r = await fetch(`${BASE}${probe.path}`, { redirect: "manual" });
    status = r.status;
  } catch (err) {
    fail(`${probe.path}`, `request failed: ${String(err.message ?? err)}`);
    continue;
  }
  if (status >= 500) fail(`${probe.path}`, `${status} — unhandled server error (${probe.why})`);
  else if (!probe.expect.includes(status)) fail(`${probe.path}`, `${status}, expected ${probe.expect.join("/")} (${probe.why})`);
  else pass(`${probe.path} → ${status} (${probe.why})`);
}

console.log(`\n${faults === 0 ? "Security audit passed" : `${faults} fault(s) — FAIL`}`);
if (faults > 0) process.exit(1);
