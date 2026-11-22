import { readdirSync } from 'fs';

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => (s || "").replace(/[^a-z0-9]+/g, "");

function portraitKeys(char) {
  const { name, aliasesNorm } = char;
  const aliasList = aliasesNorm ?? "";
  const slug = (name || "")
    .toLowerCase()
    .replace(/[^a-z ]/g, "")
    .replace(/ /g, "-")
    .replace(/-+/g, "-")
    .trim("-");
  const keys = new Set([clean(slug), clean(normalize(name))]);
  for (const a of String(aliasList).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

function matchPortraitFile(files, keys) {
  for (const f of files) {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) return f;
  }
  return null;
}

const imageFiles = readdirSync("images");
const rosterModule = await import('./src/content/roster.ts');
const ROSTER = rosterModule.ROSTER;

const rosterWithSlugs = ROSTER.map(([name, aliases]) => ({
  name,
  aliases,
  slug: name.toLowerCase().replace(/[^a-z ]/g, "").replace(/ /g, "-").replace(/-+/g, "-").trim("-")
}));

// Check for shared keys
const allKeys = new Map();
for (const char of rosterWithSlugs) {
  const keys = portraitKeys({ name: char.name, aliasesNorm: char.aliases });
  for (const k of keys) {
    if (!allKeys.has(k)) allKeys.set(k, []);
    allKeys.get(k).push(char.name);
  }
}

const sharedKeys = [];
for (const [k, entries] of allKeys) {
  if (entries.length > 1) {
    sharedKeys.push({ key: k, entries, count: entries.length });
  }
}

console.log(`Shared keys after fixes: ${sharedKeys.length}`);
for (const sc of sharedKeys) {
  console.log(`  "${sc.key}": ${sc.entries.join(', ')}`);
}

// Check specific entries
console.log('\n=== Checking specific entries ===');
const checkEntries = [
  "Celegorm", "Dior Eluchíl", "Bëor", "Gamling", "Grimbeorn", 
  "Eärendil", "Tar-Aldarion", "Melkor (Prime)", "Morgoth (Diminished)"
];

for (const name of checkEntries) {
  const entry = rosterWithSlugs.find(r => r.name === name);
  if (entry) {
    const keys = portraitKeys({ name: entry.name, aliasesNorm: entry.aliases });
    const match = matchPortraitFile(imageFiles, keys);
    console.log(`${name}: keys=[${Array.from(keys).join(', ')}], match=${match || 'NONE'}`);
  }
}

// Check all matches
console.log('\n=== Full matching status ===');
let matched = 0;
let unmatched = 0;
for (const char of rosterWithSlugs) {
  const keys = portraitKeys({ name: char.name, aliasesNorm: char.aliases });
  const match = matchPortraitFile(imageFiles, keys);
  if (match) matched++;
  else {
    unmatched++;
    console.log(`  ✗ ${char.name} (${char.slug}): NO MATCH [keys: ${Array.from(keys).join(', ')}]`);
  }
}
console.log(`Matched: ${matched}, Unmatched: ${unmatched}`);