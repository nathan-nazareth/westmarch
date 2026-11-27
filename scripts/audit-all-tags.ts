// Comprehensive book tag audit using dynamic imports

// Load corpus
import { readFileSync, readdirSync } from "fs";
import { join } from "path";

const corpusDir = ".tmp-books";
const corpusFiles = readdirSync(corpusDir).filter(f => f.endsWith(".txt"));

const corpusMap = new Map<string, string>();
for (const file of corpusFiles) {
  const content = readFileSync(join(corpusDir, file), "utf-8");
  corpusMap.set(file, content.toLowerCase());
}

function classifyFile(file: string): ("h" | "l" | "s")[] {
  const tags: ("h" | "l" | "s")[] = [];
  if (file === "silmarillion.txt") tags.push("s");
  else if (file === "fot.txt" || file.includes("Two Towers") || file.includes("Return") || file.includes("lotr") || file === "lotr-appendices.txt") tags.push("l");
  // No Hobbit file in corpus
  return tags;
}

function searchCorpus(term: string): { h: boolean; l: boolean; s: boolean } {
  const lowerTerm = term.toLowerCase();
  const results = { h: false, l: false, s: false };
  
  for (const [file, content] of corpusMap) {
    if (content.includes(lowerTerm)) {
      const tags = classifyFile(file);
      for (const tag of tags) results[tag] = true;
    }
  }
  return results;
}

function normalizeForSearch(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getSearchVariants(name: string): string[] {
  const normalized = normalizeForSearch(name);
  const variants = new Set<string>();
  variants.add(normalized);
  const noTitle = normalized.replace(/^(the |lord |lady |king |queen |prince |princess |captain |master )/g, "");
  variants.add(noTitle);
  const words = normalized.split(" ");
  if (words.length > 1) {
    variants.add(words[words.length - 1]);
    variants.add(words[0]);
  }
  return Array.from(variants);
}

function checkNameInCorpus(name: string): { h: boolean; l: boolean; s: boolean } {
  const variants = getSearchVariants(name);
  const combined = { h: false, l: false, s: false };
  
  for (const variant of variants) {
    if (variant.length < 3) continue;
    const result = searchCorpus(variant);
    combined.h = combined.h || result.h;
    combined.l = combined.l || result.l;
    combined.s = combined.s || result.s;
  }
  return combined;
}

// Parse tags string into Set
function parseTags(tagStr: string): Set<string> {
  return new Set(tagStr.split(",").map(t => t.trim()).filter(t => t));
}

// Format tags Set into string
function formatTags(tags: Set<string>): string {
  const order = ["h", "l", "s"];
  return order.filter(t => tags.has(t)).join(",");
}

// Check if current tags match corpus
function checkTags(currentTags: string, corpusResult: { h: boolean; l: boolean; s: boolean }): { 
  current: Set<string>; 
  expected: Set<string>; 
  overclaims: string[]; 
  underclaims: string[]; 
  matches: boolean 
} {
  const current = parseTags(currentTags);
  const expected = new Set<string>();
  if (corpusResult.h) expected.add("h");
  if (corpusResult.l) expected.add("l");
  if (corpusResult.s) expected.add("s");
  
  const overclaims = Array.from(current).filter(t => !expected.has(t));
  const underclaims = Array.from(expected).filter(t => !current.has(t));
  const matches = overclaims.length === 0 && underclaims.length === 0;
  
  return { current, expected, overclaims, underclaims, matches };
}

// Now import the actual data modules
async function main() {
  console.log("=== Loading content modules ===");
  
  // Import guide modules
  const { CREATURES } = await import("../src/content/guide/creatures.ts");
  const { ELVES } = await import("../src/content/guide/elves.ts");
  const { HOBBITS_DWARVES } = await import("../src/content/guide/hobbits-dwarves.ts");
  const { MEN_FIRST_AGE } = await import("../src/content/guide/men-first-age.ts");
  const { MEN_THIRD_AGE } = await import("../src/content/guide/men-third-age.ts");
  const { POWERS } = await import("../src/content/guide/powers.ts");
  // free-fair is default export
  const freeFairModule = await import("../src/content/guide/free-fair.ts");
  const FREE_FAIR = freeFairModule.default || freeFairModule;
  
  // Merge all guide entries
  const allGuideEntries = new Map<string, { books: string; desc: string; deep: string; category: string }>();
  for (const [slug, [books, desc, deep]] of Object.entries(CREATURES)) {
    allGuideEntries.set(slug, { books, desc, deep, category: "creatures" });
  }
  for (const [slug, [books, desc, deep]] of Object.entries(ELVES)) {
    allGuideEntries.set(slug, { books, desc, deep, category: "elves" });
  }
  for (const [slug, [books, desc, deep]] of Object.entries(HOBBITS_DWARVES)) {
    allGuideEntries.set(slug, { books, desc, deep, category: "hobbits-dwarves" });
  }
  for (const [slug, [books, desc, deep]] of Object.entries(MEN_FIRST_AGE)) {
    allGuideEntries.set(slug, { books, desc, deep, category: "men-first-age" });
  }
  for (const [slug, [books, desc, deep]] of Object.entries(MEN_THIRD_AGE)) {
    allGuideEntries.set(slug, { books, desc, deep, category: "men-third-age" });
  }
  for (const [slug, [books, desc, deep]] of Object.entries(POWERS)) {
    allGuideEntries.set(slug, { books, desc, deep, category: "powers" });
  }
  // FREE_FAIR is an article object; world.ts exports BASE_* constants (not character entries)
  
  console.log(`Total guide entries: ${allGuideEntries.size}`);
  
  // Import canon duels
  const { CANON_DUELS } = await import("../src/content/canon-duels.ts");
  console.log(`Total canon duels: ${Object.keys(CANON_DUELS).length}`);
  
  // Import book outcomes
  const { BOOK_OUTCOMES } = await import("../src/content/book-outcomes.ts");
  console.log(`Total book outcomes: ${Object.keys(BOOK_OUTCOMES).length}`);
  
  // Import packs for places and characters
  const { PACK_PLACES, PACK_CHARACTERS, PACK_DICTIONARY, PACK_CANON_DUELS } = await import("../src/content/packs/index.ts");
  console.log(`Pack places: ${PACK_PLACES.length}`);
  console.log(`Pack characters: ${Object.keys(PACK_CHARACTERS).length}`);
  console.log(`Pack dictionary: ${PACK_DICTIONARY.length}`);
  console.log(`Pack canon duels: ${Object.keys(PACK_CANON_DUELS).length}`);
  
  // Check guide entries
  console.log("\n=== CHECKING GUIDE ENTRIES ===");
  let guideIssues = 0;
  for (const [slug, entry] of allGuideEntries) {
    const result = checkNameInCorpus(slug);
    const check = checkTags(entry.books, result);
    if (!check.matches) {
      guideIssues++;
      console.log(`  ISSUE: ${slug} (${entry.category})`);
      console.log(`    Current: "${entry.books}"`);
      console.log(`    Corpus: h=${result.h}, l=${result.l}, s=${result.s}`);
      console.log(`    Expected: "${formatTags(check.expected)}"`);
      if (check.overclaims.length) console.log(`    OVERCLAIMS: ${check.overclaims.join(", ")}`);
      if (check.underclaims.length) console.log(`    UNDERCLAIMS: ${check.underclaims.join(", ")}`);
    }
  }
  console.log(`Guide entries with issues: ${guideIssues} / ${allGuideEntries.size}`);
  
  // Check pack places
  console.log("\n=== CHECKING PACK PLACES ===");
  let placeIssues = 0;
  for (const place of PACK_PLACES) {
    const [slug, name, type, books, desc] = place;
    const result = checkNameInCorpus(name);
    const check = checkTags(books, result);
    if (!check.matches) {
      placeIssues++;
      console.log(`  ISSUE: ${slug} (${name})`);
      console.log(`    Current: "${books}"`);
      console.log(`    Corpus: h=${result.h}, l=${result.l}, s=${result.s}`);
      console.log(`    Expected: "${formatTags(check.expected)}"`);
      if (check.overclaims.length) console.log(`    OVERCLAIMS: ${check.overclaims.join(", ")}`);
      if (check.underclaims.length) console.log(`    UNDERCLAIMS: ${check.underclaims.join(", ")}`);
    }
  }
  console.log(`Pack places with issues: ${placeIssues} / ${PACK_PLACES.length}`);
  
  // Check pack characters
  console.log("\n=== CHECKING PACK CHARACTERS ===");
  let charIssues = 0;
  for (const [slug, [books, desc, deep]] of Object.entries(PACK_CHARACTERS)) {
    const result = checkNameInCorpus(slug);
    const check = checkTags(books, result);
    if (!check.matches) {
      charIssues++;
      console.log(`  ISSUE: ${slug}`);
      console.log(`    Current: "${books}"`);
      console.log(`    Corpus: h=${result.h}, l=${result.l}, s=${result.s}`);
      console.log(`    Expected: "${formatTags(check.expected)}"`);
      if (check.overclaims.length) console.log(`    OVERCLAIMS: ${check.overclaims.join(", ")}`);
      if (check.underclaims.length) console.log(`    UNDERCLAIMS: ${check.underclaims.join(", ")}`);
    }
  }
  console.log(`Pack characters with issues: ${charIssues} / ${Object.keys(PACK_CHARACTERS).length}`);
  
  // Check pack dictionary
  console.log("\n=== CHECKING PACK DICTIONARY ===");
  let dictIssues = 0;
  for (const [word, gloss, origin, books] of PACK_DICTIONARY) {
    const result = checkNameInCorpus(word);
    const check = checkTags(books, result);
    if (!check.matches) {
      dictIssues++;
      console.log(`  ISSUE: ${word}`);
      console.log(`    Current: "${books}"`);
      console.log(`    Corpus: h=${result.h}, l=${result.l}, s=${result.s}`);
      console.log(`    Expected: "${formatTags(check.expected)}"`);
      if (check.overclaims.length) console.log(`    OVERCLAIMS: ${check.overclaims.join(", ")}`);
      if (check.underclaims.length) console.log(`    UNDERCLAIMS: ${check.underclaims.join(", ")}`);
    }
  }
  console.log(`Pack dictionary with issues: ${dictIssues} / ${PACK_DICTIONARY.length}`);
  
  // Check canon duels (base + packs)
  console.log("\n=== CHECKING CANON DUELS ===");
  const allDuels = { ...CANON_DUELS, ...PACK_CANON_DUELS };
  let duelIssues = 0;
  for (const [key, duel] of Object.entries(allDuels)) {
    // For duels, check both participants
    const [a, b] = key.split("|");
    const resultA = checkNameInCorpus(a);
    const resultB = checkNameInCorpus(b);
    // The duel's src should be a subset of where BOTH appear
    const combined = {
      h: resultA.h && resultB.h,
      l: resultA.l && resultB.l,
      s: resultA.s && resultB.s
    };
    const currentTags = duel.src;
    const check = checkTags(currentTags, combined);
    if (!check.matches) {
      duelIssues++;
      console.log(`  ISSUE: ${key}`);
      console.log(`    Current src: "${currentTags}"`);
      console.log(`    ${a}: h=${resultA.h}, l=${resultA.l}, s=${resultA.s}`);
      console.log(`    ${b}: h=${resultB.h}, l=${resultB.l}, s=${resultB.s}`);
      console.log(`    Both: h=${combined.h}, l=${combined.l}, s=${combined.s}`);
      console.log(`    Expected src: "${formatTags(check.expected)}"`);
      if (check.overclaims.length) console.log(`    OVERCLAIMS: ${check.overclaims.join(", ")}`);
      if (check.underclaims.length) console.log(`    UNDERCLAIMS: ${check.underclaims.join(", ")}`);
    }
  }
  console.log(`Canon duels with issues: ${duelIssues} / ${Object.keys(allDuels).length}`);
  
  // Check book outcomes
  console.log("\n=== CHECKING BOOK OUTCOMES ===");
  let outcomeIssues = 0;
  for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
    const [a, b] = key.split("|");
    const resultA = checkNameInCorpus(a);
    const resultB = checkNameInCorpus(b);
    const combined = {
      h: resultA.h && resultB.h,
      l: resultA.l && resultB.l,
      s: resultA.s && resultB.s
    };
    const currentTags = outcome.src;
    const check = checkTags(currentTags, combined);
    if (!check.matches) {
      outcomeIssues++;
      console.log(`  ISSUE: ${key}`);
      console.log(`    Current src: "${currentTags}"`);
      console.log(`    ${a}: h=${resultA.h}, l=${resultA.l}, s=${resultA.s}`);
      console.log(`    ${b}: h=${resultB.h}, l=${resultB.l}, s=${resultB.s}`);
      console.log(`    Both: h=${combined.h}, l=${combined.l}, s=${combined.s}`);
      console.log(`    Expected src: "${formatTags(check.expected)}"`);
      if (check.overclaims.length) console.log(`    OVERCLAIMS: ${check.overclaims.join(", ")}`);
      if (check.underclaims.length) console.log(`    UNDERCLAIMS: ${check.underclaims.join(", ")}`);
    }
  }
  console.log(`Book outcomes with issues: ${outcomeIssues} / ${Object.keys(BOOK_OUTCOMES).length}`);
  
  console.log("\n=== SUMMARY ===");
  console.log(`Guide entries: ${guideIssues} issues`);
  console.log(`Pack places: ${placeIssues} issues`);
  console.log(`Pack characters: ${charIssues} issues`);
  console.log(`Pack dictionary: ${dictIssues} issues`);
  console.log(`Canon duels: ${duelIssues} issues`);
  console.log(`Book outcomes: ${outcomeIssues} issues`);
  console.log(`Total: ${guideIssues + placeIssues + charIssues + dictIssues + duelIssues + outcomeIssues} issues`);
}

main().catch(console.error);