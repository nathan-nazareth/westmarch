#!/usr/bin/env node
/**
 * CSS Cleaner - Removes unused CSS classes from CSS files
 * Based on analysis from analyze-css.mjs
 */

import fs from 'fs';
import path from 'path';

const CSS_FILES = [
  'public/theme.css',
  'public/guide.css',
  'public/style.css',
  'public/nightshift.css'
];

// Classes to remove from each file
const REMOVALS = {
  'public/theme.css': [],
  'public/guide.css': [
    '.deep',           // Not used in HTML/JS (only .deep-gate, .deep-body, .deep-inner are used)
    '.input-clear',    // Not used (dict-clear is used instead)
    '.input-row',      // Not used (dict-filter-wrap is used instead)
    '.riddle',         // Not used (riddle-card, riddle-stanza etc. are used)
  ],
  'public/style.css': [
    '.duel-btn',       // Not used (fight-btn is used)
    '.explanation',    // Not used (verdict-why is used)
    '.guide-link',     // Not used
    '.is-power',       // Not used (is-power is a state class on .tape-row, but defined in media query only)
    '.name',           // Not used (fname is used)
    '.power',          // Not used (powernum is used)
    '.result',         // Not used (verdict is used)
    '.stat-bar',       // Not used
    '.stat-label',     // Not used
    '.stat-value',     // Not used
    '.tape-name',      // Not used (tape-row .tv is used)
    '.tape-num',       // Not used
    '.tape-score',     // Not used
    '.vs',             // Not used
  ],
  'public/nightshift.css': [],
};

// For style.css, we need to be more surgical - remove specific media query rules
function cleanStyleCss(content) {
  let cleaned = content;
  
  // Remove the mobile media query block that contains unused classes
  // Find the @media (max-width: 560px) block and remove specific rules
  const mobileMediaQueryRegex = /@media\s*\(max-width:\s*560px\)\s*\{([\s\S]*?)\n\}/g;
  
  cleaned = cleaned.replace(mobileMediaQueryRegex, (match, inner) => {
    // Remove lines containing unused classes
    const lines = inner.split('\n');
    const filtered = lines.filter(line => {
      const trimmed = line.trim();
      // Skip lines that define the unused classes
      if (trimmed.startsWith('.name') || 
          trimmed.startsWith('.stat-bar') || 
          trimmed.startsWith('.stat-label') || 
          trimmed.startsWith('.stat-value') ||
          trimmed.startsWith('.vs') ||
          trimmed.startsWith('.duel-btn') ||
          trimmed.startsWith('.result') ||
          trimmed.startsWith('.tape-num') ||
          trimmed.startsWith('.tape-name') ||
          trimmed.startsWith('.tape-score')) {
        return false;
      }
      return true;
    });
    
    // Also remove .is-power from the media query if it's only there
    // But .is-power is used in tape.js as a dynamic class on .tape-row
    // So we should keep .tape-row.is-power if it exists
    
    return `@media (max-width: 560px) {\n${filtered.join('\n')}\n}`;
  });
  
  // Also clean up the tablet media query if it has .duel-btn
  const tabletMediaQueryRegex = /@media\s*\(min-width:\s*561px\)\s*and\s*\(max-width:\s*900px\)\s*\{([\s\S]*?)\n\}/g;
  cleaned = cleaned.replace(tabletMediaQueryRegex, (match, inner) => {
    const lines = inner.split('\n');
    const filtered = lines.filter(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith('.duel-btn')) {
        return false;
      }
      return true;
    });
    return `@media (min-width: 561px) and (max-width: 900px) {\n${filtered.join('\n')}\n}`;
  });
  
  return cleaned;
}

function cleanGuideCss(content) {
  let cleaned = content;
  
  // Remove .deep class (but keep .deep-gate, .deep-body, .deep-inner)
  cleaned = cleaned.replace(/^\.deep\s*\{[\s\S]*?^\}\s*$/m, '');
  
  // Remove .input-clear class and related rules
  cleaned = cleaned.replace(/^\.input-clear\s*\{[\s\S]*?^\}\s*$/m, '');
  cleaned = cleaned.replace(/^\.input-clear:hover\s*\{[\s\S]*?^\}\s*$/m, '');
  cleaned = cleaned.replace(/^\.input-clear:focus-visible\s*\{[\s\S]*?^\}\s*$/m, '');
  
  // Remove .input-row class and related rules
  cleaned = cleaned.replace(/^\.input-row\s*\{[\s\S]*?^\}\s*$/m, '');
  cleaned = cleaned.replace(/^\.input-row input\s*\{[\s\S]*?^\}\s*$/m, '');
  
  // Remove .riddle class (but keep riddle-card, riddle-stanza, etc.)
  cleaned = cleaned.replace(/^\.riddle\s*\{[\s\S]*?^\}\s*$/m, '');
  
  // Clean up any empty lines left over
  cleaned = cleaned.replace(/\n{3,}/g, '\n\n');
  
  return cleaned;
}

async function main() {
  console.log('🧹 Cleaning CSS files...\n');
  
  for (const cssFile of CSS_FILES) {
    const fullPath = path.resolve(cssFile);
    if (!fs.existsSync(fullPath)) {
      console.log(`⚠️  CSS file not found: ${cssFile}`);
      continue;
    }
    
    const content = fs.readFileSync(fullPath, 'utf-8');
    let cleaned = content;
    
    if (cssFile === 'public/style.css') {
      cleaned = cleanStyleCss(content);
    } else if (cssFile === 'public/guide.css') {
      cleaned = cleanGuideCss(content);
    }
    
    if (cleaned !== content) {
      // Backup original
      fs.writeFileSync(fullPath + '.bak', content);
      fs.writeFileSync(fullPath, cleaned);
      console.log(`✅ Cleaned: ${cssFile} (backup at ${cssFile}.bak)`);
    } else {
      console.log(`⏭️  No changes needed: ${cssFile}`);
    }
  }
  
  console.log('\n✨ CSS cleaning complete!');
}

main().catch(console.error);