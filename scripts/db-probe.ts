import { Database } from "bun:sqlite";
const db = new Database("./db/duels.db", { readonly: true });
db.exec("PRAGMA busy_timeout = 30000;");
const row = db.query("SELECT slug, name, species, age, max_age, vigor, power FROM characters WHERE slug IN ('melkor-prime', 'bolg', 'thranduil', 'eowyn', 'witch-king-of-angmar')").all();
for (const r of row) {
  console.log(JSON.stringify(r, null, 2));
}