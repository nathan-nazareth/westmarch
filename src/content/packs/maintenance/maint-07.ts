// ─── Maintenance pack 07 ────────────────────────────────────────
// Book-tag corrections for four Númenórean rulers.
//
// Corpus verification:
//   tar-aldarion — only in LOTR Appendices (h). No mention in silmarillion.txt.
//                  "tar-Aldarion" at .tmp-books/lotr-appendices.txt:331, :56257, :61999.
//   tar-ancalime — only in LOTR Appendices (l). Silmarillion mentions
//                  Tar-Ancalimon (the son), not Tar-Ancalimë (the daughter).
//                  "Tar-Ancalimë" at .tmp-books/lotr-appendices.txt:331, :2748, :56258, :62008.
//                  "Tar-Ancalimon" (son) appears in silmarillion.txt:516 but that is a different person.
//   tar-atanamir — in BOTH Silmarillion and LOTR Appendices (s,l).
//                  "Tar-Atanamir" at .tmp-books/silmarillion.txt:514 and
//                  .tmp-books/lotr-appendices.txt:332, :366, :370, :2806, :62017.
//   tar-minastir — in BOTH Silmarillion and LOTR Appendices (s,l).
//                  "Tar-Minastir" at .tmp-books/silmarillion.txt:518 and
//                  .tmp-books/lotr-appendices.txt:332, :357, :364, :2791, :62032.
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-07",
  title: "Book-tag corrections: Númenórean rulers batch 3",
  scope:
    "Fix incorrect books tags on four Númenórean rulers. Tar-Aldarion and Tar-Ancalimë appear only in LOTR Appendices (h→l). Tar-Atanamir and Tar-Minastir appear in both Silmarillion and LOTR Appendices (s→s,l). Full text copied from db; only the books tag changes.",

  characters: {
    "tar-aldarion": ["l",

      "The Mariner — a restless shipbuilding king who loved the sea more than his queen and laid the foundations (and grudges) of Númenor's fall.",
      "He felled the forests of Númenor for his fleets and its queen fought him with silence; their daughter was Tar-Ancalimë, who learned coldness from both parents. He befriended Gil-galad, charted Middle-earth's coasts, and built the haven of Lond Daer — and the sea-mastery he loved was the first stone of the island's ruin."],

    "tar-ancalime": ["l",

      "The first Ruling Queen of Númenor — a stubborn, proud woman who outlasted her father's disapproval and changed the law to make her reign possible.",
      "Raised fatherless while Aldarion sailed, she resolved to owe no man anything. She married Hallacar for duty and an heir and never forgave him the trick of it; her reign was long, rich and cold to the Faithful, and under it the Kings' Men grew while the Elf-friends were slighted — an early taste of what was coming."],

    "tar-atanamir": ["s,l",

      "The thirteenth King of Númenor, called the Great, in whose day the realm had endured for more than two thousand years. He was the first to refuse to lay down his life and surrender the sceptre, clinging to life until it became a misery.",
      "The Messengers of the Valar came to Tar-Atanamir, and he was ill pleased with their counsel, giving little heed to it; the greater part of his people followed him, for they wished to escape death in their own day. He lived to a great age, clinging to his life beyond the end of all joy, and was the first of the Númenóreans to refuse to depart until he was witless and unmanned, denying to his son Tar-Ancalimon the kingship at the height of his days. He died in SA 2251, and with Tar-Ancalimon's taking of the sceptre the rebellion and division of the Númenóreans began: the King's Men and the Elendili, the Elf-friends, and about this time the Nazgûl first appeared. The offering of the first fruits to Eru was neglected after his days, and men went seldom to the Hallow on Meneltarma."],

    "tar-minastir": ["s,l",

      "The Númenórean king who sent the great fleet that broke Sauron's first rise to power.",
      "In SA 1700 Sauron's armies had burned Eregion and penned Elrond in Imladris, and the war seemed lost — until Tar-Minastir's armada came down like the sea's own wrath and turned the war in a summer. He built a high tower on the hill of Oromêt nigh to Andúnië; but it was a later king, Tar-Palantir, who ascended it often to gaze westward in yearning, hoping to see some sail upon the sea. The shadow had touched Númenor even as Tar-Minastir's fleet saved the Elves."],
  },
};
