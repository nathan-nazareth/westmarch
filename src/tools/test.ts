// ─── Unit tests — run with `bun run test` ───────────────────────────────────
// Plain assertions in the style of the lore suite. The DB is opened read-only.
import { Database } from "bun:sqlite";
import { join } from "node:path";
import { WEIGHTS, ageEffect, powerScore, rawScore, resolveFight } from "../domain/combat.js";
import { scoreMatch } from "../domain/matcher.js";
import { makeLinker } from "../domain/linker.js";
import { CANON_DUELS, canonNote } from "../content/canon-duels.js";
import { placeJoin, topNotables, factionKey } from "../domain/places.js";
import { buildGlossary, searchGlossary, firstLine } from "../domain/glossary.js";
import { FEMALE_HUMANS, HUMAN_SPECIES, kindOf } from "../domain/gender.js";

let fails = 0;
const ok = (cond: boolean, label: string) => {
  console.log(`${cond ? "✓" : "✗ FAIL"} ${label}`);
  if (!cond) fails++;
};

console.log("── Unit tests ──\n");

// 1. Fuzzy matcher ranking (the arena's front door)
const tok = { name_norm: "gandalf", aliases_norm: "mithrandir,olorin,incanus" };
ok(scoreMatch(tok, "gandalf") === 100, "matcher: exact name scores 100");
ok(scoreMatch(tok, "mithrandir") === 100, "matcher: exact alias scores 100");
ok(scoreMatch(tok, "gan") === 85, "matcher: prefix scores 85");
ok(scoreMatch(tok, "gandlaf") > 0, "matcher: typo tolerated");
ok(scoreMatch(tok, "boromir") === 0, "matcher: unrelated query scores 0");
ok(scoreMatch(tok, "") === 0, "matcher: empty query scores 0");

// 2. Weights must sum to one
ok(Math.abs(Object.values(WEIGHTS).reduce((a, b) => a + b, 0) - 1) < 1e-9, "weights sum to 1.0");

// 3. Vigour curves (species-aware aging)
ok(ageEffect(0, 100, "I") === 0.55, "immortal starts at 0.55");
ok(ageEffect(100, 100, "I") === 1, "immortal peaks at full life");
ok(ageEffect(50, 100, "I") > ageEffect(40, 100, "I"), "immortal only grows");
ok(ageEffect(30, 100, "M") === 1, "mortal peaks at 30% of life");
ok(ageEffect(90, 100, "M") < ageEffect(30, 100, "M"), "mortal declines after peak");
ok(ageEffect(55, 100, "T") === 1, "tough-bred plateau starts at 55%");
ok(ageEffect(100, 100, "T") < 1, "tough-bred fades only at the very end");

// 4. Power & determinism
const S = (over: Record<string, unknown> = {}) => ({
  slug: "x", name: "X", strength: 50, mental: 50, weapon: 50, agility: 50,
  experience: 50, age: 100, maxAge: 100, vigor: "M" as const, ...over,
});
ok(powerScore(S()) === Math.round(rawScore(S()) * ageEffect(100, 100, "M") * 10) / 10,
  "powerScore = rawScore × ageEffect, one decimal");
const p1 = S({ slug: "a", name: "Aelins", strength: 90 });
const p2 = S({ slug: "b", name: "Beorht" });
ok(resolveFight(p1, p2).winner.slug === resolveFight(p1, p2).winner.slug, "resolveFight deterministic");
ok(resolveFight(p1, p2).winner.slug === "a", "higher strength wins");
const p3 = S({ slug: "c", name: "Cenred" });
ok(resolveFight(p3, { ...p3 }).winner.slug === "c", "identical fighters: tiebreak, no crash");

// 5. Guide linker
const linker = makeLinker([
  { slug: "saruman", kind: "character", phrase: "Saruman" },
  { slug: "durins-bane", kind: "character", phrase: "Durin's Bane" },
  { slug: "elrond", kind: "character", phrase: "Elrond" },
  { slug: "elrond-half", kind: "character", phrase: "Elrond Half-elven" },
]);
ok(linker("Saruman spoke").includes('href="/guide/character/saruman"'), "linker links names");
ok(!linker("the wise").includes("<a"), "linker poisons generic epithets");
ok(!linker("Elrond Half-elven", "elrond-half").includes("<a"), "linker never links a page to itself");
ok(linker("Elrond Half-elven").includes("elrond-half"), "linker prefers the longest phrase");
ok(linker("Durin's Bane rose").includes("durins-bane"), "linker matches apostrophe names");
ok(linker("<b>&").includes("&lt;b&gt;&amp;"), "linker escapes html");

// 6. Canon-duel integrity against the live DB
const db = new Database(join(import.meta.dir, "..", "..", "db", "duels.db"), { readonly: true });
const slugs = new Set((db.query("SELECT slug FROM characters").all() as { slug: string }[]).map((r) => r.slug));
let badKeys = 0;
for (const key of Object.keys(CANON_DUELS)) {
  const [x, y] = key.split("|");
  if (x === y || !slugs.has(x) || !slugs.has(y)) badKeys++;
}
ok(badKeys === 0, `canon-duels: all ${Object.keys(CANON_DUELS).length} pairs reference roster slugs`);
ok(canonNote("gandalf", "durins-bane") === canonNote("durins-bane", "gandalf"), "canon-duels: symmetric lookup");
ok(canonNote("gandalf", "durins-bane") !== null, "canon-duels: flagship pair resolves");
ok(canonNote("gandalf", "gollum") === null, "canon-duels: unmatched pair returns null");

// 7. Place join
const places = db.query("SELECT slug, name FROM places").all() as { slug: string; name: string }[];
const chars = db.query("SELECT slug, name, species, faction, power FROM characters").all() as any[];
const { homeByChar, notablesByPlace } = placeJoin(places, chars);
const placeSlugs = new Set(places.map((p) => p.slug));
ok([...homeByChar.values()].every((s) => placeSlugs.has(s)), "place-join: every homeland is a real place");
let misplaced = 0;
for (const [slug, list] of notablesByPlace)
  for (const c of list)
    if (!placeSlugs.has(slug) || homeByChar.get(c.slug) !== slug) misplaced++;
ok(misplaced === 0, "place-join: notables filed consistently with their homeland");
const rohan = topNotables(notablesByPlace.get("rohan") ?? []);
ok(rohan.length > 0 && rohan.length <= 12, "place-join: notables capped at 12");
ok(homeByChar.get("eowyn") === "rohan", "place-join: Éowyn rides with Rohan");

// 8. Glossary of Middle-earth — one index of everything worth looking up
const gChars = db.query("SELECT slug, name, aliases, species, faction, guide_desc, blurb, books FROM characters").all() as any[];
const gPlaces = db.query("SELECT slug, name, type, region, description, deep, books FROM places").all() as any[];
const gWords = db.query("SELECT word, gloss, origin, books, source FROM dictionary").all() as any[];
const gArts = db.query("SELECT slug, title, kicker, body FROM articles").all() as any[];
const gloss = buildGlossary({ characters: gChars, places: gPlaces, words: gWords, articles: gArts });
ok(gloss.length === gChars.length + gPlaces.length + gWords.length + gArts.length,
  `glossary: indexes every entry (${gloss.length})`);
ok(new Set(gloss.map((e) => e.kind)).size === 4, "glossary: holds people, places, words and articles");
ok(gloss.every((e) => e.name && e.href && e.text), "glossary: every entry has a name, a link and search text");
ok(gloss.every((e) => !e.text.includes("guide_deep")), "glossary: never indexes spoiler text");

// Sorted A–Z, accents folded.
const sorted = gloss.map((e) => e.name.toLowerCase());
ok(sorted.join("|") === [...sorted].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" })).join("|"),
  "glossary: sorted A–Z");

// The search finds a person by any of their other names.
const byAlias = searchGlossary(gloss, "mithrandir", 5);
ok(byAlias[0]?.name === "Gandalf" && byAlias[0].via === "alias", "glossary: finds a person by alias");
const byPlaceAlias = searchGlossary(gloss, "Moria", 5);
ok(byPlaceAlias[0]?.name.startsWith("Moria") || byPlaceAlias.some((h) => h.name.includes("Moria")),
  "glossary: finds a place by its other name");
const byTypo = searchGlossary(gloss, "lazgul", 5);
ok(byTypo[0]?.name === "Nazgûl", "glossary: tolerates a typo");
const byWord = searchGlossary(gloss, "lembas", 5);
ok(byWord[0]?.kind === "word", "glossary: finds a word of the books");
ok(searchGlossary(gloss, "", 5).length === 0, "glossary: empty query finds nothing");
ok(searchGlossary(gloss, "zzzzqqqq", 5).length === 0, "glossary: nonsense query finds nothing");

// A gloss is one short, spoiler-free line.
ok(firstLine("One. Two. Three.") === "One.", "glossary: firstLine takes the first sentence");
ok(firstLine("").length === 0, "glossary: firstLine of nothing is nothing");

// 9. Gender labels — a woman of Men reads "Woman", not "Man"
ok(kindOf("eowyn", "Man") === "Woman", "gender: Éowyn reads Woman");
ok(kindOf("haleth", "Man") === "Woman", "gender: Haleth reads Woman");
ok(kindOf("morwen", "Man") === "Woman", "gender: Morwen reads Woman");
ok(kindOf("nienor", "Man") === "Woman", "gender: Nienor reads Woman");
ok(kindOf("eomer", "Man") === "Man", "gender: Éomer still reads Man");
ok(kindOf("turin", "Man") === "Man", "gender: Túrin still reads Man");
ok(kindOf("tar-ancalime", "Númenórean") === "Númenórean", "gender: a Númenórean woman keeps her people-name");
ok(kindOf("galadriel", "Elf") === "Elf", "gender: an Elf is unmarked");
ok(kindOf("gimli", "Dwarf") === "Dwarf", "gender: a Dwarf is unmarked");
ok(kindOf("eowyn", "Elf") === "Elf", "gender: the swap needs species Man, not just a name");
// Every listed woman is human, and the list is not empty.
ok(Object.keys(FEMALE_HUMANS).length > 0, "gender: the female list is populated");
let nonHuman = 0;
for (const slug of Object.keys(FEMALE_HUMANS)) {
  const row = db.query("SELECT species FROM characters WHERE slug = ?").get(slug) as any;
  if (!row || !HUMAN_SPECIES.has(row.species)) nonHuman++;
}
ok(nonHuman === 0, "gender: every listed woman is human and in the roster");

console.log(`\n${fails === 0 ? "All unit tests pass" : fails + " FAILURES"}`);
if (fails > 0) process.exit(1);
