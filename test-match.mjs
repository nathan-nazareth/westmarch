import { DatabaseSync } from 'node:sqlite';
import { readdirSync } from 'fs';
import { portraitKeys, matchPortraitFile } from './src/portrait.js';

function clean(s) {
  return s.replace(/[^a-z0-9]+/g, "");
}

function normalize(s) {
  return String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

const db = new DatabaseSync('db/duels.db', { readOnly: true });
const chars = db.prepare('SELECT slug, name, aliases_norm FROM characters').all();
db.close();

const files = readdirSync('images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Test specific characters
const testNames = ['Ungoliant (Hungry)', 'Melkor (Prime)', 'Gandalf the Grey', 'Tom', 'Dís', 'Mablung', 'Finduilas'];
for (const c of chars) {
  if (testNames.includes(c.name)) {
    const keys = portraitKeys(c);
    const file = matchPortraitFile(files, keys);
    console.log(`${c.name} (slug: ${c.slug}): matched to ${file ?? 'NONE'}`);
    console.log(`  keys: ${Array.from(keys).join(', ')}`);
    // Show which files have stems that could match
    for (const f of files) {
      const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
      for (const key of keys) {
        if (stem === key) {
          console.log(`  MATCH: ${f} -> stem ${stem} === key ${key}`);
        }
      }
    }
    console.log();
  }
}