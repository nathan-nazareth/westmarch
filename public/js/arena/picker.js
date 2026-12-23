// Usability Improvement: Add "Escape" to blur search box for faster keyboard nav
// Only acts for input-a/input-b, does not interfere elsewhere – strictly delegated
function wireEscapeBlur() {
  document.addEventListener("keydown", function(e) {
    if (e.key !== "Escape") return;
    const t = document.activeElement;
    if (!t || (t.id !== "input-a" && t.id !== "input-b")) return;
    t.blur();
  });
}
wireEscapeBlur();

