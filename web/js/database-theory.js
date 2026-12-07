// Feste SQL-Beispiele für die Theorie, kein Interpreter und keine Schüler-Arbeitsstände.
(() => {
  "use strict";
  function readTable(table) {
    const columns = [...table.tHead.rows[0].cells].map((cell) => cell.textContent.trim());
    const rows = [...table.tBodies[0].rows].map((row) =>
      Object.fromEntries([...row.cells].map((cell, index) => [columns[index], cell.textContent.trim()]))
    );
    return { columns, rows };
  }
  const bookTable = document.querySelector("[data-books]");
  const magazineTable = document.querySelector("[data-magazines]");
  if (!bookTable || !magazineTable) return;
  const tables = { Buch: readTable(bookTable), Zeitschrift: readTable(magazineTable) };

  // Beide Tabellen gehören zum selben Bestand, werden aber unabhängig betrachtet.
  const catalogButtons = [...document.querySelectorAll("[data-catalog]")];
  function showCatalog(name) {
    for (const button of catalogButtons) {
      const selected = button.dataset.catalog === name;
      button.setAttribute("aria-pressed", String(selected));
      document.getElementById(button.getAttribute("aria-controls")).hidden = !selected;
    }
  }
  catalogButtons.forEach((button) => button.addEventListener("click", () => showCatalog(button.dataset.catalog)));
  showCatalog("books");
  document.querySelector(".catalog-controls").hidden = false;

  const termTable = document.querySelector("[data-term-table]");
  const termButtons = [...document.querySelectorAll("[data-term]")];
  const termNote = document.querySelector("[data-term-note]");
  const termDescriptions = {
    record: "Datensatz: die Zeile zum Buch mit BuchID 101.",
    attribute: "Attribut: die Spalte Kategorie.",
    value: "Attributwert: Abenteuer beim Buch mit BuchID 103."
  };
  let selectedTerm = null;
  function highlightTerm(term) {
    selectedTerm = selectedTerm === term ? null : term;
    termTable.querySelectorAll(".term-highlight").forEach((cell) => cell.classList.remove("term-highlight"));
    termButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.term === selectedTerm)));
    termNote.textContent = termDescriptions[selectedTerm] || "";
    termNote.hidden = selectedTerm === null;
    if (selectedTerm === null) return;
    const categoryIndex = tables.Buch.columns.indexOf("Kategorie");
    const cells = selectedTerm === "record" ? [...termTable.tBodies[0].rows[0].cells]
      : selectedTerm === "attribute" ? [...termTable.rows].map((row) => row.cells[categoryIndex])
        : [termTable.tBodies[0].rows[2].cells[categoryIndex]];
    cells.forEach((cell) => cell.classList.add("term-highlight"));
  }
  termButtons.forEach((button) => button.addEventListener("click", () => highlightTerm(button.dataset.term)));
  document.querySelector(".term-controls").hidden = false;

  // Für jedes Beispiel bilden Filter und Spaltenauswahl genau die angezeigte Abfrage ab.
  // Die ersten Beispiele verwenden drei Datensätze, die Ausgangsfrage sechs.
  const examples = [
    { id: "all", from: "Buch", count: 3, input: ["Titel", "Kategorie"], select: ["Titel"], check: [], where: "", matches: () => true },
    { id: "adventure", from: "Buch", count: 3, input: ["Titel", "Kategorie"], select: ["Titel"], check: ["Kategorie"], where: "Kategorie = 'Abenteuer'", matches: (row) => row.Kategorie === "Abenteuer" },
    { id: "magazines", from: "Zeitschrift", count: 3, input: ["Titel", "Thema"], select: ["Titel"], check: [], where: "", matches: () => true },
    { id: "all-columns", from: "Zeitschrift", count: 3, input: tables.Zeitschrift.columns, select: ["*"], check: [], where: "", matches: () => true },
    { id: "borrowed", from: "Buch", count: 3, input: ["Titel", "Autor", "Verfügbar"], select: ["Autor", "Titel"], check: ["Verfügbar"], where: "Verfügbar = 'nein'", matches: (row) => row.Verfügbar === "nein" },
    { id: "issues", from: "Zeitschrift", count: 3, input: ["Titel", "Thema", "Ausgabe"], select: ["Thema", "Ausgabe"], check: ["Ausgabe"], where: "Ausgabe = '11/2026'", matches: (row) => row.Ausgabe === "11/2026" },
    { id: "combined", from: "Buch", count: 6, input: ["Titel", "Autor", "Kategorie", "Sprache", "Verfügbar"], select: ["Titel", "Autor"], check: ["Verfügbar", "Kategorie", "Sprache"], where: "Verfügbar = 'ja'\n  AND (Kategorie = 'Abenteuer'\n       OR Kategorie = 'Fantasy')\n  AND NOT (Sprache = 'Englisch')", matches: (row) => row.Verfügbar === "ja" && (row.Kategorie === "Abenteuer" || row.Kategorie === "Fantasy") && row.Sprache !== "Englisch" }
  ];
  const demo = document.querySelector("[data-sql-demo]");
  if (!demo) return;
  const choice = demo.querySelector("[data-query-choice]");
  const code = demo.querySelector("[data-demo-code]");
  const note = demo.querySelector("[data-query-note]");
  const source = demo.querySelector("[data-demo-source]");
  const result = demo.querySelector("[data-demo-result]");
  const placeholder = demo.querySelector("[data-result-placeholder]");
  const steps = [...demo.querySelectorAll("[data-query-step]")];
  const next = demo.querySelector("[data-query-next]");
  const fullResult = demo.querySelector("[data-full-result]");
  // -1 ist die Übersicht vor FROM; 0, 1 und 2 entsprechen FROM, WHERE, SELECT.
  let step = -1;
  let rowIndex = 0;
  // Nach der letzten Ausgangsspalte folgt ein eigener Klick zur Ergebnistabelle.
  let columnIndex = 0;

  function selectedExample() {
    return examples.find((item) => item.id === choice.value) || examples[0];
  }

  function makeTable(columns, rows) {
    const table = document.createElement("table");
    const head = table.createTHead().insertRow();
    for (const column of columns) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = column;
      head.append(cell);
    }
    const body = table.createTBody();
    for (const row of rows) {
      const tr = body.insertRow();
      for (const column of columns) tr.insertCell().textContent = row[column];
    }
    return table;
  }

  function appendHighlightedSQL(target, sql) {
    for (const piece of sql.split(/('[^']*'|\b(?:SELECT|FROM|WHERE|AND|OR|NOT)\b)/g)) {
      if (!piece) continue;
      if (piece.startsWith("'") || /^(SELECT|FROM|WHERE|AND|OR|NOT)$/.test(piece)) {
        const span = document.createElement("span");
        span.className = piece.startsWith("'") ? "sql-string" : "sql-keyword";
        span.textContent = piece;
        target.append(span);
      } else target.append(document.createTextNode(piece));
    }
  }
  function renderCode(example) {
    code.replaceChildren();
    const clauses = [
      { step: 2, text: `SELECT ${example.select.join(", ")}` },
      { step: 0, text: `FROM ${example.from}${example.where ? "" : ";"}` }
    ];
    if (example.where) clauses.push({ step: 1, text: `WHERE ${example.where};` });
    clauses.forEach((clause, index) => {
      const line = document.createElement("span");
      line.className = "query-clause";
      line.classList.toggle("active-clause", clause.step === step);
      appendHighlightedSQL(line, clause.text);
      code.append(line);
      if (index < clauses.length - 1) code.append(document.createTextNode("\n"));
    });
  }
  function render() {
    const example = selectedExample();
    const rows = tables[example.from].rows.slice(0, example.count);
    const matches = rows.filter(example.matches);
    // SELECT * übernimmt das vollständige Tabellenschema, nicht nur sichtbare Beispielspalten.
    const allColumns = example.select[0] === "*";
    const outputColumns = allColumns ? tables[example.from].columns : example.select;
    const showResult = step === 2 && columnIndex === example.input.length;
    demo.dataset.step = String(step);
    demo.dataset.resultVisible = String(showResult);
    steps.forEach((button) => button.setAttribute("aria-pressed", String(Number(button.dataset.queryStep) === step)));
    source.setAttribute("aria-label", `Ausschnitt aus ${example.from}, Ausgangstabelle der Beispielabfrage`);
    demo.querySelector("[data-source-tables]").hidden = false;
    demo.querySelectorAll("[data-table-name]").forEach((label) => {
      label.classList.toggle("chosen-table", step >= 0 && label.dataset.tableName === example.from);
    });
    demo.querySelector("[data-step-title]").textContent = step === -1 ? "Abfrage nachvollziehen"
      : showResult ? "Ergebnistabelle"
        : ["1 · Tabelle auswählen", "2 · Zeilen prüfen", "3 · Ergebnisspalten auswählen"][step];
    next.textContent = showResult ? "Von vorn" : "Nächster Schritt →";
    renderCode(example);
    const sourceTable = makeTable(example.input, rows);
    example.input.forEach((column, index) => {
      const checked = step === 2 && index <= columnIndex;
      const selected = outputColumns.includes(column);
      const current = step === 2 && !showResult && index === columnIndex;
      for (const row of sourceTable.rows) {
        row.cells[index].classList.toggle("current-column", current);
        row.cells[index].classList.toggle("selected-column", checked && selected);
        row.cells[index].classList.toggle("rejected-column", checked && !selected);
      }
      const header = sourceTable.tHead.rows[0].cells[index];
      header.classList.add("query-column");
      // Der Platz für das Prüfergebnis ist von Anfang an reserviert.
      const status = document.createElement("span");
      status.className = "column-check";
      if (checked) {
        status.textContent = selected ? "✓" : "×";
        status.setAttribute("role", "img");
        status.setAttribute("aria-label", selected ? "Spalte wird ausgegeben" : "Spalte wird nicht ausgegeben");
      }
      header.append(status);
    });
    [...sourceTable.tBodies[0].rows].forEach((row, index) => {
      const included = example.matches(rows[index]);
      row.classList.toggle("excluded-row", step === 2 && !included);
      row.classList.toggle("current-row", step === 1 && Boolean(example.where) && index === rowIndex);
      if (step === 1 && example.where) {
        row.classList.toggle("pending-row", index > rowIndex);
        [...row.cells].forEach((cell, columnIndex) => {
          cell.classList.toggle("tested-value", index === rowIndex && example.check.includes(example.input[columnIndex]));
        });
      }
      // Die Prüfspalte bleibt auch vor und nach WHERE erhalten: keine Breitenänderung.
      if (example.where) {
        const status = row.insertCell();
        status.className = "row-check";
        if ((step === 1 && index <= rowIndex) || step === 2) {
          status.textContent = included ? "✓" : "×";
          status.setAttribute("aria-label", included ? "Bedingung erfüllt" : "Bedingung nicht erfüllt");
        }
      }
    });
    if (example.where) {
      const statusHead = document.createElement("th");
      statusHead.scope = "col";
      statusHead.className = "row-check";
      statusHead.setAttribute("aria-label", "Prüfergebnis");
      sourceTable.tHead.rows[0].append(statusHead);
    }
    source.replaceChildren(sourceTable);
    // Breite Tabellen bleiben horizontal scrollbar; die geprüfte Spalte bleibt im Blick.
    if (step === 2 && !showResult) {
      const currentColumn = sourceTable.tHead.rows[0].cells[columnIndex].getBoundingClientRect();
      const viewport = source.getBoundingClientRect();
      if (currentColumn.left < viewport.left) source.scrollLeft -= viewport.left - currentColumn.left;
      else if (currentColumn.right > viewport.right) source.scrollLeft += currentColumn.right - viewport.right;
    } else if (step <= 0) source.scrollLeft = 0;
    result.replaceChildren(makeTable(outputColumns, matches));
    result.hidden = !showResult;
    placeholder.hidden = showResult;
    demo.querySelector("[data-logic-note]").hidden = example.id !== "combined";
    fullResult.hidden = example.id !== "combined" || !showResult;
    if (fullResult.hidden) fullResult.open = false;
    const descriptions = [
      `FROM ${example.from} legt die Ausgangstabelle fest. Sieh dir die ausgewählte Tabelle an.`,
      example.where
        ? "Prüfe die markierte Zeile: Erfüllen ihre Werte die Bedingung hinter WHERE?"
        : "Diese Abfrage enthält kein WHERE. Alle Zeilen werden übernommen.",
      showResult
        ? allColumns
          ? "SELECT * übernimmt alle Spalten in die Ergebnistabelle."
          : `SELECT ${example.select.join(", ")} bestimmt die Spalten der Ergebnistabelle. ${matches.length} ${matches.length === 1 ? "Datensatz bleibt" : "Datensätze bleiben"} im Ausschnitt übrig.`
        : allColumns
          ? "Der Stern (*) steht für alle Spalten. Auch die markierte Spalte wird übernommen."
          : "Prüfe die markierte Spalte: Steht ihr Name hinter SELECT?"
    ];
    note.textContent = step === -1
      ? "Beginne mit „Nächster Schritt“ oder wähle FROM, WHERE oder SELECT direkt aus."
      : descriptions[step];
  }
  function advanceState() {
    const example = selectedExample();
    if (step === 1 && example.where && rowIndex < example.count - 1) rowIndex += 1;
    else if (step === 2 && columnIndex < example.input.length) columnIndex += 1;
    else { step = step === 2 ? -1 : step + 1; rowIndex = 0; columnIndex = 0; }
    render();
  }
  choice.addEventListener("change", () => { step = -1; rowIndex = 0; columnIndex = 0; render(); });
  steps.forEach((button) => button.addEventListener("click", () => {
    const selectedStep = Number(button.dataset.queryStep);
    step = step === selectedStep ? -1 : selectedStep;
    rowIndex = 0;
    columnIndex = 0;
    render();
  }));
  next.addEventListener("click", advanceState);
  render();
  demo.querySelector(".demo-choice").hidden = false;
  demo.querySelector(".demo-controls").hidden = false;
  demo.querySelector("[data-instruction]").hidden = false;
})();
