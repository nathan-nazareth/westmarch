// ─── Arena duel driver ───────────────────────────────────────────────────────
// Hammers the live arena (/api/fight) with random matchups for a fixed number
// of minutes and records every verdict to a JSONL tape, so the run can be
// audited afterwards.
//
// Usage:
//   bun scripts/arena-duels.ts [minutes] [outfile]
//
// Each line of the tape is one duel:
//   { at, a, b, winner, winnerPower, loserPower, why }
import { appendFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROSTER } from "../src/content/roster.js";
import { slugify } from "../src/domain/species.js";

const ROOT = join(import.meta.dir, "..");
const MINUTES = Number(process.argv[2] ?? 45);
const OUT = process.argv[3]
  ? join(ROOT, process.argv[3])
  : join(ROOT, "data", `arena-duels-${new Date().toISOString().slice(0, 13)}.jsonl`);
const BASE = process.env.ARENA_BASE ?? "http://localhost:3000";

const slugs = ROSTER.map((r) => slugify(r[0]));

async function roster(): Promise<string[]> {
  try {
    const res = await fetch(`${BASE}/api/roster`);
    const json: any = await res.json();
    const list = json?.characters ?? json?.roster ?? [];
    const out = list
      .map((c: any) => (typeof c === "string" ? c : c.slug ?? c.name))
      .filter(Boolean) as string[];
    if (out.length) return out;
  } catch {
    /* fall through to the static roster */
  }
  return slugs;
}

const names = await roster();
writeFileSync(OUT, "");
const deadline = Date.now() + MINUTES * 60_000;
let n = 0, errors = 0;

while (Date.now() < deadline) {
  const a = names[Math.floor(Math.random() * names.length)];
  const b = names[Math.floor(Math.random() * names.length)];
  if (!a || !b || a === b) continue;
  try {
    const res = await fetch(`${BASE}/api/fight`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ a, b }),
    });
    if (!res.ok) { errors++; continue; }
    const j: any = await res.json();
    appendFileSync(OUT, JSON.stringify({
      at: new Date().toISOString(),
      a, b,
      winner: j.winner?.slug,
      winnerName: j.winner?.name,
      winnerPower: j.winner?.power,
      loserPower: j.loser?.power,
      why: j.why,
    }) + "\n");
    n++;
  } catch {
    errors++;
  }
  // Keep the arena lively but not overwhelming.
  if (n % 50 === 0) await new Promise((r) => setTimeout(r, 250));
}

console.log(`arena duels: ${n} recorded, ${errors} errors -> ${OUT}`);
