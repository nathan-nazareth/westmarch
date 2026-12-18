// Session 29 — the folk of the Red Book: every named character the three
// books give us that the arena had not yet met, plus two fighters the books
// did show in action (Grimbold, Eärnil II). Folk have pages and search hits
// but no duel record, so the arena says "not enough info" instead of
// inventing numbers. Every entry is from The Hobbit, The Lord of the Rings
// (with appendices) or The Silmarillion — books only.
import type { Pack } from "./types.js";

const FOLK: Pack["folk"] = []; // every folk row here now has a stat file in stats/

const pack: Pack = {
  id: "session-29",
  title: "Red Book folk: the named but unrecorded, from every book",
  scope: "wide",
  // Two fighters the books show in action, tuned like their closest kin.
  roster: [
    ["Grimbold", "Grimbold of the Westfold", "Man", "Rohan", 72, 66, 78, 72, 68, 52, "Marshal of the Westfold; led the Westfold's men to the Muster of Rohan.", [80, "M"]],
    ["Eärnil II", "Earnil,Eärnil", "Man", "Gondor", 80, 74, 86, 72, 80, 58, "Victor of the Battle of the Camp; he saved Gondor from the Wainriders and took the crown.", [100, "M"]],
  ],
  folk: FOLK,
};

export { pack };
