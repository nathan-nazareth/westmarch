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

// Check Morgoth (Diminished)
console.log("=== VERIFICATION ===\n");

const morgothEntry = rows.find(r => r.name === "Morgoth (Diminished)");
if (morgothEntry) {
  const keys = portraitKeys(morgothEntry);
  console.log("Morgoth (Diminished):");
  console.log("  Keys:", Array.from(keys));
  
  const morgothImg = "Morgoth (Diminished).jpg";
  const stem = morgothImg.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  console.log("  Image '" + morgothImg + "' -> clean:", cleanStem);
  console.log("  Matches:", keys.has(cleanStem));
}

console.log("");

const ungoliantHungry = rows.find(r => r.name === "Ungoliant (Hungry)");
if (ungoliantHungry) {
  const keys = portraitKeys(ungoliantHungry);
  console.log("Ungoliant (Hungry):");
  console.log("  Keys:", Array.from(keys));
  
  const ungoliantImg = "Ungoliant (Hungry).png";
  const stem = ungoliantImg.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  console.log("  Image '" + ungoliantImg + "' -> clean:", cleanStem);
  console.log("  Matches:", keys.has(cleanStem));
}

console.log("");

const nazgul = rows.find(r => r.name === "Nazgûl");
if (nazgul) {
  const keys = portraitKeys(nazgul);
  console.log("Nazgûl:");
  console.log("  Keys:", Array.from(keys));
  
  const nazgulImg = "Nazgul.png";
  const stem = nazgulImg.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  console.log("  Image '" + nazgulImg + "' -> clean:", cleanStem);
  console.log("  Matches:", keys.has(cleanStem));
}

// Overall check
console.log("\n=== OVERALL CHECK ===");
const matched = new Set();
const unmatched = [];

for (const char of rows) {
  const keys = portraitKeys({ slug: char.slug, name: char.name, aliasesNorm: char.aliases });
  let found = null;
  for (const f of imageFiles) {
    const stem = f.replace(/\.[^.]+$/, '');
    const cleanStem = clean(normalize(stem));
    if (keys.has(cleanStem)) {
      found = f;
      break;
    }
  }
  if (found) {
    matched.add(char.name);
  } else {
    unmatched.push(char.name);
  }
}

console.log("Matched:", matched.size, "/", rows.length);
console.log("Unmatched:", unmatched.length);
if (unmatched.length > 0) {
  console.log("Unmatched entries:", unmatched.join(", "));
}
