const { Database } = require("bun:sqlite");
const db = new Database("./db/duels.db");
const row = db.query("SELECT word, gloss FROM dictionary WHERE word = 'were-worms'").get();
console.log("Word:", row.word);
console.log("Gloss length:", row.gloss.length);
console.log("First 500 chars:", row.gloss.substring(0, 500));
console.log("Last 200 chars:", row.gloss.substring(row.gloss.length - 200));