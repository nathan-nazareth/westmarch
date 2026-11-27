import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters WHERE slug IN ('gandalf', 'gandalf-the-grey')").all();
db.close();
const files = readdirSync("images");

for (const c of chars) {
  const file = matchPortraitFile(files, portraitKeys(c));
  console.log(`${c.slug} -> ${file}`);
}
