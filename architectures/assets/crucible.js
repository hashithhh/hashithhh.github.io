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
  }

  $("starts").replaceChildren(...prompts.map((_, i) => button("Story " + (i + 1), i === at, () => { at = i; pick = 0; draw(); })));
  draw();
})();
