// SQLite läuft außerhalb des UI-Threads. Der Hauptthread kann diesen Worker
// bei Zeitüberschreitung beenden und beim nächsten Versuch frisch starten.
(() => {
  "use strict";
  if (typeof module !== "undefined" && module.exports) {
    module.exports = require("./sql-runtime.js");
    return;
  }
  importScripts("sql-runtime.js");
  const { runSQL, compareResults, errorMessage } = self.UWSQL;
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
