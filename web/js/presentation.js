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

  function revealTrack(slide, attribute) {
    const fragments = [...slide.querySelectorAll(`[${attribute}]`)];
    if (!fragments.length) return null;
    const decorative = new Set(fragments.filter((item) => item.getAttribute("aria-hidden") === "true"));
    return {
      length: Math.max(...fragments.map((item) => Number(item.getAttribute(attribute)))),
      render(step) {
        for (const fragment of fragments) {
          const pending = Number(fragment.getAttribute(attribute)) > step ||
            fragment.hasAttribute("data-hide-at") && step >= Number(fragment.dataset.hideAt);
          fragment.classList.toggle("fragment-pending", pending);
          fragment.inert = pending;
          if (pending || decorative.has(fragment)) fragment.setAttribute("aria-hidden", "true");
          else fragment.removeAttribute("aria-hidden");
        }
      }
    };
  }

  const tracks = slides.map((slide) => {
    const parts = [];
    const highlights = slide.querySelectorAll("[data-highlight-step]");
    const before = revealTrack(slide, "data-reveal");
    if (before) parts.push(before);
    for (const demo of slide.querySelectorAll("[data-query-demo], [data-term-demo]")) {
      const controller = window.UWLessonDemos?.get(demo);
      if (controller) parts.push(controller);
    }
    for (const demo of slide.querySelectorAll("[data-model-build]")) {
      const controller = window.UWDatabaseDemos?.get(demo);
      if (controller) parts.push(controller);
    }
    for (const demo of slide.querySelectorAll("[data-function-flow]")) {
      const controller = window.UWFunctionFlows?.get(demo);
      if (controller) parts.push(controller);
    }
    for (const demo of slide.querySelectorAll("[data-program-trace]")) {
      const controller = window.UWProgramTraces?.get(demo);
      if (controller) parts.push(controller);
    }
    // Arbeitsaufträge erscheinen erst nach sämtlichen Erklär- und Ablaufschritten.
    const after = revealTrack(slide, "data-reveal-after");
    if (after) parts.push(after);
    const track = {
      get length() { return parts.reduce((sum, part) => sum + part.length, 0); },
      render(step) {
        for (const line of highlights) {
          const active = Number(line.dataset.highlightStep) === step;
          line.classList.toggle("trace-active", active);
          if (active) line.setAttribute("aria-current", "step");
          else line.removeAttribute("aria-current");
        }
        for (const part of parts) {
          part.render(Math.max(0, Math.min(step, part.length)));
          step -= part.length;
        }
      }
    };
    track.render(0);
    return track;
  });

  // Die bewegten Kästen behalten ihr Aussehen auch außerhalb der Folienhülle.
  // Es sind nur visuelle Kopien; Formulare und gespeicherte Antworten bleiben im Original.
  function visualCopy(element) {
    const copy = element.cloneNode(true);
    const originals = [element, ...element.querySelectorAll("*")];
    const copies = [copy, ...copy.querySelectorAll("*")];
    originals.forEach((original, i) => {
      const style = getComputedStyle(original);
      for (const property of style) copies[i].style.setProperty(property, style.getPropertyValue(property));
      copies[i].removeAttribute("id");
      copies[i].style.transition = "none";
      copies[i].style.animation = "none";
    });
    copy.inert = true;
    copy.setAttribute("aria-hidden", "true");
    return copy;
  }

  // Für die Überblendung bleibt die ausgehende Folie als rein visuelle Kopie stehen.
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
    const morphs = [...slide.querySelectorAll("[data-morph-key]")].flatMap(element => {
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height || getComputedStyle(element).visibility === "hidden") return [];
      return [{ key: element.dataset.morphKey, rect, copy: visualCopy(element) }];
    });
    return { copy, frame, group: slide.dataset.morphGroup, morphs };
  }

  function transitionSlides(snapshot, incoming, direction) {
    const { copy, frame } = snapshot;
    const overlay = document.createElement("div");
    overlay.className = "deck-transition";
    overlay.inert = true;
    overlay.setAttribute("aria-hidden", "true");
    Object.assign(overlay.style, { left: `${frame.left}px`, top: `${frame.top}px`, width: `${frame.width}px`, height: `${frame.height}px` });
    overlay.append(copy);
    document.body.append(overlay);
    deck.classList.add("deck-transitioning");
    const targets = [...incoming.querySelectorAll("[data-morph-key]")];
    const pairs = snapshot.group && snapshot.group === incoming.dataset.morphGroup
      ? snapshot.morphs.flatMap(source => {
          const target = targets.find(element => element.dataset.morphKey === source.key);
          if (!target || getComputedStyle(target).visibility === "hidden") return [];
          const rect = target.getBoundingClientRect();
          return rect.width && rect.height ? [{ source, target, rect }] : [];
        }) : [];
    const options = { duration: pairs.length ? 1250 : 650, easing: "cubic-bezier(.22,.65,.25,1)" };
    const offset = pairs.length ? 0 : direction * 18;
    const animations = [
      copy.animate([{ opacity: 1, transform: "translateX(0)" }, { opacity: 0, transform: `translateX(${-offset}px)` }], options),
      incoming.animate([{ opacity: 0, transform: `translateX(${offset}px)` }, { opacity: 1, transform: "translateX(0)" }], options)
    ];
    const hiddenTargets = [];
    for (const { source, target, rect } of pairs) {
      const destinationCopy = visualCopy(target);
      const sourceOnSlide = [...copy.querySelectorAll("[data-morph-key]")].find(element => element.dataset.morphKey === source.key);
      if (sourceOnSlide) sourceOnSlide.style.opacity = "0";
      hiddenTargets.push([target, target.style.opacity]);
      target.style.opacity = "0";
      const shell = document.createElement("div");
      const box = (bounds, node) => ({
        left: `${bounds.left - frame.left}px`, top: `${bounds.top - frame.top}px`,
        width: `${bounds.width}px`, height: `${bounds.height}px`,
        backgroundColor: node.style.backgroundColor, borderColor: node.style.borderRightColor,
        borderTopWidth: node.style.borderTopWidth, borderRadius: node.style.borderTopLeftRadius
      });
      const start = box(source.rect, source.copy);
      const end = box(rect, destinationCopy);
      Object.assign(shell.style, { position: "absolute", boxSizing: "border-box", borderStyle: "solid", borderWidth: "1px", overflow: "hidden", ...start });
      overlay.append(shell);
      const place = (node, bounds) => {
        Object.assign(node.style, {
          position: "absolute", margin: "0", left: "0", top: "0",
          width: `${bounds.width}px`, height: `${bounds.height}px`, minWidth: "0", minHeight: "0",
          transformOrigin: "0 0", pointerEvents: "none", background: "transparent", borderColor: "transparent", boxShadow: "none"
        });
        shell.append(node);
      };
      place(source.copy, source.rect);
      place(destinationCopy, rect);
      // Kästen ändern ihre Proportionen, Schrift wird dagegen gleichmäßig skaliert.
      const fit = (from, to) => {
        const scale = Math.min(to.width / from.width, to.height / from.height);
        return `translate(${(to.width - from.width * scale) / 2}px, ${(to.height - from.height * scale) / 2}px) scale(${scale})`;
      };
      animations.push(
        shell.animate([start, end], options),
        source.copy.animate([{ transform: "none" }, { transform: fit(source.rect, rect) }], options),
        destinationCopy.animate([{ transform: fit(rect, source.rect) }, { transform: "none" }], options),
        source.copy.animate([{ opacity: 1, offset: 0 }, { opacity: 1, offset: .35 }, { opacity: 0, offset: .8 }, { opacity: 0, offset: 1 }], { duration: options.duration, easing: "linear" }),
        destinationCopy.animate([{ opacity: 0, offset: 0 }, { opacity: 0, offset: .35 }, { opacity: 1, offset: .8 }, { opacity: 1, offset: 1 }], { duration: options.duration, easing: "linear" })
      );
    }
    const effect = { cancel() {
      animations.forEach(animation => animation.cancel());
      hiddenTargets.forEach(([element, opacity]) => { element.style.opacity = opacity; });
      overlay.remove();
      deck.classList.remove("deck-transitioning");
      if (transition === effect) transition = null;
    } };
    Promise.all(animations.map(animation => animation.finished)).then(() => effect.cancel(), () => {});
    return effect;
  }

  function show(index, step = 0, updateURL = true) {
    const last = current;
    transition?.cancel();
    transition = null;
    current = Math.max(0, Math.min(index, slides.length - 1));
    const snapshot = last !== current && !reducedMotion.matches ? captureSlide(slides[last]) : null;
    position = Math.max(0, Math.min(step, tracks[current].length));
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    tracks[current].render(position);
    if (last !== current) {
      deck.scrollTop = 0;
      if (snapshot) transition = transitionSlides(snapshot, slides[current], current > last ? 1 : -1);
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
  deck.addEventListener("programtracechange", event => {
    if (slides[current].contains(event.target)) show(current, 0);
  });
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
