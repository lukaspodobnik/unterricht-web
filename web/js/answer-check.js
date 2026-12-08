// Kurze Ergebnisvorhersagen. Freie Erklärungen bleiben davon getrennt.
(() => {
  "use strict";
  function matches(value, expected, numeric) {
    const text = value.trim();
    if (!numeric) return text.toLocaleLowerCase("de") === expected.toLocaleLowerCase("de");
    // Ein leeres Feld ist keine Null; Dezimalkomma und Dezimalpunkt sind erlaubt.
    if (!/^[+-]?\d+(?:[.,]\d+)?$/.test(text)) return false;
    return Number(text.replace(",", ".")) === Number(expected);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { matches };
    return;
  }
  for (const task of document.querySelectorAll("[data-value-task]")) {
    const fields = [...task.querySelectorAll("[data-expected]")];
    const button = task.querySelector("[data-value-check]");
    button.disabled = false;
    for (const field of fields) {
      field.addEventListener("input", () => {
        field.removeAttribute("aria-invalid");
        field.closest("label").querySelector("[data-value-feedback]").textContent = "";
      });
    }
    button.addEventListener("click", () => {
      for (const field of fields) {
        const correct = matches(field.value, field.dataset.expected, field.hasAttribute("data-number"));
        field.setAttribute("aria-invalid", String(!correct));
        const feedback = field.closest("label").querySelector("[data-value-feedback]");
        feedback.textContent = correct ? "Stimmt." : field.value.trim() ? "Noch nicht richtig." : "Trage ein Ergebnis ein.";
        feedback.dataset.result = correct ? "correct" : "retry";
      }
    });
  }
})();
