import { Database } from "bun:sqlite";
const db = new Database("db/duels.db");

// Check if there's a characters guide table or if we need to read from the source files
// Let's look at what's in the articles table for saeros
const article = db.prepare('SELECT slug, title, kicker, body FROM articles WHERE slug = "saeros"').get();
console.log('Article:', article);

// Check the characters guide in source
const fs = require('fs');
const content = fs.readFileSync('./src/content/guide/men-first-age.ts', 'utf-8');
if (content.includes('saeros')) {
  console.log('Found in men-first-age.ts');
  // Find the entry
  const match = content.match(/"saeros"\s*:\s*\[([\s\S]*?)\],/);
  if (match) {
    console.log('Entry:', match[0].substring(0, 500));
  }
} else {
  console.log('NOT found in men-first-age.ts');
}
