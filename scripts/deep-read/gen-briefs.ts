// ─── Deep-read brief generator ──────────────────────────────────────────────
// Generates one task brief per Red Book entity (character, folk, place) into
// /tmp/opencode/deep-read/briefs/<slug>.md, plus manifest.json (the spawn
// queue), baseline.json (today's text, for change detection) and queue.json
// (flat spawn order). Run: `bun scripts/deep-read/gen-briefs.ts`
//
// The briefs are the complete job description for the per-entity subagents:
// which books to search, the priority rule, the exact output file shape and
// the validation command. Nothing else needs to be in a spawn prompt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readdirSync, statSync } from "node:fs";

const ROOT = join(import.meta.dir, "..", "..");
const OUT = "/tmp/opencode/deep-read";
const BRIEFS = join(OUT, "briefs");
mkdirSync(BRIEFS, { recursive: true });

const { ROSTER } = await import(join(ROOT, "src/content/roster.ts"));
const { EXTRA_ALIASES } = await import(join(ROOT, "src/content/aliases.ts"));
const { GUIDE } = await import(join(ROOT, "src/content/guide/characters.ts"));
const { PLACES, PLACE_LINK_ALIASES } = await import(join(ROOT, "src/content/guide/world.ts"));
const { DEEP_PLACES } = await import(join(ROOT, "src/content/guide/places-deep.ts"));
const { slugify } = await import(join(ROOT, "src/domain/species.ts"));
const { PACK_FOLK } = await import(join(ROOT, "src/content/packs/index.ts"));

// ── The folk: exactly the rows the merge keeps (73) — locate each row's file ──
// Folk rows must be edited IN PLACE (the list merge has no dedupe), so each
// brief has to name the file its row lives in.
const folkBySlug = new Map(); // slug -> { row, file }
for (const row of PACK_FOLK) folkBySlug.set(slugify(row[0]), { row, file: null });

const walk = (dir) => {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name.endsWith(".ts")) out.push(p);
  }
  return out;
};
const packFiles = walk(join(ROOT, "src/content/packs")).map((p) => p.slice(ROOT.length + 1))
  .filter((f) => !f.endsWith("packs/index.ts") && !f.endsWith("packs/types.ts") && !f.endsWith("packs/deep/index.ts"));
for (const rel of packFiles) {
  let mod;
  try {
    mod = await import(join(ROOT, rel));
  } catch {
    continue;
  }
  const rows = mod.pack?.folk ?? [];
  for (const row of rows) {
    const slug = slugify(row[0]);
    const hit = folkBySlug.get(slug);
    if (hit && !hit.file) hit.file = rel;
  }
}
const unlocated = [...folkBySlug.values()].filter((f) => !f.file);
if (unlocated.length) {
  console.error(`could not locate the file for folk rows: ${unlocated.map((f) => f.row[0]).join(", ")}`);
  process.exit(1);
}

// ── Collect entities ────────────────────────────────────────────────────────
const entities = [];
for (const r of ROSTER) {
  const slug = slugify(r[0]);
  const aliases = [...String(r[1] ?? "").split(","), ...String(EXTRA_ALIASES[slug] ?? "").split(",")]
    .map((a) => a.trim()).filter(Boolean);
  const guide = GUIDE[slug];
  entities.push({
    slug, kind: "character", name: r[0], aliases,
    species: r[2], faction: r[3], books: guide?.[0] ?? "", desc: guide?.[1] ?? "", deep: guide?.[2] ?? "",
  });
}
for (const [slug, info] of folkBySlug) {
  const [name, aliases, species, faction, books, blurb, desc, deep] = info.row;
  entities.push({
    slug, kind: "folk", name, aliases: String(aliases ?? "").split(",").map((a) => a.trim()).filter(Boolean),
    aliasesRaw: String(aliases ?? ""),
    species, faction, books: books ?? "", blurb: blurb ?? "", desc: desc ?? "", deep: deep ?? "",
    file: info.file,
  });
}
const placeBySlug = new Map(PLACES.map((p) => [p[0], p]));
for (const [slug, p] of placeBySlug) {
  entities.push({
    slug, kind: "place", name: p[1], type: p[2], books: p[3] ?? "", desc: p[4] ?? "",
    deep: DEEP_PLACES[slug] ?? "", aliases: PLACE_LINK_ALIASES[slug] ?? [],
  });
}
// ── Output paths ─────────────────────────────────────────────────────────────
// One file per entity under src/content/packs/deep/. A place whose slug is
// also a character's slug (nimrodel is both an Elf and her stream) writes
// place-<slug>.ts, so the two workers never share a file.
const charSlugs = new Set(entities.filter((e) => e.kind === "character").map((e) => e.slug));
for (const e of entities) {
  const collides = e.kind === "place" && charSlugs.has(e.slug);
  e.out = e.kind === "folk" ? null
    : collides ? `src/content/packs/deep/place-${e.slug}.ts`
    : `src/content/packs/deep/${e.slug}.ts`;
  e.briefFile = collides ? `place-${e.slug}.md` : `${e.slug}.md`;
}

// Deterministic order: characters, folk, places — each alphabetical.
const RANK = { character: 0, folk: 1, place: 2 };
entities.sort((a, b) => RANK[a.kind] - RANK[b.kind] || a.slug.localeCompare(b.slug));

// ── Brief text ──────────────────────────────────────────────────────────────
const SOURCES = `
Primary canon — where these conflict with any other book, these win:
- The Hobbit (tag h) — .tmp-books/hobbit.txt
- The Lord of the Rings, with its appendices (tag l) — .tmp-books/loTR_full.txt (this file also contains The Hobbit's text at its start)
- The Silmarillion (tag s) — .tmp-books/silmarillion.txt
Author commentary — may support or complete a point, never overrides the primary books; cite the letter number:
- The Letters of J.R.R. Tolkien (tag t) — .tmp-books/236275464-The-Letters-of-J-R-R-tolkien.txt
Older versions — every difference from the primary account goes in the "Older versions" section:
- The Children of Húrin (tag c) — .tmp-books/children-of-hurin.txt
- The Fall of Gondolin (tag g) — .tmp-books/605001846-The-Fall-of-Gondolin-PDFDrive.txt
- The History of Middle-earth, all 12 volumes incl. the Book of Lost Tales (tag m) — .tmp-books/236634628-History-of-Middle-Earth-All-12-Vols.txt`;

const METHOD = `
Method:
- The texts are OCR scans: expect noise and occasional mangled words. Try accented and unaccented spellings (Théoden/Theoden, Eärendil/Earendil, Númenor/Numenor).
- Gauge volume first (grep -c -i), then read matches with context (grep -n -i -C 3). For subjects with hundreds of hits, sample the key scenes: first appearance, defining deeds, the fate. For rare names, read every match.
- Short or common-word names (Tom, Bert, Wolf, Brand) match everywhere: add context words to your greps (e.g. "troll", "William", "Huggins") or search for scenes instead.
- Read enough of the surrounding passage to understand what the text actually says. Never invent: every statement in your entry must be supportable by text you actually read in these files.`;

const RULES = `
Rules for both texts:
- Rewrite BOTH texts as your own summary of what you read. Keep every fact from the current text that your reading confirms (you may reword it); drop what the books do not support; add what the books say that the page currently misses.
- Books and letters only — never the films, games, wikis or invented lore.
- The safe summary must NOT reveal endings: the words died, slain, killed, murdered, beheaded, burned, burnt, drowned, perished, hanged, tortured or devoured must not appear in it. Fates belong behind the lamp.
- Simple, clear language. Link related subjects on first mention with [[slug]] or [[slug|Visible words]] — only subjects that have their own page (the validator checks this). Never link the page to itself. A handful of links is right; do not link every name.
- Cite sources inline, in the established style: (*The Silmarillion*, "Of the Flight of the Noldor") or (*The Lord of the Rings*, Book V, ch. 4) or (*The Hobbit*, Ch. 5) or (Letter 156) or (*The Children of Húrin*, "Of Túrin's return to Dor-lómin") or (*The Fall of Gondolin*) or (*The History of Middle-earth*, The Book of Lost Tales). Cite what you actually read; give a chapter or letter number when you can identify it.
- Length is set by the books, not by ambition: minor names earn 2-4 sentences; major figures earn several short paragraphs. Never pad. Multi-paragraph text uses \\n\\n (a real blank line) inside the string.
- Escape any double quote inside your strings as \\". Use no backticks and no dollar-brace sequences in the text.
- Older versions: if the older books (Children of Húrin, Fall of Gondolin, History of Middle-earth/Lost Tales) give the subject different names, kin, scenes or fates, the deep text must end with a FULL section on its own new paragraph starting exactly with: Older versions:  — name each older source and what it changes. This is a proper section, not a footnote. If the older books genuinely add nothing, omit it.`;

const kindText = {
  character: (e) => `
## 6. Where to write it
Create EXACTLY this file — ${e.out} — and nothing else:
(keep the shape byte-for-byte; fill the three strings; the books tag is comma-separated letters from h,l,s,c,g,m,t, e.g. "h,l,s")

// Deep-read: ${e.name} — rewritten from the books.
import type { Pack } from "../types.js";

const pack: Pack = {
  id: "deep/${e.slug}",
  title: "Deep-read: ${e.name}",
  scope: "Rewritten from the books: everything the sources say about ${e.name}.",
  characters: {
    "${e.slug}": ["<books tag>", "<safe summary>", "<ending behind the lamp + Older versions if any>"],
  },
};

export { pack };

Do NOT edit src/content/roster.ts, the guide files under src/content/guide/, or any other pack — your pack overrides the existing page when the packs merge. Do not add any other character key.`,
  folk: (e) => `
## 6. Where to write it
Your subject is a folk row — a Red Book character with no duel record — that lives in ${e.file}. The row is one long line beginning:
  ["${e.name}", ...
Find it with: grep -n '"${e.name.replace(/"/g, '\\"')}"' ${e.file}
Update that row IN PLACE with the edit tool:
- Keep the first four fields EXACTLY as they are: name, aliases, species, faction — do not change one byte of them.
- Rewrite the last four fields: the books tag (letters from h,l,s,c,g,m,t), the blurb (one short line, shown in search), the safe summary, and the ending behind the lamp (+ Older versions if any).
- Use the edit tool with the smallest unique old-string that covers just the fields you change (the tail of the row from the books tag onward is unique). NEVER rewrite the whole file, and never touch another row.
- The row must stay one line: ["name", "aliases", "species", "faction", "books", "blurb", "desc", "deep"] with exactly 8 double-quoted fields.
Do not create a deep/ pack file for this slug. Do not run the seed.`,
  place: (e) => `
## 6. Where to write it
Create EXACTLY this file — ${e.out} — and nothing else:
(keep the shape byte-for-byte; name and type must be EXACTLY the current values given above; the books tag for places uses only letters h, l, s)

// Deep-read: ${e.name} — rewritten from the books.
import type { Pack } from "../types.js";

const pack: Pack = {
  id: "deep/${e.slug}",
  title: "Deep-read: ${e.name}",
  scope: "Rewritten from the books: everything the sources say about ${e.name}.",
  places: [
    ["${e.slug}", "${e.name}", "${e.type}", "<books tag: h, l, s only>", "<safe summary>"],
  ],
  placeDeep: {
    "${e.slug}": "<ending behind the lamp + Older versions if any>",
  },
};

export { pack };

Do NOT edit any other file. The place's region and link-aliases stay as they are. Do not add any other place.`,
};

const brief = (e) => `# Red Book deep-read: ${e.name} (${e.kind}: ${e.slug})

You are one worker in a large parallel project that rewrites every Red Book page as a faithful summary of what the books actually say. This brief is your whole job. Work in the repository at /home/boromir/westmarch.

## 1. The subject
- Name: ${e.name}
- Kind: ${e.kind}${e.species ? ` — ${e.species}${e.faction ? `, ${e.faction}` : ""}` : ""}${e.type ? ` — type: ${e.type}` : ""}
- Search for it as: ${[e.name, ...e.aliases].join(" ; ")}${e.aliases.length ? "" : " (no known aliases)"}

## 2. What the page says today (this is what you are replacing)
Books tag: \`${e.books}\`
${e.blurb ? `Blurb (search line): ${e.blurb}\n` : ""}
Safe summary:
<<<${"\n" + e.desc + "\n"}>>>

Ending behind the lamp:
<<<${"\n" + (e.deep || "(empty — the page has no gated ending today)") + "\n"}>>>

## 3. The books
${SOURCES}
${METHOD}

## 4. Priority rule
The Hobbit, The Lord of the Rings and The Silmarillion are the primary account: where they conflict with any other source, they win, and the page presents their version. Children of Húrin, Fall of Gondolin and History of Middle-earth are older or parallel versions: what they say goes in the "Older versions" section of the gated text, never presented as the main account. Letters are the author's own commentary and may be cited in support.
If the subject appears ONLY in the older books, say so plainly in the text ("In the earliest tales...") and the books tag uses c, g or m.

## 5. What to write
${RULES}
${kindText[e.kind](e)}

## 7. Validate — do this before finishing
Run from the repo root:
  bun scripts/deep-read/validate-entry.ts ${e.slug} ${e.kind}
Fix everything it reports and re-run until it prints OK.

## 8. The shared tree (you are one of ~1300 parallel workers)
- Touch only your own output. Never edit roster.ts, the guide files, other packs, the books, the database, or another worker's file.
- Never run: bun run seed, bun run test, bun run guide:qa, bun run typecheck — the orchestrator runs those.
- Reply with exactly one line when finished: DONE ${e.slug} — or FAILED ${e.slug}: <one short reason>. Add nothing else to your reply.
`;

const manifest = [];
const baseline = {};
let n = 0;
for (const e of entities) {
  writeFileSync(join(BRIEFS, e.briefFile), brief(e));
  baseline[e.slug] = {
    kind: e.kind, books: e.books, blurb: e.blurb ?? "", desc: e.desc, deep: e.deep,
    name: e.name, aliases: e.aliases, aliasesRaw: e.aliasesRaw ?? String(e.aliases.join(",")),
    species: e.species ?? "", faction: e.faction ?? "", type: e.type ?? "",
  };
  manifest.push({ slug: e.slug, kind: e.kind, name: e.name, file: e.file ?? null, out: e.out, brief: `briefs/${e.briefFile}` });
  n++;
}

// ── The link snapshot for validate-entry.ts ───────────────────────────────
// Built from the seeded DB exactly as src/tools/guide-qa.ts builds its
// entities: every character (name + aliases ≥3 chars) and every place (name +
// link aliases), plus the article slugs. The validator imports NO pack files,
// so one broken file can never fail another worker's validation.
const { Database } = await import("bun:sqlite");
const db = new Database(join(ROOT, "db", "duels.db"));
db.exec("PRAGMA busy_timeout = 30000;");
const linkEntities = [];
for (const c of db.query("SELECT slug, name, aliases FROM characters").all()) {
  linkEntities.push({ slug: c.slug, kind: "character", phrase: c.name });
  for (const a of String(c.aliases || "").split(",")) {
    const t = a.trim();
    if (t.length >= 3) linkEntities.push({ slug: c.slug, kind: "character", phrase: t });
  }
}
for (const p of db.query("SELECT slug, name FROM places").all()) {
  linkEntities.push({ slug: p.slug, kind: "place", phrase: p.name });
  for (const t of PLACE_LINK_ALIASES[p.slug] || []) linkEntities.push({ slug: p.slug, kind: "place", phrase: t });
}
const articleSlugs = db.query("SELECT slug FROM articles").all().map((a) => a.slug);
const placeMap = {};
for (const p of db.query("SELECT slug, name, type FROM places").all()) placeMap[p.slug] = { name: p.name, type: p.type };
writeFileSync(join(OUT, "entities.json"), JSON.stringify({ entities: linkEntities, articleSlugs, places: placeMap }));

writeFileSync(join(OUT, "manifest.json"), JSON.stringify(manifest, null, 1));
writeFileSync(join(OUT, "baseline.json"), JSON.stringify(baseline));
writeFileSync(join(OUT, "queue.json"), JSON.stringify(manifest.map((m) => `${m.kind} ${m.slug}`)));
console.log(`wrote ${n} briefs to ${BRIEFS}`);
const byKind = {};
for (const e of entities) byKind[e.kind] = (byKind[e.kind] ?? 0) + 1;
console.log(byKind);
