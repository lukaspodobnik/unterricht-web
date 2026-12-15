// Nur für die Klassenkarte zum Blitzlicht. Die gemeinsame Kartenvorlage bleibt unverändert.
(() => {
  "use strict";
  const exercise = document.querySelector("[data-class-exercise]");
  if (!exercise) return;
  const card = exercise.querySelector(".model-card");
  const slots = card.querySelectorAll(".model-card-title, .model-card-section > *");
  const keys = ["name", "attribut", "methode-1", "methode-2"];
  const feedback = exercise.querySelector("[data-card-feedback]");
  const check = exercise.querySelector("[data-card-check]");
  card.setAttribute("aria-label", "Eigene Klassenkarte");

  const fields = Array.from(slots, (slot, index) => {
    const input = document.createElement("input");
    input.dataset.answer = "oop-ko-klassenkarte:" + keys[index];
    input.placeholder = slot.textContent;
    input.setAttribute("aria-label", slot.textContent);
    input.autocomplete = "off";
    input.autocapitalize = "none";
    input.spellcheck = false;
    input.addEventListener("input", () => {
      // Die Reihenfolge der beiden Methoden ist frei, ihre Prüfung hängt zusammen.
      for (const field of index < 2 ? [input] : fields.slice(2)) {
        field.removeAttribute("aria-invalid");
      }
      feedback.textContent = "";
    });
    slot.replaceChildren(input);
    return input;
  });
  window.UWWorkState?.bindFields(exercise);

  check.disabled = false;
  check.addEventListener("click", () => {
    // Leerraum um Satzzeichen ist frei. Jede Methode darf nur einmal vorkommen.
    const methods = new Set(["stoppen():void", "blitzeIn(sekunden:int):int"]);
    const issues = [];
    fields.forEach((field, index) => {
      const value = field.value.trim().replace(/\s*([:()])\s*/g, "$1");
      const correct = index === 0 ? value === "Blitzlicht" :
        index === 1 ? value === "rate:int" : methods.delete(value);
      field.setAttribute("aria-invalid", String(!correct));
      if (!correct) issues.push(field.placeholder);
    });
    feedback.textContent = issues.length ? "Prüfe " + issues.join(", ") + " noch einmal." :
      "Die Klassenkarte passt zum Java-Code.";
  });
})();
