import { db } from "./src/db/index.js";

// Get all places with their data
const all = db.query("SELECT slug, name, deep, region, description FROM places ORDER BY slug").all();
for (const p of all) {
  console.log(`${p.slug} | ${p.name} | region="${p.region}"`);
  if (p.slug === 'harondor' || p.slug === 'near-harad' || p.slug === 'far-harad' || p.slug === 'dorwinion') {
    console.log(`  deep: ${p.deep?.substring(0, 100)}`);
    console.log(`  desc: ${p.description?.substring(0, 100)}`);
  }
}
