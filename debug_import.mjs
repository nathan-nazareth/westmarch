import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const lc = require('./src/content/lore-checks.js');
console.log('Required LORE_CHECKS:', typeof lc, Array.isArray(lc));
console.log('Length:', lc?.length);
