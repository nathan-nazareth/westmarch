// ─── Standalone backup CLI — thin wrapper over src/db/backup.ts ───────────
import { join } from "node:path";
import { backupDatabase } from "../src/db/backup.js";
import { db } from "../src/db/index.js";

const ROOT = join(import.meta.dir, "..");

function timestamp(): string {
  const now = new Date();
  return now.toISOString().replace(/[:.]/g, "-").slice(0, 19);
}

if (import.meta.main) {
  const path = await backupDatabase(join(ROOT, "data", "backups", `duels-${timestamp()}.db`));
  console.log(`✅ Snapshot at ${path}`);
  db.close();
}
