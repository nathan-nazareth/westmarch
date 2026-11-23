import fs from 'fs';

// Replicate portrait.js matching logic
const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

function portraitKeys(char) {
  const { slug, name } = char;
  const aliasList = char.aliasesNorm ?? char.aliases_norm ?? "";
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

const files = fs.readdirSync('./images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Parse BASE_ROSTER from roster.ts
const rosterContent = fs.readFileSync('./src/content/roster.ts', 'utf-8');
const baseRosterMatch = rosterContent.match(/export const BASE_ROSTER: Row\[\] = \[([\s\S]*?)\];/);
if (!baseRosterMatch) {
  console.log("Could not parse BASE_ROSTER");
  process.exit(1);
}
const rosterSection = baseRosterMatch[1];

// Parse each entry
const entries = [];
let depth = 0, start = -1;
for (let i = 0; i < rosterSection.length; i++) {
  if (rosterSection[i] === '[' && depth === 0) { start = i; depth = 1; }
  else if (rosterSection[i] === '[') { depth++; }
  else if (rosterSection[i] === ']') {
    depth--;
    if (depth === 0 && start >= 0) {
      entries.push(rosterSection.slice(start, i + 1));
      start = -1;
    }
  }
}

// Extract name, aliases from each entry text
function parseEntry(text) {
  // Find first quoted string (name)
  const nameMatch = text.match(/^\[["']([^"']+)["']/);
  if (!nameMatch) return null;
  const name = nameMatch[1];
  // Find aliases - second string
  const afterName = text.slice(nameMatch[0].length + 1);
  const aliasMatch = afterName.match(/^["']([^"']*)["']/);
  const aliases = aliasMatch ? aliasMatch[1] : "";
  return { name, aliases };
}

let missingCount = 0;
const missing = [];
for (const entryText of entries) {
  const parsed = parseEntry(entryText);
  if (!parsed) continue;
  const { name, aliases } = parsed;
  const slug = name.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  
  const char = { name, aliases, slug, aliasesNorm: aliases };
  const keys = portraitKeys(char);
  const match = matchPortraitFile(files, keys);
  
  if (!match) {
    missing.push({ name, slug, keys: Array.from(keys) });
    missingCount++;
  }
}

console.log(`=== AUDIT RESULTS ===`);
console.log(`Total roster entries: ${entries.length}`);
console.log(`Image files: ${files.length}`);
console.log(`Missing portraits: ${missingCount}`);
console.log(`\n--- Missing entries ---`);
for (const m of missing) {
  console.log(`\n${m.name} (slug: ${m.slug})`);
  console.log(`  Keys: [${m.keys.join(", ")}]`);
}
