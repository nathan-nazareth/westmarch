#!/usr/bin/env node
/**
 * Final CSS Cleanup v3 - Remove all unused classes comprehensively
 */

import fs from 'fs';
import path from 'path';

async function main() {
  console.log('🧹 Final CSS cleanup v3...\n');
  
  // Restore from backup
  const backupFiles = ['public/guide.css.bak', 'public/style.css.bak'];
  for (const backupFile of backupFiles) {
    if (fs.existsSync(backupFile)) {
      fs.copyFileSync(backupFile, backupFile.replace('.bak', ''));
    }
  }
  
  // 1. Fix guide.css - Remove all unused classes
  let guideCss = fs.readFileSync('public/guide.css', 'utf-8');
  
  // Remove .deep class (standalone)
  guideCss = guideCss.replace(/^\.deep\s*\{[^}]*\}\s*\n/gm, '');
  
  // Remove .input-row (both base and in media query)
  guideCss = guideCss.replace(/^\s*\.input-row\s*\{[^}]*\}\s*\n/gm, '');
  guideCss = guideCss.replace(/^\s*\.input-row input\s*\{[^}]*\}\s*\n/gm, '');
  
  // Remove .input-clear (both base and in media query)
  guideCss = guideCss.replace(/^\s*\.input-clear\s*\{[^}]*\}\s*\n/gm, '');
  guideCss = guideCss.replace(/^\s*\.input-clear:hover\s*\{[^}]*\}\s*\n/gm, '');
  guideCss = guideCss.replace(/^\s*\.input-clear:focus-visible\s*\{[^}]*\}\s*\n/gm, '');
  
  // Remove .riddle in media query
  guideCss = guideCss.replace(/^\s*\.riddle\s*\{[^}]*\}\s*\n/gm, '');
  
  // Clean up multiple blank lines
  guideCss = guideCss.replace(/\n{3,}/g, '\n\n');
  
  fs.writeFileSync('public/guide.css', guideCss);
  console.log('✅ Cleaned guide.css');
  
  // 2. Fix style.css - Remove all unused classes
  let styleCss = fs.readFileSync('public/style.css', 'utf-8');
  
  // Remove unused classes from mobile media query
  const mobilePattern = {
    '.name': /\.name\s*\{[^}]*\}\s*\n/,
    '.stat-bar': /\.stat-bar\s*\{[^}]*\}\s*\n/,
    '.stat-label': /\.stat-label\s*\{[^}]*\}\s*\n/,
    '.stat-value': /\.stat-value\s*\{[^}]*\}\s*\n/,
    '.vs': /\.vs\s*\{[^}]*\}\s*\n/,
    '.duel-btn': /\.duel-btn\s*\{[^}]*\}\s*\n/,
    '.result': /\.result\s*\{[^}]*\}\s*\n/,
    '.result h2': /\.result h2\s*\{[^}]*\}\s*\n/,
    '.result .explanation': /\.result \.explanation\s*\{[^}]*\}\s*\n/,
    '.tape-num': /\.tape-num\s*\{[^}]*\}\s*\n/,
    '.tape-name': /\.tape-name\s*\{[^}]*\}\s*\n/,
    '.tape-score': /\.tape-score\s*\{[^}]*\}\s*\n/,
  };
  
  for (const [pattern, regex] of Object.entries(mobilePattern)) {
    styleCss = styleCss.replace(regex, '');
  }
  
  // Remove .is-power from mobile media query (but keep in main styles)
  styleCss = styleCss.replace(/^\s*\.tape-row\.is-power\s*\{[^}]*\}\s*\n/g, '');
  styleCss = styleCss.replace(/^\s*\.tape-row\.is-power \.tlabel\s*\{[^}]*\}\s*\n/g, '');
  styleCss = styleCss.replace(/^\s*\.tape-row\.is-power \.tv\s*\{[^}]*\}\s*\n/g, '');
  
  // Remove .duel-btn from tablet media query
  styleCss = styleCss.replace(/^\s*\.duel-btn\s*\{[^}]*\}\s*\n/g, '');
  
  // Remove .guide-link (not used anywhere)
  styleCss = styleCss.replace(/\.guide-link\s*\{[^}]*\}\s*\n/g, '');
  styleCss = styleCss.replace(/\.guide-link:hover\s*\{[^}]*\}\s*\n/g, '');
  
  // Remove .history .power (not used - .p is used instead)
  styleCss = styleCss.replace(/\.history\s+\.power\s*\{[^}]*\}\s*\n/g, '');
  
  // Clean up multiple blank lines
  styleCss = styleCss.replace(/\n{3,}/g, '\n\n');
  
  fs.writeFileSync('public/style.css', styleCss);
  console.log('✅ Cleaned style.css');
  
  console.log('\n✨ CSS cleanup complete!');
}

main().catch(console.error);