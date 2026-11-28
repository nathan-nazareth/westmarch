// Maintenance pack: book-attribution corrections & character tweaks (maint-179)
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-179",
  title: "Book-attribution and character maintenance pack 179",
  scope: "Fix book tags and tighten entries for Aulë, Bill Ferny, and Girion.",
  characters: {
    "bill-ferny": ["h,l",
      "A Bree ruffian who sells the hobbits a bony, underfed pony for twelve silver pennies — 'at least three times its worth'.",
      "At Bree the strangers called on him, and after the Scouring he went in with the strangers' side. Merry confronted him at his gate; he flung the key and fled into the night, 'never heard of again'."],
    "girion": ["l",
      "The old Lord of Dale, whose arrows bounced off Smaug's belly a hundred and seventy years before Bard succeeded where he fell.",
      "He loosed his arrows at Smaug in vain the night Dale burned, and fell with his city. His wife and child escaped down the river to Laketown, carrying the line that came to Bard — and Girion's emerald necklace lay in Smaug's hoard until the dragon died and the heir came for it."],
    "aule": ["s",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it — though Ilúvatar gave them life of their own. Sauron was of his Maiar, and remained mighty in the lore of that people, which he must regret.",
      "When the Elves awoke, Aulë's impatient handiwork was set to sleep under stone until their coming — hence the Dwarves' belief that they sleep in stone until the last days, and will help Aulë rebuild the world after. Ilúvatar told him plainly that his work had a life of its own now: 'Dost thou not see that these things have now a life of their own, and speak with their own voices?' Aulë cast down his hammer and was glad, and gave thanks; the Dwarves were to serve him and aid him in the remaking of Arda after the Last Battle."],
  },
};