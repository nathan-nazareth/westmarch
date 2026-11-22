// ─── Maintenance pack 16 ────────────────────────────────────────
// Book-tag corrections and small text improvements for four characters.
//
// Corpus verification (against .tmp-books/):
//
// 1. Aulë — appears in BOTH Silmarillion and LOTR Appendices.
//    Silmarillion: Ch. 2 "Of Aulë and Yavanna" — "Aulë made the Dwarves
//    even as they still are"; "Thy offer I accepted even as it was made.
//    Dost thou not see that these things have now a life of their own".
//    LOTR Appendices:5488 "in whose hearts still burns the ancient fire of
//    Aulë the Smith"; :5497 "since Aulë gave it to them at their making
//    in the deeps of time".
//    Current tag "s" under-claims. Correct: "s,l".
//
// 2. Varda — appears in BOTH Silmarillion and LOTR.
//    Silmarillion: "With Manwë dwelt Varda the most beautiful ... Elbereth,
//    Queen of the Valar, maker of the stars"; "Of all the Great Ones who
//    dwell in this world the Elves hold Varda most in reverence and love";
//    "he hated her, and feared her more than all others whom Eru made".
//    LOTR: fot.txt:22608 "An si Tintallé Varda Oiolosséo" (the Namárië, read
//    by Galadriel at the Grey Havens); Appendices:58932 "Varda, the Kindler,
//    the Queen of Stars"; :62530 "Varda see Elbereth".
//    Current tag "s" under-claims. Correct: "s,l".
//
// 3. Anárion — appears in BOTH Silmarillion and LOTR.
//    Silmarillion: "There in the valley of Gorgoroth Anárion son of Elendil
//    was slain"; the Akallabêth, "Nine ships there were: ... for Anárion two".
//    LOTR: fot.txt:14739 "the line of Meneldil son of Anárion failed";
//    Appendices:490 "Heirs of Anárion"; :764 "There were thirty-one kings in
//    Gondor after Anárion who was slain before the Barad-dûr"; :56212 "the
//    helm of Anárion was crushed by the stone-cast from Barad-dûr that slew
//    him".
//    Current tag "s" under-claims. Correct: "s,l".
//
// 4. Ancalagon — appears in BOTH Silmarillion and LOTR.
//    Silmarillion: "Before the rising of the sun Eärendil slew Ancalagon
//    the Black, the mightiest of the dragon-host ... he fell upon the towers
//    of Thangorodrim, and they were broken in his ruin."
//    LOTR: fot.txt:4077 "nor was there ever any dragon, not even Ancalagon
//    the Black, who could have harmed the One Ring"; Appendices:57321 "Ancalagon
//    the Black 61".
//    Current tag "s" under-claims. Correct: "s,l".
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-16",
  title: "Book-tag corrections: Aulë, Varda, Anárion, Ancalagon",
  scope:
    "Fix four under-claimed books tags (s → s,l) for characters the LOTR Appendices also attest, and tighten one Aulë sentence the corpus does not support.",

  characters: {
    // ── Aulë: in the Silmarillion AND the LOTR Appendices ──
    // Text gain: the old safe summary claimed Aulë "taught Sauron everything
    // Sauron knew". The Silmarillion says only that Sauron "was of the Maiar
    // of Aulë, and he remained mighty in the lore of that people" — the
    // teaching claim is not in the books, so it is replaced with the book's
    // own wording.
    "aule": ["s,l",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it — though Ilúvatar gave them life of their own. Sauron was of his Maiar, and remained mighty in the lore of that people, which he must regret.",
      "When the Elves awoke, Aulë's impatient handiwork was set to sleep under stone until their coming — hence the Dwarves' belief that they sleep in stone until the last days, and will help Aulë rebuild the world after. Ilúvatar told him plainly that his work had a life of its own now: \"Dost thou not see that these things have now a life of their own, and speak with their own voices?\" Aulë cast down his hammer and was glad, and gave thanks; the Dwarves were to serve him and aid him in the remaking of Arda after the Last Battle."],

    // ── Varda: in the Silmarillion AND the LOTR (Namárië, Appendices) ──
    // Text gain: the old safe summary said only that Morgoth's darkness could
    // not put out her stars. The corpus supports a sharper, named fact — the
    // Elves hold her most in reverence of all the Great Ones, and she is
    // Elbereth, maker of the stars.
    "varda": ["s,l",
      "Queen of the stars, the being the Elves love most. When things are darkest, they cry out to her — Elbereth, maker of the stars — because she made them, and Morgoth's darkness cannot put them out.",
      "She hears cries across the world, and Morgoth hated and feared her above all the Valar — his darkness has never been able to put out her stars. Of all the Great Ones who dwell in this world the Elves hold Varda most in reverence and love, calling on her name out of the shadows of Middle-earth and uplifting it in song at the rising of the stars. She remains with Manwë on Taniquetil to the end of days. At the Grey Havens the Namárië is sung for her still: the Kindler, Varda, the Queen of the Stars, who has uplifted her hands like clouds."],

    // ── Anárion: in the Silmarillion AND the LOTR ──
    // Text gain: the old deep text said the stone "struck his helm". The
    // books are more exact — the helm of Anárion was crushed by the
    // stone-cast from Barad-dûr.
    "anarion": ["s,l",
      "Elendil's younger son, who ruled Minas Anor and met his end in the siege of Barad-dûr. The Stewards of Gondor trace their line to him.",
      "He and Isildur held the south-realm while their father ruled the north, and Anárion defended Osgiliath and Minas Anor through the war's worst years. In the last siege of Barad-dûr the helm of Anárion was crushed by the stone-cast from the Dark Tower that slew him, SA 3440; his line ruled Gondor until the last king, and the Stewards served in his name for a thousand years."],

    // ── Ancalagon: in the Silmarillion AND the LOTR ──
    // Text gain: the old safe summary said his fall "broke three
    // mountains". The Silmarillion says he fell upon the towers of
    // Thangorodrim and they were broken in his ruin — the towers, not three
    // mountains.
    "ancalagon": ["s,l",
      "The mightiest dragon ever bred, thrown against the gods at the end of the First Age — so vast that when Eärendil cast him down, his fall broke the towers of Thangorodrim.",
      "He led the winged dragons' final storm against the host of Valinor, and the sky itself darkened; but Eärendil came down out of the dawn with the Silmaril's light about him, and slew him in the air. He fell upon the towers of Thangorodrim, and they were broken in his ruin; then the sun rose, and well-nigh all the dragons were destroyed. Nor was there ever any dragon, not even Ancalagon the Black, who could have harmed the One Ring — for that was made by Sauron himself."],
  },
};