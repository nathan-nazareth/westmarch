import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters WHERE slug IN ('gandalf', 'gandalf-the-grey')").all();
db.close();

for (const c of chars) {
  console.log(`${c.slug}: ${c.aliases_norm}`);
}
