(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const versions = document.querySelectorAll(".switch button");
  const chart = byId("acceptance");

  function showVersion(index) {
    versions.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    const heading = document.createElement("strong");
    heading.textContent = index ? "Accepted by comparing meaning" : "Accepted by comparing words";
    chart.replaceChildren(heading);
    for (const row of byId("counts").tBodies[0].rows) {
      const label = row.cells[0].textContent;
      const total = Number(row.cells[1].textContent);
      const accepted = Number(row.cells[index + 2].textContent);
      const group = document.createElement("div");
      const count = document.createElement("b");
      count.textContent = accepted + " of " + total;
      const track = document.createElement("div");
      track.className = "track";
      track.style.setProperty("--fraction", accepted / total);
      group.append(label, count, track);
      chart.append(group);
    }
  }
  versions.forEach((button, i) => button.addEventListener("click", () => showVersion(i)));
  showVersion(0);

  for (const row of document.querySelectorAll(".search-results tbody tr")) {
    row.style.setProperty("--fraction", Number(row.cells[1].textContent));
  }

  const meaning = byId("meaning");
  const keywords = byId("keywords");
  const reef = meaning.firstElementChild.textContent;
  const moves = document.querySelectorAll("#fusion button");
  const names = list => Array.from(list.children, item => item.textContent);
  const score = rank => 1 / (60 + rank);

  function updateRanking() {
    const order = names(keywords);
    const position = order.indexOf(reef);
    moves[0].setAttribute("aria-disabled", String(position === 0));
    moves[1].setAttribute("aria-disabled", String(position === order.length - 1));
    const results = names(meaning).map((name, i) => {
      const a = score(i + 1);
      const b = score(order.indexOf(name) + 1);
      return { name, a, b, total: a + b };
    });
    const reefScore = results[0].total.toFixed(6);
    byId("calculation").textContent =
      `Reef = 1/(60 + 1) + 1/(60 + ${position + 1}) = ${reefScore} (rounded)`;
    results.sort((left, right) => right.total - left.total);
    const body = document.querySelector("#fusion tbody");
    body.replaceChildren();
    for (const { name, a, b, total } of results) {
      const row = body.insertRow();
      const label = document.createElement("th");
      label.textContent = name;
      row.append(label);
      for (const value of [a, b, total]) row.insertCell().textContent = value.toFixed(6);
    }
    for (const item of document.querySelectorAll("#fusion li, #fusion tbody tr")) {
      item.classList.toggle("selected", item.firstChild.textContent === reef);
    }
  }

  for (const button of moves) {
    button.addEventListener("click", () => {
      const item = keywords.children[names(keywords).indexOf(reef)];
      const up = button.dataset.move === "-1";
      const neighbor = up ? item.previousElementSibling : item.nextElementSibling;
      if (!neighbor) return;
      if (up) neighbor.before(item);
      else neighbor.after(item);
      updateRanking();
    });
  }
  updateRanking();
})();
