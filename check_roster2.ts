import fs from 'fs';

// Get all fighter slugs from roster - look at the actual slug generation
const rosterContent = fs.readFileSync('src/content/roster.ts', 'utf8');
const lines = rosterContent.split('\n');

const rosterSlugs = new Set<string>();
for (const line of lines) {
  // Look for slug patterns - they're usually in the first element of each row
  const match = line.match(/^\s*\["([^"]+)"/);
  if (match) {
    const name = match[1];
    console.log(name);
  }
}
