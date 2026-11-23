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

// Debug Gandalf specifically
const gandalfEntry = rosterEntries.find(e => e.name === 'Gandalf');
console.log('Gandalf entry:', JSON.stringify(gandalfEntry));
const slug = clean(normalize(gandalfEntry.name));
const keys = portraitKeys({ slug, name: gandalfEntry.name, aliasesNorm: gandalfEntry.aliases });
console.log('Gandalf keys:', [...keys].sort());
console.log('');

// Check Gandalf the Grey.png
const gandalfFile = imageFiles.find(f => f.toLowerCase().includes('gandalf'));
console.log('Gandalf image files:', gandalfFile);
for (const gf of gandalfFile) {
  const stem = clean(normalize(gf.replace(/\.[^.]+$/, "")));
  console.log('  File:', gf, 'stem:', stem, 'in keys:', keys.has(stem));
}

// Now run full audit
let matched = 0;
let unresolved = [];
const matchedFilesSet = new Set();

for (const entry of rosterEntries) {
  const slug = clean(normalize(entry.name));
  const keys = portraitKeys({ slug, name: entry.name, aliasesNorm: entry.aliases });
  const file = matchPortraitFile(imageFiles, keys);
  if (file) {
    matched++;
    matchedFilesSet.add(file);
  } else {
    unresolved.push(entry);
  }
}

console.log('\n=== RESULTS ===');
console.log('Roster entries with matching image:', matched);
console.log('Roster entries WITHOUT matching image:', unresolved.length);
for (const u of unresolved) {
  console.log('  MISSING:', u.name);
}

const orphans = imageFiles.filter(f => !matchedFilesSet.has(f));
console.log('\nOrphan images:', orphans.length);
for (const o of orphans) console.log('  Orphan:', o);