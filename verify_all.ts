import Database from "bun:sqlite";
const db = new Database("db/duels.db");

for (const slug of ["halls-of-mandos", "mithrim", "nan-dungortheb", "sirion"]) {
  const p = db.query("SELECT slug, name, deep FROM places WHERE slug = ?").get(slug);
  console.log(`${p.slug} (${p.name}): len=${p.deep?.length || 0}`);
  console.log(`  ${p.deep?.substring(0, 200)}`);
  console.log();
}

const sirionRegion = db.query("SELECT region FROM places WHERE slug = 'sirion'").get();
console.log("Sirion region:", sirionRegion);
