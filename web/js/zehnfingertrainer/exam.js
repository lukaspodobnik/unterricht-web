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
  for (const [run] of steps.matchAll(/=+|[~+-]/g)) {
    if (run[0] === "=") {
      diff.append(text.slice(i, i + run.length).join(""));
      i += run.length;
      j += run.length;
    } else {
      if (run !== "-") mark("del", typed[j++]);
      if (run !== "+") mark("ins", text[i++]);
    }
  }
  document.getElementById("comparison").hidden = steps.length === 0;
}

// Die Vorlage folgt der Schreibposition. Der Text bleibt auch manuell scrollbar.
function followCaret(sample, offset) {
  const text = sample.firstChild;
  const range = document.createRange();
  range.setStart(text, Math.min(offset, text.length - 1));
  range.setEnd(text, range.startOffset + 1);
  const letter = range.getBoundingClientRect();
  const box = sample.getBoundingClientRect();
  if (letter.bottom > box.bottom - 8 || letter.top < box.top + 6) {
    sample.scrollTop += letter.top - box.top - box.height / 3;
  }
}

function clockLabel(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000);
  return "Restzeit " + Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

export function prepareExam({ stage, on, finish }) {
  const input = document.getElementById("copy");
  const submit = document.getElementById("submit-copy");
  const sample = document.getElementById("sample");
  const duration = document.getElementById("exam-duration");
  const counter = document.getElementById("counter");
  const instructions = document.getElementById("instructions");
  let limit, preparedMinutes, started, timer;
  let accepted = "";

  function prepareText() {
    preparedMinutes = Number(duration.querySelector(":checked").value);
    limit = preparedMinutes * 60_000;
    instructions.textContent = "Schreibe ab, bis die Zeit abläuft. Für einen Zeilenwechsel genügt ein Leerzeichen.";
    sample.textContent = exam_text(stage, preparedMinutes);
    sample.scrollTop = 0;
    counter.textContent = clockLabel(limit);
  }

  function end(elapsed) {
    if (started === undefined) return;
    started = undefined;
    clearTimeout(timer);
    input.disabled = submit.disabled = true;
    const seconds = elapsed / 1000;
    // Ein Zeilenwechsel oder Absatz zählt wie ein Leerzeichen.
    const reference = sample.textContent.replaceAll("\n", " ");
    const answer = accepted.replaceAll("\n", " ");
    const result = assess(stage, reference, answer, seconds);
    const number = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });
    finish([
      ["Anschläge/min", number.format(result.per_minute)],
      ["Fehler / 100 Zeichen", accepted.length ? number.format(result.per_hundred) : "–"],
      ["Fehler insgesamt", result.errors],
    ], result.difficult_keys());
    const timing = document.getElementById("timing");
    timing.textContent = limit / 60_000 + "-Minuten-Test. " + (elapsed < limit ? "Vorzeitig abgegeben. " : "") + result.strokes +
      " Vorlagenanschläge in " + number.format(seconds) + " Sekunden. Erforderliche Umschaltungen zählen mit.";
    timing.hidden = false;
    showComparison(result.alignment(), reference, answer);
    result.free();
  }

  function updateClock() {
    clearTimeout(timer);
    if (started === undefined) return;
    const left = Math.max(0, limit - (performance.now() - started));
    counter.textContent = clockLabel(left);
    if (left === 0) { end(limit); return; }
    timer = setTimeout(updateClock, Math.ceil(left % 1000 || 1000));
  }
  // Ein Hintergrund-Tab kann verspätete Timer erhalten. Auch beim Eintreffen
  // einer Eingabe gilt dieselbe Frist wie bei der automatischen Abgabe.
  function expired() {
    if (started === undefined) return true;
    if (performance.now() - started < limit) return false;
    updateClock();
    return true;
  }

  duration.disabled = false;
  input.value = "";
  input.disabled = submit.disabled = true;
  prepareText();
  on(duration, "change", prepareText);
  on(document, "visibilitychange", updateClock);
  for (const event of ["paste", "drop"]) on(input, event, e => e.preventDefault());
  on(input, "beforeinput", e => {
    if (expired() || ["insertFromPaste", "insertFromDrop"].includes(e.inputType)) e.preventDefault();
  });
  on(input, "input", () => {
    if (expired()) { input.value = accepted; return; }
    accepted = input.value;
    submit.disabled = !accepted.trim();
    const text = sample.firstChild;
    if (accepted.length + 80 >= text.length) {
      // Das nächste Stück kommt aus derselben laufenden Vorlage. Die Uhr läuft weiter.
      const longer = exam_text(stage, ++preparedMinutes);
      text.appendData(longer.slice(text.length));
    }
    followCaret(sample, input.selectionStart);
  });
  on(submit, "click", () => { if (!expired()) end(Math.min(limit, performance.now() - started)); });
  return {
    start() {
      duration.disabled = true;
      input.disabled = submit.hidden = false;
      started = performance.now();
      input.focus();
      updateClock();
    },
    dispose() { clearTimeout(timer); started = undefined; },
  };
}
