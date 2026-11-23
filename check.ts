import { db } from "./src/db/index.ts";
const chars = db.query("SELECT slug, name, aliases_norm FROM characters").all();
console.log("Count:", chars.length);
for (const c of chars) {
  console.log(c.slug + " | " + c.name + " | " + c.aliases_norm);
}
