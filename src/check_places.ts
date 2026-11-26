import { db } from "./db/index.ts";

type PlaceRow = { slug: string; name: string; deep: string | null };

const places = db.query('SELECT slug, name, deep FROM places ORDER BY slug').all() as PlaceRow[];
places.forEach(p => {
  const deepLen = p.deep ? p.deep.length : 0;
  console.log(`${p.slug} | ${p.name} | deep:${deepLen}`);
});