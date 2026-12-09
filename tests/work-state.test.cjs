const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../web/js/work-state.js'), 'utf8');
function open(unit = 'db-umsetzen', role = 'student', memory = new Map(), failWrites = false) {
  const storage = {
    fail: failWrites,
    getItem: key => memory.get(key) || null,
    setItem(key, value) { if (this.fail) throw new Error('Speicher voll'); memory.set(key, value); },
    removeItem: key => memory.delete(key)
  };
  const window = {};
  const warning = { hidden: true };
  vm.runInNewContext(source, { window, localStorage: storage, document: {
    body: { dataset: { workRole: role } },
    querySelector: selector => selector === '[data-unit-id]' ? { dataset: { unitId: unit } }
      : selector === '[data-storage-warning]' ? warning : null,
    querySelectorAll: () => []
  } });
  return { store: window.UWWorkState, memory, storage, warning };
}
test('Dateiübertragung erhält Eingaben, Modell und Datenbank beim Gerätewechsel', () => {
  const first = open();
  first.store.set('sql:aufgabe-2', 'CREATE TABLE Spiel (Titel TEXT);');
  first.store.set('modell:attribute', 'Inventarnummer\nTitel');
  first.store.set('auswahl:titel', true);
  first.store.set('sql-lab:state', JSON.stringify({ version: 1, database: 'U1FMaXRl', previous: '' }));
  const second = open();
  second.store.import(first.store.export());
  const reloaded = open('db-umsetzen', 'student', second.memory);
  assert.deepEqual(JSON.parse(reloaded.store.export()), JSON.parse(first.store.export()));
});
test('Falsche Einheit, Lehrerrolle und unbekanntes Format überschreiben keine Antworten', () => {
  const target = open(); target.store.set('antwort', 'Behalten');
  const before = target.store.export();
  const wrong = [open('db-modellieren').store.export(), open('db-umsetzen', 'teacher').store.export(),
    JSON.stringify({ ...JSON.parse(before), version: 3 }),
    JSON.stringify({ ...JSON.parse(before), answers: { antwort: {} } }), 'kein JSON'];
  for (const data of wrong) {
    assert.throws(() => target.store.import(data));
    assert.equal(target.store.export(), before);
  }
});
test('Fehlgeschlagener Import bei vollem Speicher bewahrt den bisherigen Stand', () => {
  const target = open(); target.store.set('antwort', 'Behalten');
  const other = open(); other.store.set('antwort', 'Ersetzen');
  const before = target.store.export();
  target.storage.fail = true;
  assert.throws(() => target.store.import(other.store.export()), /Speicher voll/);
  assert.equal(target.store.export(), before);
  assert.deepEqual(JSON.parse(open('db-umsetzen', 'student', target.memory).store.export()), JSON.parse(before));
});

test('Unterricht und Übung erhalten bei paralleler Bearbeitung die Antworten der anderen Ansicht', () => {
  const memory = new Map();
  const lesson = open('db', 'student', memory).store;
  const practice = open('db', 'student', memory).store;
  lesson.set('unterricht', 'Erklärung');
  practice.set('uebung', 'SELECT Titel FROM Buch;');
  lesson.set('unterricht', 'Überarbeitete Erklärung');
  assert.deepEqual(JSON.parse(practice.export()).answers, {
    unterricht: 'Überarbeitete Erklärung', uebung: 'SELECT Titel FROM Buch;'
  });
  assert.equal(lesson.get('uebung'), 'SELECT Titel FROM Buch;');
});

test('Ungespeicherte Eingaben bleiben bis zum nächsten erfolgreichen Speichern erhalten', () => {
  const view = open();
  assert.equal(view.warning.hidden, true);
  view.storage.fail = true;
  view.store.set('eins', 'Behalten');
  assert.equal(view.warning.hidden, false);
  view.storage.fail = false;
  view.store.set('zwei', 'Auch behalten');
  assert.equal(view.warning.hidden, true);
  assert.deepEqual(JSON.parse(open('db-umsetzen', 'student', view.memory).store.export()).answers,
    {eins:'Behalten', zwei:'Auch behalten'});
});

test('Bei gesperrtem Speicher erscheint die Warnung schon beim Öffnen', () => {
  const view = open('db-umsetzen', 'student', new Map(), true);
  assert.equal(view.warning.hidden, false);
});
