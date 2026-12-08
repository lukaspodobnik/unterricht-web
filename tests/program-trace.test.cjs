const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createTrace } = require('../web/js/program-trace.js');

const source = fs.readFileSync(path.join(__dirname, '../content/informatik/10/theorie/variablen-kontrollstrukturen.html'), 'utf8');
const examples = [...source.matchAll(/<div class="program-trace" id="([^"]+)"[\s\S]*?<script type="application\/json" data-trace-program>([\s\S]*?)<\/script>/g)]
  .map((match) => ({ id: match[1], program: JSON.parse(match[2]) }));
const program = (id) => examples.find((example) => example.id === `ablauf-${id}`).program;

test('Alle festen Beispiele besitzen endliche Abläufe und unabhängige Zustände', () => {
  assert.equal(examples.length, 6);
  for (const { program: example } of examples) {
    for (const start of example.starts || [{ value: undefined }]) {
      const trace = createTrace(example, start.value);
      assert.deepEqual(trace[0].values, {});
      assert.deepEqual(trace[0].output, []);
      assert.ok(trace.length > 1 && trace.length < 50);
      for (let i = 1; i < trace.length; i++) {
        assert.notEqual(trace[i].values, trace[i - 1].values);
        assert.notEqual(trace[i].output, trace[i - 1].output);
        assert.ok(trace[i].note && !trace[i].note.includes('undefined'));
      }
    }
  }
});

test('Zuweisungen ändern weder frühere Zustände noch bereits erfolgte Ausgaben', () => {
  const trace = createTrace(program('variablen'));
  assert.deepEqual(trace.at(-1).values, { guthaben: 15, einzahlung: 3 });
  assert.deepEqual(trace.at(-1).output, ['12', '15']);
  assert.equal(trace.find((state) => state.id === 'before').values.guthaben, 12);
  assert.deepEqual(trace.find((state) => state.id === 'before').output, ['12']);
});

test('Verzweigungen wählen genau einen Weg; bei if darf er leer sein', () => {
  for (const start of [12, 24, 27]) {
    const one = createTrace(program('if'), start);
    const two = createTrace(program('if-else'), start);
    assert.deepEqual(one.at(-1).output, start >= 24 ? ['Ziel erreicht.', String(start)] : [String(start)]);
    assert.deepEqual(two.at(-1).output, [start >= 24 ? 'Ziel erreicht.' : 'Noch sparen.', String(start)]);
    assert.equal(two.filter((state) => state.id === 'yes' || state.id === 'no').length, 1);
    assert.equal(one.at(-1).id, 'output');
    assert.equal(two.at(-1).id, 'output');
  }
});

test('while prüft vor jedem Durchlauf und zeigt auch null Durchläufe und Überschreiten', () => {
  for (const [start, count, final] of [[12, 4, 24], [24, 0, 24], [23, 1, 26]]) {
    const trace = createTrace(program('while'), start);
    assert.equal(trace.filter((state) => state.id === 'add').length, count);
    assert.equal(trace.filter((state) => state.id === 'check').length, count + 1);
    assert.equal(trace.filter((state) => state.id === 'check').at(-1).result, false);
    assert.deepEqual(trace.at(-1).output, [String(final)]);
  }
});

test('for führt die Initialisierung einmal und die Fortschaltung nach dem Rumpf aus', () => {
  const trace = createTrace(program('for'));
  assert.equal(trace.filter((state) => state.id === 'init').length, 1);
  assert.deepEqual(trace.filter((state) => state.id === 'add').map((state) => state.values.woche), [1, 2, 3, 4]);
  assert.deepEqual(trace.filter((state) => state.id === 'increment').map((state) => state.values.woche), [2, 3, 4, 5]);
  const lastCheck = trace.filter((state) => state.id === 'check').at(-1);
  assert.equal(lastCheck.values.woche, 5);
  assert.equal(lastCheck.result, false);
  assert.deepEqual(trace.at(-1).values, { guthaben: 24 });
  assert.deepEqual(trace.at(-1).output, ['24']);
});
