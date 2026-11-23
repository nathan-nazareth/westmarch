import { db } from './src/db/index.js';

// Check specific claims in entries
const checks = [
  { slug: 'brand', text: 'On 17 March 3019', field: 'guide_deep' },
  { slug: 'great-huorn', text: 'dark mound', field: 'guide_deep' },
  { slug: 'horn-of-the-mark', text: 'Helm\'s Deep', field: 'guide_desc' },
  { slug: 'gamling', text: 'rock', field: 'guide_deep' },
  { slug: 'hama', text: 'gate', field: 'guide_deep' },
];

for (const { slug, text, field } of checks) {
  const r = db.query(`SELECT slug, name, books, guide_desc, guide_deep FROM characters WHERE slug=?`).get(slug);
  if (!r) { console.log(slug + ' NOT FOUND'); continue; }
  const val = r[field] || '';
  const lower = val.toLowerCase();
  const t = text.toLowerCase();
  console.log(slug + ' | ' + field + ' | contains "' + text + '": ' + lower.includes(t));
  console.log('   Value: ' + val.slice(0, 200));
}
