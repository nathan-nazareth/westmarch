import { db } from './src/db/index.ts';
// Check all characters that have guide entries
const packs = db.prepare('SELECT slug, name FROM characters ORDER BY slug').all();
console.log('Total characters:', packs.length);

// Now check the content files for guide entries
const fs = await import('fs');
const path = await import('path');
const contentDir = './src/content';
const files = fs.readdirSync(contentDir);
console.log('Content files:', files);
