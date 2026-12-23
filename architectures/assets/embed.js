/* Runs when a page is shown inside the portfolio's project page (an iframe).
   - Loaded first in <head>, and hides the page until its styles are in place:
     Chrome can otherwise show a framed page before they are.
   - Hides the page's own top bar, title and next/previous links: the portfolio
     already shows them.
   - Sends links to sibling pages to the portfolio route instead (/projects/<id>).
   - Reports its height so the parent can size the frame (no inner scrollbar).
   - Forwards wheel input so the parent's smooth scroll keeps working over it.
   Opened on its own, the page is unchanged. */
(function () {
  "use strict";
  if (window.parent === window) return;
  var root = document.documentElement;
  root.classList.add("embedded", "is-loading");
  // ?titled: the portfolio already shows the project title above the frame.
  if (new URLSearchParams(location.search).has("titled")) root.classList.add("titled");

  var style = document.createElement("style");
  style.textContent =
    "html.is-loading body { visibility: hidden; }" +
    "html.embedded, html.embedded body { overflow: hidden; }" +
    "html.embedded .topbar, html.embedded .hook .meta," +
    "html.embedded .links a[data-sibling] { display: none !important; }" +
    "html.embedded.titled .hook h1 { display: none; }" +
    "html.embedded .hook { padding-top: 24px; }";
  document.head.appendChild(style);

  document.addEventListener("DOMContentLoaded", function () {
    root.classList.remove("is-loading");

    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      var m = /^([a-z-]+)\.html$/.exec(href);
      if (m) {
        a.setAttribute("href", "/projects/" + m[1]);
        a.setAttribute("target", "_top");
        if (a.closest(".links")) a.setAttribute("data-sibling", "");
      } else if (/^(https?:|mailto:)/.test(href)) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noreferrer");
      }
    });

    var last = 0;
    // Filling the window (ledger.js): the parent sizes the frame until it closes.
    function expanded() { return root.classList.contains("is-expanded"); }
    function report() {
      if (expanded()) return;
      var h = Math.ceil(document.body.getBoundingClientRect().height);
      if (Math.abs(h - last) < 2) return;
      last = h;
      window.parent.postMessage({ type: "arch:height", height: h }, location.origin);
    }
    new ResizeObserver(report).observe(document.body);
    window.addEventListener("load", report);
    // The parent may start listening after the first report: it asks again.
    window.addEventListener("message", function (e) {
      if (e.origin === location.origin && e.data && e.data.type === "arch:measure") { last = 0; report(); }
    });
    report();

    window.addEventListener("wheel", function (e) {
      if (e.ctrlKey || expanded()) return; // pinch zoom, or a full-screen view
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // sideways, for wide diagrams and galleries
      // Let elements that scroll on their own (code panels, logs) keep the wheel.
      for (var el = e.target; el && el !== document.body; el = el.parentElement) {
        if (!(el instanceof Element)) break;
        var s = getComputedStyle(el);
        var canY = /(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight;
        if (canY) {
          var atTop = el.scrollTop <= 0, atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
          if (!((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atEnd))) return;
        }
      }
      e.preventDefault();
      var k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      window.parent.postMessage({ type: "arch:wheel", dy: e.deltaY * k }, location.origin);
    }, { passive: false });
  });
})();
