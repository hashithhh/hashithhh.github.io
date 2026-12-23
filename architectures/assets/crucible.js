/* Next-word guesses recorded from the final checkpoint. */
(function () {
  "use strict";
  const prompts = window.CRUCIBLE;
  const $ = (id) => document.getElementById(id);
  let at = 0;
  let pick = 0;

  function button(text, pressed, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.setAttribute("aria-pressed", String(pressed));
    b.addEventListener("click", onClick);
    return b;
  }

  function word() {
    const chosen = document.createElement("b");
    chosen.textContent = prompts[at].top[pick].token;
    $("opening").replaceChildren(prompts[at].prompt, chosen);
    [...$("guesses").children].forEach((g, i) => g.setAttribute("aria-pressed", String(i === pick)));
  }

  function draw() {
    [...$("starts").children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === at)));
    $("guesses").replaceChildren(...prompts[at].top.map((g, i) => {
      const b = button("", i === pick, () => { pick = i; word(); });
      b.className = "guess";
      const name = document.createElement("span");
      name.textContent = g.token.trim();
      const bar = document.createElement("i");
      bar.style.setProperty("--p", 100 * g.p + "%");
      const value = document.createElement("span");
      value.textContent = (100 * g.p).toFixed(g.p < 0.1 ? 1 : 0) + "%";
      b.append(name, bar, value);
      return b;
    }));
    word();
    table("guess-data", ["Next token", "Probability"], prompts[at].top.map(g => [g.token, g.p]));
  }

  $("starts").replaceChildren(...prompts.map((_, i) => button("Story " + (i + 1), i === at, () => { at = i; pick = 0; draw(); })));
  draw();
  $("predict").addEventListener("demo", () => {
    at = pick = 0;
    draw();
  });

  function table(id, headings, rows) {
    const target = $(id);
    target.replaceChildren();
    for (const values of [headings, ...rows]) {
      const row = target.insertRow();
      for (const value of values) {
        const cell = document.createElement(values === headings ? "th" : "td");
        cell.textContent = value;
        row.append(cell);
      }
    }
  }

  table("prediction-data", ["Opening", "Token", "Probability"],
    prompts.flatMap(p => p.top.map(g => [p.prompt, g.token, g.p])));

  const { val, train } = window.crucibleCurve;
  table("loss-data", ["Step", "Held-out loss"], val);
  $("training-values").addEventListener("toggle", function () {
    if (!this.open || $("training-data").rows.length) return;
    const log = new Map(train.map(([s, loss, rate]) => [s, [loss, "", rate + " × 10⁻⁴"]]));
    for (const [s, loss] of val) log.set(s, ["", loss, ""]);
    table("training-data", ["Step", "Training loss", "Held-out loss", "Learning rate"],
      [...log].sort(([a], [b]) => a - b).map(([s, values]) => [s, ...values]));
  });

  function near(id, run) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      run();
    }, { rootMargin: "120px 0px" });
    observer.observe($(id));
  }

  async function asset(file) {
    const response = await fetch("assets/crucible-" + file);
    if (!response.ok) throw new Error(file);
    return response;
  }

  const field = $("sentence");
  function limit() {
    const characters = Array.from(field.value);
    if (characters.length > 200) field.value = characters.slice(0, 200).join("");
  }
  field.addEventListener("input", limit);
  near("reader", async () => {
    try {
      // Apache-2.0. The module and model are verbatim copies from Crucible.
      const [{ Tokenizer }, model, categories] = await Promise.all([
        import("./crucible-tokenizer.mjs"),
        asset("tinystories-2048.model").then(r => r.text()),
        asset("categories.json").then(r => r.json())
      ]);
      reader(new Tokenizer(model, categories));
    } catch {
      $("count").textContent = "The tokenizer couldn’t load. Reload the page to try again.";
    }
  });

  function reader(tokenizer) {
    const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
    const names = tokenizer.bytes.map(bytes => {
      try {
        return decoder.decode(Uint8Array.from(bytes)).replaceAll(" ", "·")
          .replaceAll("\n", "↵").replaceAll("\t", "⇥");
      } catch {
        return bytes.map(b => "0x" + b.toString(16).toUpperCase()).join(" ");
      }
    });
    function pieces(id, ids, next) {
      let second = -1;
      $(id).replaceChildren(...ids.map((token, i) => {
        const piece = document.createElement("span");
        const number = document.createElement("small");
        piece.textContent = names[token];
        number.textContent = token;
        piece.append(number);
        if (next && i !== second && token === next.a && ids[i + 1] === next.b) second = i + 1;
        if (i <= second) piece.className = "joining";
        return piece;
      }));
    }

    const choice = $("chunk");
    let frames, step;
    function display() {
      const next = frames[step + 1];
      pieces("steps", frames[step]?.ids ?? [], next);
      $("previous").disabled = !step;
      $("next").disabled = !next;
      $("progress").textContent = !frames.length ? "Type some text to start." :
        frames.length === 1 ? "No pairs in this piece can merge." :
        "Step " + step + " of " + (frames.length - 1) + ". " +
        (next ? "Next pair is " + names[next.a] + " + " + names[next.b] + " → " + names[next.rank] : "These are the final tokens.");
    }
    function select() {
      frames = choice.value ? [...tokenizer.steps(choice.value)] : [];
      step = 0;
      display();
    }
    function update() {
      const chunks = [...tokenizer.chunks(field.value)];
      const ids = chunks.flatMap(c => c.ids);
      $("count").textContent = ids.length + (ids.length === 1 ? " token" : " tokens");
      pieces("tokens", ids);
      const words = [...new Set(chunks.map(c => c.text))];
      const preferred = chunks.find(c => c.ids.length > 1 && [...c.text].length > c.ids.length)
        ?? chunks.find(c => [...c.text].length > c.ids.length);
      const selected = words.includes(choice.value) ? choice.value : preferred?.text ?? words[0];
      choice.replaceChildren(...words.map(w => new Option(w.replaceAll(" ", "·").replaceAll("\n", "↵").replaceAll("\t", "⇥"), w)));
      choice.disabled = !words.length;
      if (selected) choice.value = selected;
      select();
    }
    choice.addEventListener("change", select);
    $("next").addEventListener("click", () => { step++; display(); });
    $("previous").addEventListener("click", () => { step--; display(); });
    field.addEventListener("input", update);
    update();
  }

  // Place each loss on the same scale, with a vertical tick at the baseline.
  const rows = [...$("ablations").rows];
  const losses = rows.map(row => Number(row.cells[1].textContent));
  const min = Math.min(...losses), max = Math.max(...losses);
  const position = n => 4 + 92 * (n - min) / (max - min) + "%";
  $("ablations").style.setProperty("--baseline", position(losses[0]));
  rows.forEach((row, i) => {
    const track = document.createElement("span");
    track.className = "track";
    track.style.setProperty("--loss", position(losses[i]));
    row.cells[0].append(track);
  });

  function chart(id, draw) {
    const el = $(id);
    const render = () => {
      if (!el.clientWidth) return;
      el.replaceChildren();
      const add = (tag, attrs) => Arch.svg(tag, attrs, el);
      const label = (x, y, text, anchor = "start") => {
        add("text", { x, y, "text-anchor": anchor }).textContent = text;
      };
      const line = (points, stroke, dash = "") => add("polyline", {
        points: points.join(" "), stroke, fill: "none", "stroke-width": 2, "stroke-dasharray": dash
      });
      draw(el.clientWidth, add, label, line);
    };
    new ResizeObserver(render).observe(el);
    return render;
  }

  near("scaling", () => chart("scaling", (width, add, label, line) => {
    const points = [...$("sizes").rows].slice(1).map(row =>
      [+row.cells[0].textContent.replaceAll(",", ""), +row.cells[2].textContent]);
    const [start, initial] = points[0];
    const range = Math.log(points.at(-1)[0] / start);
    const right = width - 72;
    const x = t => 24 + (right - 24) * t;
    const y = loss => 46 + 226 * (initial - loss) / (initial - points.at(-1)[1]);
    label(0, 15, "Held-out loss");
    for (const exponent of [0.28, 0.34, 0.7416]) {
      const fit = exponent === 0.7416;
      const curve = Array.from({length: 101}, (_, i) => {
        const t = i / 100, ratio = Math.exp(t * range);
        const loss = 1.0902 + (fit ? 79169.226 / (start * ratio) ** exponent :
          (initial - 1.0902) / ratio ** exponent);
        return [x(t), y(loss)];
      });
      line(curve, fit ? "var(--signal)" : "var(--iris)", fit ? "" : exponent === 0.28 ? "7 4" : "2 4");
      label(right + 9, curve.at(-1)[1] + 4, fit ? "Fit 0.74" : exponent);
    }
    const sizes = ["3.7M", "8.0M", "14.9M", "26.2M"];
    points.forEach(([n, loss], i) => {
      const cx = x(Math.log(n / start) / range), cy = y(loss);
      add("line", { x1: cx, x2: cx, y1: cy, y2: 298, stroke: "var(--line)" });
      add("circle", { cx, cy, r: 5, fill: "white", stroke: "black" });
      label(cx, cy - 12, loss, "middle");
      label(cx, 316, sizes[i], "middle");
    });
    label(0, 344, "Parameters (log scale)");
  }));

  $("short-runs").addEventListener("toggle", async function init() {
    if (!this.open) return;
    this.removeEventListener("toggle", init);
    const choice = $("run-choice");
    let logs;
    try {
      logs = await (await asset("training.json")).json();
    } catch {
      choice.disabled = true;
      $("short-curve").replaceWith("The training logs couldn’t load.");
      return;
    }
    const all = Object.values(logs).flat().map(p => p[1]);
    const low = Math.min(...all), high = Math.max(...all);
    const render = chart("short-curve", (width, add, label, line) => {
      const data = logs[choice.value];
      const points = data.map(([step, loss]) => [
        10 + (width - 20) * step / data.at(-1)[0], 40 + 140 * (high - loss) / (high - low)
      ]);
      line(points, "var(--signal)");
      label(0, 21, "Training loss " + data[0][1]);
      label(width, points.at(-1)[1] - 13, data.at(-1)[1], "end");
      label(0, 207, "Step " + data[0][0]);
      label(width, 207, "Step " + data.at(-1)[0], "end");
    });
    function update() {
      table("short-data", ["Logged step", "Training loss"], logs[choice.value]);
      render();
    }
    choice.addEventListener("change", update);
    update();
  });
})();
