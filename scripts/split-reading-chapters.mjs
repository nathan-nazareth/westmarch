// One-off: split the three reading books' part files into one file per
// chapter, so parallel sessions can rewrite chapters without colliding.
// The part files (hobbit.ts, lotr-1..6.ts, silmarillion-a/b.ts) become
// assemblers that import the per-chapter companions in order.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const READING = "src/content/reading";

const slugify = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const lit = (v) => JSON.stringify(v, null, 2).replace(/\n/g, "\n  ");

// file → which module export holds its parts, and which book dir its
// chapters live under.
const PART_FILES = [
  { file: "hobbit.ts", mod: "hobbit.js", exportName: "hobbit", book: "the-hobbit" },
  { file: "lotr-1.ts", mod: "lotr-1.js", exportName: "prologueAndBookOne", book: "the-lord-of-the-rings" },
  { file: "lotr-2.ts", mod: "lotr-2.js", exportName: "bookTwo", book: "the-lord-of-the-rings" },
  { file: "lotr-3.ts", mod: "lotr-3.js", exportName: "bookThree", book: "the-lord-of-the-rings" },
  { file: "lotr-4.ts", mod: "lotr-4.js", exportName: "bookFour", book: "the-lord-of-the-rings" },
  { file: "lotr-5.ts", mod: "lotr-5.js", exportName: "bookFive", book: "the-lord-of-the-rings" },
  { file: "lotr-6.ts", mod: "lotr-6.js", exportName: "bookSix", book: "the-lord-of-the-rings" },
  { file: "silmarillion-a.ts", mod: "silmarillion-a.js", exportName: "silmarillionFirstHalf", book: "the-silmarillion" },
  { file: "silmarillion-b.ts", mod: "silmarillion-b.js", exportName: "silmarillionSecondHalf", book: "the-silmarillion" },
];

const mods = await Promise.all(PART_FILES.map((f) => import(`../${READING}/${f.mod}`)));

const counters = {}; // book dir → global chapter number
const assemblers = {}; // file → { exportName, book, parts: [{ title, lede, ids }] }

for (let i = 0; i < PART_FILES.length; i++) {
  const f = PART_FILES[i];
  const raw = mods[i][f.exportName];
  const parts = Array.isArray(raw) ? raw : raw.parts;
  const asmParts = [];
  for (const part of parts) {
    const ids = [];
    for (const ch of part.chapters) {
      const n = (counters[f.book] = (counters[f.book] ?? 0) + 1);
      const id = `c${String(n).padStart(2, "0")}`;
      const name = `${String(n).padStart(2, "0")}-${slugify(ch.title)}.ts`;
      const path = join(READING, "chapters", f.book, name);
      const body = `import type { ReadingChapter } from "../../types.js";

// Chapter companion — written fresh, never lifted from the book itself.
export const chapter: ReadingChapter = {
  title: ${lit(ch.title)},
  paras: ${lit(ch.paras)},${ch.analysis?.length ? `\n  analysis: ${lit(ch.analysis)},` : ""}${ch.help ? `\n  help: ${lit(ch.help)},` : ""}
};
`;
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, body);
      ids.push({ id, rel: `./chapters/${f.book}/${name.replace(/\.ts$/, ".js")}` });
    }
    asmParts.push({ title: part.title, lede: part.lede, ids });
  }
  assemblers[f.file] = { exportName: f.exportName, book: f.book, parts: asmParts };
}

// Rewrite the part files as assemblers.
for (const [file, asm] of Object.entries(assemblers)) {
  const imports = [];
  const partLiterals = asm.parts.map((p) => {
    const ids = p.ids.map(({ id, rel }) => {
      imports.push(`import { chapter as ${id} } from "${rel}";`);
      return id;
    });
    const head = p.lede ? `lede: ${lit(p.lede)},\n      ` : "";
    return `    {\n      title: ${lit(p.title)},\n      ${head}chapters: [${ids.join(", ")}],\n    }`;
  });
  const bookHeader = file === "hobbit.ts"
    ? `slug: "the-hobbit",
  title: "The Hobbit",
  tagline: "Bilbo Baggins, a wizard, thirteen dwarves and one very great dragon.",
  ready: true,
`
    : "";
  const declType = file === "hobbit.ts" ? "ReadingBook" : "ReadingPart[]";
  const typeImport = file === "hobbit.ts" ? "ReadingBook" : "ReadingPart";
  const body = `import type { ${typeImport} } from "./types.js";

// Assembler: one file per chapter companion under chapters/${asm.book}/,
// imported here in reading order.
${imports.join("\n")}

export const ${asm.exportName}: ${declType} = ${file === "hobbit.ts" ? "{" : "["}
${file === "hobbit.ts" ? "  " + bookHeader + "  parts: [\n" + partLiterals.join(",\n") + "\n  ],\n};" : partLiterals.join(",\n") + "\n];"}
`;
  writeFileSync(join(READING, file), body);
}

console.log("split complete:", Object.entries(counters).map(([b, n]) => `${b}=${n}`).join(", "));
