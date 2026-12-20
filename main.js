// Theme toggle, year, reveal-on-scroll and the research chart. The page reads fine without this file.
(function () {
  var root = document.documentElement;

  // Theme toggle (remembered per browser)
  var button = document.getElementById("theme-toggle");
  function currentTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  if (button) {
    // aria-pressed tells screen readers whether dark mode is on
    var sync = function () {
      button.setAttribute("aria-pressed", String(currentTheme() === "dark"));
    };
    sync();
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", sync);
    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      sync();
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }

  // Highlight the section in view in the header links (and keep it visible in the scrollable mobile row)
  var navRow = document.querySelector(".nav-links");
  var navLinks = navRow ? navRow.querySelectorAll('a[href^="#"]') : [];
  if (navLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    navLinks.forEach(function (a) {
      byId[a.getAttribute("href").slice(1)] = a;
    });
    var setCurrent = function (id) {
      navLinks.forEach(function (a) {
        if (a === byId[id]) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      var link = byId[id];
      if (link && navRow.scrollWidth > navRow.clientWidth) {
        var left = link.offsetLeft - (navRow.clientWidth - link.offsetWidth) / 2;
        navRow.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      }
    };
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      // A section counts as current while it crosses a band just under the header
      { rootMargin: "-30% 0px -60% 0px" }
    );
    Object.keys(byId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spy.observe(section);
    });
    var top = document.getElementById("top");
    if (top) {
      new IntersectionObserver(
        function (entries) {
          if (entries[0].isIntersecting) setCurrent(null);
        },
        { rootMargin: "-30% 0px -60% 0px" }
      ).observe(top);
    }
  }

  // Research chart: dot plot of test accuracy (dissertation, Table 1)
  var host = document.getElementById("eeg-chart");
  var tip = document.getElementById("eeg-tip");
  if (!host) return;

  var FR = (document.documentElement.lang || "").slice(0, 2) === "fr";
  var SERIES = [
    { key: "raw", name: FR ? "Signal brut (512)" : "Raw signal (512)", color: "var(--series-1)", shape: "circle" },
    { key: "p5", name: FR ? "ACP · 5 composantes" : "PCA · 5 components", color: "var(--series-2)", shape: "square" },
    { key: "p30", name: FR ? "ACP · 30 composantes" : "PCA · 30 components", color: "var(--series-3)", shape: "diamond" },
  ];
  var DATA = [
    { algo: "Random Forest", raw: 55.79, p5: 59.71, p30: 61.85 },
    { algo: "KNN", raw: 59.18, p5: 53.83, p30: 57.04 },
    { algo: FR ? "Arbre J48" : "J48 decision tree", raw: 54.36, p5: 52.4, p30: 56.5 },
    { algo: "MLP", raw: 55.97, p5: 51.69, p30: 53.29 },
    { algo: FR ? "Rég. logistique" : "Logistic Regression", raw: 53.29, p5: 55.25, p30: 52.94 },
    { algo: "Naive Bayes", raw: 47.23, p5: 54.18, p30: 50.98 },
    { algo: "SVM", raw: 49.19, p5: 49.01, p30: 53.29 },
    { algo: "k-means", raw: 50.1, p5: 50.05, p30: 50.58 },
  ];
  var X_MIN = 45;
  var X_MAX = 65;
  var NS = "http://www.w3.org/2000/svg";
  function pct(v, digits) {
    var s = digits == null ? String(v) : v.toFixed(digits);
    return FR ? s.replace(".", ",") + " %" : s + "%";
  }

  function el(name, attrs, parent) {
    var node = document.createElementNS(NS, name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  function marker(shape, cx, cy, color, parent) {
    var r = 5;
    if (shape === "circle") return el("circle", { cx: cx, cy: cy, r: r, fill: color, class: "mark" }, parent);
    if (shape === "square")
      return el("rect", { x: cx - r + 0.5, y: cy - r + 0.5, width: 2 * r - 1, height: 2 * r - 1, rx: 1.5, fill: color, class: "mark" }, parent);
    var d = "M" + cx + " " + (cy - r - 1) + " L" + (cx + r + 1) + " " + cy + " L" + cx + " " + (cy + r + 1) + " L" + (cx - r - 1) + " " + cy + "Z";
    return el("path", { d: d, fill: color, class: "mark" }, parent);
  }

  function render() {
    var width = Math.max(300, host.clientWidth);
    var labelW = width < 420 ? 112 : 136;
    var right = 18;
    var top = 8;
    var rowH = 30;
    var axisH = 26;
    var height = top + DATA.length * rowH + axisH;
    var plotW = width - labelW - right;
    function x(v) {
      return labelW + ((v - X_MIN) / (X_MAX - X_MIN)) * plotW;
    }

    host.textContent = "";
    var svg = el("svg", { viewBox: "0 0 " + width + " " + height, width: width, height: height }, host);

    // Recessive grid and axis ticks
    [45, 50, 55, 60, 65].forEach(function (t) {
      el("line", { x1: x(t), x2: x(t), y1: top, y2: top + DATA.length * rowH, class: t === 50 ? "chance" : "grid" }, svg);
      var label = el("text", { x: x(t), y: height - 8, "text-anchor": "middle", class: "tick" }, svg);
      label.textContent = pct(t);
    });

    DATA.forEach(function (row, i) {
      var cy = top + i * rowH + rowH / 2;
      var name = el("text", { x: 0, y: cy + 4, class: "row-label" }, svg);
      name.textContent = row.algo;

      var values = SERIES.map(function (s) {
        return row[s.key];
      });
      el("line", { x1: x(Math.min.apply(null, values)), x2: x(Math.max.apply(null, values)), y1: cy, y2: cy, class: "span" }, svg);

      SERIES.forEach(function (s) {
        var cx = x(row[s.key]);
        marker(s.shape, cx, cy, s.color, svg);
        var hit = el("circle", { cx: cx, cy: cy, r: 11, class: "hit", tabindex: "0" }, svg);
        var text = row.algo + " · " + s.name + ": " + pct(row[s.key], 2);
        hit.setAttribute("aria-label", text);
        function show() {
          tip.textContent = text;
          tip.style.left = cx + "px";
          tip.style.top = host.offsetTop + cy + "px";
          tip.classList.add("on");
        }
        function hide() {
          tip.classList.remove("on");
        }
        hit.addEventListener("mouseenter", show);
        hit.addEventListener("focus", show);
        hit.addEventListener("mouseleave", hide);
        hit.addEventListener("blur", hide);
      });
    });

    // One direct label: the best result
    var best = DATA[0];
    var bx = x(best.p30);
    var by = top + rowH / 2;
    var label = el("text", { x: bx - 9, y: by - 9, "text-anchor": "end", class: "value-label" }, svg);
    label.textContent = pct(best.p30, 2);
  }

  render();
  if ("ResizeObserver" in window) {
    var last = host.clientWidth;
    new ResizeObserver(function () {
      if (host.clientWidth !== last) {
        last = host.clientWidth;
        render();
      }
    }).observe(host);
  }
})();
