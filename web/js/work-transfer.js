// Derselbe Export umfasst Textfelder, Modelle und die Datenbank der Werkstatt.
(() => {
  "use strict";
  const store = window.UWWorkState;
  if (!store) return;
  for (const controls of document.querySelectorAll("[data-work-transfer]")) {
    const download = controls.querySelector("[data-work-download]");
    const upload = controls.querySelector("[data-work-upload]");
    const status = controls.querySelector("[data-work-transfer-status]");
    download.disabled = upload.disabled = false;
    download.addEventListener("click", () => {
      const link = document.createElement("a");
      const url = URL.createObjectURL(new Blob([store.export()], { type: "application/json" }));
      link.href = url;
      link.download = document.querySelector("[data-unit-id]").dataset.unitId + "-arbeitsstand.json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    upload.addEventListener("change", async () => {
      const file = upload.files[0];
      if (!file) return;
      try {
        if (file.size > 3000000) throw new Error("Der Arbeitsstand ist zu groß.");
        const text = await file.text();
        if (!window.confirm("Den aktuellen Arbeitsstand dieser Einheit durch die Datei ersetzen?")) return;
        store.import(text);
        location.reload();
      } catch (error) { status.textContent = "Der Arbeitsstand wurde nicht geladen. " + error.message; }
      finally { upload.value = ""; }
    });
  }
})();
