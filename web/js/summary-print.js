// Die Sicherung ist eine Druckaktion, keine eigene Ansicht der Einheit.
(() => {
  "use strict";
  let frame, busy = false;
  const buttons = [...document.querySelectorAll("[data-print-summary]")];
  const feedback = document.querySelector("[data-print-feedback]");
  function report(message = "") {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.hidden = !message;
  }
  for (const button of buttons) {
    button.disabled = false;
    button.addEventListener("click", async () => {
      if (busy) return;
      busy = true;
      buttons.forEach(item => { item.disabled = true; item.setAttribute("aria-busy", "true"); });
      report();
      frame?.remove();
      frame = document.createElement("iframe");
      frame.title = "Drucksicherung";
      frame.className = "summary-print-frame";
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      try {
        await new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error("Die Sicherung konnte nicht geladen werden. Bitte versuche es erneut.")), 15000);
          frame.onload = () => { clearTimeout(timer); resolve(); };
          frame.onerror = () => { clearTimeout(timer); reject(new Error("Die Sicherung konnte nicht geladen werden.")); };
          frame.src = new URL(button.dataset.printSummary, document.baseURI).href;
          document.body.append(frame);
        });
        const api = frame.contentWindow.UWSummaryPrint;
        if (!api) throw new Error("Die Druckansicht ist nicht verfügbar. Bitte lade die Seite neu.");
        const errors = await api.prepare(window.UWWorkState?.export());
        if (errors.length) throw new Error(errors.join(" "));
        frame.contentWindow.focus();
        frame.contentWindow.print();
        // Den Frame erhalten: Manche Browser kehren vor Ende des Druckdialogs
        // zurück. Beim nächsten Klick wird die Ansicht mit frischen Antworten geladen.
      } catch (error) {
        report(error.message || "Die Sicherung konnte nicht geöffnet werden.");
      } finally {
        busy = false;
        buttons.forEach(item => { item.disabled = false; item.removeAttribute("aria-busy"); });
        button.focus({ preventScroll: true });
      }
    });
  }
})();
