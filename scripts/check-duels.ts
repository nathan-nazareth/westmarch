// Quick check of the 3 mismatched fighters' current DB stats
import { Database } from "bun:sqlite";
const db = new Database("./db/duels.db");
db.exec("PRAGMA busy_timeout = 30000;");
const names = ["eol", "helm-hammerhand", "túrin-turambar", "elros-tar-minyatur", "sauron"];
for (const slug of names) {
  const stmt = db.query(`SELECT * FROM characters WHERE slug = ?`);
  const r = stmt.get(slug) as any;
  console.log(r?.slug ?? "NOT FOUND", '|', r?.name, '| s=' + r?.strength, 'm=' + r?.mental, 'w=' + r?.weapon, 'a=' + r?.agility, 'e=' + r?.experience, 'age=' + r?.age, 'max=' + r?.max_age, 'vig=' + r?.vigor, 'p=' + r?.power);
}
