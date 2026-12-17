// Optional mit Playwright und laufendem lokalem Server, siehe docs/planung/maustrainer.md.
const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

async function center(locator) {
  const { x, y, width, height } = await locator.boundingBox();
  assert.equal(width, height);
  return [x + width / 2, y + height / 2];
}

test("Gemischte Mausaktionen, Unterbrechungen und Nachtraining", async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, hasTouch: true });
  page.setDefaultTimeout(4000);
  await page.goto(process.env.MAUSTRAINER_URL);
  const target = page.locator("#target");
  const ring = page.locator("#ring");
  const read = (selector) => page.locator(selector).innerText();

  async function drag(from, to) {
    await page.mouse.move(...from);
    await page.mouse.down();
    await page.mouse.move(...to, { steps: 4 });
    await page.mouse.up();
  }

  for (const [level, width, height, min, max, extra] of [
    ["Leicht", 1366, 768, 84, 96, 36],
    ["Mittel", 1024, 640, 62, 74, 26],
    ["Schwer", 2560, 1350, 44, 56, 18],
    ["Extrem", 460, 1000, 32, 40, 12],
    ["Extrem", 1920, 1080, 32, 40, 12],
  ]) {
    const retry = level === "Schwer" || level === "Extrem";
    await page.setViewportSize({ width, height });
    await page.selectOption("#level", { label: level });
    const examples = await page.locator("#examples .disc").evaluateAll((discs) =>
      discs.map((d) => [d.offsetWidth, d.offsetHeight]));
    assert.equal(examples.length, 3);
    assert.ok(examples.every(([w, h]) => w > 0 && w === h && w === examples[0][0]));
    await page.click("#start");
    await page.touchscreen.tap(...await center(target));
    assert.match(await read("#hint"), /Maus/);
    let drags = 0;
    for (let step = 0; step < 18; step++) {
      const expected = step + " / 18 Aufgaben";
      assert.equal(await read("#counter"), expected);
      const from = await center(target);
      const size = (await target.boundingBox()).width;
      assert.ok(size >= min && size <= max);
      if (await ring.isVisible()) {
        assert.equal((await ring.boundingBox()).width, size + extra);
        assert.ok((await target.locator("svg").boundingBox()).width >= 20);
        if (drags === 0) {
          // Auf breiten Bildschirmen verschiebt sich das Feld bei gleicher Größe.
          await page.mouse.move(...from);
          await page.mouse.down();
          await page.mouse.move(4, 4, { steps: 3 });
          await page.setViewportSize({ width: width - 80, height: height + 40 });
          await page.locator("#field.holding").waitFor({ state: "hidden" });
          await page.mouse.up();
          await page.setViewportSize({ width, height });
          await page.waitForFunction(([x, y]) => {
            const box = document.querySelector("#target").getBoundingClientRect();
            return box.x + box.width / 2 === x && box.y + box.height / 2 === y;
          }, from);
        }
        if (retry && drags === 1) {
          await drag(from, [4, 4]);
          assert.match(await read("#hint"), /Außerhalb/);
          assert.equal(await read("#counter"), expected);
          assert.deepEqual(await center(target), from);
        }
        await drag(from, await center(ring));
        drags++;
      } else {
        assert.ok(await target.evaluate((node) => parseFloat(getComputedStyle(node).fontSize) >= 16));
        // Auch beim Einzelklick darf ein zusätzlicher Klick die nächste Aufgabe nicht belasten.
        await page.mouse.dblclick(...from);
      }
    }
    assert.equal(drags, 6);
    assert.equal(await read("#result-context"), "Ziele treffen · " + level);
    assert.equal(await read("#first"), retry ? "17 / 18" : "18 / 18");
    if (retry) {
      assert.equal(await read("#focused"), "Ziehen üben");
      await page.click("#focused");
      for (let i = 0; i < 6; i++) {
        const size = (await target.boundingBox()).width;
        assert.ok(size >= min && size <= max);
        await drag(await center(target), await center(ring));
      }
      assert.equal(await read("#result-context"), "Ziehen · " + level);
      assert.equal(await read("#first"), "6 / 6");
    }
    await page.click("#again");
    await page.click("#cancel");
    assert.equal(await read("#counter"), "18 Aufgaben");
  }
});
