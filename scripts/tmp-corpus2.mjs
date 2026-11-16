// Temporary: build a COMPLETE verification corpus from all local sources.
import { readFileSync, writeFileSync, readdirSync } from "fs";

const stripHtml = (h) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&/g, "&")
    .replace(/"/g, '"')
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&[a-z]+;|&#\d+;/g, " ")
    .replace(/\s+/g, " ");

const parts = [];

// 1. Silmarillion (local, paragraphs truncated but many names intact)
parts.push(readFileSync(".tmp-books/silmarillion.txt", "utf8"));

// 2. Fellowship of the Ring (complete)
parts.push(readFileSync(".tmp-books/fot.txt", "utf8"));

// 3. Two Towers + Return of the King (combined, appears complete)
parts.push(readFileSync(".tmp-books/lotrCombined.txt", "utf8"));

// 4. LOTR epub: extract ALL chapter and appendix HTML files
const epubDir = ".tmp-books/lotr-epub/x/OEBPS/";
for (const f of readdirSync(epubDir)) {
  if (!f.endsWith(".html")) continue;
  if (f.startsWith("images") || f.endsWith(".css") || f.endsWith(".ncx") || f.endsWith(".opf")) continue;
  const html = readFileSync(epubDir + f, "utf8");
  parts.push(stripHtml(html));
}

// 5. lotr-appendices.txt (already extracted from HTML)
parts.push(readFileSync(".tmp-books/lotr-appendices.txt", "utf8"));

const corpus = parts.join("\n\n");
writeFileSync("/tmp/corpus.txt", corpus);
console.log("corpus chars:", corpus.length);
console.log("== verify some key names ==");
const c = corpus.toLowerCase();
for (const w of ["andustar", "mittalmar", "forostar", "sorontil", "eldalond", "cuiviénen", "helcar", "nurn", "nurnen", "erech", "oer", "nimruz", "trollshaws", "goblin-town", "beorn", "east bight", "withered heath", "thorin"]) {
  const count = corpus.split(w).length - 1;
  console.log(w, count);
}