import { DEEP_PLACES } from "../../src/content/guide/places-deep.js";
for (const s of ["longbottom","the-wold","brand-hall","rhudaur","mount-gram","sorontil"]) {
  console.log(s, DEEP_PLACES[s]?.length ?? "MISSING", DEEP_PLACES[s]?.slice(0,120));
}
