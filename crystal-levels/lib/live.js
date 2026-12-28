/*
 * live.js - small helpers for figures a presenter handles in front of a room.
 * Optional: load it after talk.js. No dependencies. See references/live-figures.md.
 */
(function () {
  "use strict";
  var Live = window.Live = {};
  var clamp = function (x) { return Math.max(0, Math.min(1, x)); };

  // Part of a move: 0 before a, 1 after b (both 0..1 of the move), eased between.
  Live.span = function (u, a, b) { var x = clamp((u - a) / (b - a)); return x * x * (3 - 2 * x); };
  // Item i of n starting one after another inside one move. ratio 0 = together, 1 = strictly in turn.
  Live.lag = function (u, i, n, ratio) {
    var r = ratio == null ? .5 : ratio, len = 1 / (1 + r * (n - 1));
    return Live.span(u, i * r * len, i * r * len + len);
  };
  // Trials: the first few slowly enough to follow one at a time, then the rest in a rush.
  // u 0..1 -> how many of n are in. `slow` trials use the first `share` of the time.
  Live.trials = function (u, n, slow, share) {
    slow = Math.min(slow == null ? 5 : slow, n); share = share == null ? .5 : share; u = clamp(u);
    return Math.floor(u < share ? u / share * slow : slow + Math.pow((u - share) / (1 - share), 1.6) * (n - slow) + 1e-9);
  };
  // Numbers inside a KaTeX equation: write \live{v}{12.3} in data-tex, then Live.number("v", "12.3").
  // The box keeps the width of the text it was typeset with, so the equation never jitters.
  Live.number = function (name, text, root) {
    (root || document).querySelectorAll(".live-" + name).forEach(function (e) {
      if (!e._w && e.offsetWidth) { e._w = 1; e.style.minWidth = (e.offsetWidth / (parseFloat(getComputedStyle(e).fontSize) || 1)) + "em"; }
      if (e._t === text) return;
      e._t = text;
      var leaf = e; while (leaf.firstElementChild && leaf.childElementCount) leaf = leaf.lastElementChild;
      if (leaf !== e) { e.innerHTML = '<span class="mord"></span>'; leaf = e.firstChild; }
      leaf.textContent = text;
    });
  };
  // A claim that turned out wrong: it stays on stage, dimmed, with a line drawn through it (u 0..1).
  Live.strike = function (g, text, x, y, u, color) {
    g.save(); g.globalAlpha *= 1 - .45 * clamp(u); g.fillStyle = color; g.fillText(text, x, y);
    if (u > 0) {
      var m = g.measureText(text), w = m.width, x0 = g.textAlign === "right" ? x - w : g.textAlign === "center" ? x - w / 2 : x;
      var h = m.actualBoundingBoxAscent || 20, mid = y - h / 2 + (m.actualBoundingBoxDescent || 0) / 2;
      g.strokeStyle = color; g.lineWidth = Math.max(3, h * .1); g.beginPath(); g.moveTo(x0 - 8, mid); g.lineTo(x0 - 8 + (w + 16) * clamp(u), mid); g.stroke();
    }
    g.restore();
  };
  // A line the presenter drew for the room (a { sketch: "name" } control), smoothed. a = alpha.
  Live.sketch = function (g, pts, color, width, a) {
    if (!pts || pts.length < 2 || a === 0) return;
    g.save(); g.globalAlpha *= a == null ? 1 : a; g.strokeStyle = color; g.lineWidth = width || 6; g.lineCap = g.lineJoin = "round";
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); g.stroke(); g.restore();
  };
  // A round magnifier: draw(g) again, k times larger, inside a circle at (x, y) that looks at (cx, cy).
  Live.lens = function (g, draw, o) {
    g.save(); g.beginPath(); g.arc(o.x, o.y, o.r, 0, 7); g.clip();
    g.fillStyle = o.ground || "#111111"; g.fillRect(o.x - o.r, o.y - o.r, 2 * o.r, 2 * o.r);
    g.translate(o.x, o.y); g.scale(o.k, o.k); g.translate(-o.cx, -o.cy); draw(g); g.restore();
    g.save(); g.strokeStyle = o.color || "#9a9a9a"; g.lineWidth = 3; g.beginPath(); g.arc(o.x, o.y, o.r, 0, 7); g.stroke(); g.restore();
  };
  // Move a copy of one element onto another (a value read off a figure into its place in an
  // equation). u 0..1; call it from draw() so it reverses, freezes and slows with everything else.
  Live.fly = function (from, to, u) {
    var c = from._fly, stage = document.getElementById("stage");
    if (u <= 0 || u >= 1) { if (c) { c.remove(); from._fly = null; } to.style.opacity = u >= 1 ? "" : 0; return; }
    if (!c) {
      var cs = getComputedStyle(from); c = from._fly = from.cloneNode(true); c.removeAttribute("id"); c.setAttribute("aria-hidden", "true");
      ["color", "fontSize", "fontFamily", "fontWeight", "lineHeight", "whiteSpace"].forEach(function (k) { c.style[k] = cs[k]; });
      c.style.position = "absolute"; c.style.margin = 0; c.style.pointerEvents = "none"; from.closest(".slide").appendChild(c);
    }
    to.style.opacity = 0;
    var s = stage.getBoundingClientRect(), k = 1920 / s.width, a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), e = Live.span(u, 0, 1);
    var f = function (el) { return parseFloat(getComputedStyle(el).fontSize) || 1; }, z = 1 + (f(to) / f(from) - 1) * e;   // type sizes, not box heights: line heights differ
    var x = (a.left + (b.left - a.left) * e - s.left) * k, y = (a.top + a.height / 2 + (b.top + b.height / 2 - a.top - a.height / 2) * e - s.top) * k - a.height * k * z / 2 - 60 * Math.sin(Math.PI * e);
    c.style.left = x + "px"; c.style.top = y + "px"; c.style.transformOrigin = "0 0"; c.style.transform = "scale(" + z + ")";
  };
})();
