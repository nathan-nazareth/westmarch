import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("db/duels.db", { readOnly: true });
const names = ['horn-of-the-mark','arkenstone','sceptre-of-annuminas','anduril'];
for (const n of names) {
  const r = db.prepare('SELECT * FROM characters WHERE slug=?').get(n);
  console.log(n, "=>", r ? JSON.stringify(r) : "NOT FOUND");
}
db.close();