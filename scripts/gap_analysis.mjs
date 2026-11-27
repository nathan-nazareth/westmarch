import { ROSTER } from "../src/content/roster.ts";
import { CANON_DUELS, canonNote } from "../src/content/canon-duels.ts";
import { BOOK_OUTCOMES } from "../src/content/book-outcomes.ts";
import { LORE_CHECKS } from "../src/content/lore-checks.ts";

const roster = ROSTER.map(r=>({name:r[0].toLowerCase(),slug:r[1].toLowerCase()}));
const slugs = new Set(roster.map(r=>r.slug));

// For each roster fighter, check if they have canon-duel notes and book-outcomes
for (const r of roster) {
  const name = r.name;
  const slug = r.slug;
  // Find canon-duel entries involving this slug
  const cdKeys = Object.keys(CANON_DUELS).filter(k=>k.includes(slug)||k.split('|').includes(slug));
  const boKeys = Object.keys(BOOK_OUTCOMES).filter(k=>k.includes(slug)||k.split('|').includes(slug));
  
  // Check which roster allies/enemies might have missing notes
  // Look at lore checks involving this fighter
  const lcKeys = LORE_CHECKS.filter(lc=>lc.includes(slug)||lc.includes(name));
  
  console.log(`=== ${name} (${slug}) ===`);
  console.log(`  Canon-duel notes: ${cdKeys.length}`);
  console.log(`  Book outcomes: ${boKeys.length}`);
  console.log(`  Lore checks: ${lcKeys.length}`);
  if (cdKeys.length > 0) console.log(`  CD keys: ${cdKeys.slice(0,3)}`);
  if (boKeys.length > 0) console.log(`  BO keys: ${boKeys.slice(0,3)}`);
  if (lcKeys.length > 0) console.log(`  LC keys: ${lcKeys.slice(0,3)}`);
  console.log();
}
