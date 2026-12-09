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
      }
    }
  }
});

test('Zuweisungen ändern weder frühere Zustände noch bereits erfolgte Ausgaben', () => {
  const trace = createTrace(program('variablen'));
  assert.deepEqual(trace.at(-1).values, { helligkeit: 35 });
  assert.deepEqual(trace.at(-1).output, ['20', '35']);
  assert.equal(trace.find((state) => state.id === 'before').values.helligkeit, 20);
  assert.deepEqual(trace.find((state) => state.id === 'before').output, ['20']);
});

test('Bedingte Anweisungen wählen einen Weg; hinter dem Block geht es weiter', () => {
  for (const start of [20, 80, 90]) {
    const one = createTrace(program('if'), start);
    const two = createTrace(program('if-else'), start);
    assert.deepEqual(one.at(-1).output, start >= 80 ? ['Spot an!', 'Fertig.'] : ['Fertig.']);
    assert.deepEqual(two.at(-1).output, [start >= 80 ? 'Spot an!' : 'Mehr Licht!', 'Fertig.']);
    assert.equal(two.filter((state) => state.id === 'yes' || state.id === 'no').length, 1);
    assert.equal(one.at(-1).id, 'output');
    assert.equal(two.at(-1).id, 'output');
  }
});

test('else if wählt genau einen Fall und überspringt nach einem Treffer die weitere Prüfung', () => {
  for (const [start, expected] of [[20, 'schwach'], [40, 'schwach'], [41, 'mittel'], [60, 'mittel'], [79, 'mittel'], [80, 'stark'], [100, 'stark']]) {
    const trace = createTrace(program('else-if'), start);
    assert.deepEqual(trace.at(-1).output, [expected]);
    assert.equal(trace.some(state => state.id === 'check-high'), start > 40);
  }
});

test('while prüft vor jedem Durchlauf und zeigt auch null Durchläufe und Überschreiten', () => {
  for (const [start, count, final] of [[20, 4, 80], [80, 0, 80], [75, 1, 90]]) {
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
  assert.deepEqual(trace.filter((state) => state.id === 'add').map((state) => state.values.i), [1, 2, 3, 4]);
  assert.deepEqual(trace.filter((state) => state.id === 'increment').map((state) => state.values.i), [2, 3, 4, 5]);
  const lastCheck = trace.filter((state) => state.id === 'check').at(-1);
  assert.equal(lastCheck.values.i, 5);
  assert.equal(lastCheck.result, false);
  assert.deepEqual(trace.at(-1).values, { helligkeit: 80 });
  assert.deepEqual(trace.at(-1).output, ['80']);
});
