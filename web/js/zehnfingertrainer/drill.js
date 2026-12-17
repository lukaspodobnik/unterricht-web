import { Drill } from "./wasm/zehnfingertrainer.js";
import { createKeyboard, keyName, typingKey } from "./keyboard.js";

// Das Leerzeichen bleibt am Ende des vorigen Worts auch am Umbruch sichtbar.
function showLines(strip, target, starts) {
  let line, word;
  strip.replaceChildren();
  return target.map((letter, index) => {
    if (index === 0 || starts.has(index)) {
      line = document.createElement("div");
      strip.append(line);
    }
    if (index === 0 || target[index - 1] === " ") {
      word = document.createElement("div");
      line.append(word);
    }
    const span = document.createElement("span");
    span.textContent = letter === " " ? "␣" : letter;
    if (letter === " ") span.className = "word-space";
    word.append(span);
    return span;
  });
}

export function prepareDrill({ stage, focus, seed, on, finish }) {
  const round = new Drill(stage, focus, seed);
  const target = Array.from(round.text());
  const strip = document.getElementById("sequence");
  const hint = document.getElementById("drill-hint");
  const help = document.getElementById("show-keyboard");
  const guide = document.getElementById("finger-guide");
  const finger = document.getElementById("finger");
  const highlight = createKeyboard(guide);
  const counter = document.getElementById("counter");
  const instructions = document.getElementById("instructions");
  const caps = showLines(strip, target, new Set(round.line_starts()));
  let running = false;
  function followLine() {
    const current = caps[round.position()];
    if (current) strip.scrollTop = current.offsetTop - caps[0].offsetTop;
  }
  function focusStrip() {
    strip.focus({ preventScroll: true });
    document.getElementById("drill-panel").scrollIntoView({ block: "nearest", behavior: "instant" });
  }
  function showTarget() {
    const index = round.position();
    strip.setAttribute("aria-label", "Nächste Taste: " + keyName(target[index]));
    caps[index].classList.add("current");
    finger.textContent = highlight(target[index]);
    counter.textContent = index + " / " + target.length + " Zeichen";
    followLine();
  }
  function showHelp() {
    guide.hidden = !help.checked;
    strip.setAttribute("aria-describedby", help.checked ? "drill-hint finger" : "drill-hint");
  }
  instructions.textContent = focus
    ? "Übe diese Tasten noch einmal: " + Array.from(focus, keyName).join(", ") + "."
    : "Tippe die Zeichenfolge in deinem Tempo. Bei einem Fehlgriff bleibt das Zeichen markiert.";
  showTarget();
  showHelp();
  hint.textContent = "␣ steht für die Leertaste.";
  strip.classList.remove("mistake");
  on(window, "resize", followLine);
  on(help, "change", () => { showHelp(); if (running) focusStrip(); });
  on(strip, "blur", () => {
    if (running) hint.textContent = "Klicke in die Tippfolge, um weiterzuschreiben.";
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
      hint.textContent = "Versuche es erneut mit „" + keyName(target[index]) + "“.";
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
    start() { running = true; focusStrip(); },
    dispose() { round.free(); },
  };
}
