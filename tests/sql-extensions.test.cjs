const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { runSQL, compareResults } = require('../web/js/sql-worker.js');
const web = path.resolve(__dirname, '../web');
const vendor = path.join(web, 'vendor/sql.js-1.17.0');
const init = require(path.join(vendor, 'sql-wasm.js'));
const units = {};
before(async () => {
  const SQL = await init({ locateFile: name => path.join(vendor, name), useOldExtensionFunctions: false });
  for (const name of ['verfeinern', 'auswerten']) {
    const db = new SQL.Database(fs.readFileSync(path.join(web, `data/db-sql-${name}.sqlite`)));
    db.run('PRAGMA query_only=ON');
    units[name] = { db, checks: JSON.parse(fs.readFileSync(path.join(web, `data/db-sql-${name}-sql.json`))) };
  }
});
after(() => Object.values(units).forEach(unit => unit.db.close()));

test('Alle 36 angezeigten Musterlösungen stimmen auch in der Browser-Engine mit den Go-Prüfdaten überein', () => {
  for (const [name, { db, checks }] of Object.entries(units)) {
    const html = fs.readFileSync(path.join(web, `informatik/09/datenbanken/sql-${name}/uebung/index.html`), 'utf8');
    const tasks = [...html.matchAll(/<article class="sql-task"[^>]*data-task-id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
    assert.equal(tasks.length, 18);
    for (const [, id, body] of tasks) {
      const code = body.match(/class="sql-solution"[\s\S]*?<code data-sql-code>([\s\S]*?)<\/code>/)[1];
      const sql = code.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      assert.equal(compareResults(checks[id], runSQL(db, sql)).correct, true, id);
    }
  }
});

test('Sortieraufgaben prüfen Reihenfolge und Gleichstände, andere Aufgaben bleiben unabhängig von der Reihenfolge', () => {
  const { db, checks } = units.verfeinern;
  const expected = checks['db-verfeinern-umfang'];
  assert.equal(expected.ordered, true);
  assert.equal(compareResults(expected, runSQL(db, 'SELECT Seiten, Titel FROM Buch ORDER BY Seiten DESC, Titel ASC')).correct, true);
  for (const order of ['Seiten ASC, Titel ASC', 'Seiten DESC, Titel DESC']) {
    const feedback = compareResults(expected, runSQL(db, 'SELECT Titel, Seiten FROM Buch ORDER BY ' + order));
    assert.equal(feedback.correct, false);
    assert.match(feedback.message, /Reihenfolge/);
  }
  assert.equal(compareResults(checks['db-verfeinern-kategorien'], runSQL(db, 'SELECT DISTINCT Kategorie FROM Buch ORDER BY Kategorie DESC')).correct, true);
});

test('Beispieldaten unterscheiden fehlende Werte, Nullen, Duplikate und falsche Durchschnittsberechnungen', () => {
  const cases = [
    ['verfeinern', 'kategorien', 'SELECT Kategorie FROM Buch'],
    ['verfeinern', 'fehlende-frist', 'SELECT Titel FROM Zeitschrift WHERE Ausleihfrist = 0'],
    ['verfeinern', 'fehlende-frist', 'SELECT Titel FROM Zeitschrift WHERE Ausleihfrist = NULL'],
    ['verfeinern', 'anfang', "SELECT Titel FROM Buch WHERE Titel = 'Nacht'"],
    ['verfeinern', 'vier', "SELECT Titel FROM Buch WHERE Titel LIKE '____%'"],
    ['auswerten', 'vollstaendigkeit', 'SELECT COUNT(*) AS Raeume, COUNT(*) AS MitAngabe FROM Raum'],
    ['auswerten', 'durchschnitt-beamer', "SELECT SUM(Sitzplaetze) * 1.0 / COUNT(*) AS Durchschnitt FROM Raum WHERE Beamer = 'ja'"],
    ['auswerten', 'frist-durchschnitt', 'SELECT AVG(Ausleihfrist) AS Durchschnitt FROM Zeitschrift WHERE Ausleihfrist > 0'],
    ['auswerten', 'abenteuer-fantasy', "SELECT COUNT(*) AS Anzahl FROM Buch WHERE Kategorie = 'Abenteuer' OR Kategorie = 'Fantasy' AND Seiten >= 120"],
  ];
  for (const [unit, id, query] of cases) {
    const { db, checks } = units[unit];
    assert.equal(compareResults(checks[`db-${unit}-${id}`], runSQL(db, query)).correct, false, id);
  }
});
