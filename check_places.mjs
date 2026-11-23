import Database from 'bun:sqlite';
const db = new Database('db/duels.db');
const places = db.prepare('SELECT slug, name FROM places').all();
const chars = db.prepare('SELECT slug, name, faction FROM characters WHERE slug = "eowyn"').all();
for (const c of chars) {
  console.log("CHAR: " + c.slug + " | " + c.name + " | faction: " + c.faction);
}
function factionKey(f) {
  return f
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s*\([^)]*\)\s*/g, " ")
    .replace(/^the\s+/, "")
    .replace(/[^a-z0-9]+/g, "");
}
const targetKey = factionKey("Rohan");
console.log("Target key: " + targetKey);
for (const p of places) {
  const k = factionKey(p.name);
  if (k === targetKey) {
    console.log("MATCH: " + p.slug + " | " + p.name + " -> " + k);
  }
}
