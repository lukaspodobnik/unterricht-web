const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../web/js/java-workspaces.js'), 'utf8');

// Den eingebetteten Dateiaufbau ohne die externe IDE ausführen.
function openEditor(tests, access) {
  let open, frame, message;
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
  const window = { addEventListener(type, handler) { if (type === "message") message = handler; } };
  vm.runInNewContext(source, { document, window, location: { origin: 'https://example.org' } });
  assert.equal(frame, undefined);
  open();
  const files = [];
  document.querySelector = () => ({ setAttribute() {}, append: file => files.push(file) });
  const [, script] = frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/);
  vm.runInNewContext(script, { document, window });
  if (!access) return files;
  frame.contentWindow = { online_ide_access: { getIDE: () => access } };
  message({ origin: 'https://example.org', source: frame.contentWindow, data: { type: 'uw-java-ready', id: 'licht' } });
  return elements['[data-java-status]'].textContent;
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

test('Bei altem Arbeitsstand nur die fehlende Testklasse ergänzen', () => {
  const tests = 'class Tests {}';
  const program = { getName: () => 'Programm.java', getText: () => 'int x = 12;' };
  const saved = [program];
  let compiled = 0;
  const compiler = {
    setFiles(files) { assert.equal(files, saved); },
    triggerCompile() { compiled++; }
  };
  const access = {
    getFiles: () => saved,
    ide: {
      addFile: file => ({ ...file, getName: () => file.title, getText: () => file.text }),
      fileExplorer: { addFile: file => saved.push(file), getFiles: () => saved },
      getCompiler: () => compiler
    }
  };
  assert.equal(openEditor(tests, access), '');
  assert.equal(openEditor(tests, access), '');
  assert.equal(compiled, 1);
  assert.equal(saved.length, 2);
  assert.equal(saved[0], program);
  assert.equal(saved[1].readOnly, true);
  assert.equal(saved[1].getText(), tests);
  assert.match(openEditor('class NeueTests {}', access), /weicht/);
  assert.equal(saved[1].getText(), tests);
});

test('Bei geänderter IDE-Schnittstelle bleibt das Programm offen und es erscheint ein Hinweis', () => {
  const access = { getFiles: () => [] };
  assert.match(openEditor('class Tests {}', access), /Testdatei konnte nicht geladen werden/);
});
