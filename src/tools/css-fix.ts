// ─── CSS fix CLI — auto-fixes non-compliant spacing ────────────────────────────
// Run: `bun run css:fix`
//
// This tool automatically converts hardcoded px values to use the --space-N
// design tokens where applicable.

import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const PUBLIC_DIR = join(import.meta.dirname || process.cwd(), "..", "..", "public");

// Space scale from theme.css
const SPACE_MAP: Record<number, string> = {
  1: "--space-1",
  2: "--space-2",
  3: "--space-3",
  4: "--space-4",
  5: "--space-5",
  6: "--space-6",
  7: "--space-7",
};

// Reverse map: px value -> variable name
const PX_TO_SPACE: Record<number, string> = {
  4: "--space-1",
  8: "--space-2",
  12: "--space-3",
  16: "--space-4",
  24: "--space-5",
  32: "--space-6",
  48: "--space-7",
};

type SpacingViolation = {
  file: string;
  line: number;
  property: string;
  oldValue: string;
  newValue: string;
};

function fixCssFile(filePath: string): Array<SpacingViolation> {
  const content = readFileSync(filePath, "utf-8");
  const lines = content.split("\n");
  const violations: Array<SpacingViolation> = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Skip lines that already use var(--space-
    if (line.includes("var(--space-")) continue;

    // Match margin/padding/gap with hardcoded px values
    // We look for values that match our scale
    let newLine = line;
    let changed = false;

    for (const [px, varName] of Object.entries(PX_TO_SPACE)) {
      const pxValue = Number(px);
      // Match property: value (e.g., "margin: 8px;")
      // Also match property: value value (e.g., "margin: 8px 16px")
      const regex = new RegExp(`\\b(margin|padding|gap|row-gap|column-gap)\\s*:\\s*(${pxValue}px)`, "g");
      if (regex.test(line)) {
        // Replace the specific px value with var(--space-N)
        const newValue = line.replace(
          new RegExp(`(${pxValue})px`, "g"),
          `var(${varName})`
        );
        if (newValue !== line) {
          newLine = newValue;
          changed = true;
          violations.push({
            file: filePath,
            line: i + 1,
            property: line.match(/\b(margin|padding|gap|row-gap|column-gap)\b/)?.[0] || "unknown",
            oldValue: line,
            newValue: newLine
          });
        }
      }
    }

    if (changed) {
      lines[i] = newLine;
    }
  }

  if (violations.length > 0) {
    writeFileSync(filePath, lines.join("\n"), "utf-8");
  }

  return violations;
}

function main() {
  console.log("🔧 Fixing non-compliant CSS spacing...\n");

  const cssFiles = readdirSync(PUBLIC_DIR, { withFileTypes: true })
    .filter(e => e.isFile() && e.name.endsWith(".css"))
    .map(e => join(PUBLIC_DIR, e.name));

  let totalViolations = 0;
  const allViolations: Array<SpacingViolation> = [];

  for (const file of cssFiles) {
    const violations = fixCssFile(file);
    allViolations.push(...violations);
    totalViolations += violations.length;
  }

  if (totalViolations > 0) {
    console.log(`Fixed ${totalViolations} spacing value(s):\n`);
    const byFile = new Map<string, typeof allViolations>();
    for (const v of allViolations) {
      if (!byFile.has(v.file)) byFile.set(v.file, []);
      byFile.get(v.file)!.push(v);
    }
    for (const [file, violations] of byFile) {
      const relPath = relative(PUBLIC_DIR, file);
      for (const v of violations) {
        const propMatch = v.oldValue.match(/\b(margin|padding|gap|row-gap|column-gap)\s*:\s*/);
        console.log(`  ${relPath}:${v.line} ${propMatch?.[0].trim()}: ${v.oldValue.split(":")[1]?.trim().replace(/[\s{].*/, " ") || ""}`);
      }
    }
    console.log("\n✓ Spacing values updated to use --space-N design tokens");
  } else {
    console.log("✓ All spacing already uses --space-N design tokens");
  }
}

main();