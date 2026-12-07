// Interaktionen der Designvorschau. Kein SQL-Interpreter: die Animation zeigt
// eine fest vorgegebene Abfrage; die Aufgaben prüfen Zuordnungen und Auswahl.
(() => {
  "use strict";

  const stateKey = "unterricht-web:db-einfuehrung:v1";
  const storageNote = document.querySelector("[data-storage-note]");
  let state = { version: 1, unit: "db-einfuehrung", answers: {} };
  let storageAvailable = true;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(stateKey));
      if (saved?.version === 1 && saved.unit === state.unit && saved.answers && typeof saved.answers === "object" && !Array.isArray(saved.answers)) {
        state = saved;
      }
    } catch {
      storageAvailable = false;
    }
  }

  function reportStorage() {
    if (!storageNote) return;
    storageNote.textContent = storageAvailable
      ? "Deine Eingaben werden in diesem Browser gespeichert."
      : "Deine Eingaben können hier nicht gespeichert werden. Sichere längere Antworten vor einem Seitenwechsel selbst.";
  }

  function saveState() {
    try {
      localStorage.setItem(stateKey, JSON.stringify(state));
      storageAvailable = true;
    } catch {
      storageAvailable = false;
    }
    reportStorage();
  }

  loadState();
  // Ein tatsächlicher Schreibversuch prüft auch den Fall, dass Lesen erlaubt,
  // Schreiben aber gesperrt ist. Fehler beschädigen keine vorhandenen Daten.
  try {
    const probe = stateKey + ":probe";
    localStorage.setItem(probe, "1");
    localStorage.removeItem(probe);
  } catch { storageAvailable = false; }
  reportStorage();

  for (const field of document.querySelectorAll("[data-answer]")) {
    const key = field.dataset.answer;
    const saved = state.answers[key];
    if (field.type === "checkbox" || field.type === "radio") {
      field.checked = saved === true;
    } else if (typeof saved === "string") {
      field.value = saved;
    }
    field.addEventListener("input", () => {
      // Radiofelder gehören zusammen; auch die abgewählten Werte speichern.
      for (const input of document.querySelectorAll("[data-answer]")) {
        state.answers[input.dataset.answer] = ["checkbox", "radio"].includes(input.type) ? input.checked : input.value;
      }
      saveState();
      const feedback = field.closest("form")?.querySelector("[data-feedback]");
      if (feedback) {
        feedback.textContent = "";
        delete feedback.dataset.result;
      }
    });
  }

  for (const form of document.querySelectorAll("[data-quiz]")) {
    form.querySelector("button[type=submit]").disabled = false;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const fields = [...form.querySelectorAll("[data-correct]")];
      const correct = fields.every((field) => {
        return field.tagName === "SELECT"
          ? field.value === field.dataset.correct
          : field.checked === (field.dataset.correct === "true");
      });
      const feedback = form.querySelector("[data-feedback]");
      feedback.dataset.result = correct ? "correct" : "retry";
      feedback.textContent = correct ? form.dataset.success : form.dataset.retry;
      saveState();
    });
  }

  const ownNote = document.querySelector("[data-personal-note]");
  if (ownNote) {
    const note = state.answers["db-tabellenbegriffe-antwort"];
    if (typeof note === "string" && note.trim()) {
      ownNote.textContent = note;
      document.querySelector("[data-personal-section]").hidden = false;
    }
  }
  const printButton = document.querySelector("[data-print]");
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener("click", () => window.print());
  }

  const animation = document.querySelector("[data-query-animation]");
  if (!animation) return;
  const stepButtons = [...animation.querySelectorAll("[data-step]")];
  const descriptions = [
    "FROM Buch: Die Tabelle Buch liefert die Ausgangsdaten. Alle vier Datensätze stehen zur Verfügung.",
    "WHERE Kategorie = 'Abenteuer': Die Bedingung trifft auf zwei Datensätze zu. Die übrigen werden für das Ergebnis nicht ausgewählt.",
    "SELECT Titel: Von den ausgewählten Datensätzen erscheint nur das Attribut Titel in der Ergebnistabelle. Die Ausgangstabelle bleibt unverändert."
  ];
  const playButton = animation.querySelector("[data-play]");
  const liveNote = animation.querySelector("[data-animation-note]");
  let timer = null;
  let step = 0;

  function showStep(next) {
    step = next;
    stepButtons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === step)));
    animation.querySelector("[data-step-count]").textContent = `Schritt ${step + 1} von 3`;
    liveNote.textContent = descriptions[step];
    for (const row of animation.querySelectorAll("tbody tr")) {
      const included = row.dataset.match === "true";
      row.classList.toggle("filtered-out", step > 0 && !included);
      row.classList.toggle("filtered-in", step === 1 && included);
    }
    for (const cell of animation.querySelectorAll("[data-title-cell]")) cell.classList.toggle("projected", step === 2);
    animation.querySelector("[data-animation-result]").hidden = step !== 2;
  }

  function stop() {
    clearTimeout(timer);
    timer = null;
    playButton.textContent = "Ablauf abspielen";
  }

  function advance() {
    if (step < 2) {
      showStep(step + 1);
      timer = setTimeout(advance, 3500);
    } else stop();
  }

  stepButtons.forEach((button) => {
    button.disabled = false;
    button.addEventListener("click", () => { stop(); showStep(Number(button.dataset.step)); });
  });
  playButton.disabled = false;
  playButton.addEventListener("click", () => {
    if (timer !== null) { stop(); return; }
    showStep(0);
    playButton.textContent = "Anhalten";
    timer = setTimeout(advance, 3500);
  });
  window.addEventListener("pagehide", stop);
  showStep(0);
})();
