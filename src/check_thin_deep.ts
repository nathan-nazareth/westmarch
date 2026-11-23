import { db } from "./db/index.ts";

const thin = db.query('SELECT slug, name, deep FROM places WHERE deep IS NULL OR length(deep) < 40 ORDER BY slug').all();
console.log("Places with missing or thin deep (<40):");
thin.forEach(p => {
  const deepLen = p.deep ? p.deep.length : 0;
  console.log(`${p.slug} | ${p.name} | deep:${deepLen} | deep:"${p.deep}"`);
});

console.log("\n---\nAll places deep lengths:");
const all = db.query('SELECT slug, name, deep FROM places ORDER BY length(deep)').all();
all.forEach(p => {
  const deepLen = p.deep ? p.deep.length : 0;
  if (deepLen < 100) {
    console.log(`${p.slug} | ${p.name} | deep:${deepLen}`);
  }
});