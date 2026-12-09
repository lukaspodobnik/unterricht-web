// Wahr/Falsch-Auswahl; Quelltext wird nicht ausgeführt. Antworten sind Teil
// des gemeinsamen Arbeitsstands und damit auch seines Exports/Imports.
(() => {
  "use strict";
  for (const root of document.querySelectorAll("[data-boolean-table]")) {
    const rows = [...root.querySelectorAll("[data-boolean-row]")];
    const feedback = root.querySelector("[data-boolean-feedback]");
    const check = root.querySelector("[data-boolean-check]");
    const reset = root.querySelector("[data-boolean-reset]");
    function clearFeedback() {
      feedback.textContent = "";
      for (const row of rows) {
        row.removeAttribute("data-result");
        row.querySelector("[data-boolean-result]").textContent = "—";
      }
    }
    for (const row of rows) {
      const saved = window.UWWorkState?.get(row.dataset.answerKey);
      for (const input of row.querySelectorAll('input[type="radio"]')) {
        input.checked = saved === input.value;
        input.addEventListener("change", () => {
          if (!input.checked) return;
          window.UWWorkState?.set(row.dataset.answerKey, input.value);
          clearFeedback();
        });
      }
    }
    check.disabled = false;
    reset.disabled = false;
    reset.addEventListener("click", () => {
      for (const row of rows) {
        for (const input of row.querySelectorAll('input[type="radio"]')) input.checked = false;
        window.UWWorkState?.set(row.dataset.answerKey, "");
      }
      clearFeedback();
    });
    check.addEventListener("click", () => {
      let correct = 0;
      let missing = 0;
      for (const row of rows) {
        const answer = row.querySelector('input[type="radio"]:checked')?.value;
        const result = answer === undefined ? "missing" : answer === row.dataset.correct ? "correct" : "incorrect";
        if (result === "correct") correct++;
        if (result === "missing") missing++;
        row.dataset.result = result;
        row.querySelector("[data-boolean-result]").textContent =
          { correct: "Richtig", incorrect: "Prüfe erneut", missing: "Noch offen" }[result];
      }
      feedback.textContent = `${correct} von ${rows.length} Antworten sind richtig.` +
        (missing ? ` Noch offen: ${missing}.` : "");
    });
  }
})();
