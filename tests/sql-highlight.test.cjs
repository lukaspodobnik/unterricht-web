const { test } = require('node:test');
const assert = require('node:assert/strict');
const { tokenize } = require('../web/js/sql-highlight.js');

test('SQL-Schlüsselwörter, Zahlen und Strings werden unterschieden', () => {
  const parts = tokenize("select Titel FROM Buch WHERE BuchID >= 102 AND Verfügbar = 'ja';");
  assert.deepEqual(parts.filter(part => part.kind === 'keyword').map(part => part.text), ['select', 'FROM', 'WHERE', 'AND']);
  assert.deepEqual(parts.filter(part => part.kind === 'number').map(part => part.text), ['102']);
  assert.deepEqual(parts.filter(part => part.kind === 'string').map(part => part.text), ["'ja'"]);
});

test('Kommentare und zitierte Bezeichner färben keine enthaltenen Schlüsselwörter', () => {
  const parts = tokenize("-- SELECT *\n/* WHERE */ SELECT \"FROM\", [AND], `NOT`, 'Alice''s SQL';");
  assert.deepEqual(parts.filter(part => part.kind === 'keyword').map(part => part.text), ['SELECT']);
  assert.deepEqual(parts.filter(part => part.kind === 'identifier').map(part => part.text), ['"FROM"', '[AND]', '`NOT`']);
  assert.deepEqual(parts.filter(part => part.kind === 'string').map(part => part.text), ["'Alice''s SQL'"]);
});

test('Eingaben bleiben einschließlich unvollständiger Tokens und Sonderzeichen unverändert', () => {
  for (const sql of ["SELECT Titel\nFROM Buch\nWHERE Titel = 'angefangen", 'SELECT /* Kommentar',
    "\tSELECT '<img src=x>', -2.5e+3, .25, Verfügbar;\r\n", 'SELECT "offen', '😀 Äß€! ? | : @ $ # \\']) {
    assert.equal(tokenize(sql).map(part => part.text).join(''), sql);
  }
});
