import { readdirSync } from "node:fs";
import { Database } from "bun:sqlite";
import { ROSTER } from "../src/content/roster.js";
import { EXTRA_ALIASES } from "../src/content/aliases.js";
import { slugify } from "../src/domain/species.js";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const IMG_RE = /\.(png|jpe?g|webp|gif|svg)$/i;
const files = readdirSync("images").filter(f => IMG_RE.test(f)).sort();

const db = new Database("db/duels.db", { readonly: true });
const dbChars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all() as {
  slug: string;
  name: string;
  aliases_norm: string;
}[];
db.close();

const src = ROSTER.map((row) => {
  const name = row[0]; const slug = slugify(name);
  const all = [row[1] ?? "", EXTRA_ALIASES[slug] ?? ""].filter(Boolean).join(",");
  const seen = new Set<string>();
  const aliases = all.split(",").map((t: string) => t.trim()).filter((t: string) => {const k=t.toLowerCase(); if(!t||seen.has(k))return false; seen.add(k); return true;});
  return { name, slug, aliasStr: aliases.join(","), keys: portraitKeys({slug,name,aliasesNorm:aliases.join(",")}) };
});
const srcBySlug = new Map<string, (typeof src)[number]>(src.map(s => [s.slug, s]));

console.log(`source roster: ${src.length}   db rows: ${dbChars.length}`);
const dbSlugs = new Set(dbChars.map(c=>c.slug));
const onlySrc = src.filter(s=>!dbSlugs.has(s.slug)).map(s=>s.slug);
const onlyDb  = dbChars.filter(c=>!srcBySlug.has(c.slug)).map(c=>c.slug);
if (onlySrc.length) console.log("IN SOURCE, NOT IN DB:", onlySrc.join(", "));
if (onlyDb.length)  console.log("IN DB, NOT IN SOURCE:", onlyDb.join(", "));

console.log("\n── alias drift (source aliases vs db aliases_norm) ──");
for (const c of dbChars) {
  const s = srcBySlug.get(c.slug);
  if (!s) continue;
  const a = new Set(c.aliases_norm.split(",").map((x: string) => x.trim().toLowerCase()).filter(Boolean));
  const b = new Set(s.aliasStr.split(",").map((x: string) => x.trim().toLowerCase()).filter(Boolean));
  const missing = [...b].filter(x=>!a.has(x));
  const extra = [...a].filter(x=>!b.has(x));
  if (missing.length || extra.length) {
    console.log(`  ${c.slug}`);
    if (missing.length) console.log(`    only in source: ${missing.join(", ")}`);
    if (extra.length)   console.log(`    only in db    : ${extra.join(", ")}`);
  }
}

console.log("\n── portrait resolution drift: source vs db ──");
let drift = 0;
for (const c of dbChars) {
  const srcHit = srcBySlug.has(c.slug) ? matchPortraitFile(files, srcBySlug.get(c.slug)!.keys) : null;
  const dbHit = matchPortraitFile(files, portraitKeys({ slug: c.slug, name: c.name, aliases_norm: c.aliases_norm }));
  if (srcHit !== dbHit) { console.log(`  ${c.slug}: source=${srcHit ?? "MONOGRAM"}  db=${dbHit ?? "MONOGRAM"}`); drift++; }
}
if (!drift) console.log("  none");
