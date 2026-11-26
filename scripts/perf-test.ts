const dictNorm = (s: string) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const sampleWords = Array.from({ length: 400 }, (_, i) => ({
  word: `Word_${i}_mithril_${i % 10}`,
  gloss: `Gloss description for word ${i} containing some Tolkien lore and mathom details`,
  origin: i % 2 === 0 ? "Sindarin" : "Quenya",
  books: ["LOTR", "SILM"],
}));

console.time("unoptimized search x100");
for (let k = 0; k < 100; k++) {
  const q = dictNorm("mithril");
  const all = [...sampleWords].sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
  const entries = all.filter((d) => !q || dictNorm(d.word).includes(q) || dictNorm(d.gloss).includes(q) || dictNorm(d.origin).includes(q));
}
console.timeEnd("unoptimized search x100");

const prepWords = sampleWords.map((w) => {
  const nw = dictNorm(w.word);
  const ng = dictNorm(w.gloss);
  const no = dictNorm(w.origin);
  return {
    ...w,
    _normWord: nw,
    _haystack: `${nw} ${ng} ${no}`,
    _letter: nw.replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?",
  };
}).sort((a, b) => a._normWord.localeCompare(b._normWord));

console.time("optimized search x100");
for (let k = 0; k < 100; k++) {
  const q = dictNorm("mithril");
  const entries = prepWords.filter((d) => !q || d._haystack.includes(q));
}
console.timeEnd("optimized search x100");
