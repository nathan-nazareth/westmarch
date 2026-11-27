import { portraitKeys } from "./src/portrait.js";

const unmatched = [
  { slug: "aerin", name: "Aerin", aliases: "aerin-of-dor-lomin" },
  { slug: "tar-miriel", name: "Tar-Míriel", aliases: "ar-zimraphel" },
  { slug: "tar-atanamir", name: "Tar-Atanamir", aliases: "the great" },
  { slug: "erendis", name: "Erendis", aliases: "erendis-of-numenor" },
  { slug: "finduilas-of-dol-amroth", name: "Finduilas of Dol Amroth", aliases: "finduilas-of-dol-amroth" },
  { slug: "lothiriel", name: "Lothíriel", aliases: "of dol amroth" },
  { slug: "fram", name: "Fram", aliases: "fram-son-of-frumgar" },
  { slug: "frealaf", name: "Fréaláf", aliases: "frealaf-hildeson" },
  { slug: "eldacar", name: "Eldacar", aliases: "vinitharya" },
  { slug: "ioreth", name: "Ioreth", aliases: "ioreth-of-gondor" },
  { slug: "old-noakes", name: "Old Noakes", aliases: "" },
  { slug: "will-whitfoot", name: "Will Whitfoot", aliases: "the mayor" },
  { slug: "ted-sandyman", name: "Ted Sandyman", aliases: "the miller's son" },
  { slug: "tom", name: "Tom", aliases: "tom-the-troll" },
];

for (const u of unmatched) {
  const char = { slug: u.slug, name: u.name, aliases_norm: u.aliases };
  const keys = portraitKeys(char);
  console.log(u.slug + " (" + u.name + "): " + [...keys].join(", "));
}