import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
db.exec("PRAGMA busy_timeout = 5000;");
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters WHERE slug IN ('gandalf', 'gandalf-the-grey')").all();
db.close();

for (const c of chars) {
  console.log(`${c.slug}: ${c.aliases_norm}`);
}
