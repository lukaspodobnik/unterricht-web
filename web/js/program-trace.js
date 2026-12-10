// Schrittweise Darstellung fester Autorenbeispiele. Führt keinen Schülercode aus.
// Die kleinen Schrittgraphen stehen beim jeweiligen Beispiel im Inhaltsdokument.
(() => {
  "use strict";

  function valueOf(operand, values, start) {
    if (operand && typeof operand === "object") {
      if (operand.start) return start;
      if (!Object.hasOwn(values, operand.ref)) throw new Error(`Variable fehlt: ${operand.ref}`);
      return values[operand.ref];
    }
    return operand;
  }

  function createTrace(program, start = program.starts?.[0]?.value) {
    const values = {};
    const output = [];
    const trace = [{ id: null, values: {}, output: [] }];
    const indices = new Map(program.steps.map((step, index) => [step.id, index]));
    if (indices.size !== program.steps.length) throw new Error("Doppelte Schritt-ID");
    let position = 0;
    while (position < program.steps.length) {
      if (trace.length > 200) throw new Error("Beispiel endet nicht innerhalb von 200 Schritten");
      const step = program.steps[position];
      for (const name of step.release || []) delete values[name];
      let next = step.next;
      let result;
      switch (step.kind) {
        case "set": values[step.name] = valueOf(step.value, values, start); break;
        case "add": values[step.name] += valueOf(step.value, values, start); break;
        case "print": output.push(String(valueOf(step.value, values, start))); break;
        case "condition": {
          const left = valueOf(step.left, values, start);
          const right = valueOf(step.right, values, start);
          switch (step.operator) {
            case ">": result = left > right; break;
            case ">=": result = left >= right; break;
            case "<": result = left < right; break;
            case "<=": result = left <= right; break;
            default: throw new Error(`Unbekannter Vergleich: ${step.operator}`);
          }
          next = result ? step.yes : step.no;
          break;
        }
        default: throw new Error(`Unbekannter Schritt: ${step.kind}`);
      }
      trace.push({ id: step.id, values: { ...values }, output: [...output], result });
      if (next === "end") break;
      if (next && !indices.has(next)) throw new Error(`Sprungziel fehlt: ${next}`);
      position = next ? indices.get(next) : position + 1;
    }
    return trace;
  }

  // Node-Tests verwenden denselben Ablauf wie die Browserdarstellung.
  if (typeof module !== "undefined" && module.exports) module.exports = { createTrace };
  if (typeof document === "undefined") return;
  const controllers = new WeakMap();
  window.UWProgramTraces = { get: root => controllers.get(root) };

  function mount(root) {
    const program = JSON.parse(root.querySelector("[data-trace-program]").textContent);
    const next = root.querySelector("[data-trace-next]");
    const back = root.querySelector("[data-trace-back]");
    const reset = root.querySelector("[data-trace-reset]");
    const counter = root.querySelector("[data-trace-counter]");
    const variableList = root.querySelector("[data-trace-variables]");
    const output = root.querySelector("[data-trace-output]");
    const condition = root.querySelector("[data-trace-condition]");
    let start = program.starts?.[0]?.value;
    let steps = createTrace(program, start);
    let index = 0;

    const cells = new Map();
    for (const name of program.variables) {
      const row = document.createElement("div");
      const term = document.createElement("dt");
      const code = document.createElement("code");
      code.textContent = name;
      term.append(code);
      const value = document.createElement("dd");
      row.append(term, value);
      variableList.append(row);
      cells.set(name, value);
    }
    if (!program.variables.length) variableList.textContent = "Dieses Beispiel verwendet noch keine Variablen.";
    // Attributwerte können zusätzlich direkt in Objektdiagrammen stehen.
    for (const cell of root.querySelectorAll("[data-trace-value]")) {
      cells.set(cell.dataset.traceValue, cell);
    }

    function render() {
      const current = steps[index];
      const previous = steps[Math.max(0, index - 1)];
      for (const item of root.querySelectorAll("[data-trace-id]")) {
        const active = item.dataset.traceId.split(" ").includes(current.id);
        item.classList.toggle("trace-active", active);
        if (active) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      }
      for (const branch of root.querySelectorAll("[data-trace-branch]")) {
        branch.classList.toggle("trace-branch-active", current.id === branch.dataset.forStep &&
          String(current.result) === branch.dataset.traceBranch);
      }
      for (const [name, cell] of cells) {
        const present = Object.hasOwn(current.values, name);
        cell.textContent = present ? String(current.values[name]) : "—";
        cell.classList.toggle("trace-value-changed", present && current.values[name] !== previous.values[name]);
        cell.title = present ? "Aktueller Wert" : "Variable an dieser Stelle nicht verfügbar";
      }
      for (const item of root.querySelectorAll("[data-trace-present]")) {
        item.hidden = !Object.hasOwn(current.values, item.dataset.tracePresent);
      }
      for (const item of root.querySelectorAll("[data-trace-absent]")) {
        item.hidden = Object.hasOwn(current.values, item.dataset.traceAbsent);
      }
      if (output) output.textContent = current.output.length ? current.output.join("\n") : "—";
      if (condition) {
        const step = program.steps.find(step => step.id === current.id);
        condition.textContent = step?.kind === "condition"
          ? `${valueOf(step.left, current.values, start)} ${step.operator} ${valueOf(step.right, current.values, start)} → ${current.result ? "wahr" : "falsch"}`
          : "—";
      }
      if (counter) counter.textContent = `Schritt ${index} von ${steps.length - 1}`;
      if (next) next.disabled = index === steps.length - 1;
      if (back) back.disabled = index === 0;
      if (reset) reset.disabled = index === 0;
    }

    if (program.starts) {
      const label = root.querySelector("[data-trace-choice]");
      const select = label.querySelector("select");
      for (const choice of program.starts) {
        const option = document.createElement("option");
        option.value = String(choice.value);
        option.textContent = choice.label;
        select.append(option);
      }
      select.addEventListener("change", () => {
        start = Number(select.value);
        steps = createTrace(program, start);
        index = 0;
        root.querySelectorAll("[data-trace-start]").forEach((item) => { item.textContent = String(start); });
        render();
        root.dispatchEvent(new CustomEvent("programtracechange", { bubbles: true }));
      });
      label.hidden = false;
      root.querySelectorAll("[data-trace-start]").forEach(item => { item.textContent = String(start); });
    }
    next?.addEventListener("click", () => { if (index < steps.length - 1) index++; render(); });
    back?.addEventListener("click", () => { if (index > 0) index--; render(); });
    reset?.addEventListener("click", () => { index = 0; render(); });
    root.querySelectorAll(".trace-controls, .trace-feedback").forEach(item => { item.hidden = false; });
    render();
    return {
      get length() { return steps.length - 1; },
      render(step) { index = Math.max(0, Math.min(step, steps.length - 1)); render(); }
    };
  }
  document.querySelectorAll("[data-program-trace]").forEach((root) => {
    try { controllers.set(root, mount(root)); }
    catch (error) {
      // Code und Struktogramm bleiben auch bei einem Darstellungsfehler lesbar.
      root.querySelectorAll(".trace-controls, .trace-feedback, [data-trace-choice]").forEach((item) => { item.hidden = true; });
      console.error("Programmablauf konnte nicht geladen werden", error);
    }
  });
})();
