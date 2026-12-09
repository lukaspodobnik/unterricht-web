// Feste Ausgaben vergleichen; Schülerantworten werden niemals als Code ausgeführt.
(() => {
  "use strict";
  // Äußere Leerzeichen und CRLF tolerieren, Reihenfolge und leere Innenzeilen erhalten.
  const normalize = value => value.replace(/\r\n?/g, "\n").trim().split("\n").map(line => line.trim()).join("\n");
  for (const root of document.querySelectorAll("[data-output-exercise]")) {
    window.UWWorkState?.bindFields(root);
    const fields = [...root.querySelectorAll("[data-expected]")];
    const feedback = root.querySelector("[data-output-feedback]");
    for (const field of fields) {
      field.addEventListener("input", () => {
        const answer = field.closest("[data-output-answer]");
        answer.removeAttribute("data-result");
        answer.querySelector("[data-output-result]").textContent = "";
        field.removeAttribute("aria-invalid");
        feedback.textContent = "";
      });
    }
    const check = root.querySelector("[data-output-check]");
    check.disabled = false;
    check.addEventListener("click", () => {
      let correct = 0;
      let missing = 0;
      for (const field of fields) {
        const value = normalize(field.value);
        const result = value === "" ? "missing" : value === normalize(field.dataset.expected) ? "correct" : "incorrect";
        if (result === "correct") correct++;
        if (result === "missing") missing++;
        const answer = field.closest("[data-output-answer]");
        answer.dataset.result = result;
        answer.querySelector("[data-output-result]").textContent =
          { correct: "Richtig", incorrect: "Prüfe erneut", missing: "Noch offen" }[result];
        field.setAttribute("aria-invalid", String(result === "incorrect"));
      }
      feedback.textContent = `${correct} von ${fields.length} Antworten sind richtig.` +
        (missing ? ` Noch offen: ${missing}.` : "");
    });
  }
})();
