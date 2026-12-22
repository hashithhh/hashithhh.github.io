/* The claim check. Every verdict is recorded from Nexus's own checkers, see
   scripts/build-nexus-data.py. */
(function () {
  "use strict";
  const { source, claims } = window.NEXUS;
  const $ = (id) => document.getElementById(id);
  const labels = { supported: "Supported", contradicted: "Possible conflict", not_found: "Not confirmed" };
  const why = {
    opposite: "The claim leaves out one word: “not”. Every other word matches, so the old check passed it.",
    swapped: "Both sentences use the same words. Only the order changed, and with it the meaning.",
    number: "The old check already caught a wrong number. The new one also shows the right one.",
    true: "The source says exactly this, so both checks accept it.",
  };

  function draw(kind) {
    const claim = claims[kind];
    $("said").textContent = claim.text;
    // The model can judge two neighbouring sentences together. Mark the first.
    const quote = claim.now.evidence.match(/^.*?[.!?](?=\s+[A-Z]|$)/)[0];
    const at = source.indexOf(quote);
    const mark = document.createElement("mark");
    if (claim.now.verdict === "supported") mark.className = "ok";
    mark.textContent = quote;
    $("src").replaceChildren(source.slice(0, at), mark, source.slice(at + quote.length));
    for (const when of ["before", "now"]) {
      const right = (claim[when].verdict === "supported") === (kind === "true");
      $(when).textContent = labels[claim[when].verdict];
      $(when).parentElement.classList.toggle("wrong", !right);
    }
    $("why").textContent = why[kind];
    document.querySelectorAll("#kinds button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.kind === kind)));
  }

  $("kinds").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) draw(b.dataset.kind);
  });
  draw("opposite");
})();
