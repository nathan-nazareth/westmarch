// ─── Arena canon sweep ───────────────────────────────────────────────────────
// Random dueling alone does not guarantee that the pairings the books settle
// are ever fought — a rare matchup can go unexercised for hour after hour, and
// a silent contradiction of the books would then sit unnoticed in the engine.
//
// This sweep fights every pairing the project can judge against the books:
//   - every key in src/content/book-outcomes.ts (who the books say won),
//   - every key in src/content/canon-duels.ts (the notes that explain a
//     deliberate override),
//   - every pairing the lore suite asserts a strict (">") outcome for.
//
// Each pairing is fought in BOTH orders, so the tape proves that the verdict
// does not depend on which fighter is written first.
//
// Usage:
//   bun scripts/arena-canon-sweep.ts [tape.jsonl]
//
// The sweep appends to the tape (default data/arena-duels-run.jsonl), so a
// random run and this sweep can be audited together.
import { appendFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { BOOK_OUTCOME_KEYS } from "../src/content/book-outcomes.js";
import { CANON_DUELS } from "../src/content/canon-duels.js";
import { LORE_CHECKS } from "../src/content/lore-checks.js";

const ROOT = join(import.meta.dir, "..");
const OUT = process.argv[2]
  ? join(ROOT, process.argv[2])
  : join(ROOT, "data", "arena-duels-run.jsonl");
const BASE = process.env.ARENA_BASE ?? "http://localhost:3000";

// Every pairing the project can judge against the books, in both orders.
const pairs = new Set<string>();
const add = (a: string, b: string) => {
  if (!a || !b || a === b) return;
  pairs.add([a, b].sort().join("|"));
};
for (const key of BOOK_OUTCOME_KEYS) {
  const [a, b] = key.split("|");
  add(a, b);
}
for (const key of Object.keys(CANON_DUELS)) {
  const [a, b] = key.split("|");
  add(a, b);
}
for (const [a, b, kind] of LORE_CHECKS) {
  if (kind !== ">") continue;
  add(a, b);
}

if (!existsSync(OUT)) writeFileSync(OUT, "");

let ok = 0, errors = 0;
const failures: string[] = [];
for (const key of pairs) {
  const [x, y] = key.split("|");
  for (const [a, b] of [[x, y], [y, x]] as [string, string][]) {
    try {
      const res = await fetch(`${BASE}/api/fight`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ a, b }),
      });
      if (!res.ok) { errors++; failures.push(`${a} vs ${b}: HTTP ${res.status}`); continue; }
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
      ok++;
    } catch (err) {
      errors++;
      failures.push(`${a} vs ${b}: ${(err as Error).message}`);
    }
  }
}

console.log(`canon sweep: ${pairs.size} pairings, ${ok} duels recorded, ${errors} errors -> ${OUT}`);
if (failures.length) {
  for (const f of failures.slice(0, 20)) console.log(`  ✗ ${f}`);
  process.exit(1);
}
