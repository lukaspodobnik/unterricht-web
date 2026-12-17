import init, { Action, Feedback, Round } from "./wasm/maustrainer.js";

const actions = [
  { type: "single", symbol: "1×", label: "Einzelklicks", text: "Klicke einmal auf den Kreis." },
  { type: "double", symbol: "2×", label: "Doppelklicks", text: "Klicke zweimal schnell auf dieselbe Stelle im Kreis." },
  { type: "drag", symbol: "", label: "Ziehen", text: "Ziehe den Kreis mit gedrückter Maustaste in den Ring." },
];

function position(node, circle) {
  node.style.setProperty("--size", circle.diameter + "px");
  node.style.left = circle.x + "px";
  node.style.top = circle.y + "px";
}

export async function startTrainer() {
  await init();
  const byId = (id) => document.getElementById(id);
  const field = byId("field");
  const target = byId("target");
  const ring = byId("ring");
  const level = byId("level");
  const hint = byId("hint");
  const instructions = byId("instructions");
  const start = byId("start");
  const cancel = byId("cancel");
  const focused = byId("focused");
  let round, goal, destination, press, focus, difficult;

  function message(text, error = false) {
    hint.textContent = text;
    hint.classList.toggle("error", error);
  }

  function showTask() {
    goal?.free();
    destination?.free();
    const action = round.action();
    const { type, symbol, text } = actions[action];
    byId("counter").textContent = round.completed() + " / " + round.total() + " Aufgaben";
    instructions.textContent = text;
    target.className = "disc " + type;
    target.querySelector("span").textContent = symbol;
    target.querySelector("span").hidden = !symbol;
    target.querySelector("svg").toggleAttribute("hidden", !!symbol);
    goal = round.target();
    position(target, goal);
    destination = action === Action.Drag ? round.ring() : null;
    ring.hidden = !destination;
    if (destination) position(ring, destination);
  }

  function clearPress() {
    if (!press) return;
    const { id } = press;
    press = null;
    if (field.hasPointerCapture(id)) field.releasePointerCapture(id);
    field.classList.remove("holding");
    ring.classList.remove("ready");
    position(target, goal);
  }

  function interrupt() {
    if (!round) return;
    clearPress();
    round.interrupt();
    target.classList.remove("waiting");
    message("");
  }

  function resize() {
    if (!round) return;
    interrupt();
    round.resize(field.clientWidth, field.clientHeight);
    showTask();
  }
  new ResizeObserver(resize).observe(field);

  function begin(action) {
    focus = action;
    round = new Round(level.selectedIndex, crypto.getRandomValues(new Uint32Array(1))[0], focus);
    byId("results").hidden = true;
    byId("workspace").hidden = false;
    byId("examples").hidden = start.hidden = level.disabled = true;
    cancel.hidden = target.hidden = false;
    resize();
    cancel.focus({ preventScroll: true });
    byId("workspace").scrollIntoView({ block: "nearest" });
  }

  function stop() {
    clearPress();
    round?.free();
    goal?.free();
    destination?.free();
    round = goal = destination = null;
    target.hidden = ring.hidden = cancel.hidden = true;
    byId("examples").hidden = start.hidden = level.disabled = false;
    byId("workspace").hidden = false;
    byId("results").hidden = true;
    byId("counter").textContent = Round.standard_total() + " Aufgaben";
    instructions.textContent = "Benutze die linke Maustaste.";
    message("");
  }

  function finish() {
    const total = round.total();
    const first = round.first_try();
    const title = focus === undefined ? "Ziele treffen" : actions[focus].label;
    byId("result-context").textContent = title + " · " + level.value;
    byId("first").textContent = first + " / " + total;
    byId("rate").textContent = Math.round(first * 100 / total) + " %";
    const details = byId("breakdown");
    details.hidden = focus !== undefined;
    details.textContent = actions.map(({ label }, i) => label + " " + round.correct(i) + " / " + round.count(i)).join("  ·  ");
    difficult = round.difficult();
    focused.hidden = difficult === undefined || focus !== undefined;
    if (!focused.hidden) focused.textContent = actions[difficult].label + " üben";
    stop();
    byId("workspace").hidden = true;
    byId("results").hidden = false;
    byId("result-title").focus();
  }

  function point(event) {
    const box = field.getBoundingClientRect();
    return { x: event.clientX - box.left - field.clientLeft, y: event.clientY - box.top - field.clientTop };
  }

  field.addEventListener("pointerdown", (event) => {
    if (!round || press) return;
    if (event.pointerType !== "mouse" || event.button !== 0) {
      message(event.pointerType === "mouse" ? "Benutze die linke Maustaste." : "Benutze eine Maus.", true);
      return;
    }
    const { x, y } = point(event);
    const grabbed = goal.contains(x, y);
    press = { id: event.pointerId, grabbed, repeated: false, dx: goal.x - x, dy: goal.y - y };
    field.setPointerCapture(event.pointerId);
    if (grabbed && destination) field.classList.add("holding");
  });

  // Nur das Mausereignis liefert die native Klickfolge. Gewertet wird ausschließlich beim Loslassen.
  field.addEventListener("mousedown", (event) => {
    if (press && event.button === 0) press.repeated = event.detail > 1;
  });
  field.addEventListener("pointermove", (event) => {
    if (press?.id !== event.pointerId) return;
    if (event.buttons !== 1) { interrupt(); return; }
    if (!press.grabbed || !destination) return;
    const { x, y } = point(event);
    target.style.left = x + press.dx + "px";
    target.style.top = y + press.dy + "px";
    ring.classList.toggle("ready", destination.contains(x, y));
  });
  field.addEventListener("pointerup", (event) => {
    if (press?.id !== event.pointerId) return;
    if (event.button !== 0) { interrupt(); return; }
    const { x, y } = point(event);
    const feedback = round.release(press.grabbed, x, y, press.repeated);
    clearPress();
    if (feedback === Feedback.Ignore) return;
    target.classList.toggle("waiting", feedback === Feedback.AwaitSecond || feedback === Feedback.RetryDouble);
    switch (feedback) {
      case Feedback.Miss:
        message("Daneben. Versuche es noch einmal.", true);
        break;
      case Feedback.MissedDrop:
        message("Außerhalb des Rings losgelassen.", true);
        break;
      case Feedback.AwaitSecond:
        message("Erster Klick erkannt.");
        break;
      case Feedback.RetryDouble:
        message("Noch kein Doppelklick. Halte die Maus ruhig.", true);
        break;
      case Feedback.Hit:
        if (round.completed() === round.total()) { finish(); return; }
        message("✓ Getroffen");
        showTask();
    }
  });
  for (const type of ["pointercancel", "lostpointercapture"]) {
    field.addEventListener(type, (event) => { if (press?.id === event.pointerId) interrupt(); });
  }
  field.addEventListener("contextmenu", (event) => { if (round) event.preventDefault(); });
  // Auch bei unveränderter Feldgröße kann sich der Arbeitsbereich verschieben.
  window.addEventListener("resize", interrupt);
  window.addEventListener("blur", interrupt);
  document.addEventListener("visibilitychange", interrupt);
  document.addEventListener("keydown", (event) => {
    if (round && event.key === "Escape") {
      if (press) interrupt();
      else { stop(); start.focus(); }
    }
  });
  // Ein zweiter Klick darf keine gerade eingeblendete Schaltfläche auslösen.
  function button(node, run) {
    node.addEventListener("click", (event) => { if (event.detail <= 1) run(); });
  }
  button(start, () => begin());
  button(cancel, () => { stop(); start.focus(); });
  button(byId("again"), () => begin(focus));
  button(focused, () => begin(difficult));
  button(byId("back"), () => { stop(); level.focus(); });
  stop();
}
