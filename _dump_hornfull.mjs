import { db } from './src/db/index.js';
const r = db.query("SELECT slug, name, books, guide_desc, guide_deep FROM characters WHERE slug='horn-of-the-mark'").get();
console.log("DESC: "+r.guide_desc);
console.log("DEEP: "+r.guide_deep);
