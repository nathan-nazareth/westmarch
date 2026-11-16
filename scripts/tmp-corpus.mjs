// Temporary: build a verification corpus from complete reference texts,
// then report gazetteer names that are / are not attested.
import { readFileSync, writeFileSync } from "fs";

const strip = (h) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&[a-z]+;|&#\d+;/g, " ");

const parts = [];
// Gutenberg Silmarillion, The Hobbit, The Lord of the Rings.
parts.push(readFileSync("/tmp/sil.txt", "utf8"));
parts.push(readFileSync("/tmp/hob.txt", "utf8"));
parts.push(readFileSync("/tmp/lotr.txt", "utf8"));
// The local epub LOTR (includes the Appendices in full, which Gutenberg omits).
for (const f of [
  "LordoftheRings_appe-1.html",
  "LordoftheRings_appe-2.html",
  "LordoftheRings_appe-4.html",
  "LordoftheRings_appe-5.html",
  "LordoftheRings_appe-6.html",
]) {
  parts.push(strip(readFileSync(".tmp-books/lotr-epub/x/OEBPS/" + f, "utf8")));
}

const corpus = parts.join("\n\n");
writeFileSync("/tmp/corpus.txt", corpus);
console.log("corpus chars:", corpus.length);
