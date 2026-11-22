#!/usr/bin/env node
/**
 * CSS Cleaner v4 - Remove unused CSS classes
 * 
 * These classes are unused based on code analysis:
 * 
 * From style.css mobile media query (@media (max-width: 560px)):
 * - .name (not used - .fname is used)
 * - .stat-bar (not used)
 * - .stat-label (not used)
 * - .stat-value (not used)
 * - .vs (not used - this is a JS variable, not a CSS class)
 * - .duel-btn (not used - .fight-btn is used)
 * - .result (not used - .verdict is used)
 * - .result h2 (not used)
 * - .result .explanation (not used - .verdict-why is used)
 * - .tape-num (not used - .tape-row .tv is used)
 * - .tape-name (not used)
 * - .tape-score (not used)
 * - .history .power (not used - .history .p is used)
 * - .is-power (used in main styles, remove from mobile media query only)
 * 
 * From guide.css media query (@media (max-width: 560px)):
 * - .input-row (not used - dict-filter-wrap is used)
 * - .input-clear (not used)
 * - .riddle (not used - riddle-card is used)
 * - .deep (not used - .deep-gate, .deep-body, .deep-inner are used)
 * 
 * From style.css (base + tablet media queries):
 * - .guide-link (not used anywhere)
 * - .duel-btn in tablet media query (not used - fight-btn is used)
 */

import fs from 'fs';
import path from 'path';

async function main() {
  console.log('🧹 CSS Cleanup - Removing unused classes...\n');
  
  // Clean style.css
  let styleCss = fs.readFileSync('public/style.css', 'utf-8');
  
  // Remove .name, .stat-bar, .stat-label, .stat-value, .vs from mobile media query
  styleCss = styleCss.replace(/\.name\s*\{[^}]*\}\s*\n/g, '');
  styleCss = styleCss.replace(/\.stat-bar\s*\{[^}]*\}\s*\n/g, '');
  styleCss = styleCss.replace(/\.stat-label\s*\{[^}]*\}\s*\n/g, '');
  styleCss = styleCss.replace(/\.stat-value\s*\{[^}]*\}\s*\n/g, '');
  styleCss = styleCss.replace(/\.vs\s*\{[^}]*\}\s*\n/g, '');
  
  // Remove orphaned lines from broken media query (lines that were part of removed classes)
  // These appear as standalone lines with just CSS properties after our removals
  const orphanedLines = [
    '  order: 3;',
    '  padding: 8px 0;',
    '  font-size: 1.1rem;',
    '  }',
    '    width: 100%;',
    '    padding: 14px;',
    '    font-size: 1rem;',
    '  }',
    '    padding: 12px;',
    '    border-radius: var(--radius-lg);',
    '  }',
    '  .tape-num { font-size: .7rem; }',
    '  .tape-name { font-size: .8rem; }',
    '  .tape-score { font-size: .7rem; }',
  ];
  
  for (const line of orphanedLines) {
    styleCss = styleCss.replace(new RegExp(`^  ${line.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\n`, 'gm'), '');
  }
  
  // Remove .history .power
  styleCss = styleCss.replace(/\.history\s+\.power\s*\{[^}]*\}\s*\n/g, '');
  
  // Remove .guide-link (not used anywhere)
  styleCss = styleCss.replace(/\.guide-link\s*\{[^}]*\}\s*\n/g, '');
  styleCss = styleCss.replace(/\.guide-link:hover\s*\{[^}]*\}\s*\n/g, '');
  
  // Clean up multiple consecutive blank lines
  styleCss = styleCss.replace(/\n{3,}/g, '\n\n');
  
  fs.writeFileSync('public/style.css', styleCss);
  console.log('✅ Cleaned style.css');
  
  // Clean guide.css
  let guideCss = fs.readFileSync('public/guide.css', 'utf-8');
  
  // Remove .deep (standalone, not used)
  guideCss = guideCss.replace(/^\.deep\s*\{[^}]*\}\s*\n/gm, '');
  
  // Remove .input-row (not used in media query)
  guideCss = guideCss.replace(/^\s*\.input-row\s*\{[^}]*\}\s*\n/gm, '');
  guideCss = guideCss.replace(/^\s*\.input-row input\s*\{[^}]*\}\s*\n/gm, '');
  
  // Remove .input-clear (not used in media query)
  guideCss = guideCss.replace(/^\s*\.input-clear\s*\{[^}]*\}\s*\n/gm, '');
  guideCss = guideCss.replace(/^\s*\.input-clear:hover\s*\{[^}]*\}\s*\n/gm, '');
  guideCss = guideCss.replace(/^\s*\.input-clear:focus-visible\s*\{[^}]*\}\s*\n/gm, '');
  
  // Remove .riddle in media query
  guideCss = guideCss.replace(/^\s*\.riddle\s*\{[^}]*\}\s*\n/gm, '');
  
  // Clean up multiple consecutive blank lines
  guideCss = guideCss.replace(/\n{3,}/g, '\n\n');
  
  fs.writeFileSync('public/guide.css', guideCss);
  console.log('✅ Cleaned guide.css');
  
  console.log('\n✨ CSS cleanup complete!');
}

main().catch(console.error);