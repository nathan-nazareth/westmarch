const { Database } = require("bun:sqlite");
const db = new Database("db/duels.db", { readonly: true });
const chars = db.prepare("SELECT name, aliases_norm FROM characters WHERE name LIKE '%Gandalf%'").all();
db.close();
console.log(JSON.stringify(chars, null, 2));
