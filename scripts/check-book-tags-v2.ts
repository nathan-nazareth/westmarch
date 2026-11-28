// ─── Book Tag Auditor v2 ───────────────────────────────────────────────────
// Uses proper corpus: LOTR (fot + lotrCombined + appendices) for "l",
// Silmarillion for "s". "h" (The Hobbit) not available in corpus.

import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, "..");

// Corpus files - properly separated
const LOTR_CORPUS = 
  readFileSync(join(ROOT, ".tmp-books/fot.txt"), "utf-8") + "\n" +
  readFileSync(join(ROOT, ".tmp-books/lotrCombined.txt"), "utf-8") + "\n" +
  readFileSync(join(ROOT, ".tmp-books/lotr-appendices.txt"), "utf-8");

const SILM_CORPUS = readFileSync(join(ROOT, ".tmp-books/silmarillion.txt"), "utf-8");

const CORPUS = {
  l: LOTR_CORPUS,
  s: SILM_CORPUS,
  // h: not available
};

// Load all the content modules dynamically
async function loadContent() {
  const { PLACES } = await import("../src/content/guide/world.js");
  const { DICTIONARY } = await import("../src/content/guide/dictionary.js");
  const { CANON_DUELS } = await import("../src/content/canon-duels.js");
  const { GUIDE } = await import("../src/content/guide/characters.js");
  const { PACK_CHARACTERS } = await import("../src/content/packs/index.js");

  return {
    places: PLACES,
    dictionary: DICTIONARY,
    canonDuels: CANON_DUELS,
    characters: { ...GUIDE, ...(PACK_CHARACTERS || {}) },
  };
}

// Normalize a name for searching - try multiple forms
function searchForms(name: string): string[] {
  const forms = new Set<string>();
  forms.add(name);
  forms.add(name.toLowerCase());
  forms.add(name.replace(/-/g, " "));
  forms.add(name.replace(/-/g, " ").toLowerCase());
  // Remove parentheticals
  const noParen = name.replace(/\s*\([^)]*\)\s*/g, " ").trim();
  forms.add(noParen);
  forms.add(noParen.toLowerCase());
  // Remove accents
  const noAccent = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  forms.add(noAccent);
  forms.add(noAccent.toLowerCase());
  // Also try without "the " prefix
  const noThe = name.replace(/^the\s+/i, "");
  forms.add(noThe);
  forms.add(noThe.toLowerCase());
  return Array.from(forms);
}

// Check if a term appears in a corpus (case-insensitive word boundary search)
function appearsIn(term: string, corpus: string): boolean {
  if (!term || term.length < 2) return false;
  // Escape regex special chars
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // Word boundary search
  const regex = new RegExp(`\\b${escaped}\\b`, "i");
  return regex.test(corpus);
}

// Check all forms of a name in a corpus
function checkNameInBook(name: string, bookKey: "l" | "s"): boolean {
  const corpus = CORPUS[bookKey];
  const forms = searchForms(name);
  return forms.some((form) => appearsIn(form, corpus));
}

// Parse book tag string into Set
function parseTags(tagStr: string): Set<"h" | "l" | "s"> {
  return new Set(tagStr.split(",").map((t) => t.trim()) as ("h" | "l" | "s")[]);
}

// Format tags for output
function formatTags(tags: Set<"h" | "l" | "s">): string {
  const order = ["h", "l", "s"] as const;
  return order.filter((t) => tags.has(t)).join(",");
}

async function main() {
  const content = await loadContent();

  console.log("=== BOOK TAG AUDIT (l/s only - h corpus not available) ===\n");

  // Check places
  console.log("--- PLACES ---");
  let placeIssues = 0;
  for (const [slug, name, type, books, desc] of content.places) {
    const currentTags = parseTags(books);
    const actualTags = new Set<"h" | "l" | "s">();
    // Check l and s only
    for (const book of ["l", "s"] as const) {
      if (checkNameInBook(name, book)) {
        actualTags.add(book);
      }
    }
    // Also check slug as a fallback for some places
    if (actualTags.size === 0) {
      for (const book of ["l", "s"] as const) {
        if (checkNameInBook(slug, book)) {
          actualTags.add(book);
        }
      }
    }
    // Compare only l and s tags (ignore h for now)
    const currentLS = new Set([...currentTags].filter(t => t === "l" || t === "s"));
    const actualLS = new Set([...actualTags].filter(t => t === "l" || t === "s"));
    
    const currentStr = formatTags(currentLS);
    const actualStr = formatTags(actualLS);
    if (currentStr !== actualStr) {
      console.log(`  ❌ ${name} (${slug})`);
      console.log(`      Current l/s: ${currentStr || "(none)"}`);
      console.log(`      Actual l/s:  ${actualStr || "(none)"}`);
      console.log(`      Full current: ${formatTags(currentTags)}`);
      placeIssues++;
    }
  }
  console.log(`Places checked: ${content.places.length}, Issues (l/s): ${placeIssues}\n`);

  // Check dictionary
  console.log("--- DICTIONARY ---");
  let dictIssues = 0;
  for (const [word, gloss, origin, books] of content.dictionary) {
    const currentTags = parseTags(books);
    const actualTags = new Set<"h" | "l" | "s">();
    for (const book of ["l", "s"] as const) {
      if (checkNameInBook(word, book)) {
        actualTags.add(book);
      }
    }
    const currentLS = new Set([...currentTags].filter(t => t === "l" || t === "s"));
    const actualLS = new Set([...actualTags].filter(t => t === "l" || t === "s"));
    
    const currentStr = formatTags(currentLS);
    const actualStr = formatTags(actualLS);
    if (currentStr !== actualStr) {
      console.log(`  ❌ ${word}`);
      console.log(`      Current l/s: ${currentStr || "(none)"}`);
      console.log(`      Actual l/s:  ${actualStr || "(none)"}`);
      console.log(`      Full current: ${formatTags(currentTags)}`);
      dictIssues++;
    }
  }
  console.log(`Dictionary checked: ${content.dictionary.length}, Issues (l/s): ${dictIssues}\n`);

  // Check canon duels
  console.log("--- CANON DUELS ---");
  let duelIssues = 0;
  for (const [key, duel] of Object.entries(content.canonDuels)) {
    const currentTag = duel.src;
    const [a, b] = key.split("|");
    // For canon duels, check if both fighters appear in the cited book
    let actualTag: "l" | "s" | null = null;
    for (const book of ["l", "s"] as const) {
      const aInBook = checkNameInBook(a, book);
      const bInBook = checkNameInBook(b, book);
      if (aInBook && bInBook) {
        actualTag = book;
        break; // First book where both appear
      }
    }
    if (actualTag && actualTag !== currentTag) {
      console.log(`  ❌ ${key}`);
      console.log(`      Current src: ${currentTag}`);
      console.log(`      Both appear in: ${actualTag}`);
      duelIssues++;
    } else if (!actualTag && (currentTag === "l" || currentTag === "s")) {
      console.log(`  ⚠️  ${key} - neither fighter found in ${currentTag} together`);
    }
  }
  console.log(`Canon duels checked: ${Object.keys(content.canonDuels).length}, Issues: ${duelIssues}\n`);

  // Check characters (guide entries)
  console.log("--- CHARACTERS (Guide) ---");
  let charIssues = 0;
  for (const [slug, [books, desc, deep]] of Object.entries(content.characters)) {
    const currentTags = parseTags(books);
    const actualTags = new Set<"h" | "l" | "s">();
    for (const book of ["l", "s"] as const) {
      if (checkNameInBook(slug, book)) {
        actualTags.add(book);
      }
    }
    const currentLS = new Set([...currentTags].filter(t => t === "l" || t === "s"));
    const actualLS = new Set([...actualTags].filter(t => t === "l" || t === "s"));
    
    const currentStr = formatTags(currentLS);
    const actualStr = formatTags(actualLS);
    if (currentStr !== actualStr) {
      console.log(`  ❌ ${slug}`);
      console.log(`      Current l/s: ${currentStr || "(none)"}`);
      console.log(`      Actual l/s:  ${actualStr || "(none)"}`);
      console.log(`      Full current: ${formatTags(currentTags)}`);
      charIssues++;
    }
  }
  console.log(`Characters checked: ${Object.keys(content.characters).length}, Issues (l/s): ${charIssues}\n`);

  console.log("=== SUMMARY ===");
  console.log(`Places: ${placeIssues} issues`);
  console.log(`Dictionary: ${dictIssues} issues`);
  console.log(`Canon Duels: ${duelIssues} issues`);
  console.log(`Characters: ${charIssues} issues`);
  console.log(`Total: ${placeIssues + dictIssues + duelIssues + charIssues} issues`);
}

main().catch(console.error);