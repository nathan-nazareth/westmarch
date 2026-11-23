import { Database } from "bun:sqlite";
import { join } from "node:path";
const db = new Database(join("db","duels.db"), { readonly: true });
db.exec("PRAGMA busy_timeout = 30000;");
const q = db.query("SELECT slug, name, power FROM characters").all() as {slug:string,name:string,power:number}[];
const by = new Map(q.map(f=>[f.slug,f]));
import { CANON_DUELS } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOMES } from "./src/content/book-outcomes.ts";

const canonKeys = Object.keys(CANON_DUELS).map(k => k.split("|").sort().join("|"));
const outcomeKeys = Object.keys(BOOK_OUTCOMES).map(k => k.split("|").sort().join("|"));
const canonSet = new Set(canonKeys);
const outcomeSet = new Set(outcomeKeys);

const chronicle: Record<string, string> = {};
for (const [k, v] of Object.entries(CANON_DUELS)) {
  const key = k.split("|").sort().join("|");
  if (v.chronicle) chronicle[key] = v.chronicle;
}

for (const k of canonKeys) {
  if (outcomeSet.has(k)) continue;
  
  const [a, b] = k.split("|");
  const fa = by.get(a);
  const fb = by.get(b);
  if (!fa || !fb) continue;
  
  const cWinner = chronicle[k] ?? (fa.power > fb.power ? a : fb.power === fa.power ? (a < b ? a : b) : b);
  const pWinner = fa.power > fb.power ? a : fb.power === fa.power ? (a < b ? a : b) : b;
  
  const match = cWinner === pWinner ? "✓ agrees" : "✗ differs";
  console.log(`${k}: ${fa.name} (${fa.power}) vs ${fb.name} (${fb.power}) | chronicle: ${cWinner} | power: ${pWinner} | ${match}`);
}
