// Optionale SQL-Ergebnisse für die Drucksicherung. Nach summary-content.js
// und sql-highlight.js laden; die gemeinsame Platzprüfung folgt zuletzt.
(() => {
  "use strict";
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
    module.exports = { verifiedSQL, formatSQL };
    return;
  }

  const print = window.UWSummaryPrint;
  const prepareCommon = print.prepare;
  const unit = document.body.dataset.unitId;
  const defaults = new Map([...document.querySelectorAll("[data-print-sql]")]
    .map(element => [element, element.textContent]));
  print.prepare = async function (snapshot) {
    await document.fonts.ready;
    const state = snapshot || window.UWWorkState?.export();
    const answers = print.readAnswers(state, unit);
    const errors = [];
    for (const exercises of document.querySelectorAll("[data-print-exercises]")) {
      for (const task of exercises.querySelectorAll("[data-print-task]")) {
        const sql = verifiedSQL(answers, task.dataset.printTask, exercises.dataset.databaseKey,
          exercises.dataset.checksKey, task.dataset.requires);
        const code = task.querySelector("[data-print-sql]");
        const own = sql !== null;
        task.dataset.solutionSource = own ? "student" : "model";
        task.querySelector("[data-solution-origin]").textContent = own ? "Deine geprüfte Lösung" : "Musterlösung";
        window.UWSQLHighlight.paint(code, formatSQL(own ? sql : defaults.get(code), window.UWSQLHighlight.tokenize));
        code.parentElement.style.fontSize = "";
        if (!print.fitText(code.parentElement)) errors.push("Deine Lösung zu „" + task.querySelector("h3").textContent + "“ ist zu lang für die Sicherung. Kürze die Abfrage und prüfe sie erneut.");
      }
    }
    return [...new Set([...errors, ...await prepareCommon(state)])];
  };
})();
