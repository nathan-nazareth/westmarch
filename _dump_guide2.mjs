import { db } from './src/db/index.js';
const rows = db.query("SELECT slug, name, books, guide_desc FROM characters ORDER BY slug").all();
for (const r of rows) console.log(r.slug + " | " + r.books + " | " + r.name + " | " + r.guide_desc);
