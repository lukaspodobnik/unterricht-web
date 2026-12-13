import { Rain } from "./wasm/zehnfingertrainer.js";
import { typingKey } from "./keyboard.js";

export function prepareRain({ stage, seed, on, finish }) {
  const sky = document.getElementById("sky");
  const drops = document.getElementById("drops");
  const pace = document.getElementById("pace");
  const counter = document.getElementById("counter");
  document.getElementById("instructions").textContent =
    "Tippe die fallenden Zeichen, bevor sie den Boden erreichen. Eine Runde dauert 60 Sekunden. ␣ steht für die Leertaste.";
  let round = new Rain(stage, pace.selectedIndex, seed);
  let frame;
  let started;
  function draw() {
    const count = round.count();
    while (drops.childElementCount > count) drops.lastChild.remove();
    for (let i = 0; i < count; i++) {
      let node = drops.children[i];
      if (!node) {
        node = document.createElement("span");
        node.className = "drop";
        drops.append(node);
      }
      const char = round.letter(i);
      const label = char === " " ? "␣" : char;
      if (node.textContent !== label) node.textContent = label;
      node.style.left = ((round.lane(i) + 0.5) / 6 * 100) + "%";
      node.style.top = (round.progress(i) * 100) + "%";
    }
    const score = Math.ceil(round.remaining_ms() / 1000) + " s · " + round.hits() + " Treffer";
    if (counter.textContent !== score) counter.textContent = score;
  }
  function advance() {
    round.advance(Math.floor(performance.now() - started));
    if (round.remaining_ms() > 0) return true;
    started = undefined;
    cancelAnimationFrame(frame);
    finish([["Getroffen", round.hits()], ["Verpasst", round.missed()], ["Falsche Eingaben", round.wrong()]], round.difficult_keys());
    return false;
  }
  function animate() {
    if (!advance()) return;
    draw();
    frame = requestAnimationFrame(animate);
  }
  on(sky, "keydown", (event) => {
    if (started === undefined || !typingKey(event)) return;
    event.preventDefault();
    if (event.repeat || !advance()) return;
    round.press(event.key);
    draw();
  });
  pace.disabled = false;
  round.advance(0);
  draw();
  return {
    start() {
      round.free();
      round = new Rain(stage, pace.selectedIndex, seed);
      pace.disabled = true;
      started = performance.now();
      sky.focus();
      animate();
    },
    dispose() { cancelAnimationFrame(frame); round.free(); },
  };
}
