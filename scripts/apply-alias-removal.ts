// ─── One-off: fold draft-variant characters into their canonical bearers ────
// Deletes the variant rows (roster, guides, PROMOTED_SLUGS, folk) resolved in
// the alias audit. The canonical aliases themselves go in EXTRA_ALIASES.
// Delete this script after `bun run seed` reports green.
//
// Already applied in an earlier run: audit-promoted.ts (roster rows, guide
// entries, PROMOTED_SLUGS) and maint-tolkien-01.ts (9 folk rows).

import { readFileSync, writeFileSync } from "node:fs";

function removeLines(path: string, prefixes: string[]): void {
  const src = readFileSync(path, "utf8");
  const lines = src.split("\n");
  const kept: string[] = [];
  const removed: string[] = [];
  for (const line of lines) {
    const t = line.trim();
    if (prefixes.some((p) => t.startsWith(p))) removed.push(t.slice(0, 70));
    else kept.push(line);
  }
  if (removed.length !== prefixes.length) {
    throw new Error(
      `${path}: expected ${prefixes.length} removals, found ${removed.length}:\n  ` +
        removed.join("\n  "),
    );
  }
  writeFileSync(path, kept.join("\n"));
  console.log(`${path}: removed ${removed.length} lines`);
}

removeLines("src/content/packs/maintenance/maint-tolkien-02.ts", [
  '["Eofor",',
  '["Eofored",',
  '["Failivrin",',
  '["Flindirig",',
  '["Fionwe Urion",',
  '["Foaloke",',
  '["Glorwendel",',
  '["Gopmoge",',
  '["Gorboduc Brandybuck",',
  '["Guthwin",',
  '["Grimhelm",',
  '["Heorulf",',
  '["Hundar",',
  '["Hundor",',
  '["Indor",',
  '["Hyarmendakil I",',
  '["Ilien",',
  '["Irith",',
  '["Jomund",',
]);

removeLines("src/content/packs/maintenance/maint-tolkien-03.ts", [
  '["Peleg",',
]);

console.log("done");
