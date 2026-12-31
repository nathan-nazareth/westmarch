// ── Feedback request ────────────────────────────────────────────────────
// The Red Book's own page for a report — a suggestion, incorrect info,
// wrong stats, wrong duel outcomes, or images that do not fit. The form
// itself lives in /js/feedback.js, which every page carries in its dialog,
// so the box a reader sees here and the box in the corner say the same
// thing and send the same request.
import { content, setTitle, setDescription } from "./core.js";
import { feedbackForm, bindFeedback } from "../feedback.js";

// ── Draft keeping ───────────────────────────────────────────────────────
// A report is often a paragraph or two of carefully gathered detail, and the
// page offers three easy ways to lose it: the backlink at the top, a browser
// Back that re-renders the route, or a refresh. Keep a per-tab draft of the
// text fields and put it back on the next render so the reader resumes
// instead of rewriting. sessionStorage (not localStorage) so the draft dies
// with the tab and never outlives the visit.

const DRAFT_KEY = "westmarch:feedback-draft:v1";

function draftRead() {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    // Storage can be blocked (private mode, sandboxed frame) or hold junk from
    // an older build: a lost draft must never take the page down with it.
    return {};
  }
}

function draftWrite(data) {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch {
    // Quota or a blocked store — the form itself still works without a draft.
  }
}

function draftClear() {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing to clear.
  }
}

/** The text-bearing fields worth keeping. Only named ones, so an unnamed
 *  control (or a hidden/checkbox the reader never typed into) is skipped. */
function draftFields(form) {
  return [
    ...form.querySelectorAll(
      "textarea[name], input[type='text'][name], input[type='search'][name], input:not([type])[name]",
    ),
  ];
}

function keepDraft(form) {
  const fields = draftFields(form);
  if (!fields.length) return;

  // Restore, but never overwrite: a deep link that presets a subject keeps its
  // preset, and a field the browser already autofilled is left alone.
  const saved = draftRead();
  let restored = 0;
  for (const el of fields) {
    const value = saved[el.name];
    if (typeof value === "string" && value && !el.value) {
      el.value = value;
      restored++;
    }
  }
  // A restored draft is invisible work: the fields simply arrive full, so a
  // reader cannot tell that their half-written report survived the backlink,
  // the Back button or the refresh — and may rewrite it from scratch, or
  // wonder whether the text in the box is theirs. Say so once, above the form.
  // The note is inserted empty and filled a tick later, so a screen reader
  // sees a live region that changes rather than one that is born already
  // speaking, and it stays silent when nothing was restored (a preset deep
  // link, a fresh arrival). Class-based styling only: no inline style, so the
  // strict CSP holds.
  if (restored) {
    const note = document.createElement("p");
    note.className = "desc draft-note";
    note.setAttribute("role", "status");
    // The restored text is not always wanted: a reader who reopened the page
    // to file a *different* report had to select everything in the note box
    // and delete it by hand, and a long draft makes that slow. A small door
    // beside the note empties the fields and drops the stored draft in one
    // click, then hands the keys to the first field so the blank report can be
    // started at once. The spoken text lives in its own span, so filling the
    // live region a tick later still reads as a change rather than a region
    // born already speaking.
    const say = document.createElement("span");
    const discard = document.createElement("button");
    discard.type = "button";
    discard.className = "draft-discard";
    discard.textContent = "Start a blank report";
    discard.title = "Clear the restored text and forget this tab's draft";
    note.append(say, discard);
    form.insertAdjacentElement("beforebegin", note);
    setTimeout(() => {
      say.textContent = "Your unfinished report was restored from this tab — nothing you had written was lost. ";
    }, 0);
    // One delegated listener on the note; no inline handler, so the strict CSP
    // still holds.
    note.addEventListener("click", (e) => {
      const door = e.target instanceof Element ? e.target.closest(".draft-discard") : null;
      if (!door) return;
      e.preventDefault();
      // Empty the fields and forget the draft together, so a later render
      // cannot bring the same text back from sessionStorage.
      for (const el of fields) el.value = "";
      draftClear();
      note.remove();
      if (fields[0]) fields[0].focus();
    });
  }

  // Delegated: one listener on the form covers every field, including any the
  // dialog's own script adds later.
  form.addEventListener("input", () => {
    const next = {};
    for (const el of fields) next[el.name] = el.value;
    draftWrite(next);
  });

  // The draft has done its job once the request goes out — but a send that
  // fails leaves the text in the fields, and dropping the draft there would
  // lose exactly what this was built to protect. So: clear on submit, then
  // re-read the fields a moment later. On success the fields are empty and
  // nothing worth keeping is written back; on failure the text is preserved.
  form.addEventListener("submit", () => {
    draftClear();
    setTimeout(() => {
      const after = {};
      let any = false;
      for (const el of fields) {
        after[el.name] = el.value;
        if (el.value) any = true;
      }
      if (any) draftWrite(after);
    }, 2000);
  });
}

// ── Sending from the keyboard ────────────────────────────────────────────
// A report is written in the big note box, where Enter is a new line, so a
// reader who finishes a sentence there has to leave the keys and go looking
// for the button. Ctrl+Enter (⌘+Enter on a Mac) is the convention long-form
// boxes use for exactly that: send without leaving the box. The shortcut goes
// through the form's own submit button — the very path a click takes — so the
// missing-field check still speaks and a send already in flight (the button is
// disabled while the letter is sealed) is never doubled. It is offered in
// every field, not only the note box: a reader who names the subject first
// and then sends with the same chord should not have to move to the textarea
// to do it, and in a single-line field the chord is otherwise an unbound key.
// One delegated listener on the form; no inline handler, so the strict CSP
// holds.
function sendShortcut(form) {
  // Screen-reader users were never told the chord exists. Advertise it on the
  // submit button (set once, and only if the markup has not supplied one).
  const submitBtn = form.querySelector(".fb-submit");
  if (submitBtn && !submitBtn.hasAttribute("aria-keyshortcuts")) {
    submitBtn.setAttribute("aria-keyshortcuts", "Control+Enter Meta+Enter");
  }
  // aria-keyshortcuts speaks only to assistive tech: a sighted reader who
  // reaches for the mouse never hears it, and the chord's one visible mention
  // sits in the intro paragraph far above the form, where a reader already
  // deep in the note box has long stopped looking. Carry the same hint on the
  // button's hover tooltip — the place the pointer already sits at the moment
  // of sending — set only when the markup has not supplied a title, so a form
  // that words its own tooltip keeps it.
  if (submitBtn && !submitBtn.title) {
    submitBtn.title = "Send the report — or press Ctrl+Enter (⌘+Enter on a Mac) from any field";
  }
  form.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !(e.ctrlKey || e.metaKey)) return;
    if (e.altKey || e.shiftKey || e.isComposing) return;
    // A note box is the one field where a bare Enter means a new line, so the
    // chord is the only way to send from it. A single-line field submits on
    // Enter anyway, so there the chord just makes that path explicit. Both
    // take the same submit button, so the missing-field check still speaks and
    // a send already in flight (the button is disabled while the letter is
    // sealed) is never doubled.
    if (!(e.target instanceof HTMLTextAreaElement) && !(e.target instanceof HTMLInputElement)) return;
    e.preventDefault();
    const btn = form.querySelector(".fb-submit");
    if (btn && !btn.disabled) btn.click();
  });
}

export function renderRequest(presetQuery = "", presetType = "other") {
  setTitle("Give Feedback");
  setDescription("Tell the keeper what the Red Book got wrong or left out — a suggestion, a correction, or a note on the stats.");
  content().innerHTML = `
    <a class="backlink" href="/guide" title="Back to the contents of the Red Book">← back to contents</a>
    <div class="article request-page">
      <p class="kicker">the margins of the book</p>
      <h1>Give Feedback</h1>
      <p class="desc intro">Is something wrong or missing from the Red Book? Tell the keeper — a suggestion, a correction, or feedback on stats/outcomes/images. Good feedback gets reviewed and the book is kept accurate. Writing in the note box? Ctrl+Enter (⌘+Enter on a Mac) sends the report without leaving the keys.</p>
      ${feedbackForm({ name: presetQuery, kind: presetType })}
    </div>`;

  const form = content().querySelector(".fb-form");
  bindFeedback(form);
  if (form) {
    keepDraft(form);
    sendShortcut(form);
  }

  // An SPA navigation leaves focus on the link that was clicked, so a
  // keyboard or screen-reader reader is stranded far from the new page.
  // Move focus to the page heading (without scrolling) so the reader starts
  // at the top of the feedback form.
  // A deep link with a #fragment (a shared link to a field or section of the
  // form) should keep its place; only a plain arrival settles to the top.
  // Resolve the fragment target up front: when the link points at a specific
  // field, the keys belong on that field, not on the page heading above it.
  // The browser has already scrolled to the fragment, so focusing the heading
  // (with preventScroll) stranded a keyboard reader's focus off-screen while
  // the field they were linked to sat in view without the focus ring.
  let fragTarget = null;
  if (location.hash.length > 1) {
    try {
      fragTarget = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {
      // A malformed escape sequence ("#%") decodes to nothing usable: fall back
      // to the ordinary heading hand-off instead of throwing at the render.
      fragTarget = null;
    }
  }
  const heading = content().querySelector(".request-page h1");
  if (fragTarget && content().contains(fragTarget)) {
    // Only a non-interactive target needs a tabindex to accept programmatic
    // focus; a field, button or link is already focusable and must keep its
    // own place in the tab order untouched.
    if (!fragTarget.matches("a[href], button, input, select, textarea, [tabindex]")) {
      fragTarget.setAttribute("tabindex", "-1");
    }
    fragTarget.focus({ preventScroll: true });
  } else if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
  if (!location.hash) window.scrollTo(0, 0);
}
