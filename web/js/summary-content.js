// Gemeinsame Druckgrundlage: optionale persönliche Texte und Platzprüfung.
// Fachspezifische Inhalte werden über zusätzliche Skripte vorbereitet.
(() => {
  "use strict";
  function readAnswers(raw, unit) {
    try {
      const state = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (state?.version !== 2 || state.unit !== unit || state.role !== "student" ||
          !state.answers || typeof state.answers !== "object" || Array.isArray(state.answers)) return {};
      return state.answers;
    } catch { return {}; }
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { readAnswers };
    return;
  }

  const unit = document.body.dataset.unitId;
  const defaults = new Map([...document.querySelectorAll("[data-print-answer]")]
    .map(element => [element, element.textContent]));
  function fitText(element) {
    let size = parseFloat(getComputedStyle(element).fontSize);
    const fits = () => element.scrollHeight <= element.clientHeight + 1 && element.scrollWidth <= element.clientWidth + 1;
    while (!fits() && size > 11.34) { size = Math.max(11.34, size - .25); element.style.fontSize = size + "px"; }
    return fits();
  }
  async function prepare(snapshot) {
    await document.fonts.ready;
    const answers = readAnswers(snapshot || window.UWWorkState?.export(), unit);
    const errors = [];
    for (const [element, fallback] of defaults) { element.textContent = fallback; element.style.fontSize = ""; }
    for (const field of document.querySelectorAll("[data-print-answer]")) {
      const value = answers[field.dataset.printAnswer];
      if (typeof value === "string" && value.trim()) field.textContent = value.trim().replace(/\s+/g, " ");
      if (!fitText(field)) {
        const label = field.dataset.printLabel;
        errors.push("Bitte kürze deinen Eintrag" + (label ? " zu „" + label + "“" : "") + ", damit er auf die Sicherung passt.");
      }
    }
    const pages = [...document.querySelectorAll(".print-page")];
    if (pages.length < 1 || pages.length > 2) errors.push("Die Sicherung muss aus einer oder zwei A4-Seiten bestehen.");
    for (const page of pages) {
      const footer = page.querySelector(".print-footer");
      if (!footer) {
        errors.push("Der Druckvorlage fehlt eine Fußzeile.");
        continue;
      }
      const previous = footer.previousElementSibling;
      if (previous && previous.getBoundingClientRect().bottom > footer.getBoundingClientRect().top - 5) {
        errors.push("Der Inhalt reicht in die Fußzeile der Sicherung. Bitte verwende die unveränderte Textgröße des Browsers.");
      }
    }
    return [...new Set(errors)];
  }
  window.UWSummaryPrint = { prepare, readAnswers, fitText };
})();
