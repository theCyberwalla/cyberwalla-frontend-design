// Wires every [data-theme-toggle] button: flips data-theme on <html>, saves the
// choice as localStorage "theme" ("light" | "dark"), and keeps the button's
// label and aria-pressed true to what a click will do. Load with defer.
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-theme-toggle]");

  function sync() {
    var dark = root.getAttribute("data-theme") === "dark";
    var label = dark ? "Switch to light theme" : "Switch to dark theme";
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", dark ? "true" : "false");
      buttons[i].setAttribute("aria-label", label);
      buttons[i].setAttribute("title", label);
    }
  }

  function toggle() {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
    sync();
    // Pages with charts listen for this and redraw with the new token values.
    document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: next } }));
  }

  for (var i = 0; i < buttons.length; i++) buttons[i].addEventListener("click", toggle);
  sync();
})();
