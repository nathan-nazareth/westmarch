import Database from "bun:sqlite";
const db = new Database("db/duels.db");
const count = db.query("SELECT COUNT(*) as n FROM places").get();
console.log("Places count:", count.n);
const sirion = db.query("SELECT * FROM places WHERE slug = 'sirion'").get();
console.log("Sirion:", sirion);
const halls = db.query("SELECT deep FROM places WHERE slug = 'halls-of-mandos'").get();
console.log("Halls deep:", halls);
