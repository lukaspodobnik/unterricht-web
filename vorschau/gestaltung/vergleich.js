const revision = "kurs-2";
const params = new URLSearchParams(location.search);
const site = new URL("site/", location.href);
const frame = document.querySelector("iframe");
const designsMenu = document.querySelector("#entwurf");
const pagesMenu = document.querySelector("#ansicht");
const changeButton = document.querySelector("#wechsel");
const homeControls = document.querySelector("#startseiten");
const courseControls = document.querySelector("#kursansichten");
const favorite = "sonnengelb";
const baseDesign = "lichtung";
const variants = new Set([favorite, "sonnengelb-alt", "seeblick", "lesesaal", "arkaden"]);
const appNames = new Map([
  ["raster", "Trainer & Spiele"],
  ["liste", "Anwendungen"],
  ["spalte", "Lernwerkzeuge"],
]);
let home = appNames.has(params.get("start")) ? params.get("start") : "raster";
let course = params.get("kurs") === "raster" ? "raster" : "liste";
designsMenu.value = params.get("entwurf");
let design = designsMenu.value || favorite;
// Die Startliste bleibt in Sonnengelb ausdrücklich zum Vergleich erreichbar.
let selectedHome = design === favorite && home === "liste" ? "liste" : "raster";
let previous = design === favorite ? baseDesign : design;

function usesLayouts() {
  return design === baseDesign || variants.has(design);
}

function layout() {
  if (design === favorite) return selectedHome;
  // Lichtung behält beim Rückwechsel auch die dritte Anordnung.
  return home === "spalte" && variants.has(design) ? "raster" : home;
}

function updateControls() {
  designsMenu.value = design;
  const target = design === favorite ? previous : favorite;
  const option = designsMenu.querySelector(`option[value="${target}"]`);
  changeButton.value = target;
  changeButton.textContent = option.text;
  changeButton.title = "Wechseln zu " + option.text;
  changeButton.setAttribute("aria-label", changeButton.title);
  for (const button of homeControls.children) {
    if (button.value === "raster") button.textContent = design === favorite ? "Raster ✓" : "Raster";
    button.hidden = variants.has(design) && button.value === "spalte";
    button.setAttribute("aria-pressed", String(usesLayouts() && button.value === layout()));
  }
  for (const button of courseControls.children) {
    button.setAttribute("aria-pressed", String(button.value === course));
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
  homeControls.hidden = !usesLayouts() || !frame.contentDocument.querySelector(".home-header");
  courseControls.hidden = design !== favorite || !frame.contentDocument.querySelector(".curriculum-section .unit-link");
  const state = new URLSearchParams({ entwurf: design, v: revision });
  if (layout() !== "raster") state.set("start", layout());
  if (course !== "liste" || !courseControls.hidden) state.set("kurs", course);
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
    let target = selected || (doc.defaultView.scrollY > 0 ? visible[0] : null);
    if (usesLayouts()) {
      // Bei mehrspaltigen Jahrgangsgruppen ist nur das angesprungene Ziel eindeutig.
      if (doc.querySelector(".home-header")) target = doc.querySelector(".grade-group:target");
      else if (design === favorite && doc.documentElement.scrollHeight <= doc.defaultView.innerHeight + 1) {
        target = targets.find(item => item?.matches(":target"));
      } else if (doc.defaultView.scrollY === 0) target = targets[0];
      else if (doc.defaultView.scrollY + doc.defaultView.innerHeight >= doc.documentElement.scrollHeight - 1) {
        const last = targets.at(-1);
        target = targets.find(item => item?.matches(":target") && item.getBoundingClientRect().top >= 0) || last;
      }
    }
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
  return mark;
}

// Die Jahrgänge behalten ihre Ziele und ihre Reihenfolge. Zum Vergleich
// lässt sich der Fachblock wieder in die bisherige Startseite zurücklegen.
function groupSubject(doc, heading) {
  const subject = doc.querySelector(".subject-block");
  const title = heading.querySelector("h1");
  if (design === favorite && !subject) {
    const author = doc.createElement("span");
    author.className = "home-author";
    author.textContent = "L. Podobnik";
    doc.querySelector(".sidebar").append(author);
    const block = doc.createElement("section");
    block.className = "subject-block";
    block.setAttribute("aria-labelledby", "subject-title");
    const name = doc.createElement("h2");
    name.id = "subject-title";
    name.textContent = title.textContent;
    title.textContent = "Unterrichtsmaterialien";
    block.append(name, ...doc.querySelectorAll(".grade-group"));
    for (const grade of block.querySelectorAll(".grade-heading")) grade.setAttribute("aria-level", "3");
    heading.after(block);
  } else if (design !== favorite && subject) {
    doc.querySelector(".home-author").remove();
    title.textContent = subject.querySelector("h2").textContent;
    for (const grade of subject.querySelectorAll(".grade-heading")) grade.removeAttribute("aria-level");
    subject.replaceWith(...subject.querySelectorAll(".grade-group"));
  }
}

function placeAppLink(doc) {
  const link = doc.querySelector("a[data-app]") ||
    [...doc.querySelectorAll(".site-links a")].find(item => item.href === new URL("uebungen/", site).href);
  if (!link) return;

  const active = usesLayouts();
  const start = layout();
  const name = design === favorite ? "Trainer & Spiele" : active ? appNames.get(start) : "Übungen";
  link.textContent = name;
  link.toggleAttribute("data-app", active);
  const title = doc.querySelector(".page-header h1");
  if (link.matches("[aria-current]")) title.textContent = name;
  const heading = doc.querySelector(".home-header");
  if (!heading) return;
  groupSubject(doc, heading);

  // Die ursprüngliche Liste und das Listenelement bleiben für die Rückkehr erhalten.
  const list = doc.querySelector(".site-links");
  const item = list.querySelector("[data-app-item]") || link.parentElement;
  item.toggleAttribute("data-app-item", active);
  const grades = doc.querySelector(".grade-navigation");
  grades.hidden = design === favorite;
  if (active && start === "raster" && design !== favorite) heading.after(grades);
  else doc.querySelector(".site-navigation").after(grades);
  if (design === favorite) {
    item.hidden = true;
    const scope = doc.createElement("span");
    scope.textContent = "Alle Jahrgänge";
    link.append(scope);
    heading.after(link);
  } else if (active && start !== "raster") {
    item.hidden = true;
    if (start === "liste") heading.after(link);
    else grades.after(link);
  } else {
    item.hidden = false;
    if (link.parentElement !== item) item.append(link);
  }
}

function applyDesign() {
  const doc = frame.contentDocument;
  if (!doc?.querySelector(".page-layout")) return;
  // Die oberste sichtbare Aufgabe bleibt beim Umbruch der Seite im Blick.
  const section = [...doc.querySelectorAll("main > section[id], .subject-block > .grade-group")].find(element => {
    const rect = element.getBoundingClientRect();
    return rect.top <= 0 && rect.bottom > 0;
  });
  const offset = section?.getBoundingClientRect().top;
  const data = doc.documentElement.dataset;
  // Die Varianten ergänzen Lichtungs Layout und Arbeitsbereiche.
  if (design === "ist") delete data.design;
  else data.design = usesLayouts() ? baseDesign : design;
  if (variants.has(design)) data.variante = design === "sonnengelb-alt" ? "sonnengelb" : design;
  else delete data.variante;
  if (usesLayouts()) data.start = layout();
  else delete data.start;
  if (design === favorite) data.kurs = course;
  else delete data.kurs;
  placeAppLink(doc);
  if (section) {
    frame.contentWindow.scrollBy({top: section.getBoundingClientRect().top - offset, behavior: "instant"});
  }
}

function switchDesign(id) {
  if (id !== favorite) previous = id;
  design = id;
  updateControls();
  applyDesign();
  syncPage();
}

// WebKit beginnt sonst schon im ursprünglichen Layout zum Anker zu scrollen.
const initialPage = new URL(params.get("seite") || "", site);
let initialAnchor = "";
if (usesLayouts() && initialPage.href.startsWith(site.href) && !/\/(praesentation|sicherung)\//.test(initialPage.pathname)) {
  initialAnchor = initialPage.hash;
  initialPage.hash = "";
}
frame.addEventListener("load", () => {
  const doc = frame.contentDocument;
  if (!doc) return;
  const pending = initialAnchor && new URL(initialAnchor, doc.URL).href;
  initialAnchor = "";
  if (doc.querySelector(".page-layout")) {
    const link = doc.createElement("link");
    link.rel = "stylesheet";
    link.media = "screen";
    link.href = new URL(`stile/entwuerfe.css?v=${revision}`, location.href);
    // Nach dem ersten Layout mit Entwurfsstilen den ursprünglichen Anker ausrichten.
    const anchor = doc.location.hash;
    const mark = markLocation(doc);
    link.addEventListener("load", () => {
      if (pending && !doc.location.hash) doc.location.replace(pending);
      if (design === "ist") return;
      if (anchor && doc.location.hash === anchor) {
        doc.querySelector(":target")?.scrollIntoView({behavior: "instant"});
      }
      mark?.();
    }, {once: true});
    doc.head.append(link);
    applyDesign();
  } else if (pending) {
    doc.location.replace(pending);
  }
  syncPage();
  frame.contentWindow.addEventListener("hashchange", syncPage);
});
if (location.protocol === "file:") {
  location.replace("http://127.0.0.1:8419/" + location.search);
} else if (!courseControls && params.get("v") !== revision) {
  // Eine ältere Vergleichsseite aus dem Cache hat noch keine Kursauswahl.
  params.set("v", revision);
  location.replace("?" + params);
} else {
  changeButton.addEventListener("click", () => switchDesign(changeButton.value));
  for (const button of homeControls.children) {
    button.addEventListener("click", () => {
      if (design === favorite) selectedHome = button.value;
      else home = button.value;
      switchDesign(design);
    });
  }
  for (const button of courseControls.children) {
    button.addEventListener("click", () => {
      course = button.value;
      switchDesign(design);
    });
  }
  updateControls();
  designsMenu.addEventListener("change", () => switchDesign(designsMenu.value));
  pagesMenu.addEventListener("change", () => { frame.src = new URL(pagesMenu.value, site); });
  frame.src = initialPage.href.startsWith(site.href) ? initialPage : site;
}
