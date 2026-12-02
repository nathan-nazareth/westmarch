import { Database } from "bun:sqlite";
import { readFileSync, writeFileSync } from "node:fs";

const db = new Database("db/duels.db");
db.exec("VACUUM;");
console.log("vacuumed");
db.close();
writeFileSync("db/duels.db", readFileSync("db/duels.db"));
console.log("written");
