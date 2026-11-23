// Cross-check roster vs images
import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images");

console.log("=== Characters with NO matching image ===");
for (const c of chars) {
  const keys = portraitKeys(c);
  const file = matchPortraitFile(files, keys);
  if (!file) {
    console.log(`${c.slug} (${c.name})`);
    console.log("  Keys:", [...keys].join(", "));
  }
}
' 2>&1