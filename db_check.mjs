import * as fs from 'fs';

// Read the database directly
const dbContent = fs.readFileSync('db/duels.db');
console.log('DB size:', dbContent.length, 'bytes');
