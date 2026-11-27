// ─── Lore regression suite ──────────────────────────────────────────────────
// Canonical one-on-one outcomes from the books. Run: `bun run lore`
// The canonical pairs live in src/lore-checks.ts, shared with the duel
// watchdog so both always test the exact same canon.
import { Database } from "bun:sqlite";
import { join } from "node:path";
import { LORE_CHECKS } from "../content/lore-checks.ts";

const db = new Database(join(import.meta.dir, "..", "..", "db", "duels.db"));
// The arena server writes fight rows continuously; a read-write handle
// recovers a hot journal and waits for write locks via busy_timeout.
db.exec("PRAGMA busy_timeout = 30000;");
const P = (slug: string) =>
  (db.query("SELECT name, power FROM characters WHERE slug = ?").get(slug) as { name: string; power: number } | undefined);

let fails = 0;
console.log("── Lore regression suite ──\n");
for (const [a, b, kind, note] of LORE_CHECKS) {
  const A = P(a), B = P(b);
  if (!A || !B) { console.log(`✗ MISSING FIGHTER: ${a} vs ${b}`); fails++; continue; }
  const gap = A.power - B.power;
  let pass: boolean;
  let verdict: string;
  if (kind === ">") { pass = gap > 0; verdict = `${A.name} ${A.power} vs ${B.name} ${B.power}`; }
  else { pass = Math.abs(gap) <= 1.5; verdict = `${A.name} ${A.power} ≈ ${B.name} ${B.power} (gap ${Math.abs(gap).toFixed(1)})`; }
  if (!pass) fails++;
  console.log(`${pass ? "✓" : "✗ FAIL"} ${verdict.padEnd(52)} ${note}`);
}
console.log(`\n${LORE_CHECKS.length - fails}/${LORE_CHECKS.length} lore checks pass`);
console.log(`
(lore is advisory: ${fails} mismatches — retune stats freely)`);
