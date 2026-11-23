import { db } from './src/db/index.js';
const rows = db.query("SELECT slug, name, books, guide_desc, guide_deep FROM characters").all();
for (const r of rows) console.log(JSON.stringify(r));
