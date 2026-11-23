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

// Check each roster entry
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
    unmatched.push({ name: char.name, slug: char.slug, keys: Array.from(keys) });
  }
}

console.log("=== VERIFICATION SUMMARY ===");
console.log(`Roster entries: ${rows.length}`);
console.log(`Image files: ${imageFiles.length}`);
console.log(`Matched: ${matched.size}`);
console.log(`Unmatched: ${unmatched.length}`);

console.log("\n=== PROBLEMATIC CASES ===");

// Check Morgoth
console.log("\n1. Morgoth (Diminished):");
console.log("   Image 'Morgoth.jpg' normalizes to 'morgoth'");
const morgoth = portraitKeys({ slug: "morgoth-diminished", name: "Morgoth (Diminished)", aliasesNorm: "Morgoth,Bauglir,the Enemy,Melkor diminished" });
console.log("   Keys:", Array.from(morgoth));
console.log("   Matches: " + morgoth.has("morgoth"));

// Check Melkor (Prime)
console.log("\n2. Melkor (Prime):");
console.log("   Image 'Melkor (Prime).jpg' normalizes to 'melkorprime'");
const melkor = portraitKeys({ slug: "melkor-prime", name: "Melkor (Prime)", aliasesNorm: "Melkor,Morgoth Prime,Prime,Bauglir,the Enemy" });
console.log("   Keys:", Array.from(melkor));
console.log("   Matches: " + melkor.has("melkorprime"));

// Check Ungoliant
console.log("\n3. Ungoliant variants:");
const ungoliantHungry = portraitKeys({ slug: "ungoliant-hungry", name: "Ungoliant (Hungry)", aliasesNorm: "Ungoliant,Ungoliant Hungry,spider of the void,devourer of light" });
const ungoliantUnlight = portraitKeys({ slug: "ungoliant-unlight", name: "Ungoliant (Unlight)", aliasesNorm: "Ungoliant the Unlight,Ungoliant Unlight,spider of the void unlight,weaver of shadows" });

console.log("   Hungry keys:", Array.from(ungoliantHungry));
console.log   ("   Unlight keys:", Array.from(ungoliantUnlight));
console.log("   Image 'Ungoliant.png' -> ungoliant", "Matches Hungry:", ungoliantHungry.has("ungoliant"));
console.log("   Image 'Ungoliant (Unlight).png' -> ungoliantunlight", "Matches Unlight:", ungoliantUnlight.has("ungoliantunlight"));

// Check Mablung
console.log("\n4. Mablung variants:");
const mablung1 = portraitKeys({ slug: "mablung", name: "Mablung", aliasesNorm: "of the Heavy Hand,Mablung of Doriath" });
const mablung2 = portraitKeys({ slug: "mablung-of-ithilien", name: "Mablung of Ithilien", aliasesNorm: "" });

console.log("   Mablung keys:", Array.from(mablung1));
console.log("   Mablung of Ithilien keys:", Array.from(mablung2));
console.log("   Image 'Mablung of Doriath.svg' -> mablungofdoriath", "Matches Mablung:", mablung1.has("mablungofdoriath"));
console.log("   Image 'Mablung of Ithilien.png' -> mablungofithilien", "Matches Mablung of Ithilien:", mablung2.has("mablungofithilien"));

console.log("\n=== UNMATCHED ROSTER ENTRIES (will use SVG monogram) ===");
for (const u of unmatched) {
  console.log(`   ${u.name} (slug: ${u.slug})`);
}

// Check for orphan images (images that don't match any roster entry)
console.log("\n=== ORPHAN IMAGES (no roster match) ===");
const matchedImages = new Set();
for (const char of rows) {
  const keys = portraitKeys({ slug: char.slug, name: char.name, aliasesNorm: char.aliases });
  for (const f of imageFiles) {
    const stem = f.replace(/\.[^.]+$/, '');
    const cleanStem = clean(normalize(stem));
    if (keys.has(cleanStem)) {
      matchedImages.add(f);
      break;
    }
  }
}

const orphans = imageFiles.filter(f => !matchedImages.has(f));
if (orphans.length > 0) {
  for (const o of orphans) {
    console.log(`   ${o}`);
  }
} else {
  console.log("   None");
}
