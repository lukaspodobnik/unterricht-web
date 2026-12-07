// Bedienbare Anwendungsskizze auf den gemeinsamen Beispieldaten.
// Die Filter laufen hier in JavaScript; noch keine SQL-Engine oder Serverabfrage.
(() => {
  "use strict";
  for (const app of document.querySelectorAll("[data-library-app]")) {
    const form = app.querySelector("form");
    const table = app.querySelector("[data-library-table]");
    const headings = [...table.tHead.rows[0].cells];
    const columns = headings.map((cell) => cell.textContent.trim());
    const rows = [...table.tBodies[0].rows].map((element) => ({
      element, cells: [...element.cells],
      values: Object.fromEntries([...element.cells].map((cell, index) => [columns[index], cell.textContent.trim()]))
    }));
    const categories = [...form.querySelectorAll("[data-library-category]")];
    const language = form.querySelector("[data-library-language]");
    const available = form.querySelector("[data-library-available]");
    const display = [...form.querySelectorAll("[data-library-column]")];
    // Frühere Auswahl „Titel und Autor“ beim Wechsel zu einzelnen Spalten erhalten.
    const saved = window.UWWorkState;
    // Eine inzwischen entfernte Sprachoption wird wieder zu „Alle Sprachen“.
    if (language.selectedIndex < 0) {
      language.value = "";
      saved?.set(language.dataset.answer, "");
    }
    if (saved?.get("db-bibliotheksfilter:anzeige") === "titles") {
      for (const field of display) {
        if (typeof saved.get(field.dataset.answer) !== "boolean") {
          field.checked = ["Titel", "Autor"].includes(field.value);
          saved.set(field.dataset.answer, field.checked);
        }
      }
    }
    function render() {
      const selectedCategories = categories.filter((field) => field.checked).map((field) => field.value);
      const selectedColumns = display.filter((field) => field.checked).map((field) => field.value);
      let matches = 0;
      for (const row of rows) {
        const book = row.values;
        const languageMatches = !language.value || book.Sprache === language.value;
        const match = selectedCategories.includes(book.Kategorie) && languageMatches && (!available.checked || book.Verfügbar === "ja");
        row.element.hidden = !match;
        if (match) matches++;
      }
      headings.forEach((cell, index) => {
        const hidden = !selectedColumns.includes(columns[index]);
        cell.hidden = hidden;
        rows.forEach((row) => { row.cells[index].hidden = hidden; });
      });
      app.querySelector("[data-library-count]").textContent = matches === rows.length
        ? `${matches} Bücher` : `${matches} von ${rows.length} Büchern`;
      table.hidden = selectedColumns.length === 0;
      app.querySelector("[data-library-no-columns]").hidden = selectedColumns.length !== 0;
      app.querySelector("[data-library-empty]").hidden = matches !== 0 || selectedColumns.length === 0;
      const scroll = app.querySelector(".library-results");
      scroll.scrollTop = scroll.scrollLeft = 0;
    }
    form.addEventListener("submit", (event) => event.preventDefault());
    form.addEventListener("change", render);
    app.querySelector("[data-library-reset]").addEventListener("click", () => {
      form.reset();
      // Nur Filterwerte aktualisieren; andere Schüler- bzw. Lehrereingaben bleiben erhalten.
      form.querySelectorAll("[data-answer]").forEach((field) => field.dispatchEvent(new Event("input", { bubbles: true })));
      render();
    });
    form.querySelectorAll("input, select, button").forEach((control) => { control.disabled = false; });
    render();
  }
})();
