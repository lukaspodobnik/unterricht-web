// Eine gemeinsame Werkstatt für die aufeinander aufbauenden SQL-Aufträge.
(() => {
  "use strict";
  const lab = document.querySelector("[data-sql-lab]");
  if (!lab) return;
  const workerURL = new URL("sql-lab-worker.js", document.currentScript.src);
  const config = JSON.parse(lab.querySelector("[data-lab-config]").textContent);
  const store = window.UWWorkState;
  store?.bindFields();
  const key = lab.dataset.labStorageKey || "sql-lab:state";
  let checkpoint = { version: 1, database: "", previous: null };
  let savedError = "";
  try {
    const saved = store?.get(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.version !== 1 || typeof parsed.database !== "string" || !(parsed.previous === null || typeof parsed.previous === "string")) throw new Error();
      checkpoint = parsed;
    }
  } catch { savedError = "Der gespeicherte Datenbankstand konnte nicht gelesen werden. Lade einen Arbeitsstand oder setze die Datenbank zurück."; }
  const tasks = [...lab.querySelectorAll("[data-lab-task]")];
  const undo = lab.querySelector("[data-lab-undo]");
  const reset = lab.querySelector("[data-lab-reset]");
  const status = lab.querySelector("[data-lab-status]");
  const inspector = lab.querySelector("[data-lab-tables]");
  const lastResults = new Map();
  let worker, pending, sequence = 0, ready = false, busy = false;
  function decode(text) { return Uint8Array.from(atob(text), character => character.charCodeAt(0)); }
  function encode(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(binary);
  }
  function stop() {
    worker?.terminate(); worker = undefined; ready = false;
    if (pending) { clearTimeout(pending.timer); pending.reject(new Error("Befehl abgebrochen. Der letzte gespeicherte Stand bleibt erhalten.")); pending = undefined; }
  }
  function send(data, timeout = 4000) {
    return new Promise((resolve, reject) => {
      const id = ++sequence;
      pending = { id, resolve, reject, timer: setTimeout(stop, timeout) };
      worker.postMessage({ ...data, id });
    });
  }
  async function connect() {
    if (ready) return;
    if (savedError) throw new Error(savedError);
    worker = new Worker(workerURL);
    worker.onmessage = ({ data }) => {
      if (!pending || data.id !== pending.id) return;
      const request = pending; pending = undefined; clearTimeout(request.timer);
      if (data.error) request.reject(new Error(data.error)); else request.resolve(data);
    };
    worker.onerror = event => { event.preventDefault(); stop(); };
    const reply = await send({ type: "init", database: decode(checkpoint.database), config }, 20000);
    ready = true;
    showTables(reply.tables);
  }
  function showTables(tables) {
    inspector.replaceChildren();
    if (!tables.length) { const p = document.createElement("p"); p.textContent = "Noch keine Tabellen angelegt."; inspector.append(p); }
    for (const table of tables) {
      const container = document.createElement("div"); container.className = "sql-output";
      window.UWSQLResult.show(container, table, table.name); inspector.append(container);
    }
  }
  function controls() {
    lab.querySelectorAll("[data-lab-run], [data-lab-check]").forEach(button => { button.disabled = busy || !!savedError || !window.Worker; });
    lab.querySelectorAll("[data-sql-editor]").forEach(editor => { editor.disabled = busy || !window.Worker; });
    undo.disabled = busy || checkpoint.previous === null;
    reset.disabled = busy;
    lab.querySelector("[data-lab-cancel]").hidden = !busy;
  }
  function feedback(task, message, result = "") {
    const target = task.querySelector("[data-lab-feedback]"); target.textContent = message; target.dataset.result = result;
  }
  function invalidateResults() {
    lastResults.clear();
    for (const task of tasks) {
      task.querySelector("[data-lab-output]").hidden = true;
      feedback(task, "");
    }
  }
  async function operate(task, check) {
    if (busy) return;
    busy = true; controls(); feedback(task, "Befehl wird vorbereitet …");
    try {
      await connect();
      const editor = task.querySelector("[data-sql-editor]");
      const last = lastResults.get(task);
      const reply = await send(check ? { type: "check", goal: task.dataset.labGoal,
        result: last?.sql === editor.value ? last.result : undefined } : { type: "run", sql: editor.value });
      if (reply.database) {
        checkpoint = { version: 1, database: encode(reply.database), previous: checkpoint.database };
        store?.set(key, JSON.stringify(checkpoint));
        invalidateResults();
      }
      if (reply.tables) showTables(reply.tables);
      if (reply.result) {
        lastResults.set(task, { sql: editor.value, result: reply.result });
        window.UWSQLResult.show(task.querySelector("[data-lab-output]"), reply.result);
      } else if (reply.tables && !check) {
        const output = task.querySelector("[data-lab-output]"); output.replaceChildren(); output.hidden = false;
        for (const table of reply.tables) {
          const view = document.createElement("div"); window.UWSQLResult.show(view, table, table.name); output.append(view);
        }
      }
      feedback(task, reply.feedback?.message || (reply.kind === "CREATE" ? "Tabelle angelegt." : reply.kind === "SELECT" ? "Abfrage ausgeführt." : `${reply.changed} Datensatz/Datensätze geändert.`), reply.feedback ? (reply.feedback.correct ? "correct" : "incorrect") : "");
      status.textContent = "";
    } catch (error) { stop(); feedback(task, error.message, "error"); }
    finally { busy = false; controls(); }
  }
  async function refresh() {
    busy = true; controls();
    try { await connect(); status.textContent = ""; }
    catch (error) { stop(); status.textContent = error.message; }
    finally { busy = false; controls(); }
  }
  for (const task of tasks) {
    const editor = task.querySelector("[data-sql-editor]");
    editor.disabled = !window.Worker;
    window.UWSQLHighlight?.bind(editor);
    editor.addEventListener("input", () => { lastResults.delete(task); feedback(task, ""); task.querySelector("[data-lab-output]").hidden = true; });
    editor.addEventListener("keydown", event => { if ((event.ctrlKey || event.metaKey) && event.key === "Enter") { event.preventDefault(); operate(task, false); } });
    task.querySelector("[data-lab-run]").addEventListener("click", () => operate(task, false));
    task.querySelector("[data-lab-check]")?.addEventListener("click", () => operate(task, true));
  }
  lab.querySelector("[data-lab-cancel]").addEventListener("click", stop);
  undo.addEventListener("click", () => {
    if (busy || checkpoint.previous === null) return;
    stop(); checkpoint = { version: 1, database: checkpoint.previous, previous: null };
    store?.set(key, JSON.stringify(checkpoint)); invalidateResults(); refresh();
  });
  reset.addEventListener("click", () => {
    if (busy || !window.confirm("Alle Tabellen dieser Werkstatt zurücksetzen? Deine geschriebenen SQL-Befehle bleiben erhalten.")) return;
    stop(); savedError = ""; checkpoint = { version: 1, database: "", previous: checkpoint.database || null };
    store?.set(key, JSON.stringify(checkpoint)); invalidateResults(); refresh();
  });
  window.addEventListener("pagehide", stop);
  if (window.Worker) refresh(); else { status.textContent = "Dieser Browser unterstützt die SQL-Werkstatt nicht."; controls(); }
})();
