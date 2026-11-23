// Two checks the canonical rule implies but the manifest never surfaces:
//
// A. FRAGILE RESOLUTION — a file that only resolves because of a coincidental
//    alias, not because the file is named after the fighter's own slug or
//    name. Those are the ones that break when an alias is edited.
//
// B. ALIAS SHADOWING — fighter X carries an alias that normalises to fighter
//    Y's slug or name. If a file is named after Y, X can reach it too, and
//    matchPortraitFile() hands it to whichever comes first in readdir order.
//    That is an alias blocking a match.
import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const stemOf = (f) => clean(normalize(f.replace(/\.[^.]+$/, "")));

const bySlug = new Map(chars.map((c) => [c.slug, c]));
const resolved = new Map();
for (const c of chars) {
  const f = matchPortraitFile(files, portraitKeys(c));
  if (f) resolved.set(c.slug, f);
}

console.log("=== A. FRAGILE RESOLUTION (file not named after the fighter) ===\n");
let fragile = 0;
for (const [slug, file] of resolved) {
  const c = bySlug.get(slug);
  const own = new Set([clean(c.slug), clean(normalize(c.name))]);
  if (!own.has(stemOf(file))) {
    fragile++;
    console.log(c.slug + " (" + c.name + ") -> " + file);
    const viaAlias = String(c.aliases_norm ?? "").split(",")
      .map((a) => a.trim())
      .filter((a) => clean(normalize(a)) === stemOf(file));
    console.log("    matches via alias: " + (viaAlias.join(", ") || "(none — via a shorter alias stem)"));
  }
}
if (!fragile) console.log("  none");

console.log("");
console.log("=== B. ALIAS SHADOWING (X's alias equals Y's slug or name) ===\n");
let shadows = 0;
for (const x of chars) {
  const aliasKeys = new Set(
    String(x.aliases_norm ?? "").split(",").map((a) => clean(normalize(a.trim()))).filter(Boolean),
  );
  for (const y of chars) {
    if (x.slug === y.slug) continue;
    for (const [kind, key] of [["slug", clean(y.slug)], ["name", clean(normalize(y.name))]]) {
      if (!aliasKeys.has(key)) continue;
      shadows++;
      console.log(x.slug + " (" + x.name + ")");
      console.log("    alias \"" + key + "\" shadows " + y.slug + " (" + y.name + ") by " + kind);
      const yFile = resolved.get(y.slug);
      console.log("    " + y.slug + " resolves to: " + (yFile ?? "(monogram)"));
      console.log("    " + x.slug + " resolves to: " + (resolved.get(x.slug) ?? "(monogram)"));
      console.log("");
    }
  }
}
if (!shadows) console.log("  none");
