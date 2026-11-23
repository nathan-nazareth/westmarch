import Database from 'bun:sqlite';
const db = new Database('db/duels.db');
const places = db.prepare('SELECT slug, name, deep FROM places WHERE slug IN ("taniquetil", "ossiriand", "sarn-athrad", "barad-eithel", "arvernien", "ered-engrin", "icebay-of-forochel") ORDER BY slug').all();
for (const p of places) {
  console.log(p.slug + ' | ' + p.name + ' | deep length: ' + (p.deep ? p.deep.length : 0) + ' | region: N/A');
  console.log('  deep: ' + (p.deep || '(NULL)').substring(0, 120));
}
