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

  for (const task of document.querySelectorAll("[data-java-task]")) {
    const id = task.dataset.javaTask;
    const source = task.querySelector("[data-java-initial]");
    const preview = source.closest("pre");
    const host = task.querySelector("[data-java-frame]");
    const button = task.querySelector("[data-java-open]");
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
        frame.srcdoc = frameDocument(id, source.textContent, tests);
        host.append(frame);
        status.textContent = "Online-IDE wird geladen …";
      }
      const open = host.hidden;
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
