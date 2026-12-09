// Veränderbare Unterrichtsdatenbanken. SQL und Schülerzustand bleiben im Browser.
(() => {
  "use strict";
  const runtime = typeof module !== "undefined" && module.exports ? require("./sql-runtime.js") : self.UWSQL;
  function lex(sql) {
    return [...sql.matchAll(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"|`(?:``|[^`])*`|\[[^\]]*\]|[\p{L}_][\p{L}\p{N}_]*|[^\s]/gu)]
      .filter(match => !match[0].startsWith("--") && !match[0].startsWith("/*"))
      .map(match => ({ text: match[0], word: match[0].toUpperCase(), end: match.index + match[0].length }));
  }
  function prepare(sql) {
    if (typeof sql !== "string" || !sql.trim()) throw new Error("Schreibe zuerst einen SQL-Befehl.");
    if (sql.length > 20000) throw new Error("Der Befehl ist zu lang.");
    const parts = lex(sql);
    if (parts.at(-1)?.text === ";") parts.pop();
    if (!parts.length || parts.some(part => part.text === ";")) throw new Error("Führe jeweils einen SQL-Befehl aus.");
    const kind = parts[0].word;
    if (!["CREATE", "INSERT", "UPDATE", "SELECT"].includes(kind)) throw new Error("Verwende CREATE TABLE, INSERT INTO, UPDATE oder SELECT.");
    if (kind !== "CREATE") return { sql, kind };
    // Nur die in dieser Einheit benötigte CREATE-TABLE-Grammatik ergänzen.
    // Literale, Kommentare und zitierte Namen werden als ganze Tokens gelesen.
    const identifier = token => token && (/^[\p{L}_][\p{L}\p{N}_]*$/u.test(token.text) || /^(?:"|`|\[)/.test(token.text));
    const invalid = () => { throw new Error("Gib bei CREATE TABLE für jede Spalte TEXT oder INTEGER an. Ergänze bei Bedarf PRIMARY KEY und NOT NULL."); };
    if (parts[1]?.word !== "TABLE" || !identifier(parts[2]) || parts[3]?.text !== "(") invalid();
    let i = 4, columns = 0;
    while (i < parts.length) {
      if (!identifier(parts[i++]) || !["TEXT", "INTEGER"].includes(parts[i++]?.word)) invalid();
      columns++;
      while (["PRIMARY", "NOT"].includes(parts[i]?.word)) {
        const word = parts[i++].word;
        if (parts[i++]?.word !== (word === "PRIMARY" ? "KEY" : "NULL")) invalid();
      }
      if (parts[i]?.text === ",") { i++; continue; }
      if (parts[i]?.text !== ")") invalid();
      const closing = parts[i++];
      if (parts[i]?.word === "STRICT") i++;
      if (i !== parts.length || columns > 16) invalid();
      return { kind, sql: sql.slice(0, closing.end) + " STRICT;" };
    }
    invalid();
  }
  const quoted = name => '"' + name.replaceAll('"', '""') + '"';
  function inspect(db) {
    const names = db.exec("SELECT name FROM sqlite_schema WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")[0]?.values.flat() || [];
    if (names.length > 10) throw new Error("Für diese Werkstatt sind höchstens zehn Tabellen vorgesehen.");
    return names.map(name => ({ name, ...runtime.runSQL(db, "SELECT * FROM " + quoted(name)) }));
  }
  function execute(db, sql) {
    const command = prepare(sql);
    if (command.kind === "SELECT") return { kind: command.kind, result: runtime.runSQL(db, command.sql), tables: inspect(db) };
    db.run("BEGIN");
    try {
      db.run(command.sql);
      const changed = db.getRowsModified();
      const tables = inspect(db);
      db.run("COMMIT");
      return { kind: command.kind, changed, tables };
    } catch (error) { db.run("ROLLBACK"); throw error; }
  }
  function expected(table, update = false) {
    return { columns: table.columns, values: table.rows.map(row => table.columns.map(column => {
      const value = update && row.Inventarnummer === "S03" && column === "Dauer" ? 25 : row[column];
      return value == null ? null : table.types[column] === "INTEGER" ? Number(value) : String(value);
    })) };
  }
  function check(db, config, goal, lastResult) {
    const name = goal === "transfer" ? "Leihgeraet" : "Spiel";
    const model = config.tables[name];
    const schema = db.exec("PRAGMA table_info(" + quoted(name) + ")")[0];
    if (!schema) return { correct: false, message: "Die Tabelle " + name + " fehlt noch." };
    const columns = schema.values.map(row => ({ name: row[1], type: row[2], required: row[3], pk: row[5] }));
    if (columns.length !== model.columns.length || model.columns.some(name => !columns.some(col => col.name.toLowerCase() === name.toLowerCase()))) {
      return { correct: false, message: "Prüfe die Spalten der Tabelle " + name + ": " + model.columns.join(", ") + "." };
    }
    for (const column of columns) {
      const name = model.columns.find(name => name.toLowerCase() === column.name.toLowerCase());
      if (column.type.toUpperCase() !== (model.types[name] || "TEXT") || !column.required || !!column.pk !== (name === model.columns[0])) {
        return { correct: false, message: "Prüfe Datentyp, NOT NULL und Primärschlüssel bei " + name + "." };
      }
    }
    if (goal === "create") return { correct: true, message: "Spalten, Datentypen und Primärschlüssel stimmen." };
    const actual = runtime.runSQL(db, "SELECT * FROM " + quoted(name));
    const comparison = runtime.compareResults(expected(model, goal === "update" || goal === "select"), actual);
    if (!comparison.correct) return { correct: false, message: "Gespeicherte Tabelle: " + comparison.message };
    if (goal === "select") {
      if (!lastResult) return { correct: false, message: "Führe zuerst deine SELECT-Abfrage aus." };
      return runtime.compareResults(config.selection, lastResult);
    }
    return { correct: true, message: goal === "update" ? "Kniffel hat jetzt 25 Minuten. Die übrigen Datensätze sind unverändert." : "Die Tabelle enthält die vorgesehenen Datensätze." };
  }
  function errorMessage(error) {
    const message = error.message || String(error);
    if (message.startsWith("UNIQUE constraint failed:")) return "Dieser Schlüsselwert ist bereits vorhanden: " + message.split(":").slice(1).join(":").trim() + ".";
    if (message.startsWith("NOT NULL constraint failed:")) return "Hier ist ein Wert erforderlich: " + message.split(":").slice(1).join(":").trim() + ".";
    if (message.includes("cannot store") && message.includes("INTEGER")) return "Für diese Zahlenspalte ist eine ganze Zahl erforderlich.";
    if (/table .* already exists/.test(message)) return "Diese Tabelle existiert bereits. Du kannst den letzten Befehl zurücknehmen oder mit dem Einfügen fortfahren.";
    return runtime.errorMessage(error);
  }
  const api = { prepare, inspect, execute, check, expected, errorMessage };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else self.UWSQLLab = api;
})();
