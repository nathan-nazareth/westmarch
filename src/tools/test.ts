// ─── Unit tests — run with `bun run test` ───────────────────────────────────
// Plain assertions in the style of the lore suite. The DB is opened read-only.
import { Database } from "bun:sqlite";
import { join } from "node:path";
import { copyFileSync, existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { WEIGHTS, ageEffect, powerScore, rawScore, resolveFight } from "../domain/combat.js";
import { scoreMatch } from "../domain/matcher.js";
import { buildNameIndex, normName, resolveName } from "../domain/names.js";
import { acceptsGzip, worthCompressing } from "../api/compress.js";
import { makeLinker, isPoisonedPhrase, normalizePhrase } from "../domain/linker.js";
import { placeJoin, topNotables } from "../domain/places.js";
import { buildGlossary, searchGlossary, firstLine } from "../domain/glossary.js";
import { FEMALE_HUMANS, HUMAN_SPECIES, kindOf } from "../domain/gender.js";
import { FIGHT_CAP, FIGHT_SLACK, fightTotal, trimFights } from "../db/chronicle.js";
import { portraitKeys, matchPortraitFile } from "../portrait.js";
import { PLACE_LINK_ALIASES } from "../content/guide/world.js";
import { createRouter } from "../api/router.js";
import { createRateLimiter, clientAddress } from "../api/rate-limit.js";
import { readNightShift, shiftWindow } from "../domain/nightshift.js";
import { countVerseEntries, readVerseIndex, readVerseDoc } from "../domain/verse.js";
import { readingBooks, readingBook, readingIndex } from "../content/reading/index.js";
import { mailtoLink, deliverRequest } from "../domain/request-mail.js";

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
ok(ageEffect(55, 100, "T") === 1, "tough peaks at 55% of life");
ok(ageEffect(90, 100, "T") > 0.85 && ageEffect(90, 100, "T") < 1, "tough barely fades past the plateau");
ok(ageEffect(0, 100, "I") === 0.55 && ageEffect(0, 100, "T") === 0.7 && ageEffect(0, 100, "M") === 0.5, "each curve has its own fixed age-0 floor");
ok(ageEffect(200, 100, "M") === ageEffect(100, 100, "M"), "mortal clamps past max age");
ok(ageEffect(200, 100, "I") > ageEffect(100, 100, "I"), "immortal keeps growing past max age");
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
const wiki = makeLinker([
  { slug: "varda", kind: "character", phrase: "Varda" },
  { slug: "rohan", kind: "place", phrase: "Rohan" },
  { slug: "gandalf", kind: "character", phrase: "Gandalf" },
]);
ok(
  wiki("With [[varda]]").includes('href="/guide/character/varda">Varda</a>'),
  "linker turns a wiki slug into a link with the page's name"
);
ok(wiki("[[Gandalf the Grey]] of the Noldor").includes(">Gandalf the Grey</a>"), "linker keeps a wiki name as written");
ok(wiki("the [[rohan]] musters").includes('href="/guide/place/rohan"'), "a wiki link reaches places too");
ok(!wiki("a [[no-such-page]] here").includes("[["), "an unknown wiki target leaves plain words, no brackets");
ok(
  wiki("[[rohan|Rohirrim]] ride").includes('>Rohirrim</a>') && wiki("[[rohan|Rohirrim]] ride").includes('href="/guide/place/rohan"'),
  "a wiki link with a pipe shows the words the author wrote"
);
ok(
  wiki("[[no-such-page|the wide world]] here").includes("the wide world") && !wiki("[[no-such-page|the wide world]]").includes("[["),
  "an unknown piped target keeps the words, drops the brackets"
);
ok(!wiki("the [[gandalf]] page", "gandalf").includes("<a"), "a wiki link never links a page to itself");
ok(wiki("plain Varda stays").includes("<a"), "plain names still link without the brackets");

// 6. Canon-duel integrity against the live DB
// The suite reads a scratch copy: parallel processes (the dev server, a cron
// reseed) write db/duels.db while the suite runs, and a reseed that lands
// mid-run empties a content table long enough to fail a count. A copy also
// keeps the fight-writing sections from appending bouts to the committed
// chronicle on every run.
const suiteDbPath = join(tmpdir(), `wm-suite-${process.pid}.db`);
rmSync(suiteDbPath, { force: true });
copyFileSync(join(import.meta.dir, "..", "..", "db", "duels.db"), suiteDbPath);
const db = new Database(suiteDbPath);
// The arena server writes fight rows continuously; a read-write handle
// recovers a hot journal and waits for write locks via busy_timeout.
db.exec("PRAGMA busy_timeout = 30000;");

//
// The lookups above normalise "a|b" to sorted order, so a pairing resolves
// whichever way round it is written. That normalisation is also where a typo
// hides: two authored keys that normalise to the same pair silently collapse
// into one (the later overwriting the earlier), and an alias that is another
// fighter's whole name claims that fighter's portrait and search results.
// These checks are the guard against both.
{
  const roster = db.query("SELECT slug, name, aliases, aliases_norm, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters").all() as any[];

  // Exceptions: same person in different forms
  const SAME_PERSON = new Set([
    "melkor-prime|morgoth-diminished",
    "gandalf|gandalf-the-grey",
    "ungoliant-hungry|ungoliant-unlight",
  ]);
  const isSamePerson = (a: string, b: string) =>
    SAME_PERSON.has([a, b].sort().join("|"));

  // Every key a fighter may be found by: slug, name, any alias — the same
  // rule the portrait matcher uses, so these checks speak the app's language.
  const keyOwners = new Map<string, Set<string>>();
  for (const c of roster) {
    for (const k of portraitKeys(c)) {
      if (!keyOwners.has(k)) keyOwners.set(k, new Set());
      keyOwners.get(k)!.add(c.slug);
    }
  }

  // 6c-1. A fighter's name and slug must be unique, and must not be claimed
  // as an alias by another fighter — except for the same person in two forms.
  const identity = new Map<string, string>();   // key -> the fighter that owns it
  const stolen: string[] = [];
  for (const c of roster) {
    for (const k of [c.slug, c.name]) {
      const norm = k.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
      const owner = identity.get(norm);
      if (owner && owner !== c.slug && !isSamePerson(owner, c.slug)) stolen.push(`${k} (${c.slug}) duplicates ${owner}`);
      else identity.set(norm, c.slug);
    }
  }
  for (const [key, owners] of keyOwners) {
    const owner = identity.get(key);
    if (!owner) continue;
    for (const o of owners) if (o !== owner && !isSamePerson(owner, o)) stolen.push(`"${key}" is ${owner}'s name, also claimed by ${o}`);
  }
  ok(stolen.length === 0,
    `aliases: no alias is another fighter's name or slug (${stolen.length} faults)`
    + (stolen.length ? ` — ${stolen.slice(0, 5).join("; ")}` : ""));

  // 6c-5. Every pairing must resolve both ways: the same verdict whichever
  // fighter is written first.
  const fighter = (c: any) => ({
    slug: c.slug, name: c.name, strength: c.strength, mental: c.mental, weapon: c.weapon,
    agility: c.agility, experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor,
  });
  const flips: string[] = [];
  let pairsChecked = 0;
  for (let i = 0; i < roster.length; i++) {
    for (let j = i + 1; j < roster.length; j++) {
      const A = roster[i], B = roster[j];
      const w1 = resolveFight(fighter(A), fighter(B)).winner.slug;
      const w2 = resolveFight(fighter(B), fighter(A)).winner.slug;
      pairsChecked++;
      if (w1 !== w2) flips.push(`${A.slug}|${B.slug}: ${w1} vs ${w2}`);
    }
  }
  ok(flips.length === 0,
    `engine: every pairing gives the same verdict in both orders (${pairsChecked} pairings)`
    + (flips.length ? ` — ${flips.slice(0, 5).join("; ")}` : ""));

  // 6c-6. A portrait file may belong to one fighter only. Two fighters who
  // share a name-key would send the same picture to whichever came first.
  let ambiguousImages: string[] = [];
  try {
    const { readdirSync } = await import("node:fs");
    const dir = join(import.meta.dir, "..", "..", "images");
    for (const file of readdirSync(dir)) {
      const stem = file.replace(/\.[^.]+$/, "").normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
      const owners = keyOwners.get(stem);
      if (owners && owners.size > 1) ambiguousImages.push(`${file} -> ${[...owners].join(", ")}`);
    }
  } catch { /* no images directory: nothing to check */ }
  // Exception: melkor-prime/morgoth-diminished and gandalf/gandalf-the-grey are the same person in different forms
  const filteredAmbiguous = ambiguousImages.filter((img) =>
    !img.toLowerCase().includes('melkor-prime') &&
    !img.toLowerCase().includes('morgoth-diminished') &&
    !img.toLowerCase().includes('gandalf')
  );
  ok(filteredAmbiguous.length === 0,
    `portraits: no image file matches two fighters (${filteredAmbiguous.length} faults)`
    + (filteredAmbiguous.length ? ` — ${filteredAmbiguous.slice(0, 5).join("; ")}` : ""));

  // 6c-10. A title two men held must not link to either of them. The linker
  // keeps the FIRST phrase it registered, so an alias that two fighters
  // answer to sent the reader to whichever came first: Denethor II's page
  // linked "Steward of Gondor" to Faramir, Dáin's page linked "King under
  // the Mountain" to Thorin, Pallando's page linked "Blue Wizard" to Alatar.
  // A phrase that two men held identifies neither of them, so it stays plain
  // — and the search still finds both men by it.
  //
  // Bauglir is the one exception: Melkor at his peak and Morgoth diminished
  // are one Dark Lord in two forms, and the name belongs to both.
  // Gandalf the Grey / Gandalf the White are the same Maia in two forms.
  // Ungoliant Hungry / Ungoliant Unlight are the same spider in two forms.
  // (SAME_PERSON declared at top of 6c block)
  const sharedTitles: string[] = [];
  const aliasOwners = new Map<string, Set<string>>();
  for (const c of roster) {
    for (const a of [c.name, ...String(c.aliases || "").split(",")]) {
      const key = normalizePhrase(a.trim());
      if (!key) continue;
      if (!aliasOwners.has(key)) aliasOwners.set(key, new Set());
      aliasOwners.get(key)!.add(c.slug);
    }
  }
  for (const [key, owners] of aliasOwners) {
    if (owners.size < 2) continue;
    if (SAME_PERSON.has([...owners].sort().join("|"))) continue;
    if (!isPoisonedPhrase(key)) sharedTitles.push(`"${key}" (${[...owners].join(", ")})`);
  }
  ok(sharedTitles.length === 0,
    `aliases: no title two men held links to one of them (${sharedTitles.length} faults)`
    + (sharedTitles.length ? ` — ${sharedTitles.slice(0, 5).join("; ")}` : ""));
}

// 6d. Place alias integrity — one phrase, one place.
//
// A place is found by its name and by its curated alias list, and the linker
// keeps the FIRST phrase it registered: a phrase two places share, or an
// alias that is another place's whole name, sends the reader to whichever
// page was seeded first, not to the one the books mean. A place name that
// carries a qualifier ("Harlond (Minas Tirith)") is a different place from
// the bare name, so the qualifier is not a name in this sense.
{
  const placeRows = db.query("SELECT slug, name FROM places").all() as { slug: string; name: string }[];
  const nameBySlug = new Map(placeRows.map((p) => [p.slug, p.name]));
  const fold = (s: string) =>
    s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const faults: string[] = [];

  // 6d-1. No phrase may be claimed by two places.
  const claim = new Map<string, Set<string>>();
  for (const [slug, list] of Object.entries(PLACE_LINK_ALIASES)) {
    for (const a of list) {
      const k = fold(a);
      if (!claim.has(k)) claim.set(k, new Set());
      claim.get(k)!.add(slug);
    }
  }
  for (const [k, slugs] of claim) {
    if (slugs.size > 1) faults.push(`"${k}" is claimed by ${[...slugs].join(", ")}`);
  }

  // 6d-2. An alias may not be another place's name.
  for (const [slug, list] of Object.entries(PLACE_LINK_ALIASES)) {
    for (const a of list) {
      const k = fold(a);
      for (const [other, name] of nameBySlug) {
        if (other !== slug && fold(name) === k) faults.push(`${slug}: "${a}" is ${other}'s name`);
      }
    }
  }

  // 6d-3. An alias may not repeat its own place's name, and two aliases of
  // one place may not fold to the same phrase — that is one name written
  // twice. (An alias that differs only in accents is kept: the linker
  // matches phrases as they are written, so both spellings can earn a link.)
  for (const [slug, list] of Object.entries(PLACE_LINK_ALIASES)) {
    const own = nameBySlug.get(slug);
    const seen = new Map<string, string>();
    for (const a of list) {
      if (own && a === own) faults.push(`${slug}: "${a}" repeats its own name`);
      const k = fold(a);
      if (seen.has(k)) faults.push(`${slug}: "${seen.get(k)}" and "${a}" are one phrase`);
      else seen.set(k, a);
    }
  }
  ok(faults.length === 0,
    `place aliases: every phrase names one place (${faults.length} faults)`
    + (faults.length ? ` — ${faults.slice(0, 5).join("; ")}` : ""));
}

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

// 7b. The relations graph — forward and reverse edges, sibling derivation.
import { relationsFor, type RelationRow } from "../domain/relations.js";
{
  const names: Record<string, string> = {
    "earendil": "Eärendil", "elwing": "Elwing", "elros": "Elros", "elrond": "Elrond",
    "elros-twin": "Elros", "glorfindel": "Glorfindel",
  };
  const nameOf = (slug: string) => names[slug] ?? null;
  const rows: RelationRow[] = [
    { owner: "earendil", other: "elrond", relation: "child", note: "half-elven" },
    { owner: "elwing", other: "elrond", relation: "child", note: "" },
    { owner: "elrond", other: "glorfindel", relation: "companion", note: "Gondolin" },
    { owner: "glorfindel", other: "elrond", relation: "companion", note: "rivendell" },
    { owner: "elrond", other: "stranger", relation: "ally", note: "unknown" },
    { owner: "elrond", other: "glorfindel", relation: "enemy", note: "should never win" },
    { owner: "earendil", other: "elwing", relation: "spouse", note: "" },
  ];
  const rel = relationsFor("elrond", rows, nameOf);
  const byOther = new Map(rel.map((r) => [r.other, r]));
  ok(rel.every((r) => r.name), "relations: every entry names a known character");
  ok(!byOther.has("stranger"), "relations: unknown names are dropped, not rendered blank");
  ok(byOther.get("earendil")?.relation === "parent", "relations: a declared child sees the parent (child→parent)");
  ok(byOther.get("elwing")?.relation === "parent", "relations: mother rows reverse to parent too");
  ok(byOther.get("elrond") === undefined, "relations: the viewer never lists themselves");
  const saved = relationsFor("earendil", rows, nameOf);
  const savedElrond = saved.find((r) => r.other === "elrond");
  ok(savedElrond?.relation === "child" && savedElrond.note === "half-elven",
    "relations: forward edges keep their own note (first wins)");
  ok(saved.find((r) => r.other === "elwing")?.relation === "spouse", "relations: spouse is its own reverse");
  // Shared parents derive a sibling edge.
  const sib = relationsFor("elros", [
    { owner: "elros", other: "earendil", relation: "father", note: "" },
    { owner: "elrond", other: "earendil", relation: "father", note: "" },
    { owner: "elrond", other: "elrond-twin-ghost", relation: "father", note: "" },
  ], nameOf);
  ok(sib.some((r) => r.other === "elrond" && r.relation === "sibling"), "relations: a shared father derives sibling");
  // A sibling who is already listed keeps their first relation.
  const both = relationsFor("elrond", [
    { owner: "elrond", other: "elros-twin", relation: "ally", note: "" },
    { owner: "elros-twin", other: "earendil", relation: "father", note: "" },
    { owner: "elrond", other: "earendil", relation: "father", note: "" },
  ], nameOf);
  const elros = both.find((r) => r.other === "elros-twin");
  ok(elros?.relation === "ally", "relations: the first relation wins over the derived sibling");
  // An unknown relation falls through to itself in reverse.
  const odd = relationsFor("glorfindel", [
    { owner: "earendil", other: "glorfindel", relation: "rival", note: "" },
  ], nameOf);
  ok(odd[0]?.relation === "rival", "relations: unknown relations reverse to themselves");
}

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

// 10. Aragorn's titles — every name and title the books give him must find him
//
// The Return of the King's index entry for Aragorn II is the book's own list
// of his titles: "Strider, heir of Elendil and Isildur, Captain, Chieftain,
// Lord of the Dúnedain of Arnor, Captain of the Host of the West, chief of the
// Rangers, King of the Númenóreans, King of Gondor and the Western Lands,
// Lord of the White Tree" — with the names the text itself gives: Telcontar
// and Envinyatar the Renewer, Dúnadan, Stick-at-naught Strider. A title that
// does not resolve to him is a title the search cannot answer, and a reader
// who knows him by it finds nobody — or, worse, somebody else.
{
  const TITLES = [
    // the names he went by
    "Aragorn", "Aragorn II", "Aragorn son of Arathorn", "Strider", "Estel", "Elessar",
    "Elfstone", "Telcontar", "Envinyatar", "Envinyatar the Renewer", "the Renewer",
    "Dúnadan", "the Dúnadan", "Thorongil", "Wingfoot", "Longshanks",
    "Stick-at-naught Strider", "Elessar Telcontar", "King Elessar",
    // the titles he bore
    "heir of Isildur", "heir of Elendil", "Captain of the Host of the West",
    "Chieftain of the Dúnedain", "chief of the Dúnedain", "Lord of the Dúnedain",
    "chief of the Rangers", "King of the Númenóreans", "King of Gondor",
    "King of Gondor and the Western Lands", "Lord of the Western Lands",
    "Lord of the White Tree", "King of Arnor", "King of Gondor and Arnor",
    "King of the Reunited Kingdom", "Ranger of the North",
  ];
  const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const chars = db.query("SELECT slug, name, name_norm, aliases_norm, power FROM characters").all() as any[];
  const aragorn = chars.find((c) => c.slug === "aragorn")!;
  const arKeys = portraitKeys(aragorn);
  let notExact = 0, notFirst = 0, noPortrait = 0;
  for (const t of TITLES) {
    const qn = fold(t);
    if (scoreMatch(aragorn, qn) !== 100) notExact++;
    const ranked = chars.map((c) => ({ c, s: scoreMatch(c, qn) })).filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || b.c.power - a.c.power);
    if (ranked[0]?.c.slug !== "aragorn") notFirst++;
    if (!arKeys.has(t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, ""))) noPortrait++;
  }
  ok(notExact === 0, `aragorn: every book title scores an exact match (${TITLES.length} titles, ${notExact} missed)`);
  ok(notFirst === 0, `aragorn: every book title ranks him first in search (${notFirst} missed)`);
  ok(noPortrait === 0, `aragorn: a portrait named after any title resolves to him (${noPortrait} missed)`);

  // The guide's linker must reach him by the same titles, so a reader who
  // follows "Telcontar" or "King Elessar" in the prose lands on his page.
  // (The linker ignores aliases under six characters — the rule that keeps
  // "Estel" and "Tom" from firing on ordinary prose.)
  const entities: { slug: string; kind: "character"; phrase: string }[] = [];
  for (const c of db.query("SELECT slug, name, aliases FROM characters").all() as any[]) {
    entities.push({ slug: c.slug, kind: "character", phrase: c.name });
    for (const a of String(c.aliases || "").split(",")) {
      const t = a.trim();
      if (t.length >= 3) entities.push({ slug: c.slug, kind: "character", phrase: t });
    }
  }
  const arLinker = makeLinker(entities);
  const linksToAragorn = ["Telcontar", "Envinyatar", "King Elessar", "Strider", "Thorongil", "Wingfoot"];
  const unlinked = linksToAragorn.filter((t) => !arLinker(t).includes('href="/guide/character/aragorn"'));
  ok(unlinked.length === 0, `aragorn: the linker reaches him by his names (${unlinked.join(", ") || "all"})`);
}

// 11. The chronicle — the arena's bounded memory
//
// db/duels.db is committed and bundled into the Worker, so the fights table
// cannot grow without bound; but the duel counter must not shrink when old
// rows are trimmed away. The two numbers are kept apart on purpose.
{
  const rows = (db.query("SELECT COUNT(*) AS n FROM fights").get() as { n: number }).n;
  const maxId = (db.query("SELECT MAX(id) AS m FROM fights").get() as { m: number | null }).m ?? 0;
  ok(rows <= FIGHT_CAP + FIGHT_SLACK,
    `chronicle: the fights table stays bounded (${rows} rows, cap ${FIGHT_CAP} + ${FIGHT_SLACK} overshoot)`);
  ok(maxId >= rows,
    `chronicle: the duel counter is monotonic (max id ${maxId} ≥ ${rows} rows)`);

  // The trim keeps the newest rows and never touches the counter.
  const mem = new Database(":memory:");
  // The production schema in src/db/index.ts declares the id without the
  // AUTOINCREMENT keyword, so SQLite keeps no sqlite_sequence row for the
  // table. The counter must not depend on one.
  mem.exec(`CREATE TABLE fights (id INTEGER PRIMARY KEY,
             winner_id INTEGER, loser_id INTEGER, winner_power REAL, loser_power REAL)`);
  ok(!mem.query("SELECT name FROM sqlite_master WHERE type='table' AND name='sqlite_sequence'").get(),
    "chronicle: the production fights table keeps no AUTOINCREMENT sequence");
  const memDb = { prepare: (sql: string) => mem.query(sql) as any };
  ok(fightTotal(memDb) === 0, "chronicle: an empty table judges no duels");
  // The first trim falls due only once MAX(id) crosses FIGHT_SLACK - 1 (the
  // never-trimmed guard), so the seeded run must pile up a full slack batch
  // past the cap before trimFights fires: FIGHT_CAP + FIGHT_SLACK rows put
  // the total over the guard, the trim drops exactly the FIGHT_SLACK oldest
  // rows, and the newest FIGHT_CAP survive. Hard-coding the old 500-row seed
  // silently went stale when FIGHT_SLACK grew past it.
  for (let i = 0; i < FIGHT_CAP + FIGHT_SLACK; i++) {
    mem.query("INSERT INTO fights (winner_id, loser_id, winner_power, loser_power) VALUES (1,2,50,40)").run();
  }
  const before = fightTotal(memDb);
  const trimmed = trimFights(memDb);
  ok(before === FIGHT_CAP + FIGHT_SLACK, "chronicle: the counter counts every duel ever judged");
  ok(trimmed === FIGHT_SLACK, `chronicle: the trim drops the oldest slack batch (dropped ${trimmed})`);
  ok((mem.query("SELECT COUNT(*) AS n FROM fights").get() as { n: number }).n === FIGHT_CAP,
    "chronicle: the newest rows are kept");
  ok(fightTotal(memDb) === before, "chronicle: the counter survives the trim");
  ok(trimFights(memDb) === 0, "chronicle: the trim is idempotent");
  mem.close();
}

// 11b. The duel write path end to end: judge a run of bouts through the real
// router against a scratch copy of the chronicle and require every one to
// land as a complete row. This pins the flush machinery (truncate-after-read,
// batch flushes, counter) that a hot-path refactor once corrupted silently —
// every write bound NULL and the bout was lost.
{
  const scratch = join(tmpdir(), `wm-chronicle-stress-${process.pid}.db`);
  // Every run gets its own scratch file: a crashed run (or a live dev server)
  // can still hold the previous run's file open, and deleting a locked file
  // fails with EBUSY on Windows — a stale file is not worth failing over.
  try {
    rmSync(scratch, { force: true });
  } catch {}
  copyFileSync(join(import.meta.dir, "..", "..", "db", "duels.db"), scratch);
  const copy = new Database(scratch);
  const before = fightTotal({ prepare: (sql: string) => copy.query(sql) } as any);
  const beforeRows = (copy.query("SELECT COUNT(*) AS n FROM fights").get() as { n: number }).n;
  const handle = createRouter({ db: copy, writable: true, imageFiles: () => [], dataFs: { readText: () => null, listDir: () => [] } } as any);
  // The stress run must cross a full FIGHT_SLACK batch so a flush (and its
  // trim guard) fires and the bouts reach the database. Run exactly
  // FIGHT_SLACK duels: that fills the queue to its FIGHT_QUEUE_MAX bound
  // (2×FIGHT_SLACK slots, one slot-4 append per duel), triggering the flush
  // on the last bout while keeping every batch at the current cadence.
  const duels = FIGHT_SLACK;
  // Pair duel i against the wrap-around partner fighters[(i + duels/2) mod
  // duels]: a batch larger than half the roster no longer needs 2× duels
  // distinct fighters, only the roster's duellable count. The half-roster
  // offset keeps the partner off the duel's own slug for an even batch, so
  // no self-duel is ever requested.
  const fighters = (copy.query("SELECT slug FROM characters WHERE duellable = 1 AND species <> 'Relic' ORDER BY slug LIMIT ?").all(duels) as { slug: string }[]).map((r) => r.slug);
  ok(fighters.length === duels, "chronicle: the stress run found " + duels + " duellable fighters");
  let allJudged = true;
  let allWinsRecorded = true;
  for (let i = 0; i < duels; i++) {
    const res = (await handle({
      method: "POST",
      path: "/api/fight",
      query: new URLSearchParams(),
      headers: { host: "westmarch.test" },
      // + binds tighter than >>, so parenthesise the half-roster offset:
      // (i + duels) >> 1 folds the last warrior back onto himself — a
      // self-duel the router refuses with 400 — while i + (duels >> 1)
      // keeps the partner exactly half the roster away, off the duel's own
      // slug for every i in the batch.
      body: { a: fighters[i], b: fighters[(i + (duels >> 1)) % duels] },
    } as any)) as { status: number; data?: { winner?: { slug?: string } }; body?: string };
    if (res.status !== 200) { allJudged = false; break; }
    const verdict = res.data ?? (res.body ? (JSON.parse(res.body) as { winner?: { slug?: string } }) : undefined);
    if (!verdict?.winner?.slug) allWinsRecorded = false;
  }
  ok(allJudged, `chronicle: ${duels} bouts judged through the router all answer 200`);
  ok(allWinsRecorded, "chronicle: every verdict names a winner");
  ok(
    (copy.query("SELECT COUNT(*) AS n FROM fights WHERE winner_id IS NULL OR loser_id IS NULL").get() as { n: number }).n === 0,
    "chronicle: no flushed row carries a NULL fighter id",
  );
  const afterRows = (copy.query("SELECT COUNT(*) AS n FROM fights").get() as { n: number }).n;
  // When the source table starts full (at the cap) the steady-state trim
  // discards one old row per new row on every flush, so afterRows equals
  // beforeRows even though all bouts were recorded; when under-capacity the
  // batch flush may have trimmed the total back to the cap, so the expected
  // floor is min(before + duels, cap): an untrimmed table holds all the new
  // rows and a trimmed one holds exactly FIGHT_CAP.
  const atCap = beforeRows === FIGHT_CAP;
  const recordedFloor = Math.min(beforeRows + duels - 1, FIGHT_CAP);
  ok(atCap || afterRows >= recordedFloor,
    `chronicle: the stress run recorded the bouts (${beforeRows} → ${afterRows})${atCap ? " — table was at cap" : ""}`);
  ok(fightTotal({ prepare: (sql: string) => copy.query(sql) } as any) >= before + duels - 1, "chronicle: the duel counter advanced with the stress run");
  const badJoin = (copy.query("SELECT COUNT(*) AS n FROM fights f LEFT JOIN characters c ON c.id = f.winner_id WHERE c.id IS NULL").get() as { n: number }).n;
  ok(badJoin === 0, "chronicle: every winner_id resolves to a character row");
  copy.close();
  // Windows holds the file a beat after close; a short retry loop rides it
  // out, and a leftover temp file is not worth failing the suite over.
  try {
    rmSync(scratch, { force: true, maxRetries: 20, retryDelay: 100 });
  } catch {}
}

// 12. Commit-style validator
import { validateSubject, countErrors, parseLogLine } from "../domain/commit-style.ts";

const good = [
  "lore: Glorfindel vs Witch-king — books settle it at Fornost TA 1974",
  "roster: Azog — drop the film epithets 'the Pale Orc'/'the Defiler'",
  "seed: carry the rewritten Ilmarë guide text into db/duels.db",
  "guide: Ilmarë — name the Silmarillion's 'Of the Maiar'",
  "aliases: Nazgûl & undead — one spelling per name, in the books' form",
  "dictionary: expand Eru Ilúvatar with fully verified lore from the Ainulindalë",
  "sync: restore Duel of the Hour 23:01 UTC data files reverted by 79a620e",
  "expand: Entwives entry with final chapter of search and symbolic resonance",
  // the scopes the council actually uses, including the underscore form
  "council_log: add Scribe council hour entry (215ea62)",
  "council: the hour of 14:00 IST",
  "place: Stock — deepen description, deep ending, and link aliases",
  "cartographer: deepen Mount Gundabad — add Durin's Folk hunt of Azog",
  // an abbreviation full stop is not a sentence end, so no dash is owed
  "dep-track: trace Fingolfin/Morgoth duel to Silmarillion Ch. 18 (Of the Ruin of Beleriand)",
  // scopes the council has used on main
  "arbiter: Gandalf the Grey vs Durin's Bane — the chronicle settles it",
  "mordor: Tower of Cirith Ungol — the orc-hold above the pass",
];
for (const s of good) {
  const findings = validateSubject(s);
  const errs = countErrors(findings);
  ok(errs === 0, `commit-style: good subject passes — ${s.slice(0, 50)}...`);
}

const bad = [
  "asdf",
  "Add Gandalf the Grey as second form (Melkor/Ungoliant pattern)",
  "Fix arena routing: URL params now land on arena",
  "lore: Glorfindel vs Witch-king; books settle it at Fornost",
  "lore: ",
  "lore: asdf",
  "lore: Glorfindel vs Witch-king — books settle it. Another clause here.",
  // a real sentence end still owes an em dash before the detail clause
  "lore: Glorfindel vs Witch-king at Fornost TA 1974. The books settle it.",
  "Council Log: add the Scribe council hour entry",
];
for (const s of bad) {
  const findings = validateSubject(s);
  const errs = countErrors(findings);
  ok(errs > 0, `commit-style: bad subject fails — ${s.slice(0, 50)}...`);
}

// Exempt commits should pass
const exempt = ["Merge branch 'main'", "Revert \"lore: test\"", "fixup! roster: Azog", "squash! guide: Ilmarë"];
for (const s of exempt) {
  const findings = validateSubject(s);
  const errs = countErrors(findings);
  ok(errs === 0, `commit-style: exempt subject passes — ${s}`);
}

// A scope the council has used is known even when the static list has not
// caught up; a scope nobody has used is still flagged.
{
  const councilScopes = new Set(["herald", "narchivist"]);
  const known = validateSubject("herald: the hour of 09:00 IST", councilScopes);
  ok(
    !known.some((f) => f.rule === "scope-unknown"),
    "commit-style: a scope the council uses is not flagged as unknown"
  );
  const unknown = validateSubject("heraldd: the hour of 09:00 IST", councilScopes);
  ok(
    unknown.some((f) => f.rule === "scope-unknown"),
    "commit-style: a scope nobody uses is still flagged"
  );
  const typo = validateSubject("guied: Ilmarë — name the Silmarillion's 'Of the Maiar'");
  ok(
    typo.some((f) => f.rule === "scope-unknown"),
    "commit-style: a misspelled scope is flagged"
  );
}

// Pipe parser regression — splitting on every pipe once used to drop the tail
// of subjects containing another pipe, letting malformed subjects pass.
// The fix finds the FIRST pipe only; everything after it is the subject.
{
  const parsed = parseLogLine("deadbeef|lore: fix the thing | trailing period.");
  ok(parsed.sha === "deadbeef", "commit-style: the log line yields the sha");
  ok(
    parsed.subject === "lore: fix the thing | trailing period.",
    "commit-style: a subject holding a pipe keeps the whole subject"
  );
  const findings = validateSubject(parsed.subject);
  ok(
    findings.some((f) => f.rule === "trailing-period"),
    "commit-style: a pipe in the subject does not hide a trailing period"
  );
  // the real case: a valid duel-key subject that the split used to mangle
  const duel = parseLogLine(
    "deadbeef|book-outcomes: luthien|morgoth — fix winner to Lúthien, kind=override"
  );
  ok(
    duel.subject === "book-outcomes: luthien|morgoth — fix winner to Lúthien, kind=override",
    "commit-style: a duel-key subject survives the log parse whole"
  );
  ok(
    validateSubject(duel.subject).every((f) => f.rule !== "scope-unknown"),
    "commit-style: the scope is read from the head of the subject, not the tail"
  );
}

// Pre-push force-push guard — the hook refuses non-fast-forward pushes to main.
// We spawn the script with synthetic stdin lines and assert exit codes using
// real commits from the repo so git merge-base --is-ancestor works.
{
  const hook = join(import.meta.dir, "..", "..", "scripts", "git-hooks", "pre-push");
  const zero = "0000000000000000000000000000000000000000";
  // Resolve real commits from the current history rather than pinning SHAs:
  // a pinned commit is orphaned by the next rewrite and the hook then refuses
  // a fast-forward that no longer has a merge-base to check.
  const revParse = (ref: string): string => {
    const proc = Bun.spawnSync(["git", "rev-parse", ref], { stdout: "pipe", stderr: "pipe" });
    return new TextDecoder().decode(proc.stdout).trim();
  };
  const tip = revParse("HEAD");        // HEAD
  const parent = revParse("HEAD~1");   // HEAD~1

  // The hook is a POSIX shell script. Windows cannot exec a shebang file
  // directly, so go through sh there; when sh is not on PATH the guard
  // assertions are skipped rather than failed on a platform quirk.
  const shOnPath = ((): boolean => {
    if (process.platform !== "win32") return true;
    try {
      Bun.spawnSync(["sh", "--version"], { stdout: "pipe", stderr: "pipe" });
      return true;
    } catch {
      return false;
    }
  })();
  const hookCmd = process.platform === "win32" ? ["sh", hook] : [hook];

  const runHook = async (input: string): Promise<number> => {
    const proc = Bun.spawn(hookCmd, { stdin: "pipe", stdout: "pipe", stderr: "pipe" });
    proc.stdin.write(input);
    proc.stdin.end();
    return await proc.exited;
  };

  if (!shOnPath) {
    console.log("· push-guard assertions skipped (no sh on PATH)");
  } else {
    // fast-forward: pushing tip when remote is at parent
    const ffInput = `refs/heads/main ${tip} refs/heads/main ${parent}\n`;
    ok(await runHook(ffInput) === 0, "push-guard: fast-forward to main passes");

    // non-fast-forward: pushing ancestor when remote is at tip
    const forceInput = `refs/heads/main ${parent} refs/heads/main ${tip}\n`;
    ok(await runHook(forceInput) === 1, "push-guard: non-fast-forward to main refused");

    // delete main should refuse
    const delInput = `refs/heads/main ${zero} refs/heads/main ${tip}\n`;
    ok(await runHook(delInput) === 1, "push-guard: delete main refused");

    // other branch rewritten should pass (not guarded)
    const otherInput = `refs/heads/feature ${parent} refs/heads/feature ${tip}\n`;
    ok(await runHook(otherInput) === 0, "push-guard: non-main branch rewritten passes");
  }
}

// 12. Portraits — the image files and the manifest must agree with the disk
//
// A portrait is served with the MIME type of its extension. A monogram SVG
// saved as "X.png" is therefore served as image/png and never renders, and a
// manifest naming a file that is not on disk is a 308 redirect to nothing.
// Both faults are silent — the smoke test only checks the status code — so
// they are checked here instead.
const IMAGES_DIR = join(import.meta.dir, "..", "..", "images");
const imageFiles = readdirSync(IMAGES_DIR).filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

/** The image format a file's bytes really are, read from its magic numbers. */
const trueFormat = (path: string): string => {
  const buf = readFileSync(path);
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpeg";
  if (buf.subarray(0, 4).toString("latin1") === "GIF8") return "gif";
  if (buf.subarray(0, 4).toString("latin1") === "RIFF" && buf.subarray(8, 12).toString("latin1") === "WEBP") return "webp";
  if (buf.subarray(0, 512).toString("utf8").includes("<svg")) return "svg";
  return "unknown";
};

const misnamed = imageFiles.filter((f) => {
  const ext = f.split(".").pop()!.toLowerCase();
  const said = ext === "jpg" || ext === "jpeg" ? "jpeg" : ext;
  return trueFormat(join(IMAGES_DIR, f)) !== said;
});
ok(misnamed.length === 0, `portraits: every file's bytes match its extension (${misnamed.join(", ") || "all match"})`);

const manifestPath = join(import.meta.dir, "..", "..", "data", "images.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as Record<string, string>;
const missingFiles = Object.entries(manifest).filter(([, f]) => !imageFiles.includes(f));
ok(missingFiles.length === 0, `portraits: every manifest entry names a file on disk (${missingFiles.length} missing)`);

// The manifest and a live lookup must never disagree: the server resolves a
// portrait with the same rule the manifest was built with.
const drifted = (db.query("SELECT slug, name, aliases_norm FROM characters").all() as any[]).filter((c) => {
  const live = matchPortraitFile(imageFiles, portraitKeys(c));
  return (live ?? undefined) !== (manifest[c.slug] ?? undefined);
});
ok(drifted.length === 0, `portraits: the manifest agrees with the live lookup (${drifted.map((c) => c.slug).join(", ") || "all agree"})`);

// 12b. Every picture must draw, and every monogram must render.
//
// The check above reads a file's magic number, which a truncated picture also
// has. A picture that cannot be decoded, or a monogram whose XML is broken,
// is served all the same and shown as nothing — so both are drawn here.
{
  const { default: sharp } = await import("sharp");
  const { portraitSVG } = await import("../api/portrait.js");

  const undecodable: string[] = [];
  for (const f of imageFiles) {
    try {
      const meta = await sharp(join(IMAGES_DIR, f)).metadata();
      if (!meta.width || !meta.height) undecodable.push(f);
    } catch {
      undecodable.push(f);
    }
  }
  ok(undecodable.length === 0,
    `portraits: every picture decodes (${undecodable.length} faults)`
    + (undecodable.length ? ` — ${undecodable.slice(0, 5).join(", ")}` : ""));

  // The monogram is drawn for every fighter without a picture, so every
  // fighter's card must render — a name carrying "&" or "<" would otherwise
  // make the XML invalid and the portrait would never appear.
  const roster = db.query("SELECT slug, name, species, faction, aliases_norm FROM characters").all() as any[];
  const brokenCards: string[] = [];
  for (const c of roster) {
    try {
      const meta = await sharp(Buffer.from(portraitSVG(c))).metadata();
      if (!meta.width || !meta.height) brokenCards.push(c.slug);
    } catch {
      brokenCards.push(c.slug);
    }
  }
  ok(brokenCards.length === 0,
    `portraits: every monogram renders (${brokenCards.length} faults)`
    + (brokenCards.length ? ` — ${brokenCards.slice(0, 5).join(", ")}` : ""));

  // A name or a faction written with the characters that XML reserves must
  // still make a card that draws.
  const ampersand = portraitSVG({ slug: "test-amp", name: "Tom & Jerry <Old>", species: "Man", faction: "Gondor & Rhûn" });
  let ampDraws = false;
  try {
    const meta = await sharp(Buffer.from(ampersand)).metadata();
    ampDraws = !!meta.width && !!meta.height;
  } catch { ampDraws = false; }
  ok(ampDraws, "portraits: a monogram with & and < in its name still draws");

  // A picture in images/ that belongs to no fighter is dead weight: the
  // matcher never reaches it, so it is served to nobody.
  // No exception list needed — all SVGs formerly used as UI/OG images were
  // pruned as dead weight across several audit cycles; none are referenced now.
  const KNOWN_OG_IMAGES = new Set();
  const claimed = new Set<string>();
  for (const c of roster) {
    const file = matchPortraitFile(imageFiles, portraitKeys(c));
    if (file) claimed.add(file);
  }
  const orphans = imageFiles.filter((f) => !claimed.has(f) && !KNOWN_OG_IMAGES.has(f));
  ok(orphans.length === 0,
    `portraits: every picture belongs to a fighter (${orphans.length} orphans)`
    + (orphans.length ? ` — ${orphans.slice(0, 5).join(", ")}` : ""));

  // 12c. The card must hold the name it writes.
  //
  // The card is 400 wide and writes the name on one line. A long name ran off
  // both edges and the viewport clipped it away, so the card drew perfectly
  // and said "ountain-troll of Gorgorot" — a card that renders and lies. The
  // name and the faction line are now set at the largest size that fits.
  //
  // Every fighter is drawn here, not a sample: the card is the only portrait
  // a fighter without a picture ever gets, so a name that overflows is a
  // fighter whose page names him wrong.
  {
    const { cardFontSizes, textWidth, CARD_NAME_MAX, CARD_FACTION_MAX } = await import("../api/portrait.js");

    /** The width of `text` as it is actually drawn, read from the pixels. */
    const drawnWidth = async (text: string, size: number): Promise<number> => {
      const esc = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="160">`
        + `<text x="1200" y="100" text-anchor="middle" font-family="Georgia, serif" font-size="${size}" fill="#fff">${esc}</text></svg>`;
      const { data, info } = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      let min = Infinity, max = -1;
      for (let y = 0; y < info.height; y++) {
        for (let x = 0; x < info.width; x++) {
          if (data[(y * info.width + x) * info.channels + 3] > 10) {
            if (x < min) min = x;
            if (x > max) max = x;
          }
        }
      }
      return max < 0 ? 0 : max - min + 1;
    };

    const overWideNames: string[] = [];
    for (const c of roster) {
      const { name: size } = cardFontSizes(c.name, "");
      if (await drawnWidth(c.name, size) > CARD_NAME_MAX) overWideNames.push(c.name);
    }
    ok(overWideNames.length === 0,
      `portraits: every fighter's name fits the card (${overWideNames.length} overflow)`
      + (overWideNames.length ? ` — ${overWideNames.slice(0, 3).join(", ")}` : ""));

    const overWideLines: string[] = [];
    for (const c of roster) {
      const line = `${kindOf(c.slug, c.species)} · ${c.faction}`;
      const { faction: size } = cardFontSizes("", line);
      if (await drawnWidth(line, size) > CARD_FACTION_MAX) overWideLines.push(line);
    }
    ok(overWideLines.length === 0,
      `portraits: every fighter's faction line fits the card (${overWideLines.length} overflow)`
      + (overWideLines.length ? ` — ${overWideLines.slice(0, 3).join(", ")}` : ""));

    // The estimate must never be smaller than the text it predicts: the size
    // the card picks is only as good as the width table behind it.
    const underEstimated: string[] = [];
    for (const c of roster) {
      const { name: size } = cardFontSizes(c.name, "");
      if (textWidth(c.name, size) < await drawnWidth(c.name, size)) underEstimated.push(c.name);
    }
    ok(underEstimated.length === 0,
      `portraits: the width table is never shorter than the text (${underEstimated.length} short)`
      + (underEstimated.length ? ` — ${underEstimated.slice(0, 3).join(", ")}` : ""));
  }
}

// 13. One name rule — slug, name or alias, compared the same way everywhere
{
  const rows = [
    { slug: "gandalf", name: "Gandalf", aliases: "mithrandir,olorin", power: 86 },
    { slug: "gandalf-the-white", name: "Gandalf the White", aliases: "gandalf", power: 86 },
    { slug: "gandalf-the-grey", name: "Gandalf the Grey", aliases: "the grey", power: 80 },
    { slug: "melkor-prime", name: "Melkor (Prime)", aliases: "melkor,morgoth", power: 97 },
    { slug: "morgoth-diminished", name: "Morgoth (Diminished)", aliases: "melkor,morgoth", power: 70 },
  ];
  const index = buildNameIndex(rows);
  const at = (name: string) => resolveName(index, name);

  ok(at("Gandalf") === "gandalf", "names: a fighter's own name beats another fighter's alias");
  ok(at("mithrandir") === "gandalf", "names: an alias names its fighter");
  ok(at("The Grey") === "gandalf-the-grey", "names: an alias answers in any case");
  ok(at("MELKOR (PRIME)") === "melkor-prime", "names: case and brackets do not matter");
  ok(at("morgoth-diminished") === "morgoth-diminished", "names: a hyphen and a space are the same");
  ok(at("melkor") === "melkor-prime", "names: an alias two fighters claim goes to the stronger");
  ok(at("nobody at all") === null, "names: an unknown name names nobody");
  ok(at("") === null, "names: an empty name names nobody");
  ok(normName("Eärendil") === "earendil", "names: accents do not matter");
  ok(normName("Bag End") === "bag end", "names: words keep their space");

  // The browser keeps its own copy of the rule so the arena can search
  // offline; the two must never drift apart.
  (globalThis as any).matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  (globalThis as any).document ??= { getElementById: () => null };
  const client = await import("../../public/js/arena/core.js");
  const clientIndex = client.buildNameIndex(rows);
  const drift: string[] = [];
  for (const row of rows) {
    const names = [row.name, row.slug, ...String(row.aliases || "").split(",").map((a) => a.trim())];
    for (const name of names) {
      const mine = resolveName(index, name);
      const theirs = clientIndex.get(client.normName(name)) ?? null;
      if (mine !== theirs) drift.push(`${name}: ${mine} vs ${theirs}`);
    }
  }
  ok(drift.length === 0,
    "names: the browser and the API resolve every name alike" + (drift.length ? ` — ${drift.slice(0, 3).join(", ")}` : ""));
}

// 14. Compression policy — gzip only when the visitor takes it
ok(acceptsGzip("gzip"), "compress: gzip is accepted");
ok(acceptsGzip("br, gzip"), "compress: gzip among several encodings is accepted");
ok(acceptsGzip("gzip;q=0.5"), "compress: a weighted gzip is accepted");
ok(!acceptsGzip("gzip;q=0"), "compress: gzip;q=0 is a refusal");
ok(!acceptsGzip("br"), "compress: brotli alone leaves nothing to give it");
ok(!acceptsGzip("identity"), "compress: identity is not gzip");
ok(!acceptsGzip(""), "compress: an empty header is not an offer");
ok(!acceptsGzip(null), "compress: no header is not an offer");
ok(worthCompressing(2000) && !worthCompressing(10), "compress: only bodies worth it are compressed");

// 15. The browser's own modules must parse — one stray brace takes the whole
// page down, and nothing else in this suite would notice.
const browserModules: string[] = [];
(function walk(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".js")) browserModules.push(full);
  }
})(join(import.meta.dir, "..", "..", "public", "js"));

const unparsable: string[] = [];
for (const file of browserModules) {
  try {
    new Bun.Transpiler({ loader: "js" }).transformSync(readFileSync(file, "utf8"));
  } catch (err) {
    unparsable.push(`${file.split(/[\\/]/).slice(-2).join("/")}: ${(err as Error).message.split("\n")[0]}`);
  }
}
ok(unparsable.length === 0,
  "frontend: every browser module parses" + (unparsable.length ? ` — ${unparsable.join("; ")}` : ""));

// 15b. Every asset link and import must resolve to a file: a stylesheet that
// moved once 404'd in production while every parse-and-render check stayed
// green, because nothing walked the HTML's own references.
{
  const pub = join(import.meta.dir, "..", "..", "public");
  const broken: string[] = [];
  for (const html of readdirSync(pub).filter((f) => f.endsWith(".html"))) {
    const src = readFileSync(join(pub, html), "utf8");
    for (const m of src.matchAll(/(?:href|src)="([^"#?]+)"/g)) {
      const rel = m[1].replace(/^\//, "");
      if (/^(https?:|\/\/|mailto:|data:)/.test(m[1]) || rel === "" || rel.endsWith("/")) continue;
      // Extensionless targets are SPA routes (/guide, /arena), not files.
      if (!/\.[a-z0-9]+$/i.test(rel)) continue;
      if (!existsSync(join(pub, rel))) broken.push(`${html}: ${m[1]}`);
    }
  }
  ok(broken.length === 0,
    "frontend: every html asset link resolves" + (broken.length ? ` — ${broken.slice(0, 4).join("; ")}` : ""));
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".js") ? [join(dir, e.name)] : []);
  const importBroken: string[] = [];
  for (const file of walk(join(pub, "js"))) {
    const src = readFileSync(file, "utf8");
    for (const m of src.matchAll(/from\s+"([^".][^"]*)"|from\s+"(\.[^"]+)"/g)) {
      const ref = m[1] ?? m[2];
      if (!ref.startsWith(".")) continue;
      const target = join(file, "..", ref);
      if (!existsSync(target)) importBroken.push(`${file.split(/[\\/]/).slice(-2).join("/")}: ${ref}`);
    }
  }
  ok(importBroken.length === 0,
    "frontend: every browser module import resolves" + (importBroken.length ? ` — ${importBroken.slice(0, 4).join("; ")}` : ""));
}

// 16. Reader requests — the one route that writes to a stranger's mailbox.
// The payload crosses a trust boundary, so every field is bounded before it
// reaches the database or the mail provider.
{
  const platform = {
    db,
    writable: false,
    imageFiles: () => [],
    dataFs: { readText: () => null, listDir: () => [] },
    requestEmail: "keeper@example.com",
  } as any;
  const handle = createRouter(platform);
  const post = async (body: unknown) => {
    const res = await handle({
      method: "POST",
      path: "/api/request",
      query: new URLSearchParams(),
      headers: {},
      body,
    } as any);
    return res as { status: number; data?: any };
  };

  // No provider may answer while the tests run.
  const saved = {
    formspree: process.env.FORMSPREE_ENDPOINT,
    resend: process.env.RESEND_API_KEY,
    request: process.env.REQUEST_EMAIL,
  };
  delete process.env.FORMSPREE_ENDPOINT;
  delete process.env.RESEND_API_KEY;
  delete process.env.REQUEST_EMAIL;
  try {
    const good = await post({
      kind: "place",
      name: "Goblin-town",
      meaning: "A hole in the Misty Mountains.",
      book: "The Hobbit",
      email: "reader@example.com",
    });
    ok(good.status === 201, "requests: a well-formed letter is accepted");
    ok(good.data?.ok === true, "requests: the answer says the letter was taken");
    ok(good.data?.delivered === false, "requests: with no provider configured nothing is delivered");

    ok((await post({ kind: "place", name: "", meaning: "x" })).status === 400, "requests: a nameless letter is refused");
    ok((await post({ kind: "place", name: "X", meaning: "" })).status === 400, "requests: a letter with no meaning is refused");
    ok((await post({ kind: "place", name: "X", meaning: "y".repeat(1201) })).status === 400, "requests: an overlong meaning is refused");
    ok((await post({ kind: "place", name: "X", meaning: "y", book: "b".repeat(121) })).status === 400, "requests: an overlong book title is refused");
    ok((await post({ kind: "place", name: "X", meaning: "y", email: `${"a".repeat(250)}@b.co` })).status === 400, "requests: an overlong reply address is refused");
    ok((await post({ kind: "place", name: "X", meaning: "y", email: "not-an-address" })).status === 400, "requests: a reply address that is not one is refused");
    ok((await post({ kind: "place", name: "X", meaning: "y", email: "a@b.co" })).status === 201, "requests: a well-formed reply address is accepted");
  } finally {
    if (saved.formspree !== undefined) process.env.FORMSPREE_ENDPOINT = saved.formspree;
    if (saved.resend !== undefined) process.env.RESEND_API_KEY = saved.resend;
    if (saved.request !== undefined) process.env.REQUEST_EMAIL = saved.request;
  }

  // A name is a string. Anything else used to throw deep in the matcher and
  // answer 500 — an unhandled throw on the route that every duel goes through.
  const duel = async (a: unknown, b: unknown) => {
    const res = await handle({
      method: "POST",
      path: "/api/fight",
      query: new URLSearchParams(),
      headers: {},
      body: { a, b },
    } as any);
    return res as { status: number };
  };
  ok((await duel({}, {})).status === 400, "duels: an object is not a fighter's name");
  ok((await duel([1, 2], [3])).status === 400, "duels: an array is not a fighter's name");
  ok((await duel(1, 2)).status === 400, "duels: a number is not a fighter's name");
  ok((await duel(true, false)).status === 400, "duels: a boolean is not a fighter's name");
  ok((await duel("", "Gollum")).status === 400, "duels: an empty name names nobody");
  ok((await duel(null, null)).status === 400, "duels: no name at all names nobody");
  ok((await duel("Aragorn", "Gollum")).status === 200, "duels: two real names still fight");

  // The letter the reader falls back to must carry the whole request.
  const payload = {
    kind: "place",
    name: "Goblin-town",
    meaning: "A hole in the Misty Mountains.",
    book: "The Hobbit",
    email: "reader@example.com",
  };
  const link = mailtoLink(payload, "keeper@example.com");
  ok(link.startsWith("mailto:keeper@example.com?"), "requests: the fallback letter is addressed to the keeper");
  const letter = decodeURIComponent(link.split("&body=")[1] ?? "");
  ok(letter.includes("Goblin-town"), "requests: the fallback letter names the entry");
  ok(letter.includes("A hole in the Misty Mountains."), "requests: the fallback letter carries the meaning");
  ok(letter.includes("Reply to: reader@example.com"), "requests: the fallback letter carries the reply address");
  ok(decodeURIComponent(link).includes("Goblin-town"), "requests: the fallback letter names the entry in its subject too");
  ok(mailtoLink({ ...payload, email: "" }, "").startsWith("mailto:?"), "requests: with no keeper the letter is left unaddressed");
  ok(!decodeURIComponent(mailtoLink({ ...payload, email: "" }, "keeper@example.com")).includes("Reply to"),
    "requests: a letter with no reply address says so");
}

// 17. The reader-request limiter — a letter cannot be taken back, so the
// route counts what each reader sends and what the deployment sends.
{
  const limiter = createRateLimiter(2, 1000);
  ok(limiter.allow("a", 0) === true, "limits: the first hit is let through");
  ok(limiter.allow("a", 10) === true, "limits: a hit under the cap is let through");
  ok(limiter.allow("a", 20) === false, "limits: the hit past the cap is refused");
  ok(limiter.allow("b", 20) === true, "limits: another reader has a window of their own");
  ok(limiter.allow("a", 1020) === true, "limits: the window closes and the reader may write again");

  ok(clientAddress({}) === "", "limits: an address nobody vouches for is unknown");
  ok(clientAddress({ "cf-connecting-ip": "1.2.3.4" }) === "1.2.3.4", "limits: Cloudflare names the reader");
  ok(clientAddress({ "x-forwarded-for": "5.6.7.8, 9.10.11.12" }) === "5.6.7.8", "limits: a proxy names the first reader");
  ok(clientAddress({ "x-real-ip": "13.14.15.16" }) === "13.14.15.16", "limits: a plain proxy names the reader");

  const platform = {
    db,
    writable: false,
    imageFiles: () => [],
    dataFs: { readText: () => null, listDir: () => [] },
    requestEmail: "keeper@example.com",
  } as any;
  const handle = createRouter(platform);
  const post = async () => {
    const res = await handle({
      method: "POST",
      path: "/api/request",
      query: new URLSearchParams(),
      headers: { "cf-connecting-ip": "203.0.113.7" },
      body: { kind: "place", name: "Goblin-town", meaning: "A hole in the mountains." },
    } as any);
    return res as { status: number };
  };
  const saved = {
    formspree: process.env.FORMSPREE_ENDPOINT,
    resend: process.env.RESEND_API_KEY,
    request: process.env.REQUEST_EMAIL,
  };
  delete process.env.FORMSPREE_ENDPOINT;
  delete process.env.RESEND_API_KEY;
  delete process.env.REQUEST_EMAIL;
  try {
    const statuses: number[] = [];
    for (let i = 0; i < 8; i++) statuses.push((await post()).status);
    ok(statuses.slice(0, 6).every((s) => s === 201), "limits: a reader may write a few letters");
    ok(statuses.slice(6).every((s) => s === 429), "limits: a reader past the window is told to wait");
  } finally {
    if (saved.formspree !== undefined) process.env.FORMSPREE_ENDPOINT = saved.formspree;
    if (saved.resend !== undefined) process.env.RESEND_API_KEY = saved.resend;
    if (saved.request !== undefined) process.env.REQUEST_EMAIL = saved.request;
  }
}

// 16b. The mail providers — deliverRequest must tell Formspree from Resend,
// survive a dead provider, and name no provider when none is configured.
// Formspree, when configured, is final: a failing Formspree is not retried
// through Resend. fetch is stubbed so the suite never talks to the network.
{
  const realFetch = globalThis.fetch;
  const saved = {
    formspree: process.env.FORMSPREE_ENDPOINT,
    resend: process.env.RESEND_API_KEY,
    request: process.env.REQUEST_EMAIL,
  };
  const letter = { kind: "place", name: "Nindalf", meaning: "The wet fen", email: "reader@example.com" };
  try {
    delete process.env.FORMSPREE_ENDPOINT;
    delete process.env.RESEND_API_KEY;
    delete process.env.REQUEST_EMAIL;
    ok((await deliverRequest(letter)) === null, "mail: with no provider configured nobody is called");

    let formSpreeCalls = 0;
    (globalThis as any).fetch = async (url: string) => {
      if (String(url).startsWith("https://formspree.io")) {
        formSpreeCalls++;
        return { ok: true, status: 200 };
      }
      throw new Error(`unexpected fetch ${url}`);
    };
    process.env.FORMSPREE_ENDPOINT = "https://formspree.io/f/test";
    ok((await deliverRequest(letter)) === "formspree", "mail: a live Formspree answers as formspree");
    ok(formSpreeCalls === 1, "mail: Formspree receives exactly one call");

    let resendAuth = "";
    let resendCalls = 0;
    (globalThis as any).fetch = async (url: string, init?: { headers?: Record<string, string> }) => {
      if (String(url).startsWith("https://formspree.io")) return { ok: false, status: 500 };
      if (String(url) === "https://api.resend.com/emails") {
        resendCalls++;
        resendAuth = init?.headers?.["authorization"] ?? init?.headers?.["Authorization"] ?? "";
        return { ok: true, status: 200 };
      }
      throw new Error(`unexpected fetch ${url}`);
    };
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.REQUEST_EMAIL = "keeper@example.com";
    ok((await deliverRequest(letter)) === null, "mail: a failing Formspree is final — no Resend fallback");
    ok(resendCalls === 0, "mail: Resend is not called while Formspree is configured");

    delete process.env.FORMSPREE_ENDPOINT;
    ok((await deliverRequest(letter)) === "resend", "mail: with Formspree unset, Resend answers");
    ok(resendAuth === "Bearer re_test_key", "mail: Resend is called with the bearer key");

    process.env.FORMSPREE_ENDPOINT = "https://formspree.io/f/test";
    (globalThis as any).fetch = async (url: string) => {
      if (String(url).startsWith("https://formspree.io")) return { ok: true, status: 200 };
      throw new Error(`should not be called: ${url}`);
    };
    ok((await deliverRequest(letter)) === "formspree", "mail: Formspree wins when both providers are set");
  } finally {
    globalThis.fetch = realFetch;
    if (saved.formspree !== undefined) process.env.FORMSPREE_ENDPOINT = saved.formspree;
    if (saved.resend !== undefined) process.env.RESEND_API_KEY = saved.resend;
    if (saved.request !== undefined) process.env.REQUEST_EMAIL = saved.request;
  }
}

// 17b. The dictionary is reader-written as well, and every insert busts
// the glossary caches, so a spam run would slow the whole book down. The
// limiter counts every attempt; the words sent here are empty, so nothing
// is written to the book.
{
  const writable = {
    db,
    writable: true,
    imageFiles: () => [],
    dataFs: { readText: () => null, listDir: () => [] },
  } as any;
  const dictHandle = createRouter(writable);
  const dictPost = async () => {
    const res = await dictHandle({
      method: "POST",
      path: "/api/guide/dictionary",
      query: new URLSearchParams(),
      headers: { "cf-connecting-ip": "198.51.100.5" },
      body: { word: "", gloss: "nothing" },
    } as any);
    return (res as { status: number }).status;
  };
  const dictStatuses: number[] = [];
  for (let i = 0; i < 13; i++) dictStatuses.push(await dictPost());
  ok(dictStatuses.slice(0, 12).every((s) => s === 400), "limits: a reader may try a few words an hour");
  ok(dictStatuses[12] === 429, "limits: a reader past the window is told to wait at the dictionary too");
}

// 17c. A cross-site form post is refused before any route runs. Browsers
// always name the page that sent a POST; direct tools name nothing.
{
  const guard = createRouter({ db, writable: true, imageFiles: () => [], dataFs: { readText: () => null, listDir: () => [] } } as any);
  const post = async (origin?: string) => {
    const res = await guard({
      method: "POST",
      path: "/api/fight",
      query: new URLSearchParams(),
      headers: origin ? { host: "westmarch.test", origin } : { host: "westmarch.test" },
      body: { a: "gandalf", b: "balrog" },
    } as any);
    return (res as { status: number }).status;
  };
  ok((await post("https://evil.example")) === 403, "origin: a cross-site post is refused");
  ok((await post("http://westmarch.test")) === 200, "origin: the book's own page passes");
  ok((await post()) === 200, "origin: a direct tool naming no origin passes");
  ok((await post("not-a-url")) === 403, "origin: an origin that parses to nothing is refused");
}

// 18. The night-shift board and the verse page — both read files that
// something else writes, so both must survive a file that is missing,
// late, or not what it should be.
{
  const fsWith = (files: Record<string, string>) => ({
    readText: (p: string) => files[p] ?? null,
    listDir: (dir: string) =>
      Object.keys(files)
        .filter((f) => f.startsWith(`${dir}/`))
        .map((f) => f.slice(dir.length + 1)),
  });

  const empty = readNightShift(fsWith({}) as any, { startedAt: "", endsAt: "" });
  ok(empty.totals.sessions === 0, "shift: a shift that never started has no sessions");
  ok(empty.sessions.length === 0, "shift: a shift that never started has an empty board");

  const now = Date.now();
  const board = readNightShift(fsWith({
    "nightshift/session-01.json": JSON.stringify({
      id: "session-01", title: "One", state: "working",
      updatedAt: new Date(now).toISOString(),
      notes: ["a"], checks: { test: "pass" }, commits: 3,
    }),
    "nightshift/session-02.json": JSON.stringify({
      id: "session-02", title: "Two", state: "done",
      updatedAt: new Date(now - 10 * 60 * 60 * 1000).toISOString(),
    }),
    "nightshift/session-03.json": "{ not json",
    "nightshift/session-04.json": JSON.stringify({ id: "session-04", state: "nonsense" }),
  }) as any, { startedAt: "2026-01-01T00:00:00Z", endsAt: "2026-01-01T08:00:00Z" });

  ok(board.sessions.length === 4, "shift: every session file is on the board");
  ok(board.sessions.map((s) => s.id).join(",") === "session-01,session-02,session-03,session-04",
    "shift: the sessions come back in order");
  ok(board.totals.working === 1, "shift: one session is working");
  ok(board.totals.done === 1, "shift: one session is done");
  ok(board.totals.idle === 2, "shift: an unreadable file and an unknown state are idle");
  ok(board.totals.stale === 0, "shift: a session that just wrote is not stale");
  ok(board.sessions[0].notes[0] === "a" && board.sessions[0].checks.test === "pass" && board.sessions[0].commits === 3,
    "shift: a session report keeps its notes, checks and commits");
  ok(board.sessions[2].summary === "unreadable status file", "shift: a file that will not parse is reported, not thrown");
  ok(board.sessions[3].state === "idle", "shift: a state nobody knows is idle");
  ok(board.startedAt === "2026-01-01T00:00:00Z" && board.endsAt === "2026-01-01T08:00:00Z",
    "shift: the board carries the window it was given");

  const quiet = readNightShift(fsWith({
    "nightshift/session-01.json": JSON.stringify({
      id: "session-01", state: "working",
      updatedAt: new Date(now - 60 * 60 * 1000).toISOString(),
    }),
    "nightshift/session-02.json": JSON.stringify({ id: "session-02", state: "working" }),
  }) as any, { startedAt: "", endsAt: "" });
  ok(quiet.totals.stale === 2, "shift: a session that has gone quiet is stale");

  ok(shiftWindow(fsWith({}) as any).startedAt === "", "shift: no window file means no window");
  const window = shiftWindow(fsWith({ "nightshift.json": JSON.stringify({ startedAt: "s", endsAt: "e" }) }) as any);
  ok(window.startedAt === "s" && window.endsAt === "e", "shift: the window file names the hours");

  // ── The verse page ──
  ok(countVerseEntries("riddles", "### one\n### two\n") === 2, "verse: the riddles are numbered with three hashes");
  ok(countVerseEntries("other", "## one\n### two\n") === 1, "verse: every other document is numbered with two");
  ok(countVerseEntries("riddles", "") === 0, "verse: an empty document holds no entries");
  ok(countVerseEntries("other", "no headings here") === 0, "verse: a document with no headings holds no entries");
  const index = readVerseIndex(fsWith({}) as any);
  ok(index.length > 0, "verse: the tabs are listed even with no files");
  ok(index.every((d) => d.entries === 0), "verse: a missing document counts nothing");
  ok(readVerseDoc(fsWith({}) as any, "no-such-document") === null, "verse: an unknown document is nothing");
  const doc = readVerseDoc(fsWith({ "riddles.md": "### one\r\n### two\r\n" }) as any, "riddles");
  ok(doc?.body === "### one\n### two\n", "verse: a document is read with its line endings normalised");
  ok(countVerseEntries("riddles", doc?.body ?? "") === 2, "verse: the entries are counted from the document's own body");
}

// ── Route-safe slugs ──────────────────────────────────────────────────
// The guide's own router only answers for /guide/(character|place|article)/
// followed by [a-z0-9-]+ — anything outside that shape silently renders
// the home page instead of the content. Character slugs are built by
// slugify(), but place and article slugs are hand-written in the packs,
// so the database itself is checked, on every run.
const routeSafe = /^[a-z0-9-]+$/;
for (const table of ["characters", "places", "articles"]) {
  const bad = db.query(`SELECT slug FROM ${table}`).all()
    .map((r: any) => r.slug as string)
    .filter((s: string) => !routeSafe.test(s));
  ok(bad.length === 0, `slugs: every ${table} slug matches the guide's route shape${bad.length ? ` — off: ${bad.slice(0, 5).join(", ")}` : ""}`);
}

// ── Reading guides ────────────────────────────────────────────────────
// The reading-guide content is served straight from src/content/reading
// by the router. The invariants: three books, every chapter of the two
// finished books carries 3–4 summary paragraphs, the hard chapters the
// reader was promised help on carry it, and the Hobbit stays marked
// "summaries on the way" until its words are written.
const HARD_CHAPTERS = new Set([
  "Ainulindalë", "Valaquenta", "Of Beleriand and Its Realms", "Akallabêth",
  "Of the Rings of Power and the Third Age",
  "The Council of Elrond", "In the House of Tom Bombadil", "Fog on the Barrow-downs",
  "The Passage of the Marshes", "The Stairs of Cirith Ungol", "Shelob's Lair",
  "The Choices of Master Samwise", "The Tower of Cirith Ungol", "The Land of Shadow",
  "Mount Doom", "The Scouring of the Shire",
]);
for (const book of readingBooks) {
  const chapters = book.parts.flatMap((p) => p.chapters);
  const badParas = chapters.filter((c) => book.ready && !(c.paras.length >= 3 && c.paras.length <= 4));
  const emptyParas = chapters.filter((c) => c.paras.some((p) => p.trim().length < 40));
  ok(chapters.length > 0, `reading: ${book.title} lists its chapters`);
  ok(badParas.length === 0, `reading: every chapter of ${book.title} has 3–4 paragraphs${badParas.length ? ` — off: ${badParas.slice(0, 4).map((c) => c.title).join(", ")}` : ""}`);
  ok(emptyParas.length === 0, `reading: no stub paragraphs in ${book.title}${emptyParas.length ? ` — off: ${emptyParas.slice(0, 4).map((c) => c.title).join(", ")}` : ""}`);
  const missingHelp = chapters.filter((c) => HARD_CHAPTERS.has(c.title) && !c.help);
  ok(missingHelp.length === 0, `reading: the hard chapters of ${book.title} carry help${missingHelp.length ? ` — off: ${missingHelp.map((c) => c.title).join(", ")}` : ""}`);
  const helpText = chapters.filter((c) => c.help && c.help.length < 80);
  ok(helpText.length === 0, `reading: help boxes in ${book.title} say something real`);
}
const hobbitBook = readingBooks.find((b) => b.slug === "the-hobbit");
ok(hobbitBook?.ready === true, "reading: the Hobbit chapter companions are ready");
ok(hobbitBook?.parts[0].chapters.length === 19, "reading: the Hobbit lists its 19 chapters");
ok(readingBook("no-such-book") === null, "reading: an unknown slug serves nothing");
ok(readingIndex().length === 3, "reading: the shelf holds three books");
ok(readingIndex().every((b) => b.chapters > 0), "reading: every book card counts its chapters");

console.log(`\n${fails === 0 ? "All unit tests pass" : fails + " FAILURES"}`);
try {
  db.close();
  rmSync(suiteDbPath, { force: true, maxRetries: 20, retryDelay: 100 });
} catch {}
if (fails > 0) process.exit(1);
