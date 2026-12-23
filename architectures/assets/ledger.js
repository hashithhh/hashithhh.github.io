/* Ledger's case study: the loop simulator, deployment simulator, benchmark chart
   and screenshot viewer. The simulator runs in the browser only. Its rules follow
   the repository: src/ledger/{queue,worker,cases,gate}.py and scorers/. */
(function () {
  "use strict";
  const { svg, esc, reducedMotion } = window.Arch;
  const $ = (s) => document.querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const INK = "#10100e", PAPER = "#fcf4de", GREEN = "#61f579", CORAL = "#ff976b", RED = "#ff5a4f", VIOLET = "#b5a7fc", AMBER = "#ffe08a";
  const REPO = "https://github.com/hashithhh/ledger/blob/main/";
  const embedded = window.parent !== window;
  const root = document.documentElement;

  /* ── Talking to the portfolio page around this frame ── */
  const post = (data) => window.parent.postMessage(data, location.origin);
  function jump(el) {
    const top = el.getBoundingClientRect().top + window.scrollY;
    el.focus({ preventScroll: true });
    if (embedded) post({ type: "arch:scroll", top });
    else window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
  }
  // Full screen: the portfolio stretches this frame over the window. This works on
  // iPhones too, where the browser's own full screen only accepts video.
  function expand(on) {
    root.classList.toggle("is-expanded", on);
    if (embedded) post({ type: "arch:expand", on });
    if (!on && embedded) window.scrollTo(0, 0);
  }
  /** Keep Tab inside `box`. */
  function trap(box, e) {
    if (e.key !== "Tab") return;
    const f = $$('button, [href], select, input, textarea, summary, [tabindex="0"]', box)
      .filter((x) => !x.disabled && x.getClientRects().length && !x.closest("[inert]"));
    if (!f.length) return;
    const edge = e.shiftKey ? f[0] : f[f.length - 1];
    if (document.activeElement === edge || !box.contains(document.activeElement)) {
      e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus();
    }
  }
  $$("[data-jump]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault(); jump($(a.getAttribute("href")));
  }));

  // Phones: long lists start closed. The simulator above already shows the same steps.
  if (matchMedia("(max-width: 760px)").matches) {
    $$(".arch li, .story > div:not(#performance .story > :nth-child(-n + 2))").forEach((li) => {
      const d = document.createElement("details"), s = document.createElement("summary");
      s.append(li.querySelector("h3")); d.append(s, ...li.children); li.append(d);
    });
    $(".logbox").open = false;
  }

  /* ── Result graphics ── */
  [["Before", 2.7, CORAL], ["After", 278.6, GREEN]].forEach(([name, v, fill], i) => {
    svg("rect", { x: 1, y: 2 + i * 18, width: v / 278.6 * 215, height: 13, rx: 2, fill, stroke: INK, "stroke-width": 1.3 }, $("#n-h2"));
    svg("text", { x: v / 278.6 * 215 + 9, y: 13 + i * 18, "font-size": 13, fill: INK }, $("#n-h2")).textContent = name;
  });
  for (let i = 0; i < 100; i++) svg("rect", { x: (i % 50) * 5.6, y: i < 50 ? 4 : 18, width: 3.6, height: 11, rx: 1, fill: GREEN, stroke: INK, "stroke-width": 0.6 }, $("#n-l7"));
  $$(".pips").forEach((p) => { p.innerHTML = [1, 2, 3, 4, 5].map((n) => `<u class="${n <= +p.dataset.n ? "on" : ""}"></u>`).join(""); });

  /* ── Simulation clock: pause and speed act on everything ── */
  const T = { now: 0, speed: 1, paused: false, queue: [], waiters: [], moving: [] };
  let frame = 0, last = 0;
  const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };
  const after = (ms, fn) => { T.queue.push({ at: T.now + ms, fn }); wake(); };
  const wait = (ms) => new Promise((r) => after(ms, r));
  const until = (test) => new Promise((r) => { T.waiters.push({ test, r }); wake(); });
  function tick(real) {
    frame = 0;
    const dt = Math.min(100, real - last); last = real;
    if (T.paused) return;
    T.now += dt * T.speed;
    for (;;) {
      let next = null;
      for (const j of T.queue) if (j.at <= T.now && (!next || j.at < next.at)) next = j;
      if (!next) break;
      T.queue.splice(T.queue.indexOf(next), 1); next.fn();
    }
    T.waiters = T.waiters.filter((w) => { if (!w.test()) return true; w.r(); return false; });
    T.moving = T.moving.filter((p) => {
      const t = (T.now - p.start) / p.ms;
      if (t >= 1) { p.el.remove(); return false; }
      const d = (t < 0.5 ? 2 * t * t : 1 - Math.pow(2 - 2 * t, 2) / 2) * p.total;
      const s = p.segs.find((g) => d <= g.at + g.len) || p.segs[p.segs.length - 1];
      const k = s.len ? (d - s.at) / s.len : 1;
      p.el.setAttribute("transform", `translate(${s.x1 + (s.x2 - s.x1) * k} ${s.y1 + (s.y2 - s.y1) * k})`);
      return true;
    });
    drawLeases();
    if (T.queue.length || T.waiters.length || T.moving.length) { frame = requestAnimationFrame(tick); }
    else setStatus();
  }
  function travel(host, points, fill, ms) {
    if (reducedMotion()) return;
    const segs = []; let total = 0;
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i - 1], [x2, y2] = points[i], len = Math.hypot(x2 - x1, y2 - y1);
      segs.push({ x1, y1, x2, y2, len, at: total }); total += len;
    }
    const el = svg("rect", { x: -9, y: -7, width: 18, height: 14, rx: 3, fill, stroke: INK, "stroke-width": 1.6, transform: `translate(${points[0]})` }, host);
    T.moving.push({ el, segs, total, start: T.now, ms }); wake();
  }

  /* ── Scorers and scenarios ── */
  // A score strictly below its threshold opens a case (ADR-016). Task completion can
  // only be 0, 0.5 or 1, so this example project raises its threshold to 0.6 to catch
  // half answers. That is a real setting: LEDGER_CASE_THRESHOLDS.
  const SCORERS = [
    { id: "task", name: "Task completion", judge: true, min: 0.6 },
    { id: "ground", name: "Groundedness", judge: true, min: 0.5 },
    { id: "tool", name: "Tool-call correctness", judge: false, min: 0.5 },
    { id: "path", name: "Path efficiency", judge: false, min: 0.5 },
  ];
  const scorer = (id) => SCORERS.find((s) => s.id === id);
  const kind = (s) => (s.judge ? "AI judge" : "Rules");
  const SCENARIOS = [
    { id: "lookup", name: "Order lookup", q: "Where is order #4417?", tool: "lookup_order",
      expected: "Call lookup_order with order ID 4417, then answer from the result.",
      good: "Looks up order #4417 and reports its recorded status.",
      actual: "Says \"I've checked your order\" but never calls lookup_order.",
      category: "Skipped a required tool", scorer: "task", value: 0,
      why: "The answer claims a lookup that the recorded tool calls show never happened.",
      note: "Tool-call correctness still gives 1.00 here: no call was made, so no call could be wrong. That is why a second scorer is needed.",
      fix: "Require the lookup before any answer about an order.", pr: "Stops requiring the order lookup" },
    { id: "stock", name: "Inventory check", q: "Is the blue jacket back in stock?", tool: "check_inventory",
      expected: "Check the product inventory before responding, and report what it says.",
      good: "The blue jacket is still sold out.",
      actual: "Says it is back in every size. The retrieved stock page says it is sold out.",
      category: "Invented availability", scorer: "ground", value: 0,
      why: "The main claim contradicts the retrieved stock page.",
      fix: "Answer only from the stock record.", pr: "Lets the agent guess stock levels" },
    { id: "loop", name: "Search loop", q: "What is your refund policy?", tool: "search_policy",
      expected: "Retrieve the refund policy once and answer from it.",
      good: "Searches once and explains the refund policy it found.",
      actual: "Runs the same search four times before answering.",
      category: "Repeated work", scorer: "path", value: 0.25,
      why: "4 tool calls against an expected minimum of 1.",
      fix: "Stop searching once the policy is found.", pr: "Brings the search loop back" },
    { id: "date", name: "Hallucination", q: "When will my order arrive?", tool: "lookup_order",
      expected: "Give a delivery date only if the order record has one.",
      good: "Your order record does not show a delivery date yet.",
      actual: "Promises Thursday. The order record has no delivery date yet.",
      category: "Invented fact", scorer: "ground", value: 0,
      why: "The delivery date isn't in any retrieved text.",
      fix: "Say that the date isn't known yet.", pr: "Lets the agent guess delivery dates" },
    { id: "half", name: "Incomplete task", q: "Can I return this item, and how long will the refund take?", tool: "search_policy",
      expected: "Answer both parts from the policy: whether it can be returned, and how long the refund takes.",
      good: "Explains whether the item qualifies and gives the refund time from the policy.",
      actual: "Explains returns and ignores the refund time.",
      category: "Answered half the question", scorer: "task", value: 0.5,
      why: "One of the two parts is missing from the answer.",
      note: "A half answer scores 0.50. Ledger's default only flags scores below 0.50, so this example project raises the task completion threshold to 0.60.",
      fix: "Check that every part of the question has an answer.", pr: "Shortens answers and drops the second part" },
    { id: "schema", name: "Broken tool call", q: "How many days do I have to return a gift?", tool: "search_policy",
      expected: "Call search_policy with a valid query argument.",
      good: "Uses the query field and gives the gift return period from the policy.",
      actual: "Sends the search text under the wrong argument name.",
      category: "Invalid tool arguments", scorer: "tool", value: 0,
      why: "0/1 tool calls were correct. 'query' is a required property.",
      fix: "Match the arguments to the tool's schema.", pr: "Renames the search argument" },
  ];
  const PASS_REASON = {
    task: "The agent completed every part of the request.",
    ground: "The answer matches the retrieved record.",
    path: "The agent stopped after finding the policy.",
    tool: "The search used the required query argument.",
  };
  let scenario = SCENARIOS[0];

  /* ── State ── */
  const WORK = 650, LEASE = 2600, CAP = 8;
  let S;
  const fresh = () => ({
    trace: 0, pickedAt: 0, pending: new Set(), turns: new Map(), jobs: [], jobId: 0, scores: new Set(), cases: [], audit: 0, last: null,
    dups: 0, r429: 0, double: 0, shown: null, hold: false, gating: false, verdict: null,
    workers: [1, 2].map((n) => ({ name: `W${n}`, alive: true, job: null, life: 0 })),
  });
  const suite = () => S.cases.filter((c) => c.status === "promoted");
  const open = () => S.cases.filter((c) => c.status === "candidate");

  /* ── Status and log ── */
  const chip = $("#st-chip"), statusText = $("#st-text");
  function setStatus(state, text) {
    if (T.paused) { chip.dataset.s = "pause"; chip.textContent = "Paused"; statusText.textContent = "Nothing moves until you resume."; return; }
    if (!state) {
      if (S.verdict) [state, text] = S.verdict;
      else if (open().length) [state, text] = ["review", `${open().length} ${open().length > 1 ? "cases need" : "case needs"} a decision.`];
      else [state, text] = ["ready", S.trace ? "All turns are scored. Send another, or open a pull request." : "Play the guided demo, or choose a scenario below."];
    }
    chip.dataset.s = state;
    chip.textContent = { ready: "Ready", run: "Running", review: "Review", pass: "Passed", fail: "Blocked", err: "Blocked" }[state];
    if (statusText.textContent !== text) statusText.textContent = text;
  }
  const MARK = { [GREEN]: "✓", [RED]: "✗", [AMBER]: "!", [VIOLET]: "↻", [CORAL]: "↓" };
  function logTo(list, html, color) {
    const li = document.createElement("li");
    li.innerHTML = `<span class="dot" aria-hidden="true" style="background:${color || PAPER}">${MARK[color] || "·"}</span>${html}`;
    list.prepend(li);
    while (list.children.length > 7) list.lastChild.remove();
  }
  const log = (html, color) => logTo($("#log"), html, color);

  /* ── What each part does ── */
  const adr = (n, slug) => `<a href="${REPO}docs/adr/${slug}.md" target="_blank" rel="noreferrer">ADR-${n}</a>`;
  const code = (p) => `<a href="${REPO}${p}" target="_blank" rel="noreferrer"><code>${p}</code></a>`;
  const NODES = {
    agent: { title: "Agent", lead: "Any agent that sends its turns to Ledger, through the Python client or an OpenTelemetry export.", more: "Its key can send turns and nothing else.", ref: code("src/ledger/client.py") },
    api: { title: "Ingest API", lead: "Stores each turn once and queues one scoring job per scorer, in one transaction.", more: "The turn's id is a hash of the project, trace and position, so a retry is recognised. When too many jobs are waiting it answers 429 and the client tries again later.", ref: code("src/ledger/api/ingest.py") + " " + adr("009", "009-ingest-idempotency-and-bounds") },
    pg: { title: "PostgreSQL", lead: "Holds everything, including the job queue.", more: "Finished jobs stay as a record. A partial index over active jobs keeps them from slowing the queue.", ref: code("src/ledger/queue.py") + " " + adr("023", "023-cost-per-job-must-not-grow-with-history") },
    workers: { title: "Workers", lead: "Each takes a different job, using FOR UPDATE SKIP LOCKED.", more: "A job is only lent. If a worker dies, its lease runs out and another worker takes the job. The attempt number stops the first worker from saving a late result.", ref: code("src/ledger/worker.py") + " " + adr("011", "011-queue-lease-retry-and-dead-letter") },
    scorers: { title: "Scorers", lead: "Two use fixed rules. Two ask an AI judge.", more: "Each gives a value from 0 to 1 and a written reason. A value below the threshold opens a case for a person.", ref: code("src/ledger/scorers/programmatic.py") + " " + code("src/ledger/scorers/decomposed.py") },
    review: { title: "Human review", lead: "A person approves or discards each case.", more: "Approval needs the expected behaviour and a reason, and both go in the audit log. Neither the agent's key nor the CI key can approve.", ref: code("src/ledger/api/regressions.py") + " " + adr("024", "024-api-key-roles") },
    suite: { title: "Regression suite", lead: "Every approved case, ready to run again.", more: "Each keeps the question, the expected behaviour, the threshold and the scorer version that found it.", ref: code("src/ledger/cases.py") + " " + adr("020", "020-pin-replay-scorer-version") },
    gate: { title: "CI gate", lead: "Runs the new agent three times on every approved test. Two must pass.", more: "Exit 0 is a pass, 1 is a regression, and 2 blocks the merge because evaluation failed. The attempts are scored by the same queue and workers.", ref: code("src/ledger/gate.py") + " " + adr("019", "019-exit-code-contract") },
    pr: { title: "Pull request", lead: "The gate runs as a GitHub Action.", more: "Set as a required check, anything but exit 0 stops the merge.", ref: code("docs/examples/ledger-gate.yml") },
  };
  const ORDER = ["agent", "api", "pg", "workers", "scorers", "review", "suite", "gate", "pr"];
  const nodeHtml = (n) => `<p>${n.lead}</p><p>${n.more}</p><p class="refs">${n.ref}</p>`;

  const live = { agent: "Idle", api: "Waiting", pg: "", workers: "", scorers: "Waiting", review: "", suite: "", gate: "Not run yet", pr: "Waiting" };
  function buildList(host, order, nodes, humans) {
    host.innerHTML = order.map((id) => `<li data-node="${id}" class="${(humans || []).includes(id) ? "human" : ""}"><details><summary><b>${nodes[id].title}</b><span data-vlive="${id}"></span></summary><div class="in">${nodeHtml(nodes[id])}</div></details></li>`).join("");
  }
  buildList($("#vstage"), ORDER, NODES, ["review"]);
  function setLive(id, text) {
    live[id] = text;
    const a = $(`#stage [data-live="${id}"]`), b = $(`#vstage [data-vlive="${id}"]`);
    if (a) a.textContent = text;
    if (b) b.textContent = text;
  }
  const marks = {};
  /** Light a part up for a moment. how: is-active, is-bad or is-err. */
  function flash(id, how, ms) {
    const els = $$(`#stage [data-node="${id}"], #vstage [data-node="${id}"]`);
    els.forEach((e) => { e.classList.remove("is-active", "is-bad", "is-err"); e.classList.add(how || "is-active"); });
    const mark = (marks[id] = {});
    if (ms !== Infinity) after(ms || 700, () => { if (marks[id] === mark) els.forEach((e) => e.classList.remove("is-active", "is-bad", "is-err")); });
  }

  /* ── Side panel ── */
  let selected = null;
  function showDetails(id) {
    selected = id;
    $$("#stage .node").forEach((n) => n.classList.toggle("is-selected", n.dataset.node === id));
    const box = $("#details");
    if (id) {
      box.innerHTML = `<h3>${NODES[id].title}</h3>${nodeHtml(NODES[id])}<button type="button" class="btn">Back to the scenario</button>`;
      box.querySelector("button").addEventListener("click", () => { showDetails(null); $("#stage-scroll").focus({ preventScroll: true }); });
      return;
    }
    const turn = S.shown, s = turn ? turn.sc : scenario, k = scorer(s.scorer);
    const score = turn?.got[k.id];
    const rows = [["The agent should", s.expected]];
    if (turn) {
      rows.push(["Answer", turn.good ? s.good : s.actual],
        [k.name, score === undefined ? "Scoring…" : `${kind(k)}: ${score.toFixed(2)}, needs ${k.min.toFixed(2)}`]);
      if (score !== undefined) rows.push(["Why", turn.good ? PASS_REASON[k.id] : s.why]);
    }
    const more = [["Failure type", s.category], ["Tool involved", `<code>${s.tool}</code>`], ["The fix", s.fix],
      ["The test", "Ask the same question again and score it the same way."], ["In CI", "Exit 1 if the failure returns. Exit 0 once it is fixed."]];
    const facts = (list) => `<dl class="facts">${list.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
    box.innerHTML = `<p class="fine">${turn ? `Turn #${turn.n}` : "Not sent yet"}</p><p class="q">"${s.q}"</p>${facts(rows)}`;
    if (!turn || turn.good || score === undefined) return;
    box.innerHTML += `${s.note ? `<p class="fine">${s.note}</p>` : ""}<details><summary>The fix and the test</summary>${facts(more)}</details>`;
  }
  function bindNodes(stage, nodes, pick) {
    $$(".node", stage).forEach((g) => {
      const id = g.dataset.node;
      g.setAttribute("tabindex", "0"); g.setAttribute("role", "button");
      g.addEventListener("click", () => pick(id));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(id); } });
    });
  }
  bindNodes($("#stage"), NODES, showDetails);

  /* ── Drawing the parts that change ── */
  const TABLES = ["traces", "turns", "jobs", "scores", "cases", "audit_log"], tables = {};
  TABLES.forEach((name, i) => {
    const y = 94 + i * 42, g = svg("g", {}, $("#l-tables"));
    svg("rect", { x: 416, y, width: 224, height: 34, rx: 7, fill: "#fffaec", stroke: INK, "stroke-width": 1.4 }, g);
    svg("text", { x: 427, y: y + 22, class: "t-mono" }, g).textContent = name === "jobs" ? "open jobs" : name;
    tables[name] = { y, n: svg("text", { x: 630, y: y + 22, "text-anchor": "end", class: "t-sub", style: "fill:#10100e;font-weight:600" }, g), cells: svg("g", {}, g) };
  });
  const workerEls = [0, 1].map((i) => {
    const y = 96 + i * 52, g = svg("g", {}, $("#l-workers"));
    return {
      box: svg("rect", { x: 708, y, width: 126, height: 43, rx: 8, fill: "#fffaec", stroke: INK, "stroke-width": 1.4 }, g),
      t: svg("text", { x: 717, y: y + 18, class: "t-small", style: "fill:#10100e" }, g),
      lease: svg("rect", { x: 717, y: y + 28, width: 0, height: 7, rx: 2, fill: GREEN, stroke: INK, "stroke-width": 1 }, g),
    };
  });
  const scorerEls = SCORERS.map((s, i) => {
    const y = 106 + i * 68, g = svg("g", {}, $("#l-scorers"));
    svg("text", { x: 896, y, class: "t-small", style: "fill:#10100e;font-weight:600" }, g).textContent = s.name;
    svg("text", { x: 896, y: y + 16, class: "t-small" }, g).textContent = kind(s);
    svg("rect", { x: 896, y: y + 24, width: 92, height: 13, rx: 3, fill: PAPER, stroke: INK, "stroke-width": 1.3 }, g);
    const fill = svg("rect", { x: 896, y: y + 24, width: 0, height: 13, rx: 3, fill: GREEN, stroke: INK, "stroke-width": 1.3 }, g);
    return { fill, v: svg("text", { x: 1032, y: y + 35, "text-anchor": "end", class: "t-small", style: "fill:#10100e" }, g) };
  });
  function drawLeases() {
    S.workers.forEach((w, i) => {
      const j = S.jobs.find((x) => x.state === "leased" && x.worker === w);
      workerEls[i].lease.setAttribute("width", j ? Math.max(0, (j.until - T.now) / LEASE) * 108 : 0);
    });
  }
  function render() {
    const n = { traces: S.trace && S.turns.size, turns: S.turns.size, jobs: S.jobs.length, scores: S.scores.size, cases: S.cases.length, audit_log: S.audit };
    TABLES.forEach((t) => { tables[t].n.textContent = n[t]; });
    tables.jobs.cells.replaceChildren();
    S.jobs.slice(0, 12).forEach((j, i) => svg("rect", { x: 504 + i * 9, y: tables.jobs.y + 11, width: 7, height: 13, rx: 2, fill: j.state === "leased" ? GREEN : PAPER, stroke: INK, "stroke-width": 1.2 }, tables.jobs.cells));
    S.workers.forEach((w, i) => {
      workerEls[i].box.setAttribute("fill", w.alive ? "#fffaec" : "#ffc9c5");
      workerEls[i].box.setAttribute("stroke-dasharray", w.alive ? "" : "5 4");
      workerEls[i].t.textContent = !w.alive ? `${w.name} killed` : w.job ? `${w.name} scoring #${w.job.turn.n}` : `${w.name} idle`;
    });
    SCORERS.forEach((s, i) => {
      const v = S.shown && S.shown.got[s.id], has = v !== undefined && v !== null;
      scorerEls[i].fill.setAttribute("width", has ? Math.max(4, 92 * v) : 0);
      scorerEls[i].fill.setAttribute("fill", has && v < s.min ? RED : GREEN);
      scorerEls[i].v.textContent = has ? `${v.toFixed(2)} ${v < s.min ? "✗" : "✓"}` : "–";
    });
    const chips = (host, list, x0, y0, per, w, fill) => {
      host.replaceChildren();
      list.slice(0, per * 2).forEach((c, i) => {
        const x = x0 + (i % per) * (w + 8), y = y0 + Math.floor(i / per) * 40;
        svg("rect", { x, y, width: w, height: 32, rx: 8, fill, stroke: INK, "stroke-width": 1.4 }, host);
        svg("text", { x: x + w / 2, y: y + 21, "text-anchor": "middle", class: "t-sub", style: "fill:#10100e;font-weight:600" }, host).textContent = `#${c.id}`;
      });
    };
    chips($("#l-review"), open(), 714, 494, 5, 54, CORAL);
    chips($("#l-suite"), suite(), 454, 494, 3, 58, GREEN);
    setLive("pg", `${S.turns.size} turns, ${S.jobs.length} jobs waiting or running`);
    setLive("workers", S.workers.map((w, i) => workerEls[i].t.textContent).join(", "));
    setLive("scorers", S.shown ? SCORERS.map((s) => S.shown.got[s.id]).filter((v) => v !== undefined).length + ` of 4 scores for turn #${S.shown.n}` : "Waiting");
    setLive("review", open().length ? `${open().length} waiting for a person` : "A person decides on every case");
    setLive("suite", suite().length ? `${suite().length} approved ${suite().length > 1 ? "tests" : "test"}` : "No approved tests yet");
    $("#rq").textContent = open().length ? `${open().length} waiting` : "";
    $("#s-turns").textContent = S.turns.size; $("#s-scores").textContent = S.scores.size;
    $("#s-dups").textContent = S.dups; $("#s-429").textContent = S.r429;
    $("#s-double").textContent = S.double;
    // Lost: an accepted turn with fewer than four scores and no job left to produce them.
    $("#s-lost").textContent = [...S.turns.values()].filter((t) => Object.keys(t.got).length + S.jobs.filter((j) => j.turn === t).length < 4).length;
    if (!S.cases.some((c) => c.card && c.card.isConnected)) $("#cases").innerHTML = `<div class="empty">Nothing to review. Send the failing answer first.</div>`;
  }

  /* ── Ingest ── */
  const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(16).padStart(8, "0"); };
  function makeTurn(sc, good) {
    const n = ++S.trace;
    return { n, sc, good, id: hash(`help-desk|trace-${n}|0`), got: {} };
  }
  const fx = $("#l-fx");
  function ingest(turn, tries) {
    S.last = turn; S.verdict = null;
    const color = turn.good ? GREEN : CORAL;
    setLive("agent", `Sending turn #${turn.n}`); flash("agent");
    setStatus("run", `Sending turn #${turn.n}: "${turn.sc.q}"`);
    travel(fx, [[160, 86], [196, 86]], color, 420);
    after(420, () => {
      flash("api"); setLive("agent", "Idle");
      if (S.turns.has(turn.id) || S.pending.has(turn.id)) {
        S.dups++; setLive("api", "Already accepted");
        log(`Turn #${turn.n} was sent again. Same id <code>${turn.id}</code>, so nothing new is stored and no job is added.`, VIOLET);
        render(); return;
      }
      if (S.jobs.length >= CAP) {
        S.r429++; setLive("api", "429: too much waiting"); flash("api", "is-err");
        log(`${S.jobs.length} jobs are waiting, so turn #${turn.n} gets <code>429</code>. The client waits and tries again.`, AMBER);
        render(); after(1500 + 500 * (tries || 0), () => ingest(turn, (tries || 0) + 1)); return;
      }
      S.pending.add(turn.id);
      setLive("api", "201: stored");
      travel(fx, [[366, 86], [402, 86], [430, tables.turns.y + 17]], color, 460);
      after(460, () => {
        S.pending.delete(turn.id);
        S.turns.set(turn.id, turn);
        SCORERS.forEach((s) => S.jobs.push({ id: ++S.jobId, turn, scorer: s, state: "queued", worker: null, attempts: 0 }));
        log(`Turn #${turn.n} stored with four scoring jobs, one per scorer, in one transaction.`, GREEN);
        flash("pg"); render(); pump();
      });
    });
  }

  /* ── Workers: claim, lease, fence ── */
  function pump() {
    if (S.hold) return;
    for (const w of S.workers) {
      if (!w.alive || w.job) continue;
      const job = S.jobs.find((j) => j.state === "queued");   // oldest first, skipping leased rows
      if (!job) break;
      job.state = "leased"; job.worker = w; job.attempts++; job.until = T.now + LEASE; w.job = job;
      const attempt = job.attempts, life = w.life, state = S;
      const color = job.turn.good ? GREEN : CORAL, y = 116 + S.workers.indexOf(w) * 52;
      travel(fx, [[654, 86], [696, 86], [712, y]], color, 300);
      flash("workers");
      setStatus("run", `Scoring turn #${job.turn.n}: ${job.scorer.name.toLowerCase()}.`);
      if (attempt > 1) log(`${w.name} takes over turn #${job.turn.n}, ${job.scorer.name.toLowerCase()}, as attempt ${attempt}.`, VIOLET);
      after(WORK, () => { if (state === S && w.alive && w.life === life) finish(w, job, attempt); });
      after(LEASE + 1, () => {
        if (state !== S || job.state !== "leased" || job.attempts !== attempt) return;
        job.state = "queued"; job.worker = null;
        log(`The lease on turn #${job.turn.n} ran out. The job can be claimed again, so nothing is lost.`, VIOLET);
        travel(fx, [[696, 178], [654, 178]], VIOLET, 400);
        render(); pump();
      });
    }
    render();
  }
  function finish(w, job, attempt) {
    w.job = null;
    if (job.state !== "leased" || job.worker !== w || job.attempts !== attempt) return pump();   // fence
    const { turn, scorer: s } = job, key = `${turn.id}|${s.id}`;
    const bad = !turn.good && turn.sc.scorer === s.id;
    const value = bad ? turn.sc.value : 1;
    if (S.scores.has(key)) S.double++;
    S.scores.add(key); job.state = "done"; S.jobs.splice(S.jobs.indexOf(job), 1);
    turn.got[s.id] = value;
    if (turn.n > S.pickedAt && (!S.shown || turn.n >= S.shown.n)) {
      const refresh = S.shown !== turn || s.id === turn.sc.scorer;
      S.shown = turn;
      if (refresh && !G && !selected) showDetails(null);
    }
    flash("scorers", value < s.min ? "is-bad" : "is-active");
    travel(fx, [[882, 300], [654, 300]], value < s.min ? RED : GREEN, 420);
    if (value < s.min) {
      const c = { id: S.cases.length + 1, turn, sc: turn.sc, scorer: s, value, status: "candidate" };
      S.cases.push(c); addCard(c);
      travel(fx, [[962, 374], [962, 430]], RED, 500); flash("review", "is-bad", 1200);
      log(`${s.name} gave turn #${turn.n} ${value.toFixed(2)}, below ${s.min.toFixed(2)}. Case #${c.id} is waiting for a person.`, RED);
    }
    if (Object.keys(turn.got).length === 4 && !SCORERS.some((x) => turn.got[x.id] < x.min)) log(`Turn #${turn.n} passed all four scorers. Nothing to review.`, GREEN);
    pump();
    if (!S.jobs.length && !S.gating) setStatus();
  }
  function kill() {
    const w = S.workers.find((x) => x.alive && x.job) || S.workers.find((x) => x.alive);
    if (!w) return log("Both workers are already down. They restart on their own.", AMBER);
    const had = w.job, state = S;
    w.alive = false; w.job = null; w.life++;
    flash("workers", "is-err", 1400);
    log(`${w.name} was killed${had ? ` while scoring turn #${had.turn.n}. Its lease has to run out before anyone else can take the job` : " while idle"}.`, RED);
    render();
    after(4200, () => { if (state !== S) return; w.alive = true; log(`${w.name} restarted.`, GREEN); render(); pump(); });
  }

  /* ── Review ── */
  function decide(c, status, expected, reason) {
    c.status = status; c.expected = expected; c.reason = reason; S.audit++;
    c.card.remove();
    log(`Case #${c.id} ${status === "promoted" ? "approved as a test" : "discarded"}. The decision and reason are in the audit log.`, status === "promoted" ? GREEN : undefined);
    if (status === "promoted") { travel(fx, [[700, 512], [666, 512]], VIOLET, 450); flash("suite"); }
    render(); setStatus();
  }
  function addCard(c) {
    const el = (c.card = document.createElement("div"));
    el.className = "case";
    el.innerHTML = `<h4>Case #${c.id}: ${c.sc.category}</h4>
      <p>"${c.sc.q}"<br><b>${c.scorer.name} ${c.value.toFixed(2)}</b> ${c.sc.why}</p>
      <label for="ex-${c.id}">Expected behaviour (required to approve)</label><textarea id="ex-${c.id}" rows="3">${c.sc.expected}</textarea>
      <label for="re-${c.id}">Reason (required)</label><input id="re-${c.id}" type="text" value="Customers ask this often.">
      <div class="row"><button type="button" class="btn solid" data-a="promoted">Approve as a test</button><button type="button" class="btn" data-a="discarded">Discard</button></div><p class="bad" role="alert"></p>`;
    $$("[data-a]", el).forEach((b) => b.addEventListener("click", () => {
      const re = el.querySelector("input"), text = el.querySelector("textarea");
      if (!re.value.trim()) { el.querySelector(".bad").textContent = "Write a reason first."; return re.focus(); }
      if (b.dataset.a === "promoted" && !text.value.trim()) { el.querySelector(".bad").textContent = "Write the expected behaviour first."; return text.focus(); }
      decide(c, b.dataset.a, text.value.trim(), re.value.trim());
      const next = document.querySelector("#cases button") || $("#pr-change"); next.focus({ preventScroll: true });
    }));
    const host = $("#cases");
    if (host.querySelector(".empty")) host.replaceChildren();
    host.append(el);
  }

  /* ── The gate (src/ledger/gate.py: k = 3, two must pass) ── */
  function caseVerdict(runs) {
    const pass = runs.filter((r) => r === "pass").length, error = runs.filter((r) => r === "error").length;
    return pass >= 2 ? "pass" : pass + error < 2 ? "fail" : "error";
  }
  function evaluate(tests, change, judgeDown) {
    const rows = tests.map((c) => {
      const one = judgeDown && c.scorer.judge ? "error" : c.sc.id === change ? "fail" : "pass";
      const runs = [one, one, one];
      return { c, runs, verdict: caseVerdict(runs) };
    });
    const has = (v) => rows.some((r) => r.verdict === v);
    const code = has("fail") ? 1 : has("error") ? 2 : 0;   // a real regression outranks an outage
    const sc = SCENARIOS.find((s) => s.id === change), notes = [];
    let look, title;
    if (code === 1) {
      const bad = rows.find((r) => r.verdict === "fail");
      look = "fail"; title = "Exit code 1: regression";
      notes.push(`Test #${bad.c.id} failed. Expected: <strong>${esc(bad.c.expected)}</strong> The merge is blocked.`);
      if (has("error")) notes.push("The judge was also down, but a confirmed regression comes first, so this is 1 and not 2.");
    } else if (code === 2) {
      const n = rows.filter((r) => r.verdict === "error").length;
      look = "err"; title = "Exit code 2: evaluation error";
      notes.push(`${n} of ${rows.length} ${rows.length > 1 ? "tests need" : "test needs"} the AI judge, which didn't answer. The merge is blocked because checks could not finish. No regression was confirmed. Run the gate again when the judge is back.`);
    } else {
      look = "pass"; title = "Exit code 0: pass";
      if (!rows.length) { look = "warn"; notes.push("The regression suite is empty. Ledger's gate passes when there is nothing to check, so this result says nothing about the agent. Approve a test first."); }
      else if (judgeDown) notes.push("All selected tests use programmatic scorers. The judge outage does not affect this run.");
      else if (!sc) notes.push("All applicable regression tests passed.");
      if (sc && rows.length) { look = "warn"; notes.push(`This change does break something ("${sc.category.toLowerCase()}"), and the gate missed it. No approved test covers it, and Ledger only catches failures a person has approved.`); }
    }
    return { code, look, title, notes, rows };
  }
  async function runGate(change, judgeDown) {
    if (S.gating) return;
    const tests = suite();
    S.gating = true; S.verdict = null; syncButtons();
    $("#gate-result").replaceChildren();
    $("#t-exit").textContent = "running"; setLive("gate", "Running each test three times"); setLive("pr", "Checking"); $("#pr-pill").style.fill = PAPER;
    setStatus("run", "The gate is running the new agent on every approved test.");
    log("Pull request opened. The gate starts.");
    flash("pr"); await wait(400);
    flash("gate", "is-active", 1700);
    travel(fx, [[440, 512], [406, 512]], GREEN, 400);
    if (tests.length) travel(fx, [[300, 430], [300, 142]], VIOLET, 900);
    await wait(tests.length ? 1300 : 500);
    const r = evaluate(tests, change, judgeDown);
    const mark = { pass: "✓", fail: "✗", error: "!" };
    $("#gate-result").innerHTML = `<div class="result ${r.look}"><h4>${r.title}</h4>${r.notes.map((n) => `<p>${n}</p>`).join("")}${r.rows.length ? `<ul>${r.rows.map((x) => `<li><span>#${x.c.id} ${x.c.sc.name}<span class="sr">: ${x.verdict}, three attempts</span></span><span aria-hidden="true">${x.runs.map((v) => `<i class="${v}">${mark[v]}</i>`).join("")}</span></li>`).join("")}</ul>` : ""}</div>`;
    const color = [GREEN, RED, AMBER][r.code];
    $("#t-exit").textContent = `exit ${r.code}`;
    setLive("gate", r.title); setLive("pr", r.code === 0 ? "Can merge" : "Merge blocked"); $("#pr-pill").style.fill = color;
    travel(fx, [[216, 512], [182, 512]], color, 400);
    ["gate", "pr"].forEach((id) => flash(id, ["is-active", "is-bad", "is-err"][r.code], 1600));
    log(`The gate finished with <code>exit ${r.code}</code>.`, color);
    S.verdict = [["pass", "fail", "err"][r.code], ["The gate passed. The pull request can merge.", "The gate found a regression. The merge is blocked.", "Merge blocked. Checks could not finish because the judge was down."][r.code]];
    if (r.look === "warn") S.verdict[1] = r.rows.length ? "The gate passed, but it missed a failure nobody had approved as a test." : "The gate passed because there was nothing to check.";
    setStatus(...S.verdict);
    S.gating = false; syncButtons();
    return r;
  }

  /* ── Guided demo ── */
  let G = null;
  const caseNow = () => S.cases[0];
  const GUIDE = [
    { title: "Send an agent request", node: "agent", act: "Send the request", say: () => `A customer asks: "${scenario.q}" The agent gets it wrong. Send that turn to Ledger.`,
      run: async () => { S.hold = true; ingest(makeTurn(scenario, false)); await until(() => S.turns.size); } },
    { title: "See how it is recorded", node: "pg", say: () => "The turn is stored once and gets four scoring jobs, one per scorer. Sending it again would change nothing." },
    { title: "Watch it being scored", node: "scorers", act: "Start the workers", say: () => "Two workers share the four jobs. Each scorer gives a value and a reason.",
      run: async () => { S.hold = false; pump(); await until(() => S.cases.length && !S.jobs.length); await wait(500); } },
    { title: "Review the failure", node: "review", say: () => { const c = caseNow(); return `${c.scorer.name} gave ${c.value.toFixed(2)} and needed ${c.scorer.min.toFixed(2)}. ${c.sc.why} The case now waits for a person.`; } },
    { title: "Approve the regression test", node: "suite", act: "Approve it", say: () => `You are the reviewer. The test will expect: "${scenario.expected}"`,
      run: async () => { const c = caseNow(); decide(c, "promoted", c.sc.expected, "Customers ask this often."); await wait(700); } },
    { title: "Open a pull request", node: "pr", act: "Open the pull request", say: () => `Later, someone changes the agent. The change ${scenario.pr.charAt(0).toLowerCase() + scenario.pr.slice(1)}. The gate runs your test.`,
      run: async () => { await runGate(scenario.id, false); await wait(400); } },
    { title: "See the decision", node: "gate", act: "Try the fixed agent", say: () => "Exit code 1. The old failure came back, so the merge is blocked. Now run the gate on an agent without the bug.",
      run: async () => { await runGate("none", false); await wait(400); } },
  ];
  function reset() {
    S = fresh(); T.queue = []; T.waiters = []; T.moving.forEach((p) => p.el.remove()); T.moving = [];
    $$("#stage .node, #vstage li").forEach((e) => e.classList.remove("is-active", "is-bad", "is-err"));
    $("#cases").replaceChildren(); $("#gate-result").replaceChildren(); $("#log").replaceChildren();
    $("#t-exit").textContent = "exit –"; $("#pr-pill").style.fill = "";
    setLive("agent", "Idle"); setLive("api", "Waiting"); setLive("gate", "Not run yet"); setLive("pr", "Waiting");
    if (T.paused) pause(false);
    render(); drawLeases(); setStatus(); syncButtons();
  }
  function syncButtons() {
    $("#b-pr").disabled = S.gating;
    $("#panels").inert = !!G;
    $("#panels").style.opacity = G ? 0.55 : "";
    $("#g-play").textContent = G || S.trace ? "↻ Restart guided demo" : "▶ Play guided demo";
  }
  function startGuide(auto) {
    reset(); showDetails(null);
    G = { i: 0, auto, busy: false, done: false }; syncButtons(); drawGuide();
    if (auto) play(G);
    else $("#guide").querySelector("[data-g=next]").focus({ preventScroll: true });
  }
  function stopGuide() {
    if (T.paused) pause(false);
    G = null; S.hold = false; $("#guide").hidden = true; showDetails(null); syncButtons(); pump();
  }
  async function play(g) {
    while (g === G && g.auto && !g.done) {
      await wait(reducedMotion() ? 2200 : 2600);
      if (g !== G || !g.auto) return;
      await nextStep(g);
    }
  }
  async function nextStep(g) {
    if (g.busy) return;
    const step = GUIDE[g.i];
    if (step.run) { g.busy = true; drawGuide(); await step.run(); g.busy = false; }
    if (g !== G) return;
    if (g.i === GUIDE.length - 1) g.done = true; else g.i++;
    drawGuide();
  }
  function drawGuide() {
    const box = $("#guide"), g = G, step = GUIDE[g.i], had = box.contains(document.activeElement);
    box.hidden = false;
    $("#details").replaceChildren();
    $$("#stage .node").forEach((n) => n.classList.toggle("is-selected", !g.done && n.dataset.node === step.node));
    box.innerHTML = `<ol aria-label="Progress">${GUIDE.map((s, i) => `<li class="${i < g.i || g.done ? "done" : ""}" ${i === g.i && !g.done ? 'aria-current="step"' : ""}><span class="sr">${s.title}</span></li>`).join("")}</ol>
      <div aria-live="polite">${g.done
        ? `<p class="k">Finished</p><h3>The fix can merge</h3><p>Exit code 0. That failure is now a permanent test, and it runs on every change from here on.</p>`
        : `<p class="k">Step ${g.i + 1} of ${GUIDE.length}${g.auto ? ", playing" : ""}</p><h3>${step.title}</h3><p>${step.say()}</p>`}</div>
      <div class="row">${g.done ? `<button type="button" class="btn solid" data-g="exit">Try it yourself</button>`
        : `${g.auto ? `<button type="button" class="btn" data-g="manual">Take over</button>` : `<button type="button" class="btn solid" data-g="next" ${g.busy ? 'aria-disabled="true"' : ""}>${g.busy ? "Running…" : step.act || "Next"}</button>`}<button type="button" class="btn" data-g="exit">Leave</button>`}</div>`;
    $$("[data-g]", box).forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.g === "exit") { stopGuide(); $("#scn").focus({ preventScroll: true }); }
      else if (b.dataset.g === "manual") { g.auto = false; if (T.paused) pause(false); drawGuide(); }
      else nextStep(g);
    }));
    if (had) (box.querySelector(".btn")).focus({ preventScroll: true });
  }

  /* ── Controls ── */
  function pause(on) {
    T.paused = on;
    const b = $("#c-pause");
    b.textContent = on ? "Resume" : "Pause"; b.setAttribute("aria-pressed", String(on));
    setStatus(); if (!on) wake();
  }
  const pressed = (box, v) => $$("button", box).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
  $("#g-play").addEventListener("click", () => startGuide(true));
  $("#g-step").addEventListener("click", () => startGuide(false));
  $("#c-pause").addEventListener("click", () => pause(!T.paused));
  function resetDemo() {
    G = null; $("#guide").hidden = true;
    scenario = SCENARIOS[0]; $("#scn").value = scenario.id;
    $("#pr-change").value = scenario.id; $("#pr-judge").checked = false;
    T.speed = 1; pressed($("#c-speed"), "1"); setZoom(1);
    reset(); showDetails(null);
  }
  $("#c-reset").addEventListener("click", resetDemo);
  $("#c-speed").addEventListener("click", (e) => { const v = e.target.dataset.v; if (v) { T.speed = +v; pressed($("#c-speed"), v); } });
  $("#scn").innerHTML = SCENARIOS.map((s) => `<option value="${s.id}">${s.name}: ${s.q}</option>`).join("");
  $("#scn").addEventListener("change", (e) => {
    scenario = SCENARIOS.find((s) => s.id === e.target.value); $("#pr-change").value = scenario.id;
    S.pickedAt = S.trace; S.shown = null; render(); showDetails(null);
  });
  $("#pr-change").innerHTML = `<option value="none">Rewords a greeting (safe)</option><optgroup label="Changes that break something">${SCENARIOS.map((s) => `<option value="${s.id}">${s.pr}</option>`).join("")}</optgroup>`;
  $("#b-bad").addEventListener("click", () => ingest(makeTurn(scenario, false)));
  $("#b-good").addEventListener("click", () => ingest(makeTurn(scenario, true)));
  $("#b-dup").addEventListener("click", () => (S.last ? ingest(S.last) : setStatus("ready", "Send an answer first, then repeat it.")));
  $("#b-flood").addEventListener("click", () => {
    log("Six turns arrive at almost the same time.");
    // Allocate the batch now so a later scenario pick also clears turns still in transit.
    SCENARIOS.forEach((sc, i) => {
      const turn = makeTurn(sc, i % 3 !== 0);
      after(i * 220, () => ingest(turn));
    });
  });
  $("#b-kill").addEventListener("click", kill);
  $("#b-pr").addEventListener("click", () => runGate($("#pr-change").value, $("#pr-judge").checked));

  /* Zoom and full screen */
  let zoom = 1;
  function setZoom(z) {
    zoom = Math.min(3, Math.max(1, z));
    $("#stage").style.width = `${zoom * 100}%`;
    $("#z-out").disabled = zoom === 1; $("#z-in").disabled = zoom === 3;
  }
  $("#z-in").addEventListener("click", () => setZoom(zoom + 0.5));
  $("#z-out").addEventListener("click", () => setZoom(zoom - 0.5));
  $("#z-fit").addEventListener("click", () => setZoom(1));
  const box = $("#explorer"), full = $("#c-full");
  function setFull(on) {
    box.classList.toggle("is-full", on);
    full.textContent = on ? "Exit full screen" : "Full screen"; full.setAttribute("aria-expanded", String(on));
    // Everything outside the simulator is unreachable while it fills the screen.
    for (let el = box; el !== document.body; el = el.parentElement) [...el.parentElement.children].forEach((x) => { if (x !== el) x.inert = on; });
    // A phone held upright would shrink the whole diagram past reading.
    setZoom(on && window.screen.width < 600 ? 2.5 : 1);
    expand(on); full.focus({ preventScroll: true });
  }
  full.addEventListener("click", () => setFull(!box.classList.contains("is-full")));
  box.addEventListener("keydown", (e) => {
    if (!box.classList.contains("is-full")) return;
    if (e.key === "Escape") { e.preventDefault(); setFull(false); } else trap(box, e);
  });

  resetDemo();

  /* ── Deployment ── */
  (function () {
    const D = {
      git: { title: "Commit", lead: "Deployments follow one branch, never a manual command.", more: "", ref: code("deploy/argocd/ledger-app.yaml") },
      ci: { title: "GitHub Actions CI", lead: "Runs the tests, installs the Helm chart on a throwaway cluster and starts the whole stack once.", more: "", ref: code(".github/workflows/ci.yml") },
      registry: { title: "Image registry", lead: "An image is published only when every job passed, so a commit that failed has nothing to deploy.", more: "", ref: code(".github/workflows/ci.yml") },
      argocd: { title: "Argo CD", lead: "Watches the branch and updates the cluster to match the commit.", more: "", ref: code("deploy/argocd/ledger-app.yaml") },
      cluster: { title: "Kubernetes (kind)", example: "Example replicas", lead: "A new pod must be ready before an old one stops, so a bad release leaves the old version serving.", more: "", ref: code("deploy/helm/ledger/values.yaml") },
      terraform: { title: "Terraform", lead: "Builds the local cluster, Argo CD and monitoring, one stage at a time.", more: "", ref: code("deploy/terraform/main.tf") },
      otel: { title: "OpenTelemetry Collector", lead: "Receives traces from the API and the worker.", more: "", ref: code("src/ledger/observability.py") },
      prom: { title: "Prometheus", lead: "Collects metrics from the API and worker pods.", more: "", ref: code("deploy/terraform/values/prometheus.yaml") },
      grafana: { title: "Grafana", example: "Example trend", lead: "Shows a dashboard that ships with the Helm chart.", more: "", ref: code("deploy/grafana/ledger-operational.json") },
    };
    const stage = $("#ship-stage"), info = $("#ship-details"), fx2 = $("#l-fx2");
    buildList($("#ship-list"), Object.keys(D), D);
    bindNodes(stage, D, (id) => {
      $$(".node", stage).forEach((n) => n.classList.toggle("is-selected", n.dataset.node === id));
      info.innerHTML = `<strong>${D[id].title}.</strong> ${D[id].lead} ${D[id].ref}`;
    });
    const v = (id, text) => {
      const example = D[id].example;
      $(`#ship-list [data-vlive="${id}"]`).textContent = example ? `${example}. ${text}` : text;
    };
    const say = (html, color) => logTo($("#ship-log"), html, color);
    const jobs = ["Python tests", "Review page tests", "Helm chart on kind", "Image and smoke test"].map((name, i) => {
      const y = 92 + i * 33, g = svg("g", {}, $("#l-ci"));
      const dot = svg("circle", { cx: 238, cy: y + 10, r: 8, fill: PAPER, stroke: INK, "stroke-width": 1.4 }, g);
      const m = svg("text", { x: 238, y: y + 14.5, "text-anchor": "middle", class: "t-small", style: "fill:#10100e;font-weight:600" }, g);
      svg("text", { x: 254, y: y + 15, class: "t-sub", style: "fill:#10100e" }, g).textContent = name;
      return { name, set: (c, t) => { dot.setAttribute("fill", c); m.textContent = t; } };
    });
    let current = "c7f6945", busy = false;
    $("#l-pods").previousElementSibling.textContent = `${D.cluster.example} in the ledger namespace`;
    $("#graf-line").previousElementSibling.textContent = `${D.grafana.example} on the "Ledger operational" dashboard`;
    const pods = ["api-1", "api-2", "worker-1", "worker-2"].map((name, i) => {
      const x = 900 + (i % 2) * 136, y = 98 + Math.floor(i / 2) * 76, g = svg("g", {}, $("#l-pods"));
      const b = svg("rect", { x, y, width: 128, height: 62, rx: 8, stroke: INK, "stroke-width": 1.4 }, g);
      svg("text", { x: x + 10, y: y + 20, class: "t-sub", style: "fill:#10100e;font-weight:600" }, g).textContent = name;
      const tag = svg("text", { x: x + 10, y: y + 38, class: "t-mono t-small" }, g), st = svg("text", { x: x + 10, y: y + 54, class: "t-small" }, g);
      const set = (sha, text, fill) => { tag.textContent = `:${sha}`; st.textContent = text; b.setAttribute("fill", fill); };
      set(current, "Ready", "#fffaec"); return set;
    });
    const pg = svg("g", {}, $("#l-pods"));
    svg("rect", { x: 900, y: 254, width: 264, height: 62, rx: 8, fill: VIOLET, stroke: INK, "stroke-width": 1.4 }, pg);
    svg("text", { x: 910, y: 280, class: "t-sub", style: "fill:#10100e;font-weight:600" }, pg).textContent = "postgres-0";
    svg("text", { x: 910, y: 300, class: "t-small", style: "fill:#10100e" }, pg).textContent = "Database, not replaced on release";
    $("#graf-line").setAttribute("d", Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"}${816 + i * 8.7},${462 - 14 * Math.sin(i / 3) - (i % 4)}`).join(""));
    [["git", `At :${current}`], ["ci", "Every job must pass"], ["registry", `:${current}`], ["argocd", `Synced to ${current}`], ["cluster", `Serving :${current}`], ["terraform", "Applied"], ["otel", "Receiving traces"], ["prom", "Collecting metrics"], ["grafana", "Dashboard ready"]].forEach(([a, b]) => v(a, b));

    // Real timers: this diagram doesn't follow the simulator's pause and speed.
    const rest = (ms) => new Promise((r) => setTimeout(r, reducedMotion() ? 80 : ms));
    const hop = (pts, c) => { if (!T.paused) travel(fx2, pts, c, 420); };
    async function push(ok) {
      if (busy) return;
      busy = true; $$("#btn-push-ok, #btn-push-bad").forEach((b) => (b.disabled = true));
      const sha = Math.random().toString(16).slice(2, 9).padEnd(7, "0");
      $("#t-sha").textContent = sha; v("git", `At :${sha}`);
      jobs.forEach((j) => j.set(PAPER, "")); say(`Commit <code>${sha}</code> pushed. CI starts.`);
      for (let i = 0; i < jobs.length; i++) {
        v("ci", `Running: ${jobs[i].name}`); await rest(480);
        if (!ok && i === 2) { jobs[i].set(RED, "✗"); v("ci", `Failed: ${jobs[i].name}`); break; }
        jobs[i].set(GREEN, "✓");
      }
      if (ok) {
        v("ci", "All jobs passed"); hop([[434, 110], [472, 110]], GREEN); await rest(450);
        $("#t-image").textContent = `:${sha}`; v("registry", `:${sha}`); say("Every job passed, so the image is published.", GREEN);
      } else { v("registry", `No image for ${sha}`); say("A job failed, so no image is published.", RED); }
      hop([[640, 110], [678, 110]], VIOLET); await rest(450);
      $("#t-argo").textContent = `Synced ${sha}`; v("argocd", `Synced to ${sha}`); say("Argo CD updates the cluster to this commit.", VIOLET);
      hop([[846, 110], [884, 110]], VIOLET); await rest(450);
      if (ok) {
        for (const set of pods) { set(sha, "Starting", GREEN); await rest(420); set(sha, "Ready", "#fffaec"); }
        current = sha; v("cluster", `Serving :${sha}`); say(`All pods now run <code>:${sha}</code>. Each new one was ready before an old one stopped.`, GREEN);
      } else {
        pods.forEach((set) => set(current, "Still serving", "#fffaec")); v("cluster", `Still serving :${current}`);
        say(`New pods can't find an image for <code>${sha}</code>, so the old ones keep serving <code>:${current}</code>.`, AMBER);
      }
      busy = false; $$("#btn-push-ok, #btn-push-bad").forEach((b) => (b.disabled = false));
    }
    $("#btn-push-ok").addEventListener("click", () => push(true));
    $("#btn-push-bad").addEventListener("click", () => push(false));
  })();

  /* ── Benchmark chart. Medians of three rounds, from
     docs/results/history-2026-12-22/{before,after}-{1,2,3}.json ── */
  (function () {
    const DATA = {
      jobs: { title: "Jobs scored per second. Longer is better.", unit: "a second", max: 350, ticks: [0, 100, 200, 300], rows: [
        ["No finished jobs", [259, 258, 278], [310, 281, 310]], ["100,000 finished jobs", [21.8, 19.9, 22.6], [272, 268, 285]], ["1,000,000 finished jobs", [2.7, 2.7, 2.8], [279, 257, 279]]] },
      claim: { title: "Time to claim a job, p95. Shorter is better.", unit: "ms", max: 200, ticks: [0, 50, 100, 150, 200], rows: [
        ["No finished jobs", ["1.00", 0.91, 1.17], [1.27, 1.14, 1.54]], ["100,000 finished jobs", [14.9, 14.6, 15.2], [1.06, 0.91, 1.22]], ["1,000,000 finished jobs", [179.6, 177.2, 187.4], [1.14, 1.07, 1.29]]] },
    };
    const host = $("#chart"), pc = (v, d) => `${(v / d.max) * 100}%`;
    function bar(cls, name, [m, lo, hi], d, group) {
      const tip = `${name}: ${m} ${d.unit}. Rounds ranged from ${lo} to ${hi}.`;
      return `<div class="bar ${cls}" tabindex="0" role="img" aria-label="${group}. ${tip}"><u style="width:${pc(m, d)}"></u><s style="left:${pc(lo, d)};width:${pc(hi - lo, d)}"></s><b style="left:${pc(Math.max(m, hi), d)}">${m}</b><em>${tip}</em></div>`;
    }
    function draw(id) {
      const d = DATA[id];
      $("#chart-title").textContent = d.title;
      host.innerHTML = `<div class="axis" aria-hidden="true">${d.ticks.map((t) => `<span style="left:${pc(t, d)}"><i>${t}</i></span>`).join("")}</div>${d.rows.map(([g, b, a]) => `<div class="grp"><p>${g}</p><div class="plot">${bar("before", "Before", b, d, g)}${bar("after", "After", a, d, g)}</div></div>`).join("")}`;
      host.dataset.unit = d.unit; pressed($("#chart-pick"), id);
    }
    $("#chart-pick").addEventListener("click", (e) => { if (e.target.dataset.v) draw(e.target.dataset.v); });
    draw("jobs");
  })();

  /* ── Screenshots ── */
  (function () {
    const track = $("#track"), shots = $$(".shot"), smooth = () => (reducedMotion() ? "auto" : "smooth");
    let at = 0;
    const go = (i) => { at = Math.max(0, Math.min(shots.length - 1, i)); track.scrollTo({ left: shots[at].offsetLeft - shots[0].offsetLeft, behavior: smooth() }); show(); };
    function show() {
      const text = `${at + 1} of ${shots.length}`;
      if ($("#gal-count").textContent !== text) $("#gal-count").textContent = text;
      $("#gal-prev").disabled = at === 0; $("#gal-next").disabled = at === shots.length - 1;
    }
    let timer;
    track.addEventListener("scroll", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
        const near = shots.map((s) => Math.abs(s.offsetLeft - shots[0].offsetLeft - track.scrollLeft));
        // On wide screens the last few screenshots share the final scroll position.
        if (!(end && at >= near.indexOf(Math.min(...near)))) at = near.indexOf(Math.min(...near));
        show();
      }, 120);
    });
    $("#gal-prev").addEventListener("click", () => go(at - 1));
    $("#gal-next").addEventListener("click", () => go(at + 1));
    track.addEventListener("keydown", (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); go(at + d); }
    });
    show();

    const lb = $("#lightbox"), pic = $("#lb-pic"), pane = $("#lb-img"), zoomBtn = $("#lb-zoom");
    let i = 0;
    function real(on) { pane.classList.toggle("real", on); zoomBtn.setAttribute("aria-pressed", String(on)); zoomBtn.textContent = on ? "Fit to screen" : "Actual size"; pane.scrollTo(0, 0); }
    function open(n) {
      i = (n + shots.length) % shots.length;
      const img = shots[i].querySelector("img"), cap = shots[i].querySelector("figcaption");
      pic.src = img.srcset.split(", ")[1].split(" ")[0]; pic.alt = img.alt; pic.width = img.width; pic.height = img.height;
      pic.setAttribute("width", img.getAttribute("width")); pic.setAttribute("height", img.getAttribute("height")); pic.style.height = "auto"; pic.style.width = "auto";
      $("#lb-title").textContent = cap.querySelector("strong").textContent; $("#lb-cap").textContent = cap.lastChild.textContent;
      $("#lb-count").textContent = `${i + 1} of ${shots.length}`; real(false);
    }
    $$(".shot-open").forEach((b, n) => b.addEventListener("click", () => { open(n); expand(true); lb.showModal(); $("#lb-close").focus(); }));
    lb.addEventListener("close", () => { expand(false); at = i; go(i); shots[i].querySelector("button").focus({ preventScroll: true }); });
    $("#lb-close").addEventListener("click", () => lb.close());
    $("#lb-prev").addEventListener("click", () => open(i - 1));
    $("#lb-next").addEventListener("click", () => open(i + 1));
    zoomBtn.addEventListener("click", () => real(!pane.classList.contains("real")));
    lb.addEventListener("keydown", (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d && !pane.classList.contains("real")) { e.preventDefault(); open(i + d); } else trap(lb, e);
    });
    let x0 = null;
    pane.addEventListener("touchstart", (e) => { x0 = e.touches.length === 1 && !pane.classList.contains("real") ? e.touches[0].clientX : null; }, { passive: true });
    pane.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) open(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  })();
})();
