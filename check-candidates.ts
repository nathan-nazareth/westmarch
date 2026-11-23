import { Database } from "bun:sqlite";
import { join } from "node:path";
const db = new Database(join("db","duels.db"), { readonly: true });
db.exec("PRAGMA busy_timeout = 30000;");
const q = db.query("SELECT slug, name, power FROM characters").all() as {slug:string,name:string,power:number}[];
const by = new Map(q.map(f=>[f.slug,f]));
import { CANON_DUELS } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOMES } from "./src/content/book-outcomes.ts";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";

const canonKeys = Object.keys(CANON_DUELS).map(k => k.split("|").sort().join("|"));
const outcomeKeys = Object.keys(BOOK_OUTCOMES).map(k => k.split("|").sort().join("|"));
const canonSet = new Set(canonKeys);
const outcomeSet = new Set(outcomeKeys);

const lorePairs = new Set(LORE_CHECKS.filter(([, , kind]) => kind === ">").map(([a,b]) => [a,b].sort().join("|")));

const checks: [string,string,string,string][] = [
  ["saeros","turin","turin","s"],
  ["telchar","thingol","telchar","s"],
  ["beleg","turin","turin","s"],
];

for (const [a,b,winner,src] of checks) {
  const key = [a,b].sort().join("|");
  const canonNoteObj = CANON_DUELS[key];
  const hasCanon = !!canonNoteObj;
  const hasOutcome = !!BOOK_OUTCOMES[key];
  const inLore = lorePairs.has(key);
  
  const fa = by.get(a); const fb = by.get(b);
  const arenaWinner = fa && fb ? (fa.power > fb.power ? a : fb.power > fa.power ? b : a) : null;
  
  console.log(`${key}: canon=${hasCanon} outcome=${hasOutcome} lore=${inLore} bookWinner=${winner} arenaWouldGive=${arenaWinner}`);
}
