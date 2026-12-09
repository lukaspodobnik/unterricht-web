// Die SQL-Ergebnisse werden beim Build mit SQLite berechnet. Der Browser
// schaltet nur zwischen den Beispielen um und verändert keine Datenbank.
(() => {
  "use strict";
  // Übereinstimmungen aus dem echten SQL-Ergebnis markieren, ohne LIKE im
  // Browser nachzubauen. Der Spaltenname wird im Autoreninhalt festgelegt.
  document.querySelectorAll("[data-highlight-column]").forEach(panel => {
    const tables = panel.querySelectorAll("table");
    const source = tables[0], result = tables[1];
    const column = panel.dataset.highlightColumn;
    const sourceIndex = [...source.tHead.rows[0].cells].findIndex(cell => cell.textContent === column);
    const resultIndex = [...result.tHead.rows[0].cells].findIndex(cell => cell.textContent === column);
    if (sourceIndex < 0 || resultIndex < 0) return;
    const selected = new Set([...result.tBodies[0].rows].map(row => row.cells[resultIndex].textContent));
    [...source.tBodies[0].rows].forEach(row => {
      const cell = row.cells[sourceIndex];
      if (selected.has(cell.textContent)) cell.classList.add("matching-value");
    });
  });
  document.querySelectorAll("[data-example-switch]").forEach(demo => {
    const panels = [...demo.querySelectorAll("[data-example-panel]")];
    const choice = demo.querySelector("[data-example-choice]");
    const previous = demo.querySelector("[data-example-prev]");
    const next = demo.querySelector("[data-example-next]");
    let position = 0;
    function show(index) {
      position = Math.max(0, Math.min(panels.length - 1, index));
      panels.forEach((panel, i) => {
        const active = i === position;
        panel.hidden = false;
        panel.inert = !active;
        panel.setAttribute("aria-hidden", String(!active));
        panel.classList.toggle("is-active", active);
      });
      if (previous) previous.disabled = position === 0;
      if (next) next.disabled = position === panels.length - 1;
      const status = demo.querySelector("[data-sequence-position]");
      if (status) status.textContent = `${position + 1} / ${panels.length}`;
    }
    demo.classList.add("is-enhanced");
    demo.querySelectorAll(".reference-picker, .sequence-controls").forEach(control => { control.hidden = false; });
    choice?.addEventListener("change", () => show(Number(choice.value)));
    previous?.addEventListener("click", () => show(position - 1));
    next?.addEventListener("click", () => show(position + 1));
    show(0);
  });

  document.querySelectorAll("[data-object-inspector]").forEach(inspector => {
    const choices = [...inspector.querySelectorAll("[data-object-choice]")];
    const cards = [...inspector.querySelectorAll("[data-object-card]")];
    const explanation = inspector.querySelector("[data-object-explanation]");
    const descriptions = {
      Titel: "Das Attribut benennt das Spiel. Verschiedene Exemplare können denselben Titel haben.",
      SpielerMin: "Die kleinste mögliche Spielerzahl für dieses Spiel.",
      SpielerMax: "Die größte mögliche Spielerzahl für dieses Spiel.",
      Dauer: "Die Spieldauer wird hier in Minuten angegeben."
    };
    let selectedObject = "0", selectedAttribute = "";
    function update() {
      choices.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.objectChoice === selectedObject)));
      cards.forEach(card => {
        const active = card.dataset.objectCard === selectedObject;
        card.hidden = false;
        card.inert = !active;
        card.setAttribute("aria-hidden", String(!active));
        card.classList.toggle("is-active", active);
        card.querySelectorAll("[data-object-property]").forEach(button => {
          button.setAttribute("aria-pressed", String(button.dataset.objectProperty === selectedAttribute));
        });
      });
      const card = cards.find(card => card.dataset.objectCard === selectedObject);
      const name = card.querySelector("h3").textContent;
      const text = document.createElement("p"), hint = document.createElement("p");
      const objectName = document.createElement("strong");
      objectName.textContent = name;
      if (selectedAttribute) {
        const property = [...card.querySelectorAll("[data-object-property]")].find(button => button.dataset.objectProperty === selectedAttribute);
        const attribute = document.createElement("code"), value = document.createElement("code");
        attribute.textContent = selectedAttribute;
        value.textContent = property.lastElementChild.textContent;
        text.append(attribute, " ist ein Attribut. Sein Wert bei ", objectName, " ist ", value, ".");
        hint.textContent = descriptions[selectedAttribute];
      } else {
        text.append("Die Objektkarte hält die Attribute und ihre Werte für ", objectName, " fest.");
        hint.textContent = "SpielerMin und SpielerMax geben die kleinste und größte mögliche Spielerzahl an; Dauer die Spieldauer in Minuten.";
      }
      explanation.replaceChildren(text, hint);
    }
    inspector.classList.add("is-enhanced");
    inspector.querySelector(".object-shelf").hidden = false;
    choices.forEach(button => button.addEventListener("click", () => { selectedObject = button.dataset.objectChoice; update(); }));
    cards.forEach(card => card.querySelectorAll("[data-object-property]").forEach(button => button.addEventListener("click", () => {
      selectedAttribute = selectedAttribute === button.dataset.objectProperty ? "" : button.dataset.objectProperty;
      update();
    })));
    update();
  });

  window.UWDatabaseDemos = new WeakMap();
  document.querySelectorAll("[data-model-build]").forEach(model => {
    const previous = model.querySelector("[data-model-prev]"), next = model.querySelector("[data-model-next]");
    const objects = model.querySelector("[data-model-objects]");
    const overview = model.querySelector("[data-model-overview]");
    const classCard = model.querySelector("[data-model-class]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const notes = [
      "Drei Objekte mit denselben Attributen, aber eigenen Attributwerten.",
      "Die Klasse Spiel legt die gemeinsamen Attribute fest.",
      "Der Klassenname wird zum Tabellennamen. Dahinter stehen die Attributnamen in Klammern: das Tabellenschema.",
      "Aus jedem Attribut wird eine Spalte. Bis jetzt enthält die Tabelle nur ihre Struktur, noch keine Datensätze.",
      "Jedes Objekt wird als Datensatz eingetragen. Die erste Zeile gehört zu spiel1; seine Attributwerte stehen in den passenden Spalten."
    ];
    const start = Number(model.dataset.modelStart || 0);
    const limit = Number(model.dataset.modelLimit || 4);
    let phase = start;
    let animations = [], transition = 0;
    function finishTransition() {
      transition++;
      animations.forEach(animation => animation.cancel());
      animations = [];
      objects.style.removeProperty("visibility");
      overview.style.removeProperty("visibility");
    }
    function mergeObjects(backwards) {
      if (reducedMotion.matches || !classCard.animate) return;
      const current = transition;
      const target = classCard.getBoundingClientRect();
      // Beide Darstellungen belegen denselben reservierten Platz. Die drei
      // Objektkarten bewegen sich zur Klassenkarte; Werte und Objektnamen
      // verschwinden früher als die gemeinsamen Attribute.
      objects.style.visibility = "visible";
      overview.style.visibility = "visible";
      const timing = { duration: 2200, easing: "cubic-bezier(.45, 0, .2, 1)",
        direction: backwards ? "reverse" : "normal", fill: "both" };
      for (const card of objects.querySelectorAll(".model-object")) {
        const source = card.getBoundingClientRect();
        const sourceRadius = getComputedStyle(card).borderRadius;
        const targetRadius = getComputedStyle(classCard).borderRadius;
        const destination = `translate(${target.left - source.left}px, ${target.top - source.top}px) scale(${target.width / source.width}, ${target.height / source.height})`;
        animations.push(card.animate([
          { transform: "none", opacity: 1, borderRadius: sourceRadius, offset: 0 },
          { transform: destination, opacity: .8, borderRadius: targetRadius, offset: .75 },
          { transform: destination, opacity: 0, borderRadius: targetRadius, offset: 1 }
        ], timing));
        for (const value of card.querySelectorAll("[data-model-object-value]")) {
          animations.push(value.animate([
            { opacity: 1, offset: 0 }, { opacity: 0, offset: .4 }, { opacity: 0, offset: 1 }
          ], timing));
        }
      }
      animations.push(classCard.animate([
        { opacity: 0, offset: 0 }, { opacity: 0, offset: .55 }, { opacity: 1, offset: 1 }
      ], timing));
      Promise.all(animations.map(animation => animation.finished)).then(() => {
        if (transition === current) finishTransition();
      }).catch(() => { /* Zurück, weitere Schritte oder Größenwechsel beenden den Übergang. */ });
    }
    function reveal(node, visible) {
      node.classList.toggle("is-unrevealed", !visible);
      node.setAttribute("aria-hidden", String(!visible || node.classList.contains("model-conversion-arrow")));
      node.inert = !visible;
    }
    function show(value, animate = true) {
      const oldPhase = phase;
      finishTransition();
      phase = Math.max(0, Math.min(notes.length - 1, value));
      model.dataset.phase = String(phase);
      reveal(objects, phase === 0);
      model.querySelectorAll("[data-model-reveal]").forEach(node => reveal(node, phase >= Number(node.dataset.modelReveal)));
      reveal(model.querySelector("tbody"), phase >= 4);
      model.querySelector("[data-model-note]").textContent = notes[phase];
      model.querySelector("[data-model-position]").textContent = `${phase + 1} / ${notes.length}`;
      previous.disabled = phase === 0;
      next.disabled = phase === notes.length - 1;
      if (animate && (oldPhase === 0 && phase === 1 || oldPhase === 1 && phase === 0)) {
        mergeObjects(phase === 0);
      }
    }
    model.classList.add("is-enhanced");
    model.querySelector(".sequence-controls").hidden = model.hasAttribute("data-model-presentation");
    previous.addEventListener("click", () => show(phase - 1));
    next.addEventListener("click", () => show(phase + 1));
    window.addEventListener("resize", finishTransition);
    reducedMotion.addEventListener("change", finishTransition);
    show(start, false);
    window.UWDatabaseDemos.set(model, { length: limit - start, render: step => show(start + step) });
  });

  document.querySelectorAll("[data-key-comparison]").forEach(comparison => {
    const buttons = [...comparison.querySelectorAll("[data-key-column]")];
    const table = comparison.querySelector("table"), note = comparison.querySelector("[data-key-note]");
    const defaultNote = note.textContent;
    let selected = null;
    comparison.querySelector(".term-controls").hidden = false;
    buttons.forEach(button => button.addEventListener("click", () => {
      selected = selected === button ? null : button;
      buttons.forEach(item => item.setAttribute("aria-pressed", String(item === selected)));
      const index = selected ? [...table.tHead.rows[0].cells].findIndex(cell => cell.textContent === selected.dataset.keyColumn) : -1;
      let matches = 0;
      [...table.tBodies[0].rows].forEach(row => {
        const match = index >= 0 && row.cells[index].textContent === selected.dataset.keyValue;
        row.classList.toggle("is-marked", match);
        if (match) matches++;
      });
      note.textContent = !selected ? defaultNote : matches === 1
        ? "1 Datensatz: Die Inventarnummer S02 bezeichnet eindeutig das zweite Schachspiel."
        : `${matches} Datensätze: Der Titel Schach unterscheidet die beiden Exemplare nicht.`;
    }));
  });
})();
