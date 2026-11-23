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

// Read roster.ts entries - extract from the file
const rosterContent = fs.readFileSync('./src/content/roster.ts', 'utf-8');

// Extract each line that starts with ["Name"
const lines = rosterContent.split('\n');
const entries = [];
for (const line of lines) {
  const m = line.match(/^\s*\["([^"]+)","([^"]*)"/);
  if (m) {
    entries.push({ name: m[1], aliases: m[2] });
  }
}

console.log(`Parsed entries: ${entries.length}`);
console.log(`Image files: ${files.length}`);

let missingCount = 0;
const missing = [];

for (const { name, aliases } of entries) {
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

console.log(`Missing portraits: ${missingCount}`);
console.log(`\n--- Missing entries ---`);
for (const m of missing) {
  console.log(`\n${m.name} (slug: ${m.slug})`);
  console.log(`  Keys: [${m.keys.join(", ")}]`);
}
