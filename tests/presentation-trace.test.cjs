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
  assert.deepEqual(pathOf(trace('if', 80)), ['start', 'check', 'yes', 'output']);
  assert.deepEqual(pathOf(trace('if-else', 20)), ['start', 'check', 'no', 'output']);
  assert.deepEqual(pathOf(trace('if-else', 90)), ['start', 'check', 'yes', 'output']);
  assert.deepEqual(pathOf(trace('else-if', 20)), ['start', 'check-low', 'low']);
  assert.deepEqual(pathOf(trace('else-if', 60)), ['start', 'check-low', 'check-high', 'middle']);
  assert.deepEqual(pathOf(trace('else-if', 80)), ['start', 'check-low', 'check-high', 'high']);
});

test('Kurze Schleifenbeispiele zeigen erneute Prüfung, Fortschaltung und die abschließende falsche Bedingung', () => {
  assert.deepEqual(pathOf(trace('while', 50)), ['start', 'check', 'add', 'check', 'add', 'check', 'output']);
  assert.deepEqual(pathOf(trace('while', 80)), ['start', 'check', 'output']);
  const counted = trace('for');
  assert.deepEqual(pathOf(counted), ['start', 'init', 'check', 'add', 'increment', 'check', 'add', 'increment', 'check', 'output']);
  assert.deepEqual(counted.filter(s => s.id === 'check').map(s => [s.values.i, s.result]), [[1, true], [2, true], [3, false]]);
  assert.deepEqual(counted.at(-1).values, { helligkeit: 50 });
  assert.deepEqual(counted.at(-1).output, ['50']);
  assert.deepEqual(trace('variable').at(-1).values, { helligkeit: 35 });
});
