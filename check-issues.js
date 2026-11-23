const fs = require('fs');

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

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Read roster
const rosterContent = fs.readFileSync('./src/content/roster.ts', 'utf-8');
const rows = [];
const rowRegex = /\["([^"]+)",\s*"([^"]*)",\s*"([^"]+)",\s*"([^"]+)",\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*"([^"]+)"(?:,\s*\[(\d+),\s*"([^"]+)"\])?\]/g;

let match;
while ((match = rowRegex.exec(rosterContent)) !== null) {
  const [, name, aliases, species, faction] = match;
  const slug = slugify(name);
  rows.push({ name, aliases, slug, species, faction });
}

const imageFiles = fs.readdirSync('./images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Build reverse map: image -> roster entries that could claim it
const imageClaims = new Map();
for (const f of imageFiles) {
  imageClaims.set(f, []);
  const stem = f.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  for (const char of rows) {
    const keys = portraitKeys({ slug: char.slug, name: char.name, aliasesNorm: char.aliases });
    if (keys.has(cleanStem)) {
      imageClaims.get(f).push(char.name);
    }
  }
}

console.log("=== IMAGES WITH MULTIPLE CLAIMS (potential issues) ===");
for (const [img, claims] of imageClaims) {
  if (claims.length > 1) {
    console.log(`${img}:`);
    for (const c of claims) console.log(`  - ${c}`);
  }
}

// Check specific cases
console.log("\n=== SPECIFIC CASE CHECKS ===");

// Check if there are any files with naming that could be improved
console.log("\nFiles that might have naming issues:");
for (const f of imageFiles) {
  const stem = f.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  
  // Check if stem has spaces or weird characters that clean() removes
  if (stem !== cleanStem) {
    console.log(`  ${f}: "${stem}" -> "${cleanStem}"`);
  }
}

// Check for case issues
console.log("\nFiles with non-lowercase letters:");
for (const f of imageFiles) {
  if (f !== f.toLowerCase()) {
    console.log(`  ${f}`);
  }
}
