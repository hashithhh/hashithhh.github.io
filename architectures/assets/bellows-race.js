/* Replays recorded token times. Nothing here is simulated: a bar grows when
   that person's next token really arrived. */
(function () {
  "use strict";
  const data = window.RACE;
  const $ = (id) => document.getElementById(id);
  const last = (rows) => Math.max(...rows.map((r) => r[r.length - 1]));
  const seconds = (ms) => (ms / 1000).toFixed(1);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  // Rounded up to a whole slider step, so the slider can reach the last token.
  const END = Math.ceil(last(data.one) / 20) * 20;

  const lanes = ["one", "bellows", "vllm"].map((id) => {
    const el = document.querySelector('.lane[data-lane="' + id + '"]');
    const people = data[id].map(() => {
      const row = document.createElement("div");
      row.className = "person";
      const time = document.createElement("span");
      row.append(document.createElement("i"), time);
      return { row, time };
    });
    el.querySelector(".people").append(...people.map((p) => p.row));
    return { el, people, rows: data[id], count: el.querySelector("b") };
  });

  let now = last(data.bellows); // The still frame: Bellows has just finished.
  let frame = 0;
  let before = 0;

  function draw() {
    for (const lane of lanes) {
      let done = 0;
      lane.rows.forEach((tokens, i) => {
        let n = 0;
        while (n < tokens.length && tokens[n] <= now) n++;
        const finished = n === tokens.length;
        if (finished) done++;
        lane.people[i].row.firstChild.style.setProperty("--p", n / tokens.length);
        lane.people[i].time.textContent = finished ? seconds(tokens[n - 1]) + " s" : "";
      });
      lane.count.textContent = done;
    }
    $("race-clock").firstChild.data = seconds(now);
    $("race-seek").value = now;
    $("race-seek").setAttribute("aria-valuetext", seconds(now) + " seconds");
  }

  function label() {
    $("race-play").textContent = frame ? "Pause" : now > 0 && now < END ? "Continue" : "Replay at real speed";
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    label();
  }
  function tick(t) {
    now = Math.min(END, now + Math.min(250, t - before));
    before = t;
    draw();
    if (now >= END) return stop();
    frame = requestAnimationFrame(tick);
  }
  function play(from) {
    cancelAnimationFrame(frame);
    now = from;
    before = performance.now();
    frame = requestAnimationFrame(tick);
    label();
  }

  $("race-seek").max = END;
  let started = false;
  $("race-play").addEventListener("click", () => {
    if (frame) return stop();
    play(started && now < END ? now : 0);
    started = true;
  });
  $("race-seek").addEventListener("input", (e) => {
    started = true;
    now = Number(e.target.value);
    draw();
    stop();
  });
  $("race-vllm").addEventListener("click", (e) => {
    const on = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", String(on));
    document.querySelector('.lane[data-lane="vllm"]').hidden = !on;
    $("lanes").style.setProperty("--lanes", on ? 3 : 2);
    $("race-vllm-note").hidden = !on;
  });
  // The portfolio's first screen scrolls here and asks for a run.
  $("race").addEventListener("demo", () => {
    started = true;
    if (calm.matches) return;
    stop();
    now = 0;
    draw();
    setTimeout(() => play(0), 900);
  });

  draw();
  $("race-play").textContent = "Replay at real speed";
})();
