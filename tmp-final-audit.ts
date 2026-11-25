import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { resolveFight } from "./src/domain/combat.ts";
import { CANON_DUELS } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOME_LOOKUP } from "./src/content/book-outcomes.ts";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";

const fighters: any[] = ROSTER.map((row: any) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = row;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  return { slug: slugify(name), name, species, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
});
const bySlug = new Map(fighters.map((f) => [f.slug, f]));

console.log("== override-kind book outcomes: does a canon-duels note cover each? ==");
for (const [key, o] of (BOOK_OUTCOME_LOOKUP as any).entries()) {
  if (o.kind !== "override") continue;
  const cd = (CANON_DUELS as any)[key];
  const res = resolveFight(bySlug.get(key.split("|")[0]), bySlug.get(key.split("|")[1]));
  console.log((cd && cd.note ? "[OK note] " : "[NO NOTE!] ") + key + " book=" + o.winner + " arena=" + res.winner.slug);
}

console.log("== lore '~' near checks: gap distribution ==");
let worst: any[] = [];
for (const c of LORE_CHECKS as any[]) {
  const [x, y, kind] = c;
  if (kind !== "~") continue;
  const fx = bySlug.get(x), fy = bySlug.get(y);
  if (!fx || !fy) { console.log("[MISSING] " + x + "|" + y); continue; }
  const res = resolveFight(fx, fy);
  worst.push([x, y, Math.abs(res.winner.power - res.loser.power).toFixed(2), res.winner.slug]);
}
worst.sort((a, b) => Number(b[2]) - Number(a[2]));
console.log(worst.slice(0, 8).map((w) => w.join(" gap=") ).join(" | "));

console.log("== canon-duel entries with no note ==");
for (const [key, cd] of Object.entries(CANON_DUELS as any)) {
  if (!cd.note && !cd.override) console.log("[NO NOTE] " + key + " " + JSON.stringify(cd).slice(0, 80));
}
console.log("== roster spot check: eowyn / thorin rows ==");
for (const f of fighters) if (["eowyn", "thorin-oakenshield"].includes(f.slug)) console.log(JSON.stringify(f));
