// Eigene Datenbank je Arbeitsstand; die schreibgeschützten Abfrageübungen bleiben getrennt.
importScripts("sql-runtime.js", "sql-lab-core.js", "../vendor/sql.js-1.17.0/sql-wasm.js");
let db, config, SQL;
self.onmessage = async ({ data }) => {
  try {
    if (data.type === "init") {
      SQL = await initSqlJs({ locateFile: name => new URL("../vendor/sql.js-1.17.0/" + name, self.location.href).href, useOldExtensionFunctions: false });
      config = data.config;
      db?.close();
      db = data.database?.length ? new SQL.Database(data.database) : new SQL.Database();
      self.postMessage({ id: data.id, tables: UWSQLLab.inspect(db) });
      return;
    }
    if (!db) throw new Error("Die Datenbank ist noch nicht bereit.");
    if (data.type === "check") {
      self.postMessage({ id: data.id, feedback: UWSQLLab.check(db, config, data.goal, data.result) });
      return;
    }
    const reply = UWSQLLab.execute(db, data.sql);
    if (reply.kind !== "SELECT") {
      reply.database = db.export();
      if (reply.database.length > 1000000) throw new Error("Die Datenbank ist für diese Werkstatt zu groß.");
    }
    self.postMessage({ id: data.id, ...reply });
  } catch (error) { self.postMessage({ id: data.id, error: UWSQLLab.errorMessage(error) }); }
};
