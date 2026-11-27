// Maintenance pack: Batch 22 character guide improvements
// Four character entries verified against corpus (.tmp-books/*.txt) by grep sweep.
// OWN THIS FILE ALONE. Do not edit any other source file.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-103",
  title: "Character guide improvements: celebrimbor, fingolfin, thingol, tuor",
  scope:
    "Four character guide improvements verified against the book corpus: celebrimbor (remove unattested 'Last of Fëanor's line' and 'body on a pole' from UT), fingolfin (lock in attested Silmarillion Ch. 18 wording), thingol (correct Nauglamír origin and Doriath's fall), tuor (fix 'still lives in Valinor' to 'fate sundered from Men').",

  characters: {
    // celebrimbor: DESC "Last of Fëanor's line" incorrect (Maglor survives); DEEP "body
    // carried on a pole as banner" from Unfinished Tales, not published corpus. Silmarillion
    // says only: "Eregion was laid waste, and Celebrimbor slain." Tag s,l correct.
    "celebrimbor": ["s,l",
      "Greatest smith of the Second Age, son of Curufin, grandson of Fëanor. He made the Three Elven Rings — and was deceived by Sauron in disguise, who used him to forge the rings that started the whole war of the Second and Third Ages.",
      "He saw through Annatar too late, hid the Three, and died for it. When Sauron took Eregion in SA 1697, Celebrimbor was taken and slain; the Silmarillion says only: 'Eregion was laid waste, and Celebrimbor slain.' The Three he saved went to Gil-galad, Galadriel and — in the fullness of time — to Gandalf."],
    // fingolfin: content already accurate to Silmarillion Ch. 18; tag s correct (Silmarillion only).
    // Copied in full for completeness and to lock in the attested wording.
    "fingolfin": ["s",
      "The High King who did the unthinkable: rode alone to Morgoth's gate and challenged the Dark Lord to single combat. He wounded Morgoth seven times — his duel is the most famous in all the legends.",
      "When word came of the breaking of the Siege of Angband, he rode alone in wrath to the gates and smote upon them, challenging Morgoth to single combat. He wounded Morgoth with seven wounds, and seven times Morgoth gave a cry of anguish; at the last Morgoth bore down his shield upon him, thrice crushing him to his knees, and thrice he arose again with broken shield and stricken helm. But the earth was rent and pitted, and he stumbled and fell before the feet of Morgoth; and Morgoth set his left foot upon his neck. Yet with his last and desperate stroke Fingolfin hewed the foot with Ringil, and the blood gashed forth black and smoking, and Morgoth went ever halt of one foot after that day. Thorondor, King of Eagles, swooped down and seized the body, and he laid him upon a mountain-top that looked from the north upon the hidden valley of Gondolin; and Turgon coming built a high cairn over his father. No Orc dared ever after to pass over the mount of Fingolfin or draw nigh his tomb, until the doom of Gondolin was come and treachery was born among his kin. In Morgoth's face was the scar that Thorondor made. (The Silmarillion, Ch. 18, Of the Ruin of Beleriand and the Fall of Fingolfin)"],
    // thingol: DESC corrected — Dwarves made Nauglamír for Finrod, not "around the Silmaril";
    // Thingol had them set the Silmaril in it. DEEP: "ended in avarice" → "ended in the
    // curse of Mandos and the Nauglamír's doom" (books: Doriath destroyed by second kinslaying).
    // Tag s correct (Silmarillion only).
    "thingol": ["s",
      "The king of Doriath, husband of the Maia Melian and father of Lúthien. The Silmaril of Fëanor lay in his keeping; he had the Dwarves of Nogrod set it in the Nauglamír they had made for Finrod, and their lust for the jewel drove them to slay him.",
      "He was Elwë of the Great Journey, who strayed in Nan Elmoth and was loved by Melian, and for love of her stayed while his people sailed. His kingdom lasted the whole First Age. The Dwarves of Nogrod, commissioned to set the Silmaril in the Nauglamír, coveted the work and the jewel; alone among them Thingol was slain in his own treasury. Doriath fell soon after; his was the greatest and longest of the Beleriand realms, and it ended in the curse of Mandos and the Nauglamír's doom."],
    // tuor: DEEP "still lives in Valinor" → "his fate is sundered from the fate of Men"
    // (Silmarillion: "it was sung that Tuor alone of mortal Men was numbered among the elder
    // race... and his fate is sundered from the fate of Men"). Tag l,s correct (LotR appendices
    // name Tuor in Eärendil's line).
    "tuor": ["l,s",
      "The mortal enslaved by Easterlings for three years, outlaw for four, who followed seven great swans to Vinyamar and found Turgon's arms left by Ulmo. As Ulmo's messenger he came to Gondolin, dwelt there seven years, wed Idril, and led the survivors out by her secret way when the city burned. Father of Eärendil, he built Eärrámë and sailed West — alone of mortal Men numbered among the elder race.",
      "He rose from a thrall of the Easterlings to the lordship of Gondolin, fought through the city's fall, and led the survivors out by Idril's secret way; their son was Eärendil the mariner. At the Cirith Thoronath Glorfindel fell fighting a Balrog, and Thorondor bore up his body; the remnant passed over the mountains to Nan-tathren, the Land of Willows, where they were healed. In old age he built the ship Eärrámë, Sea-Wing, and sailed into the West with Idril — and the tales say that alone of mortal Men he was counted among the elder kindred, and his fate is sundered from the fate of Men."],
  },
};