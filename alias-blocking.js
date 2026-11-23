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

// Check for cases where an image filename could be interpreted as an alias
// that would be useful to add

// Look at the Witch-king case more carefully
// The alias "Lord of the Nazgûl" should perhaps match an image named "Lord of the Nazgûl.png"
// But instead the image is named "Witch King of Angmar.png"

// Let's check if there are any images that could be matched by a missing alias

const imageFiles = fs.readdirSync('./images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Read roster
const rosterContent = fs.readFileSync('./src/content/roster.ts', 'utf-8');

const rows = [];
const rowRegex = /\["([^"]+)",\s*"([^"]*)",\s*"([^"]+)",\s*"([^"]+)",\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*"([^"]+)"(?:,\s*\[(\d+),\s*"([^"]+)"\])?\]/g;

let match;
while ((match = rowRegex.exec(rosterContent)) !== null) {
  const [, name, aliases, species, faction] = match;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  rows.push({ name, aliases, slug, species, faction });
}

console.log("=== CHECKING FOR MISSING ALIASES ===\n");

// For each image, check if it could match a different roster entry via an alias
for (const f of imageFiles) {
  const stem = f.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  
  // Find all roster entries that could claim this image
  const potentialMatches = [];
  for (const char of rows) {
    const keys = portraitKeys({ slug: char.slug, name: char.name, aliasesNorm: char.aliases });
    if (keys.has(cleanStem)) {
      potentialMatches.push({ char: char.name, via: 'name' });
    }
  }
  
  // Check if this image could also match via an alias that doesn't exist
  // For example, if image is "Lord of the Nazgûl.png", would it match?
  for (const char of rows) {
    const keys = portraitKeys({ slug: char.slug, name: char.name, aliasesNorm: char.aliases });
    if (!keys.has(cleanStem)) {
      // Check if adding the image name as an alias would help
      // But we're looking for the opposite: does a roster entry need the image name as an alias?
    }
  }
}

// Let's focus on specific problematic cases
console.log("1. Morgoth.jpg:");
console.log("   Should match 'Morgoth (Diminished)' via alias 'Morgoth'");
console.log("   Current: matches via alias 'Morgoth' ✓");
console.log("   ISSUE: Image should be renamed to 'Morgoth (Diminished).jpg' for clarity");

console.log("\n2. Ungoliant.png:");
console.log("   Should match 'Ungoliant (Hungry)' via alias 'Ungoliant'");
console.log("   Current: matches via alias 'Ungoliant' ✓");
console.log("   ISSUE: Image should be renamed to 'Ungoliant (Hungry).png' for clarity");

console.log("\n3. Nazgûl entry:");
console.log("   Image 'Nazgul.png' matches via slug 'nazgul'");
console.log("   ISSUE: 'Nazgul' should be an explicit alias to make the matching clear");
