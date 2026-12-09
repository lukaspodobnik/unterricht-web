const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const core = require('../web/js/sql-lab-core.js');
const init = require('../web/vendor/sql.js-1.17.0/sql-wasm.js');
const page = fs.readFileSync(path.resolve(__dirname, '../web/informatik/09/datenbanken/umsetzen/index.html'), 'utf8');
const config = JSON.parse(page.match(/<script type="application\/json" data-lab-config>([\s\S]*?)<\/script>/)[1]);
let SQL;
before(async () => { SQL = await init({ locateFile: name => path.resolve(__dirname, '../web/vendor/sql.js-1.17.0', name), useOldExtensionFunctions: false }); });
const create = `CREATE TABLE Spiel (Inventarnummer TEXT PRIMARY KEY NOT NULL, Titel TEXT NOT NULL, SpielerMin INTEGER NOT NULL, SpielerMax INTEGER NOT NULL, Dauer INTEGER NOT NULL);`;
const insert = `INSERT INTO Spiel VALUES ('S01', 'Schach', 2, 2, 30), ('S02', 'Schach', 2, 2, 30), ('S03', 'Kniffel', 2, 8, 20);`;

test('Gesamter Lernweg: anlegen, einfügen, gezielt ändern und abfragen', () => {
  const db = new SQL.Database();
  try {
    assert.equal(core.check(db, config, 'create').correct, false);
    core.execute(db, create);
    assert.equal(core.check(db, config, 'create').correct, true);
    assert.equal(core.check(db, config, 'insert').correct, false);
    core.execute(db, insert);
    assert.equal(core.check(db, config, 'insert').correct, true);
    core.execute(db, "UPDATE Spiel SET Dauer = 25 WHERE Inventarnummer = 'S03'");
    assert.equal(core.check(db, config, 'update').correct, true);
    const reply = core.execute(db, 'SELECT Titel, Dauer FROM Spiel WHERE SpielerMin <= 4 AND SpielerMax >= 4 AND Dauer <= 30;');
    assert.equal(core.check(db, config, 'select', reply.result).correct, true);
    const restored = new SQL.Database(db.export());
    assert.equal(core.check(restored, config, 'update').correct, true);
    restored.close();
    core.execute(db, 'UPDATE Spiel SET Dauer = 25');
    assert.equal(core.check(db, config, 'update').correct, false);
  } finally { db.close(); }
});
test('Fehlgeschlagene Befehle ändern keine Daten; Typen und Schlüssel werden erzwungen', () => {
  const db = new SQL.Database();
  try {
    core.execute(db, create); core.execute(db, insert);
    const before = core.inspect(db);
    for (const sql of ["INSERT INTO Spiel VALUES ('S01','Duplikat',2,2,30)", "UPDATE Spiel SET Titel = NULL WHERE Inventarnummer = 'S02'", "UPDATE Spiel SET Dauer = 'kurz' WHERE Inventarnummer = 'S03'", "INSERT INTO Spiel VALUES ('S04','Neu',1,4,10),('S01','Duplikat',2,2,30)"]) {
      assert.throws(() => core.execute(db, sql));
      assert.deepEqual(core.inspect(db), before);
    }
  } finally { db.close(); }
});
test('CREATE-Ergänzung berücksichtigt Tokens statt Text in Kommentaren und Literalen', () => {
  const db = new SQL.Database();
  try {
    core.execute(db, '/* CREATE TABLE Ablenkung */ CREATE TABLE "Test" ("Name" TEXT NOT NULL, "Wert" INTEGER) -- Nachsatz\n;');
    assert.throws(() => core.execute(db, "INSERT INTO Test VALUES ('STRICT; --', 'kurz')"));
    core.execute(db, "INSERT INTO Test VALUES ('STRICT; --', 5)");
    assert.equal(core.execute(db, 'SELECT Wert FROM Test').result.values[0][0], 5);
    for (const sql of [create + ' SELECT 1;', 'CREATE TABLE Test2 AS SELECT 1', 'CREATE TEMP TABLE X (N TEXT)', 'PRAGMA query_only=OFF', 'ATTACH DATABASE x AS y', 'DROP TABLE Test']) assert.throws(() => core.prepare(sql));
  } finally { db.close(); }
});
test('Neue Gerätetabelle wird unabhängig vom Spielebestand geprüft', () => {
  const db = new SQL.Database();
  try {
    core.execute(db, 'CREATE TABLE Leihgeraet (Geraetenummer TEXT PRIMARY KEY NOT NULL, Bezeichnung TEXT NOT NULL, Geraeteart TEXT NOT NULL, Anschaffungsjahr INTEGER NOT NULL)');
    core.execute(db, "INSERT INTO Leihgeraet VALUES ('G01','Kamera Nord','Kamera',2022),('G02','Kamera Sued','Kamera',2024),('G03','Mikrofon Aula','Mikrofon',2023)");
    assert.equal(core.check(db, config, 'transfer').correct, true);
  } finally { db.close(); }
});
