import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('db/duels.db', { readOnly: true });
const rows = db.prepare('SELECT slug, name, aliases_norm FROM characters WHERE slug IN ("aerin", "dis", "thrain-i", "tar-miriel", "tar-atanamir", "erendis", "lothiriel", "ioreth", "old-noakes", "will-whitfoot", "ted-sandyman")').all();
db.close();
for (const r of rows) {
  console.log(`slug='${r.slug}' name='${r.name}' aliases_norm='${r.aliases_norm}'`);
}