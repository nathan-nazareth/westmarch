// Maintenance pack: book-attribution corrections (batch 2)
// Fixes clear over-claims and under-claims found by corpus sweep.
// Rule: copy current text in full; only change the books tag.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-162",
  title: "Book-attribution corrections: batch 2",
  scope: "Fix clear over/under-claims of book tags across places: Iron Hills, Mount Gundabad, Rhûn, Forodwaith (over-claims removing 's'); Underhill, Quarry, Scary (under-claims adding 'h').",

  // Places: full PlaceRow [slug, name, type, books, description].
  // These override BASE_PLACES (world.ts) and session packs.
  places: [
    // Over-claims: remove 's' tag (not in Silmarillion)
    ["iron-hills", "The Iron Hills", "region", "h",
      "Gr\u00f3r's Dwarf-realm in the east, whence D\u00e1in Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    ["mount-gundabad", "Mount Gundabad", "mountain", "h",
      "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],
    ["rhun", "Rh\u00fbn", "region", "l",
      "The empty east, whence the Easterlings and the two Blue Wizards \u2014 a horizon Tolkien deliberately left mostly dark."],
    ["forodwaith", "Forodwaith", "region", "l",
      "The icy waste of the far north, remnant of Morgoth's old cold \u2014 the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palant\u00edri of Ann\u00faminas and Amon S\u00fbl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],

    // Under-claims: add 'h' tag (appear in The Hobbit)
    ["underhill", "Underhill", "village", "h,l",
      "A village in the Shire, or the name Frodo used at Bree \u2014 the family of Staddle."],
    ["quarry", "Quarry", "landmark", "h,l",
      "The old quarry near Michel Delving in the White Downs, where stone for the Shire was cut."],
    ["scary", "Scary", "village", "h,l",
      "A village in the Eastfarthing of the Shire, in the hills, known for its quarry and its gate."],
  ],

  // Deep text unchanged (inherited from BASE_DEEP_PLACES or session packs).
  // No dictionary, character, canon duel, or lore check changes this batch.
};