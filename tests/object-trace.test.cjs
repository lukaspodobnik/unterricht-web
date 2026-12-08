const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createTrace } = require('../web/js/program-trace.js');

const source = fs.readFileSync(path.join(__dirname, '../content/informatik/10/theorie/klassen-objekte.html'), 'utf8');
const program = JSON.parse(source.match(/<script type="application\/json" data-trace-program>([\s\S]*?)<\/script>/)[1]);

test('Jeder Scheinwerfer entsteht bei seinem Konstruktoraufruf und behält seinen eigenen Zustand', () => {
  const trace = createTrace(program);
  assert.deepEqual(trace[0].values, {});
  assert.deepEqual(trace[1].values, { 'links.helligkeit': 20 });
  assert.deepEqual(trace[2].values, { 'links.helligkeit': 20, 'rechts.helligkeit': 80 });
  assert.deepEqual(trace[3].values, { 'links.helligkeit': 35, 'rechts.helligkeit': 80 });
  assert.deepEqual(trace[4].values, { 'links.helligkeit': 35, 'rechts.helligkeit': 85 });
  // Zurückblättern darf keine bereits veränderten Objektzustände zeigen.
  assert.equal(trace[2].values['links.helligkeit'], 20);
  assert.deepEqual(createTrace(program), trace);
});

test('Der Rückgabewert wird gespeichert, ohne die Objekte zu verändern, und erst danach ausgegeben', () => {
  const trace = createTrace(program);
  const read = trace.find((state) => state.id === 'read');
  assert.deepEqual(read.values, { 'links.helligkeit': 35, 'rechts.helligkeit': 85, aktuell: 35 });
  assert.deepEqual(read.output, []);
  assert.deepEqual(trace.at(-1).values, read.values);
  assert.deepEqual(trace.at(-1).output, ['35']);
});
