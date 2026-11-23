import { slugify } from './src/domain/species.ts';
import { ROSTER } from './src/content/roster.ts';
import { readdirSync } from 'fs';

const files = readdirSync("images");

function clean(s) { return s.replace(/[^a-z0-9]+/g, ""); }
function normalize(s) { 
  return String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); 
}

console.log("=== CHECKING ALIAS MATCHES FOR MISSING ENTRIES ===\n");

const missingNames = ["aerin", "tar-miriel", "tar-atanamir", "erendis", "lothiriel", "ioreth", "old-noakes", "will-whitfoot", "ted-sandyman", "dis", "thrain-i", "horn-of-the-mark", "arkenstone", "sceptre-of-annuminas", "andúril"];

for (const entry of ROSTER) {
  const [name, aliases, species, faction] = entry;
  const slug = slugify(name);
  
  // Check if this is one of the missing ones
  if (missingNames.includes(slug) || missingNames.includes(name.toLowerCase().replace(/[^a-z0-9]/g, "-")) || 
      missingNames.includes(name.toLowerCase())) {
    console.log(`\nCHECKING: slug="${slug}" name="${name}" aliases="${aliases}"`);
    
    // Build keys the same way portrait.js would
    const aliasList = (aliases || "").split(",").map(a => a.trim()).filter(a => a);
    
    // Try the name's clean normalized form
    const nameKey = clean(normalize(name));
    console.log(`  name key="${nameKey}"`);
    
    // Try each alias
    if (aliases) {
      for (const a of aliases.split(",")) {
        const aNorm = clean(normalize(a.trim()));
        if (aNorm) {
          console.log(`  alias key="${aNorm}" from "${a.trim()}"`);
        }
      }
    }
    
    // List all image stems that might be relevant
    console.log(`  Available images with similar stems:`);
    for (const f of files) {
      if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
      const imgStem = clean(normalize(f.replace(/\.[^.]+$/, "")));
      if (imgStem.includes(slug) || slug.includes(imgStem) || name.toLowerCase().includes(imgStem) || imgStem.includes(name.toLowerCase())) {
        console.log(`    ${f} -> stem: ${imgStem}`);
      }
    }
  }
}