const { Database } = require("bun:sqlite");
const db = new Database("./db/duels.db");
const tables = db.query("SELECT name FROM sqlite_master WHERE type='table'").all();
console.log("Tables:", tables);