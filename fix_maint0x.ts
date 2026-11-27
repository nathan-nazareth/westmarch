import { readFileSync, writeFileSync } from 'fs';

const filePath = 'src/content/packs/maintenance/maint-0X.ts';
const content = readFileSync(filePath, 'utf-8');

// Find the scope line and replace the template literal with a regular string
const oldScope = `  scope: \`Fix clear over-claims of book tags (l,s → l) for witch-king, mouth-of-sauron, durins-bane. Fix orome: tag corrected s → l,s (Oromë appears in LotR appendices as Aldaron). Fix irmo: drop false l tags (only in Silmarillion). Fix melkor-prime: tag l,s → s (name 'Melkor' not in LOTR; only 'Morgoth' in appendices). Fix thranduil: tag h,l → h,l,s (Thranduil appears in Silmarillion Of the Rings of Power ch.). Fix alatar/pallando: tag s → '' (not in published Silmarillion or LOTR; Unfinished Tales only). Fix finduilas-of-dol-amroth: drop false s tag (Third Age character). Place tags: grey-mountains s,l → l; rhun l,s → l; forodwaith l,s → l; mount-gundabad h,s → h,l; mirkwood h,l → h,l,s; dol-guldur h,l → h,l,s; iron-hills h,s → h,l. Dictionary: Arkenstone h → h,l. Plus small content fixes for elrond, thranduil, samwise-gamgee, melkor-prime, morgoth-diminished, ulmo, aulë (batches 2-3) and amras, bofur, grimbeorn (batch 4): drop unattested claims and fix Fêanor → Fëanor. Batch 5: glorfindel drops unattested 're-embodied' claim; tulkas drops unattested 'prophesied to face Morgoth again'.\`,\n\n  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].`;

const newScope = `  scope: "Fix clear over-claims of book tags (l,s → l) for witch-king, mouth-of-sauron, durins-bane. Fix orome: tag corrected s → l,s (Oromë appears in LotR appendices as Aldaron). Fix irmo: drop false l tags (only in Silmarillion). Fix melkor-prime: tag l,s → s (name 'Melkor' not in LOTR; only 'Morgoth' in appendices). Fix thranduil: tag h,l → h,l,s (Thranduil appears in Silmarillion Of the Rings of Power ch.). Fix alatar/pallando: tag s → '' (not in published Silmarillion or LOTR; Unfinished Tales only). Fix finduilas-of-dol-amroth: drop false s tag (Third Age character). Place tags: grey-mountains s,l → l; rhun l,s → l; forodwaith l,s → l; mount-gundabad h,s → h,l; mirkwood h,l → h,l,s; dol-guldur h,l → h,l,s; iron-hills h,s → h,l. Dictionary: Arkenstone h → h,l. Plus small content fixes for elrond, thranduil, samwise-gamgee, melkor-prime, morgoth-diminished, ulmo, aulë (batches 2-3) and amras, bofur, grimbeorn (batch 4): drop unattested claims and fix Fêanor → Fëanor. Batch 5: glorfindel drops unattested 're-embodied' claim; tulkas drops unattested 'prophesied to face Morgoth again'.",\n\n  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].`;

if (content.includes(oldScope)) {
  const newContent = content.replace(oldScope, newScope);
  writeFileSync(filePath, newContent);
  console.log('Fixed!');
} else {
  console.log('Old scope not found. Searching...');
  // Try to find the scope line
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('scope:')) {
      console.log('Found scope at line', i + 1);
      console.log(lines[i].substring(0, 100));
      console.log(lines[i + 1]?.substring(0, 100));
    }
  }
}