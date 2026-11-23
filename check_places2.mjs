import Database from 'bun:sqlite';
const db = new Database('db/duels.db');
const chars = db.prepare('SELECT slug, name, faction FROM characters WHERE faction = "Rohan" ORDER BY name').all();
console.log("Count of fighters with faction Rohan: " + chars.length);
for (const c of chars) {
  console.log("  " + c.slug + " | " + c.name);
}
