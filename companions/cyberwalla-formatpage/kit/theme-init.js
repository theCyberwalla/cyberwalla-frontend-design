// Applies the saved theme before first paint. Load it synchronously in <head>,
// before any stylesheet, as an external file so a strict CSP holds.
// Light is the default when nothing is stored.
(function () {
  var theme = "light";
  try {
    if (localStorage.getItem("theme") === "dark") theme = "dark";
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", theme);
})();
