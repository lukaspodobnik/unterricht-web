import init, { level_count, level_label } from "./wasm/zehnfingertrainer.js";
import { keyName } from "./keyboard.js";
import { prepareDrill } from "./drill.js";
import { prepareRain } from "./rain.js";
import { prepareExam } from "./exam.js";

const modes = {
  drill: { title: "Grifftraining", start: "Training starten", prepare: prepareDrill },
  rain: { title: "Fallende Buchstaben", start: "Spiel starten", prepare: prepareRain },
  exam: { title: "Abschreibtest", start: "Test starten (Enter)", prepare: prepareExam },
};

function mount() {
  const level = document.getElementById("level");
  const buttons = Array.from(document.querySelectorAll(".mode-switch button"));
  const start = document.getElementById("start");
  const cancel = document.getElementById("cancel");
  const workspace = document.getElementById("workspace");
  const results = document.getElementById("results");
  const focused = document.getElementById("focused");
  const again = document.getElementById("again");
  for (let i = 0; i < level_count(); i++) level.add(new Option((i + 1) + " · " + level_label(i), i));

  let mode = "drill";
  let focus = "";
  let difficult = "";
  let session;
  let listeners;

  function lockSettings(locked) {
    level.disabled = locked;
    for (const button of buttons) button.disabled = locked;
  }

  function finish(metrics, keys) {
    difficult = keys;
    const list = document.getElementById("metrics");
    list.replaceChildren();
    for (const [label, value] of metrics) {
      const pair = document.createElement("div");
      const term = document.createElement("dt");
      const result = document.createElement("dd");
      term.textContent = label;
      result.textContent = value;
      pair.append(term, result);
      list.append(pair);
    }
    const note = document.getElementById("difficult");
    note.textContent = keys ? "Tasten zum Wiederholen: " + Array.from(keys, keyName).join(", ") : "";
    note.hidden = focused.hidden = !keys;
    document.getElementById("result-context").textContent =
      modes[mode].title + " · Lernstufe " + (level.selectedIndex + 1);
    workspace.hidden = true;
    results.hidden = false;
    lockSettings(false);
    document.getElementById("result-title").focus();
  }

  function prepare() {
    listeners?.abort();
    session?.dispose?.();
    listeners = new AbortController();
    const on = (target, type, callback) => target.addEventListener(type, callback, { signal: listeners.signal });
    results.hidden = true;
    workspace.hidden = false;
    document.getElementById("comparison").hidden = true;
    document.getElementById("timing").hidden = true;
    document.getElementById("submit-copy").hidden = true;
    for (const button of buttons) {
      const selected = button.value === mode;
      button.setAttribute("aria-pressed", String(selected));
      document.getElementById(button.value + "-panel").hidden = !selected;
    }
    lockSettings(false);
    document.getElementById("exam-duration").hidden = mode !== "exam";
    start.textContent = modes[mode].start;
    start.hidden = false;
    cancel.hidden = true;
    document.getElementById("round-title").textContent = modes[mode].title;
    session = modes[mode].prepare({
      stage: level.selectedIndex, focus, seed: crypto.getRandomValues(new Uint32Array(1))[0], on, finish,
    });
  }

  function begin() {
    start.hidden = true;
    cancel.hidden = false;
    lockSettings(true);
    session.start();
  }

  for (const button of buttons) button.addEventListener("click", () => {
    mode = button.value;
    focus = "";
    prepare();
    if (mode === "exam") start.focus();
  });
  level.addEventListener("change", () => { focus = ""; prepare(); });
  start.addEventListener("click", begin);
  document.addEventListener("keydown", (event) => {
    if (mode !== "exam" || workspace.hidden || start.hidden || event.key !== "Enter" ||
        event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    // Links, Auswahllisten und Schaltflächen behalten ihre eigene Enter-Bedienung.
    if (event.target.closest('a, button, select, textarea, input:not([name="minutes"]), [contenteditable="true"]')) return;
    event.preventDefault();
    begin();
  });
  cancel.addEventListener("click", () => { prepare(); start.focus(); });
  again.addEventListener("click", () => { prepare(); begin(); });
  focused.addEventListener("click", () => {
    mode = "drill";
    focus = difficult;
    prepare();
    begin();
  });
  prepare();
}

try {
  await init();
  mount();
  document.getElementById("load-status").hidden = true;
  document.getElementById("training").hidden = false;
} catch (error) {
  document.getElementById("load-status").textContent = "Der Trainer konnte nicht geladen werden. Lade die Seite erneut.";
  console.error(error);
}
