// The brand motif: several noisy channels (like EEG) calm down and merge into one clean line that ends in a dot,
// with "keep it simple." next to it. The complex made simple. Shared by every minimal banner.
//
//   drawSignal({ x0: 1060, x1: 1390, end: 1460, cy: 190 })
//   x0: where the channels start (faded in), x1: where they have merged, end: the dot, cy: the line's height.
//   An element with id="motto" is placed under the dot, right-aligned to it.
function drawSignal({ x0, x1, end, cy, channels = 5, spread = 30, amp = 10, seed = 7 }) {
  const NS = "http://www.w3.org/2000/svg";
  const W = document.documentElement.clientWidth;
  const H = document.documentElement.clientHeight;
  const svg = document.createElementNS(NS, "svg");
  for (const [k, v] of Object.entries({ class: "signal", width: W, height: H, viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true" }))
    svg.setAttribute(k, v);
  svg.innerHTML = `
    <defs>
      <linearGradient id="fade" x1="${x0}" x2="${end - 10}" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#7cc4fb" stop-opacity="0"/>
        <stop offset=".3" stop-color="#5fb3f8" stop-opacity=".7"/>
        <stop offset="1" stop-color="#2563eb" stop-opacity="1"/>
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#fade)" stroke-width="2" stroke-linecap="round"></g>
    <circle cx="${end}" cy="${cy}" r="15" fill="#2563eb" fill-opacity=".10" stroke="#2563eb" stroke-opacity=".35" stroke-width="2"/>
    <circle cx="${end}" cy="${cy}" r="6.5" fill="#2563eb"/>`;
  document.body.prepend(svg);

  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const g = svg.querySelector("g");
  const mid = (channels - 1) / 2;
  for (let c = 0; c < channels; c++) {
    const base = cy + (c - mid) * spread;
    const waves = [0, 1, 2].map(() => ({ f: 0.03 + rand() * 0.08, p: rand() * 6.28, a: 0.4 + rand() * 0.6 }));
    let d = "";
    for (let x = x0; x <= end; x += 2) {
      const t = Math.min(1, (x - x0) / (x1 - x0));
      const ease = t * t * (3 - 2 * t);
      const noise = waves.reduce((s, w) => s + w.a * Math.sin(x * w.f + w.p), 0);
      const y = base + (cy - base) * ease + noise * amp * (1 - ease);
      d += (d ? "L" : "M") + x + " " + y.toFixed(1);
    }
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", d);
    path.setAttribute("stroke-opacity", (0.55 + 0.45 * (1 - Math.abs(c - mid) / mid)).toFixed(2));
    g.appendChild(path);
  }

  const motto = document.getElementById("motto");
  if (motto) {
    motto.style.left = end + 16 + "px";
    motto.style.top = cy + 30 + "px";
  }
}
