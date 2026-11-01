// ─── Duel watchdog ──────────────────────────────────────────────────────────
// Long-running balance harness. Randomly matches fighters in duels and checks
// the actual winner against who SHOULD win, per two oracles:
//   1. Direct canon — the 55 canonical outcomes in src/lore-checks.ts.
//   2. Derived canon — transitive closure of the strict (">") canon edges:
//      if canon says A > B and B > C, then A should beat C in any duel.
//
// Usage:
//   bun scripts/duel-watchdog.ts [hours]        # parent loop (default 10h)
//   bun scripts/duel-watchdog.ts --sweep        # one full sweep, JSON out
//   bun scripts/duel-watchdog.ts --quick        # one full sweep, human out
//
// The parent re-spawns itself for every sweep so roster edits made while it
// runs are picked up immediately (no stale module cache).
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";
import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify } from "../src/domain/species.js";
import { powerScore, resolveFight } from "../src/domain/combat.js";
import { LORE_CHECKS } from "../src/content/lore-checks.js";
import type { Vigor } from "../src/domain/species.js";

const ROOT = join(import.meta.dir, "..");
const DATA = join(ROOT, "data");
const LOG = join(DATA, "duel-watchdog.log");
const STATUS = join(DATA, "duel-watchdog.status.json");

interface Fighter {
  slug: string; name: string; species: string;
  strength: number; mental: number; weapon: number; agility: number;
  experience: number; age: number; maxAge: number; vigor: Vigor; power: number;
}

function fighters(): Map<string, Fighter> {
  const map = new Map<string, Fighter>();
  for (const r of ROSTER) {
    const [name, , species, , s, m, w, a, e, age, , ov] = r;
    const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
    const maxAge = ov?.[0] ?? def.maxAge;
    const vigor = (ov?.[1] ?? def.vigor) as Vigor;
    const f: Fighter = {
      slug: slugify(name), name, species,
      strength: s, mental: m, weapon: w, agility: a, experience: e,
      age, maxAge, vigor,
      power: powerScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor }),
    };
    map.set(f.slug, f);
  }
  return map;
}

// ── Expectation oracle ──────────────────────────────────────────────────────
interface Expectation { expected: string; kind: "canon" | "derived"; via: string }

/** Direct canon expectations + everything derivable by transitivity from the
 *  strict (">") edges. "~" edges never propagate (either side may win). */
function expectations(F: Map<string, Fighter>): Map<string, Expectation> {
  const direct = new Map<string, string>(); // "a|b" (canonical order) -> ">"
  const edges: [string, string][] = [];
  for (const [a, b, kind] of LORE_CHECKS) {
    if (kind !== ">" || !F.has(a) || !F.has(b)) continue;
    direct.set(`${a}|${b}`, ">");
    edges.push([a, b]);
  }
  const canonPair = (x: string, y: string) => direct.has(`${x}|${y}`) || direct.has(`${y}|${x}`);
  const nearPair = (x: string, y: string) =>
    LORE_CHECKS.some(([a, b, k]) => k === "~" && ((a === x && b === y) || (a === y && b === x)));

  const out = new Map<string, Expectation>();
  const key = (x: string, y: string) => `${x}|${y}`;
  // Transitive closure by BFS from each node over the strict edges.
  const adj = new Map<string, string[]>();
  for (const [a, b] of edges) {
    if (!adj.has(a)) adj.set(a, []);
    adj.get(a)!.push(b);
  }
  const seen = new Set<string>(); // contradictions in the canon graph itself
  for (const start of adj.keys()) {
    const q = [...(adj.get(start) ?? [])];
    const visited = new Set<string>();
    while (q.length) {
      const n = q.shift()!;
      if (visited.has(n)) continue;
      visited.add(n);
      const fwd = key(start, n);
      const bwd = key(n, start);
      if (out.has(bwd)) { seen.add(fwd); seen.add(bwd); }
      if (!canonPair(start, n) && !nearPair(start, n)) {
        out.set(fwd, { expected: start, kind: "derived", via: "transitive canon" });
      }
      for (const nx of adj.get(n) ?? []) if (!visited.has(nx)) q.push(nx);
    }
  }
  for (const k of seen) out.delete(k);
  for (const [a, b] of edges) out.set(key(a, b), { expected: a, kind: "canon", via: "lore suite" });
  return out;
}

// ── Sweep: random duels + full expectation check ───────────────────────────
interface SweepResult {
  at: string;
  duels: number;
  judged: number;
  canonFail: { a: string; b: string; expected: string; winner: string; via: string }[];
  derivedFail: { a: string; b: string; expected: string; winner: string; via: string }[];
  derivedCount: number;
  contradictions: string[];
}

function sweep(sampleSize: number, sweepSeed = 0): SweepResult {
  const F = fighters();
  const list = [...F.values()];
  const EXP = expectations(F);
  const res: SweepResult = {
    at: new Date().toISOString(), duels: 0, judged: 0,
    canonFail: [], derivedFail: [], derivedCount: 0,
    contradictions: [],
  };
  // Full pass over every expectation (deterministic engine ⇒ this is total).
  for (const [k, exp] of EXP) {
    if (exp.kind === "derived") res.derivedCount++;
    const [a, b] = k.split("|");
    const A = F.get(a)!, B = F.get(b)!;
    const winner = resolveFight({ ...A }, { ...B }).winner.slug;
    res.judged++;
    const fail = { a, b, expected: exp.expected, winner, via: exp.via };
    if (winner !== exp.expected) {
      if (exp.kind === "canon") res.canonFail.push(fail); else res.derivedFail.push(fail);
    }
  }
  // Random duels — the long-run random matching the watchdog exists for.
  // The seed varies per sweep, so successive sweeps explore NEW pairings
  // instead of replaying the same random walk 45 times.
  let seed = (0x2f6e2b1 ^ (sampleSize * 2654435761) ^ (sweepSeed * 0x9e3779b1)) >>> 0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 0x100000000; };
  for (let i = 0; i < sampleSize; i++) {
    const a = list[Math.floor(rnd() * list.length)];
    const b = list[Math.floor(rnd() * list.length)];
    if (a === b) continue;
    res.duels++;
    const r = resolveFight({ ...a }, { ...b });
    const exp = EXP.get(`${a.slug}|${b.slug}`) ?? EXP.get(`${b.slug}|${a.slug}`);
    if (exp && r.winner.slug !== exp.expected) {
      const fail = { a: a.slug, b: b.slug, expected: exp.expected, winner: r.winner.slug, via: "random duel" };
      if (exp.kind === "canon") res.canonFail.push(fail); else res.derivedFail.push(fail);
    }
  }
  return res;
}

// ── Child mode: one sweep, JSON to stdout ──────────────────────────────────
const args = process.argv.slice(2);
if (args[0] === "--sweep" || args[0] === "--quick") {
  // --seed N lets the caller drive a distinct random walk per sweep.
  const seedIdx = args.indexOf("--seed");
  const sweepSeed = seedIdx >= 0 ? Number(args[seedIdx + 1] ?? 0) : 0;
  const r = sweep(Number(args[1] ?? 5000), sweepSeed);
  if (args[0] === "--sweep") {
    console.log(JSON.stringify(r));
  } else {
    console.log(`Sweep at ${r.at}`);
    console.log(`  random duels: ${r.duels}   expectations judged: ${r.judged} (${r.derivedCount} derived)`);
    for (const f of [...r.canonFail, ...r.derivedFail]) {
      console.log(`  ✗ ${f.a} vs ${f.b}: expected ${f.expected}, got ${f.winner} (${f.via})`);
    }
    if (!r.canonFail.length && !r.derivedFail.length) console.log("  ✓ actual winners match expected winners everywhere");
  }
  process.exit(r.canonFail.length || r.derivedFail.length ? 1 : 0);
}

// ── Parent mode: keep a timer, loop sweeps until the deadline ──────────────
const HOURS = Number(args[0] ?? 10);
const SWEEP_MS = 60_000; // one sweep per minute
const deadline = Date.now() + HOURS * 3600_000;
mkdirSync(DATA, { recursive: true });

const log = (line: string) => {
  appendFileSync(LOG, line + "\n");
  console.log(line);
};
const fmt = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

log(`── duel watchdog started — ${new Date().toLocaleString()} — running ${HOURS}h (until ${new Date(deadline).toLocaleString()}) ──`);
const startedAt = Date.now();
let sweeps = 0, totalDuels = 0, totalFails = 0, sweepN = 0;

while (Date.now() < deadline) {
  sweepN++;
  const t0 = Date.now();
  const child = spawnSync("bun", [import.meta.path, "--sweep", "3000", "--seed", String(sweepN)], {
    cwd: ROOT, encoding: "utf8",
  });
  const r: SweepResult | null = (() => {
    try { return JSON.parse((child.stdout ?? "").trim().split("\n").pop()!); } catch { return null; }
  })();
  if (!r) {
    log(`[${new Date().toLocaleTimeString()}] sweep #${sweepN} CRASHED: ${(child.stderr ?? "unknown error").trim().slice(0, 300)}`);
  } else {
    sweeps++; totalDuels += r.duels;
    const fails = r.canonFail.length + r.derivedFail.length;
    totalFails += fails;
    if (fails === 0) {
      log(`[${new Date().toLocaleTimeString()}] sweep #${sweepN} ✓ ${r.judged} expectations hold · ${r.duels} random duels · upsets 0`);
    } else {
      log(`[${new Date().toLocaleTimeString()}] sweep #${sweepN} ✗ ${fails} MISMATCHES after ${r.duels} random duels:`);
      for (const f of [...r.canonFail, ...r.derivedFail]) {
        log(`    ${f.a} vs ${f.b}: expected ${f.expected} to win, got ${f.winner} (${f.via})`);
      }
    }
  }
  writeFileSync(STATUS, JSON.stringify({
    startedAt: new Date(startedAt).toISOString(),
    deadline: new Date(deadline).toISOString(),
    elapsed: fmt(Date.now() - startedAt),
    remaining: fmt(deadline - Date.now()),
    sweeps, duels: totalDuels, mismatches: totalFails,
    running: true,
  }, null, 2));

  const wait = Math.max(0, SWEEP_MS - (Date.now() - t0));
  if (Date.now() + wait < deadline) await new Promise((res) => setTimeout(res, wait));
  else break;
}

writeFileSync(STATUS, JSON.stringify({
  deadline: new Date(deadline).toISOString(),
  elapsed: fmt(HOURS * 3600_000), remaining: "00:00:00",
  sweeps, duels: totalDuels, mismatches: totalFails, running: false,
}, null, 2));
log(`── duel watchdog finished — ${new Date().toLocaleString()} — ${sweeps} sweeps, ${totalDuels} random duels, ${totalFails} total mismatches ──`);
