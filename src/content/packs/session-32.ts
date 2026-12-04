// ─── Session 32 — Spouses, mothers and fathers the family sections missed ──
//
// The bane/family session's brief: every person's page carries Parents,
// Spouse, Children, Siblings and Bane sections. Some canon spouses and
// parents had no page to link, so this pack adds them as folk pages and
// wires the relation rows the family sections were missing. Books and
// letters only.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-32",
  title: "Missing spouses, mothers and fathers",
  scope:
    "Folk pages for Celebrían, Théodwyn, Míriel, Indis, Hallacar and Adrahil; the spouse, mother and father rows that link them; and the father row for Dís, daughter of Thráin II.",
  folk: [
    [
      "Celebrían", "Silver Lady", "Elf", "Rivendell", "s,l",
      "Daughter of [[Celeborn]] and Galadriel, wife of Elrond, and the mother of Arwen, Elladan and Elrohir. She rode on the Nine Riders' hunting, and for many years walked between Imladris and her mother's realm.",
      "Celebrían married Elrond in the early Third Age, and their children gathered the blood of all three houses of the Eldar. She rode between Imladris and her mother's realm of Lórien, and walked in the hunting of the Nine Riders with her sons.",
      "In 2509, riding over the Misty Mountains to visit Galadriel, she was waylaid by orcs in the Redhorn Pass and took a poisoned wound. Her sons healed her body, but her heart went cold in Middle-earth, and the next year she sailed West to be healed in the Blessed Realm.",
    ],
    [
      "Théodwyn", "", "Woman", "Rohan", "l",
      "Sister of Théoden and wife of Éomund, mother of Éomer and Éowyn. Beloved in Rohan for her bright spirit.",
      "Théodwyn married Éomund, chief marshal of the Mark, and bore him Éomer and Éowyn.",
      "When Éomund was slain by wargs in the Eastfold in 2984, Théodwyn took the hurt of it; she sickened and died within the year. Her children were fostered by her brother Théoden in Meduseld.",
    ],
    [
      "Míriel Therindë", "Serindë", "Elf", "Tirion", "s",
      "First wife of Finwë and mother of Fëanor, named Þerindë the broideress for her wondrous needlework.",
      "Míriel laboured to bear Fëanor, for his spirit was greater than any child before him, and when he was born the light within her went out.",
      "She laid herself down in the halls of Mandos — the first death among the Eldar. Her body stayed unwithering in Tirion; later she gave Finwë leave to wed again, and refused the summons to return. When Melkor slew Finwë at Formenos, her house fell into grief without end.",
    ],
    [
      "Indis", "", "Elf", "Tirion", "s",
      "Second wife of Finwë, of the Vanyar, mother of Fingolfin and Finarfin.",
      "After Míriel laid herself in Mandos, Finwë wed Indis of the Vanyar, and their children Fingolfin and Finarfin were bright with their mother's kindred.",
      "She was a widow when Melkor slew Finwë at Formenos, and returned to the Vanyar in Valinor.",
    ],
    [
      "Hallacar", "", "Man", "Númenor", "u",
      "Husband of Tar-Ancalimë, son of Hallatan of Hyarastorni — the lord of sheep-country who would not bow to a Queen's pride.",
      "Hallacar wed Tar-Ancalimë against the temper of her court, for she resolved to owe no man anything.",
      "Their marriage was proud and unhappy on both sides, and their son Anárion was reared as neither's heir was meant to be. Yet he stood for the plain folk of Númenor, and his children kept the rule after her.",
    ],
    [
      "Adrahil", "", "Man", "Gondor", "l",
      "Prince of Dol Amroth, father of Imrahil and Finduilas.",
      "Adrahil ruled the fief of Dol Amroth and rode north with Eärnur to the battle at Fornost, where the Witch-king's realm of Angmar fell.",
      "His children were Imrahil and Finduilas, who wed Denethor, the Steward's heir.",
    ],
  ],
  relations: [
    ["elrond", "celebrian", "spouse", "they wed in the early Third Age"],
    ["arwen", "celebrian", "mother", "the Lady of Imladris"],
    ["elladan", "celebrian", "mother", "the Lady of Imladris"],
    ["elrohir", "celebrian", "mother", "the Lady of Imladris"],
    ["eomund", "theodwyn", "spouse", "his sister-in-law was Théoden"],
    ["eomer", "theodwyn", "mother", "she sickened after Éomund's death"],
    ["eowyn", "theodwyn", "mother", "she sickened after Éomund's death"],
    ["finwe", "miriel-therinde", "spouse", "her first, who bore Fëanor"],
    ["finwe", "indis", "spouse", "his second, of the Vanyar"],
    ["feanor", "miriel-therinde", "mother", "she spent her light bearing him"],
    ["tar-ancalime", "hallacar", "spouse", "their marriage was proud and unhappy"],
    ["finduilas-of-dol-amroth", "adrahil", "father", "Prince of Dol Amroth"],
    ["imrahil", "adrahil", "father", "Prince of Dol Amroth"],
    ["dis", "thrain-ii", "father", "her mother is unnamed in the books"],
  ],
  females: ["theodwyn"],
};
