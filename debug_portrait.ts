import { matchPortraitFile, portraitKeys } from "./src/portrait.js";
const imageFiles = ["Finduilas.png", "Finduilas of Dol Amroth.png"];

const elf = { slug: "finduilas", name: "Finduilas", aliases_norm: "fael-ivrin,finduilas of nargothrond,faelivrin,elf maiden of nargothrond,daughter of orodreth" };
const human = { slug: "finduilas-of-dol-amroth", name: "Finduilas of Dol Amroth", aliases_norm: "denethor's wife,finduilas of dol amroth,mother of boromir and faramir" };

console.log("Elf keys:", Array.from(portraitKeys(elf)));
console.log("Human keys:", Array.from(portraitKeys(human)));

console.log("Elf match:", matchPortraitFile(imageFiles, portraitKeys(elf)));
console.log("Human match:", matchPortraitFile(imageFiles, portraitKeys(human)));