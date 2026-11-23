import { db } from "./src/db/index.js";

const farEast = [
  'almaren', 'burnt-lands-of-the-sun', 'cuivienen', 'dark-land', 'dorwinion',
  'far-harad', 'harondor', 'helcar', 'hildorien', 'near-harad', 
  'orocarni', 'rhun-sea', 'walls-of-the-sun'
];

for (const slug of farEast) {
  const p = db.query("SELECT slug, name, deep, region, description FROM places WHERE slug = ?").get(slug);
  console.log(`${p.slug} | ${p.name} | deep.length=${p.deep?.length || 0}`);
  console.log(`  deep: ${p.deep?.substring(0, 120)}`);
  console.log(`  desc: ${p.description?.substring(0, 120)}`);
  console.log();
}
