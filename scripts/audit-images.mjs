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

console.log('=== ROSTER vs IMAGES AUDIT (post-fix) ===');
console.log('Total roster entries:', rosterEntries.length);
console.log('Total images:', imageFiles.length);

let matched = 0;
let unresolved = [];
const matchedFilesSet = new Set();
const fileToRosterCount = {};

for (const entry of rosterEntries) {
  const slug = clean(normalize(entry.name));
  const keys = portraitKeys({ slug, name: entry.name, aliasesNorm: entry.aliases });
  const file = matchPortraitFile(imageFiles, keys);
  if (file) {
    matched++;
    matchedFilesSet.add(file);
    fileToRosterCount[file] = (fileToRosterCount[file] || 0) + 1;
  } else {
    unresolved.push(entry);
    console.log('  MISSING:', entry.name, '| slug:', slug, '| aliases:', entry.aliases || '(none)');
  }
}

// Check orphans (images not matched to any roster)
const orphans = imageFiles.filter(f => !matchedFilesSet.has(f));

console.log('\n=== RESULTS ===');
console.log('Roster entries with matching image:', matched);
console.log('Roster entries WITHOUT matching image:', unresolved.length);
console.log('Orphan images (no roster match):', orphans.length);

// List orphans
if (orphans.length > 0) {
  console.log('\n--- Orphan images ---');
  for (const o of orphans) {
    console.log('  Orphan:', o);
  }
}

// Check duplicates (one image file for multiple roster entries)
const duplicates = Object.entries(fileToRosterCount).filter(([, c]) => c > 1);
if (duplicates.length > 0) {
  console.log('\n--- Duplicate images (one file for multiple roster entries) ---');
  for (const [file, count] of duplicates) {
    console.log('  ' + file + ' matches ' + count + ' fighters');
  }
}

console.log('\nTotal images matched to roster:', matchedFilesSet.size);

// Verify specific fixes
console.log('\n=== Fix Verification ===');
console.log('Eöl.png exists:', imageFiles.includes('Eöl.png'));
console.log('Eol.png exists:', imageFiles.includes('Eol.png'));
console.log('orphan-Night Shift.svg exists:', imageFiles.includes('orphan-Night Shift.svg'));
console.log('Night Shift.svg exists:', imageFiles.includes('Night Shift.svg'));