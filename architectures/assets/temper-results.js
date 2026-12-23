/* Temper results. Every number drawn here is computed from the recorded
   per-problem pass counts in temper-results-data.js. */
(function () {
  "use strict";
  const { tries, tasks, paired } = window.TemperResults;
  const { svg, reducedMotion } = window.Arch;
  const arms = {
    base: { name: "Frozen base model", at: 0, color: "#d9d9d9" },
    sft: { name: "Rejection SFT", at: 1, color: "#61f579" },
    grpo: { name: "GRPO", at: 2, color: "#a696ff" },
  };
  const total = tries * 3;
  const rows = tasks.map(([id, digits]) => {
    const n = [...digits].map(Number);
    return { id, seeds: [n.slice(0, 3), n.slice(3, 6), n.slice(6, 9)], sums: [0, 1, 2].map((a) => n[a * 3] + n[a * 3 + 1] + n[a * 3 + 2]) };
  });
  const $ = (id) => document.getElementById(id);
  const signed = (v, d = 2) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(d);

  /* ── 200 problems ── */
  let pair = ["grpo", "sft"], active = null;
  const host = $("dots"), chart = svg("svg", { "aria-hidden": "true" }, host);
  const axis = svg("g", {}, chart), dotLayer = svg("g", {}, chart), ring = svg("circle", { class: "ring", r: 0 }, chart);
  const dots = rows.map((row, i) => {
    const el = svg("circle", { class: "dot" }, dotLayer);
    el.addEventListener("pointerenter", () => pick(i));
    el.addEventListener("click", () => pick(i));
    return el;
  });
  let order = [], spots = [], radius = 5;
  const diff = (row) => row.sums[arms[pair[0]].at] - row.sums[arms[pair[1]].at];

  function layout() {
    const width = host.clientWidth;
    if (!width) return;
    // One scale for all three comparisons, so switching never rescales the axis.
    const reach = Math.max(...rows.flatMap((r) => [Math.abs(r.sums[2] - r.sums[1]), Math.abs(r.sums[2] - r.sums[0]), Math.abs(r.sums[1] - r.sums[0])]));
    const bins = reach * 2 + 1, slot = width / bins;
    const across = width < 600 ? 3 : 6, pitch = Math.min(14, slot / (across + 0.6));
    radius = pitch * 0.4;
    const counts = Array(bins).fill(0);
    // Room for the tallest column of any comparison, so the chart never changes height.
    const most = Math.max(...[[2, 1], [2, 0], [1, 0]].map(([a, b]) => {
      const c = Array(bins).fill(0);
      rows.forEach((r) => c[r.sums[a] - r.sums[b] + reach]++);
      return Math.max(...c);
    }));
    const tallest = Math.ceil(most / across);
    const base = Math.ceil(tallest * pitch) + (width < 600 ? 74 : 24), height = base + 44;
    chart.setAttribute("viewBox", `0 0 ${width} ${height}`);
    chart.setAttribute("height", height);
    const byBin = rows.map((r, i) => ({ i, d: diff(r) })).sort((a, b) => a.d - b.d || rows[b.i].sums[arms[pair[0]].at] - rows[a.i].sums[arms[pair[0]].at]);
    order = byBin.map((x) => x.i);
    byBin.forEach(({ i, d }) => {
      const b = d + reach, n = counts[b]++;
      const x = slot * (b + 0.5) + ((n % across) - (across - 1) / 2) * pitch;
      const y = base - pitch / 2 - Math.floor(n / across) * pitch;
      spots[i] = [x, y];
      dots[i].setAttribute("cx", x);
      dots[i].setAttribute("cy", y);
      dots[i].setAttribute("r", radius);
      dots[i].setAttribute("fill", d === 0 ? "#4a4a4a" : arms[pair[d > 0 ? 0 : 1]].color);
    });
    axis.replaceChildren();
    svg("line", { x1: 0, x2: width, y1: base + 6, y2: base + 6, stroke: "rgba(255,255,255,.25)" }, axis);
    const label = (x, y, text, anchor, cls) => { const t = svg("text", { x, y, "text-anchor": anchor }, axis); if (cls) t.setAttribute("class", cls); t.textContent = text; };
    const step = width < 600 ? 6 : 3;
    for (let d = -Math.floor(reach / step) * step; d <= reach; d += step)
      label(slot * (d + reach + 0.5), base + 25, d === 0 ? "Same" : signed(d, 0), "middle");
    const win = byBin.filter((x) => x.d > 0).length, lose = byBin.filter((x) => x.d < 0).length;
    label(0, 26, lose, "start", "tally");
    label(0, 46, `${arms[pair[1]].name} solved more often`, "start");
    label(width, 26, win, "end", "tally");
    label(width, 46, `${arms[pair[0]].name} solved more often`, "end");
    $("tie-note").textContent = `Each dot is one problem, attempted ${total} times by each model. Position shows how many more of those attempts ${pair[0] === "sft" ? "rejection SFT" : "GRPO"} got right than ${pair[1] === "base" ? "the frozen base model" : "rejection SFT"}. ${200 - win - lose} problems came out the same.`;
    host.setAttribute("aria-label", `${arms[pair[0]].name} against ${arms[pair[1]].name}: ahead on ${win} problems, behind on ${lose}, level on ${200 - win - lose}. Use the arrow keys to read each problem.`);
    if (active !== null) mark();
  }
  function mark() {
    ring.setAttribute("cx", spots[active][0]);
    ring.setAttribute("cy", spots[active][1]);
    ring.setAttribute("r", radius + 3);
  }
  function pick(i) {
    active = i;
    mark();
    const row = rows[i];
    $("readout").innerHTML = `<div>Problem<br><b>MBPP+ ${row.id}</b></div>` + Object.values(arms).map((arm) =>
      `<div>${arm.name} <b>${row.sums[arm.at]} of ${total}</b><div class="tries" aria-hidden="true">` +
      row.seeds[arm.at].map((n) => "<span>" + Array.from({ length: tries }, (_, t) => `<i${t < n ? ` style="background:${arm.color}"` : ""}></i>`).join("") + "</span>").join("") + "</div></div>").join("");
  }
  host.addEventListener("keydown", (e) => {
    const move = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const at = active === null ? (move > 0 ? -1 : order.length) : order.indexOf(active);
    pick(order[Math.min(order.length - 1, Math.max(0, at + move))]);
  });
  const choices = [...$("pair").children];
  choices.forEach((b) => b.addEventListener("click", () => {
    pair = b.dataset.pair.split("-");
    choices.forEach((x) => x.setAttribute("aria-pressed", x === b));
    layout();
    resample(false);
  }));

  /* ── Paired bootstrap, run in the visitor's browser ── */
  const plot = $("boot-plot"), H = 260, lo = -3, hi = 5, binsN = 80, draws = 10000;
  let W = 640;
  const X = (v) => ((v - lo) / (hi - lo)) * W;
  let job = 0;
  function random(seed) { // mulberry32
    return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function drawHistogram(means, color, interval) {
    const heights = Array(binsN).fill(0);
    means.forEach((m) => { const b = Math.floor(((m - lo) / (hi - lo)) * binsN); if (b >= 0 && b < binsN) heights[b]++; });
    // Fixed vertical scale: the pile grows as resamples arrive.
    const top = draws * 0.1;
    W = plot.parentElement.clientWidth || 640;
    plot.setAttribute("viewBox", `0 0 ${W} ${H}`);
    plot.replaceChildren();
    heights.forEach((n, b) => {
      if (!n) return;
      const v = lo + ((b + 0.5) / binsN) * (hi - lo), h = Math.min(1, n / top) * (H - 60);
      svg("rect", { x: (b * W) / binsN + 0.5, y: H - 34 - h, width: W / binsN - 1, height: h, fill: v > 0 ? color : "#4a4a4a" }, plot);
    });
    svg("line", { x1: 0, x2: W, y1: H - 34, y2: H - 34, stroke: "rgba(255,255,255,.25)" }, plot);
    svg("line", { x1: X(0), x2: X(0), y1: 14, y2: H - 28, stroke: "rgba(255,255,255,.6)" }, plot);
    for (let v = lo + 1; v < hi; v++) { const t = svg("text", { x: X(v), y: H - 12, "text-anchor": "middle" }, plot); t.textContent = v === 0 ? "No gain" : signed(v, 0); }
    if (interval) {
      svg("line", { x1: X(interval[0]), x2: X(interval[1]), y1: 14, y2: 14, stroke: "#fff", "stroke-width": 2 }, plot);
      interval.forEach((v, i) => { svg("line", { x1: X(v), x2: X(v), y1: 9, y2: 19, stroke: "#fff", "stroke-width": 2 }, plot); const t = svg("text", { x: X(v) + (i ? 8 : -8), y: 18, "text-anchor": i ? "start" : "end" }, plot); t.textContent = signed(v); });
    }
  }
  // The chart sits in a closed section. Nothing is drawn or computed until it opens.
  const open = () => plot.parentElement.clientWidth > 0;
  function resample(animate) {
    if (!open()) return;
    const mine = ++job, d = rows.map((r) => (diff(r) / total) * 100), n = d.length;
    const next = random(animate ? (Math.random() * 2 ** 32) | 0 : 42), means = [];
    const color = arms[pair[0]].color, published = paired[pair.join("-")][1];
    $("boot-name").textContent = `${arms[pair[0]].name} minus ${pair[1] === "base" ? "frozen base model" : "rejection SFT"}, percentage points`;
    const batch = animate && !reducedMotion() ? 160 : draws;
    (function tick() {
      if (mine !== job) return;
      for (let k = 0; k < batch && means.length < draws; k++) { let s = 0; for (let j = 0; j < n; j++) s += d[(next() * n) | 0]; means.push(s / n); }
      if (means.length < draws) { drawHistogram(means, color); $("boot-out").innerHTML = `<b>${means.length.toLocaleString("en-US")}</b> of 10,000 resamples`; return requestAnimationFrame(tick); }
      const sorted = [...means].sort((a, b) => a - b), interval = [sorted[249], sorted[9749]];
      const above = means.filter((m) => m > 0).length;
      drawHistogram(means, color, interval);
      $("boot-out").innerHTML = `Your browser's 95% interval: <b>${signed(interval[0])} to ${signed(interval[1])}</b>. Published: <b>${signed(published.ci[0] * 100)} to ${signed(published.ci[1] * 100)}</b>. The gain stayed above zero in <b>${above.toLocaleString("en-US")}</b> of 10,000 resamples.`;
    })();
  }
  $("resample").addEventListener("click", () => resample(true));

  /* ── The loss, line by line ── */
  const notes = [...document.querySelectorAll("#loss-lines button")];
  const show = (b) => {
    notes.forEach((x) => x.setAttribute("aria-pressed", x === b));
    $("loss-title").textContent = b.dataset.title;
    $("loss-text").textContent = b.dataset.text;
  };
  notes.forEach((b) => { b.addEventListener("click", () => show(b)); b.addEventListener("focus", () => show(b)); });

  layout();
  pick(order[order.length - 1]);
  show(notes[0]);
  let drawn = 0;
  new ResizeObserver(() => { const w = plot.parentElement.clientWidth; if (w && w !== drawn) { drawn = w; resample(false); } }).observe(plot.parentElement);
  let seen = host.clientWidth;
  new ResizeObserver(() => { if (host.clientWidth !== seen) { seen = host.clientWidth; layout(); } }).observe(host);
})();
