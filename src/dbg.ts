import { db } from "./db";
import { buildGlossary } from "./domain/glossary";

const gChars = db.query("SELECT slug, name, aliases, species, faction, guide_desc, blurb, books FROM characters").all() as any[];
const gPlaces = db.query("SELECT slug, name, type, region, description, deep, books FROM places").all() as any[];
const gWords = db.query("SELECT word, gloss, origin, books, source FROM dictionary").all() as any[];
const gArts = db.query("SELECT slug, title, kicker, body FROM articles").all() as any[];
console.log("gChars:", gChars.length, "gPlaces:", gPlaces.length, "gWords:", gWords.length, "gArts:", gArts.length);

const gloss = buildGlossary({ characters: gChars, places: gPlaces, words: gWords, articles: gArts });
console.log("gloss length:", gloss.length);
console.log("gloss kinds:", [...new Set(gloss.map((e) => e.kind))]);
console.log("gloss kinds count:", [...new Set(gloss.map((e) => e.kind))].length);