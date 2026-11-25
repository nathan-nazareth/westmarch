import { CANON_DUELS } from "./src/content/canon-duels.ts";
import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { resolveFight } from "./src/domain/combat.ts";
import { bookOutcome } from "./src/content/book-outcomes.ts";

// 1) canon-duel notes that CLAIM a chronicle winner in prose but carry no
//    machine-readable `chronicle` field.
const claims = new Map<string, string>();
for (const [key, v] of Object.entries(CANON_DUELS as any)) {
  const note: string = v.note ?? "";
  if (/chronicle scores|scores the .* stronger|scores .* the stronger/i.test(note) && !v.chronicle) claims.set(key, note);
}
console.log("prose claims without a chronicle field: " + claims.size);
for (const [k, n] of claims) console.log("  " + k + " :: " + n.slice(0, 160));

type F = { slug: string; name: string; strength: number; mental: number; weapon: number; agility: number; experience: number; age: number; maxAge: number; vigor: any };
const fighters: F[] = ROSTER.map((r: any) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  return { slug: slugify(name), name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
});
const bySlug = new Map(fighters.map(f => [f.slug, f]));

// 2) every book-attested pair: does the arena agree, and is it covered?
let bad = 0;
for (const [key, o] of Object.entries(bookOutcome("gandalf","durins-bane") ? {} : {})) {}
for (const [key, o] of Object.entries((await import("./src/content/book-outcomes.ts")).BOOK_OUTCOME_LOOKUP)) {
  const [x, y] = key.split("|");
  const fx: any = bySlug.get(x), fy: any = bySlug.get(y);
  if (!fx || !fy) { console.log("MISSING FIGHTER " + key); bad++; continue; }
  const res = resolveFight(fx, fy);
  const note = (CANON_DUELS as any)[key]?.note;
  if (res.winner.slug !== o.winner) {
    const covered = o.kind === "override" || !!note;
    console.log((covered ? "covered-override " : "CONTRADICTION ") + key + " book=" + o.kind + ":" + o.winner + " arena=" + res.winner.slug + " note=" + (note ? "y" : "n"));
    if (!covered) bad++;
  }
}
console.log("uncovered contradictions: " + bad);
