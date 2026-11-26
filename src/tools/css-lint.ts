// ─── CSS lint CLI — unused classes & non-compliant spacing ─────────────────
// Run: `bun run css:lint` — scans CSS files for violations
// Run: `bun run css:fix` — fixes spacing issues automatically
//
// Checks:
// 1. Unused classes — defined in CSS but never used in HTML/JS
// 2. Non-compliant spacing — hardcoded px values that should use --space-N
//
// Exit code: 0 if clean, 1 if violations found

import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const PUBLIC_DIR = join(import.meta.dirname || process.cwd(), "..", "..", "public");
const SRC_DIR = join(import.meta.dirname || process.cwd(), "..", "..", "src");

// Space scale from theme.css
const SPACE_MAP: Record<number, string> = {
  4: "--space-1",
  8: "--space-2",
  12: "--space-3",
  16: "--space-4",
  24: "--space-5",
  32: "--space-6",
  48: "--space-7",
};

function extractDefinedClasses(cssContent: string, filePath: string): Set<string> {
  const classes = new Set<string>();
  // Remove CSS comments first to avoid false positives
  const noComments = cssContent.replace(/\/\*[\s\S]*?\*\//g, "");
  // Remove @import statements and url() references to avoid false positives like .css in theme.css
  const noImports = noComments.replace(/@import\s+[^;]+;/g, "").replace(/url\([^)]+\)/g, "");
  const matches = noImports.matchAll(/\.[a-zA-Z_][a-zA-Z0-9_-]*/g);
  for (const match of matches) {
    classes.add(match[0]);
  }
  return classes;
}

function extractUsedClasses(content: string): Set<string> {
  const classes = new Set<string>();

  // class="..." and className="..."
  for (const match of content.matchAll(/class(?:Name)?\s*=\s*"([^"]*)"/g)) {
    for (const cls of match[1].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
  }

  // classList.add/toggle/remove/replace("...")
  for (const match of content.matchAll(/classList\.(?:add|toggle|remove|replace)\s*\(\s*"([^"]*)"\s*\)/g)) {
    for (const cls of match[1].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
  }

  // classList.toggle("class", boolean) - two args
  for (const match of content.matchAll(/classList\.(?:add|toggle|remove|replace)\s*\(\s*"([^"]*)"\s*,/g)) {
    for (const cls of match[1].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
  }

  // querySelector(All)(".foo")
  for (const match of content.matchAll(/querySelector(?:All)?\s*\(\s*"([^"]*)"/g)) {
    const selector = match[1];
    for (const clsMatch of selector.matchAll(/\.([a-zA-Z_][a-zA-Z0-9_-]*)/g)) {
      classes.add(`.${clsMatch[1]}`);
    }
  }

  // className = "..." (with space before =)
  for (const match of content.matchAll(/className\s*=\s*"([^"]*)"/g)) {
    for (const cls of match[1].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
  }

  // class=`...` template literals - extract static parts
  for (const match of content.matchAll(/class\s*=\s*`([^`]*)`/g)) {
    const templateContent = match[1];
    const staticParts = templateContent.split(/\$\{[^}]*\}/g);
    for (const part of staticParts) {
      for (const cls of part.split(/\s+/)) {
        if (cls) classes.add(`.${cls}`);
      }
    }
  }

  // className=`...` template literals
  for (const match of content.matchAll(/className\s*=\s*`([^`]*)`/g)) {
    const templateContent = match[1];
    const staticParts = templateContent.split(/\$\{[^}]*\}/g);
    for (const part of staticParts) {
      for (const cls of part.split(/\s+/)) {
        if (cls) classes.add(`.${cls}`);
      }
    }
  }

  // querySelector(All)(`...`) template literals
  for (const match of content.matchAll(/querySelector(?:All)?\s*\(\s*`([^`]*)`/g)) {
    const selector = match[1];
    for (const clsMatch of selector.matchAll(/\.([a-zA-Z_][a-zA-Z0-9_-]*)/g)) {
      classes.add(`.${clsMatch[1]}`);
    }
  }

  // classList.add/toggle/remove/replace with template literals
  for (const match of content.matchAll(/classList\.(?:add|toggle|remove|replace)\s*\(\s*`([^`]*)`/g)) {
    const templateContent = match[1];
    const staticParts = templateContent.split(/\$\{[^}]*\}/g);
    for (const part of staticParts) {
      for (const cls of part.split(/\s+/)) {
        if (cls) classes.add(`.${cls}`);
      }
    }
  }

  // Also extract from concatenated strings like "tape-row" + (row.isPower ? " is-power" : "")
  for (const match of content.matchAll(/"([^"]*[a-zA-Z_][a-zA-Z0-9_-]*)"\s*\+\s*\(/g)) {
    for (const cls of match[1].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
  }

  // Also extract from ternary expressions like (condition ? " class1" : " class2")
  for (const match of content.matchAll(/\?\s*"([^"]*)"\s*:\s*"([^"]*)"/g)) {
    for (const cls of match[1].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
    for (const cls of match[2].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
  }

  // Also extract from ternary expressions in className assignments
  for (const match of content.matchAll(/className\s*=\s*"[^"]*"\s*\+\s*\([^)]*\?\s*"([^"]*)"\s*:\s*"([^"]*)"\)/g)) {
    for (const cls of match[1].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
    for (const cls of match[2].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
  }

  // classList.toggle("class", condition) pattern - extract the class
  for (const match of content.matchAll(/classList\.toggle\s*\(\s*"([^"]*)"\s*,\s*[^)]*\)/g)) {
    for (const cls of match[1].split(/\s+/)) {
      if (cls) classes.add(`.${cls}`);
    }
  }

  return classes;
}

function findNonCompliantSpacing(cssContent: string, filePath: string): Array<{ line: number; property: string; value: string; suggestion?: string }> {
  const violations: Array<{ line: number; property: string; value: string; suggestion?: string }> = [];
  const lines = cssContent.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Skip lines that already use var(--space-
    if (line.includes("var(--space-")) continue;

    // Match margin/padding/gap with hardcoded px values
    const spacingMatch = line.match(/(margin|padding|gap|row-gap|column-gap)\s*:\s*(\d+)px/g);
    if (!spacingMatch) continue;

    for (const match of spacingMatch) {
      const pxValue = parseInt(match.match(/(\d+)px/)![1], 10);
      // Check if this px value matches our space scale
      if (pxValue in SPACE_MAP) {
        violations.push({
          line: i + 1,
          property: match.split(":")[0].trim(),
          value: `${pxValue}px`,
          suggestion: `var(${SPACE_MAP[pxValue as keyof typeof SPACE_MAP]})`,
        });
      }
    }
  }

  return violations;
}

function scanDirectory(dir: string, extensions: string[]): Array<{ file: string; content: string }> {
  const files: Array<{ file: string; content: string }> = [];

  try {
    const entries = readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory() && !entry.name.startsWith(".")) {
        files.push(...scanDirectory(fullPath, extensions));
      } else if (entry.isFile() && extensions.some(ext => entry.name.endsWith(ext))) {
        const content = readFileSync(fullPath, "utf-8");
        files.push({ file: fullPath, content });
      }
    }
  } catch (e) {
    // Directory might not exist
  }

  return files;
}

function main() {
  console.log("🔍 Scanning CSS files...\n");

  // Read all CSS files
  const cssFiles = scanDirectory(PUBLIC_DIR, [".css"]);
  const allDefinedClasses = new Set<string>();
  const spacingViolations: Array<{ file: string; line: number; property: string; value: string; suggestion?: string }> = [];

  for (const { file, content } of cssFiles) {
    const defined = extractDefinedClasses(content, file);
    defined.forEach(cls => allDefinedClasses.add(cls));

    const violations = findNonCompliantSpacing(content, file);
    for (const v of violations) {
      spacingViolations.push({ file, ...v });
    }
  }

  // Read all HTML and JS files to find used classes
  const htmlFiles = scanDirectory(PUBLIC_DIR, [".html"]);
  const jsFiles = scanDirectory(PUBLIC_DIR, [".js"]);
  const srcFiles = scanDirectory(SRC_DIR, [".ts", ".tsx", ".jsx", ".js"]);

  const allUsedClasses = new Set<string>();
  for (const { content } of [...htmlFiles, ...jsFiles, ...srcFiles]) {
    const used = extractUsedClasses(content);
    used.forEach(cls => allUsedClasses.add(cls));
  }

  // Find unused classes
  const unusedClasses = Array.from(allDefinedClasses)
    .filter(cls => !allUsedClasses.has(cls))
    .sort();

  // Report findings
  let hasErrors = false;

  if (unusedClasses.length > 0) {
    hasErrors = true;
    console.log(`✗ ${unusedClasses.length} unused class(es) found:\n`);
    for (const cls of unusedClasses.slice(0, 50)) {
      console.log(`  ${cls}`);
    }
    if (unusedClasses.length > 50) {
      console.log(`  ... and ${unusedClasses.length - 50} more`);
    }
    console.log();
  } else {
    console.log("✓ No unused classes\n");
  }

  if (spacingViolations.length > 0) {
    hasErrors = true;
    console.log(`✗ ${spacingViolations.length} non-compliant spacing value(s):\n`);
    const byFile = new Map<string, typeof spacingViolations>();
    for (const v of spacingViolations) {
      if (!byFile.has(v.file)) byFile.set(v.file, []);
      byFile.get(v.file)!.push(v);
    }
    for (const [file, violations] of byFile) {
      const relPath = relative(PUBLIC_DIR, file);
      console.log(`  ${relPath}:`);
      for (const v of violations.slice(0, 10)) {
        console.log(`    line ${v.line}: ${v.property}: ${v.value} → ${v.suggestion}`);
      }
      if (violations.length > 10) {
        console.log(`    ... and ${violations.length - 10} more`);
      }
    }
    console.log();
  } else {
    console.log("✓ All spacing uses --space-N scale\n");
  }

  if (hasErrors) {
    console.log("CSS lint found violations. Run `bun run css:fix` to auto-fix spacing issues.");
    process.exit(1);
  } else {
    console.log("All clean! ✓");
    process.exit(0);
  }
}

main();