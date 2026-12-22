/* Shared behaviour for the project architecture pages.
   - Explorer: clickable diagram nodes, an inspector panel, a guided tour.
   - renderMini + linkStack: the small schematic beside the tech stack, lit by
     hovering or focusing a tool.
   - svg(): tiny element helper.
   Plain script (no modules) so the pages also open straight from disk. */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function svg(tag, attrs, parent) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }

  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  /* ── Explorer ─────────────────────────────────────── */

  class Explorer {
    /**
     * stage:     the <svg> holding `.node[data-node]` groups
     * inspector: the panel element
     * nodes:     { id: { title, kicker?, lead, how?, file?, measure?, stack? } }
     * tour:      ordered list of node ids, each with its own narration
     * intro:     html shown when nothing is selected
     */
    constructor({ stage, inspector, nodes, tour, intro, onSelect }) {
      this.stage = stage;
      this.inspector = inspector;
      this.nodes = nodes;
      this.tour = tour || [];
      this.intro = intro;
      this.onSelect = onSelect;
      this.selected = null;
      this.tourIndex = -1;
      this.bind();
      this.showIntro();
    }

    bind() {
      this.stage.querySelectorAll(".node[data-node]").forEach((g) => {
        const id = g.dataset.node;
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        if (this.nodes[id]) g.setAttribute("aria-label", `${this.nodes[id].title}: show details`);
        g.addEventListener("click", (e) => {
          e.stopPropagation();
          this.exitTour(false);
          this.select(id);
        });
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.exitTour(false);
            this.select(id);
          }
        });
      });
      document.addEventListener("keydown", (e) => {
        if (this.tourIndex < 0) return;
        if (e.key === "ArrowRight") this.step(1);
        if (e.key === "ArrowLeft") this.step(-1);
        if (e.key === "Escape") this.exitTour(true);
      });
    }

    highlight(id) {
      this.stage.querySelectorAll(".node.is-selected").forEach((n) => n.classList.remove("is-selected"));
      if (id) this.stage.querySelectorAll(`.node[data-node="${id}"]`).forEach((n) => n.classList.add("is-selected"));
    }

    select(id) {
      const n = this.nodes[id];
      if (!n) return;
      this.selected = id;
      this.highlight(id);
      this.render(this.nodeHtml(n));
      if (this.onSelect) this.onSelect(id);
    }

    nodeHtml(n, narration) {
      let h = "";
      if (n.kicker) h += `<p class="kicker">${n.kicker}</p>`;
      h += `<h3>${n.title}</h3>`;
      if (narration) h += `<p class="lead">${narration}</p>`;
      else if (n.lead) h += `<p class="lead">${n.lead}</p>`;
      if (n.how) h += `<p>${n.how}</p>`;
      const rows = [];
      if (n.measure) rows.push(["Measured", `<span class="measure">${n.measure}</span>`]);
      if (n.stack) rows.push(["Built with", n.stack]);
      if (n.file) rows.push(["In the code", `<code>${esc(n.file)}</code>`]);
      if (rows.length) h += `<dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
      return h;
    }

    render(html, extra) {
      this.inspector.innerHTML = `<div class="inspector-body">${html}</div>${extra || ""}`;
    }

    showIntro() {
      this.selected = null;
      this.highlight(null);
      const tourBtn = this.tour.length
        ? `<div class="tour-nav"><button class="btn primary" data-act="tour">Take the tour</button></div>`
        : "";
      this.render(this.intro, tourBtn);
      const b = this.inspector.querySelector('[data-act="tour"]');
      if (b) b.addEventListener("click", () => this.startTour());
    }

    /** Show arbitrary details (a KV block, a token) without selecting a node. */
    showCustom(html) {
      this.exitTour(false);
      this.selected = null;
      this.highlight(null);
      this.render(html, `<div class="tour-nav"><button class="btn" data-act="back">Back to overview</button></div>`);
      this.inspector.querySelector('[data-act="back"]').addEventListener("click", () => this.showIntro());
    }

    startTour() {
      this.tourIndex = 0;
      this.stage.classList.add("is-touring");
      this.renderTour();
    }

    step(d) {
      const next = this.tourIndex + d;
      if (next < 0) return;
      if (next >= this.tour.length) return this.exitTour(true);
      this.tourIndex = next;
      this.renderTour();
    }

    renderTour() {
      const stop = this.tour[this.tourIndex];
      const n = this.nodes[stop.id];
      this.highlight(stop.id);
      const last = this.tourIndex === this.tour.length - 1;
      const nav = `<div class="tour-nav">
          <button class="btn" data-act="prev" ${this.tourIndex === 0 ? "disabled" : ""}>Back</button>
          <button class="btn primary" data-act="next">${last ? "Finish" : "Next"}</button>
          <span class="count">${this.tourIndex + 1} of ${this.tour.length}</span>
        </div>`;
      this.render(this.nodeHtml({ ...n, kicker: `Step ${this.tourIndex + 1}`, how: n.how }, stop.say), nav);
      this.inspector.querySelector('[data-act="prev"]').addEventListener("click", () => this.step(-1));
      this.inspector.querySelector('[data-act="next"]').addEventListener("click", () => this.step(1));
      if (stop.onEnter) stop.onEnter();
    }

    exitTour(showIntro) {
      if (this.tourIndex < 0) return;
      this.tourIndex = -1;
      this.stage.classList.remove("is-touring");
      if (showIntro) this.showIntro();
    }
  }

  /* ── Mini schematic + stack linking ───────────────── */

  /** layout: { w, h, nodes: [{ id, label, x, y, w, h }], edges: [[from, to], ...] } */
  function renderMini(host, layout) {
    const s = svg("svg", { viewBox: `0 0 ${layout.w} ${layout.h}`, role: "img", "aria-label": "Simplified architecture" }, host);
    const byId = {};
    layout.nodes.forEach((n) => (byId[n.id] = n));
    const center = (n) => [n.x + n.w / 2, n.y + n.h / 2];
    layout.edges.forEach(([a, b]) => {
      const A = byId[a], B = byId[b];
      const [ax, ay] = center(A), [bx, by] = center(B);
      svg("line", { x1: ax, y1: ay, x2: bx, y2: by, class: "m-edge" }, s);
    });
    layout.nodes.forEach((n) => {
      const g = svg("g", { class: "m-node", "data-m": n.id }, s);
      svg("rect", { x: n.x, y: n.y, width: n.w, height: n.h, rx: 6 }, g);
      const lines = n.label.split("\n");
      lines.forEach((line, i) => {
        const t = svg("text", { x: n.x + n.w / 2, y: n.y + n.h / 2 + (i - (lines.length - 1) / 2) * 14 + 4, "text-anchor": "middle" }, g);
        t.textContent = line;
      });
    });
    return s;
  }

  /** Chips carry data-nodes="a b". Lights the mini schematic and the main stage. */
  function linkStack(root, mini, stage) {
    const light = (ids, on) => {
      ids.forEach((id) => {
        mini.querySelectorAll(`[data-m="${id}"]`).forEach((n) => n.classList.toggle("is-lit", on));
        if (stage) stage.querySelectorAll(`.node[data-node="${id}"]`).forEach((n) => n.classList.toggle("is-lit", on));
      });
    };
    root.querySelectorAll(".chip[data-nodes]").forEach((chip) => {
      const ids = chip.dataset.nodes.split(/\s+/);
      chip.setAttribute("tabindex", "0");
      chip.addEventListener("pointerenter", () => light(ids, true));
      chip.addEventListener("pointerleave", () => light(ids, false));
      chip.addEventListener("focus", () => light(ids, true));
      chip.addEventListener("blur", () => light(ids, false));
    });
  }

  /** Runs `start` once the element is on screen, `stop` when it leaves. */
  function whenVisible(el, start, stop) {
    if (!("IntersectionObserver" in window)) return start();
    new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? start() : stop && stop()));
    }, { threshold: 0.15 }).observe(el);
  }

  window.Arch = { svg, esc, Explorer, renderMini, linkStack, whenVisible, reducedMotion };
})();
