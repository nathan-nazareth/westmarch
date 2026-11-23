import { DatabaseSync } from 'node:sqlite';
import { matchPortraitFile } from './src/portrait.js';
import { readdirSync } from 'fs';

const db = new DatabaseSync('db/duels.db', { readOnly: true });
const chars = db.prepare('SELECT slug, name, aliases_norm FROM characters').all();
db.close();

const files = readdirSync('images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Test specific characters
const testCases = ['melkor-prime', 'morgoth-diminished', 'ungoliant-hungry', 'ungoliant-unlight', 'gandalf-the-grey', 'finduilas', 'dis', 'tom'];

function normalize(s) { return String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }
function clean(s) { return s.replace(/[^a-z0-9]+/g, ""); }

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

for (const slug of testCases) {
  const c = chars.find(ch => ch.slug === slug);
  if (!c) {
    console.log(slug + ': not found in DB');
    continue;
  }
  const keys = portraitKeys(c);
  const file = matchPortraitFile(files, keys);
  console.log(c.name + ' (slug:' + slug + '):');
  console.log('  keys: ' + Array.from(keys).join(', '));
  console.log('  matched to: ' + (file ?? 'NONE'));
  console.log();
}