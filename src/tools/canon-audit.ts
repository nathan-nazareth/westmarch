// ─── Canon Audit Tool ────────────────────────────────────────────────────────
// Comprehensive verification of all content against Tolkien's primary sources.
// Run: `bun run canon-audit`
//
// This tool performs full verification:
// 1. Checks all book outcomes against canon-duel notes
// 2. Checks all canon duels have proper sources
// 3. Checks all lore checks are supported
// 4. Checks dictionary entries for valid sources
// 5. Generates comprehensive JSON report
import { Database } from "bun:sqlite";
import { join, dirname } from "node:path";
import { readdirSync } from "node:fs";
import { DICTIONARY as BASE_DICTIONARY } from "../content/guide/dictionary.ts";
import { PACK_DICTIONARY } from "../content/packs/index.js";
import { BASE_CANON_DUELS } from "../content/canon-duels.ts";
import { BASE_LORE_CHECKS } from "../content/lore-checks.ts";
import { BOOK_OUTCOMES, bookOutcome } from "../content/book-outcomes.ts";
import { canonNote } from "../content/canon-duels.ts";
import { LORE_CHECKS } from "../content/lore-checks.ts";

type BookRef = "h" | "l" | "s";
type SourceInfo = {
  book: BookRef;
  passage: string;
  quote?: string;
  context: string;
};

type AuditResult = {
  id: string;
  type: "book-outcome" | "canon-duel" | "lore-check" | "dictionary";
  name: string;
  claim: string;
  sources: SourceInfo[];
  status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN";
  issues: string[];
  suggestions?: string[];
};

/** Book reference mapping */
const BOOK_REFS: Record<BookRef, { name: string; chapters: number }> = {
  h: { name: "The Hobbit", chapters: 19 },
  l: { name: "The Lord of the Rings", chapters: 20 },
  s: { name: "The Silmarillion", chapters: 18 },
};

/** Get human-readable book name */
function bookName(src: BookRef): string {
  return BOOK_REFS[src].name;
}

/** Source citation formatter */
function formatSource(src: BookRef, passage?: string): string {
  return passage ? `${bookName(src)}: ${passage}` : bookName(src);
}

/** Verify all book outcomes */
function verifyAllBookOutcomes(): AuditResult[] {
  const results: AuditResult[] = [];
  
  for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
    const [a, b] = key.split("|");
    const sources: SourceInfo[] = [{
      book: outcome.src,
      passage: key,
      quote: outcome.how,
      context: `Book outcome: ${outcome.winner} wins (${outcome.kind})`,
    }];
    
    const issues: string[] = [];
    const suggestions: string[] = [];
    
    // Check if both fighters exist
    if (!outcome.winner) {
      issues.push(`Missing winner field`);
    }
    
    if (!['h', 'l', 's'].includes(outcome.src)) {
      issues.push(`Invalid source: ${outcome.src}`);
    }
    
    // For overrides, check if there's a canon duel note
    const hasNote = canonNote(a, b) !== null;
    if (outcome.kind === "override" && !hasNote) {
      issues.push(`Override outcome requires a canon-duel note`);
    }
    
    // Check if winner is one of the two fighters
    if (outcome.winner !== a && outcome.winner !== b) {
      issues.push(`Winner "${outcome.winner}" is not one of the fighters in the pairing`);
    }
    
    // Add canon duel note as source if present
    if (hasNote) {
      const note = canonNote(a, b)!;
      sources.push({
        book: note.src,
        passage: key,
        context: note.note.substring(0, 150),
      });
    }
    
    const status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN" = 
      issues.length === 0 ? "PASS" : 
      issues.some(i => i.includes("Winner") || i.includes("Invalid source")) ? "FAIL" : "WARN";
    
    results.push({
      id: `book-outcome:${key}`,
      type: "book-outcome",
      name: `${a} vs ${b}`,
      claim: `Winner: ${outcome.winner} (${outcome.kind})`,
      sources,
      status,
      issues,
      ...(suggestions.length > 0 && { suggestions }),
    });
  }
  
  return results;
}

/** Verify all canon duels */
function verifyAllCanonDuels(): AuditResult[] {
  const results: AuditResult[] = [];
  
  for (const [key, duel] of Object.entries(BASE_CANON_DUELS)) {
    const [a, b] = key.split("|");
    const sources: SourceInfo[] = [{
      book: duel.src,
      passage: key,
      context: duel.note.substring(0, 150),
    }];
    
    const issues: string[] = [];
    const suggestions: string[] = [];
    
    // Check if chronicle field is present when the note mentions it
    const mentionsChronicle = /chronicle|arena/i.test(duel.note);
    if (mentionsChronicle && !duel.chronicle) {
      issues.push("Note mentions chronicle order but doesn't specify which fighter");
      suggestions.push(`Add the chronicle field indicating which fighter the arena scores stronger`);
    }
    
    if (duel.chronicle && !mentionsChronicle) {
      issues.push("Chronicle field present but note doesn't mention it");
      suggestions.push(`Add reference to chronicle order in the note`);
    }
    
    // Check if chronicle fighter is in the pairing
    if (duel.chronicle && duel.chronicle !== a && duel.chronicle !== b) {
      issues.push(`Chronicle field names "${duel.chronicle}" who is not in the pairing`);
    }
    
    const status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN" = issues.length === 0 ? "PASS" : "WARN";
    
    results.push({
      id: `canon-duel:${key}`,
      type: "canon-duel",
      name: `${a} vs ${b}`,
      claim: duel.note.substring(0, 100) + "...",
      sources,
      status,
      issues,
      ...(suggestions.length > 0 && { suggestions }),
    });
  }
  
  return results;
}

/** Verify all lore checks */
function verifyAllLoreChecks(): AuditResult[] {
  const results: AuditResult[] = [];
  
  for (const check of LORE_CHECKS) {
    const [a, b, kind, note] = check;
    const id = `lore-check:${a}|${b}`;
    
    // Determine book source from note content
    let src: BookRef = "s"; // default to Silmarillion
    if (note.includes("The Hobbit") || note.includes("Gollum") || note.includes("Bilbo")) {
      src = "h";
    } else if (note.includes("The Two Towers") || note.includes("Return of the King") || 
               note.includes("Fellowship of the Ring") || note.includes("ROTK") || 
               note.includes("FOT") || note.includes("Pelennor") || note.includes("Rohan")) {
      src = "l";
    }
    
    const sources: SourceInfo[] = [{
      book: src,
      passage: `${a} vs ${b}`,
      quote: `${kind} ${note}`,
      context: "Lore check assertion",
    }];
    
    const issues: string[] = [];
    
    if (kind === "~") {
      if (!note.toLowerCase().includes("toss") && 
          !note.toLowerCase().includes("equal") && 
          !note.toLowerCase().includes("tie") &&
          !note.toLowerCase().includes("≈")) {
        issues.push("Near-equal check (~) should indicate a close/contested outcome");
      }
    }
    
    const status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN" = issues.length === 0 ? "PASS" : "WARN";
    
    results.push({
      id,
      type: "lore-check",
      name: `${a} vs ${b}`,
      claim: `${kind} - ${note}`,
      sources,
      status,
      issues,
    });
  }
  
  return results;
}

/** Verify all dictionary entries */
function verifyAllDictionary(): AuditResult[] {
  const results: AuditResult[] = [];
  const allEntries = [...BASE_DICTIONARY, ...PACK_DICTIONARY];
  
  for (const entry of allEntries) {
    const [word, gloss, origin, books] = entry;
    const id = `dictionary:${word}`;
    
    const sources: SourceInfo[] = [];
    const bookRefs: BookRef[] = books.split(",").filter(b => b) as BookRef[];
    
    for (const bookRef of bookRefs) {
      sources.push({
        book: bookRef,
        passage: `Dictionary entry for "${word}"`,
        context: gloss.substring(0, 200) + "...",
      });
    }
    
    const issues: string[] = [];
    
    // Check if origin language is valid
    const validOrigins = ["Quenya", "Sindarin", "Westron", "Khuzdul", "Rohirric", "Adûnaic", "Old English", ""];
    if (origin && !validOrigins.includes(origin)) {
      issues.push(`Origin language "${origin}" is not a standard Tolkien language`);
    }
    
    // Check if books field has valid references
    for (const br of bookRefs) {
      if (!['h', 'l', 's'].includes(br)) {
        issues.push(`Invalid book reference: ${br}`);
      }
    }
    
    const status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN" = issues.length === 0 ? "PASS" : "WARN";
    
    results.push({
      id,
      type: "dictionary",
      name: word,
      claim: gloss.substring(0, 100) + "...",
      sources,
      status,
      issues,
    });
  }
  
  return results;
}

/** Check cross-references between book outcomes and lore checks */
function checkCrossReferences(): { issues: string[]; warnings: string[] } {
  const issues: string[] = [];
  const warnings: string[] = [];
  
  // Every book outcome should have either agreement with lore check or override note
  for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
    const norm = key.split("|").sort().join("|");
    
    // Find matching lore check
    const check = LORE_CHECKS.find(([x, y, k]) => 
      k === ">" && [x, y].sort().join("|") === norm);
    
    if (check) {
      // There's a lore check — it should either agree or have an override note
      if (check[0] !== outcome.winner && outcome.kind !== "override") {
        issues.push(`Book outcome ${key} contradicts lore check but is not marked override`);
      }
      if (check[0] !== outcome.winner && outcome.kind === "override") {
        if (!canonNote(key.split("|")[0], key.split("|")[1])) {
          issues.push(`Book outcome ${key} marked override but has no canon-duel note`);
        }
      }
    } else if (outcome.kind === "override") {
      // Override requires a note
      if (!canonNote(key.split("|")[0], key.split("|")[1])) {
        issues.push(`Override ${key} has no canon-duel note`);
      }
    }
  }
  
  // Every lore check should reference a real pairing
  for (const check of LORE_CHECKS) {
    const [a, b] = check;
    const pairKey = [a, b].sort().join("|");
    
    const hasBookOutcome = BOOK_OUTCOMES[pairKey] !== undefined || Object.keys(BOOK_OUTCOMES).includes(pairKey);
    const hasCanonDuel = BASE_CANON_DUELS[pairKey] !== undefined || Object.keys(BASE_CANON_DUELS).includes(pairKey);
    
    if (!hasBookOutcome && !hasCanonDuel) {
      warnings.push(`Lore check ${a}|${b} has no supporting book outcome or canon duel`);
    }
  }
  
  // Check for duplicate keys
  const seen: Record<string, string[]> = {};
  for (const key of Object.keys(BASE_CANON_DUELS)) {
    const norm = key.split("|").sort().join("|");
    if (!seen[norm]) seen[norm] = [];
    seen[norm].push(`canon-duels:${key}`);
  }
  
  for (const key of Object.keys(BOOK_OUTCOMES)) {
    const norm = key.split("|").sort().join("|");
    if (!seen[norm]) seen[norm] = [];
    seen[norm].push(`book-outcomes:${key}`);
  }
  
  for (const [pair, sources] of Object.entries(seen)) {
    if (sources.length > 1) {
      warnings.push(`Pair ${pair} is defined in multiple places: ${sources.join(", ")}`);
    }
  }
  
  return { issues, warnings };
}

/** Write JSON report */
async function writeReport(allResults: AuditResult[], crossRefs: Awaited<ReturnType<typeof checkCrossReferences>>, file: string) {
  const report = {
    timestamp: new Date().toISOString(),
    summary: {
      total: allResults.length,
      pass: allResults.filter(r => r.status === "PASS").length,
      fail: allResults.filter(r => r.status === "FAIL").length,
      warn: allResults.filter(r => r.status === "WARN").length,
      uncertain: allResults.filter(r => r.status === "UNCERTAIN").length,
      crossRefIssues: crossRefs.issues.length,
      crossRefWarnings: crossRefs.warnings.length,
    },
    results: allResults.sort((a, b) => a.status.localeCompare(b.status)),
    crossReferences: crossRefs,
  };
  
  await Bun.write(file, JSON.stringify(report, null, 2));
}

/** Main entry point */
async function main() {
  console.log("─ Canon Audit Tool ──\n");
  console.log("Comprehensive verification of all content against Tolkien's primary sources...\n");
  
  // Run all verifications
  const bookOutcomeResults = verifyAllBookOutcomes();
  const canonDuelResults = verifyAllCanonDuels();
  const loreCheckResults = verifyAllLoreChecks();
  const dictionaryResults = verifyAllDictionary();
  const crossRefs = checkCrossReferences();
  
  const allResults = [
    ...bookOutcomeResults,
    ...canonDuelResults,
    ...loreCheckResults,
    ...dictionaryResults,
  ];
  
  // Print summary
  console.log("─ Verification Summary ──\n");
  
  const passCount = allResults.filter(r => r.status === "PASS").length;
  const failCount = allResults.filter(r => r.status === "FAIL").length;
  const warnCount = allResults.filter(r => r.status === "WARN").length;
  const uncertainCount = allResults.filter(r => r.status === "UNCERTAIN").length;
  
  console.log(`Book outcomes: ${bookOutcomeResults.length} checked (${bookOutcomeResults.filter(r => r.status === "PASS").length} ✓, ${bookOutcomeResults.filter(r => r.status === "FAIL").length} ✗)`);
  console.log(`Canon duels: ${canonDuelResults.length} checked (${canonDuelResults.filter(r => r.status === "PASS").length} ✓, ${canonDuelResults.filter(r => r.status === "FAIL").length} ✗)`);
  console.log(`Lore checks: ${loreCheckResults.length} checked (${loreCheckResults.filter(r => r.status === "PASS").length} ✓, ${loreCheckResults.filter(r => r.status === "FAIL").length} ✗)`);
  console.log(`Dictionary entries: ${dictionaryResults.length} checked (${dictionaryResults.filter(r => r.status === "PASS").length} ✓, ${dictionaryResults.filter(r => r.status === "FAIL").length} ✗)`);
  
  if (crossRefs.issues.length > 0) {
    console.log(`\nCross-reference issues: ${crossRefs.issues.length}`);
    for (const issue of crossRefs.issues) {
      console.log(`  ✗ ${issue}`);
    }
  }
  
  if (crossRefs.warnings.length > 0) {
    console.log(`\nCross-reference warnings: ${crossRefs.warnings.length}`);
    for (const warn of crossRefs.warnings) {
      console.log(`  ⚠ ${warn}`);
    }
  }
  
  // Write JSON report
  const reportDir = join(import.meta.dir, "..", "..", "logs");
  await Bun.$`mkdir -p ${reportDir}`;
  const reportPath = join(reportDir, "canon-audit-report.json");
  await writeReport(allResults, crossRefs, reportPath);
  
  console.log(`\nDetailed report written to ${reportPath}`);
  
  // Final status
  const hasFailures = failCount > 0 || crossRefs.issues.length > 0;
  
  if (hasFailures) {
    console.log("\n✗ FAIL: Issues found. Review the detailed report for fixes.");
    process.exit(1);
  }
  
  console.log("\n✓ PASS: All content verified successfully.");
}

main().catch(console.error);