// ─── Deep-read status ───────────────────────────────────────────────────────
// One-process roll-up over every entity in the manifest:
//   character/place → src/content/packs/deep/<slug>.ts exists and validates
//   folk             → the row in its pack file changed vs baseline.json
// Prints DONE / INVALID / MISSING / UNCHANGED per kind plus totals, and writes
// /tmp/opencode/deep-read/pending.json (kinds+slugs still to spawn).
// Run: bun scripts/deep-read/status.ts
import { join } from "node:path";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const ROOT = join(import.meta.dir, "..", "..");
const OUT = "/tmp/opencode/deep-read";
const manifest: any[] = JSON.parse(readFileSync(join(OUT, "manifest.json"), "utf8"));
const baseline = JSON.parse(readFileSync(join(OUT, "baseline.json"), "utf8"));
const snap = JSON.parse(readFileSync(join(OUT, "entities.json"), "utf8"));

const { makeLinker, normalizePhrase } = await import(join(ROOT, "src/domain/linker.ts"));
const entities = (snap.entities ?? []).map((e: any) => ({ slug: e.slug, kind: e.kind, phrase: e.phrase }));
const linkify = makeLinker(entities as any);
const slugsKnown = new Set<string>([...entities.map((e: any) => e.slug.toLowerCase()), ...snap.articleSlugs.map((s: string) => s.toLowerCase())]);
const phrasesKnown = new Set<string>(entities.map((e: any) => normalizePhrase(e.phrase)));

const MID_WORD = /[A-Za-zÀ-ÿ]<a |<\/a>[A-Za-zÀ-ÿ]/;
const SPOILER_WORDS = /\b(died|slain|killed|murdered|beheaded|burned|burnt|drowned|perished|hanged|tortured|devoured)\b/i;
const SPOILER_ALLOW = /(paths of the dead|king of the dead|hall of the dead|dead marshes|dead men of dunharrow|company of the dead|land of the dead|door of the dead|sword that was dead|deathless|undead|live dead)/i;
const WIKI_TARGET = /\[\[([^\]]+)\]\]/g;

function textFails(text: string, selfSlug: string, kind: "character" | "place"): string[] {
  const out: string[] = [];
  if (!text || !text.trim()) return [`${selfSlug}: empty text`];
  for (const m of text.matchAll(WIKI_TARGET)) {
    const raw = m[1].trim();
    const pipe = raw.indexOf("|");
    const target = (pipe >= 0 ? raw.slice(0, pipe) : raw).trim();
    if (!target) { out.push(`${selfSlug}: empty wiki link`); continue; }
    if (target.toLowerCase() === selfSlug.toLowerCase()) { out.push(`${selfSlug}: self wiki link [[${target}]]`); continue; }
    if (!slugsKnown.has(target.toLowerCase()) && !phrasesKnown.has(normalizePhrase(target)))
      out.push(`${selfSlug}: wiki target "[[${target}]]" names no page`);
  }
  const html = linkify(text, selfSlug);
  if (html.includes(`<a href="/guide/${kind}/${selfSlug}"`)) out.push(`${selfSlug}: self link`);
  if (MID_WORD.test(html)) out.push(`${selfSlug}: mid-word link`);
  return out;
}

const perKind: Record<string, { done: string[]; invalid: [string, string][]; missing: string[]; unchanged: string[] }> = {};
for (const kind of ["character", "folk", "place"]) perKind[kind] = { done: [], invalid: [], missing: [], unchanged: [] };

const { slugify } = await import(join(ROOT, "src/domain/species.ts"));
// folk rows: import each distinct pack file once
const folkFiles = [...new Set(manifest.filter((m) => m.kind === "folk").map((m) => m.file))];
const folkRows = new Map();
for (const f of folkFiles) {
  try {
    const mod = await import(join(ROOT, f));
    for (const row of mod.pack?.folk ?? []) folkRows.set(slugify(row[0]), row);
  } catch (e: any) {
    perKind.folk.invalid.push([f, `file does not load: ${String(e?.message ?? e).split("\n")[0]}`]);
  }
}

for (const m of manifest) {
  const base = baseline[m.slug];
  const bucket = perKind[m.kind];
  if (m.kind === "folk") {
    const row: any[] | undefined = folkRows.get(m.slug);
    if (!row) { bucket.missing.push(m.slug); continue; }
    const [name, aliases, species, faction, books, blurb, desc, deep] = row.map(String);
    if (name !== base.name || aliases !== base.aliasesRaw || species !== base.species || faction !== base.faction) {
      bucket.invalid.push([m.slug, `fixed fields changed (name/aliases/species/faction)`]);
      continue;
    }
    if (books === base.books && blurb === base.blurb && desc === base.desc && deep === base.deep) {
      bucket.unchanged.push(m.slug);
      continue;
    }
    const f: string[] = [];
    if (row.length !== 8) f.push(`row has ${row.length} fields, need 8`);
    if (/[^hlscgmt,]/.test(books)) f.push(`bad books tag "${books}"`);
    if (!blurb.trim()) f.push(`empty blurb`);
    if (desc.trim().length < 100) f.push(`desc too short`);
    if (deep.trim().length < 40) f.push(`deep too short`);
    if (SPOILER_WORDS.test(desc) && !SPOILER_ALLOW.test(desc)) f.push(`desc spoils the ending`);
    f.push(...textFails(desc, m.slug, "character"), ...textFails(deep, m.slug, "character"));
    if (f.length) bucket.invalid.push([m.slug, f[0]]);
    else bucket.done.push(m.slug);
    continue;
  }
  const file = join(ROOT, m.out ?? `src/content/packs/deep/${m.slug}.ts`);
  if (!existsSync(file)) { bucket.missing.push(m.slug); continue; }
  try {
    const mod = await import(file);
    const pack = mod.pack;
    const f: string[] = [];
    if (m.kind === "character") {
      const entry = pack?.characters?.[m.slug];
      if (!Array.isArray(entry) || entry.length !== 3) f.push("entry missing or wrong shape");
      else {
        const [books, desc, deep] = entry;
        if (/[^hlscgmt,]/.test(books)) f.push(`bad books tag "${books}"`);
        if (desc.trim().length < 100) f.push(`desc too short`);
        if (deep.trim().length < 60) f.push(`deep too short`);
        if (SPOILER_WORDS.test(desc) && !SPOILER_ALLOW.test(desc)) f.push(`desc spoils the ending`);
        f.push(...textFails(desc, m.slug, "character"), ...textFails(deep, m.slug, "character"));
      }
    } else {
      const row = pack?.places?.[0];
      const deep = pack?.placeDeep?.[m.slug];
      if (!Array.isArray(row) || row.length !== 5) f.push("place row missing or wrong shape");
      else {
        if (row[1] !== base.name) f.push(`name changed "${base.name}" → "${row[1]}"`);
        if (row[2] !== base.type) f.push(`type changed "${base.type}" → "${row[2]}"`);
        if (/[^hls,]/.test(row[3] ?? "")) f.push(`bad books tag "${row[3]}"`);
        if ((row[4] ?? "").trim().length < 100) f.push(`desc too short`);
        if (SPOILER_WORDS.test(row[4]) && !SPOILER_ALLOW.test(row[4])) f.push(`desc spoils the ending`);
        f.push(...textFails(row[4], m.slug, "place"), ...textFails(deep ?? "", m.slug, "place"));
      }
    }
    if (f.length) bucket.invalid.push([m.slug, f[0]]);
    else bucket.done.push(m.slug);
  } catch (e: any) {
    bucket.invalid.push([m.slug, `file does not load: ${String(e?.message ?? e).split("\n")[0]}`]);
  }
}

const pending: string[] = [];
const lines: string[] = [];
let totalDone = 0, totalAll = 0;
for (const kind of ["character", "folk", "place"] as const) {
  const b = perKind[kind];
  const all = b.done.length + b.invalid.length + b.missing.length + b.unchanged.length;
  totalDone += b.done.length; totalAll += all;
  lines.push(`${kind}: ${b.done.length}/${all} done` +
    (b.unchanged.length ? ` · ${b.unchanged.length} unchanged` : "") +
    (b.invalid.length ? ` · ${b.invalid.length} INVALID` : "") +
    (b.missing.length ? ` · ${b.missing.length} missing` : ""));
  for (const s of b.missing) pending.push(`${kind} ${s}`);
  for (const [s] of b.unchanged) pending.push(`${kind} ${s}`);
  for (const [s] of b.invalid) pending.push(`${kind} ${s}`);
}
writeFileSync(join(OUT, "pending.json"), JSON.stringify(pending));
console.log(lines.join("\n"));
if (perKind.folk.invalid.some(([s, m]) => m.includes("does not load"))) console.log("⚠ a pack file does not load — fix before anything else");
const inv = Object.values(perKind).flatMap((b) => b.invalid);
if (inv.length) console.log(`invalid:\n${inv.slice(0, 40).map(([s, m]) => `  ${s}: ${m}`).join("\n")}`);
console.log(`TOTAL: ${totalDone}/${totalAll} valid · pending list: ${pending.length}`);
