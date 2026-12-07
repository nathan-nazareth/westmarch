import Database from "bun:sqlite";
const database = new Database("db/duels.db");
const tables = database.query("SELECT name FROM sqlite_master WHERE type='table'").all();
console.log("Tables:", tables.map(t => t.name).join(", "));

const places = database.query("SELECT slug, name, deep, region FROM places ORDER BY slug").all();
console.log("Total places:", places.length);
console.log("");
console.log("=== Places with missing or thin deep (< 40 chars) ===");
places.filter(p => !p.deep || p.deep.length < 40).forEach(p => {
  console.log(`  ${p.slug} | ${p.name} | deep: ${p.deep ? p.deep.length : "NULL"} chars | region: ${p.region}`);
});
console.log("");
console.log("=== Places with missing or invalid region ===");
const validRegions = new Set([
  "Valinor & the Blessed Realm",
  "Beleriand — the Drowned West",
  "Númenor (Westernesse)",
  "Harad, Khand & Rhûn",
  "The Shire & Eriador",
  "The Misty Mountains & the North",
  "Rohan & Gondor",
  "Mordor"
]);
places.forEach(p => {
  if (!p.region || !validRegions.has(p.region)) {
    console.log(`  ${p.slug} | ${p.name} | region: ${p.region || "NULL"}`);
  }
});