import type { DataFs } from "../api/platform.js";

export interface VerseMeta {
  slug: string;
  file: string;
  title: string;
  kicker: string;
  entries: number;
}

export interface VerseDoc extends VerseMeta {
  body: string;
}

interface VerseSpec {
  slug: string;
  file: string;
  title: string;
  kicker: string;
  splitOn: RegExp;
}

const VERSE_SPECS: VerseSpec[] = [
  {
    slug: "riddles",
    file: "riddles.md",
    title: "Riddles in the Dark",
    kicker: "riddles written in the old manner — guess, or lift the lamp to see",
    splitOn: /^### /gm,
  },
  {
    slug: "duels",
    file: "duel-of-the-hour.md",
    title: "Chronicle of Duels",
    kicker: "notable bouts witnessed by the arena, newest first",
    splitOn: /^## /gm,
  },
  {
    slug: "places",
    file: "place-chronicles.md",
    title: "Place Chronicles",
    kicker: "portraits of the lands and strongholds, drawn from the books",
    splitOn: /^## /gm,
  },
  {
    slug: "anthology",
    file: "anthology.md",
    title: "The Anthology",
    kicker: "the curator's chosen bouts, gathered into chapters",
    splitOn: /^## /gm,
  },
  {
    slug: "poems",
    file: "poems.md",
    title: "Poems & Lays",
    kicker: "songs and verses kept from the books, with the place each holds in the tale",
    splitOn: /^## /gm,
  },
  {
    slug: "almanac",
    file: "almanac.md",
    title: "The Almanac",
    kicker: "days of remembrance from the reckoning of the West",
    splitOn: /^## /gm,
  },
];

function countEntries(body: string, splitOn: RegExp): number {
  const m = body.match(splitOn);
  return m ? m.length : 0;
}

// Compat view for the tools: the entry counter, keyed by the document slug.
export function countVerseEntries(slug: string, body: string): number {
  const spec = VERSE_SPECS.find((s) => s.slug === slug);
  return countEntries(body, spec ? spec.splitOn : /^## /gm);
}

export function readVerseIndex(dataFs: DataFs): VerseMeta[] {
  return VERSE_SPECS.map((spec) => {
    const body = dataFs.readText(spec.file) ?? "";
    return {
      slug: spec.slug,
      file: spec.file,
      title: spec.title,
      kicker: spec.kicker,
      entries: countEntries(body, spec.splitOn),
    };
  });
}

export function readVerseDoc(dataFs: DataFs, slug: string): VerseDoc | null {
  const spec = VERSE_SPECS.find((s) => s.slug === slug);
  if (!spec) return null;
  const body = dataFs.readText(spec.file);
  if (body === null) return null;
  // Verse parsers split on \n\n, so a CRLF file would break them: normalise.
  const normalised = body.replace(/\r\n/g, "\n");
  return {
    slug: spec.slug,
    file: spec.file,
    title: spec.title,
    kicker: spec.kicker,
    entries: countEntries(normalised, spec.splitOn),
    body: normalised,
  };
}
