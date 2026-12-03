// Synced from the Cyberwalla site (origin/main bb4bad6a) on 2026-12-03. Do not edit: run scripts/sync-kit.mjs.
// Page behaviour for a hash-routed site, where "#/route" is the address and a
// section cannot be reached with a plain #anchor: rail links carry
// data-lp-jump="<section id>", and the page calls lpWatchSections() after it
// renders. Also the hover readout for chart marks. Sources: paths.js, guides.js.
// A static page uses rail-static.js instead of the first half of this file.

// ── In-page navigation ────────────────────────────────────────────
// The hash is the route on this site, so sections cannot be reached with
// plain #anchors. The rail scrolls to them instead and tracks which one is on
// screen.
let lpSpy = null;

function lpStopWatching() {
  if (lpSpy) lpSpy.disconnect();
  lpSpy = null;
}

function lpWatchSections() {
  lpStopWatching();
  const links = [...document.querySelectorAll("[data-lp-jump]")];
  if (!links.length || !("IntersectionObserver" in window)) return;
  lpSpy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          if (link.dataset.lpJump === entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    // A thin band a quarter of the way down the viewport: whichever section
    // crosses it is the one being read.
    { rootMargin: "-25% 0px -70% 0px" },
  );
  links.forEach((link) => {
    const section = document.getElementById(link.dataset.lpJump);
    if (section) lpSpy.observe(section);
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-lp-jump]");
  if (!link) return;
  event.preventDefault();
  const section = document.getElementById(link.dataset.lpJump);
  if (!section) return;
  section.scrollIntoView({ block: "start" });
  section.focus({ preventScroll: true });
});

// Registered before app.js adds its own hashchange listener, so the observer
// for the page being left is gone before the next page renders.
window.addEventListener("hashchange", lpStopWatching);

// ── Chart readout ─────────────────────────────────────────────────
// Marks that carry a value they do not print (the middle columns of a long
// trend) show it on hover and on keyboard focus.
const gdTip = document.createElement("div");
gdTip.className = "gd-tip";
gdTip.hidden = true;

function gdShowTip(event) {
  const mark = event.target.closest && event.target.closest("[data-gd-tip]");
  if (!mark) return;
  if (!gdTip.isConnected) document.body.appendChild(gdTip);
  gdTip.textContent = mark.dataset.gdTip;
  gdTip.hidden = false;
  const box = mark.getBoundingClientRect();
  const half = gdTip.offsetWidth / 2;
  const x = Math.max(half + 8, Math.min(window.innerWidth - half - 8, box.left + box.width / 2));
  gdTip.style.left = `${x}px`;
  gdTip.style.top = `${Math.max(8, box.top - gdTip.offsetHeight - 6)}px`;
}

function gdHideTip() {
  gdTip.hidden = true;
}

document.addEventListener("pointerover", gdShowTip);
document.addEventListener("focusin", gdShowTip);
document.addEventListener("pointerout", gdHideTip);
document.addEventListener("focusout", gdHideTip);
window.addEventListener("scroll", gdHideTip, { passive: true });
window.addEventListener("hashchange", gdHideTip);
