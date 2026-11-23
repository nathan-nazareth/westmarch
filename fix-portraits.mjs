import { DatabaseSync } from 'node:sqlite';
import { portraitKeys } from './src/portrait.js';
import { readdirSync } from 'node:fs';

const db = new DatabaseSync('db/duels.db', { readOnly: true });
const chars = db.prepare('SELECT slug, name, aliases_norm FROM characters').all();
db.close();

const files = readdirSync('images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Check which files match which slugs
for (const c of chars) {
  const keys = portraitKeys(c);
  const file = files.find(f => {
    const stem = f.replace(/\.[^.]+$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '');
    return keys.has(stem);
  });
  if (!file) {
    console.log('MISSING:', c.slug, '|', c.name, '| keys:', Array.from(keys).slice(0,5).join(', '));
  }
}