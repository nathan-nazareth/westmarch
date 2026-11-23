import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('db/duels.db', { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters WHERE slug LIKE 'tom%'").all();
db.close();
console.log(JSON.stringify(chars, null, 2));