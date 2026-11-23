import Database from "bun:sqlite";

const db = new Database("db/duels.db");
const allRows = db.query('SELECT slug, books, guide_desc FROM characters WHERE guide_desc IS NOT NULL ORDER BY slug').all();

// Let's check some specific characters for potential tag issues
// Focus on those with 'h' tag who might be mis-tagged
const suspicious = [
  'winter-weariness', // unlikely
];

// Let's look at characters whose books tag might not match their description
// Check for characters described as "of the Silmarillion" but tagged 'l'
const issues = [];

allRows.forEach(r => {
  // If guide_desc mentions Silmarillion things but books is 'l', that's suspicious
  // If guide_desc is LOTR-only but books is 'l,s', that might be wrong
  const descLower = (r.guide_desc || '').toLowerCase();
  const hasSilmarillion = descSilmarillion = descLower.includes('silmarillion') || descLower.includes('first age') || descLower.includes('beleriand') || descLower.includes('angor');
  const hasLOTR = descLower.includes('gondor') || descLower.includes('shire') || descLower.includes('mordor') || descLower.includes('rivendell') || descLower.includes('gree');
  
  // Quick check: if desc has Silmarillion stuff and books is only 'l', note it
  if (hasSilmarillion && r.books === 'l') {
    issues.push({slug: r.slug, issue: 'Silmarillion detail but books=l'});
  }
  // If desc is LOTR-typical and books is 'l,s', that might be ok for some chars
});

console.log("Potential tag issues (Silmarillion detail but books=l):");
issues.slice(0,20).forEach(i => console.log('  ' + i.slug + ': ' + i.issue));
