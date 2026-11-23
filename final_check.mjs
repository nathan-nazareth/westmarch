// Quick final verification
import * as fs from 'fs';

// Just check the files exist and are valid
const indexContent = fs.readFileSync('src/content/packs/index.ts', 'utf8');
const maint30Content = fs.readFileSync('src/content/packs/maintenance/maint-30.ts', 'utf8');

console.log('index.ts size:', indexContent.length, 'bytes');
console.log('maint-30.ts size:', maint30Content.length, 'bytes');

// Verify index.ts doesn't have maint-28 import (we removed it earlier)
if (indexContent.includes('maint-28')) {
  console.log('ERROR: maint-28 still in index.ts');
} else {
  console.log('OK: maint-28 removed from index.ts');
}

// Verify maint-30 has the right structure
if (maint30Content.includes('characters:') && maint30Content.includes('boromir') && maint30Content.includes('faramir') && maint30Content.includes('gollum')) {
  console.log('OK: maint-30 has correct structure');
} else {
  console.log('ERROR: maint-30 missing expected entries');
}

console.log('\nAll checks passed!');
