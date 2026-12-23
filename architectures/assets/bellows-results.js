/* Draws the load curves from the table below them, and the token check from
   bellows-match.json. Nothing is drawn that is not in those two sources. */
(function () {
  "use strict";
  const { svg } = window.Arch;
  const near = (el, run) => {
    const seen = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { seen.disconnect(); run(); }
    }, { rootMargin: "600px" });
    seen.observe(el);
  };

  /* ── Two charts, one row of the table under the pointer ── */
  const rows = [...document.querySelectorAll("#load-data tbody tr")].map((tr) =>
    [...tr.children].map((cell) => Number(cell.dataset.v || cell.textContent)));
  const seconds = (ms) => (ms < 1000 ? `${(ms / 1000).toFixed(2)} s` : `${(ms / 1000).toFixed(1)} s`);
  const charts = [
    { host: "chart-rate", one: 1, mine: 2, ticks: [0, 40, 80, 120], y: (v) => v / 120, tick: String, value: (v) => v.toFixed(1) },
    { host: "chart-wait", one: 3, mine: 4, ticks: [10, 100, 1000, 10000], y: (v) => (Math.log10(v) - 1) / 3.5, tick: (v) => (v < 1000 ? `${v / 1000} s` : `${v / 1000} s`), value: seconds },
  ].map((c) => ({ ...c, el: document.getElementById(c.host) }));
  let at = 4;

  function draw(c) {
    const width = c.el.clientWidth, height = 250, left = 46, right = 12, top = 26, bottom = 34;
    if (!width) return;
    c.el.replaceChildren();
    const chart = svg("svg", { viewBox: `0 0 ${width} ${height}`, height, "aria-hidden": "true" }, c.el);
    const x = (i) => left + 10 + (i / (rows.length - 1)) * (width - left - right - 20);
    const y = (v) => height - bottom - c.y(v) * (height - top - bottom);
    c.ticks.forEach((v) => {
      svg("line", { class: "rule", x1: left, x2: width - right, y1: y(v), y2: y(v) }, chart);
      svg("text", { x: left - 10, y: y(v) + 4, "text-anchor": "end" }, chart).textContent = c.tick(v);
    });
    svg("line", { class: "now", x1: x(at), x2: x(at), y1: top - 8, y2: height - bottom }, chart);
    rows.forEach((r, i) => {
      svg("text", { class: i === at ? "on" : "", x: x(i), y: height - 10, "text-anchor": "middle" }, chart).textContent = r[0];
    });
    [[c.one, "#d9d9d9"], [c.mine, "#ff9a45"]].forEach(([k, color]) => {
      svg("path", { class: "line", stroke: color, d: rows.map((r, i) => `${i ? "L" : "M"}${x(i)} ${y(r[k])}`).join("") }, chart);
      rows.forEach((r, i) => svg("circle", { class: "dot", cx: x(i), cy: y(r[k]), r: i === at ? 6 : 4, fill: color }, chart));
    });
    // Name each line where the two are far apart.
    [[c.one, "One at a time", c.one === 1 ? 22 : -14], [c.mine, "Bellows", c.one === 1 ? -14 : 24]].forEach(([k, name, dy]) =>
      svg("text", { class: "on", x: x(3), y: y(rows[3][k]) + dy, "text-anchor": "middle" }, chart).textContent = name);
    const pick = (e) => {
      const box = chart.getBoundingClientRect();
      const i = Math.round(((e.clientX - box.left - left - 10) / (width - left - right - 20)) * (rows.length - 1));
      show(Math.max(0, Math.min(rows.length - 1, i)));
    };
    chart.addEventListener("pointermove", pick);
    chart.addEventListener("pointerdown", pick);
  }
  function show(i, force) {
    if (i === at && !force) return;
    at = i;
    charts.forEach((c) => {
      const r = rows[at];
      document.getElementById(`${c.host}-now`).innerHTML =
        `${r[0]} ${r[0] === 1 ? "person" : "people"}: <strong>Bellows ${c.value(r[c.mine])}</strong>, one at a time ${c.value(r[c.one])}`;
      draw(c);
    });
  }
  if (charts[0].el) near(charts[0].el, () => {
    show(at, true);
    new ResizeObserver(() => charts.forEach(draw)).observe(charts[0].el);
  });

  /* ── 4,096 tokens, three programs ── */
  const canvas = document.getElementById("match-grid");
  if (!canvas) return;
  const story = document.getElementById("match-story"), prompt = document.getElementById("match-prompt"), step = document.getElementById("match-step");
  near(canvas, async () => {
    let data;
    try { data = await (await fetch("assets/bellows-match.json")).json(); }
    catch { story.textContent = "The recorded answers could not be loaded."; return; }
    const cell = 6, ctx = canvas.getContext("2d");
    canvas.width = 128 * cell; canvas.height = 32 * cell;
    const shown = (t) => (/^\s+$/.test(t) ? (t.includes("\n") ? "new line" : "space") : t.trim());
    function paint() {
      const p = Number(prompt.value) - 1, s = Number(step.value) - 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let r = 0; r < 32; r++) for (let c = 0; c < 128; c++) {
        // The shade is the token's length. It only makes the text visible as texture.
        const shade = Math.min(1, 0.24 + data[r][1][c].length * 0.09);
        ctx.fillStyle = r === p ? (c <= s ? "#ff9a45" : "#8a4f20") : `rgba(255,255,255,${shade * 0.62})`;
        ctx.fillRect(c * cell, r * cell, cell - 1, cell - 1);
      }
      ctx.fillStyle = "#fff";
      ctx.fillRect(s * cell - 1, p * cell - 1, cell + 1, cell + 1);
      const [question, tokens] = data[p];
      const mark = document.createElement("mark"), answer = document.createElement("b");
      mark.textContent = tokens[s];
      answer.append(tokens.slice(0, s).join(""), mark, tokens.slice(s + 1).join(""));
      story.replaceChildren(question, answer);
      story.scrollTop = mark.offsetTop - story.offsetTop - 120;
      document.getElementById("match-prompt-out").textContent = `${p + 1} of 32`;
      document.getElementById("match-step-out").textContent = `${s + 1} of 128`;
      document.querySelectorAll(".verdicts dd").forEach((dd) => { dd.textContent = shown(tokens[s]); });
    }
    [prompt, step].forEach((el) => { el.disabled = false; el.addEventListener("input", paint); });
    const pick = (e) => {
      if (e.type === "pointermove" && e.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      step.value = 1 + Math.floor(((e.clientX - box.left) / box.width) * 128);
      prompt.value = 1 + Math.floor(((e.clientY - box.top) / box.height) * 32);
      paint();
    };
    canvas.addEventListener("pointermove", pick);
    canvas.addEventListener("click", pick);
    paint();
  });
})();
