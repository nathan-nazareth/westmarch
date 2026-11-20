#!/usr/bin/env node

/**
 * CSS Design Standards Audit for Westmarch
 * 
 * Scans CSS files for:
 * 1. Truly unused CSS classes (classes defined but never used in HTML or JS)
 * 2. Non-compliant spacing values
 * 
 * Based on the project's design system in theme.css:
 * - Spacing: 4, 8, 12, 16, 24, 32, 48 (base), plus 6, 9, 10, 14, 18, 20, 22, 26, 28, 30, 34, 38, 40
 * - Radii: 2px (hair), 4px (sm), 6px (md), 8px (lg), 10px (xl), 999px (pill)
 * - Colors defined as CSS variables in :root
 */

import { readdirSync, readFileSync, statSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(import.meta.url);
const ROOT = resolve(__dirname, '../..');
const PUBLIC_DIR = join(ROOT, 'public');
const JS_DIR = join(PUBLIC_DIR, 'js');

// ============================================================================
// Design system values
// ============================================================================
const DESIGN_SPACING = new Set([4, 6, 8, 9, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 56, 64]);

// Breakpoints
const BREAKPOINTS = new Set([560, 561, 640, 700, 800, 900, 980, 1200]);

// Border widths
const BORDERS = new Set([1, 2, 3]);

// Shadows
const SHADOW_SIZES = new Set([2, 4, 6, 8, 10, 12, 14, 18, 22, 24, 26]);

// ============================================================================
// Extract CSS classes from all CSS files
// ============================================================================
function extractCssClasses(cssContent, filePath) {
  const classes = new Map();
  const lines = cssContent.split('\n');
  
  let currentLine = 0;
  for (const line of lines) {
    currentLine++;
    const fullMatch = line.match(/\.([a-zA-Z][a-zA-Z0-9_-]*)/g);
    if (fullMatch) {
      for (const match of fullMatch) {
        const className = match.slice(1);
        if (!classes.has(className)) {
          classes.set(className, []);
        }
        classes.get(className).push({ file: filePath, line: currentLine });
      }
    }
  }
  
  return classes;
}

// ============================================================================
// Extract class usage from HTML and JS files
// ============================================================================
function extractUsedClassesFromHtml(htmlContent) {
  const classes = new Set();
  const classAttrRegex = /class=["']([^"']+)["']/g;
  let match;
  while ((match = classAttrRegex.exec(htmlContent)) !== null) {
    const classList = match[1].split(/\s+/);
    for (const cls of classList) {
      if (cls) classes.add(cls);
    }
  }
  return classes;
}

function extractUsedClassesFromJs(jsContent) {
  const classes = new Set();
  
  // Match patterns like class="..." or class='...' in template literals
  const classAttrRegex = /class=(["'])([\w\s\-${}"'>\s]+?)\1/g;
  let m;
  while ((m = classAttrRegex.exec(jsContent)) !== null) {
    const classStr = m[2];
    const classMatches = classStr.match(/([a-zA-Z][a-zA-Z0-9_-]*)/g);
    if (classMatches) {
      for (const cls of classMatches) {
        classes.add(cls);
      }
    }
  }
  
  // Match classList.add/remove/toggle
  const classListMethodRegex = /\.classList\.(add|remove|toggle)\s*\(\s*["']([^"']+)["']/g;
  while ((m = classListMethodRegex.exec(jsContent)) !== null) {
    const classList = m[2].split(/,\s*/);
    for (const cls of classList) {
      const cleaned = cls.trim().replace(/^["']|["']$/g, '');
      if (cleaned) classes.add(cleaned);
    }
  }
  
  // Match className = "..."
  const classNameRegex = /\.className\s*=\s*["']([^"']+)["']/g;
  while ((m = classNameRegex.exec(jsContent)) !== null) {
    const classList = m[1].split(/\s+/);
    for (const cls of classList) {
      if (cls) classes.add(cls);
    }
  }
  
  // Match querySelector with class selectors
  const querySelectorRegex = /querySelectorAll?\s*\(\s*["'][^"']*\.([a-zA-Z][a-zA-Z0-9_-]+)[^"']*["']/g;
  while ((m = querySelectorRegex.exec(jsContent)) !== null) {
    classes.add(m[1]);
  }
  
  return classes;
}

// ============================================================================
// Check if a spacing value is compliant
// ============================================================================
function isCompliantSpacing(value) {
  if (DESIGN_SPACING.has(value)) return true;
  // Allow breakpoints
  if (BREAKPOINTS.has(value)) return true;
  // Allow borders
  if (BORDERS.has(value)) return true;
  // Allow shadow sizes
  if (SHADOW_SIZES.has(value)) return true;
  // Allow text-related sizes (font sizes, line heights)
  if (value >= 10 && value <= 20) return true;
  // Allow container max-widths
  if ([320, 400, 420, 480, 560, 600, 640, 700, 780, 800, 860, 900, 980, 1000, 1100, 1200, 1400]) {
    // These are often max-width values, may be intentional
  }
  return false;
}

// ============================================================================
// Main audit function
// ============================================================================
async function runAudit() {
  console.log('CSS Design Standards Audit');
  console.log('='.repeat(60));
  
  // 1. Read all CSS files
  const cssFiles = readdirSync(PUBLIC_DIR).filter(f => f.endsWith('.css'));
  console.log(`\nFound ${cssFiles.length} CSS file(s): ${cssFiles.join(', ')}`);
  
  // 2. Extract all CSS classes and spacing values
  const allCssClasses = new Map();
  let fullCssContent = '';
  
  for (const cssFile of cssFiles) {
    const filePath = join(PUBLIC_DIR, cssFile);
    const content = readFileSync(filePath, 'utf-8');
    fullCssContent += content + '\n';
    const classes = extractCssClasses(content, cssFile);
    for (const [cls, locations] of classes) {
      if (!allCssClasses.has(cls)) {
        allCssClasses.set(cls, []);
      }
      allCssClasses.get(cls).push(...locations);
    }
  }
  
  console.log(`Found ${allCssClasses.size} unique CSS classes defined`);
  
  // 3. Read all HTML files and JS files
  const htmlFiles = readdirSync(PUBLIC_DIR).filter(f => f.endsWith('.html'));
  const jsFiles = [];
  
  function findJsFiles(dir) {
    try {
      const entries = readdirSync(dir);
      for (const entry of entries) {
        const fullPath = join(dir, entry);
        try {
          const stat = statSync(fullPath);
          if (stat.isDirectory() && !entry.startsWith('.') && entry !== 'node_modules') {
            findJsFiles(fullPath);
          } else if (entry.endsWith('.js')) {
            jsFiles.push(fullPath);
          }
        } catch {}
      }
    } catch {}
  }
  findJsFiles(JS_DIR);
  
  console.log(`Found ${htmlFiles.length} HTML file(s) and ${jsFiles.length} JS file(s)`);
  
  // 4. Extract used classes
  const usedClasses = new Set();
  
  for (const htmlFile of htmlFiles) {
    const content = readFileSync(join(PUBLIC_DIR, htmlFile), 'utf-8');
    const classes = extractUsedClassesFromHtml(content);
    for (const cls of classes) usedClasses.add(cls);
  }
  
  for (const jsFile of jsFiles) {
    const content = readFileSync(jsFile, 'utf-8');
    const classes = extractUsedClassesFromJs(content);
    for (const cls of classes) usedClasses.add(cls);
  }
  
  // 5. Add known state classes that are used dynamically
  const stateClasses = ['open', 'on', 'active', 'show', 'done', 'working', 'blocked', 'idle', 'stale', 'solved', 'win', 'loss'];
  for (const cls of stateClasses) {
    usedClasses.add(cls);
  }
  
  // 6. Find unused classes
  const unusedClasses = [];
  for (const [cls, locations] of allCssClasses) {
    if (!usedClasses.has(cls)) {
      unusedClasses.push({ name: cls, locations, count: locations.length });
    }
  }
  
  // 7. Find non-compliant spacing
  const spacingValues = extractSpacingValues(fullCssContent);
  const nonCompliantValues = [...spacingValues].filter(v => !isCompliantSpacing(v));
  
  // 8. Report findings
  console.log('\n' + '='.repeat(60));
  console.log('FINDINGS');
  console.log('='.repeat(60));
  
  if (unusedClasses.length > 0) {
    console.log(`\n⚠ Unused CSS classes (${unusedClasses.length}):`);
    for (const item of unusedClasses) {
      console.log(`  • .${item.name} (${item.count} ${item.count === 1 ? 'definition' : 'definitions'})`);
    }
  } else {
    console.log('\n✓ No unused CSS classes found');
  }
  
  if (nonCompliantValues.length > 0) {
    console.log(`\n⚠ Potential non-compliant spacing values (${nonCompliantValues.length}):`);
    const sorted = [...nonCompliantValues].sort((a, b) => a - b);
    // Filter to show only spacing-like values (not breakpoints, not borders)
    const spacingLike = sorted.filter(v => v > 50 && v < 200);
    if (spacingLike.length > 0) {
      console.log('  Recommended: Use values from the design system: 4, 8, 12, 16, 24, 32, 48, and related increments');
      for (const val of spacingLike) {
        console.log(`  • ${val}px`);
      }
    }
  } else {
    console.log('\n✓ All spacing values comply with design system');
  }
  
  // 9. Generate summary
  console.log('\n' + '='.repeat(60));
  console.log('SUMMARY');
  console.log('='.repeat(60));
  console.log(`Total CSS classes defined: ${allCssClasses.size}`);
  console.log(`Total classes used: ${usedClasses.size}`);
  console.log(`Unused classes: ${unusedClasses.length}`);
  
  return {
    unusedClasses,
    nonCompliantValues,
    totalClasses: allCssClasses.size,
    usedClasses: usedClasses.size
  };
}

function extractSpacingValues(cssContent) {
  const values = new Set();
  const pxRegex = /(\d+)px/g;
  let match;
  while ((match = pxRegex.exec(cssContent)) !== null) {
    values.add(parseInt(match[1], 10));
  }
  return values;
}

runAudit().catch(err => {
  console.error('Audit failed:', err);
  process.exit(1);
});