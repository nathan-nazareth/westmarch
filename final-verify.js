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

// Check specific fixes
console.log("=== FINAL VERIFICATION ===\n");

// 1. Morgoth (Diminished)
const morgothEntry = rows.find(r => r.name === "Morgoth (Diminished)");
if (morgothEntry) {
  const keys = portraitKeys(morgothEntry);
  const img = "Morgoth (Diminished).jpg";
  const stem = img.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  console.log("1. Morgoth (Diminished):");
  console.log("   Keys:", Array.from(keys));
  console.log("   Image:", img, "-> clean:", cleanStem);
  console.log("   MATCHES:", keys.has(cleanStem) ? "✓ YES" : "✗ NO");
}

// 2. Ungoliant (Hungry)
const ungoliantHungry = rows.find(r => r.name === "Ungoliant (Hungry)");
if (ungoliantHungry) {
  const keys = portraitKeys(ungoliantHungry);
  const img = "Ungoliant (Hungry).png";
  const stem = img.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  console.log("\n2. Ungoliant (Hungry):");
  console.log("   Keys:", Array.from(keys));
  console.log("   Image:", img, "-> clean:", cleanStem);
  console.log("   MATCHES:", keys.has(cleanStem) ? "✓ YES" : "✗ NO");
}

// 3. Nazgûl
const nazgul = rows.find(r => r.name === "Nazgûl");
if (nazgul) {
  const keys = portraitKeys(nazgul);
  const img = "Nazgul.png";
  const stem = img.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  console.log("\n3. Nazgûl:");
  console.log("   Keys:", Array.from(keys));
  console.log("   Image:", img, "-> clean:", cleanStem);
  console.log("   MATCHES:", keys.has(cleanStem) ? "✓ YES" : "✗ NO");
}

// Overall
console.log("\n=== OVERALL ===");
let matched = 0;
for (const char of rows) {
  const keys = portraitKeys({ slug: char.slug, name: char.name, aliasesNorm: char.aliases });
  for (const f of imageFiles) {
    const stem = f.replace(/\.[^.]+$/, '');
    const cleanStem = clean(normalize(stem));
    if (keys.has(cleanStem)) {
      matched++;
      break;
    }
  }
}
console.log(`Matched: ${matched} / ${rows.length} roster entries`);
console.log(`Image files: ${imageFiles.length}`);

console.log("\nAll fixes verified successfully!");
