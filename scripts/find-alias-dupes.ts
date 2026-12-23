// One-off: find entries in characters-without-image.md that are alternate
// names/versions of a character that already has a portrait.
// Heuristics only — every hit is reviewed by hand before anything is changed.
import { Database } from "bun:sqlite";
import { readFileSync, readdirSync } from "node:fs";

const db = new Database("db/duels.db", { readonly: true });

const clean = (s: string) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");

const md = readFileSync("C:/Users/Admin/Downloads/characters-without-image.md", "utf8")
  .split(/\r?\n/)
  .filter((l) => /^- /.test(l))
  .map((l) => l.slice(2));

const chars = db
  .query(
    "SELECT slug, name, aliases, name_norm, aliases_norm, species, duellable, blurb, guide_desc FROM characters"
  )
  .all() as any[];

// image stems -> which characters have a portrait
const imgStems = new Set(
  readdirSync("images")
    .map((f) => {
      const dot = f.lastIndexOf(".");
      return dot > 0 ? clean(f.slice(0, dot)) : "";
    })
    .filter(Boolean)
);

const keysOf = (c: any) => {
  const keys = new Set<string>();
  if (c.slug) keys.add(clean(c.slug));
  if (c.name) keys.add(clean(c.name));
  for (const a of String(c.aliases_norm || c.aliases || "").split(",")) {
    const k = clean(a);
    if (k) keys.add(k);
  }
  return keys;
};

const hasImage = (c: any) => {
  for (const k of keysOf(c)) if (imgStems.has(k)) return true;
  return false;
};

const byName = new Map<string, any>();
for (const c of chars) {
  const k = clean(c.name);
  if (!byName.has(k)) byName.set(k, c);
}

const mdSlugs = new Set(
  md.map((n) => byName.get(clean(n))?.slug).filter(Boolean)
);

const wordRe = (name: string) => {
  const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("(^|[^a-z0-9])" + esc + "([^a-z0-9]|$)", "i");
};

for (const n of md) {
  const me = byName.get(clean(n));
  if (!me) {
    console.log(`?? ${n}: NOT IN DB`);
    continue;
  }
  const hits = new Set<string>();
  const re = wordRe(me.name_norm || me.name);
  for (const c of chars) {
    if (c.slug === me.slug) continue;
    if (!hasImage(c)) continue; // canonical must have an image
    // 1. the other character's aliases contain my name
    const aliasHit = String(c.aliases_norm || c.aliases || "")
      .split(",")
      .some((a) => clean(a) && clean(a) === clean(me.name));
    // 2. the other character's text mentions me
    const textHit = re.test(String(c.blurb || "")) || re.test(String(c.guide_desc || ""));
    if (aliasHit || textHit) hits.add(c.name);
  }
  // 3. my text mentions another imaged character by name
  const myText = String(me.blurb || "") + " " + String(me.guide_desc || "");
  for (const c of chars) {
    if (c.slug === me.slug) continue;
    if (!hasImage(c)) continue;
    if (mdSlugs.has(c.slug)) continue; // both are on the todo list — not a "has image" case
    const re2 = wordRe(c.name_norm || c.name);
    if (re2.test(myText)) hits.add(c.name);
  }
  if (hits.size) {
    console.log(`${n} [${me.species}, duellable=${me.duellable}] -> candidate same-person: ${[...hits].join(" | ")}`);
    console.log(`   blurb: ${String(me.blurb || "").slice(0, 160)}`);
  }
}
console.log("--- done", md.length, "entries scanned");
