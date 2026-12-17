// Aufgabenbezogene Online-IDE; erst beim Öffnen laden. Jeder Workspace hat eine
// stabile ID. Quelltexte speichert/exportiert die IDE selbst, Notizen UWWorkState.
(() => {
  "use strict";
  const runtime = "https://learnj.de/javaonline/";
  const frames = new Map();
  const literal = (value) => JSON.stringify(value).replace(/</g, "\\u003c");

  function frameDocument(id, source, tests) {
    const config = { id, theme: "light", withBottomPanel: true, withFileList: true,
      withErrorList: true, withConsole: false, withPCode: false, withClassDiagram: false,
      cacheUserEdits: true, enableFileAccess: true };
    return `<!doctype html><html lang="de"><head><meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <link rel="stylesheet" href="${runtime}online-ide-embedded.css">
      <style>html,body{height:100%;margin:0} .java-online{width:100%;height:100%}</style>
      </head><body><div class="java-online"></div><script>
      const root = document.querySelector('.java-online');
      // Das Einbettungsformat verwendet einfache Anführungszeichen (LearnJ).
      root.setAttribute('data-java-online', JSON.stringify(${literal(config)}).replaceAll('"', "'"));
      function addFile(name, source, readOnly = false) {
        const file = document.createElement('script');
        file.type = 'text/plain';
        file.title = name;
        file.dataset.type = 'java';
        if (readOnly) file.dataset.onlineIde = "{'readOnly': true}";
        file.textContent = source;
        root.append(file);
      }
      addFile('Programm.java', ${literal(source)});
      const tests = ${literal(tests)};
      if (tests) addFile('Tests.java', tests, true);
      window.online_ide_onReady = () => parent.postMessage({type:'uw-java-ready',id:${literal(id)}}, ${literal(location.origin)});
      <\/script><script type="module" crossorigin src="${runtime}online-ide-embedded.js"
        onerror="parent.postMessage({type:'uw-java-error'}, '*')"><\/script></body></html>`;
  }

  // LearnJ ersetzt beim Wiederherstellen die gesamte Dateiliste. Nur für alte
  // Arbeitsstände ohne Tests brauchen wir den versionsabhängigen IDE-Zugriff.
  function restoreTests(frame, id, tests) {
    if (!tests) return "";
    const unavailable = "Die Testdatei konnte nicht geladen werden. Dein Programm bleibt erhalten.";
    try {
      const access = frame.contentWindow.online_ide_access.getIDE(id);
      const file = access.getFiles().find(file => file.getName() === "Tests.java");
      if (file) {
        return file.getText().trim() === tests.trim() ? "" :
          "Die gespeicherte Testdatei weicht von der aktuellen Aufgabe ab.";
      }
      const ide = access.ide;
      const compiler = ide?.getCompiler?.();
      if (!ide?.addFile || !ide.fileExplorer?.addFile || !ide.fileExplorer.getFiles ||
          !compiler?.setFiles || !compiler.triggerCompile) return unavailable;
      const added = ide.addFile({ title: "Tests.java", text: tests, readOnly: true });
      ide.fileExplorer.addFile(added);
      compiler.setFiles(ide.fileExplorer.getFiles());
      compiler.triggerCompile();
      return "";
    } catch {
      return unavailable;
    }
  }

  // Nur den Arbeitsauftrag vor diesem Editor und seine Vorlage übernehmen.
  // Insbesondere bleiben andere Teilaufgaben, Eingaben und Lösungen auf der Seite.
  function prepareBrief(task, dialog, brief) {
    const exercise = task.closest("[data-task-id]");
    const part = task.closest(".subtasks > li");
    const workspace = task.closest(".oop-code-workspace");
    let label = exercise.querySelector(".task-label").textContent;
    for (const node of exercise.children) {
      if (node.contains(task)) break;
      if (node.matches("p:not(.task-label), ol.subtasks, ul")) brief.append(node.cloneNode(true));
    }
    if (part) {
      const index = [...part.parentElement.children].indexOf(part);
      label += String.fromCharCode(97 + index) + ")";
      const text = document.createRange();
      text.setStart(part, 0);
      text.setEndBefore(workspace || task);
      brief.append(text.cloneContents());
    }
    const reference = workspace?.querySelector(".oop-code-reference");
    if (reference) brief.append(...reference.cloneNode(true).children);
    for (const node of brief.querySelectorAll("[id]")) node.removeAttribute("id");
    dialog.querySelector("[data-java-label]").textContent = label;
    dialog.setAttribute("aria-label", "Java-Editor · " + label);
  }

  function setupLargeView(task, dialog, frame, expand, status) {
    const back = dialog.querySelector("[data-java-back]");
    const toggle = dialog.querySelector("[data-java-toggle]");
    const brief = dialog.querySelector(".java-brief");
    let buttonTop;

    function showBrief(visible) {
      brief.hidden = !visible;
      toggle.setAttribute("aria-expanded", String(visible));
      toggle.textContent = visible ? "Auftrag ausblenden" : "Auftrag anzeigen";
    }

    expand.addEventListener("click", () => {
      if (!brief.hasChildNodes()) prepareBrief(task, dialog, brief);
      buttonTop = expand.getBoundingClientRect().top;
      task.style.minHeight = task.offsetHeight + "px";
      // Derselbe Dialog wechselt aus dem Seitenfluss in die oberste Ebene.
      // Den iframe umzuhängen würde die IDE neu laden.
      dialog.close();
      dialog.append(status);
      dialog.showModal();
      back.focus({ preventScroll: true });
    });

    function exit() {
      dialog.close();
      showBrief(false);
      task.append(status);
      dialog.open = true;
      task.style.minHeight = "";
      expand.focus({ preventScroll: true });
      // Nach einer Drehung kann die ursprüngliche Position außerhalb des Fensters liegen.
      const box = expand.getBoundingClientRect();
      const target = buttonTop + box.height > window.innerHeight ? window.innerHeight / 2 : buttonTop;
      window.scrollBy({ top: box.top - target, behavior: "instant" });
    }

    toggle.addEventListener("click", () => showBrief(brief.hidden));
    back.addEventListener("click", exit);
    dialog.addEventListener("cancel", event => {
      event.preventDefault();
      if (dialog.matches(":modal")) exit();
    });
    // Tastendrücke im eingebetteten Editor erreichen den Dialog nicht.
    frame.addEventListener("load", () => {
      frame.contentWindow.addEventListener("keydown", event => {
        if (event.key !== "Escape" || event.defaultPrevented || !dialog.matches(":modal")) return;
        event.preventDefault();
        exit();
      });
    });
  }

  for (const task of document.querySelectorAll("[data-java-task]")) {
    const id = task.dataset.javaTask;
    const source = task.querySelector("[data-java-initial]");
    const preview = source.closest("pre");
    const host = task.querySelector("[data-java-frame]");
    const button = task.querySelector("[data-java-open]");
    const expand = task.querySelector("[data-java-expand]");
    const status = task.querySelector("[data-java-status]");
    let frame;
    host.hidden = true;
    button.disabled = false;
    button.setAttribute("aria-expanded", "false");
    host.id = `${id}-editor`;
    button.setAttribute("aria-controls", host.id);
    button.addEventListener("click", () => {
      if (!frame) {
        frame = document.createElement("iframe");
        frame.title = `Java-Editor · ${task.closest("section").querySelector("h2").textContent}`;
        frame.className = "java-workspace";
        const tests = task.querySelector("[data-java-tests]")?.content.textContent || "";
        frames.set(frame, { status, id, tests });
        setupLargeView(task, host, frame, expand, status);
        frame.srcdoc = frameDocument(id, source.textContent, tests);
        host.append(frame);
        status.textContent = "Online-IDE wird geladen …";
      }
      const open = host.hidden;
      host.open = open;
      expand.hidden = !open;
      host.hidden = !open;
      preview.hidden = open;
      button.textContent = open ? "Editor einklappen" : "Programm bearbeiten";
      button.setAttribute("aria-expanded", String(open));
      status.hidden = !open;
      if (open) task.closest(".oop-code-workspace")?.scrollIntoView({ block: "start" });
    });
  }
  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin) return;
    for (const [frame, { status, id, tests }] of frames) {
      if (event.source !== frame.contentWindow) continue;
      if (event.data?.type === "uw-java-ready" && event.data.id === id) {
        status.textContent = restoreTests(frame, id, tests);
      }
      if (event.data?.type === "uw-java-error") {
        status.textContent = "Die Online-IDE konnte nicht geladen werden. Lade die Seite bei bestehender Internetverbindung erneut. Die Programmvorlage bleibt beim Einklappen lesbar.";
      }
    }
  });
  window.UWWorkState?.bindFields();
})();
