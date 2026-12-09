const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Unteraufgaben verwenden auch in den ausgelieferten Codekommentaren Buchstaben', () => {
  const root = path.join(__dirname, '../web/informatik');
  const pages = fs.readdirSync(root, { recursive: true }).filter(file => file.endsWith('.html'));
  let starters = 0;
  for (const file of pages) {
    const page = fs.readFileSync(path.join(root, file), 'utf8');
    assert.doesNotMatch(page, /class="(?:program-orders|oop-slide-orders)\b/, file);
    assert.doesNotMatch(page, /\bAufgabe\s+\d+\.\d+\b/, file);
    for (const match of page.matchAll(/<code\b[^>]*\bdata-java-initial\b[^>]*>([\s\S]*?)<\/code>/g)) {
      starters++;
      for (const line of match[1].split('\n')) {
        assert.doesNotMatch(line, /\/\/\s*(?:Teilaufgabe\s+)?(?:\d+\.\d+\b|\d+[.):]\s)/, file + ' — ' + line.trim());
      }
    }
  }
  assert.ok(starters > 0, 'Keine Java-Programmvorlagen gefunden');
});
