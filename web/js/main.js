// Diese erste Interaktion übernimmt eine Antwort in die Sicherungsansicht.
// Die Daten bleiben im geöffneten Dokument; es gibt noch keine Speicherung.
const form = document.querySelector("#antwort-form");
const answer = document.querySelector("#db-tabellenbegriffe-antwort");
const submitButton = document.querySelector("#antwort-uebernehmen");
const statusMessage = document.querySelector("#antwort-status");
const preview = document.querySelector("#sicherung-antwort");
const emptyPreview = document.querySelector("#sicherung-leer");
const previewHint = document.querySelector("#sicherung-hinweis");

let lastTransferredAnswer = null;

submitButton.disabled = false;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = answer.value.trim();

  if (!text) {
    answer.setCustomValidity("Schreibe zuerst eine Antwort.");
    answer.reportValidity();
    return;
  }

  // textContent zeigt die Eingabe als Text an, auch wenn sie HTML enthält.
  preview.textContent = text;
  preview.hidden = false;
  emptyPreview.hidden = true;
  previewHint.hidden = false;
  previewHint.textContent = "Dies ist die zuletzt übernommene Fassung deiner Antwort.";
  lastTransferredAnswer = text;
  statusMessage.textContent = "Deine Antwort steht jetzt in der Sicherung unten.";
});

answer.addEventListener("input", () => {
  answer.setCustomValidity("");

  if (lastTransferredAnswer === null) return;

  const changed = answer.value.trim() !== lastTransferredAnswer;
  statusMessage.textContent = changed
    ? "Antwort geändert. Übernimm sie erneut in die Sicherung."
    : "Die Sicherung entspricht deiner Antwort.";
  previewHint.textContent = changed
    ? "Deine Eingabe wurde inzwischen geändert. Übernimm sie erneut, um diese Fassung zu aktualisieren."
    : "Dies ist die zuletzt übernommene Fassung deiner Antwort.";
});
