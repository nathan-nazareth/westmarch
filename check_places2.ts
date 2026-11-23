import { db } from "./src/db/index.js";

const places = db.prepare('SELECT slug, name, deep FROM places ORDER BY slug').all();
console.log("Total places in DB:", places.length);
for (const p of places) {
  const d = p.deep || '';
  if (d.length < 40) console.log(p.slug + ' | ' + p.name + ' | deep length: ' + d.length + ' | ' + d.substring(0, 80));
}
