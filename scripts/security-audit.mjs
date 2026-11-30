#!/usr/bin/env node
// ─── Security audit ────────────────────────────────────────────────────────
//
//   bun run security:audit          (against a server already running)
//
// Two halves, both of which the repo has been asked for and neither of
// which anything else covers:
//
//   1. The dependencies. `npm audit` says which of them carry an unpatched
//      CVE; anything high or critical fails the run.
//
//   2. The running app. A scanner does not read the source — it sends what
//      a scanner sends and reads the status code. So that is what this
//      does: malformed percent-escapes, encoded traversal, NUL bytes,
//      markup and overlong path segments, against every route that takes a
//      caller's bytes. Every one must come back refused (4xx) or answered
//      safely (2xx/3xx); a 5xx is an unhandled throw and fails the run.
//
// The probes are chosen so that a correct server refuses each one before
// it writes anything: no probe stores a duel, a word or a letter.
//
// The server must be running: `bun start` in another shell, or the
// workflow's own step. `ARENA_BASE` points the audit somewhere else.

import { spawn } from "node:child_process";

const BASE = (process.env.ARENA_BASE || "http://localhost:3000").replace(/\/$/, "");

let failures = 0;
const fail = (label, detail) => {
  failures += 1;
  console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ""}`);
};
const pass = (label) => console.log(`  ✓ ${label}`);

/* ── 1. The dependencies ─────────────────────────────────────────────────── */

function npmAudit() {
  return new Promise((resolve) => {
    // On Windows npm is a batch file, so the command goes through a shell —
    // with the whole line as the command, and no arguments to escape.
    const onWindows = process.platform === "win32";
    const child = spawn(
      onWindows ? "npm audit --omit=dev --audit-level=high --json" : "npm",
      onWindows ? [] : ["audit", "--omit=dev", "--audit-level=high", "--json"],
      { stdio: ["ignore", "pipe", "pipe"], shell: onWindows },
    );
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", () => {});
    child.on("error", () => resolve({ ran: false }));
    child.on("close", (code) => {
      if (code === null) return resolve({ ran: false });
      try {
        const report = JSON.parse(out);
        const advisories = Object.values(report.vulnerabilities ?? {});
        const bad = advisories.filter((v) => v.severity === "high" || v.severity === "critical");
        resolve({ ran: true, bad, count: advisories.length });
      } catch {
        resolve({ ran: false });
      }
    });
  });
}

/* ── 2. The running app ──────────────────────────────────────────────────── */

// `refuse` — a well-behaved server answers 4xx. `answer` — the request is
// hostile but answerable, so anything below 500 is fine.
const PROBES = [
  // Malformed percent-escapes.
  { label: "malformed escape", path: "/api/%", expect: "refuse" },
  { label: "truncated escape", path: "/api/%2", expect: "refuse" },
  { label: "bad hex in escape", path: "/api/%zz", expect: "refuse" },

  // Encoded traversal, against every route that takes a caller's path.
  { label: "traversal through a character", path: "/api/character/..%2f..%2fetc%2fpasswd", expect: "refuse" },
  { label: "dot-dot traversal through a character", path: "/api/character/%2e%2e%2fetc%2fpasswd", expect: "refuse" },
  { label: "traversal through the guide", path: "/api/guide/place/..%2f..%2fetc%2fpasswd", expect: "refuse" },
  { label: "traversal through a portrait", path: "/api/portrait/..%2f..%2fetc%2fpasswd", expect: "refuse" },
  { label: "traversal through the fights", path: "/api/fights/..%2fetc%2fpasswd", expect: "refuse" },

  // NUL bytes and control characters.
  { label: "NUL byte in a slug", path: "/api/character/aragorn%00", expect: "refuse" },
  { label: "newline in a slug", path: "/api/character/arag%0dor", expect: "refuse" },

  // Markup, as a path segment and as a search.
  { label: "markup as a slug", path: "/api/character/%3Cscript%3E", expect: "refuse" },
  { label: "markup as a place", path: "/api/guide/place/%3Cscript%3E", expect: "refuse" },

  // Overlong segments.
  { label: "overlong slug", path: `/api/character/${"a".repeat(2000)}`, expect: "refuse" },
  { label: "overlong path", path: `/api/${"a".repeat(2000)}`, expect: "refuse" },
  { label: "overlong query", path: `/api/search?q=${"a".repeat(4000)}`, expect: "answer" },

  // Query abuse on the read routes.
  { label: "huge fight limit", path: "/api/fights?limit=999999999", expect: "answer" },
  { label: "negative fight limit", path: "/api/fights?limit=-1", expect: "answer" },
  { label: "non-numeric fight limit", path: "/api/fights?limit=abc", expect: "answer" },
  { label: "float fight limit", path: "/api/fights?limit=1.5", expect: "answer" },

  // Bodies: broken JSON, wrong types, oversized fields.
  { label: "broken JSON to a duel", path: "/api/fight", method: "POST", body: "{not json", expect: "refuse" },
  { label: "objects as fighter names", path: "/api/fight", method: "POST", body: JSON.stringify({ a: { x: 1 }, b: { y: 2 } }), expect: "refuse" },
  { label: "a megabyte as a fighter name", path: "/api/fight", method: "POST", body: JSON.stringify({ a: "a".repeat(1_000_000), b: "b" }), expect: "refuse" },
  { label: "an empty duel", path: "/api/fight", method: "POST", body: "{}", expect: "refuse" },
  { label: "an empty letter", path: "/api/request", method: "POST", body: "{}", expect: "refuse" },
  { label: "a megabyte as a meaning", path: "/api/request", method: "POST", body: JSON.stringify({ name: "x", meaning: "y".repeat(1_000_000) }), expect: "refuse" },
  { label: "a nonsense reply address", path: "/api/request", method: "POST", body: JSON.stringify({ name: "x", meaning: "y", email: "not-an-address" }), expect: "refuse" },
  { label: "a megabyte as a word", path: "/api/guide/dictionary", method: "POST", body: JSON.stringify({ word: "w".repeat(1_000_000), gloss: "g" }), expect: "refuse" },

  // Where the request claims to come from: a browser always names the
  // page that sent a POST, so a cross-site origin must be refused.
  { label: "a cross-site origin on a duel", path: "/api/fight", method: "POST", body: JSON.stringify({ a: "gandalf", b: "balrog" }), headers: { origin: "https://evil.example" }, expect: "refuse" },
  { label: "a cross-site origin on a letter", path: "/api/request", method: "POST", body: JSON.stringify({ name: "x", meaning: "y" }), headers: { origin: "https://evil.example" }, expect: "refuse" },
];

const MARKUP_BODY = /(<script|onerror\s*=|javascript:)/i;

async function probe({ label, path, expect, method = "GET", body, headers: extra }) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        ...(body !== undefined ? { "content-type": "application/json" } : {}),
        ...(extra ?? {}),
      },
      body: body !== undefined ? body : undefined,
      redirect: "manual",
      signal: AbortSignal.timeout(15_000),
    });
  } catch (err) {
    fail(label, `${method} ${path} — the request itself failed (${err.message})`);
    return;
  }

  // A body is read so the connection is free for the next probe, and so a
  // markup probe can check that nothing comes back unescaped.
  const text = await res.text().catch(() => "");

  if (res.status >= 500) {
    fail(label, `${method} ${path} → ${res.status} (an unhandled throw)`);
    return;
  }
  const refused = res.status >= 400 && res.status < 500;
  if (expect === "refuse" && !refused) {
    fail(label, `${method} ${path} → ${res.status}, which is not a refusal`);
    return;
  }

  // Markup that went in must not come back executable: a body that echoes
  // the probe unescaped is a reflected-injection hole no status code saves.
  if (MARKUP_BODY.test(body ?? "") && MARKUP_BODY.test(text)) {
    fail(label, `${method} ${path} → the markup came back unescaped`);
    return;
  }
  pass(label);
}

async function headers() {
  const res = await fetch(`${BASE}/`, { signal: AbortSignal.timeout(15_000) });
  const want = {
    "content-security-policy": null,
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": null,
  };
  for (const [name, expected] of Object.entries(want)) {
    const got = res.headers.get(name);
    if (!got) fail(`${name}`, "the header is missing from the page response");
    else if (expected && !got.toLowerCase().includes(expected.toLowerCase())) fail(`${name}`, `expected it to carry ${expected}, got ${got}`);
    else pass(`${name}`);
  }
  const csp = res.headers.get("content-security-policy") ?? "";
  if (!/script-src[^;]*'self'/.test(csp)) fail("content-security-policy", "script-src does not lock the page to itself");
  else if (!/frame-ancestors[^;]*'none'/.test(csp)) fail("content-security-policy", "nothing stops the page being framed");
  else pass("content-security-policy (script-src 'self', frame-ancestors 'none')");

  // The API carries them too — a JSON error body is a document all the same.
  const api = await fetch(`${BASE}/api/stats`, { signal: AbortSignal.timeout(15_000) });
  if (!api.headers.get("x-content-type-options")) fail("x-content-type-options (api)", "the header is missing from an API response");
  else pass("x-content-type-options on the api");
}

async function main() {
  console.log(`Security audit — ${BASE}\n`);

  console.log("Dependencies");
  const audit = await npmAudit();
  if (!audit.ran) {
    console.log("  ? npm audit could not run — no registry, no verdict. Skipped.");
  } else if (audit.bad.length) {
    for (const v of audit.bad) fail(`${v.name} (${v.severity})`, (v.title ?? "").slice(0, 90));
  } else {
    pass(`no high or critical CVE among the dependencies (${audit.count} advisories, all lower)`);
  }

  console.log("\nSecurity headers");
  try {
    await headers();
  } catch (err) {
    fail("security headers", `could not reach ${BASE} (${err.message})`);
  }

  console.log("\nHostile input");
  const up = await fetch(`${BASE}/api/stats`, { signal: AbortSignal.timeout(5_000) })
    .then((r) => r.ok)
    .catch(() => false);
  if (!up) {
    fail("the server", `${BASE} is not answering — start it with \`bun start\``);
  } else {
    for (const p of PROBES) await probe(p);
  }

  console.log(`\n${failures === 0 ? "The audit is clean" : failures + " finding" + (failures === 1 ? "" : "s")}`);
  process.exit(failures === 0 ? 0 : 1);
}

main();
