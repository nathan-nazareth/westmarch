import { db } from "./db/index.ts";

const places = db.query('SELECT slug, name, deep FROM places ORDER BY slug').all();
places.forEach(p => {
  const deepLen = p.deep ? p.deep.length : 0;
  console.log(`${p.slug} | ${p.name} | deep:${deepLen}`);
});