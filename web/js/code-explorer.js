// Feste Codebeispiele erkunden: eine Erklärung und die zugehörigen Markierungen.
// Alle Fachtexte, Auswahlmöglichkeiten und Ziele stehen im Autoreninhalt.
(() => {
  "use strict";
  for (const root of document.querySelectorAll("[data-code-explorer]")) {
    const buttons = [...root.querySelectorAll("[data-code-choice]")];
    const details = [...root.querySelectorAll("select[data-code-detail]")];
    const notes = [...root.querySelectorAll("[data-code-note]")];
    const marks = [...root.querySelectorAll("[data-code-mark]")];
    const focusButtons = [...root.querySelectorAll("[data-code-focus]")];
    const keys = new Set(notes.map(note => note.dataset.codeNote));
    const belongsTo = (select, key) => [...select.options].some(option => option.value === key);

    function highlight(key) {
      for (const mark of marks) {
        mark.classList.toggle("code-explorer-active", mark.dataset.codeMark.split(/\s+/).includes(key));
      }
      for (const button of focusButtons) {
        button.setAttribute("aria-pressed", String(button.dataset.codeFocus === key));
      }
    }

    function show(key) {
      if (!keys.has(key)) return;
      for (const note of notes) note.hidden = note.dataset.codeNote !== key;
      const selectedNote = notes.find(note => note.dataset.codeNote === key);
      highlight(selectedNote.querySelector("[data-code-focus]")?.dataset.codeFocus || key);
      for (const button of buttons) {
        const selected = button.dataset.codeChoice === key || details.some(select =>
          select.dataset.codeDetail === button.dataset.codeChoice && belongsTo(select, key));
        button.setAttribute("aria-pressed", String(selected));
      }
      for (const select of details) {
        const active = belongsTo(select, key);
        select.closest("[data-code-detail-group]").hidden = !active;
        if (active) select.value = key;
      }
    }

    for (const button of buttons) button.addEventListener("click", () => show(button.dataset.codeChoice));
    for (const select of details) select.addEventListener("change", () => show(select.value));
    for (const button of focusButtons) {
      const target = button.closest("[data-code-focus-row]") || button;
      target.addEventListener("click", () => highlight(button.dataset.codeFocus));
    }
    root.classList.add("code-explorer-ready");
    show(root.dataset.codeInitial || notes[0]?.dataset.codeNote);
    root.querySelector("[data-code-controls]").hidden = false;
  }
})();
