const groups = [
  {name: "Neue Entwürfe", initial: "kiesel-fein", designs: [
    ["kiesel-fein", "Kiesel fein", "#d0a25d"],
    ["leinen", "Leinen", "#b99d70"],
    ["hain", "Hain", "#82966b"],
    ["ton", "Ton", "#b27454"],
    ["ufer", "Ufer", "#57867d"],
  ]},
  {name: "Erster Vergleich", initial: "kiesel", designs: [
    ["ist", "Ist-Zustand", "#aa98be"],
    ["atlas", "Atlas", "#428b7d"],
    ["folio", "Folio", "#99472f"],
    ["werkbank", "Werkbank", "#3767ca"],
    ["kiesel", "Kiesel", "#c29348"],
    ["register", "Register", "#d5452b"],
  ]},
];
const params = new URLSearchParams(location.search);
const site = new URL("site/", location.href);
const frame = document.querySelector("iframe");
const designsMenu = document.querySelector("#entwurf");
const pagesMenu = document.querySelector("#ansicht");
const buttons = document.querySelector(".varianten");
const groupMenu = document.querySelector("#reihe");
const groupForDesign = new Map();
const lastDesign = groups.map(group => group.initial);
let design = params.get("entwurf");

function updateControls() {
  const group = groupForDesign.get(design);
  designsMenu.value = design;
  groupMenu.value = String(group);
  lastDesign[group] = design;
  for (const button of buttons.children) {
    button.hidden = groupForDesign.get(button.value) !== group;
    button.setAttribute("aria-pressed", String(button.value === design));
  }
}

function syncPage() {
  if (!frame.contentDocument) return;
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

// Die Markierung folgt den vorhandenen Sprungzielen, auch beim Scrollen.
function markLocation(doc) {
  const links = [...doc.querySelectorAll('.section-navigation a[href^="#"]')];
  const targets = links.map(link => doc.getElementById(link.hash.slice(1)));
  function mark() {
    const line = doc.defaultView.innerHeight * .3;
    const visible = targets.filter(target => {
      const box = target?.getBoundingClientRect();
      return box && box.top <= line && box.bottom > line;
    });
    const selected = visible.find(item => "#" + item.id === doc.location.hash);
    const target = selected || (doc.defaultView.scrollY > 0 ? visible[0] : null);
    links.forEach((link, index) => link.toggleAttribute("data-location", Boolean(target && targets[index] === target)));
  }
  if (!links.length) return;
  let scheduled = false;
  function schedule() {
    if (scheduled || design === "ist") return;
    scheduled = true;
    doc.defaultView.requestAnimationFrame(() => { mark(); scheduled = false; });
  }
  doc.addEventListener("scroll", schedule, {passive: true});
  doc.defaultView.addEventListener("resize", schedule);
  doc.defaultView.addEventListener("hashchange", schedule);
  new ResizeObserver(schedule).observe(doc.querySelector("main"));
  schedule();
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

groups.forEach((group, index) => {
  groupMenu.add(new Option(group.name, String(index)));
  const options = document.createElement("optgroup");
  options.label = group.name;
  for (const [id, name, swatch] of group.designs) {
    groupForDesign.set(id, index);
    options.append(new Option(name, id));
    const button = document.createElement("button");
    button.type = "button";
    button.value = id;
    button.textContent = name;
    button.style.setProperty("--swatch", swatch);
    button.addEventListener("click", () => switchDesign(id));
    buttons.append(button);
  }
  designsMenu.append(options);
});
if (!groupForDesign.has(design)) design = groups[0].initial;
groupMenu.addEventListener("change", () => switchDesign(lastDesign[groupMenu.value]));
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
    // Nach dem ersten Layout mit Entwurfsstilen den ursprünglichen Anker ausrichten.
    const anchor = doc.location.hash;
    if (anchor) link.addEventListener("load", () => {
      if (design !== "ist" && doc.location.hash === anchor) {
        doc.querySelector(":target")?.scrollIntoView({behavior: "instant"});
      }
    }, {once: true});
    doc.head.append(link);
    applyDesign();
    markLocation(doc);
  }
  syncPage();
  frame.contentWindow.addEventListener("hashchange", syncPage);
});
const initialPage = new URL(params.get("seite") || "", site);
if (location.protocol === "file:") {
  location.replace("http://127.0.0.1:8419/" + location.search);
} else {
  frame.src = initialPage.href.startsWith(site.href) ? initialPage : site;
}
