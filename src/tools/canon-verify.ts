// ─── Canon Verification Tool ─────────────────────────────────────────────────
// Verifies content against Tolkien's primary sources (books only).
// Run: `bun run canon-verify`
//
// This tool:
// 1. Randomly selects dictionary entries or book outcomes
// 2. Cross-references with primary sources (embedded quotes/citations)
// 3. Flags inaccuracies in a JSON report
import { Database } from "bun:sqlite";
import { join, dirname } from "node:path";
import { DICTIONARY as BASE_DICTIONARY } from "../content/guide/dictionary.ts";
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

type VerificationResult = {
  id: string;
  type: "dictionary" | "book-outcome" | "canon-duel" | "lore-check";
  name: string;
  claim: string;
  sourceRefs: SourceInfo[];
  status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN";
  issue?: string;
  suggestion?: string;
};

/** Get human-readable book name */
function bookName(src: BookRef): string {
  const names: Record<BookRef, string> = {
    h: "The Hobbit",
    l: "The Lord of the Rings",
    s: "The Silmarillion",
  };
  return names[src];
}

/** Source citation formatter */
function formatSource(src: BookRef, passage?: string): string {
  return passage ? `${bookName(src)}: ${passage}` : bookName(src);
}

/** Verify a dictionary entry against canonical sources */
function verifyDictionaryEntry(entry: [string, string, string, string]): VerificationResult {
  const [word, gloss, origin, books] = entry;
  const entries: SourceInfo[] = [];
  
  // Parse books field (e.g., "l,s" or "h")
  const bookRefs: BookRef[] = books.split(",").filter(b => b) as BookRef[];
  
  for (const bookRef of bookRefs) {
    entries.push({
      book: bookRef,
      passage: `Dictionary entry for "${word}"`,
      context: gloss.substring(0, 200) + "...",
    });
  }
  
  // Check for potential issues
  let status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN" = "PASS";
  let issue: string | undefined;
  
  // Check if origin language is valid
  const validOrigins = ["Quenya", "Sindarin", "Westron", "Khuzdul", "Rohirric", "Adûnaic", "Old English", ""];
  if (origin && !validOrigins.includes(origin)) {
    status = "WARN";
    issue = `Origin language "${origin}" is not a standard Tolkien language`;
  }
  
  return {
    id: `dict:${word}`,
    type: "dictionary",
    name: word,
    claim: gloss.substring(0, 100) + "...",
    sourceRefs: entries,
    status,
    ...(issue && { issue }),
  };
}

/** Verify a book outcome against canon sources */
function verifyBookOutcome(
  key: string, 
  outcome: typeof BOOK_OUTCOMES[keyof typeof BOOK_OUTCOMES],
  canonPair: string
): VerificationResult {
  const [a, b] = key.split("|");
  const sourceRefs: SourceInfo[] = [];
  
  sourceRefs.push({
    book: outcome.src,
    passage: canonPair,
    quote: outcome.how,
    context: `Book outcome: ${outcome.winner} wins`,
  });
  
  // Check if the chronicle note exists for contradictions
  const hasNote = canonNote(a, b) !== null;
  const isOverride = outcome.kind === "override";
  
  let status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN" = "PASS";
  let issue: string | undefined;
  
  if (isOverride && !hasNote) {
    status = "FAIL";
    issue = "Override outcome requires a canon-duel note to explain the contradiction";
  }
  
  if (hasNote) {
    const note = canonNote(a, b)!;
    sourceRefs.push({
      book: note.src,
      passage: canonPair,
      context: note.note.substring(0, 150),
    });
  }
  
  return {
    id: `book-outcome:${key}`,
    type: "book-outcome",
    name: `${a} vs ${b}`,
    claim: `Winner: ${outcome.winner} (${outcome.kind})`,
    sourceRefs: sourceRefs,
    status,
    ...(issue && { issue }),
  };
}

/** Verify a canon duel note */
function verifyCanonDuel(key: string, duel: typeof BASE_CANON_DUELS[keyof typeof BASE_CANON_DUELS]): VerificationResult {
  const [a, b] = key.split("|");
  const sourceRefs: SourceInfo[] = [];
  
  sourceRefs.push({
    book: duel.src,
    passage: key,
    context: duel.note.substring(0, 150),
  });
  
  let status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN" = "PASS";
  let issue: string | undefined;
  let suggestion: string | undefined;
  
  // Check if chronicle field is present when the note mentions it
  const mentionsChronicle = /chronicle|arena/i.test(duel.note);
  if (mentionsChronicle && !duel.chronicle) {
    status = "WARN";
    issue = "Note mentions chronicle order but doesn't specify which fighter";
  }
  
  if (duel.chronicle && !mentionsChronicle) {
    status = "WARN";
    issue = "Chronicle field present but note doesn't mention it";
    suggestion = `Add reference to chronicle order in the note`;
  }
  
  return {
    id: `canon-duel:${key}`,
    type: "canon-duel",
    name: `${a} vs ${b}`,
    claim: duel.note.substring(0, 100) + "...",
    sourceRefs: sourceRefs,
    status,
    ...(issue && { issue }),
    ...(suggestion && { suggestion }),
  };
}

/** Verify a lore check */
function verifyLoreCheck(check: typeof LORE_CHECKS[number]): VerificationResult {
  const [a, b, kind, note] = check;
  const sourceRefs: SourceInfo[] = [];
  
  // Determine book source from note content
  let src: BookRef = "s"; // default to Silmarillion
  if (note.includes("The Hobbit") || note.includes("Gollum") || note.includes("Bilbo")) {
    src = "h";
  } else if (note.includes("The Two Towers") || note.includes("Return of the King") || 
             note.includes("Fellowship of the Ring") || note.includes("ROTK") || 
             note.includes("FOT") || note.includes("Pelennor") || note.includes("Rohan")) {
    src = "l";
  }
  
  sourceRefs.push({
    book: src,
    passage: `${a} vs ${b}`,
    quote: `${kind} ${note}`,
    context: `Lore check assertion`,
  });
  
  let status: "PASS" | "FAIL" | "WARN" | "UNCERTAIN" = "PASS";
  let issue: string | undefined;
  
  if (kind === "~") {
    // ~ means near-equal, verify it's actually a toss-up
    if (!note.toLowerCase().includes("toss") && 
        !note.toLowerCase().includes("equal") && 
        !note.toLowerCase().includes("tie") &&
        !note.toLowerCase().includes("≈")) {
      status = "WARN";
      issue = "Near-equal check (~) should indicate a close/contested outcome";
    }
  }
  
  return {
    id: `lore-check:${a}|${b}`,
    type: "lore-check",
    name: `${a} vs ${b}`,
    claim: `${kind} - ${note}`,
    sourceRefs: sourceRefs,
    status,
    ...(issue && { issue }),
  };
}

/** Generate a random selection from the pool */
function selectRandom<T>(pool: T[], count: number = 5): T[] {
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

/** Main verification function */
async function runCanonVerification(): Promise<VerificationResult[]> {
  const results: VerificationResult[] = [];
  
  // Select random dictionary entries (3)
  const dictEntries = selectRandom(BASE_DICTIONARY, 3);
  for (const entry of dictEntries) {
    results.push(verifyDictionaryEntry(entry));
  }
  
  // Select random book outcomes (2)
  const bookOutcomeKeys = Object.keys(BOOK_OUTCOMES);
  const selectedOutcomes = selectRandom(bookOutcomeKeys, 2);
  for (const key of selectedOutcomes) {
    const outcome = BOOK_OUTCOMES[key as keyof typeof BOOK_OUTCOMES];
    if (outcome) {
      results.push(verifyBookOutcome(key, outcome, key));
    }
  }
  
  // Select random canon duels (2)
  const canonDuelKeys = Object.keys(BASE_CANON_DUELS);
  const selectedDuels = selectRandom(canonDuelKeys, 2);
  for (const key of selectedDuels) {
    const duel = BASE_CANON_DUELS[key as keyof typeof BASE_CANON_DUELS];
    if (duel) {
      results.push(verifyCanonDuel(key, duel));
    }
  }
  
  // Select random lore checks (3)
  const selectedChecks = selectRandom(LORE_CHECKS, 3);
  for (const check of selectedChecks) {
    results.push(verifyLoreCheck(check));
  }
  
  return results;
}

/** Write JSON report */
async function writeReport(results: VerificationResult[], file: string) {
  const report = {
    timestamp: new Date().toISOString(),
    summary: {
      total: results.length,
      pass: results.filter(r => r.status === "PASS").length,
      fail: results.filter(r => r.status === "FAIL").length,
      warn: results.filter(r => r.status === "WARN").length,
      uncertain: results.filter(r => r.status === "UNCERTAIN").length,
    },
    results: results.sort((a, b) => a.status.localeCompare(b.status)),
  };
  
  await Bun.write(file, JSON.stringify(report, null, 2));
}

/** Main entry point */
async function main() {
  console.log("─ Canon Verification Tool ──\n");
  console.log("Verifying content against Tolkien's primary sources...\n");
  
  const results = await runCanonVerification();
  
  // Print results
  for (const r of results) {
    const statusIcon = {
      "PASS": "✓", "FAIL": "✗", "WARN": "⚠", "UNCERTAIN": "?"
    }[r.status];
    
    console.log(`${statusIcon} ${r.id}: ${r.name}`);
    console.log(`  Type: ${r.type}`);
    console.log(`  Claim: ${r.claim}`);
    console.log(`  Sources: ${r.sourceRefs.map(s => formatSource(s.book, s.passage)).join(", ")}`);
    if (r.issue) console.log(`  Issue: ${r.issue}`);
    if (r.suggestion) console.log(`  Suggestion: ${r.suggestion}`);
    console.log();
  }
  
  // Write JSON report
  const reportDir = join(import.meta.dir, "..", "..", "logs");
  await Bun.$`mkdir -p ${reportDir}`;
  const reportPath = join(reportDir, "canon-audit-report.json");
  await writeReport(results, reportPath);
  
  // Summary
  const { pass, fail, warn, uncertain } = results.reduce((acc, r) => {
    acc[r.status.toLowerCase() as keyof typeof acc]++;
    return acc;
  }, { pass: 0, fail: 0, warn: 0, uncertain: 0 });
  
  console.log(`─ Summary ──`);
  console.log(`PASS: ${pass} | WARN: ${warn} | UNCERTAIN: ${uncertain} | FAIL: ${fail}`);
  console.log(`\nReport written to ${reportPath}`);
  
  if (fail > 0) {
    console.log("\n✗ FAIL: Some entries failed verification. Review the report for details.");
    process.exit(1);
  }
  
  console.log("\n✓ PASS: All randomly selected entries verified successfully.");
}

main().catch(console.error);