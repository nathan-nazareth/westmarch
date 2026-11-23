import Database from 'bun:sqlite';
const db = new Database('db/duels.db');
const places = db.prepare('SELECT slug, name, deep FROM places WHERE deep IS NOT NULL AND length(deep) >= 40 ORDER BY length(deep)').all();
for (const p of places) {
  const len = p.deep.length;
  if (len < 100) {
    console.log(p.slug + ' | ' + p.name + ' | deep length: ' + len + ' | ' + (p.deep || '(NULL)').substring(0, 80));
  }
}
