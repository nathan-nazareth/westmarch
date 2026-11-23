import Database from "bun:sqlite";

const db = new Database("db/duels.db");
const rows = db.query('SELECT slug, books, guide_desc, guide_deep FROM characters WHERE slug IN ("gwaihir", "landroval", "beruthiel", "mablung-of-ithilien", "aragorn") ORDER BY slug').all();
rows.forEach(r => console.log(r.slug + " | " + (r.books || '') + " | " + r.guide_desc.slice(0,120) + "..."));
