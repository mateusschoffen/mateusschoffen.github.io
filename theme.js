// Runs in <head> before first paint: restores the saved theme and marks that JS is available.
document.documentElement.classList.add("js");
try {
  var t = localStorage.getItem("theme");
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
} catch (e) {}
