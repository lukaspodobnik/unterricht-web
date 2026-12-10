const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createTrace } = require('../web/js/program-trace.js');
const source = fs.readFileSync(path.join(__dirname, '../templates/components/oop-basics-examples.html'), 'utf8');
const examples = new Map([...source.matchAll(/data-example="([^"]+)"[\s\S]*?<script type="application\/json" data-trace-program>([\s\S]*?)<\/script>/g)]
  .map(match => [match[1], JSON.parse(match[2])]));
const trace = (name, start) => createTrace(examples.get(name), start);
const pathOf = states => states.slice(1).map(state => state.id);

test('Präsentationsbeispiele überspringen nicht gewählte Zweige und setzen hinter der Anweisung fort', () => {
  assert.equal(examples.size, 6);
  assert.deepEqual(pathOf(trace('if', 20)), ['start', 'check', 'output']);
  assert.deepEqual(pathOf(trace('if', 15)), ['start', 'check', 'yes', 'output']);
  assert.deepEqual(pathOf(trace('if-else', 20)), ['start', 'check', 'no', 'output']);
  assert.deepEqual(pathOf(trace('if-else', 15)), ['start', 'check', 'yes', 'output']);
  assert.deepEqual(pathOf(trace('else-if', 10)), ['start', 'check-low', 'low']);
  assert.deepEqual(pathOf(trace('else-if', 35)), ['start', 'check-low', 'check-middle', 'middle']);
  assert.deepEqual(pathOf(trace('else-if', 80)), ['start', 'check-low', 'check-middle', 'high']);
});

test('Kurze Schleifenbeispiele zeigen erneute Prüfung, Fortschaltung und die abschließende falsche Bedingung', () => {
  assert.deepEqual(pathOf(trace('while', 3)), ['start', 'check', 'subtract', 'check', 'subtract', 'check', 'subtract', 'check', 'output']);
  assert.deepEqual(pathOf(trace('while', 0)), ['start', 'check', 'output']);
  assert.deepEqual(trace('while', 3).filter(s => s.id === 'subtract').map(s => s.values.sekunden), [2, 1, 0]);
  assert.deepEqual(trace('while', 3).at(-1).output, ['Start!']);
  const counted = trace('for');
  assert.deepEqual(pathOf(counted), ['init', 'check', 'blink', 'increment', 'check', 'blink', 'increment', 'check', 'output']);
  assert.deepEqual(counted.filter(s => s.id === 'check').map(s => [s.values.i, s.result]), [[1, true], [2, true], [3, false]]);
  assert.deepEqual(counted.at(-1).values, {});
  assert.deepEqual(counted.at(-1).output, ['Blink!', 'Blink!', 'Fertig.']);
  assert.deepEqual(trace('variable').at(-1).values, { sekunden: 3 });
});
