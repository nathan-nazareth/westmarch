import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * CSS lint for the Westmarch stylesheets.
 *
 *   1. A class the stylesheets define but nothing in the app ever uses is
 *      dead weight. It still ships to every visitor, and it misleads the
 *      next person who reads the rule and wonders who it is for.
 *   2. A spacing value the house scale already names (4, 8, 12, 16, 24, 32,
 *      48) should say `var(--space-N)` rather than repeat the number.
 *   3. A custom property the stylesheets use but never define. The
 *      declaration it appears in is invalid at computed-value time, so the
 *      rule quietly does nothing — a page that looks styled and is not.
 *
 * The usage test is deliberately generous: a class counts as used when its
 * name turns up anywhere in the app's markup, scripts or content. A false
 * "unused" report sends a maintainer hunting through the code for a class
 * that is plainly in use, so the lint errs towards silence.
 */

const STYLE_DIR = "public";
const APP_DIRS = ["public", "src"];
const SCAN_EXT = [".html", ".js", ".ts"];
const SKIP_DIRS = ["node_modules", "images", "og", "data"];

const SPACE_MAP: Record<number, string> = {
  4: "--space-1",
  8: "--space-2",
  12: "--space-3",
  16: "--space-4",
  24: "--space-5",
  32: "--space-6",
  48: "--space-7",
};

function walk(dir: string, exts: string[], out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.includes(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path, exts, out);
    else if (exts.some((ext) => path.endsWith(ext))) out.push(path);
  }
  return out;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** The class selectors a stylesheet defines, read from the selector half of each rule. */
function definedClasses(css: string): Set<string> {
  const classes = new Set<string>();
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const match of stripped.matchAll(/([^{}]+)\{[^{}]*\}/g)) {
    const selector = match[1].trim();
    if (selector.startsWith("@")) continue;
    for (const found of selector.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) {
      classes.add(found[1]);
    }
  }
  return classes;
}

function findNonCompliantSpacing(
  cssContent: string,
  filePath: string,
): Array<{ line: number; property: string; value: string; suggestion: string }> {
  const violations: Array<{ line: number; property: string; value: string; suggestion: string }> = [];
  const lines = cssContent.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes("var(--space-")) continue;

    for (const match of line.matchAll(/(margin|padding|gap|row-gap|column-gap)\s*:\s*(\d+)px/g)) {
      const pxValue = parseInt(match[2], 10);
      const variable = SPACE_MAP[pxValue];
      if (!variable) continue;
      violations.push({
        line: i + 1,
        property: match[1],
        value: `${pxValue}px`,
        suggestion: `var(${variable})`,
      });
    }
  }

  return violations;
}

function findUndefinedVars(
  cssContent: string,
  filePath: string,
  defined: Set<string>,
): Array<{ file: string; line: number; name: string }> {
  const found: Array<{ file: string; line: number; name: string }> = [];
  const lines = cssContent.split("\n");
  for (let i = 0; i < lines.length; i++) {
    for (const match of lines[i].matchAll(/var\(\s*(--[a-z0-9-]+)\s*([,)])/g)) {
      const name = match[1];
      if (defined.has(name)) continue;
      // A fallback covers the missing property, so the rule still works.
      if (match[2] === ",") continue;
      found.push({ file: filePath, line: i + 1, name });
    }
  }
  return found;
}

function main(): void {
  const styleFiles = walk(STYLE_DIR, [".css"]);
  const appFiles = APP_DIRS.flatMap((dir) => walk(dir, SCAN_EXT));
  const corpus = appFiles.map((file) => readFileSync(file, "utf8")).join("\n");

  const isUsed = (name: string): boolean =>
    new RegExp(`(^|[^\\w-])${escapeRegExp(name)}([^\\w-]|$)`).test(corpus);

  console.log("🔍 Scanning CSS files...\n");

  const defined = new Map<string, Set<string>>();
  const violations: Array<{ file: string; line: number; property: string; value: string; suggestion: string }> = [];

  // Every custom property the stylesheets define, wherever they define it.
  const properties = new Set<string>();
  for (const file of styleFiles) {
    const css = readFileSync(file, "utf8");
    for (const match of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(--[a-z0-9-]+)\s*:/g)) {
      properties.add(match[1]);
    }
  }

  const undefinedVars: Array<{ file: string; line: number; name: string }> = [];

  for (const file of styleFiles) {
    const css = readFileSync(file, "utf8");
    for (const cls of definedClasses(css)) {
      if (!defined.has(cls)) defined.set(cls, new Set());
      defined.get(cls)!.add(file);
    }
    for (const violation of findNonCompliantSpacing(css, file)) {
      violations.push({ file, ...violation });
    }
    undefinedVars.push(...findUndefinedVars(css, file, properties));
  }

  const unused = [...defined.entries()]
    .filter(([name]) => !isUsed(name))
    .map(([name, files]) => ({ name, files: [...files] }))
    .sort((a, b) => a.name.localeCompare(b.name));

  if (unused.length > 0) {
    console.log(`✗ ${unused.length} unused class(es) found:\n`);
    for (const entry of unused) {
      console.log(`  .${entry.name}  (${entry.files.join(", ")})`);
    }
    console.log("");
  }

  if (violations.length > 0) {
    console.log(`✗ ${violations.length} non-compliant spacing value(s):\n`);
    for (const violation of violations) {
      console.log(`  ${violation.file}:`);
      console.log(`    line ${violation.line}: ${violation.property}: ${violation.value} → ${violation.suggestion}`);
    }
    console.log("");
  }

  if (undefinedVars.length > 0) {
    console.log(`✗ ${undefinedVars.length} undefined custom propert(ies):\n`);
    for (const entry of undefinedVars) {
      console.log(`  ${entry.file}:${entry.line}  var(${entry.name})`);
    }
    console.log("");
  }

  if (unused.length === 0 && violations.length === 0 && undefinedVars.length === 0) {
    console.log("✓ No dead classes, no off-scale spacing, no undefined variables.\n");
    return;
  }

  console.log("CSS lint found violations. Fix the list above, then run `bun run css:lint` again.");
  process.exitCode = 1;
}

main();
