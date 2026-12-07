// Reihenfolgeaufgaben: Ziehen mit Maus/Stift/Touch, Anklicken oder Pfeiltasten.
// Die gespeicherte Reihenfolge ist eine Antwort, kein automatisch korrigiertes Ergebnis.
(() => {
  "use strict";
  for (const task of document.querySelectorAll("[data-order-task]")) {
    const list = task.querySelector("[data-order-list]");
    const buttons = [...list.querySelectorAll("[data-order-item]")];
    const items = new Map(buttons.map(button => [button.dataset.orderItem, button.parentElement]));
    const labels = new Map(buttons.map(button => [button.dataset.orderItem,
      button.querySelector("[data-order-label], code")?.textContent.trim() || button.dataset.orderItem]));
    const correct = task.dataset.correctOrder.split(",");
    const feedback = task.querySelector("[data-order-feedback]");
    const status = task.querySelector("[data-order-status]");
    const check = task.querySelector("[data-order-check]");
    const key = `${task.dataset.taskId}:order`;
    let order = [...items.keys()];
    let selected = null;
    let drag = null;
    let suppressClick = false;

    function validOrder(value) {
      return Array.isArray(value) && value.length === items.size &&
        new Set(value).size === items.size && value.every(item => items.has(item));
    }
    if (!validOrder(correct)) continue;
    try {
      const saved = JSON.parse(window.UWWorkState?.get(key));
      if (validOrder(saved)) order = saved;
    } catch { /* Ohne gespeicherte Antwort bleibt die vorgegebene Reihenfolge. */ }

    function render() {
      order.forEach((value, index) => {
        const item = items.get(value);
        const button = item.querySelector("button");
        list.append(item);
        button.disabled = false;
        button.setAttribute("aria-label", `${labels.get(value)}, Position ${index + 1} von ${order.length}`);
        button.setAttribute("aria-pressed", String(value === selected));
      });
    }
    function select(value) {
      selected = selected === value ? null : value;
      for (const button of buttons) {
        button.setAttribute("aria-pressed", String(button.dataset.orderItem === selected));
      }
      status.textContent = selected ? `${labels.get(selected)} ausgewählt. Wähle die Zielposition.` : "Auswahl aufgehoben.";
    }
    function move(value, target) {
      const from = order.indexOf(value);
      if (target < 0 || target >= order.length) return;
      order.splice(from, 1);
      order.splice(target, 0, value);
      selected = null;
      feedback.textContent = "";
      delete feedback.dataset.result;
      render();
      items.get(value).querySelector("button").focus({ preventScroll: true });
      window.UWWorkState?.set(key, JSON.stringify(order));
      status.textContent = `${labels.get(value)} an Position ${target + 1}.`;
    }
    function targetAt(x, y) {
      // Feste Plätze bleiben beim Ziehen stehen; nur der gegriffene Block bewegt sich.
      return order.findIndex(value => {
        const rect = items.get(value).getBoundingClientRect();
        return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
      });
    }
    function stopDrag() {
      if (!drag) return;
      const previous = drag;
      drag = null;
      previous.button.classList.remove("is-dragging");
      previous.button.style.removeProperty("transform");
      for (const item of items.values()) item.classList.remove("order-target");
      if (previous.button.hasPointerCapture(previous.id)) previous.button.releasePointerCapture(previous.id);
    }

    for (const button of buttons) {
      const value = button.dataset.orderItem;
      button.addEventListener("click", () => {
        if (suppressClick) { suppressClick = false; return; }
        if (selected && selected !== value) move(selected, order.indexOf(value));
        else select(value);
      });
      button.addEventListener("keydown", event => {
        if (event.key === "Escape") {
          stopDrag();
          if (selected) select(selected);
          return;
        }
        const direction = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
        if (!direction) return;
        event.preventDefault();
        stopDrag();
        move(value, order.indexOf(value) + direction);
      });
      button.addEventListener("pointerdown", event => {
        if (!event.isPrimary || event.button !== 0 || drag) return;
        suppressClick = false;
        drag = { id: event.pointerId, button, value, x: event.clientX, y: event.clientY, moved: false };
        button.setPointerCapture(event.pointerId);
      });
      button.addEventListener("pointermove", event => {
        if (!drag || drag.id !== event.pointerId) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 6) return;
        drag.moved = true;
        button.classList.add("is-dragging");
        button.style.transform = `translate(${dx}px, ${dy}px)`;
        const target = targetAt(event.clientX, event.clientY);
        order.forEach((name, index) => items.get(name).classList.toggle("order-target", index === target && name !== value));
      });
      button.addEventListener("pointerup", event => {
        if (!drag || drag.id !== event.pointerId) return;
        const moved = drag.moved;
        const target = targetAt(event.clientX, event.clientY);
        stopDrag();
        if (!moved) return; // Ein kurzer Tap wird vom Click-Handler verarbeitet.
        suppressClick = true;
        setTimeout(() => { suppressClick = false; }, 0);
        if (target >= 0) move(value, target);
      });
      button.addEventListener("pointercancel", stopDrag);
      button.addEventListener("lostpointercapture", stopDrag);
      button.addEventListener("dragstart", event => event.preventDefault());
    }
    window.addEventListener("blur", stopDrag);
    window.addEventListener("resize", stopDrag);
    check.addEventListener("click", () => {
      const matches = order.every((value, index) => value === correct[index]);
      feedback.dataset.result = matches ? "correct" : "retry";
      feedback.textContent = matches ? "Die Reihenfolge stimmt." : "Die Reihenfolge stimmt noch nicht. Versuche es noch einmal.";
    });
    render();
    check.disabled = false;
  }
})();
