import Database from "bun:sqlite";

const db = new Database("db/duels.db");
// Get characters that have guide_desc and their books tag
const rows = db.query('SELECT slug, books, guide_desc, guide_deep FROM characters WHERE guide_desc IS NOT NULL AND guide_desc != "" ORDER BY slug').all();
rows.forEach(r => {
  const tag = r.books || 'MISSING';
  console.log(r.slug + " | books=" + tag + " | desc=" + r.guide_desc.slice(0,80).replace(/\n/g, ' ') + "...");
});
