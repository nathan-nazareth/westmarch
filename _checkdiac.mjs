import { db } from './src/db/index.js';
const rows = db.query("SELECT slug, name, books, guide_desc FROM characters").all();
const diacriticNames = rows.filter(r => /[áéíóúýàèìòùâêîôûäëïöüñãõç]/.test(r.name));
for (const r of diacriticNames) console.log(r.slug+" | "+r.name+" | "+r.books+" | "+r.guide_desc.slice(0,80));
