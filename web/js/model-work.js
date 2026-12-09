// Strukturierte Eingabe statt freier Zeichnung; die Notation bleibt dieselbe.
(() => {
  "use strict";
  window.UWWorkState?.bindFields();
  for (const editor of document.querySelectorAll("[data-model-editor]")) {
    const name = editor.querySelector("[data-model-name]");
    const attributes = editor.querySelector("[data-model-attributes]");
    const key = editor.querySelector("[data-model-key]");
    const card = editor.querySelector(".model-card");
    const schema = editor.querySelector("[data-model-schema] code");
    const savedKey = key ? window.UWWorkState?.get(key.dataset.answer) : "";
    function render(preferredKey) {
      const names = [...new Set(attributes.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean))];
      card.querySelector("[data-class-name]").textContent = name.value.trim() || "…";
      card.setAttribute("aria-label", "Klasse " + name.value.trim());
      const list = card.querySelector(".model-card-section"); list.replaceChildren();
      names.forEach(value => { const li = document.createElement("li"); li.textContent = value; list.append(li); });
      if (!key) return;
      const selected = typeof preferredKey === "string" ? preferredKey : key.value;
      key.replaceChildren(new Option("Noch nicht festgelegt", ""), ...names.map(value => new Option(value, value)));
      key.value = names.includes(selected) ? selected : "";
      schema.replaceChildren(document.createTextNode((name.value.trim() || "…") + "("));
      names.forEach((value, i) => {
        if (i) schema.append(", ");
        if (key.value === value) { const underline = document.createElement("u"); underline.textContent = value; schema.append(underline); }
        else schema.append(value);
      });
      schema.append(")");
    }
    name.addEventListener("input", () => render());
    attributes.addEventListener("input", () => render());
    key?.addEventListener("input", () => render());
    render(savedKey);
  }
  for (const task of document.querySelectorAll("[data-choice-task]")) {
    const fields = [...task.querySelectorAll("input[type=checkbox]")];
    const button = task.querySelector("[data-choice-check]");
    const feedback = task.querySelector("[data-choice-feedback]");
    button.disabled = false;
    fields.forEach(field => field.addEventListener("input", () => { feedback.textContent = ""; }));
    button.addEventListener("click", () => {
      const wanted = task.dataset.correctValues.split(",");
      const correct = fields.every(field => field.checked === wanted.includes(field.value));
      feedback.textContent = correct ? "Die Auswahl stimmt." : "Prüfe, welche Angaben für die beschriebene Suche benötigt werden.";
      feedback.dataset.result = correct ? "correct" : "incorrect";
    });
  }
})();
