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
const allFiles = fs.readdirSync(imagesDir);
const imageFiles = allFiles.filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Build reverse mapping: image stem -> which roster entries it matches
const imageToRoster = {};
for (const f of imageFiles) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  imageToRoster[stem] = [];
}

for (const entry of rosterEntries) {
  const slug = clean(normalize(entry.name));
  const keys = portraitKeys({ slug, name: entry.name, aliasesNorm: entry.aliases });
  for (const f of imageFiles) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) {
      imageToRoster[stem].push(entry.name);
    }
  }
}

// Report images that match multiple roster entries (potential alias issues)
console.log('=== Images matching MULTIPLE roster entries ===');
let multiCount = 0;
for (const [stem, names] of Object.entries(imageToRoster)) {
  if (names.length > 1) {
    multiCount++;
    console.log('  "' + stem + '" matches: ' + names.join(', '));
  }
}
if (multiCount === 0) console.log('  None found');

// Report images that match NO roster entry (true orphans)
console.log('\n=== Images matching NO roster entry ===');
let orphanCount = 0;
for (const [stem, names] of Object.entries(imageToRoster)) {
  if (names.length === 0) {
    // Find the actual filename
    const file = imageFiles.find(f => clean(normalize(f.replace(/\.[^.]+$/, ""))) === stem);
    orphanCount++;
    console.log('  "' + stem + '" -> file: ' + file);
  }
}
if (orphanCount === 0) console.log('  None found (besides intentional placeholders)');

// Check specific near-misses for missing entries
console.log('\n=== Near-miss analysis for missing entries ===');
const missing = ['Gandalf', 'Aerin', 'Finduilas', 'Tar-Míriel', 'Tar-Atanamir', 'Erendis', 'Lothíriel', 'Ioreth', 'Old Noakes', 'Will Whitfoot', 'Ted Sandyman', 'Dís', 'Thrain I'];

for (const mName of missing) {
  const entry = rosterEntries.find(e => e.name === mName);
  if (!entry) continue;
  const slug = clean(normalize(mName));
  const keys = portraitKeys({ slug, name: mName, aliasesNorm: entry.aliases });
  
  // Find images whose stem is "close" to any key
  const closeMatches = [];
  for (const key of keys) {
    for (const f of imageFiles) {
      const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
      // Check if stem contains key or key contains stem (substring match)
      if (stem.includes(key) || key.includes(stem)) {
        closeMatches.push(f + ' (stem: ' + stem + ', key: ' + key + ')');
      }
    }
  }
  if (closeMatches.length > 0) {
    console.log('  ' + mName + ':');
    for (const cm of closeMatches) {
      console.log('    -> ' + cm);
    }
  }
}

// Check for potential alias collision: is there any roster entry whose alias matches another entry's name/slug?
console.log('\n=== Potential alias blocking issues ===');
// Build set of all keys from all entries
const allKeys = new Map(); // key -> [entry names]
for (const entry of rosterEntries) {
  const slug = clean(normalize(entry.name));
  const keys = portraitKeys({ slug, name: entry.name, aliasesNorm: entry.aliases });
  for (const k of keys) {
    if (!allKeys.has(k)) allKeys.set(k, []);
    allKeys.get(k).push(entry.name);
  }
}

let collisionCount = 0;
for (const [key, names] of allKeys.entries()) {
  if (names.length > 1) {
    collisionCount++;
    console.log('  Key "' + key + '" shared by: ' + names.join(', '));
  }
}
if (collisionCount === 0) console.log('  None found');