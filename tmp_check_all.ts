import { Database } from "bun:sqlite";
const db = new Database("db/duels.db");
const fs = require('fs');

// Check all characters in men-first-age.ts that have entries
const content = fs.readFileSync('./src/content/guide/men-first-age.ts', 'utf-8');
const matches = content.matchAll(/"([^"]+)"\s*:\s*\["[hls]",/g);
for (const match of matches) {
  console.log(match[1]);
}
