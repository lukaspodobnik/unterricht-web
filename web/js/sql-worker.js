// SQLite läuft außerhalb des UI-Threads. Der Hauptthread kann diesen Worker
// bei Zeitüberschreitung beenden und beim nächsten Versuch frisch starten.
(() => {
  "use strict";
  function tokens(sql) {
    const bare = sql.replace(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"|`(?:``|[^`])*`|\[[^\]]*\]/g, " ");
    return bare.toUpperCase().match(/[A-Z_][A-Z_0-9]*|[^\s]/g) || [];
  }
  function runSQL(db, sql) {
    if (typeof sql !== "string" || !sql.trim()) throw new Error("Schreibe zuerst eine SQL-Abfrage.");
    if (sql.length > 20000) throw new Error("Die Abfrage ist zu lang.");
    const parts = tokens(sql);
    if (parts[0] !== "SELECT") throw new Error("Verwende hier eine SELECT-Abfrage.");
    const statements = db.iterateStatements(sql);
    try {
      const first = statements.next();
      if (first.done) throw new Error("Schreibe zuerst eine SQL-Abfrage.");
      const remaining = statements.getRemainingSQL().replace(/--[^\n]*|\/\*[\s\S]*?\*\//g, "");
      if (remaining.replace(/[;\s]/g, "")) {
        throw new Error("Führe jeweils nur eine Abfrage aus.");
      }
      const stmt = first.value;
      const columns = stmt.getColumnNames();
      if (columns.length > 32) throw new Error("Wähle höchstens 32 Ergebnisspalten.");
      const values = [];
      while (stmt.step()) {
        if (values.length >= 1000) throw new Error("Das Ergebnis ist zu groß. Grenze die Auswahl ein.");
        const row = stmt.get();
        if (row.some(value => value instanceof Uint8Array || typeof value === "string" && value.length > 10000)) {
          throw new Error("Das Ergebnis enthält zu große oder nicht darstellbare Werte.");
        }
        values.push(row);
      }
      return { columns, values, tokens: parts };
    } finally { statements.return(); }
  }
  // Zeilenreihenfolge ist ohne ORDER BY nicht festgelegt. Eine Multimenge
  // erhält doppelte Zeilen; DISTINCT darf keine fehlenden Duplikate kaschieren.
  function compareResults(expected, actual) {
    const names = actual.columns.map(name => name.toLowerCase());
    const wanted = expected.columns.map(name => name.toLowerCase());
    if (names.length !== wanted.length || new Set(names).size !== names.length || wanted.some(name => !names.includes(name))) {
      return { correct: false, message: "Prüfe die ausgewählten Spalten: Gefragt sind " + expected.columns.join(", ") + "." };
    }
    const indices = wanted.map(name => names.indexOf(name));
    const counts = new Map();
    expected.values.forEach(row => { const key = JSON.stringify(row); counts.set(key, (counts.get(key) || 0) + 1); });
    let extra = 0;
    actual.values.forEach(row => {
      const key = JSON.stringify(indices.map(index => row[index]));
      if (counts.get(key) > 0) counts.set(key, counts.get(key) - 1);
      else extra++;
    });
    const missing = [...counts.values()].reduce((sum, n) => sum + n, 0);
    if (!missing && !extra) {
      // Sortieraufgaben geben eine eindeutige Reihenfolge vor, bei gleichen
      // Werten nötigenfalls mit einem zweiten Sortierkriterium.
      if (expected.ordered && expected.values.some((row, i) =>
        JSON.stringify(row) !== JSON.stringify(indices.map(index => actual.values[i][index])))) {
        return { correct: false, message: "Die Datensätze stimmen. Prüfe noch ihre Reihenfolge mit ORDER BY." };
      }
      return { correct: true, message: "Die Ergebnistabelle stimmt." };
    }
    if (expected.values.length !== actual.values.length) {
      return { correct: false, message: `Dein Ergebnis enthält ${actual.values.length} statt ${expected.values.length} Datensätze. Prüfe die Bedingungen.` };
    }
    return { correct: false, message: "Die Anzahl der Datensätze stimmt, aber ihre Inhalte unterscheiden sich. Prüfe die Bedingungen und gegebenenfalls die Berechnung." };
  }
  function errorMessage(error) {
    const message = error.message || String(error);
    if (message.startsWith("no such column: ")) return "Unbekannte Spalte: " + message.slice(16);
    if (message.startsWith("no such table: ")) return "Unbekannte Tabelle: " + message.slice(15);
    if (message === "incomplete input") return "Die SQL-Abfrage ist noch unvollständig.";
    const syntax = message.match(/^near (.+): syntax error$/);
    if (syntax) return "Syntaxfehler in der Nähe von " + syntax[1] + ".";
    return message;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { tokens, runSQL, compareResults, errorMessage };
    return;
  }
  importScripts("../vendor/sql.js-1.17.0/sql-wasm.js");
  let db, checks;
  self.onmessage = async ({ data }) => {
    try {
      if (data.type === "init") {
        const [SQL, database, answers] = await Promise.all([
          initSqlJs({ locateFile: name => new URL("../vendor/sql.js-1.17.0/" + name, self.location.href).href, useOldExtensionFunctions: false }),
          fetch(data.databaseURL).then(response => { if (!response.ok) throw new Error("Die Übungsdatenbank konnte nicht geladen werden."); return response.arrayBuffer(); }),
          fetch(data.checksURL).then(response => { if (!response.ok) throw new Error("Die Ergebnisprüfung konnte nicht geladen werden."); return response.json(); })
        ]);
        db = new SQL.Database(new Uint8Array(database));
        db.run("PRAGMA query_only=ON");
        checks = answers;
        self.postMessage({ id: data.id, ready: true });
        return;
      }
      if (!db) throw new Error("Die Übungsdatenbank ist noch nicht bereit.");
      const result = runSQL(db, data.sql);
      let feedback;
      if (data.check) {
        if (!Object.hasOwn(checks, data.taskID)) throw new Error("Für diese Aufgabe fehlt die Ergebnisprüfung.");
        feedback = compareResults(checks[data.taskID], result);
        const missing = (data.requires || []).filter(token => !result.tokens.includes(token));
        if (feedback.correct && missing.length) {
          feedback = { correct: false, message: "Das Ergebnis stimmt. Verwende wie im Auftrag beschrieben noch: " + missing.map(token => token === "(" ? "Klammern" : token).join(", ") + "." };
        }
      }
      delete result.tokens;
      self.postMessage({ id: data.id, result, feedback });
    } catch (error) {
      self.postMessage({ id: data.id, error: errorMessage(error) });
    }
  };
})();
