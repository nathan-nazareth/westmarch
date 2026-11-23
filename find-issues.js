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

// Find potential issues

console.log("=== POTENTIAL FIXES ===\n");

// 1. Check for images that could be renamed to match their primary roster entry
console.log("1. Images that could be renamed to match primary name:");

for (const f of imageFiles) {
  const stem = f.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  
  // Find which roster entry matches
  for (const char of rows) {
    const keys = portraitKeys({ slug: char.slug, name: char.name, aliasesNorm: char.aliases });
    if (keys.has(cleanStem)) {
      // Check if the image stem matches the name (after clean)
      const cleanName = clean(normalize(char.name));
      if (cleanStem === cleanName) {
        // Perfect match, check if filename matches name exactly (after clean)
        // If stem has spaces/parens but matches, could be renamed
        const nameCleanNoSpace = clean(name.toLowerCase());
        if (stem !== char.name) {
          console.log(`  ${f} matches "${char.name}" (name clean: ${cleanName})`);
        }
      }
      break;
    }
  }
}

// 2. Check for specific cases
console.log("\n2. Specific cases to consider:");

// Morgoth vs Morgoth (Diminished)
console.log("  Morgoth.jpg:");
console.log("    - Matches 'Morgoth (Diminished)' via alias 'Morgoth'");
console.log("    - Could be renamed to 'Morgoth (Diminished).jpg' for clarity");

// Melkor vs Melkor (Prime)
console.log("  Melkor (Prime).jpg:");
console.log("    - Already matches 'Melkor (Prime)' correctly");

// Ungoliant
console.log("  Ungoliant.png:");
console.log("    - Matches 'Ungoliant (Hungry)' via alias 'Ungoliant'");
console.log("    - Could be renamed to 'Ungoliant (Hungry).png' for clarity");

// 3. Check for potential alias issues
console.log("\n3. Potential alias issues:");

// Check if there are any aliases that are blocking matches
// (An alias that should help but doesn't because of normalization issues)

// Look for cases where the image name is close to but not exactly matching
for (const f of imageFiles) {
  const stem = f.replace(/\.[^.]+$/, '');
  const cleanStem = clean(normalize(stem));
  
  for (const char of rows) {
    const keys = portraitKeys({ slug: char.slug, name: char.name, aliasesNorm: char.aliases });
    
    // Check if the character name normalizes to something close to the image stem
    const cleanName = clean(normalize(char.name));
    
    // If not an exact match, might be a potential alias issue
    if (cleanName !== cleanStem && !keys.has(cleanStem)) {
      // Check if adding the image stem as an alias would help
      // But we're looking for the opposite: does adding a missing alias help?
    }
  }
}

// 4. Check for orphan-like issues
console.log("\n4. Images with unusual naming patterns:");

for (const f of imageFiles) {
  const stem = f.replace(/\.[^.]+$/, '');
  const ext = f.split('.').pop().toLowerCase();
  
  // Check for mixed case extensions
  if (ext === 'jpeg' || ext === 'jpg') {
    // These are fine
  } else if (ext === 'JPG' || ext === 'JPEG') {
    console.log(`  ${f} has uppercase extension`);
  }
  
  // Check for files with special characters that might cause issues
  if (/[àáäâãåāæçèéëêìíïîòóöôõūüŵÿðθ]/.test(stem)) {
    // These are handled by normalization, but worth noting
  }
}
