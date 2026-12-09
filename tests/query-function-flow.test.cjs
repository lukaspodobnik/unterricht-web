const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { frame } = require('../web/js/query-function-flow.js');

test('WHERE ergänzt passende Zeilen; SELECT entfernt Spalten; Zurück stellt jeden Zwischenstand wieder her', () => {
  const at = step => frame(step, 5, ['Titel', 'Autor', 'Kategorie', 'Verfügbar'], [0, 4], ['Titel', 'Autor']);
  assert.equal(at(5).phase, 'FROM');
  assert.deepEqual(at(5).rows, []);
  assert.deepEqual(at(6).rows, [0]);
  assert.deepEqual(at(9).rows, [0]); // Drei unpassende Datensätze ergänzen nichts.
  assert.deepEqual(at(10).rows, [0, 4]);
  assert.deepEqual(at(12).columns, ['Titel', 'Autor', 'Kategorie', 'Verfügbar']);
  assert.deepEqual(at(13).columns, ['Titel', 'Autor', 'Verfügbar']);
  assert.deepEqual(at(14).columns, ['Titel', 'Autor']);
  assert.equal(at(15).phase, 'result');
  const forward = Array.from({ length: 16 }, (_, step) => at(step));
  for (let step = 15; step >= 0; step--) assert.deepEqual(at(step), forward[step]);
  assert.deepEqual(at(-1), at(0));
  assert.deepEqual(at(99), at(15));
});

const web = path.resolve(__dirname, '../web');

async function openLibraryDatabase() {
  const vendor = path.join(web, 'vendor/sql.js-1.17.0');
  const SQL = await require(path.join(vendor, 'sql-wasm.js'))({ locateFile: name => path.join(vendor, name), useOldExtensionFunctions: false });
  return new SQL.Database(fs.readFileSync(path.join(web, 'data/db-einfuehrung.sqlite')));
}

function decode(value) {
  return value.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

test('Die animierte Ausgabe entspricht der sichtbaren SQL-Abfrage auf Buch', async () => {
  const html = fs.readFileSync(path.join(web, 'informatik/09/datenbanken/einfuehrung/praesentation/index.html'), 'utf8');
  const section = html.match(/<div class="query-function-flow"[\s\S]*?<span class="sr-only" data-flow-status/)[0];
  const ids = [...section.matchAll(/data-flow-row="(\d+)"/g)].map(match => Number(match[1]));
  const matchedIds = section.match(/data-flow-matches="([\d ]+)"/)[1].trim().split(/\s+/).map(Number);
  const selected = section.match(/data-flow-columns="([^"]+)"/)[1].split(',');
  const columns = [...section.matchAll(/<th data-flow-column>([^<]+)<\/th>/g)].map(match => match[1]);
  const sql = decode(section.match(/<pre class="flow-code"[^>]*><code>([\s\S]*?)<\/code>/)[1].replace(/<\/span>/g, ' ').replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();
  const db = await openLibraryDatabase();
  try {
    db.run(`DELETE FROM Buch WHERE BuchID NOT IN (${ids.join(',')})`);
    const source = db.exec(`SELECT BuchID, ${columns.join(',')} FROM Buch ORDER BY BuchID`)[0].values;
    const final = frame(99, ids.length, columns, matchedIds.map(id => ids.indexOf(id)), selected);
    const actual = final.rows.map(index => selected.map(name => source[index][columns.indexOf(name) + 1]));
    assert.deepEqual(final.columns, selected);
    assert.deepEqual(actual, db.exec(sql)[0].values);
    assert.equal(actual.length, 2);
  } finally { db.close(); }
});

test('Das aufklappbare Lösungsbeispiel liefert die geforderten Zeitschriften', async () => {
  const lesson = fs.readFileSync(path.join(web, 'informatik/09/datenbanken/einfuehrung/index.html'), 'utf8');
  const details = lesson.match(/<details class="sql-worked-example"[^>]*>([\s\S]*?)<\/details>/)[1];
  const sql = decode(details.match(/<code data-sql-code>([\s\S]*?)<\/code>/)[1]);
  const db = await openLibraryDatabase();
  try {
    const magazines = db.exec('SELECT Titel, Ausgabe, Thema FROM Zeitschrift')[0].values;
    const expected = magazines.filter(([, issue, topic]) => topic === 'Natur' || issue !== '11/2026')
      .map(([title, issue]) => [title, issue]);
    const [result] = db.exec(sql);
    assert.deepEqual(result.columns, ['Titel', 'Ausgabe']);
    assert.deepEqual(result.values.sort(), expected.sort());
  } finally { db.close(); }
});
