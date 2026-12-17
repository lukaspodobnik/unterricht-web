const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../web/js/java-workspaces.js'), 'utf8');

// Die gemeinsame Einbettung ohne die externe IDE ausführen.
function editorFixture(tests) {
  let message, focus, scroll = 0;
  const control = () => ({
    addEventListener(type, fn) { this[type] = fn; },
    setAttribute(name, value) { this[name] = value; },
    focus() { focus = this; }
  });
  const frames = [];
  const dialog = {
    ...control(),
    querySelector: key => elements[key],
    append(element) { if (element.className === 'java-workspace') frames.push(element); },
    close() { this.open = this.modal = false; },
    showModal() { this.open = this.modal = true; },
    matches: () => dialog.modal
  };
  const elements = {
    '[data-java-initial]': { textContent: 'println("Hallo");', closest: () => ({}) },
    '[data-java-tests]': tests && { content: { textContent: tests } },
    '[data-java-status]': {},
    '[data-java-frame]': dialog,
    '[data-java-open]': control(),
    '[data-java-expand]': { ...control(), getBoundingClientRect: () => ({ top: 100 - scroll, height: 44 }) },
    '[data-java-back]': control(),
    '[data-java-toggle]': control(),
    '[data-java-label]': {},
    '.java-brief': { hidden: true, hasChildNodes: () => false, querySelectorAll: () => [] }
  };
  const task = {
    style: {}, append() {},
    dataset: { javaTask: 'licht' },
    querySelector: key => elements[key],
    closest: key => ['section', '[data-task-id]'].includes(key) ?
      { querySelector: () => ({ textContent: 'Aufgabe 3' }), children: [] } : null,
  };
  const document = { querySelectorAll: () => [task], createElement: () => ({ ...control(), dataset: {} }) };
  const window = {
    innerHeight: 900,
    addEventListener(type, handler) { if (type === "message") message = handler; },
    scrollBy({ top }) { scroll += top; }
  };
  vm.runInNewContext(source, { document, window, location: { origin: 'https://example.org' } });
  assert.equal(frames.length, 0);
  elements['[data-java-open]'].click();
  return { elements, dialog, frames, document, window, message, control, focus: () => focus, scroll: () => scroll };
}

function openEditor(tests, access) {
  const { elements, frames: [frame], document, window, message } = editorFixture(tests);
  const files = [];
  document.querySelector = () => ({ setAttribute() {}, append: file => files.push(file) });
  const [, script] = frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/);
  vm.runInNewContext(script, { document, window });
  if (!access) return files;
  frame.contentWindow = { online_ide_access: { getIDE: () => access } };
  message({ origin: 'https://example.org', source: frame.contentWindow, data: { type: 'uw-java-ready', id: 'licht' } });
  return elements['[data-java-status]'].textContent;
}

test('Großansicht behält Editor und Testdatei, Rückweg und Escape stellen Fokus und Position wieder her', () => {
  const { elements, dialog, frames, control, focus, window, scroll } = editorFixture('class Tests {}');
  const [frame] = frames;
  const expand = elements['[data-java-expand]'];
  const back = elements['[data-java-back]'];
  const instructions = elements['.java-brief'];
  frame.contentWindow = control();
  frame.load();
  for (const exit of [back.click, () => dialog.cancel({ preventDefault() {} }),
    () => frame.contentWindow.keydown({ key: 'Escape', preventDefault() {} })]) {
    expand.click();
    assert.equal(focus(), back);
    elements['[data-java-toggle]'].click();
    assert.equal(instructions.hidden, false);
    frame.contentWindow.keydown({ key: 'Escape', defaultPrevented: true });
    assert.equal(dialog.modal, true);
    window.scrollBy({ top: 50 });
    exit();
    assert.equal(dialog.modal, false);
    assert.equal(dialog.open, true);
    assert.equal(instructions.hidden, true);
    assert.equal(focus(), expand);
    assert.equal(scroll(), 0);
    assert.deepEqual(frames, [frame]);
    assert.match(frame.srcdoc, /Tests\.java/);
  }
});

test('Nach der Drehung bleibt die fokussierte Schaltfläche im Fenster', () => {
  const { elements, window } = editorFixture();
  const expand = elements['[data-java-expand]'];
  window.scrollBy({ top: -700 });
  expand.click();
  window.innerHeight = 600;
  elements['[data-java-back]'].click();
  const box = expand.getBoundingClientRect();
  assert.ok(box.top >= 0 && box.top + box.height <= window.innerHeight);
});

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
