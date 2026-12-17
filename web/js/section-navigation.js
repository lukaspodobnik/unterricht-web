// Den aktuellen Abschnitt auch nach Größenänderungen im Arbeitsbereich markieren.
(() => {
  const links = [...document.querySelectorAll('.section-links a[href^="#"]')];
  if (!links.length) return;
  const targets = links.map(link => document.getElementById(link.hash.slice(1)));

  function markSection() {
    const height = document.documentElement.scrollHeight;
    const anchor = targets.find(target => target?.matches(":target"));
    const line = innerHeight * 0.3;
    let active;
    if (height <= innerHeight + 1) {
      active = anchor;
    } else if (scrollY <= 0) {
      active = targets[0];
    } else if (scrollY + innerHeight >= height - 1) {
      active = anchor && anchor.getBoundingClientRect().top >= 0 ? anchor : targets.at(-1);
    } else {
      active = targets.find(target => {
        const rect = target?.getBoundingClientRect();
        return rect && rect.top <= line && rect.bottom > line;
      });
    }
    links.forEach((link, index) => {
      if (active && targets[index] === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      markSection();
    });
  }

  document.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  new ResizeObserver(schedule).observe(document.querySelector("main"));
  markSection();
})();
