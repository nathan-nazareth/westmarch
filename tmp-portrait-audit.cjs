const { DatabaseSync } = require('node:sqlite');
const { readdirSync } = require('node:fs');

const norm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean2 = (s) => s.replace(/[^a-z0-9]+/g, "");

function getPortraitKeys(char) {
  const { slug, name } = char;
  const aliasList = char.aliases_norm ?? "";
  const keys = new Set([clean2(slug), clean2(norm(name))]);
  for (const a of String(aliasList).split(",")) {
    const t = clean2(a.trim());
    if (t) keys.add(t);
  }
  return keys;
}

function matchFile(files, keys) {
  for (const f of files) {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
    const stem = clean2(norm(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) return f;
  }
  return null;
}

const db = new DatabaseSync('db/duels.db', { readOnly: true });
const chars = db.prepare('SELECT slug, name, aliases_norm FROM characters').all();
db.close();
const files = readdirSync('images');
console.log('Total image files:', files.length);
console.log('Total characters/items:', chars.length);

const noMatch = [];
const matched = [];
for (const c of chars) {
  const file = matchFile(files, getPortraitKeys(c));
  if (file) {
    matched.push({ slug: c.slug, file });
  } else {
    noMatch.push(c.slug);
  }
}

console.log('\n=== Characters WITHOUT portraits ===');
noMatch.forEach(s => console.log('  ' + s));
console.log('\nCount:', noMatch.length);

// Orphans
const matchedStems = new Set();
for (const m of matched) {
  const f = m.file;
  const stem = clean2(norm(f.replace(/\.[^.]+$/, "")));
  matchedStems.add(stem);
}

const orphans = [];
for (const f of files) {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
  const stem = clean2(norm(f.replace(/\.[^.]+$/, "")));
  let found = false;
  for (const c of chars) {
    if (getPortraitKeys(c).has(stem)) {
      found = true;
      break;
    }
  }
  if (!found) {
    orphans.push({ file: f, stem });
  }
}

console.log('\n=== ORPHAN images (not matched by any character) ===');
orphans.forEach(o => console.log('  ' + o.file + ' (stem: ' + o.stem + ')'));
console.log('\nCount:', orphans.length);

// Duplicates
const fileToChars = {};
for (const m of matched) {
  const f = m.file;
  if (!fileToChars[f]) fileToChars[f] = [];
  fileToChars[f].push(m.slug);
}
const duplicates = Object.entries(fileToChars).filter(([k, v]) => v.length > 1);
if (duplicates.length) {
  console.log('\n=== DUPLICATE matches (same image claimed by multiple characters) ===');
  duplicates.forEach(([file, slugs]) => console.log('  ' + file + ': ' + slugs.join(', ')));
}
