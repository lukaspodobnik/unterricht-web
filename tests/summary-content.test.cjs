const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readAnswers } = require('../web/js/summary-content.js');
const { verifiedSQL, formatSQL } = require('../web/js/summary-sql.js');
const { tokenize } = require('../web/js/sql-highlight.js');
const { tokens } = require('../web/js/sql-worker.js');

test('Drucksicherung übernimmt nur Schülerantworten der richtigen Einheit und Version', () => {
  const state = { version: 2, unit: 'db', role: 'student', answers: { 'meaning-select': '<b>Spalten</b>' } };
  assert.deepEqual(readAnswers(JSON.stringify(state), 'db'), state.answers);
  for (const invalid of [{...state, role:'teacher'}, {...state, unit:'andere'}, {...state, version:1}, {...state, answers:[]}, '{']) {
    assert.deepEqual(readAnswers(invalid, 'db'), {});
  }
});

test('Nur eine unveränderte erfolgreich geprüfte Abfrage für aktuelle Daten wird übernommen', () => {
  const sql = "select Titel from Buch;";
  const data = '../../data/test.sqlite?v=1', checks = '../../data/checks.json?v=2', requires = '* ';
  const answers = { 'task:sql':sql, 'task:sql-verified':JSON.stringify([data, checks, requires, sql]) };
  assert.equal(verifiedSQL(answers,'task',data,checks,requires),sql);
  assert.equal(verifiedSQL({...answers,'task:sql':sql+' '},'task',data,checks,requires),null);
  assert.equal(verifiedSQL({...answers,'task:sql-verified':''},'task',data,checks,requires),null);
  assert.equal(verifiedSQL(answers,'task',data+'neu',checks,requires),null);
  assert.equal(verifiedSQL(answers,'task',data,checks+'neu',requires),null);
  assert.equal(verifiedSQL(answers,'task',data,checks,'NOT '),null);
  assert.equal(verifiedSQL(answers,'andere',data,checks,requires),null);
  assert.equal(verifiedSQL({},'task',data,checks,requires),null);
});

test('Druckumbrüche bewahren Literale, quoted identifiers und Zeilenkommentare', () => {
  for (const sql of [
    "SELECT 'FROM  WHERE\nAND' AS \"OR AND\" FROM Buch WHERE Titel = 'Alice''s  Buch';",
    'SELECT Titel -- FROM wird kommentiert\nFROM Buch /* WHERE */ WHERE BuchID = 101;',
    "SELECT Titel FROM Buch WHERE (Kategorie = 'Abenteuer' OR Kategorie = 'Fantasy') AND Verfügbar = 'ja';",
  ]) {
    const printed = formatSQL(sql, tokenize);
    assert.deepEqual(tokens(printed),tokens(sql));
    const literals = input => tokenize(input).filter(t=>['string','identifier','comment'].includes(t.kind)).map(t=>t.text);
    assert.deepEqual(literals(printed),literals(sql));
  }
});
