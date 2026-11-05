const { Database } = require("bun:sqlite");
const db = new Database("./db/duels.db");
const schema = db.query("SELECT sql FROM sqlite_master WHERE type='table' AND name='dictionary'").get();
console.log(schema.sql);