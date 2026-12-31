// ─── Deep-read entry validator ──────────────────────────────────────────────
// Usage: bun scripts/deep-read/validate-entry.ts <slug> <kind>
// kind: character | folk | place
//
// Validates ONE worker's output in isolation:
//   character → src/content/packs/deep/<slug>.ts (a Pack with characters)
//   place     → src/content/packs/deep/<slug>.ts (a Pack with places+placeDeep)
//   folk      → the row edited in place inside its maint-tolkien pack file
//
// It deliberately imports ONLY the worker's own file (plus domain/linker and
// the snapshot /tmp/opencode/deep-read/entities.json). Never the whole pack
// tree: one worker's broken syntax must not fail another worker's validation.
// The link/entity snapshot is written by gen-briefs.ts from the seeded DB,
// byte-compatible with the checks in src/tools/guide-qa.ts.
import { join } from "node:path";
import { existsSync, readFileSync } from "node:fs";

const ROOT = join(import.meta.dir, "..", "..");
const SNAP = "/tmp/opencode/deep-read/entities.json";

const [slug, kind] = process.argv.slice(2) as [string, string];
if (!slug || !kind || !["character", "folk", "place"].includes(kind)) {
  console.error("usage: bun scripts/deep-read/validate-entry.ts <slug> <character|folk|place>");
  process.exit(2);
}

const fails: string[] = [];
const warns: string[] = [];
const fail = (m: string) => fails.push(m);
const warn = (m: string) => warns.push(m);

// ── The link snapshot: slugs + phrases the guide knows ──────────────────────
if (!existsSync(SNAP)) {
  console.error("FAIL: link snapshot missing — run `bun scripts/deep-read/gen-briefs.ts` first");
  process.exit(1);
}
const snap = JSON.parse(readFileSync(SNAP, "utf8"));
const { makeLinker, normalizePhrase } = await import(join(ROOT, "src/domain/linker.ts"));
const entities = (snap.entities ?? []).map((e: any) => ({ slug: e.slug, kind: e.kind, phrase: e.phrase }));
const linkify = makeLinker(entities as any);
const slugsKnown = new Set<string>([...entities.map((e: any) => e.slug.toLowerCase()), ...snap.articleSlugs.map((s: string) => s.toLowerCase())]);
const phrasesKnown = new Set<string>(entities.map((e: any) => normalizePhrase(e.phrase)));

// ── Shared text checks (mirror src/tools/guide-qa.ts) ───────────────────────
const MID_WORD = /[A-Za-zÀ-ÿ]<a |<\/a>[A-Za-zÀ-ÿ]/;
const SPOILER_WORDS = /\b(died|slain|killed|murdered|beheaded|burned|burnt|drowned|perished|hanged|tortured|devoured)\b/i;
const SPOILER_ALLOW = /(paths of the dead|king of the dead|hall of the dead|dead marshes|dead men of dunharrow|company of the dead|land of the dead|door of the dead|sword that was dead|deathless|undead|live dead)/i;
const WIKI_TARGET = /\[\[([^\]]+)\]\]/g;
const OLDER_RE = /(Children of Húrin|Fall of Gondolin|History of Middle-earth|Lost Tales)/i;

function checkText(where: string, text: string, selfSlug: string, kind: "character" | "place") {
  if (!text || !text.trim()) { fail(`${where}: empty`); return; }
  if (text.includes("`") || text.includes("${")) fail(`${where}: contains backticks or dollar-brace sequences`);
  for (const m of text.matchAll(WIKI_TARGET)) {
    const raw = m[1].trim();
    const pipe = raw.indexOf("|");
    const target = (pipe >= 0 ? raw.slice(0, pipe) : raw).trim();
    if (!target) { fail(`${where}: empty wiki link [[${raw}]]`); continue; }
    if (target.toLowerCase() === selfSlug.toLowerCase()) { fail(`${where}: wiki link [[${target}]] links the page to itself`); continue; }
    if (!slugsKnown.has(target.toLowerCase()) && !phrasesKnown.has(normalizePhrase(target)))
      fail(`${where}: wiki target "[[${target}]]" names no page — use a slug or name that exists, or drop the link`);
  }
  const html = linkify(text, selfSlug);
  const selfHref = `<a href="/guide/${kind}/${selfSlug}"`;
  if (html.includes(selfHref)) fail(`${where}: the rendered text links to its own page`);
  if (MID_WORD.test(html)) {
    const at = html.search(MID_WORD);
    fail(`${where}: mid-word link …${html.slice(Math.max(0, at - 40), at + 40)}…`);
  }
}

function checkDescSpoiler(text: string) {
  const hit = text.match(SPOILER_WORDS);
  if (hit && !SPOILER_ALLOW.test(text))
    fail(`safe summary says "${hit[0]}" — endings belong in the gated deep text; reword the summary`);
}

function checkOlderSection(deep: string) {
  if (OLDER_RE.test(deep) && !/Older versions/.test(deep))
    warn(`deep text cites older books but has no "Older versions" section`);
}

// ── Kind: character or place → validate the worker's deep/ pack file ────────
const manifest = JSON.parse(readFileSync("/tmp/opencode/deep-read/manifest.json", "utf8"));
const manifestEntry = manifest.find((m) => m.slug === slug && m.kind === kind);
if (kind !== "folk" && !manifestEntry?.out) { console.error(`FAIL ${slug}: not a known ${kind} entity`); process.exit(1); }
const file = kind !== "folk" && manifestEntry?.out ? join(ROOT, manifestEntry.out) : "";
if (kind === "character" || kind === "place") {
  if (!existsSync(file)) { console.error(`FAIL ${slug}: file not found: ${manifestEntry.out}`); process.exit(1); }
  let pack: any;
  try {
    const mod = await import(file);
    pack = mod.pack;
  } catch (e: any) {
    console.error(`FAIL ${slug}: the file does not load — this is a syntax error, usually an unescaped " or a broken \\n escape:\n  ${String(e?.message ?? e).split("\n").slice(0, 6).join("\n  ")}`);
    process.exit(1);
  }
  if (!pack || typeof pack !== "object") { console.error(`FAIL ${slug}: exports no \`pack\``); process.exit(1); }
  const allowed = new Set(["id", "title", "scope", "characters", "places", "placeDeep"]);
  for (const k of Object.keys(pack)) if (!allowed.has(k)) fail(`pack has an unexpected field "${k}" — characters, places and placeDeep only`);
  if (kind === "character") {
    if (pack.places || pack.placeDeep) fail(`a character pack must not carry places/placeDeep`);
    const chars = pack.characters ?? {};
    const keys = Object.keys(chars);
    if (keys.length !== 1 || keys[0] !== slug) fail(`characters must have exactly one key: "${slug}" (found: ${keys.join(", ") || "none"})`);
    const entry = chars[slug];
    if (!Array.isArray(entry) || entry.length !== 3 || entry.some((x: any) => typeof x !== "string")) fail(`entry for "${slug}" must be exactly 3 strings: [books, desc, deep]`);
    else {
      const [books, desc, deep] = entry;
      if (!books.trim()) fail(`books tag is empty — name the books the sources actually show (h,l,s,c,g,m,t)`);
      else if (/[^hlscgmt,]/.test(books)) fail(`bad books tag "${books}" — only letters h,l,s,c,g,m,t and commas`);
      if (desc.trim().length < 100) fail(`safe summary is too short (${desc.trim().length} chars) — say what the books actually give`);
      else if (desc.trim().length < 250) warn(`safe summary is short (${desc.trim().length} chars)`);
      if (deep.trim().length < 60) fail(`deep text is too short (${deep.trim().length} chars) — the ending behind the lamp must say something`);
      checkText(`${slug} desc`, desc, slug, "character");
      checkText(`${slug} deep`, deep, slug, "character");
      checkDescSpoiler(desc);
      checkOlderSection(deep);
    }
  } else {
    if (pack.characters) fail(`a place pack must not carry characters`);
    const rows = pack.places ?? [];
    if (rows.length !== 1) fail(`places must have exactly one row (found ${rows.length})`);
    const row = rows[0];
    if (!Array.isArray(row) || row.length !== 5 || row.some((x: any) => typeof x !== "string")) fail(`place row must be exactly 5 strings: [slug, name, type, books, desc]`);
    else {
      if (row[0] !== slug) fail(`place row slug must be "${slug}" (found "${row[0]}")`);
      const dbPlace = snap.places[row[0]];
      if (!dbPlace) fail(`"${slug}" is not a known place`);
      else {
        if (row[1] !== dbPlace.name) fail(`place name must stay exactly "${dbPlace.name}" (found "${row[1]}")`);
        if (row[2] !== dbPlace.type) fail(`place type must stay exactly "${dbPlace.type}" (found "${row[2]}")`);
      }
      if (!row[3].trim()) warn(`books tag is empty`);
      else if (/[^hls,]/.test(row[3])) fail(`bad place books tag "${row[3]}" — places may use only h, l, s`);
      if (row[4].trim().length < 100) fail(`place description is too short (${row[4].trim().length} chars)`);
      checkText(`${slug} desc`, row[4], slug, "place");
      checkDescSpoiler(row[4]);
      const deep = pack.placeDeep?.[slug];
      if (typeof deep !== "string" || !deep.trim()) fail(`placeDeep["${slug}"] is missing or empty — the ending behind the lamp`);
      else {
        if (deep.trim().length < 60) fail(`place deep text is too short (${deep.trim().length} chars)`);
        checkText(`${slug} deep`, deep, slug, "place");
        checkOlderSection(deep);
      }
      if (pack.placeDeep && Object.keys(pack.placeDeep).length !== 1) fail(`placeDeep must have exactly one key: "${slug}"`);
    }
  }
}

// ── Kind: folk → the row edited in place in its pack file ───────────────────
if (kind === "folk") {
  const entry = manifest.find((m: any) => m.slug === slug && m.kind === "folk");
  if (!entry?.file) { console.error(`FAIL ${slug}: not a known folk row`); process.exit(1); }
  const packFile = join(ROOT, entry.file);
  let mod: any;
  try {
    mod = await import(packFile);
  } catch (e: any) {
    console.error(`FAIL ${slug}: ${entry.file} does not load — your last edit broke the file's syntax (usually an unescaped "). Fix it now:\n  ${String(e?.message ?? e).split("\n").slice(0, 6).join("\n  ")}`);
    process.exit(1);
  }
  const { slugify } = await import(join(ROOT, "src/domain/species.ts"));
  const rows = mod.pack?.folk ?? [];
  const mine = rows.filter((r: any) => slugify(r[0]) === slug);
  if (mine.length !== 1) {
    if (mine.length > 1) fail(`there are now ${mine.length} rows for "${slug}" in ${entry.file} — you must EDIT the one row, not add another`);
    else { console.error(`FAIL ${slug}: row not found in ${entry.file}`); process.exit(1); }
  }
  const row = mine[0];
  if (row.length !== 8 || row.some((x: any) => typeof x !== "string")) fail(`folk row must be exactly 8 strings (found ${row.length})`);
  else {
    const [name, aliases, species, faction, books, blurb, desc, deep] = row;
    const base = JSON.parse(readFileSync("/tmp/opencode/deep-read/baseline.json", "utf8"))[slug];
    if (name !== base.name) fail(`name field must stay exactly "${base.name}" (found "${name}")`);
    if (aliases !== (base.aliasesRaw ?? "")) fail(`aliases field must stay exactly "${base.aliasesRaw ?? ""}" (found "${aliases}")`);
    if (species !== base.species) fail(`species field must stay exactly "${base.species}" (found "${species}")`);
    if (faction !== base.faction) fail(`faction field must stay exactly "${base.faction}" (found "${faction}")`);
    if (!books.trim()) fail(`books tag is empty`);
    else if (/[^hlscgmt,]/.test(books)) fail(`bad books tag "${books}" — only letters h,l,s,c,g,m,t and commas`);
    if (!blurb.trim()) fail(`blurb is empty — one short line for search`);
    if (desc.trim().length < 100) fail(`safe summary is too short (${desc.trim().length} chars)`);
    if (deep.trim().length < 40) fail(`deep text is too short (${deep.trim().length} chars)`);
    checkText(`${slug} desc`, desc, slug, "character");
    checkText(`${slug} deep`, deep, slug, "character");
    checkDescSpoiler(desc);
    checkOlderSection(deep);
    if (books === base.books && desc === base.desc && deep === base.deep && blurb === base.blurb)
      warn(`the row is byte-identical to the original — did you rewrite it?`);
  }
}

for (const w of warns) console.log(`WARN ${slug}: ${w}`);
if (fails.length) {
  for (const f of fails) console.log(`FAIL ${slug}: ${f}`);
  console.log(`\n${fails.length} problem(s). Fix them, then re-run:\n  bun scripts/deep-read/validate-entry.ts ${slug} ${kind}`);
  process.exit(1);
}
console.log(`OK ${slug} (${kind})${warns.length ? ` — ${warns.length} warning(s)` : ""}`);
