import { assess, exam_text } from "./wasm/zehnfingertrainer.js";

function showComparison(steps, reference, answer) {
  const diff = document.getElementById("diff");
  const text = Array.from(reference);
  const typed = Array.from(answer);
  let i = 0, j = 0;
  diff.replaceChildren();
  function mark(tag, char) {
    const span = document.createElement(tag);
    span.textContent = char === " " ? "␣" : char;
    diff.append(span);
  }
  for (const step of steps) {
    if (step === "=") { diff.append(text[i++]); j++; continue; }
    if (step !== "-") mark("del", typed[j++]);
    if (step !== "+") mark("ins", text[i++]);
  }
  document.getElementById("comparison").hidden = false;
}

export function prepareExam({ stage, on, finish }) {
  const sample = exam_text(stage);
  const input = document.getElementById("copy");
  const submit = document.getElementById("submit-copy");
  document.getElementById("sample").textContent = sample;
  document.getElementById("instructions").textContent =
    "Schreibe die ganze Vorlage ab. Die Zeit läuft ab Testbeginn. Du kannst bis zur Abgabe korrigieren.";
  document.getElementById("counter").textContent = Array.from(sample).length + " Zeichen";
  input.value = "";
  input.maxLength = sample.length * 2;
  input.disabled = submit.disabled = true;
  let started;
  on(input, "input", () => { submit.disabled = !input.value.trim(); });
  for (const event of ["paste", "drop"]) on(input, event, (e) => e.preventDefault());
  on(input, "beforeinput", (e) => {
    if (["insertFromPaste", "insertFromDrop"].includes(e.inputType)) e.preventDefault();
  });
  on(submit, "click", () => {
    const seconds = (performance.now() - started) / 1000;
    const result = assess(stage, input.value, seconds);
    const number = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });
    finish([
      ["Anschläge/min", number.format(result.per_minute)],
      ["Fehler / 100 Zeichen", number.format(result.per_hundred)],
      ["Fehler insgesamt", result.errors],
    ], result.difficult_keys());
    const timing = document.getElementById("timing");
    timing.textContent = result.strokes + " Vorlagenanschläge in " + number.format(seconds) +
      " Sekunden. Erforderliche Umschaltungen zählen mit. Ausgelassene Zeichen bringen keine Anschläge.";
    timing.hidden = false;
    showComparison(result.alignment(), sample, input.value);
    result.free();
  });
  return {
    start() {
      started = performance.now();
      input.disabled = submit.hidden = false;
      input.focus();
    },
  };
}
