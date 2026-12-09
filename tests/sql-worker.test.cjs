const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { runSQL, compareResults, tokens, errorMessage } = require('../web/js/sql-worker.js');
const vendor = path.resolve(__dirname, '../web/vendor/sql.js-1.17.0');
const init = require(path.join(vendor, 'sql-wasm.js'));
const checks = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../web/data/db-einfuehrung-sql.json')));
let db;
before(async () => {
  const SQL = await init({ locateFile: name => path.join(vendor, name), useOldExtensionFunctions: false });
  db = new SQL.Database(fs.readFileSync(path.resolve(__dirname, '../web/data/db-einfuehrung.sqlite')));
  db.run('PRAGMA query_only=ON');
});
after(() => db?.close());

test('WASM liest die erzeugte SQLite-Datei; gleichwertige Abfragen werden akzeptiert', () => {
  for (const [id, query] of [
    ['db-sql-erarbeitung-not', "SELECT Autor, Titel FROM Buch WHERE NOT (Sprache = 'Englisch') AND Verfügbar = 'ja'"],
    ['db-sql-alle-zeitschriften', 'select Thema, Titel from Zeitschrift order by Titel desc;'],
    ['db-sql-raum-beamer', "SELECT Sitzplaetze, Raumnummer FROM Raum WHERE Beamer = 'ja' AND 28 <= Sitzplaetze ORDER BY Raumnummer DESC"],
    ['db-sql-geraete-pruefen', "SELECT Geraetenummer, Geraeteart, Zustand FROM Geraet WHERE Zustand <> 'einsatzbereit'"],
    ['db-sql-ag-ausschliessen', "SELECT Name, Wochentag, FreiePlaetze FROM AG WHERE Wochentag <> 'Montag' AND Wochentag <> 'Freitag' AND FreiePlaetze > 0"],
    ['db-sql-buecher-klammern', "SELECT Autor, Titel FROM Buch WHERE Verfügbar = 'ja' AND Kategorie IN ('Fantasy', 'Abenteuer')"],
  ]) assert.equal(compareResults(checks[id], runSQL(db, query)).correct, true, id);
});

test('falsche Spalten und falsche Zeilen werden erkannt', () => {
  assert.equal(compareResults(checks['db-sql-buchtitel'], runSQL(db, 'SELECT Autor FROM Buch')).correct, false);
  assert.equal(compareResults(checks['db-sql-buecher-klammern'], runSQL(db,
    "SELECT Titel, Autor FROM Buch WHERE Kategorie = 'Abenteuer' OR Kategorie = 'Fantasy' AND Verfügbar = 'ja'")).correct, false);
  const expected = { columns: ['Titel'], values: [['A'], ['A'], ['B']] };
  assert.equal(compareResults(expected, { columns: ['titel'], values: [['B'], ['A'], ['A']] }).correct, true);
  assert.equal(compareResults(expected, { columns: ['Titel'], values: [['A'], ['B'], ['B']] }).correct, false);
});

test('leere Ergebnisse behalten ihre Spalten, Text bleibt unverändert', () => {
  assert.deepEqual(runSQL(db, 'SELECT Titel FROM Buch WHERE 0').columns, ['Titel']);
  assert.deepEqual(runSQL(db, 'SELECT Titel FROM Buch WHERE 0').values, []);
  assert.deepEqual(runSQL(db, "SELECT '<b>Text;</b>' AS Titel").values, [['<b>Text;</b>']]);
});

test('Schreibzugriffe und mehrere Anweisungen werden abgelehnt; anschließend weiterhin benutzbar', () => {
  for (const query of ['DELETE FROM Buch', 'PRAGMA query_only=OFF', 'SELECT Titel FROM Buch; DROP TABLE Buch;', 'SELECT 1; SELECT 2;', "SELECT 1; 'unbenutzt';"]) {
    assert.throws(() => runSQL(db, query));
  }
  assert.throws(() => db.run('DELETE FROM Buch'), /readonly/);
  assert.throws(() => runSQL(db, 'SELECT FROM Buch'), /syntax/);
  assert.throws(() => runSQL(db, 'SELECT Fehlt FROM Buch'), /no such column/);
  assert.equal(runSQL(db, 'SELECT * FROM Buch').values.length, 240);
  assert.deepEqual(runSQL(db, "SELECT ';' AS Text; -- Kommentar").values, [[';']]);
});

test('Ergebnisgrenzen und leere Eingaben', () => {
  assert.throws(() => runSQL(db, ' '), /zuerst/);
  assert.throws(() => runSQL(db, 'SELECT a.Titel FROM Buch a, Buch b'), /zu groß/);
  assert.equal(runSQL(db, 'SELECT * FROM Zeitschrift').values.length, 6);
});

test('Kommentare und Literale gelten nicht als geforderte SQL-Operatoren', () => {
  assert.deepEqual(tokens("SELECT Titel FROM Buch WHERE Titel = 'NOT AND OR' /* SELECT * */ -- NOT\n;"),
    ['SELECT', 'TITEL', 'FROM', 'BUCH', 'WHERE', 'TITEL', '=', ';']);
  assert.ok(tokens("SELECT * FROM AG WHERE NOT (Wochentag = 'Montag' OR Wochentag = 'Freitag')").includes('NOT'));
});

test('typische SQLite-Fehler werden auf Deutsch erläutert', () => {
  assert.equal(errorMessage(new Error('no such column: Titelx')), 'Unbekannte Spalte: Titelx');
  assert.equal(errorMessage(new Error('no such table: Buecher')), 'Unbekannte Tabelle: Buecher');
  assert.equal(errorMessage(new Error('near "FROM": syntax error')), 'Syntaxfehler in der Nähe von "FROM".');
});
