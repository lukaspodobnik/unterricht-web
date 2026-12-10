// Optionale Aufgabenauswahl: Die vorhandenen Aufgaben bleiben samt Eingaben
// und geöffneten Editoren im DOM. Nummern und Titel stammen aus dem Inhalt.
(() => {
  "use strict";
  for (const section of document.querySelectorAll("[data-practice-picker]")) {
    const tasks = [...section.querySelectorAll(":scope > .practice-task")];
    if (tasks.length < 2) continue;

    const navigation = document.createElement("nav");
    navigation.className = "practice-task-navigation";
    navigation.setAttribute("aria-label", `Aufgabenauswahl · ${section.querySelector("h2").textContent}`);
    const label = document.createElement("label");
    const select = document.createElement("select");
    select.id = `${section.id}-aufgabenauswahl`;
    label.htmlFor = select.id;
    label.textContent = "Aufgabe";
    const row = document.createElement("div");
    function button(text, description) {
      const element = document.createElement("button");
      element.type = "button";
      element.className = "quiet-button";
      element.textContent = text;
      element.setAttribute("aria-label", description);
      return element;
    }
    const previous = button("←", "Vorherige Aufgabe");
    const next = button("→", "Nächste Aufgabe");
    for (const task of tasks) {
      const option = document.createElement("option");
      option.value = task.id;
      option.textContent = `${task.querySelector(".task-label").textContent.trim()} · ${task.querySelector("h3").textContent.trim()}`;
      select.append(option);
    }
    row.append(previous, select, next);
    navigation.append(label, row);
    section.querySelector("h2").after(navigation);

    let index = 0;
    function choose(position, updateURL = false) {
      index = Math.max(0, Math.min(tasks.length - 1, position));
      tasks.forEach((task, i) => { task.hidden = i !== index; });
      select.value = tasks[index].id;
      previous.disabled = index === 0;
      next.disabled = index === tasks.length - 1;
      if (updateURL) history.replaceState(history.state, "", `#${tasks[index].id}`);
    }
    select.addEventListener("change", () => choose(tasks.findIndex(task => task.id === select.value), true));
    previous.addEventListener("click", () => choose(index - 1, true));
    next.addEventListener("click", () => choose(index + 1, true));

    function followAnchor() {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      const task = target?.closest(".practice-task");
      const position = tasks.indexOf(task);
      if (position < 0) return;
      choose(position);
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
    section.dataset.pickerReady = "";
    choose(0);
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
  }
})();
