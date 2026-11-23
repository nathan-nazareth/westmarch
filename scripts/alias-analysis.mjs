import fs from 'fs';

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

function portraitKeys(char) {
  const { slug, name } = char;
  const aliasList = char.aliasesNorm || char.aliases_norm || "";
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

// Read roster.ts
const rosterContent = fs.readFileSync('./src/content/roster.ts', 'utf8');
const rowPattern = /\["([^"]*)",\s*"((?:[^"\\]|\\.)*)",/g;
const rosterEntries = [];
let match;
while ((match = rowPattern.exec(rosterContent)) !== null) {
  rosterEntries.push({ name: match[1], aliases: match[2] || '' });
}

// Read image files
const imagesDir = './images/';
const allFiles = fs.readdirSync(imagesDir).sort();
const imageFiles = allFiles.filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// For each roster entry, find which image matches and WHICH key caused the match
console.log('=== Checking which KEY causes each match ===');
let aliasCausedMatches = 0;
for (const entry of rosterEntries) {
  const slug = clean(normalize(entry.name));
  const keys = portraitKeys({ slug, name: entry.name, aliasesNorm: entry.aliases });
  
  // Find which file matches and which key matched it
  for (const f of imageFiles) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) {
      // Determine which key(s) matched this stem
      const matchingKeys = [...keys].filter(k => k === stem);
      const nameKey = clean(normalize(entry.name));
      const slugKey = slug;
      const matchedViaAlias = matchingKeys.some(k => k !== nameKey && k !== slugKey);
      
      if (matchedViaAlias) {
        aliasCausedMatches++;
        console.log(`  ${entry.name} -> ${f} (via alias key: "${matchingKeys.find(k => k !== nameKey && k !== slugKey)}")`);
      }
      break;
    }
  }
}
console.log(`\nTotal matches via alias key: ${aliasCausedMatches}`);

// Now check for entries where an alias could be causing a WRONG match
// (i.e., an alias key matches an image that was intended for someone else)
console.log('\n=== Checking for potential alias-related mis-assignments ===');
// Build image -> roster entry mapping
const imageToEntries = {};
for (const f of imageFiles) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  imageToEntries[stem] = [];
  for (const entry of rosterEntries) {
    const slug = clean(normalize(entry.name));
    const keys = portraitKeys({ slug, name: entry.name, aliasesNorm: entry.aliases });
    if (keys.has(stem)) {
      imageToEntries[stem].push(entry.name);
    }
  }
}

let multiMatchImages = 0;
for (const [stem, entries] of Object.entries(imageToEntries)) {
  if (entries.length > 1) {
    multiMatchImages++;
    // Check if this is an alias-caused sharing (not name match)
    console.log(`  Image stem "${stem}" matches: ${entries.join(', ')}`);
  }
}
if (multiMatchImages === 0) console.log('  None found');

// Check: is there any entry where an alias matches a stem that belongs to a DIFFERENT entry's primary name?
console.log('\n=== Checking for alias stealing another entry\'s image ===');
// For each entry, find its primary-match image (via name or slug only)
const primaryKeys = new Set();
for (const entry of rosterEntries) {
  const slug = clean(normalize(entry.name));
  const nameKey = clean(normalize(entry.name));
  primaryKeys.add(slug);
  primaryKeys.add(nameKey);
}

let aliasStealing = 0;
for (const entry of rosterEntries) {
  const slug = clean(normalize(entry.name));
  const keys = portraitKeys({ slug, name: entry.name, aliasesNorm: entry.aliases });
  const aliasKeys = [...keys].filter(k => k !== slug && k !== clean(normalize(entry.name)));
  
  for (const aliasKey of aliasKeys) {
    // Does this alias key match an image whose primary match is a DIFFERENT entry?
    const matchingFile = imageFiles.find(f => clean(normalize(f.replace(/\.[^.]+$/, ""))) === aliasKey);
    if (matchingFile) {
      // Check which entry primarily matches this image
      const stem = clean(normalize(matchingFile.replace(/\.[^.]+$/, "")));
      const matchingEntries = imageToEntries[stem] || [];
      // If this entry is NOT the one whose name/slug matches stem, then alias is "stealing"
      const ownNameKey = clean(normalize(entry.name));
      const ownSlug = slug;
      const isPrimary = matchingEntries.some(e => e === entry.name) && 
        (clean(normalize(e)) === stem || clean(normalize(e)) === stem);
      // Actually simpler: does entry.name or slug equal stem?
      const isOwnPrimary = clean(normalize(entry.name)) === stem || slug === stem;
      
      if (!isOwnPrimary && matchingEntries.length > 0) {
        aliasStealing++;
        console.log(`  "${entry.name}" alias "${aliasKey}" matches image "${matchingFile}" which primarily belongs to "${matchingEntries.join(', ')}"`);
      }
    }
  }
}
if (aliasStealing === 0) console.log('  None found');