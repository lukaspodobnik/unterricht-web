import { Drill } from "./wasm/zehnfingertrainer.js";
import { createKeyboard, keyName, typingKey } from "./keyboard.js";

export function prepareDrill({ stage, focus, seed, on, finish }) {
  const round = new Drill(stage, focus, seed);
  const target = Array.from(round.text());
  const strip = document.getElementById("sequence");
  const hint = document.getElementById("drill-hint");
  const help = document.getElementById("show-keyboard");
  const keyboard = document.getElementById("keyboard");
  const finger = document.getElementById("finger");
  const highlight = createKeyboard(keyboard);
  const counter = document.getElementById("counter");
  const instructions = document.getElementById("instructions");
  const caps = target.map((letter) => {
    const span = document.createElement("span");
    span.textContent = letter === " " ? "␣" : letter;
    if (letter === " ") span.className = "word-space";
    return span;
  });
  strip.replaceChildren(...caps);
  let running = false;
  function showTarget() {
    const index = round.position();
    strip.setAttribute("aria-label", "Nächste Taste: " + keyName(target[index]));
    caps[index].classList.add("current");
    finger.textContent = highlight(target[index]);
    counter.textContent = index + " / " + target.length + " Zeichen";
  }
  function showHelp() {
    keyboard.hidden = finger.hidden = !help.checked;
  }
  instructions.textContent = focus
    ? "Übe diese Tasten noch einmal: " + Array.from(focus, keyName).join(", ") + "."
    : "Tippe die Zeichenfolge in deinem Tempo. Bei einem Fehlgriff bleibt das Zeichen markiert.";
  showTarget();
  showHelp();
  hint.textContent = "␣ steht für die Leertaste.";
  strip.classList.remove("mistake");
  on(help, "change", () => { showHelp(); if (running) strip.focus(); });
  on(strip, "blur", () => {
    if (running) hint.textContent = "Klicke zum Weiterschreiben in die Zeichenfolge.";
  });
  on(strip, "focus", () => { hint.textContent = "␣ steht für die Leertaste."; });
  on(strip, "keydown", (event) => {
    if (!running || !typingKey(event)) return;
    event.preventDefault();
    if (event.repeat) return;
    const index = round.position();
    const correct = round.press(event.key);
    strip.classList.toggle("mistake", !correct);
    if (!correct) {
      hint.textContent = "Versuche es noch einmal. Gesucht ist " + keyName(target[index]) + ".";
      return;
    }
    caps[index].classList.replace("current", "done");
    hint.textContent = "␣ steht für die Leertaste.";
    if (round.position() < target.length) { showTarget(); return; }
    running = false;
    const first = round.first_try();
    finish([
      ["Beim ersten Versuch", first + " / " + target.length],
      ["Trefferquote", Math.round(first * 100 / target.length) + " %"],
    ], round.difficult_keys());
  });
  return {
    start() { running = true; strip.focus(); },
    dispose() { round.free(); },
  };
}
