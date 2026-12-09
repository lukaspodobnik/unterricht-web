// Persönliche Antworten bleiben von Beispieldaten und Lehrer-Eingaben getrennt.
// Die Version gehört zum Speicherformat; Aufgaben verwenden stabile Schlüssel.
(() => {
  "use strict";
  const unit = document.querySelector("[data-unit-id]")?.dataset.unitId;
  if (!unit) return;
  const role = document.body.dataset.workRole || "student";
  const key = `unterricht-web:${unit}:${role}:v2`;
  let state = { version: 2, unit, role, answers: {} };
  let available = true;
  let pendingAnswers = {};
  const boundFields = new WeakSet();
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.version === 2 && saved.unit === unit && saved.role === role &&
        saved.answers && typeof saved.answers === "object" && !Array.isArray(saved.answers)) {
      state.answers = Object.fromEntries(Object.entries(saved.answers)
        .filter(([, value]) => typeof value === "string" || typeof value === "boolean"));
    }
    localStorage.setItem(key + ":probe", "1");
    localStorage.removeItem(key + ":probe");
  } catch { available = false; }

  function report() {
    for (const note of document.querySelectorAll("[data-storage-note]")) {
      if (note.hasAttribute("data-storage-errors-only")) {
        note.hidden = available;
        note.textContent = available ? "" : "Eingaben können gerade nicht gespeichert werden.";
        continue;
      }
      note.textContent = available
        ? role === "teacher"
          ? "Folieneingaben werden nur in diesem Browser gespeichert, getrennt von Schülerantworten."
          : "Deine Eingaben werden nur in diesem Browser gespeichert."
        : "Eingaben können in diesem Browser gerade nicht gespeichert werden.";
    }
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); available = true; pendingAnswers = {}; }
    catch { available = false; }
    report();
  }
  function refresh() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved?.version === 2 && saved.unit === unit && saved.role === role &&
          saved.answers && typeof saved.answers === "object" && !Array.isArray(saved.answers)) {
        state.answers = Object.fromEntries(Object.entries(saved.answers)
          .filter(([, value]) => typeof value === "string" || typeof value === "boolean"));
      }
    } catch { available = false; }
    Object.assign(state.answers, pendingAnswers);
  }
  window.UWWorkState = {
    get(name) { refresh(); return state.answers[name]; },
    set(name, value) { pendingAnswers[name] = value; refresh(); save(); },
    // Gemeinsames Datenformat auch für einen späteren Import/Export der Arbeit.
    export() { refresh(); return JSON.stringify(state, null, 2); },
    import(text) {
      if (text.length > 3000000) throw new Error("Der Arbeitsstand ist zu groß.");
      const saved = JSON.parse(text);
      if (saved?.version !== 2 || saved.unit !== unit || saved.role !== role ||
          !saved.answers || typeof saved.answers !== "object" || Array.isArray(saved.answers) ||
          Object.values(saved.answers).some(value => typeof value !== "string" && typeof value !== "boolean")) {
        throw new Error("Dieser Arbeitsstand gehört nicht zu dieser Einheit oder verwendet ein anderes Format.");
      }
      const next = { version: 2, unit, role, answers: Object.fromEntries(Object.entries(saved.answers)) };
      // Erst ersetzen, wenn der neue Stand tatsächlich gespeichert wurde.
      localStorage.setItem(key, JSON.stringify(next));
      state = next;
      pendingAnswers = {};
      available = true;
      report();
    },
    bindFields(root = document) {
      refresh();
      for (const field of root.querySelectorAll("[data-answer]")) {
        if (boundFields.has(field)) continue;
        boundFields.add(field);
        const name = field.dataset.answer;
        const saved = state.answers[name];
        if (field.type === "checkbox") {
          if (typeof saved === "boolean") field.checked = saved;
        }
        else if (typeof saved === "string") field.value = saved;
        field.addEventListener("input", () => {
          this.set(name, field.type === "checkbox" ? field.checked : field.value);
        });
      }
      report();
    }
  };
})();
