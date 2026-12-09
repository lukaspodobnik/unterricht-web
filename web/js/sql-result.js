// Gemeinsame, textbasierte Ergebnisdarstellung ohne HTML aus Schülerantworten.
(() => {
  "use strict";
  function showResult(container, result, title = "Ergebnistabelle") {
    container.replaceChildren();
    const heading = document.createElement("h4");
    heading.textContent = `${title} · ${result.values.length} ${result.values.length === 1 ? "Datensatz" : "Datensätze"}`;
    const scroll = document.createElement("div");
    scroll.className = "table-scroll";
    scroll.tabIndex = 0;
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", "Ergebnistabelle");
    const table = document.createElement("table");
    const header = table.createTHead().insertRow();
    for (const name of result.columns) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = name;
      header.append(cell);
    }
    const body = table.createTBody();
    for (const values of result.values) {
      const row = body.insertRow();
      for (const value of values) {
        const cell = row.insertCell();
        cell.textContent = value === null ? "NULL" : String(value);
        if (value === null) cell.className = "sql-null";
      }
    }
    scroll.append(table);
    container.append(heading, scroll);
    container.hidden = false;
  }

  window.UWSQLResult = { show: showResult };
})();
