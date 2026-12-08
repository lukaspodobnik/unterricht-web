const { test } = require('node:test');
const assert = require('node:assert/strict');
const { tokenize } = require('../web/js/java-highlight.js');

test('Java-Farben erhalten Quelltext und unterscheiden Zahlen, Schlüsselwörter und Operatoren', () => {
  const source = 'for (int i = 1; i <= 4; i++) {\n    helligkeit = helligkeit + 15;\n}';
  const tokens = tokenize(source);
  assert.equal(tokens.map(token => token.text).join(''), source);
  assert.deepEqual(tokens.filter(token => token.kind === 'keyword').map(token => token.text), ['for', 'int']);
  assert.deepEqual(tokens.filter(token => token.kind === 'number').map(token => token.text), ['1', '4', '15']);
  assert.equal(tokens.find(token => token.text === '<=').kind, 'operator');
  assert.equal(tokens.find(token => token.text === 'helligkeit').kind, undefined);
});

test('Texte und Kommentare bleiben zusammen, auch mit Schlüsselwörtern und Escape-Zeichen', () => {
  const source = String.raw`String text = "if \\"; // int 42
/* while < 20 */ double wert2 = 0.5; boolean an = true;`;
  const tokens = tokenize(source);
  assert.equal(tokens.map(token => token.text).join(''), source);
  assert.equal(tokens.filter(token => token.kind === 'string').length, 1);
  assert.deepEqual(tokens.filter(token => token.kind === 'comment').map(token => token.text), ['// int 42', '/* while < 20 */']);
  assert.deepEqual(tokens.filter(token => token.kind === 'number').map(token => token.text), ['0.5']);
  assert.equal(tokens.find(token => token.text === 'wert2').kind, undefined);
});
