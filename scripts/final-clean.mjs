#!/usr/bin/env node
/**
 * Final CSS Cleanup - Remove only truly unused classes
 */

import fs from 'fs';
import path from 'path';

async function main() {
  console.log('🧹 Final CSS cleanup...\n');
  
  // Restore from backup
  const cssFiles = ['public/guide.css', 'public/style.css'];
  for (const cssFile of cssFiles) {
    const backupPath = path.resolve(cssFile + '.bak');
    if (fs.existsSync(backupPath)) {
      const content = fs.readFileSync(backupPath, 'utf-8');
      fs.writeFileSync(path.resolve(cssFile), content);
      console.log(`🔄 Restored ${cssFile} from backup`);
    }
  }
  
  // 1. Fix guide.css - Remove truly unused classes
  let guideCss = fs.readFileSync('public/guide.css', 'utf-8');
  
  // Remove .deep class (standalone, not used - only .deep-gate, .deep-body, .deep-inner are used)
  guideCss = guideCss.replace(/^\.deep\s*\{[^}]*\}\s*\n/gm, '');
  
  // Remove .input-row (not used - dict-filter-wrap is used instead)
  // Keep .input-row input if it's used elsewhere
  guideCss = guideCss.replace(/^\.input-row\s*\{[^}]*\}\s*\n/gm, '');
  // Also remove the media query version
  guideCss = guideCss.replace(/^\s*\.input-row\s*\{[^}]*\}\s*\n/gm, '');
  guideCss = guideCss.replace(/^\s*\.input-row input\s*\{[^}]*\}\s*\n/gm, '');
  
  // Remove .riddle in media query (riddle-card etc. are used, not standalone .riddle)
  guideCss = guideCss.replace(/^\s*\.riddle\s*\{[^}]*\}\s*\n/gm, '');
  
  // Clean up multiple blank lines
  guideCss = guideCss.replace(/\n{3,}/g, '\n\n');
  
  fs.writeFileSync('public/guide.css', guideCss);
  console.log('✅ Cleaned guide.css');
  
  // 2. Fix style.css - Remove truly unused classes
  let styleCss = fs.readFileSync('public/style.css', 'utf-8');
  
  // The mobile media query has many unused classes from old HTML structure
  // Replace with cleaned version that matches current HTML/JS
  const oldMobileQuery = `@media (max-width: 560px) {

  .page { 
    padding: 16px 12px 32px; 
    max-width: 100%; 
  }
  header { 
    text-align: center; 
    padding-bottom: 16px; 
    margin-bottom: 16px; 
    border-bottom: 1px solid var(--panel-edge); 
  }
  h1 { font-size: 1.5rem; margin-bottom: 6px; }
  .tagline { font-size: .9rem; max-width: none; }
  .guide-cta { margin-top: 16px; }
  .guide-cta a { 
    display: inline-block; 
    padding: 10px 16px; 
    font-size: .9rem; 
    background: var(--panel); 
    border: 1px solid var(--panel-edge); 
    border-radius: var(--radius-lg); 
    color: var(--gold); 
  }
  .guide-cta a:hover { background: var(--panel-deep); color: var(--gold-bright); }

  .house-rules,
  .worked-example {
    margin: 12px 8px 8px;
    padding: 12px 12px 10px;
    border-radius: var(--radius-lg);
  }
  .house-rules h2,
  .worked-example h2 { font-size: .95rem; }
  .house-rules .rules { grid-template-columns: 1fr; gap: 8px; }
  .house-rules .rules li { padding: 8px 10px; }
  .house-rules .rule-n { flex: 0 0 24px; font-size: .7rem; }
  .house-rules h3 { font-size: .8rem; }
  .house-rules p { font-size: .75rem; }
  .example-grid { grid-template-columns: 1fr; gap: 10px; }
  .example-col { padding: 10px 12px; }
  .example-col h3 { font-size: .8rem; }
  .example-col p { font-size: .78rem; }
  .example-note { font-size: .78rem; }
  .example-cta .famous-link { font-size: .8rem; }

  .arena { gap: 16px; }

  .fighter { 
    padding: 12px; 
    border-radius: var(--radius-lg); 
  }
  .searchbox input { 
    font-size: 16px; /* prevent iOS zoom */ 
    padding: 12px 12px; 
  }
  .card { padding: 12px; }
  .portrait { max-width: 100%; }
  .meta { font-size: .8rem; }
  .badge { font-size: .7rem; padding: 3px 8px; }

    order: 3; 
    padding: 8px 0; 
    font-size: 1.1rem; 
  }

  .center { 
    order: 4; 
    padding-top: 0; 
  }
    width: 100%; 
    padding: 14px; 
    font-size: 1rem; 
  }

    padding: 12px; 
    border-radius: var(--radius-lg); 
  }

  .history { margin-top: 16px; }
  .history li { 
    padding: 8px 10px; 
    font-size: .85rem; 
  }
  .history .winner { font-size: .9rem; }
  .history .loser { font-size: .8rem; }
  .history .power { font-size: .7rem; }

  .tape-row { 
    grid-template-columns: 32px 1fr 70px 1fr 32px; 
    gap: 4px; 
  }

  .famous { font-size: .7rem; }
  .disclaimer { font-size: .65rem; padding: 0 8px; }
}`;

  const newMobileQuery = `@media (max-width: 560px) {

  .page { 
    padding: 16px 12px 32px; 
    max-width: 100%; 
  }
  header { 
    text-align: center; 
    padding-bottom: 16px; 
    margin-bottom: 16px; 
    border-bottom: 1px solid var(--panel-edge); 
  }
  h1 { font-size: 1.5rem; margin-bottom: 6px; }
  .tagline { font-size: .9rem; max-width: none; }
  .guide-cta { margin-top: 16px; }
  .guide-cta a { 
    display: inline-block; 
    padding: 10px 16px; 
    font-size: .9rem; 
    background: var(--panel); 
    border: 1px solid var(--panel-edge); 
    border-radius: var(--radius-lg); 
    color: var(--gold); 
  }
  .guide-cta a:hover { background: var(--panel-deep); color: var(--gold-bright); }

  .house-rules,
  .worked-example {
    margin: 12px 8px 8px;
    padding: 12px 12px 10px;
    border-radius: var(--radius-lg);
  }
  .house-rules h2,
  .worked-example h2 { font-size: .95rem; }
  .house-rules .rules { grid-template-columns: 1fr; gap: 8px; }
  .house-rules .rules li { padding: 8px 10px; }
  .house-rules .rule-n { flex: 0 0 24px; font-size: .7rem; }
  .house-rules h3 { font-size: .8rem; }
  .house-rules p { font-size: .75rem; }
  .example-grid { grid-template-columns: 1fr; gap: 10px; }
  .example-col { padding: 10px 12px; }
  .example-col h3 { font-size: .8rem; }
  .example-col p { font-size: .78rem; }
  .example-note { font-size: .78rem; }
  .example-cta .famous-link { font-size: .8rem; }

  .arena { gap: 16px; }

  .fighter { 
    padding: 12px; 
    border-radius: var(--radius-lg); 
  }
  .searchbox input { 
    font-size: 16px; /* prevent iOS zoom */ 
    padding: 12px 12px; 
  }
  .card { padding: 12px; }
  .portrait { max-width: 100%; }
  .meta { font-size: .8rem; }
  .badge { font-size: .7rem; padding: 3px 8px; }

  .vs { 
    order: 3; 
    padding: 8px 0; 
    font-size: 1.1rem; 
  }

  .center { 
    order: 4; 
    padding-top: 0; 
  }
  .fight-btn { 
    width: 100%; 
    padding: 14px; 
    font-size: 1rem; 
  }

  .verdict { 
    padding: 12px; 
    border-radius: var(--radius-lg); 
  }
  .verdict h2 { font-size: 1.1rem; }
  .verdict-why { font-size: .9rem; line-height: 1.6; }

  .history { margin-top: 16px; }
  .history li { 
    padding: 8px 10px; 
    font-size: .85rem; 
  }
  .history .w { font-size: .9rem; }
  .history .l { font-size: .8rem; }
  .history .p { font-size: .7rem; }

  .tape-row { 
    grid-template-columns: 32px 1fr 70px 1fr 32px; 
    gap: 4px; 
  }

  .famous { font-size: .7rem; }
  .disclaimer { font-size: .65rem; padding: 0 8px; }
}`;

  styleCss = styleCss.replace(oldMobileQuery, newMobileQuery);
  
  // Also fix the tablet media query - replace .duel-btn with .fight-btn
  const oldTabletQuery = `@media (min-width: 561px) and (max-width: 900px) {

  .page { padding: 20px 16px 40px; }
  .portrait { max-width: min(100%, 420px); }
  .duel-btn { padding: 14px 24px; }
}`;

  const newTabletQuery = `@media (min-width: 561px) and (max-width: 900px) {
  .page { padding: 20px 16px 40px; }
  .portrait { max-width: min(100%, 420px); }
  .fight-btn { padding: 14px 24px; }
}`;

  styleCss = styleCss.replace(oldTabletQuery, newTabletQuery);
  
  // Remove .guide-link and .guide-link:hover (not used anywhere in HTML/JS)
  styleCss = styleCss.replace(/\.guide-link\s*\{[^}]*\}\s*\n/g, '');
  styleCss = styleCss.replace(/\.guide-link:hover\s*\{[^}]*\}\s*\n/g, '');
  
  // Remove .history .power (not used - .p is used instead)
  styleCss = styleCss.replace(/\.history\s+\.power\s*\{[^}]*\}\s*\n/g, '');
  
  // Clean up multiple blank lines
  styleCss = styleCss.replace(/\n{3,}/g, '\n\n');
  
  fs.writeFileSync('public/style.css', styleCss);
  console.log('✅ Cleaned style.css');
  
  console.log('\n✨ Final CSS cleaning complete!');
}

main().catch(console.error);