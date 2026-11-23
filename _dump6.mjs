import { db } from './src/db/index.js';
const rows = db.query("SELECT slug, name, books, guide_desc, guide_deep FROM characters").all();
for (const r of rows) {
  const text = (r.guide_desc + " " + (r.guide_deep||"")).toLowerCase();
  if (text.includes("numenor") || text.includes("númenor")) {
    console.log(r.slug+" | "+r.name+" | books="+r.books);
    console.log("  DESC: "+r.guide_desc);
    console.log("  DEEP: "+(r.guide_deep||"").slice(0,200));
    console.log();
  }
}
