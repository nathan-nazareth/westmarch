import { CANON_DUELS } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOMES } from "./src/content/book-outcomes.ts";
import { Database } from "bun:sqlite";
import { join } from "node:path";

const db = new Database(join("db","duels.db"), { readonly: true });
db.exec("PRAGMA busy_timeout = 30000;");
const q = db.query("SELECT slug, name, power FROM characters").all() as {slug:string,name:number}[];
const by = new Map(q.map(f=>[f.slug,f]));

const canonKeys = Object.keys(CANON_DUELS).map(k => k.split("|").sort().join("|"));
const outcomeKeys = Object.keys(BOOK_OUTCOMES).map(k => k.split("|").sort().join("|"));
const canonSet = new Set(canonKeys);
const outcomeSet = new Set(outcomeKeys);

// Check each gap for power order
for (const k of canonKeys) {
  if (outcomeSet.has(k)) continue; // already has book outcome
  
  const [a, b] = k.split("|");
  const fa = by.get(a);
  const fb = by.get(b);
  
  if (!fa || !fb) continue;
  
  // Simple power comparison from canon-duel chronicle field or default
  let chronicleWinner: string | undefined;
  if (CANON_DUELS[k].chronicle) {
    chronicleWinner = CANON_DUELS[k].chronicle;
  } else {
    // Default: higher power wins
    chronicleWinner = fa.power > fb.power ? a : fb.power === fa.power ? (a.slug < b.slug ? a : b) : b;
  }
  
  console.log(`${k}:`, fa.name, `(${fa.power}) vs`, fb.name, `(${fb.power})`);
  console.log(`  Chronicle winner: ${chronicleWinner}`);
  console.log(`  Book outcome: ${outcomeSet.has(k) ? "YES" : "NO"}`);
  
  // Check if chronicle agrees with who would win by power
  const powerWinner = fa.power > fb.power ? a : fb.power === fb.power ? (fa.slug < fb.slug ? fa : fb) : b;
  console.log(`  Power winner: ${powerWinner}`);
  console.log(`  Chronicle matches power: ${chronicleWinner === powerWinner}`);
  console.log();
}
