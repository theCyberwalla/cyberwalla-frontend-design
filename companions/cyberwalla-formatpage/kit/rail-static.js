// The rail on a static page, where a section is reached with a plain #anchor
// (<a href="#sources"> to <section id="sources">). Marks the rail link for the
// section being read. Load it at the end of <body>. A hash-routed site uses
// behavior.js instead.
const railLinks = [...document.querySelectorAll(".lp-rail a")];
if (railLinks.length && "IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        railLinks.forEach((link) => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    // A thin band a quarter of the way down the viewport: whichever section
    // crosses it is the one being read.
    { rootMargin: "-25% 0px -70% 0px" },
  );
  document.querySelectorAll(".lp-main > section[id]").forEach((section) => spy.observe(section));
}
