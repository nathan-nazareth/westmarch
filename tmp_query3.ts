import { db } from './src/db/index.ts';
// Check all tables
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
console.log('Tables:', tables.map(t => t.name).join(', '));

// Check the characters table
const chars = db.prepare('SELECT slug, name FROM characters ORDER BY slug').all();
console.log('\nCharacters:', chars.length);
chars.forEach(c => console.log(c.slug));
