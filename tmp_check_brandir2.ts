import { Database } from "bun:sqlite";
const db = new Database("db/duels.db");
const fs = require('fs');
const content = fs.readFileSync('./src/content/guide/men-first-age.ts', 'utf-8');
const match = content.match(/"brandir"\s*:\s*\[([\s\S]*?)\],/);
if (match) {
  console.log('Full entry:');
  console.log(match[0]);
}
