import { Database } from "bun:sqlite";
const db = new Database("db/duels.db", { readonly: true });
const items = db.prepare("SELECT slug, name, aliases_norm FROM characters WHERE slug IN ('horn-of-the-mark', 'arkenstone', 'sceptre-of-annuminas', 'anduril')").all();
console.log(items);
db.close();