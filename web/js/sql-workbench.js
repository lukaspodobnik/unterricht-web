// Aufgabenbedienung und Darstellung. Die SQL-Ausführung bleibt im Worker;
// Unterrichtsinhalte und erwartete Ergebnisse kommen vom Generator.
(() => {
  "use strict";

  function sqliteClient(workbench) {
    let worker, pending, ready = false, sequence = 0;
    function stop(message) {
      worker?.terminate();
      worker = undefined;
      ready = false;
      if (pending) {
        clearTimeout(pending.timer);
        pending.reject(new Error(message));
        pending = undefined;
      }
    }
    function send(data, timeout) {
      return new Promise((resolve, reject) => {
        const id = ++sequence;
        pending = { id, resolve, reject, timer: setTimeout(() => stop(
          data.type === "init" ? "Die Datenbank konnte nicht rechtzeitig geladen werden. Versuche es erneut."
            : "Die Abfrage wurde abgebrochen, weil sie zu lange dauert. Vereinfache sie und versuche es erneut."
        ), timeout) };
        worker.postMessage({ ...data, id });
      });
    }
    return {
      stop,
      async execute(data, onReady) {
        if (!worker) {
          worker = new Worker(new URL(workbench.dataset.workerUrl, document.baseURI));
          worker.onmessage = ({ data: reply }) => {
            if (!pending || pending.id !== reply.id) return;
            const request = pending;
            pending = undefined;
            clearTimeout(request.timer);
            if (reply.error) request.reject(new Error(reply.error));
            else request.resolve(reply);
          };
          worker.onerror = event => {
            event.preventDefault();
            stop("SQLite konnte nicht gestartet werden. Lade die Seite neu und versuche es erneut.");
          };
        }
        if (!ready) {
          try {
            await send({ type: "init",
              databaseURL: new URL(workbench.dataset.databaseUrl, document.baseURI).href,
              checksURL: new URL(workbench.dataset.checksUrl, document.baseURI).href
            }, 20000);
            ready = true;
          } catch (error) { stop(error.message); throw error; }
        }
        onReady();
        return send({ type: "run", ...data }, 4000);
      }
    };
  }

  function showResult(container, result) {
    container.replaceChildren();
    const heading = document.createElement("h4");
    heading.textContent = `Ergebnistabelle · ${result.values.length} ${result.values.length === 1 ? "Datensatz" : "Datensätze"}`;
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

  for (const workbench of document.querySelectorAll("[data-sql-workbench]")) {
    window.UWWorkState?.bindFields(workbench);
    const tasks = [...workbench.querySelectorAll("[data-sql-task]")];
    const select = workbench.querySelector("[data-sql-select]");
    const previous = workbench.querySelector("[data-sql-previous]");
    const next = workbench.querySelector("[data-sql-next]");
    const options = new Map([...select.options].map(option => [option.value, { option, label: option.textContent }]));
    const verified = new Map();
    const client = sqliteClient(workbench);
    let index = 0, active, operation = 0;
    function verification(task) {
      // Bei veränderten Übungsdaten oder Anforderungen gilt ein alter Haken
      // nicht mehr. Die SQL-Eingabe selbst bleibt weiterhin erhalten.
      return JSON.stringify([workbench.dataset.databaseUrl, workbench.dataset.checksUrl,
        task.dataset.requires, task.querySelector("[data-sql-editor]").value]);
    }
    function markVerified(task, correct, save = true) {
      const id = task.dataset.taskId;
      verified.set(id, correct);
      const { option, label } = options.get(id);
      option.textContent = correct ? "✓ " + label + " · korrekt" : label;
      if (save) window.UWWorkState?.set(id + ":sql-verified", correct ? verification(task) : "");
    }
    function feedback(task, message = "", kind = "") {
      const target = task.querySelector("[data-sql-feedback]");
      target.textContent = message;
      target.dataset.result = kind;
    }
    function buttons() {
      workbench.querySelectorAll("[data-sql-run], [data-sql-check]").forEach(button => {
        button.disabled = !!active || !window.Worker;
      });
      tasks.forEach(task => {
        task.querySelector("[data-sql-cancel]").hidden = task !== active;
        task.querySelector("[data-sql-output]").setAttribute("aria-busy", String(task === active));
      });
    }
    function cancel(message = "") {
      operation++;
      client.stop("Abgebrochen");
      if (active) feedback(active, message);
      active = undefined;
      buttons();
    }
    function choose(position) {
      if (active) cancel();
      index = Math.max(0, Math.min(tasks.length - 1, position));
      tasks.forEach((task, i) => { task.hidden = i !== index; });
      select.value = tasks[index].dataset.taskId;
      previous.disabled = index === 0;
      next.disabled = index === tasks.length - 1;
    }
    async function execute(task, check) {
      if (active) return;
      const editor = task.querySelector("[data-sql-editor]");
      const output = task.querySelector("[data-sql-output]");
      if (!editor.value.trim()) { feedback(task, "Schreibe zuerst eine SQL-Abfrage.", "error"); editor.focus(); return; }
      const current = ++operation;
      active = task;
      output.hidden = true;
      feedback(task, "Abfrage wird vorbereitet …");
      buttons();
      try {
        const reply = await client.execute({ sql: editor.value, check,
          taskID: task.dataset.taskId, requires: task.dataset.requires.trim().split(/\s+/).filter(Boolean)
        }, () => feedback(task, "Abfrage läuft …"));
        if (current !== operation) return;
        showResult(output, reply.result);
        if (check) markVerified(task, reply.feedback?.correct === true);
        feedback(task, reply.feedback?.message, reply.feedback ? (reply.feedback.correct ? "correct" : "incorrect") : "");
      } catch (error) {
        if (current === operation) feedback(task, error.message, "error");
      } finally {
        if (current === operation) { active = undefined; buttons(); }
      }
    }
    for (const task of tasks) {
      const editor = task.querySelector("[data-sql-editor]");
      editor.disabled = !window.Worker;
      window.UWSQLHighlight?.bind(editor);
      markVerified(task, !!editor.value.trim() && window.UWWorkState?.get(task.dataset.taskId + ":sql-verified") === verification(task), false);
      editor.addEventListener("input", () => {
        if (active === task) cancel();
        if (verified.get(task.dataset.taskId)) markVerified(task, false);
        feedback(task);
        task.querySelector("[data-sql-output]").hidden = true;
      });
      editor.addEventListener("keydown", event => {
        if ((event.ctrlKey || event.metaKey) && event.key === "Enter") { event.preventDefault(); execute(task, false); }
      });
      task.querySelector("[data-sql-run]").addEventListener("click", () => execute(task, false));
      task.querySelector("[data-sql-check]").addEventListener("click", () => execute(task, true));
      task.querySelector("[data-sql-cancel]").addEventListener("click", () => cancel("Abfrage abgebrochen."));
      if (!window.Worker) feedback(task, "Dieser Browser unterstützt die SQL-Übungen nicht. Verwende einen aktuellen Browser.", "error");
    }
    select.addEventListener("change", () => choose(tasks.findIndex(task => task.dataset.taskId === select.value)));
    previous.addEventListener("click", () => choose(index - 1));
    next.addEventListener("click", () => choose(index + 1));
    function followAnchor() {
      const position = tasks.findIndex(task => "#" + task.id === location.hash);
      if (position >= 0) choose(position);
    }
    window.addEventListener("hashchange", followAnchor);
    window.addEventListener("pagehide", () => cancel());
    workbench.querySelector("[data-sql-navigation]").hidden = false;
    workbench.dataset.ready = "";
    choose(0);
    followAnchor();
    buttons();
  }
})();
