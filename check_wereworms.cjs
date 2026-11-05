const { Database } = require("bun:sqlite");
const db = new Database("./db/duels.db");
const row = db.query("SELECT name, text FROM dictionary WHERE name = 'were-worms'").get();
console.log("Name:", row.name);
console.log("Text length:", row.text.length);
console.log("First 500 chars:", row.text.substring(0, 500));
console.log("Last 200 chars:", row.text.substring(row.text.length - 200));