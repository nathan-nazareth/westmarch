import { db } from './src/db/index.js';
const rows = db.query("SELECT slug, name, books, guide_desc FROM characters").all();
for (const r of rows) {
  const d = r.guide_desc.toLowerCase();
  if (/\b(fell|died|death|slain|killed|perished|never seen again|never returned|was slain|fell at|met his end|ended|end of)\b/.test(d)) {
    console.log(r.slug+" | "+r.name+" | "+r.books+" | "+r.guide_desc);
  }
}
