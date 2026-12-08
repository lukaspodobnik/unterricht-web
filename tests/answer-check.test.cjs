const { test } = require('node:test');
const assert = require('node:assert/strict');
const { matches } = require('../web/js/answer-check.js');

test('Ergebnisfelder akzeptieren Dezimalkomma, aber weder leere Felder als 0 noch Teilzahlen', () => {
  assert.equal(matches(' 24,0 ', '24', true), true);
  assert.equal(matches('2.5', '2.5', true), true);
  for (const text of ['', ' ', '0abc', '0x00', 'NaN']) assert.equal(matches(text, '0', true), false);
  assert.equal(matches('0', '0', true), true);
  assert.equal(matches(' Buchtitel ', 'Buchtitel', false), true);
  assert.equal(matches('Titel', 'Buchtitel', false), false);
});
