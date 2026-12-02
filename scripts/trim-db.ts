import { Database } from "bun:sqlite";

const db = new Database("db/duels.db");
// Truncate rows outside the cap window (newest 2048)
const maxId = (db.query("SELECT MAX(id) AS m FROM fights").get() as { m: number }).m!;
const keepFrom = maxId - 2048;
db.exec(`DELETE FROM fights WHERE id <= ${keepFrom}`);
const count = (db.query("SELECT COUNT(*) AS n FROM fights").get() as { n: number }).n;
console.log(`trimmed to ${count} rows`);
db.close();
