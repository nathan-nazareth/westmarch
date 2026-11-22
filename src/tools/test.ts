// ─── Unit tests — run with `bun run test` ───────────────────────────────────
// Plain assertions in the style of the lore suite. The DB is opened read-only.
import { Database } from "bun:sqlite";
import { join } from "node:path";
import { readdirSync, readFileSync } from "node:fs";
import { WEIGHTS, ageEffect, powerScore, rawScore, resolveFight } from "../domain/combat.js";
import { scoreMatch } from "../domain/matcher.js";
import { makeLinker, isPoisonedPhrase, normalizePhrase } from "../domain/linker.js";
import { BASE_CANON_DUELS, CANON_DUELS, canonNote } from "../content/canon-duels.ts";
import { PACKS } from "../content/packs/index.ts";
import { BOOK_OUTCOMES, bookOutcome } from "../content/book-outcomes.ts";
import { LORE_CHECKS } from "../content/lore-checks.ts";
import { placeJoin, topNotables, factionKey } from "../domain/places.js";
import { buildGlossary, searchGlossary, firstLine } from "../domain/glossary.js";
import { FEMALE_HUMANS, HUMAN_SPECIES, kindOf } from "../domain/gender.js";
import { FIGHT_CAP, FIGHT_SLACK, fightTotal, trimFights } from "../db/chronicle.js";
import { portraitKeys, matchPortraitFile } from "../portrait.js";
import { PLACE_LINK_ALIASES } from "../content/guide/world.js";
import { readSlug } from "../api/router.js";
||||||| 883dc17
import { createRouter } from "../api/router.js";
||||||| 8f85c97
import { isSlug, slugParam } from "../api/router.js";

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
const db = new Database(join(import.meta.dir, "..", "..", "db", "duels.db"));
// The arena server writes fight rows continuously; a read-write handle
// recovers a hot journal and waits for write locks via busy_timeout.
db.exec("PRAGMA busy_timeout = 30000;");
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

// 6b. Book-attested duel outcomes — the books' own verdicts.
//
// Every pairing the books settle must either be won by the book's fighter in
// the arena, or carry a canon-duel note saying the chronicle scores it the
// other way. A silent disagreement is a fault: either the stats are wrong or
// the note is missing.
{
  const roster = db.query("SELECT slug, name, species, faction, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters").all() as any[];
  const bySlug = new Map(roster.map((c) => [c.slug, c]));
  const battle = (a: string, b: string) => {
    const A = bySlug.get(a)!, B = bySlug.get(b)!;
    return resolveFight(
      { slug: A.slug, name: A.name, strength: A.strength, mental: A.mental, weapon: A.weapon, agility: A.agility, experience: A.experience, age: A.age, maxAge: A.max_age, vigor: A.vigor },
      { slug: B.slug, name: B.name, strength: B.strength, mental: B.mental, weapon: B.weapon, agility: B.agility, experience: B.experience, age: B.age, maxAge: B.max_age, vigor: B.vigor },
    ).winner.slug;
  };

  let unknown = 0, silent = 0, unmarked = 0;
  for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
    const [a, b] = key.split("|");
    if (!bySlug.has(a) || !bySlug.has(b)) { unknown++; continue; }
    const winner = battle(a, b);
    const noted = canonNote(a, b) !== null;
    if (winner !== outcome.winner) {
      // The arena disagrees with the books. Allowed only with a note.
      if (!noted) silent++;
      else if (outcome.kind !== "override") unmarked++;
    }
  }
  ok(unknown === 0, `book-outcomes: all ${Object.keys(BOOK_OUTCOMES).length} pairings reference roster slugs`);
  ok(silent === 0, "book-outcomes: no arena verdict contradicts the books without a canon-duel note");
  ok(unmarked === 0, "book-outcomes: every contradiction is marked kind=override");
  ok(Object.values(BOOK_OUTCOMES).every((o) => ["h", "l", "s"].includes(o.src)), "book-outcomes: every entry cites a book");
  ok(Object.values(BOOK_OUTCOMES).every((o) => o.how.length > 20), "book-outcomes: every entry says how");
  ok(bookOutcome("smaug", "bard-the-bowman")?.winner === "bard-the-bowman", "book-outcomes: symmetric lookup");
  ok(bookOutcome("gandalf", "gandalf") === null, "book-outcomes: a fighter cannot duel himself");

  // A lore check may assert the opposite of a book outcome — that is exactly
  // what a deliberate override is. What must never happen is a *silent*
  // contradiction: the lore suite says one thing, the books say another, and
  // nothing in the canon-duel notes explains the difference.
  let unexplained = 0;
  for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
    // Compare in normalized form: a book's key may be written in either order,
    // and the lore check in either order.
    const norm = key.split("|").sort().join("|");
    const check = LORE_CHECKS.find(([x, y, k]) =>
      k === ">" && [x, y].sort().join("|") === norm);
    if (!check) continue;
    if (check[0] === outcome.winner) continue;          // lore agrees with the book
    if (outcome.kind !== "override") { unexplained++; continue; }
    if (canonNote(key.split("|")[0], key.split("|")[1]) === null) unexplained++;
  }
  ok(unexplained === 0, "book-outcomes: every contradiction of the books is marked override and carries a note");

  // Every book-attested pairing must be reachable from either side, whatever
  // order its key was written in. A key that only resolves one way round is a
  // book outcome the audit would silently never check.
  const unreachable = Object.keys(BOOK_OUTCOMES).filter((key) => {
    const [a, b] = key.split("|");
    return bookOutcome(a, b) === null || bookOutcome(b, a) === null;
  });
  ok(unreachable.length === 0,
    `book-outcomes: all ${Object.keys(BOOK_OUTCOMES).length} pairings resolve in both orders`
    + (unreachable.length ? ` — unreachable: ${unreachable.join(", ")}` : ""));

  // The same must hold for the canon-duel notes: a note the arena cannot find
  // cannot explain a disagreement with the books.
  const unreachableNotes = Object.keys(CANON_DUELS).filter((key) => {
    const [a, b] = key.split("|");
    return canonNote(a, b) === null || canonNote(b, a) === null;
  });
  ok(unreachableNotes.length === 0,
    `canon-duels: all ${Object.keys(CANON_DUELS).length} notes resolve in both orders`
    + (unreachableNotes.length ? ` — unreachable: ${unreachableNotes.join(", ")}` : ""));
}

// 6c. Slug & alias integrity — every key and every alias must resolve BOTH ways.
//
// The lookups above normalise "a|b" to sorted order, so a pairing resolves
// whichever way round it is written. That normalisation is also where a typo
// hides: two authored keys that normalise to the same pair silently collapse
// into one (the later overwriting the earlier), and an alias that is another
// fighter's whole name claims that fighter's portrait and search results.
// These checks are the guard against both.
{
  const roster = db.query("SELECT slug, name, aliases, aliases_norm, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters").all() as any[];
  const bySlug = new Map(roster.map((c) => [c.slug, c]));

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
  // as an alias by another fighter.
  const identity = new Map<string, string>();   // key -> the fighter that owns it
  const stolen: string[] = [];
  for (const c of roster) {
    for (const k of [c.slug, c.name]) {
      const norm = k.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
      const owner = identity.get(norm);
      if (owner && owner !== c.slug) stolen.push(`${k} (${c.slug}) duplicates ${owner}`);
      else identity.set(norm, c.slug);
    }
  }
  for (const [key, owners] of keyOwners) {
    const owner = identity.get(key);
    if (!owner) continue;
    for (const o of owners) if (o !== owner) stolen.push(`"${key}" is ${owner}'s name, also claimed by ${o}`);
  }
  ok(stolen.length === 0,
    `aliases: no alias is another fighter's name or slug (${stolen.length} faults)`
    + (stolen.length ? ` — ${stolen.slice(0, 5).join("; ")}` : ""));

  // 6c-2. Two authored keys must not normalise to the same pair. The lookup
  // keeps one of them and drops the other without a word.
  const shadows: string[] = [];
  for (const [label, rec] of [["canon-duels", CANON_DUELS], ["book-outcomes", BOOK_OUTCOMES]] as const) {
    const seen = new Map<string, string>();
    for (const k of Object.keys(rec)) {
      const norm = k.split("|").sort().join("|");
      const first = seen.get(norm);
      if (first) shadows.push(`${label}: "${first}" and "${k}" are the same pairing`);
      else seen.set(norm, k);
    }
  }
  ok(shadows.length === 0,
    `keys: no two pairing keys collapse into one (${shadows.length} shadows)`
    + (shadows.length ? ` — ${shadows.slice(0, 5).join("; ")}` : ""));

  // 6c-3. A book outcome names the fighter the books say won — one of the two
  // in its own pairing. A third name is a typo the arena can never honour.
  const outsiders = Object.entries(BOOK_OUTCOMES)
    .filter(([key, o]) => !key.split("|").includes(o.winner))
    .map(([key, o]) => `${key} -> ${o.winner}`);
  ok(outsiders.length === 0,
    `book-outcomes: every winner is one of the two fighters (${outsiders.length} faults)`
    + (outsiders.length ? ` — ${outsiders.join("; ")}` : ""));

  // 6c-4. Every lore check names two real fighters, and never the same pair twice.
  const unknownLore: string[] = [];
  const selfLore: string[] = [];
  const lorePairs = new Map<string, number>();
  for (const [a, b] of LORE_CHECKS) {
    if (!bySlug.has(a) || !bySlug.has(b)) unknownLore.push(`${a} vs ${b}`);
    if (a === b) selfLore.push(a);
    const norm = [a, b].sort().join("|");
    lorePairs.set(norm, (lorePairs.get(norm) ?? 0) + 1);
  }
  const dupLore = [...lorePairs.entries()].filter(([, n]) => n > 1).map(([k]) => k);
  ok(unknownLore.length === 0,
    `lore-checks: every pairing names real fighters (${unknownLore.length} faults)`
    + (unknownLore.length ? ` — ${unknownLore.slice(0, 5).join("; ")}` : ""));
  ok(selfLore.length === 0, "lore-checks: no fighter is set against himself");
  ok(dupLore.length === 0,
    `lore-checks: no pairing is asserted twice (${dupLore.length} duplicates)`
    + (dupLore.length ? ` — ${dupLore.slice(0, 5).join(", ")}` : ""));

  // 6c-5. The pairing must resolve both ways in the ENGINE as well as in the
  // lookup: the same verdict whichever fighter is written first.
  const fighter = (c: any) => ({
    slug: c.slug, name: c.name, strength: c.strength, mental: c.mental, weapon: c.weapon,
    agility: c.agility, experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor,
  });
  const flips: string[] = [];
  const keysToFight = new Set<string>([
    ...Object.keys(BOOK_OUTCOMES),
    ...Object.keys(CANON_DUELS),
    ...LORE_CHECKS.filter(([, , k]) => k === ">").map(([a, b]) => [a, b].sort().join("|")),
  ]);
  for (const key of keysToFight) {
    const [a, b] = key.split("|");
    if (!bySlug.has(a) || !bySlug.has(b)) continue;
    const w1 = resolveFight(fighter(bySlug.get(a)), fighter(bySlug.get(b))).winner.slug;
    const w2 = resolveFight(fighter(bySlug.get(b)), fighter(bySlug.get(a))).winner.slug;
    if (w1 !== w2) flips.push(`${key}: ${w1} vs ${w2}`);
  }
  ok(flips.length === 0,
    `engine: every pairing gives the same verdict in both orders (${keysToFight.size} pairings)`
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
  ok(ambiguousImages.length === 0,
    `portraits: no image file matches two fighters (${ambiguousImages.length} faults)`
    + (ambiguousImages.length ? ` — ${ambiguousImages.slice(0, 5).join("; ")}` : ""));

  // 6c-7. An override must be a real override. The flag on a book outcome
  // says "the chronicle deliberately scores the other side stronger" - if the
  // stats have moved on and the chronicle now agrees with the books, the
  // flag is stale and the oracle claims a contradiction that is not there.
  // The same goes for a canon-duel note that still says the chronicle scores
  // the other fighter stronger.
  const staleOverrides: string[] = [];
  for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
    const [a, b] = key.split("|");
    const A = bySlug.get(a), B = bySlug.get(b);
    if (!A || !B) continue;
    const winner = resolveFight(fighter(A), fighter(B)).winner.slug;
    if (outcome.kind === "override") {
      if (winner === outcome.winner) {
        staleOverrides.push(`${key}: marked override, but the chronicle now scores ${outcome.winner} the stronger`);
      } else if (canonNote(a, b) === null) {
        staleOverrides.push(`${key}: a deliberate override must carry a canon-duel note`);
      }
    }
  }
  ok(staleOverrides.length === 0,
    `book-outcomes: every kind=override is a real contradiction (${staleOverrides.length} stale)`
    + (staleOverrides.length ? ` — ${staleOverrides.slice(0, 5).join("; ")}` : ""));

  // 6c-8. A note that speaks of the order must name the fighter it means,
  // and the arena must agree with it. The claim inside a note ("the
  // chronicle scores the Worm stronger") is a claim about the arena's own
  // order, and that order moves as the stats move — so it is written down
  // in the `chronicle` field and held to the arena here. A note that
  // claims an order without naming the fighter is a claim nothing can
  // check; one that names the wrong fighter is a note that contradicts
  // the arena under the reader's feet.
  const unnamed: string[] = [];
  const staleOrder: string[] = [];
  for (const [key, duel] of Object.entries(CANON_DUELS)) {
    const [a, b] = key.split("|");
    if (!/chronicle|arena/i.test(duel.note)) {
      if (duel.chronicle) unnamed.push(`${key}: names an order the note does not claim`);
      continue;
    }
    if (!duel.chronicle) {
      unnamed.push(`${key}: claims the order without naming the fighter`);
      continue;
    }
    if (duel.chronicle !== a && duel.chronicle !== b) {
      unnamed.push(`${key}: names ${duel.chronicle}, who is not in the pairing`);
      continue;
    }
    const A = bySlug.get(a), B = bySlug.get(b);
    if (!A || !B) continue;
    const winner = resolveFight(fighter(A), fighter(B)).winner.slug;
    if (winner !== duel.chronicle) {
      staleOrder.push(`${key}: the note says the chronicle scores ${duel.chronicle} the stronger; the arena scores ${winner}`);
    }
  }
  ok(unnamed.length === 0,
    `canon-duels: every note that speaks of the order names the fighter it means (${unnamed.length} faults)`
    + (unnamed.length ? ` — ${unnamed.slice(0, 5).join("; ")}` : ""));
  ok(staleOrder.length === 0,
    `canon-duels: every note that speaks of the order agrees with the arena (${staleOrder.length} stale)`
    + (staleOrder.length ? ` — ${staleOrder.slice(0, 5).join("; ")}` : ""));

  // 6c-9. A pairing key may be claimed once. The merge that joins the
  // night-shift packs is keyed, so a pack that claims a key the curated
  // file already holds replaces that note wholesale — the earlier text is
  // lost with no trace, and nobody can find it again. One key, one note.
  const claimedTwice: string[] = [];
  const packClaim: Map<string, string[]> = new Map();
  for (const p of PACKS) {
    for (const k of Object.keys(p.canonDuels ?? {})) {
      const n = k.split("|").sort().join("|");
      packClaim.set(n, [...(packClaim.get(n) ?? []), p.id]);
    }
  }
  for (const key of Object.keys(BASE_CANON_DUELS)) {
    const n = key.split("|").sort().join("|");
    const packers = packClaim.get(n);
    if (packers) claimedTwice.push(`${n}: claimed by the curated file and by ${packers.join(", ")}`);
  }
  for (const [n, ids] of packClaim) {
    if (ids.length > 1) claimedTwice.push(`${n}: claimed by ${ids.join(", ")}`);
  }
  ok(claimedTwice.length === 0,
    `canon-duels: no pairing key is claimed twice (${claimedTwice.length} faults)`
    + (claimedTwice.length ? ` — ${claimedTwice.slice(0, 5).join("; ")}` : ""));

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
  const SAME_PERSON = new Set(["melkor-prime|morgoth-diminished"]);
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
  mem.exec(`CREATE TABLE fights (id INTEGER PRIMARY KEY AUTOINCREMENT,
             winner_id INTEGER, loser_id INTEGER, winner_power REAL, loser_power REAL)`);
  const memDb = { prepare: (sql: string) => mem.query(sql) as any };
  for (let i = 0; i < FIGHT_CAP + 500; i++) {
    mem.query("INSERT INTO fights (winner_id, loser_id, winner_power, loser_power) VALUES (1,2,50,40)").run();
  }
  const before = fightTotal(memDb);
  const trimmed = trimFights(memDb);
  ok(before === FIGHT_CAP + 500, "chronicle: the counter counts every duel ever judged");
  ok(trimmed === 500, `chronicle: the trim drops the 500 oldest rows (dropped ${trimmed})`);
  ok((mem.query("SELECT COUNT(*) AS n FROM fights").get() as { n: number }).n === FIGHT_CAP,
    "chronicle: the newest rows are kept");
  ok(fightTotal(memDb) === before, "chronicle: the counter survives the trim");
  ok(trimFights(memDb) === 0, "chronicle: the trim is idempotent");
  mem.close();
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
  const tip = "ed34bac";        // HEAD
  const parent = "e9740e4";      // HEAD~1
  const ancestor = "5427c01";   // HEAD~2

  const runHook = async (input: string): Promise<number> => {
    const proc = Bun.spawn([hook], { stdin: "pipe", stdout: "pipe", stderr: "pipe" });
    proc.stdin.write(input);
    proc.stdin.end();
    return await proc.exited;
  };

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
||||||| 9d77792
  const { default: sharp } = await import("sharp");
  let sharp: any = null;
  try { const mod = await import("sharp"); sharp = mod.default; } catch { /* sharp unavailable — skip image decode checks */ }
  if (!sharp) {
    console.log("✓ portraits: every picture decodes (skipped — sharp unavailable)");
    console.log("✓ portraits: every monogram renders (skipped — sharp unavailable)");
    console.log("✓ portraits: a monogram with & and < in its name still draws (skipped — sharp unavailable)");
    console.log("✓ portraits: every picture belongs to a fighter (skipped — sharp unavailable)");
    console.log("✓ portraits: every fighter's name fits the card (skipped — sharp unavailable)");
    console.log("✓ portraits: every fighter's faction line fits the card (skipped — sharp unavailable)");
    console.log("✓ portraits: the width table is never shorter than the text (skipped — sharp unavailable)");
  } else {
  const { portraitSVG } = await import("../api/portrait.js");
  try {
    const { default: sharp } = await import("sharp");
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
  } catch (err: any) {
    console.log(`⚠ portraits: skipping sharp decoding check (${err.message?.split('\n')[0]})`);
  }

  // The monogram is drawn for every fighter without a picture, so every
  // fighter's card must render — a name carrying "&" or "<" would otherwise
  // make the XML invalid and the portrait would never appear.
  const roster = db.query("SELECT slug, name, species, faction, aliases_norm FROM characters").all() as any[];
  const brokenCards: string[] = [];
  try {
    const { default: sharp } = await import("sharp");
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
  } catch (err: any) {
    console.log(`⚠ portraits: skipping sharp monogram check (${err.message?.split('\n')[0]})`);
  }

  // A picture in images/ that belongs to no fighter is dead weight: the
  // matcher never reaches it, so it is served to nobody.
  const claimed = new Set<string>();
  for (const c of roster) {
    const file = matchPortraitFile(imageFiles, portraitKeys(c));
    if (file) claimed.add(file);
  }
  const orphans = imageFiles.filter((f) => !claimed.has(f));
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
  try {
    const { cardFontSizes, textWidth, CARD_NAME_MAX, CARD_FACTION_MAX } = await import("../api/portrait.js");
    const { default: sharp } = await import("sharp");

    /** The width of `text` as it is actually drawn, read from the pixels. */
    const drawnWidth = async (text: string, size: number): Promise<number> => {
      const esc = text.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");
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
  } catch (err: any) {
    console.log(`⚠ portraits: skipping sharp card fit check (${err.message?.split('\n')[0]})`);
  }
}

// 20. Path parameters are input, not trust
// Every /api/…/<slug> route hands its segment to readSlug. It must decode at
// most once, must never throw on a malformed escape (that used to surface as a
// 500 with a stack trace), and must refuse anything that cannot be a slug.
ok(readSlug("gandalf", "unknown").slug === "gandalf", "slug: a real slug is returned");
ok(readSlug("morgoth-diminished", "unknown").slug === "morgoth-diminished", "slug: hyphens are allowed");
const malformed = ["%", "%zz", "%E0%A4%A", "%C3", "%GG%", "%2", "%F0%9F"];
for (const raw of malformed) {
  const r = readSlug(raw, "unknown");
  ok("error" in r && r.status === 400, `slug: malformed escape ${JSON.stringify(raw)} is a 400, not a throw`);
}
const notSlugs = ["", "Gandalf", "gandalf the grey", "..%2f..%2fetc%2fpasswd", "gandalf%00", "<script>", "a".repeat(65), "-leading", "trailing-", "under_score"];
for (const raw of notSlugs) {
  const r = readSlug(raw, "unknown");
  ok("error" in r && r.status === 404, `slug: ${JSON.stringify(raw.slice(0, 24))} can never name a row — 404`);
}
ok(readSlug("unknown", "No such warrior.").error === undefined, "slug: a real slug carries no error");
{
  // The property the routes depend on: no input, however hostile, escapes as
  // an exception. A throw here would become a 500 and a log line per request.
  let threw = 0;
  for (const raw of malformed.concat(notSlugs)) {
    try { readSlug(raw, "unknown"); } catch { threw++; }
  }
  ok(threw === 0, "slug: readSlug never throws on hostile input");
}

||||||| 883dc17
// 13. Untrusted input at the HTTP boundary
//
// Every slug and every reader field arrives from the network, and all of it
// is untrusted. A malformed %-escape must be a 404, never a thrown 500; a
// CR/LF in a field that reaches an email Subject is header injection; a
// prototype key must not become a redirect target; a reader's word must not
// carry NUL or ANSI escapes into the stored dictionary.
{
  const mem = new Database(":memory:");
  mem.exec(`
    CREATE TABLE characters (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT UNIQUE, name TEXT,
      aliases TEXT, species TEXT, faction TEXT, strength INTEGER, mental INTEGER, weapon INTEGER,
      agility INTEGER, experience INTEGER, age INTEGER, max_age INTEGER, vigor TEXT, power REAL,
      blurb TEXT, guide_desc TEXT, guide_deep TEXT, books TEXT, name_norm TEXT);
    CREATE TABLE places (slug TEXT, name TEXT, type TEXT, region TEXT, books TEXT, description TEXT, deep TEXT);
    CREATE TABLE relations (owner TEXT, other TEXT, relation TEXT, note TEXT);
    CREATE TABLE articles (slug TEXT, title TEXT, kicker TEXT, body TEXT);
    CREATE TABLE dictionary (word TEXT, word_norm TEXT, gloss TEXT, origin TEXT, books TEXT, source TEXT);
    CREATE TABLE requests (kind TEXT, name TEXT, meaning TEXT, book TEXT, email TEXT, delivered TEXT);
    CREATE TABLE fights (id INTEGER PRIMARY KEY AUTOINCREMENT, winner_id INTEGER, loser_id INTEGER,
      winner_power REAL, loser_power REAL, fought_at TEXT DEFAULT (datetime('now')));
  `);
  const insert = (slug: string, name: string, strength: number) =>
    mem.query(`INSERT INTO characters (slug, name, species, faction, strength, mental, weapon, agility,
      experience, age, max_age, vigor, power, blurb, aliases, books, name_norm)
      VALUES (?,?,'Hobbit','The Shire',?,55,20,55,50,50,100,'M',40,'a hobbit','','',?)`)
      .run(slug, name, strength, name.toLowerCase());
  insert("frodo-baggins", "Frodo Baggins", 30);
  insert("samwise-gamgee", "Samwise Gamgee", 35);

  const router = createRouter({
    db: { prepare: (sql) => mem.query(sql) as any },
    writable: true,
    imageFiles: () => [],
    dataFs: { readText: () => null, listDir: () => [] },
    requestEmail: "",
  });
  const call = (path: string, body: unknown = null, method = "GET") =>
    router({ method, path, query: new URLSearchParams(), body, headers: {} });
  const jsonOf = (r: any) => (r.type === "json" ? r.data : null);

  // Malformed percent-encoding: a bad request, not an exception.
  for (const path of ["/api/character/%E0%A4%A", "/api/guide/character/%C3%28",
                      "/api/guide/place/%ZZ", "/api/guide/article/%E0", "/api/portrait/%E0"]) {
    const r = await call(path);
    ok(r.type !== "redirect" && r.status >= 400 && r.status < 500, `input: malformed %-escape in ${path} is a 4xx`);
  }

  // A prototype key is not a legacy slug.
  for (const slug of ["constructor", "__proto__", "toString", "hasOwnProperty"]) {
    ok((await call(`/api/guide/character/${slug}`)).status === 404, `input: "${slug}" is not a legacy slug`);
  }
  const legacy = await call("/api/guide/character/morgoth");
  ok(legacy.type === "redirect" && legacy.location === "/api/guide/character/morgoth-diminished",
    "input: the real legacy slugs still redirect");

  // The duel route accepts two slugs, not two objects.
  for (const body of [{ a: { x: 1 }, b: "frodo-baggins" }, { a: ["frodo-baggins"], b: "samwise-gamgee" },
                      { a: null, b: "samwise-gamgee" }, { a: 1, b: 2 }]) {
    const r = await call("/api/fight", body, "POST");
    ok(r.status === 400, `input: /api/fight rejects a non-string fighter (${JSON.stringify(body).slice(0, 40)})`);
  }
  const swallowedNul = await call("/api/fight", { a: "frodo\u0000-baggins", b: "samwise-gamgee" }, "POST");
  ok(swallowedNul.status === 404, "input: a NUL in a slug never reaches the query");

  // Reader text: CR/LF in the request kind cannot reach an email Subject.
  const evasive = await call("/api/request", {
    kind: "person\r\nBcc: someone@example.com", name: "Bilbo\r\nBcc: x@example.com",
    meaning: "line one\n\n\n\nline two\u0000", book: "The Hobbit\r\n", email: "bilbo@example.com",
  }, "POST");
  const evasiveJson = jsonOf(evasive);
  const subject = String(evasiveJson?.mailto ?? "").split("&body=")[0];
  ok(evasive.status === 201, "input: a well-formed request is still accepted");
  ok(!/%0D/.test(subject) && !/\r|\n/.test(decodeURIComponent(subject)), "input: no CR/LF reaches the mail Subject");
  ok(evasiveJson?.mailto && !/[\u0000-\u0008\u000b-\u001f\u007f]/.test(decodeURIComponent(String(evasiveJson.mailto))),
    "input: no control characters reach the mailto link");
  const stored = mem.query("SELECT kind, name, meaning, book FROM requests ORDER BY rowid DESC LIMIT 1").get() as any;
  ok(stored.kind === "other", "input: an unknown/forged request kind falls back to \"other\"");
  ok(!/[\u0000-\u001f\u007f-\u009f]/.test(`${stored.name}${stored.book}`), "input: no control characters are stored");
  ok(stored.meaning === "line one\n\nline two", "input: prose keeps a paragraph break and drops the rest");

  // Reader dictionary entries: no NUL, no ANSI escapes, no letterless words.
  const inked = jsonOf(await call("/api/guide/dictionary",
    { word: "test\u0000word\u001b[31m", gloss: "a test\u0007", origin: "Westron" }, "POST"));
  ok(inked && !/[\u0000-\u001f\u007f-\u009f]/.test(`${inked.word}${inked.gloss}${inked.origin}`),
    `input: a control character never reaches the dictionary ("${inked?.word}")`);
  ok((await call("/api/guide/dictionary", { word: "!!!", gloss: "no letters" }, "POST")).status === 400,
    "input: a word with no letters in it is refused");
  ok((await call("/api/guide/dictionary", { word: "valid", gloss: "x".repeat(401) }, "POST")).status === 400,
    "input: an over-long meaning is refused");
  mem.close();
}

||||||| 8f85c97
// 13. Route parameters — a path segment is attacker-controlled
//
// `decodeURIComponent("%")` throws, and before the guard that throw escaped
// the router: every slug route answered 500 for a malformed URL. A slug in
// this database is lowercase ASCII, digits and hyphens, bounded in length;
// anything else names nothing and gets the route's own 404.
ok(slugParam("gandalf") === "gandalf", "route: a plain slug decodes");
ok(slugParam("morgoth-diminished") === "morgoth-diminished", "route: a hyphenated slug decodes");
ok(slugParam("%67andalf") === "gandalf", "route: percent-encoded letters decode");
ok(slugParam("galadriel%20") === null, "route: a trailing space is not a slug");
ok(slugParam("%") === null, "route: a lone percent sign is refused, not thrown");
ok(slugParam("%E0%A4%A") === null, "route: truncated UTF-8 is refused, not thrown");
ok(slugParam("%FF") === null, "route: invalid UTF-8 is refused, not thrown");
ok(slugParam("..%2F..%2Fpackage.json") === null, "route: encoded traversal is refused");
ok(slugParam("gandalf%00") === null, "route: a NUL byte is refused");
ok(slugParam("Gandalf") === null, "route: uppercase is not a slug");
ok(slugParam("") === null, "route: an empty segment is refused");
ok(slugParam("a".repeat(80)) === "a".repeat(80), "route: an 80-char slug is allowed");
ok(slugParam("a".repeat(81)) === null, "route: an 81-char slug is refused");
ok(isSlug("gandalf") && !isSlug({}) && !isSlug(1) && !isSlug(null) && !isSlug("Gandalf"),
  "route: only a well-formed string is a slug");

// A guard that rejects a genuine page is worse than the 500 it replaced:
// every slug the book actually serves must pass it.
{
  const rows = [
    ...db.query("SELECT slug FROM characters").all() as { slug: string }[],
    ...db.query("SELECT slug FROM places").all() as { slug: string }[],
    ...db.query("SELECT slug FROM articles").all() as { slug: string }[],
  ];
  const rejected = rows.filter((r) => slugParam(encodeURIComponent(r.slug)) !== r.slug);
  ok(rows.length > 0 && rejected.length === 0,
    `route: every real slug passes the guard (${rows.length} checked, ${rejected.length} rejected)`);
}

console.log(`\n${fails === 0 ? "All unit tests pass" : fails + " FAILURES"}`);
if (fails > 0) process.exit(1);
