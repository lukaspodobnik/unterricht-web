// Auswahlaufgaben prüfen feste Beispiele. Eigene SQL-Abfragen führt separat
// sql-workbench.js mit SQLite aus; dieses Werkzeug interpretiert keinen SQL-Quelltext.
(() => {
  "use strict";
  const refreshAfterRestore = [];
  // Die Präsentation steuert diese zustandslosen Darstellungen in beide Richtungen.
  const demos = new WeakMap();
  window.UWLessonDemos = demos;
  const split = (value) => value ? value.split(",").map((part) => part.trim()) : [];
  const sameSet = (actual, expected) => actual.length === expected.length && expected.every((item) => actual.includes(item));

  function sourceData(container) {
    const table = container.querySelector("[data-selection-source]");
    const headers = [...table.tHead.rows[0].cells];
    const rows = [...table.tBodies[0].rows].map((element) => ({
      element, cells: [...element.cells], values: [...element.cells].map((cell) => cell.textContent.trim())
    }));
    return { table, headers, columns: headers.map((cell) => cell.textContent.trim()), rows };
  }

  function showResult(target, columns, rows) {
    target.replaceChildren();
    if (!columns.length) return;
    const scroller = document.createElement("div");
    scroller.className = "table-scroll work-table";
    scroller.tabIndex = 0;
    scroller.setAttribute("role", "region");
    scroller.setAttribute("aria-label", "Ergebnistabelle");
    const table = document.createElement("table");
    const heading = table.createTHead().insertRow();
    for (const column of columns) {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = column;
      heading.append(th);
    }
    const body = table.createTBody();
    for (const values of rows) {
      const row = body.insertRow();
      for (const value of values) row.insertCell().textContent = value;
    }
    scroller.append(table);
    target.append(scroller);
  }

  function checkbox(cell, caption, key, visibleCaption) {
    const label = document.createElement("label");
    label.className = "table-choice";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.dataset.answer = key;
    input.setAttribute("aria-label", caption);
    label.append(input);
    if (visibleCaption) label.append(document.createTextNode(visibleCaption));
    cell.replaceChildren(label);
    return input;
  }

  for (const task of document.querySelectorAll("[data-result-task]")) {
    const source = sourceData(task);
    const id = task.dataset.taskId;
    const filterRows = task.dataset.selectRows !== "false";
    const expectedColumns = split(task.dataset.columns);
    const expectedRows = filterRows ? split(task.dataset.rows) : source.rows.map((row) => row.values[0]);
    const columnInputs = source.headers.map((cell, index) => checkbox(cell,
      `Spalte ${source.columns[index]}`, `${id}:column:${source.columns[index]}`, source.columns[index]));
    const rowInputs = filterRows ? source.rows.map((row) => {
      const cell = document.createElement("td");
      cell.className = "row-choice";
      row.element.prepend(cell);
      return checkbox(cell, `Datensatz ${row.values[0]}`, `${id}:row:${row.values[0]}`);
    }) : [];
    if (filterRows) {
      const heading = document.createElement("th");
      heading.scope = "col";
      heading.className = "row-choice";
      const caption = document.createElement("span");
      caption.className = "sr-only";
      caption.textContent = "Zeile auswählen";
      heading.append(caption);
      source.table.tHead.rows[0].prepend(heading);
    }
    const feedback = task.querySelector("[data-feedback]");
    const selected = () => ({
      columns: source.columns.filter((_, index) => columnInputs[index].checked),
      rows: source.rows.filter((_, index) => !filterRows || rowInputs[index].checked)
    });
    function update() {
      const selection = selected();
      source.headers.forEach((cell, i) => cell.classList.toggle("picked-column", columnInputs[i].checked));
      source.rows.forEach((row) => {
        const picked = selection.rows.includes(row);
        row.element.classList.toggle("picked-row", filterRows && picked);
        row.cells.forEach((cell, i) => cell.classList.toggle("picked-cell", picked && columnInputs[i].checked));
      });
      const indices = selection.columns.map((name) => source.columns.indexOf(name));
      showResult(task.querySelector("[data-selection-output]"), selection.columns,
        selection.rows.map((row) => indices.map((i) => row.values[i])));
      feedback.textContent = "";
      delete feedback.dataset.result;
    }
    task.addEventListener("input", update);
    const check = task.querySelector("[data-check]");
    check.disabled = false;
    check.addEventListener("click", () => {
      const selection = selected();
      const columnsCorrect = sameSet(selection.columns, expectedColumns);
      const rowsCorrect = sameSet(selection.rows.map((row) => row.values[0]), expectedRows);
      const correct = columnsCorrect && rowsCorrect;
      feedback.dataset.result = correct ? "correct" : "retry";
      feedback.textContent = !filterRows
        ? columnsCorrect ? "Die Auswahl der Spalten stimmt." : "Die Auswahl der Spalten stimmt noch nicht."
        : correct ? "Deine Ergebnistabelle stimmt."
        : !columnsCorrect && !rowsCorrect ? "Die Auswahl der Zeilen und Spalten stimmt noch nicht."
        : !columnsCorrect ? "Die Auswahl der Spalten stimmt noch nicht."
        : "Die Auswahl der Zeilen stimmt noch nicht.";
    });
    refreshAfterRestore.push(update);
  }

  for (const demo of document.querySelectorAll("[data-query-demo]")) {
    const source = sourceData(demo);
    const expectedColumns = split(demo.dataset.columns);
    const expectedRows = demo.dataset.selectRows === "false" ? source.rows.map((row) => row.values[0]) : split(demo.dataset.rows);
    const filtering = demo.dataset.selectRows !== "false";
    const stagedInput = demo.hasAttribute("data-query-intro");
    const input = demo.querySelector("[data-query-input]");
    const steps = stagedInput ? [{ kind: "source" }, { kind: "FROM" }] : [{ kind: "FROM" }];
    if (filtering) source.rows.forEach((_, index) => steps.push({ kind: "WHERE", index }));
    source.columns.forEach((_, index) => steps.push({ kind: "SELECT", index }));
    steps.push({ kind: "result" });
    const target = demo.querySelector("[data-selection-output]");
    function draw(position) {
      const step = steps[position - 1];
      const rowStage = step?.kind === "WHERE";
      const columnStage = step?.kind === "SELECT";
      const finished = step?.kind === "result";
      demo.dataset.sourceVisible = String(!stagedInput || position > 0);
      demo.dataset.resultVisible = String(finished);
      if (input) {
        input.inert = position === 0;
        input.setAttribute("aria-hidden", String(position === 0));
      }
      source.table.classList.toggle("source-active", step?.kind === "FROM");
      source.headers.forEach((cell, index) => {
        cell.classList.toggle("demo-focus", columnStage && index === step.index);
        cell.classList.toggle("picked-column", (finished || columnStage && index <= step.index) && expectedColumns.includes(source.columns[index]));
      });
      source.rows.forEach((row, rowIndex) => {
        const included = expectedRows.includes(row.values[0]);
        const tested = finished || columnStage || rowStage && rowIndex <= step.index;
        row.element.classList.toggle("demo-row-focus", rowStage && rowIndex === step.index);
        row.element.classList.toggle("demo-kept", filtering && tested && included);
        row.element.classList.toggle("demo-excluded", tested && !included);
        row.cells.forEach((cell, columnIndex) => {
          cell.classList.toggle("picked-cell", included && (finished || columnStage && columnIndex <= step.index) && expectedColumns.includes(source.columns[columnIndex]));
          cell.classList.toggle("demo-focus", columnStage && columnIndex === step.index);
        });
      });
      for (const clause of demo.querySelectorAll("[data-clause]")) clause.classList.toggle("clause-active", clause.dataset.clause === step?.kind);
      if (finished) {
        const indices = expectedColumns.map((name) => source.columns.indexOf(name));
        showResult(target, expectedColumns, source.rows.filter((row) => expectedRows.includes(row.values[0])).map((row) => indices.map((i) => row.values[i])));
      } else target.replaceChildren();
      demo.querySelector("[data-demo-status]").textContent = step ? finished ? "Ergebnis" : step.kind === "source" ? "Ausgangstabelle" : step.kind : "";
      if (columnStage) {
        const scroll = source.table.parentElement;
        const cell = source.headers[step.index];
        scroll.scrollLeft = Math.max(0, cell.offsetLeft - scroll.clientWidth / 2 + cell.clientWidth / 2);
      } else source.table.parentElement.scrollLeft = 0;
    }
    demos.set(demo, { length: steps.length, render: draw });
    draw(0);
  }

  for (const demo of document.querySelectorAll("[data-term-demo]")) {
    const labels = [...demo.querySelectorAll("[data-term]")];
    const table = demo.querySelector("table");
    function draw(position) {
      const term = ["", "row", "column", "cell"][position] || "";
      labels.forEach((label) => {
        const active = label.dataset.term === term;
        label.classList.toggle("term-active", active);
        if (active) label.setAttribute("aria-current", "true");
        else label.removeAttribute("aria-current");
      });
      [...table.rows].forEach((row, rowIndex) => [...row.cells].forEach((cell, columnIndex) => {
        cell.classList.toggle("picked-cell", term === "row" && rowIndex === 3 || term === "column" && columnIndex === 2 || term === "cell" && rowIndex === 1 && columnIndex === 2);
      }));
    }
    demos.set(demo, { length: 3, render: draw });
    draw(0);
  }

  window.UWWorkState?.bindFields();
  refreshAfterRestore.forEach((refresh) => refresh());
})();
