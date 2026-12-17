const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../web/js/java-workspaces.js'), 'utf8');

// Den eingebetteten Dateiaufbau ohne die externe IDE ausführen.
function openEditor(tests) {
  let open, frame;
  const elements = {
    '[data-java-initial]': { textContent: 'println("Hallo");', closest: () => ({}) },
    '[data-java-tests]': tests && { content: { textContent: tests } },
    '[data-java-status]': {},
    '[data-java-frame]': { append(element) { frame = element; } },
    '[data-java-open]': { setAttribute() {}, addEventListener(_, fn) { open = fn; } }
  };
  const task = {
    dataset: { javaTask: 'licht' },
    querySelector: key => elements[key],
    closest: key => key === 'section' ? { querySelector: () => ({ textContent: 'Licht' }) } : null,
  };
  const document = { querySelectorAll: () => [task], createElement: () => ({ dataset: {} }) };
  const window = { addEventListener() {} };
  vm.runInNewContext(source, { document, window, location: { origin: 'https://example.org' } });
  assert.equal(frame, undefined);
  open();
  const files = [];
  document.querySelector = () => ({ setAttribute() {}, append: file => files.push(file) });
  const [, script] = frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/);
  vm.runInNewContext(script, { document, window });
  return files;
}

test('Ohne Tests bleibt Programm.java die einzige Datei und ist bearbeitbar', () => {
  const files = openEditor();
  assert.equal(files.length, 1);
  assert.equal(files[0].title, 'Programm.java');
  assert.equal(files[0].textContent, 'println("Hallo");');
  assert.equal(files[0].dataset.onlineIde, undefined);
});

test('Nur die getrennte Testklasse ist schreibgeschützt und erhält ihren Java-Text', () => {
  const code = 'class Tests {\n  String text = "</script> & <";\n}';
  const files = openEditor(code);
  assert.deepEqual(files.map(f => f.title), ['Programm.java', 'Tests.java']);
  assert.equal(files[0].dataset.onlineIde, undefined);
  assert.equal(files[1].type, 'text/plain');
  assert.equal(files[1].dataset.onlineIde, "{'readOnly': true}");
  assert.equal(files[1].textContent, code);
});
