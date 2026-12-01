import type { ReadingBook } from "./types.js";

// The Hobbit: chapter titles only for now — the summaries arrive in a later
// session. `ready: false` tells the page to say so instead of pretending.
export const hobbit: ReadingBook = {
  slug: "the-hobbit",
  title: "The Hobbit",
  tagline: "Bilbo Baggins, a wizard, thirteen dwarves and one very great dragon.",
  ready: false,
  parts: [
    {
      title: "Chapters",
      chapters: [
        { title: "An Unexpected Party", paras: [] },
        { title: "Roast Mutton", paras: [] },
        { title: "A Short Rest", paras: [] },
        { title: "Over Hill and Under Hill", paras: [] },
        { title: "Riddles in the Dark", paras: [] },
        { title: "Out of the Frying-Pan into the Fire", paras: [] },
        { title: "Queer Lodgings", paras: [] },
        { title: "Flies and Spiders", paras: [] },
        { title: "Barrels out of Bond", paras: [] },
        { title: "A Warm Welcome", paras: [] },
        { title: "On the Doorstep", paras: [] },
        { title: "Inside Information", paras: [] },
        { title: "Not at Home", paras: [] },
        { title: "Fire and Water", paras: [] },
        { title: "The Gathering of the Clouds", paras: [] },
        { title: "A Thief in the Night", paras: [] },
        { title: "The Clouds Burst", paras: [] },
        { title: "The Return Journey", paras: [] },
        { title: "The Last Stage", paras: [] },
      ],
    },
  ],
};
