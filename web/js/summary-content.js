// Die Druckvorlage enthält Mustertexte. Persönliche Ergebnisse werden erst
// im Browser eingesetzt; geprüftes SQL ist an Eingabe UND Aufgabenversion gebunden.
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
  function verifiedSQL(answers, id, database, checks, requires) {
    const sql = answers[id + ":sql"];
    const marker = answers[id + ":sql-verified"];
    if (typeof sql !== "string" || !sql.trim() || typeof marker !== "string") return null;
    return marker === JSON.stringify([database, checks, requires, sql]) ? sql : null;
  }
  // Nur Leerraum außerhalb von Literalen wird umbrochen. Zeilenkommentare
  // behalten ihren Abschluss; Textwerte und Bezeichner bleiben unverändert.
  function formatSQL(source, tokenize) {
    return tokenize(source).map(({ text, kind }) => {
      if (kind === "comment") return text + (text.startsWith("--") ? "\n" : " ");
      if (kind === "keyword" && /^(FROM|WHERE|AND|OR|ORDER|GROUP|LIMIT)$/i.test(text)) return "\n" + text;
      return kind ? text : text.replace(/\s+/g, " ");
    }).join("").trim();
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { readAnswers, verifiedSQL, formatSQL };
    return;
  }

  const unit = document.body.dataset.unitId;
  const defaults = new Map([...document.querySelectorAll("[data-print-answer], [data-print-sql]")]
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
      if (!fitText(field)) errors.push("Bitte kürze deine Erklärung zu " + field.dataset.printAnswer.replace("meaning-", "").toUpperCase() + " in Aufgabe 3, damit sie auf die Sicherung passt.");
    }
    const exercises = document.querySelector("[data-print-exercises]");
    for (const task of document.querySelectorAll("[data-print-task]")) {
      const sql = verifiedSQL(answers, task.dataset.printTask, exercises.dataset.databaseKey,
        exercises.dataset.checksKey, task.dataset.requires);
      const code = task.querySelector("[data-print-sql]");
      const own = sql !== null;
      task.dataset.solutionSource = own ? "student" : "model";
      task.querySelector("[data-solution-origin]").textContent = own ? "Deine geprüfte Lösung" : "Musterlösung";
      window.UWSQLHighlight.paint(code, formatSQL(own ? sql : defaults.get(code), window.UWSQLHighlight.tokenize));
      if (!fitText(code.parentElement)) errors.push("Deine Lösung zu „" + task.querySelector("h3").textContent + "“ ist zu lang für die Sicherung. Kürze die Abfrage und prüfe sie erneut.");
    }
    const pages = [...document.querySelectorAll(".print-page")];
    if (pages.length < 1 || pages.length > 2) errors.push("Die Sicherung muss aus einer oder zwei A4-Seiten bestehen.");
    for (const page of pages) {
      const footer = page.querySelector(".print-footer");
      const previous = footer.previousElementSibling;
      if (previous.getBoundingClientRect().bottom > footer.getBoundingClientRect().top - 5) {
        errors.push("Die Druckansicht passt nicht auf zwei A4-Seiten. Bitte verwende die unveränderte Textgröße des Browsers.");
      }
    }
    return [...new Set(errors)];
  }
  window.UWSummaryPrint = { prepare };
})();
