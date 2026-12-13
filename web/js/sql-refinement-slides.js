// SQLite liefert die Beispiele und Ergebnisse. Die Foliensteuerung blendet die
// Schritte ein; hier werden nur die zugehörigen Tabellenstellen gekennzeichnet.
(() => {
  "use strict";
  function columnIndex(table, name) {
    return [...table.tHead.rows[0].cells].findIndex(cell => cell.textContent === name);
  }

  for (const slide of document.querySelectorAll("[data-filter-column]")) {
    const source = slide.querySelector(".deck-source table");
    const result = slide.querySelector(".query-output-step table");
    // In diesen Ausschnitten identifiziert der Titel jede Zeitschrift bzw. jedes Buch.
    const selected = new Set([...result.tBodies[0].rows].map(row => row.cells[0].textContent));
    const key = columnIndex(source, "Titel");
    const focus = columnIndex(source, slide.dataset.filterColumn);
    const letters = slide.dataset.matchLetters;
    for (const row of source.tBodies[0].rows) {
      if (!selected.has(row.cells[key].textContent)) continue;
      const cell = row.cells[focus];
      cell.classList.add("filter-hit");
      if (letters) {
        const value = cell.textContent;
        const start = value.indexOf(letters);
        if (start >= 0) {
          const mark = document.createElement("mark");
          mark.textContent = letters;
          cell.replaceChildren(value.slice(0, start), mark, value.slice(start + letters.length));
        }
      }
      stepMarker(cell, "filter-marker", 1);
    }
  }

  // Die gemeinsame Foliensteuerung liest diese Klickschritte nach dem Aufbau ein.
  // Nur die ausgewählten Spalten werden verglichen. Das Endergebnis kommt aus SQLite.
  function stepMarker(parent, kind, step, hideAt) {
    const marker = document.createElement("span");
    marker.className = kind;
    marker.setAttribute("aria-hidden", "true");
    marker.dataset.reveal = step;
    if (hideAt !== undefined) marker.dataset.hideAt = hideAt;
    parent.append(marker);
  }

  for (const walk of document.querySelectorAll("[data-distinct-walk]")) {
    let step = 0;
    let previousPass;
    for (const pass of walk.querySelectorAll(".distinct-pass")) {
      pass.querySelector(".query-step").dataset.reveal = step;
      if (previousPass) {
        previousPass.querySelector(".query-step").dataset.hideAt = step;
        stepMarker(walk, "query-change-step", step, step + 1);
        step++;
        previousPass.querySelector(".distinct-result-step").dataset.hideAt = step;
      }
      pass.querySelector(".distinct-result-step").dataset.reveal = step;
      const candidates = pass.querySelector(".distinct-candidates");
      candidates.dataset.reveal = step;
      const groups = new Map();
      for (const row of candidates.querySelectorAll("tbody tr")) {
        const tuple = JSON.stringify(Array.from(row.cells, cell => cell.textContent));
        if (!groups.has(tuple)) groups.set(tuple, []);
        groups.get(tuple).push(row);
      }
      for (const rows of groups.values()) {
        if (rows.length === 1) continue;
        const highlight = ++step;
        const strike = ++step;
        rows.forEach(row => stepMarker(row.cells[0], "distinct-equal", highlight, strike + 1));
        rows.slice(1).forEach(row => stepMarker(row.cells[0], "distinct-repeat", strike));
      }
      candidates.dataset.hideAt = ++step;
      pass.querySelector(".distinct-output").dataset.reveal = step;
      previousPass = pass;
      step++;
    }
  }

  for (const example of document.querySelectorAll("[data-sort-example]")) {
    const original = [...example.querySelectorAll(".sort-results > :first-child tbody tr")];
    const sorted = [...example.querySelectorAll(".sort-results > :last-child tbody tr")];
    const positions = new Map(original.map((row, i) => [row.cells[0].textContent, i]));
    sorted.forEach((row, i) => {
      const sourceIndex = positions.get(row.cells[0].textContent);
      const offset = sourceIndex - i;
      row.style.setProperty("--from-position", offset * 100 + "%");
      original[sourceIndex].style.setProperty("--to-position", -offset * 100 + "%");
    });
  }

  for (const cell of document.querySelectorAll(".null-examples tbody td:last-child")) {
    if (cell.textContent === "0") cell.classList.add("loan-zero");
    if (cell.querySelector(".sql-null")) cell.classList.add("loan-missing");
  }
})();
