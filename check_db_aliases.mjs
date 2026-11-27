import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters WHERE slug IN ('mablung-of-ithilien', 'finduilas-of-dol-amroth', 'ungoliant-unlight')").all();
console.log(JSON.stringify(chars, null, 2));
db.close();