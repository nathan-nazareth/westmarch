import { Database } from "bun:sqlite";
import { join } from "node:path";

const DB_PATH = join(import.meta.dir, "db", "duels.db");
const db = new Database(DB_PATH);
const rows = db.query('SELECT slug, guide_desc, guide_deep, books FROM characters WHERE guide_desc IS NOT NULL ORDER BY slug LIMIT 50').all();
console.log(JSON.stringify(rows, null, 2));
