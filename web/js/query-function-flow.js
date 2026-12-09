// Der Ablauf zeigt schrittweise die Bedeutung der Abfrage, keinen SQLite-Ausführungsplan.
(() => {
  "use strict";
  function frame(step, rowCount, columns, matchingRows, selectedColumns) {
    const length = 6 + rowCount + columns.length;
    step = Math.max(0, Math.min(step, length));
    const testedRows = Math.max(0, Math.min(rowCount, step - 5));
    const testedColumns = Math.max(0, Math.min(columns.length, step - 5 - rowCount));
    const phase = step === length ? "result" : step > 5 + rowCount ? "SELECT" : step > 5 ? "WHERE" : step === 5 ? "FROM" : "intro";
    return {
      step, length, phase, testedRows, testedColumns,
      row: phase === "WHERE" ? testedRows - 1 : -1,
      column: phase === "SELECT" ? testedColumns - 1 : -1,
      rows: matchingRows.filter(index => index < testedRows),
      columns: columns.filter((name, index) => index >= testedColumns || selectedColumns.includes(name))
    };
  }
  if (typeof module !== "undefined" && module.exports) { module.exports = { frame }; return; }
  const demos = new WeakMap();
  window.UWFunctionFlows = demos;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  for (const flow of document.querySelectorAll("[data-function-flow]")) {
    const source = flow.querySelector("[data-flow-source]");
    const headers = [...source.querySelectorAll("[data-flow-column]")];
    const columns = headers.map(cell => cell.textContent.trim());
    const rows = [...source.querySelectorAll("[data-flow-row]")];
    const matches = flow.dataset.flowMatches.trim().split(/\s+/);
    const selected = flow.dataset.flowColumns.split(",");
    const matchingRows = rows.flatMap((row, i) => matches.includes(row.dataset.flowRow) ? [i] : []);
    const output = flow.querySelector("[data-flow-output]");
    const table = document.createElement("table");
    table.setAttribute("aria-label", "Tabelle im Aufbau");
    const head = table.createTHead().insertRow();
    columns.forEach(name => { const th = document.createElement("th"); th.scope = "col"; th.textContent = name; head.append(th); });
    const body = table.createTBody();
    const resultRows = new Map();
    for (const i of matchingRows) {
      const tr = body.insertRow();
      columns.forEach((_, j) => { tr.insertCell().textContent = rows[i].cells[j].textContent; });
      resultRows.set(i, tr);
    }
    output.append(table);
    let previous = -1;
    let animations = [];
    const visible = (element, show) => {
      element.classList.toggle("flow-pending", !show);
      element.inert = !show;
      if (show) element.removeAttribute("aria-hidden"); else element.setAttribute("aria-hidden", "true");
    };
    function draw(step) {
      const state = frame(step, rows.length, columns, matchingRows, selected);
      animations.forEach(animation => animation.cancel()); animations = [];
      const oldPositions = new Map([...table.querySelectorAll("th, td")].filter(cell => !cell.hidden).map(cell => [cell, cell.getBoundingClientRect()]));
      flow.dataset.phase = state.phase;
      flow.dataset.step = state.step;
      flow.querySelectorAll('[data-flow-part="input"]').forEach(part => visible(part, step >= 1));
      flow.querySelectorAll('[data-flow-part="output"]').forEach(part => visible(part, step >= 2));
      visible(flow.querySelector("[data-flow-abstract-input]"), step < 3);
      visible(flow.querySelector("[data-flow-concrete]"), step >= 3);
      visible(flow.querySelector("[data-flow-name]"), step >= 3);
      visible(flow.querySelector("[data-flow-abstract-function]"), step < 4);
      visible(flow.querySelector("[data-flow-sql]"), step >= 4);
      visible(flow.querySelector("[data-flow-sql-label]"), step >= 4);
      visible(flow.querySelector("[data-flow-abstract-output]"), step < 5);
      visible(output, step >= 5);
      flow.querySelector(".flow-source-surface").classList.toggle("flow-has-table", step >= 3);
      flow.querySelector(".flow-output-surface").classList.toggle("flow-has-table", step >= 5);
      source.classList.toggle("flow-table-active", state.phase === "FROM");
      flow.querySelectorAll("[data-flow-clause]").forEach(clause => clause.classList.toggle("flow-clause-active", clause.dataset.flowClause === state.phase));
      headers.forEach((cell, j) => {
        cell.classList.toggle("flow-column-current", j === state.column);
        cell.classList.toggle("flow-column-kept", j < state.testedColumns && selected.includes(columns[j]));
      });
      rows.forEach((row, i) => {
        const matched = matchingRows.includes(i);
        row.classList.toggle("flow-row-current", i === state.row);
        row.classList.toggle("flow-row-kept", state.phase === "WHERE" && i < state.testedRows && matched);
        row.classList.toggle("flow-row-excluded", i < state.testedRows && !matched);
        columns.forEach((name, j) => {
          row.cells[j].classList.toggle("flow-column-current", j === state.column);
          row.cells[j].classList.toggle("flow-column-kept", i < state.testedRows && matched && j < state.testedColumns && selected.includes(name));
        });
      });
      [...head.cells].forEach((cell, j) => { cell.hidden = !state.columns.includes(columns[j]); });
      for (const [i, row] of resultRows) {
        const wasHidden = row.hidden;
        row.hidden = !state.rows.includes(i);
        [...row.cells].forEach((cell, j) => { cell.hidden = !state.columns.includes(columns[j]); });
        if (!reducedMotion.matches && previous >= 0 && step === previous + 1 && wasHidden && !row.hidden) {
          animations.push(row.animate([{ opacity: 0, transform: "translateY(-12px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 550, easing: "cubic-bezier(.2,.7,.2,1)" }));
        }
      }
      if (!reducedMotion.matches && previous >= 0 && Math.abs(step - previous) === 1 && state.testedColumns > 0) {
        for (const [cell, before] of oldPositions) {
          if (cell.hidden) continue;
          const offset = before.left - cell.getBoundingClientRect().left;
          if (Math.abs(offset) > 1) animations.push(cell.animate([{ transform: `translateX(${offset}px)` }, { transform: "translateX(0)" }], { duration: 450, easing: "ease-out" }));
        }
      }
      table.setAttribute("aria-label", state.phase === "result" ? "Ergebnistabelle" : "Tabelle im Aufbau");
      flow.querySelector("[data-flow-status]").textContent = state.phase === "WHERE" ? `Zeile ${state.row + 1}: ${matchingRows.includes(state.row) ? "übernommen" : "nicht übernommen"}.` : state.phase === "SELECT" ? `Spalte ${columns[state.column]}: ${selected.includes(columns[state.column]) ? "behalten" : "entfernt"}.` : state.phase === "result" ? "Die Ergebnistabelle ist vollständig." : "";
      previous = step;
    }
    demos.set(flow, { length: 6 + rows.length + columns.length, render: draw });
    draw(0);
    flow.classList.add("flow-ready");
  }
})();
