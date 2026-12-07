// Eine gemeinsame Schrittfolge für Einblendungen, Tabellen und Folienwechsel.
(() => {
  "use strict";
  const slides = [...document.querySelectorAll(".slide")];
  if (!slides.length) return;
  const deck = document.querySelector(".deck");
  const previous = document.querySelector("[data-slide-previous]");
  const next = document.querySelector("[data-slide-next]");
  const count = document.querySelector("[data-slide-count]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = Math.max(0, slides.findIndex((slide) => "#" + slide.id === location.hash));
  let position = 0;
  let transition = null;

  const tracks = slides.map((slide) => {
    const parts = [];
    const fragments = [...slide.querySelectorAll("[data-reveal]")];
    if (fragments.length) {
      const decorative = new Set(fragments.filter((item) => item.getAttribute("aria-hidden") === "true"));
      parts.push({
        length: Math.max(...fragments.map((item) => Number(item.dataset.reveal))),
        render(step) {
          for (const fragment of fragments) {
            const pending = Number(fragment.dataset.reveal) > step ||
              fragment.hasAttribute("data-hide-at") && step >= Number(fragment.dataset.hideAt);
            fragment.classList.toggle("fragment-pending", pending);
            fragment.inert = pending;
            if (pending || decorative.has(fragment)) fragment.setAttribute("aria-hidden", "true");
            else fragment.removeAttribute("aria-hidden");
          }
        }
      });
    }
    for (const demo of slide.querySelectorAll("[data-query-demo], [data-term-demo]")) {
      const controller = window.UWLessonDemos?.get(demo);
      if (controller) parts.push(controller);
    }
    const track = {
      length: parts.reduce((sum, part) => sum + part.length, 0),
      render(step) {
        for (const part of parts) {
          part.render(Math.max(0, Math.min(step, part.length)));
          step -= part.length;
        }
      }
    };
    track.render(0);
    return track;
  });

  // Für den Zoom bleibt die ausgehende Folie kurz als rein visuelle Kopie stehen.
  // Der tatsächliche Folienzustand wird weiterhin sofort und eindeutig gesetzt.
  function captureSlide(slide) {
    const frame = deck.getBoundingClientRect();
    const bounds = slide.getBoundingClientRect();
    const copy = slide.cloneNode(true);
    copy.removeAttribute("id");
    copy.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
    copy.classList.add("slide-transition-copy");
    copy.inert = true;
    copy.setAttribute("aria-hidden", "true");
    Object.assign(copy.style, {
      left: `${bounds.left - frame.left}px`, top: `${bounds.top - frame.top}px`,
      width: `${bounds.width}px`, height: `${bounds.height}px`
    });
    return { copy, frame, bounds, focus: slide.querySelector("[data-zoom-origin]")?.getBoundingClientRect() };
  }

  function zoomToQuery(snapshot, incoming, reverse) {
    const { copy, frame } = snapshot;
    const focus = reverse ? incoming.querySelector("[data-zoom-origin]").getBoundingClientRect() : snapshot.focus;
    const bounds = reverse ? incoming.getBoundingClientRect() : snapshot.bounds;
    const origin = `${focus.left + focus.width / 2 - bounds.left}px ${focus.top + focus.height / 2 - bounds.top}px`;
    const scale = Math.max(2, Math.min(6, Math.max(frame.width / focus.width, frame.height / focus.height) * 1.1));
    const overlay = document.createElement("div");
    overlay.className = "deck-transition";
    overlay.inert = true;
    overlay.setAttribute("aria-hidden", "true");
    Object.assign(overlay.style, { left: `${frame.left}px`, top: `${frame.top}px`, width: `${frame.width}px`, height: `${frame.height}px` });
    overlay.append(copy);
    document.body.append(overlay);
    deck.classList.add("deck-transitioning");
    const options = { duration: 1600, easing: "cubic-bezier(.3,.65,.25,1)" };
    const zoomFrames = [
      { transform: "scale(1)", transformOrigin: origin, opacity: 1, offset: 0 },
      { transform: `scale(${scale})`, transformOrigin: origin, opacity: 0, offset: 1 }
    ];
    const animations = reverse ? [
      copy.animate([{ opacity: 1 }, { opacity: 0 }], options),
      incoming.animate([...zoomFrames].reverse().map(({ offset, ...frame }) => ({ ...frame, offset: 1 - offset })), options)
    ] : [
      copy.animate(zoomFrames, options),
      incoming.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "scale(1)" }], options)
    ];
    const effect = { cancel() {
      animations.forEach((animation) => animation.cancel());
      overlay.remove();
      deck.classList.remove("deck-transitioning");
      if (transition === effect) transition = null;
    } };
    Promise.all(animations.map((animation) => animation.finished)).then(() => effect.cancel(), () => {});
    return effect;
  }

  function show(index, step = 0, updateURL = true) {
    const last = current;
    transition?.cancel();
    transition = null;
    current = Math.max(0, Math.min(index, slides.length - 1));
    const zoomIn = slides[last].dataset.zoomTo === slides[current].id;
    const zoomOut = slides[current].dataset.zoomTo === slides[last].id;
    const snapshot = last !== current && !reducedMotion.matches && (zoomIn || zoomOut)
      ? captureSlide(slides[last]) : null;
    position = Math.max(0, Math.min(step, tracks[current].length));
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    tracks[current].render(position);
    if (last !== current) {
      deck.scrollTop = 0;
      if (!reducedMotion.matches) {
        transition = snapshot ? zoomToQuery(snapshot, slides[current], zoomOut) : slides[current].animate([
          { opacity: 0, transform: `translateX(${current > last ? 12 : -12}px)` },
          { opacity: 1, transform: "translateX(0)" }
        ], { duration: 240, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
    }
    count.textContent = `${current + 1} / ${slides.length}`;
    previous.disabled = current === 0 && position === 0;
    next.disabled = current === slides.length - 1 && position === tracks[current].length;
    if (updateURL) history.replaceState(null, "", "#" + slides[current].id);
    if (slides.some((slide) => slide.hidden && slide.contains(document.activeElement))) deck.focus();
  }
  function forward() {
    if (position < tracks[current].length) show(current, position + 1);
    else if (current < slides.length - 1) show(current + 1);
  }
  function backward() {
    if (position > 0) show(current, position - 1);
    else if (current > 0) show(current - 1, tracks[current - 1].length);
  }
  previous.addEventListener("click", backward);
  next.addEventListener("click", forward);
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.target.closest("input, textarea, select, [contenteditable], [role=textbox], .table-scroll")) return;
    const actions = {
      ArrowRight: forward, PageDown: forward, ArrowLeft: backward, PageUp: backward,
      Home: () => show(0), End: () => show(slides.length - 1, tracks[slides.length - 1].length)
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  });
  window.addEventListener("hashchange", () => {
    const index = slides.findIndex((slide) => "#" + slide.id === location.hash);
    if (index >= 0) show(index, 0, false);
  });
  window.addEventListener("resize", () => transition?.cancel());
  reducedMotion.addEventListener("change", () => { if (reducedMotion.matches) transition?.cancel(); });
  const fullscreen = document.querySelector("[data-fullscreen]");
  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch { fullscreen.textContent = "Vollbild nicht verfügbar"; }
    });
    document.addEventListener("fullscreenchange", () => { fullscreen.textContent = document.fullscreenElement ? "Vollbild beenden" : "Vollbild"; });
  }
  document.body.classList.add("deck-ready");
  document.querySelector(".deck-controls").hidden = false;
  show(current);
})();
