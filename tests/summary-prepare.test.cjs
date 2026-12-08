const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const { tokenize } = require('../web/js/sql-highlight.js');
const { formatSQL } = require('../web/js/summary-sql.js');

// DOM-Attrappen prüfen den Ablauf; die A4-Geometrie wird im Browser kontrolliert.
function textField(textContent, dataset = {}) {
  return {
    textContent, dataset, style: {}, clientHeight: 20, clientWidth: 100, scrollWidth: 100,
    get scrollHeight() { return this.textContent.length > 40 ? 100 : 20; },
  };
}
function printPage(bottom = () => 100) {
  return { querySelector: () => ({
    getBoundingClientRect: () => ({ top: 500 }),
    previousElementSibling: { getBoundingClientRect: () => ({ bottom: bottom() }) },
  }) };
}
function printRuntime({ fields = [], exercises = [], codes = [], pages = [printPage()] } = {}) {
  const context = vm.createContext({
    window: {},
    document: {
      body: { dataset: { unitId: 'test-unit' } }, fonts: { ready: Promise.resolve() },
      querySelectorAll: selector => {
        const elements = {
          '[data-print-answer]': fields, '.print-page': pages,
          '[data-print-sql]': codes, '[data-print-exercises]': exercises,
        };
        assert.ok(selector in elements, `unerwarteter Selektor: ${selector}`);
        return elements[selector];
      },
    },
    getComputedStyle: element => ({ fontSize: element.style.fontSize || '12px' }),
  });
  const load = name => vm.runInContext(readFileSync(`${__dirname}/../web/js/${name}`, 'utf8'), context);
  load('summary-content.js');
  return { api: context.window.UWSummaryPrint, window: context.window, load };
}
const studentState = answers => ({ version: 2, unit: 'test-unit', role: 'student', answers });

test('Eine allgemeine Sicherung funktioniert ohne SQL und setzt eigene Texte beim nächsten Druck zurück', async () => {
  const field = textField('Mustertext', { printAnswer: 'variable', printLabel: 'Variable in Aufgabe 2' });
  const { api } = printRuntime({ fields: [field] });
  assert.equal((await api.prepare(studentState({ variable: '  <b>Wert</b>\n bleibt Text  ' }))).length, 0);
  assert.equal(field.textContent, '<b>Wert</b> bleibt Text');
  const errors = await api.prepare(studentState({ variable: 'Sehr langer Text. '.repeat(20) }));
  assert.match(errors[0], /Variable in Aufgabe 2/);
  assert.ok(field.style.fontSize);
  assert.equal((await api.prepare(studentState({}))).length, 0);
  assert.equal(field.textContent, 'Mustertext');
  assert.equal(field.style.fontSize, '');
  assert.equal((await printRuntime().api.prepare()).length, 0);
});

test('Die gemeinsame Platzprüfung meldet zu viele Seiten und überlaufenden Inhalt', async () => {
  const { api } = printRuntime({ pages: [printPage(() => 510), printPage(), printPage()] });
  const errors = await api.prepare();
  assert.equal(errors.length, 2);
  assert.ok(errors.some(message => message.includes('einer oder zwei A4-Seiten')));
  assert.ok(errors.some(message => message.includes('Fußzeile')));
});

test('Die SQL-Ergänzung übernimmt geprüfte Lösungen vor der Platzprüfung und stellt Musterlösungen wieder her', async () => {
  const model = 'SELECT Titel FROM Buch;';
  const own = "SELECT Titel FROM Buch WHERE Kategorie = 'Abenteuer';";
  const code = { textContent: model };
  const pre = textField('');
  Object.defineProperty(pre, 'textContent', { get: () => code.textContent });
  code.parentElement = pre;
  const origin = { textContent: 'Musterlösung' };
  const task = {
    dataset: { printTask: 'books', requires: 'WHERE' },
    querySelector: selector => ({ '[data-print-sql]': code, '[data-solution-origin]': origin, h3: { textContent: 'Bücher' } })[selector],
  };
  const exercises = { dataset: { databaseKey: 'db-v1', checksKey: 'checks-v1' }, querySelectorAll: () => [task] };
  const field = textField('Mustertext', { printAnswer: 'meaning-select' });
  const { api, window, load } = printRuntime({
    fields: [field], codes: [code], exercises: [exercises],
    pages: [printPage(() => task.dataset.solutionSource === 'student' ? 510 : 100)],
  });
  window.UWSQLHighlight = { tokenize, paint: (target, source) => { target.textContent = source; } };
  load('summary-sql.js');
  const answers = { 'meaning-select': 'Eigene Erklärung', 'books:sql': own,
    'books:sql-verified': JSON.stringify(['db-v1', 'checks-v1', 'WHERE', own]) };
  const errors = await api.prepare(studentState(answers));
  assert.equal(code.textContent, formatSQL(own, tokenize));
  assert.equal(origin.textContent, 'Deine geprüfte Lösung');
  assert.equal(field.textContent, 'Eigene Erklärung');
  assert.ok(pre.style.fontSize);
  assert.ok(errors.some(message => message.includes('Kürze die Abfrage')));
  assert.ok(errors.some(message => message.includes('Fußzeile')));
  assert.equal((await api.prepare(studentState({ ...answers, 'books:sql': own + ' ' }))).length, 0);
  assert.equal(code.textContent, formatSQL(model, tokenize));
  assert.equal(origin.textContent, 'Musterlösung');
  assert.equal(pre.style.fontSize, '');
});
