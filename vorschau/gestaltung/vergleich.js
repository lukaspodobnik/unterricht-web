const designs = [
  ["ist", "Ist-Zustand", "#aa98be"],
  ["atlas", "Atlas", "#428b7d"],
  ["folio", "Folio", "#99472f"],
  ["werkbank", "Werkbank", "#3767ca"],
  ["kiesel", "Kiesel", "#c29348"],
  ["register", "Register", "#d5452b"],
];
const params = new URLSearchParams(location.search);
const site = new URL("site/", location.href);
const frame = document.querySelector("iframe");
const designsMenu = document.querySelector("#entwurf");
const pagesMenu = document.querySelector("#ansicht");
const buttons = document.querySelector(".varianten");
let design = designs.some(([id]) => id === params.get("entwurf")) ? params.get("entwurf") : "atlas";

function updateControls() {
  designsMenu.value = design;
  for (const button of buttons.children) {
    button.setAttribute("aria-pressed", String(button.value === design));
  }
}

function syncPage() {
  const url = new URL(frame.contentWindow.location.href);
  if (!url.href.startsWith(site.href)) return;
  const path = url.pathname.slice(site.pathname.length);
  pagesMenu.querySelector("[data-extra]")?.remove();
  if (![...pagesMenu.options].some(option => option.value === path)) {
    const option = new Option(frame.contentDocument.title.split(" · ")[0], path);
    option.dataset.extra = "";
    pagesMenu.add(option);
  }
  pagesMenu.value = path;
  const state = new URLSearchParams({ entwurf: design });
  if (path || url.search || url.hash) state.set("seite", path + url.search + url.hash);
  history.replaceState(null, "", "?" + state);
}

function applyDesign() {
  const doc = frame.contentDocument;
  if (!doc?.querySelector(".page-layout")) return;
  // Die oberste sichtbare Aufgabe bleibt beim Umbruch der Seite im Blick.
  const section = [...doc.querySelectorAll("main > section[id]")].find(element => {
    const rect = element.getBoundingClientRect();
    return rect.top <= 0 && rect.bottom > 0;
  });
  const offset = section?.getBoundingClientRect().top;
  if (design === "ist") delete doc.documentElement.dataset.design;
  else doc.documentElement.dataset.design = design;
  if (section) {
    frame.contentWindow.scrollBy({top: section.getBoundingClientRect().top - offset, behavior: "instant"});
  }
}

function switchDesign(id) {
  design = id;
  updateControls();
  applyDesign();
  syncPage();
}

for (const [id, name, swatch] of designs) {
  designsMenu.add(new Option(name, id));
  const button = document.createElement("button");
  button.type = "button";
  button.value = id;
  button.textContent = name;
  button.style.setProperty("--swatch", swatch);
  button.addEventListener("click", () => switchDesign(id));
  buttons.append(button);
}
updateControls();
designsMenu.addEventListener("change", () => switchDesign(designsMenu.value));
pagesMenu.addEventListener("change", () => { frame.src = new URL(pagesMenu.value, site); });

frame.addEventListener("load", () => {
  const doc = frame.contentDocument;
  if (!doc) return;
  if (doc.querySelector(".page-layout")) {
    const link = doc.createElement("link");
    link.rel = "stylesheet";
    link.media = "screen";
    link.href = new URL("stile/entwuerfe.css", location.href);
    doc.head.append(link);
    applyDesign();
  }
  syncPage();
  frame.contentWindow.addEventListener("hashchange", syncPage);
});
const initialPage = new URL(params.get("seite") || "", site);
frame.src = initialPage.href.startsWith(site.href) ? initialPage : site;
