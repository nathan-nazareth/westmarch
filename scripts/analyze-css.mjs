#!/usr/bin/env node
/**
 * CSS Class Analyzer - Finds unused CSS classes in theme.css, guide.css, style.css, nightshift.css
 * by comparing against HTML and JS files
 */

import fs from 'fs';
import path from 'path';

const CSS_FILES = [
  'public/theme.css',
  'public/guide.css',
  'public/style.css',
  'public/nightshift.css'
];

const SOURCE_FILES = [
  'public/guide.html',
  'public/arena.html',
  'public/nightshift.html',
  'public/js/guide/main.js',
  'public/js/guide/core.js',
  'public/js/guide/pages.js',
  'public/js/guide/home.js',
  'public/js/guide/glossary.js',
  'public/js/guide/verse.js',
  'public/js/guide/dictionary.js',
  'public/js/guide/request.js',
  'public/js/guide/boot.js',
  'public/js/arena/main.js',
  'public/js/arena/core.js',
  'public/js/arena/picker.js',
  'public/js/arena/search.js',
  'public/js/arena/roster.js',
  'public/js/arena/prefill.js',
  'public/js/arena/tape.js',
  'public/js/arena/fight.js',
  'public/js/arena/history.js',
  'public/nightshift.js'
];

// Extract class names from CSS (both definitions and pseudo-selectors)
function extractCssClasses(cssContent) {
  const classes = new Set();
  
  // Match class selectors: .classname
  const classRegex = /\.([a-zA-Z][a-zA-Z0-9_-]*)/g;
  let match;
  while ((match = classRegex.exec(cssContent)) !== null) {
    classes.add(match[1]);
  }
  
  return classes;
}

// Extract class names used in HTML/JS files
function extractUsedClasses(content) {
  const classes = new Set();
  
  // Match class="..." in HTML
  const htmlClassRegex = /class\s*=\s*["'`]([^"'`]+)["'`]/g;
  let match;
  while ((match = htmlClassRegex.exec(content)) !== null) {
    const classList = match[1].split(/\s+/);
    classList.forEach(c => classes.add(c));
  }
  
  // Match className={...} in JS/JSX
  const jsClassRegex = /className\s*=\s*["'`]([^"'`]+)["'`]/g;
  while ((match = jsClassRegex.exec(content)) !== null) {
    const classList = match[1].split(/\s+/);
    classList.forEach(c => classes.add(c));
  }
  
  // Match .classList.add/remove/toggle in JS
  const classListRegex = /\.classList\.(add|remove|toggle|contains)\s*\(\s*["'`]([^"'`]+)["'`]\s*\)/g;
  while ((match = classListRegex.exec(content)) !== null) {
    const classList = match[2].split(/\s+/);
    classList.forEach(c => classes.add(c));
  }
  
  // Match element.classList.add('class1', 'class2', ...) - multiple args
  const classListMultiRegex = /\.classList\.(add|remove|toggle)\s*\(([^)]+)\)/g;
  while ((match = classListMultiRegex.exec(content)) !== null) {
    const args = match[2].match(/["'`]([^"'`]+)["'`]/g);
    if (args) {
      args.forEach(arg => {
        const className = arg.slice(1, -1);
        classes.add(className);
      });
    }
  }
  
  // Match template literals with class names: `class1 class2`
  // This is harder, so we'll look for common patterns
  
  // Match document.querySelector('.classname')
  const querySelectorRegex = /querySelector\s*\(\s*["'`]\.([a-zA-Z][a-zA-Z0-9_-]*)/g;
  while ((match = querySelectorRegex.exec(content)) !== null) {
    classes.add(match[1]);
  }
  
  // Match document.querySelectorAll('.classname')
  const querySelectorAllRegex = /querySelectorAll\s*\(\s*["'`]\.([a-zA-Z][a-zA-Z0-9_-]*)/g;
  while ((match = querySelectorAllRegex.exec(content)) !== null) {
    classes.add(match[1]);
  }
  
  // Match closest('.classname')
  const closestRegex = /closest\s*\(\s*["'`]\.([a-zA-Z][a-zA-Z0-9_-]*)/g;
  while ((match = closestRegex.exec(content)) !== null) {
    classes.add(match[1]);
  }
  
  // Match target.closest('.classname')
  const targetClosestRegex = /\.closest\s*\(\s*["'`]\.([a-zA-Z][a-zA-Z0-9_-]*)/g;
  while ((match = targetClosestRegex.exec(content)) !== null) {
    classes.add(match[1]);
  }
  
  // Match classList in template strings like `card-${side}` - we can't easily parse these
  // But we can look for the base class names used in such patterns
  
  return classes;
}

// Also find classes referenced in pseudo-selectors like :hover, :focus, etc.
function extractPseudoClasses(cssContent) {
  const classes = new Set();
  // Match things like .classname:hover, .classname::before, etc.
  const pseudoRegex = /\.([a-zA-Z][a-zA-Z0-9_-]*)\s*::?/g;
  let match;
  while ((match = pseudoRegex.exec(cssContent)) !== null) {
    classes.add(match[1]);
  }
  return classes;
}

// Main analysis
async function main() {
  console.log('📊 Analyzing CSS class usage...\n');
  
  // 1. Extract all defined classes from CSS files
  const definedClasses = new Map(); // className -> Set of files it's defined in
  
  for (const cssFile of CSS_FILES) {
    const fullPath = path.resolve(cssFile);
    if (!fs.existsSync(fullPath)) {
      console.log(`⚠️  CSS file not found: ${cssFile}`);
      continue;
    }
    const content = fs.readFileSync(fullPath, 'utf-8');
    const classes = extractCssClasses(content);
    const pseudoClasses = extractPseudoClasses(content);
    
    classes.forEach(c => {
      if (!definedClasses.has(c)) definedClasses.set(c, new Set());
      definedClasses.get(c).add(cssFile);
    });
    
    pseudoClasses.forEach(c => {
      if (!definedClasses.has(c)) definedClasses.set(c, new Set());
      definedClasses.get(c).add(cssFile + ' (pseudo)');
    });
    
    console.log(`  ${cssFile}: ${classes.size} classes defined`);
  }
  
  console.log(`\n📋 Total unique classes defined: ${definedClasses.size}\n`);
  
  // 2. Extract all used classes from source files
  const usedClasses = new Set();
  const usedClassLocations = new Map(); // className -> Set of files it's used in
  
  for (const sourceFile of SOURCE_FILES) {
    const fullPath = path.resolve(sourceFile);
    if (!fs.existsSync(fullPath)) {
      console.log(`⚠️  Source file not found: ${sourceFile}`);
      continue;
    }
    const content = fs.readFileSync(fullPath, 'utf-8');
    const classes = extractUsedClasses(content);
    
    classes.forEach(c => {
      usedClasses.add(c);
      if (!usedClassLocations.has(c)) usedClassLocations.set(c, new Set());
      usedClassLocations.get(c).add(sourceFile);
    });
  }
  
  console.log(`📋 Total unique classes used: ${usedClasses.size}\n`);
  
  // 3. Find unused classes
  const unusedClasses = [];
  for (const [className, files] of definedClasses) {
    if (!usedClasses.has(className)) {
      unusedClasses.push({ className, files: Array.from(files) });
    }
  }
  
  // 4. Find classes used but not defined (potential typos or dynamic classes)
  const undefinedUsedClasses = [];
  for (const className of usedClasses) {
    if (!definedClasses.has(className)) {
      undefinedUsedClasses.push({ className, files: Array.from(usedClassLocations.get(className)) });
    }
  }
  
  // 5. Report results
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('📉 UNUSED CSS CLASSES (defined but never used)');
  console.log('═══════════════════════════════════════════════════════════════');
  
  if (unusedClasses.length === 0) {
    console.log('  ✅ None found! All CSS classes are used.');
  } else {
    // Group by file
    const byFile = new Map();
    for (const { className, files } of unusedClasses) {
      for (const file of files) {
        if (!byFile.has(file)) byFile.set(file, []);
        byFile.get(file).push(className);
      }
    }
    
    for (const [file, classes] of byFile) {
      console.log(`\n  📄 ${file} (${classes.length} unused):`);
      classes.sort().forEach(c => console.log(`     .${c}`));
    }
    
    console.log(`\n  Total unused: ${unusedClasses.length}`);
  }
  
  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log('🔍 CLASSES USED BUT NOT DEFINED (potential typos/dynamic)');
  console.log('═══════════════════════════════════════════════════════════════');
  
  if (undefinedUsedClasses.length === 0) {
    console.log('  ✅ None found! All used classes are defined in CSS.');
  } else {
    undefinedUsedClasses.sort((a, b) => a.className.localeCompare(b.className));
    for (const { className, files } of undefinedUsedClasses) {
      console.log(`  .${className} — used in: ${Array.from(files).join(', ')}`);
    }
    console.log(`\n  Total undefined: ${undefinedUsedClasses.length}`);
  }
  
  // 6. Summary
  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log('📊 SUMMARY');
  console.log('═══════════════════════════════════════════════════════════════');
  console.log(`  Defined classes: ${definedClasses.size}`);
  console.log(`  Used classes: ${usedClasses.size}`);
  console.log(`  Unused classes: ${unusedClasses.length}`);
  console.log(`  Undefined but used: ${undefinedUsedClasses.length}`);
  console.log(`  Usage rate: ${((usedClasses.size / definedClasses.size) * 100).toFixed(1)}%`);
  
  // Return exit code based on findings
  if (unusedClasses.length > 0) {
    console.log('\n⚠️  Unused classes found. Consider removing them.');
    process.exit(1);
  } else {
    console.log('\n✅ All CSS classes are in use.');
    process.exit(0);
  }
}

main().catch(console.error);