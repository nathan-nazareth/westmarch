import { DatabaseSync } from "node:sqlite";
import { readdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const stemOf = (f) => clean(normalize(f.replace(/\.[^.]+$/, "")));

const resolved = new Map();
const owners = new Map();
for (const c of chars) {
  const f = matchPortraitFile(files, portraitKeys(c));
  if (f) {
    resolved.set(c.slug, f);
    if (!owners.has(f)) owners.set(f, []);
    owners.get(f).push(c.slug);
  }
}

console.log("=== 1. RESOLUTION ===");
console.log("roster " + chars.length + " | images " + files.length +
  " | resolved " + resolved.size + " | monogram " + (chars.length - resolved.size));

// Every fighter whose own slug/name names a file that exists but did NOT
// win it: something else is holding their picture.
console.log("");
console.log("=== 2. A FIGHTER LOSES THEIR OWN NAMED FILE ===");
for (const c of chars) {
  const own = new Set([clean(c.slug), clean(normalize(c.name))]);
  const named = files.filter((f) => own.has(stemOf(f)));
  if (!named.length) continue;
  const got = resolved.get(c.slug);
  if (!named.includes(got)) {
    console.log(c.slug + " (" + c.name + ")");
    console.log("   own-named file: " + named.join(", "));
    console.log("   actually got:   " + (got ?? "(monogram)"));
    if (got) {
      const who = chars.find((x) => portraitKeys(x).has(stemOf(got)));
      console.log("   held by:        " + (who ? who.slug + " (" + who.name + ")" : "?"));
    }
  }
}

// An alias of fighter X equal to the file stem of fighter Y.
console.log("");
console.log("=== 3. AN ALIAS STEALS ANOTHER FIGHTER'S FILE ===");
let steals = 0;
for (const c of chars) {
  const aliasKeys = new Set(
    String(c.aliases_norm ?? "").split(",").map((a) => clean(normalize(a.trim()))).filter(Boolean),
  );
  for (const [ownerSlug, ownerFile] of resolved) {
    if (ownerSlug === c.slug) continue;
    if (!aliasKeys.has(stemOf(ownerFile))) continue;
    steals++;
    console.log(c.slug + " (" + c.name + ") alias matches " + ownerFile +
      " which belongs to " + ownerSlug);
  }
}
if (!steals) console.log("  none");

// Files no fighter can reach.
console.log("");
console.log("=== 4. ORPHANS (no fighter reaches the file) ===");
const claimed = new Set(resolved.values());
const orphans = files.filter((f) => !claimed.has(f));
console.log(orphans.length ? orphans.join("\n") : "  none");

// Two files, one byte-content.
console.log("");
console.log("=== 5. IDENTICAL BYTES UNDER TWO NAMES ===");
const hashes = new Map();
for (const f of files) {
  const h = createHash("md5").update(readFileSync("images/" + f)).digest("hex");
  if (!hashes.has(h)) hashes.set(h, []);
  hashes.get(h).push(f);
}
let twins = 0;
for (const [, fs] of hashes) {
  if (fs.length > 1) {
    twins++;
    console.log(fs.join("  ==  "));
    for (const f of fs) console.log("      " + f + " -> " + (owners.get(f) ?? ["(nobody)"]).join(", "));
  }
}
if (!twins) console.log("  none");

console.log("");
console.log("=== 6. MANIFEST vs LIVE ===");
try {
  const manifest = JSON.parse(readFileSync("data/images.json", "utf8"));
  let broken = 0;
  for (const [slug, file] of Object.entries(manifest)) {
    if (!files.includes(file)) { broken++; console.log("  BROKEN " + slug + " -> " + file); }
  }
  for (const f of files) {
    if (!Object.values(manifest).includes(f)) console.log("  UNLISTED " + f);
  }
  console.log("  entries " + Object.keys(manifest).length + " | broken " + broken);
} catch (e) {
  console.log("  unreadable: " + e.message);
}

console.log("");
console.log("=== 7. MONOGRAM FALLBACK ===");
for (const c of chars) {
  if (!resolved.has(c.slug)) console.log("  " + c.slug + " (" + c.name + ")");
}
