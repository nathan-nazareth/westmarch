// ─── Guide QA — static checks for the Red Book content ─────────────────────
// Runs without a server: rebuilds the linker exactly as both servers do and
// renders every character, place and article. Catches:
//   • self-links (a page linking to its own subject)
//   • mid-word link mangling ("the <a>the fat</a>e of Men")
//   • empty descriptions / endings
//   • books tags outside h/l/s
//   • places missing a contents-page region
// Run: `bun run guide:qa`
import { Database } from "bun:sqlite";
import { join } from "node:path";
import { makeLinker, normalizePhrase, isPoisonedPhrase } from "../domain/linker.js";
import { PLACE_LINK_ALIASES, PLACE_REGIONS } from "../content/guide/world.js";
import { TIMELINE } from "../content/guide/timeline.js";
import { ROSTER } from "../content/roster.js";
import { PACK_FOLK } from "../content/packs/index.js";
import { slugify } from "../domain/species.js";
import { buildGlossary, searchGlossary } from "../domain/glossary.js";
import { FEMALE_HUMANS, HUMAN_SPECIES, kindOf } from "../domain/gender.js";

const db = new Database(join(import.meta.dir, "..", "..", "db", "duels.db"));
// The arena server writes fight rows continuously; a read-write handle
// recovers a hot journal and waits for write locks via busy_timeout.
db.exec("PRAGMA busy_timeout = 30000;");

// Build entities the same way server.ts and api/[...path].ts do.
const entities: { slug: string; kind: "character" | "place"; phrase: string }[] = [];
for (const c of db.query("SELECT slug, name, aliases FROM characters").all() as any[]) {
  entities.push({ slug: c.slug, kind: "character", phrase: c.name });
  for (const a of (c.aliases || "").split(",")) {
    const t = a.trim();
    if (t.length >= 3) entities.push({ slug: c.slug, kind: "character", phrase: t });
  }
}
for (const p of db.query("SELECT slug, name FROM places").all() as any[]) {
  entities.push({ slug: p.slug, kind: "place", phrase: p.name });
  for (const t of PLACE_LINK_ALIASES[p.slug] || []) {
    entities.push({ slug: p.slug, kind: "place", phrase: t });
  }
}
const linkify = makeLinker(entities);

const MID_WORD = /[A-Za-zÀ-ÿ]<a |<\/a>[A-Za-zÀ-ÿ]/;
let fails = 0;
const fail = (msg: string) => { fails++; console.log(`✗ FAIL ${msg}`); };
const slugsOf = (rows: { slug: string }[]) => new Set(rows.map((r) => r.slug));

// A wiki target must name a page that exists — its slug, or a name/alias the
// linker already knows. The linker renders an unknown target as plain words,
// so a typo'd slug loses the link silently; this check makes it loud.
const slugsKnown = new Set(entities.map((e) => e.slug.toLowerCase()));
const phrasesKnown = new Set(entities.map((e) => normalizePhrase(e.phrase)));
const WIKI_TARGET = /\[\[([^\]]+)\]\]/g;
const checkWikiTargets = (kind: string, slug: string, field: string, text: string | null) => {
  if (!text) return;
  for (const m of text.matchAll(WIKI_TARGET)) {
    // [[target]] or [[target|words to show]] — the page is what sits before
    // the pipe.
    const raw = m[1].trim();
    const pipe = raw.indexOf("|");
    const target = (pipe >= 0 ? raw.slice(0, pipe) : raw).trim();
    if (!target) { fail(`${kind} ${slug} (${field}): empty wiki link`); continue; }
    const ok = slugsKnown.has(target.toLowerCase()) || phrasesKnown.has(normalizePhrase(target));
    if (!ok) fail(`${kind} ${slug} (${field}): wiki target "[[${target}]]" names no page`);
  }
};

const scan = (kind: string, slug: string, field: string, text: string) => {
  if (!text) { fail(`${kind}/${slug}: empty ${field}`); return; }
  const html = linkify(text, kind === "articles" ? undefined : slug);
  const self = new RegExp(`<a href="/guide/${kind === "articles" ? "article" : kind}/${slug}"`);
  if (kind !== "articles" && self.test(html)) fail(`${slug}: ${field} links to itself`);
  if (MID_WORD.test(html)) {
    const at = html.search(MID_WORD);
    fail(`${slug}: ${field} has a mid-word link …${html.slice(Math.max(0, at - 40), at + 40)}…`);
  }
};

console.log("── Guide QA ──");
// The alias list is read here as well: the check further down asks that every
// alias link to its own fighter, and without the column that check had
// nothing to look at — it never ran.
const chars = db.query("SELECT slug, name, aliases, guide_desc, guide_deep, books FROM characters").all() as any[];
if (chars.length !== ROSTER.length + PACK_FOLK.length) fail(`characters in DB (${chars.length}) != roster+folk (${ROSTER.length + PACK_FOLK.length})`);
for (const c of chars) {
  scan("character", c.slug, "desc", c.guide_desc || c.blurb);
  if (c.guide_desc) scan("character", c.slug, "deep", c.guide_deep);
  checkWikiTargets("character", c.slug, "desc", c.guide_desc || c.blurb);
  checkWikiTargets("character", c.slug, "deep", c.guide_deep);
  if (c.books && /[^hls,]/.test(c.books)) fail(`${c.slug}: bad books tag "${c.books}"`);
}
const places = db.query("SELECT slug, name, description, deep, region, books FROM places").all() as any[];
for (const p of places) {
  scan("place", p.slug, "desc", p.description);
  scan("place", p.slug, "deep", p.deep);
  checkWikiTargets("place", p.slug, "desc", p.description);
  checkWikiTargets("place", p.slug, "deep", p.deep);
  if (!p.region || !Object.values(PLACE_REGIONS).some((slugs) => slugs.includes(p.slug))) {
    fail(`${p.slug}: missing contents-page region`);
  }
  if (p.books && /[^hls,]/.test(p.books)) fail(`${p.slug}: bad books tag "${p.books}"`);
}
const articles = db.query("SELECT slug, title, body FROM articles").all() as any[];
for (const a of articles) scan("articles", a.slug, "body", a.body);

// The timeline: static content served by the router, so it is checked here
// instead of in the database. Its names must land on real pages, and its
// links must not break a word in half.
for (const era of TIMELINE) {
  for (const ev of era.events) {
    const where = `${era.id}/${ev.year}`;
    scan("timeline", where, "text", ev.text);
    checkWikiTargets("timeline", where, "text", ev.text);
  }
}

// Dictionary frontmatter: every word of the books' own dictionary must carry a
// gloss, the language it comes from and a books tag. An empty origin leaves the
// page without its language badge — a hole in the frontmatter, not a style
// choice, so it is checked here rather than left to a reader's eye.
const dictWords = db.query("SELECT word, gloss, origin, books, source FROM dictionary WHERE source = 'book'").all() as any[];
for (const d of dictWords) {
  if (!d.gloss || !d.gloss.trim()) fail(`dictionary: "${d.word}" has no gloss`);
  if (!d.origin || !d.origin.trim()) fail(`dictionary: "${d.word}" has no origin — the language badge is missing`);
  if (d.books && /[^hls,]/.test(d.books)) fail(`dictionary: "${d.word}" has a bad books tag "${d.books}"`);
}

// Every roster name must have a page (guards against seed drift).
for (const r of ROSTER) {
  const slug = slugify(r[0]);
  const row = db.query("SELECT slug FROM characters WHERE slug = ?").get(slug);
  if (!row) fail(`roster name missing from DB: ${r[0]}`);
}

// Gender labels: every name in the female set must exist and be human, and the
// label must be right — "Woman" for a woman of Men, the species unchanged for
// the unmarked people-names. A typo'd slug or a wrongly-filed name fails here
// rather than quietly mislabelling a reader's page.
const warns: string[] = [];
for (const slug of Object.keys(FEMALE_HUMANS)) {
  const c = db.query("SELECT slug, name, species FROM characters WHERE slug = ?").get(slug) as any;
  if (!c) { fail(`gender: "${slug}" is not a character`); continue; }
  if (!HUMAN_SPECIES.has(c.species)) fail(`gender: ${c.name} (${c.species}) is not human`);
  const want = c.species === "Man" ? "Woman" : c.species;
  if (kindOf(slug, c.species) !== want) fail(`gender: ${c.name} should be labelled ${want}`);
}
// A character may only ever read "Woman" if they are a woman of Men.
for (const c of db.query("SELECT slug, name, species FROM characters").all() as any[]) {
  const k = kindOf(c.slug, c.species);
  if (k !== c.species && k !== "Woman") fail(`gender: ${c.name} got unexpected label ${k}`);
  if (k === "Woman" && !FEMALE_HUMANS[c.slug]) warns.push(`gender: ${c.name} reads Woman but is unlisted`);
}
// Heuristic only — these blurb/text mentions of women may be the character or
// someone else (Beren's father, Brandir's Nienor), so they are flagged for a
// human to check, never auto-failed.
const FEMININE = /\b(she|her|hers|herself|daughter|mother|lady|queen|woman|shieldmaiden|wife|sister)\b/i;
for (const c of db.query("SELECT slug, name, blurb, guide_desc FROM characters WHERE species = 'Man'").all() as any[]) {
  if (!FEMALE_HUMANS[c.slug] && FEMININE.test(`${c.blurb} ${c.guide_desc}`)) {
    warns.push(`gender: review ${c.name} — text mentions a woman but they read "Man"`);
  }
}

// The spoiler split: a page's safe summary must not give away how the story
// ends — that is what the gated deep section is for. A summary that says the
// subject died, was slain or drowned tells the ending before the gate. Some
// phrases only carry the word (the Paths of the Dead), so they are allowed.
const SPOILER_WORDS = /\b(died|slain|killed|murdered|beheaded|burned|burnt|drowned|perished|hanged|tortured|devoured)\b/i;
const SPOILER_ALLOW = /(paths of the dead|king of the dead|hall of the dead|dead marshes|dead men of dunharrow|company of the dead|land of the dead|door of the dead|sword that was dead|deathless|undead|live dead)/i;
for (const c of db.query("SELECT slug, name, guide_desc FROM characters").all() as any[]) {
  const desc = c.guide_desc || "";
  const hit = desc.match(SPOILER_WORDS);
  if (hit && !SPOILER_ALLOW.test(desc)) {
    warns.push(`spoiler: review ${c.name} — the safe summary says "${hit[0]}"; endings belong in the gated deep text`);
  }
}
for (const p of db.query("SELECT slug, name, description FROM places").all() as any[]) {
  const desc = p.description || "";
  const hit = desc.match(SPOILER_WORDS);
  if (hit && !SPOILER_ALLOW.test(desc)) {
    warns.push(`spoiler: review the place ${p.name} — the safe summary says "${hit[0]}"; what became of it belongs in the gated deep text`);
  }
}

// The glossary must index every page the book has — no dead links, no gaps.
const glossChars = db.query("SELECT slug, name, aliases, species, faction, guide_desc, blurb, books FROM characters").all() as any[];
const glossPlaces = db.query("SELECT slug, name, type, region, description, deep, books FROM places").all() as any[];
const glossWords = db.query("SELECT word, gloss, origin, books, source FROM dictionary").all() as any[];
const glossArts = db.query("SELECT slug, title, kicker, body FROM articles").all() as any[];
const glossary = buildGlossary({ characters: glossChars, places: glossPlaces, words: glossWords, articles: glossArts });
for (const e of glossary) {
  if (e.kind === "character" && !slugsOf(glossChars).has(e.slug)) fail(`glossary: dead character link ${e.href}`);
  if (e.kind === "place" && !slugsOf(glossPlaces).has(e.slug)) fail(`glossary: dead place link ${e.href}`);
  if (e.kind === "article" && !slugsOf(glossArts).has(e.slug)) fail(`glossary: dead article link ${e.href}`);
  if (!e.gloss) fail(`glossary: ${e.name} has no gloss`);
}
// The search must find every character by their own name.
let unsearchable = 0;
for (const c of glossChars) {
  if (!searchGlossary(glossary, c.name, 40).some((h) => h.slug === c.slug)) unsearchable++;
}
if (unsearchable) fail(`glossary: ${unsearchable} characters cannot be found by their own name`);

// Unit tests for the linker's known bug classes — these must never regress.
const UNIT: [string, string | undefined, RegExp | null, string][] = [
  // [input, selfSlug, must-match regex (null = must contain no link), label]
  ["talked into burglary by thirteen Dwarves", "bilbo-baggins", null, "alias inside a word must not link"],
  ["the fate of Men, the oldest hobbit, the lament, the Brandywine", undefined, null, "generic epithets + mid-word names must not link"],
  ["the Huorns marched; Fëanorian banners flew", undefined, null, "plurals and derived forms must not link"],
  ["Balin ruled Moria for five years", undefined, /place\/khazad-dum">Mora?/, "place link-aliases fire"],
  ["the Necromancer's pits in Dol Guldur", undefined, /character\/sauron">Necromancer/, "distinctive epithets still link"],
  ["Beleg Strongbow crossed a continent", "beleg", null, "a page never links to itself (name or alias)"],
  ["Gandalf woke Théoden at Meduseld", undefined, /character\/gandalf">Gandalf/, "names still link"],
];
for (const [input, self, want, label] of UNIT) {
  const html = linkify(input, self);
  if (want === null) {
    if (/<a href=/i.test(html)) fail(`linker unit: ${label} → ${html}`);
  } else if (!want.test(html)) {
    fail(`linker unit: ${label} → ${html}`);
  }
}

// Every alias the guide knows must link in the books' own capitalisation.
// The alias lists are written in lower case ("balrog", "denethor",
// "butterbur"), while the prose writes those names as the books write them
// ("Balrog", "Denethor", "Butterbur") — a case-sensitive linker left every
// such name plain text, a cross-reference that never resolved. Epithets on the
// poison list are meant to stay plain, so they are not asked to link.
//
// One case is not this check's business: an alias that is a bare lower-case
// form of ANOTHER fighter's name. "gandalf" on Gandalf the Grey is such an
// alias — it exists so a portrait file named Gandalf.png still resolves for
// the second form, and the books' own capitalisation of it ("Gandalf") is the
// White's name, so the linker rightly sends the reader there. The unit tests
// already audit that collision strictly ("no alias is another fighter's name
// or slug"), including the same-person-in-two-forms exemption; asking it
// twice here only made this check contradict them.
{
  const faults: string[] = [];
  // Exceptions: same person in different forms (the Grey links as Gandalf)
  const SAME_PERSON = new Set([
    "melkor-prime|morgoth-diminished",
    "gandalf|gandalf-the-grey",
    "ungoliant-hungry|ungoliant-unlight",
  ]);
  const isSamePerson = (a: string, b: string) =>
    SAME_PERSON.has([a, b].sort().join("|"));
  for (const c of chars) {
    for (const a of String(c.aliases || "").split(",")) {
      const t = a.trim();
      if (t.length < 3 || !/^[a-z]/.test(t)) continue;
      if (isPoisonedPhrase(t)) continue;
      const cap = t[0].toUpperCase() + t.slice(1);
      const target = linkify(cap).match(/\/guide\/character\/([a-z0-9-]+)"/);
      if (!target || (target[1] !== c.slug && !isSamePerson(target[1], c.slug)))
        faults.push(`${c.slug}: "${cap}"`);
    }
  }
  if (faults.length) {
    fail(`linker: ${faults.length} aliases do not link when the books capitalise them — ${faults.slice(0, 5).join("; ")}`);
  }
}

console.log(`\n${chars.length} characters · ${places.length} places · ${articles.length} articles scanned`);
if (warns.length) {
  console.log("\n── For review (not failures) ──");
  for (const w of warns) console.log(`  • ${w}`);
}
console.log(fails === 0 ? "All guide checks pass" : `${fails} guide checks FAILED`);
if (fails > 0) process.exit(1);
