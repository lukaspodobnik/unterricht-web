// Eingaben nur zum Vergleichen vereinheitlichen. Der gespeicherte Text bleibt erhalten.
(() => {
  "use strict";
  const normalize = text => text.trim()
    .replace(/^−/, "-")
    .replace(/^([+-])\s*/, "$1")
    .replace(/\s*([:()])\s*/g, "$1");

  for (const exercise of document.querySelectorAll("[data-class-exercise]")) {
    const fields = [...exercise.querySelectorAll("[data-card-part]")];
    const feedback = exercise.querySelector("[data-card-feedback]");
    const check = exercise.querySelector("[data-card-check]");
    window.UWWorkState?.bindFields(exercise);

    // Innerhalb eines Kartenbereichs ist die Reihenfolge der Einträge frei.
    for (const field of fields) {
      field.addEventListener("input", () => {
        for (const other of fields) {
          if (other.dataset.cardPart === field.dataset.cardPart) other.removeAttribute("aria-invalid");
        }
        feedback.textContent = "";
      });
    }

    check.disabled = false;
    check.addEventListener("click", () => {
      const remaining = new Set(fields.map(field =>
        field.dataset.cardPart + ":" + normalize(field.dataset.cardExpected)));
      const issues = [];
      let missingSign = false;
      for (const field of fields) {
        const value = normalize(field.value);
        const correct = remaining.delete(field.dataset.cardPart + ":" + value);
        field.setAttribute("aria-invalid", String(!correct));
        if (!correct) issues.push(field.placeholder);
        if (field.dataset.cardPart !== "name" && value && !/^[+-]/.test(value)) missingSign = true;
      }
      feedback.textContent = issues.length ? "Prüfe " + issues.join(", ") + " noch einmal." :
        "Die Klassenkarte passt zum Java-Code.";
      if (missingSign) feedback.textContent += " Ergänze die Sichtbarkeit. Für − kannst du auch die Minustaste verwenden.";
    });
  }
})();
