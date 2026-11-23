import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const names = ['aerin','tar-miriel','tar-atanamir','endoris','lothiriel','grima','ioreth','old-noakes','will-whitfoot','ted-sandyman','dis','horn-of-the-mark','arkenstone','sceptre-of-annuminas','anduril'];
for (const n of names) {
  const r = db.prepare('SELECT slug,name,aliases_norm FROM characters WHERE slug=?').get(n);
  console.log(n, "=>", r ? JSON.stringify(r) : "NOT FOUND");
}
db.close();

// also list files that look like they might match
const files = readdirSync("images");
console.log("\nFiles possibly relevant:");
for (const f of files) {
  const lower = f.toLowerCase();
  for (const n of ['aerin','miriel','atanamir','lothiriel','grima','wormtongue','ioreth','noakes','whitfoot','sandyman','dis','horn','arken','sceptre','anduril']) {
    if (lower.includes(n)) console.log("  ", f);
  }
}