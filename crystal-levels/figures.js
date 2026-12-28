/* Live figures for "same atom, different colour". Every slide is one draw function of a few
 * numbers, staged by Talk.beats. Physics: 1D Schroedinger solver (checked in tools/compute.py),
 * data/crystal.js for published numbers and the multiplet calculation. */
(function () {
  "use strict";
  var D = window.CRYSTAL;
  var INK = "#EDEDED", MUTED = "#A8A8A8", RULE = "#3A3A3A", WARM = "#FFC857", COOL = "#6CC5EE", DEEP = "#2F6FB5",
      GREEN = "#45D39A", RUBY = "#FF6070", OXY = "#B8A5FF", GROUND = "#111111";
  var $ = function (id) { return document.getElementById(id); };
  function clamp(x, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a || 0, x)); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function smooth(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }

  /* ------------------------------------------------------------ drawing */
  function fig(id, o) {
    var c = document.querySelector("#" + id + " canvas"), g = c.getContext("2d"), draw = o.draw;
    o.draw = function (p, info) { g.setTransform(1.5, 0, 0, 1.5, 0, 0); g.clearRect(0, 0, 1920, 1080); g.globalAlpha = 1; draw(g, p, info); };
    var h = Talk.beats(id, o); figs.push(h); return h;
  }
  var figs = [];
  function txt(g, s, x, y, o) {
    o = o || {}; if (o.a !== undefined && o.a <= .01) return;
    g.save(); g.globalAlpha *= o.a === undefined ? 1 : o.a; g.fillStyle = o.c || INK; g.textAlign = o.al || "left"; g.textBaseline = "middle";
    g.font = (o.w || 400) + " " + (o.s || 34) + 'px "Fira Sans"';
    if (o.rot) { g.translate(x, y); g.rotate(o.rot); x = y = 0; }
    if (o.halo) { g.lineJoin = "round"; g.lineWidth = 9; g.strokeStyle = GROUND; g.strokeText(s, x, y); }
    g.fillText(s, x, y); g.restore();
  }
  function line(g, x1, y1, x2, y2, c, w, a, dash) {
    if (a !== undefined && a <= .01) return;
    g.save(); g.globalAlpha *= a === undefined ? 1 : a; g.strokeStyle = c || INK; g.lineWidth = w || 3; g.lineCap = dash ? "butt" : "round"; if (dash) g.setLineDash(dash);
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore();
  }
  function path(g, pts, c, w, a, dash) {
    if (a !== undefined && a <= .01) return;
    g.save(); g.globalAlpha *= a === undefined ? 1 : a; g.strokeStyle = c; g.lineWidth = w || 3; g.lineJoin = "round"; if (dash) g.setLineDash(dash);
    g.beginPath(); pts.forEach(function (p, i) { i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.stroke(); g.restore();
  }
  function dot(g, x, y, r, c, a) { if (a !== undefined && a <= .01) return; g.save(); g.globalAlpha *= a === undefined ? 1 : a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); }
  function arrow(g, x, y1, y2, c, w, a) {
    if (a !== undefined && a <= .01) return;
    var s = Math.sign(y2 - y1), h = 16; line(g, x, y1, x, y2 - s * h, c, w, a);
    g.save(); g.globalAlpha *= a === undefined ? 1 : a; g.fillStyle = c; g.beginPath(); g.moveTo(x, y2); g.lineTo(x - 10, y2 - s * h); g.lineTo(x + 10, y2 - s * h); g.fill(); g.restore();
  }

  /* ------------------------------------------ light: wavelength -> screen colour */
  function lobe(x, m, a, b) { var t = (x - m) * (x < m ? a : b); return Math.exp(-.5 * t * t); }
  function xyz(l) {        // Wyman, Sloan & Shirley 2013 fit to the CIE 1931 curves
    return [1.056 * lobe(l, 599.8, .0264, .0323) + .362 * lobe(l, 442, .0624, .0374) - .065 * lobe(l, 501.1, .049, .0382),
            .821 * lobe(l, 568.8, .0213, .0247) + .286 * lobe(l, 530.9, .0613, .0322),
            1.217 * lobe(l, 437, .0845, .0278) + .681 * lobe(l, 459, .0385, .0725)];
  }
  function rgb(c, norm) {
    var r = [3.2406 * c[0] - 1.5372 * c[1] - .4986 * c[2], -.9689 * c[0] + 1.8758 * c[1] + .0415 * c[2], .0557 * c[0] - .204 * c[1] + 1.057 * c[2]];
    var m = Math.max(r[0], r[1], r[2], 1e-9);
    return "rgb(" + r.map(function (v) { v = clamp(v / (norm || m), 0, 1); return Math.round(255 * (v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055)); }).join(",") + ")";
  }
  function spectral(l) { return rgb(xyz(l), 1.15); }
  var specCache = {};
  function spectrumBar(g, x, y, w, h, l0, l1, a) {      // wavelengths l0..l1 left to right
    var key = [w, l0, l1].join(), s = specCache[key];
    if (!s) { s = specCache[key] = document.createElement("canvas"); s.width = Math.ceil(w); s.height = 1; var q = s.getContext("2d");
      for (var i = 0; i < s.width; i++) { q.fillStyle = spectral(l0 + (l1 - l0) * i / s.width); q.fillRect(i, 0, 1, 1); } }
    g.save(); g.globalAlpha *= a === undefined ? 1 : a; g.imageSmoothingEnabled = true; g.drawImage(s, x, y, w, h); g.restore();
  }

  /* ------------------------------------------------- 1D Schroedinger equation */
  var K = D.atom.K, W0 = D.atom.w, U = D.atom.U;
  function V(x, cs, w) { var s = 0; for (var i = 0; i < cs.length; i++) { var t = 1 / Math.cosh((x - cs[i]) / w); s -= U * t * t; } return s; }
  function centres(N, a) { var r = []; for (var i = 0; i < N; i++) r.push((i - (N - 1) / 2) * a); return r; }
  // V is even, so solve the even and odd states separately on half the line
  function half(cs, parity, dx, n) {
    var t = K / dx / dx, d = new Float64Array(n);
    for (var i = 0; i < n; i++) d[i] = V((i + .5) * dx, cs, W0) + 2 * t;
    d[0] += parity > 0 ? -t : t; return { d: d, t: t, n: n };
  }
  function below(m, e) { var q = m.d[0] - e, c = q < 0 ? 1 : 0, o = m.t * m.t; for (var i = 1; i < m.n; i++) { if (Math.abs(q) < 1e-12) q = 1e-12; q = m.d[i] - e - o / q; if (q < 0) c++; } return c; }
  function eig(m, k) { var a = -20, b = .5; for (var i = 0; i < 36; i++) { var c = (a + b) / 2; below(m, c) > k ? b = c : a = c; } return (a + b) / 2; }
  function levels(N, a) {
    var cs = centres(N, a), dx = .04, n = Math.ceil((cs[N - 1] + 11) / dx), out = [];
    [1, -1].forEach(function (p) { var m = half(cs, p, dx, n), c = below(m, -1e-3); for (var k = 0; k < c; k++) out.push(eig(m, k)); });
    return out.sort(function (x, y) { return x - y; });
  }
  function wave(cs, parity, k) {            // k-th state of that parity, on the half line
    var dx = .04, n = Math.ceil((cs[cs.length - 1] + 9) / dx), m = half(cs, parity, dx, n), e = eig(m, k) - 1e-7;
    var y = new Float64Array(n).fill(1), c = new Float64Array(n), d = new Float64Array(n), i, r;
    for (r = 0; r < 4; r++) {
      var b = m.d[0] - e; c[0] = -m.t / b; d[0] = y[0] / b;
      for (i = 1; i < n; i++) { b = m.d[i] - e + m.t * c[i - 1]; c[i] = -m.t / b; d[i] = (y[i] + m.t * d[i - 1]) / b; }
      y[n - 1] = d[n - 1]; for (i = n - 2; i >= 0; i--) y[i] = d[i] - c[i] * y[i + 1];
      var mx = 0; for (i = 0; i < n; i++) mx = Math.max(mx, Math.abs(y[i])); for (i = 0; i < n; i++) y[i] /= mx;
    }
    var at = y[Math.min(n - 1, Math.round((cs[cs.length - 1] - 1.3) / dx))] < 0 ? -1 : 1;
    return { e: e, dx: dx, y: y, f: function (x) { var j = Math.floor(Math.abs(x) / dx); return j >= n ? 0 : at * y[j] * (x < 0 ? parity : 1); } };
  }
  window.CRYSTAL_TEST = { levels: levels, wave: wave };

  /* ---------------------------------------------------------- 2. one atom */
  var X0 = 620, SX = 62, Y0 = 170, SY = 66;
  function eY(e) { return Y0 - e * SY; }
  function well(g, cs, w, cx, sx, x0, x1, a) {
    var pts = []; for (var x = x0; x <= x1; x += 3) pts.push([x, eY(V((x - cx) / sx, cs, w))]); path(g, pts, "#7d7d7d", 4, a);
  }
  fig("atom", {
    base: { w: W0, ph: 0, wl: 0 },
    beats: [{}, { ph: 1, duration: 1800 }, {}, { wl: 1, demo: { key: "w", seq: [W0, 1.1, W0], duration: 4200 } }],
    controls: [{ key: "w", drag: "x", per: .0016, min: 1, max: 1.9 }],
    draw: function (g, p) {
      var lam = (-1 + Math.sqrt(1 + 4 * U * p.w * p.w / K)) / 2, E = [0, 1].map(function (n) { return -K / p.w / p.w * Math.pow(lam - n, 2); });
      if (lam < 1) E[1] = 0;
      line(g, 190, eY(0), 1050, eY(0), RULE, 2, 1, [8, 8]); txt(g, "free", 1040, eY(0) - 24, { c: MUTED, s: 28, al: "right" });
      well(g, [0], p.w, X0, SX, 190, 1050);
      var vw = eY(V(p.w, [0], p.w)); line(g, X0, vw, X0 + p.w * SX, vw, WARM, 4, p.wl); txt(g, "w", X0 + p.w * SX / 2, vw - 26, { c: WARM, al: "center", a: p.wl });
      var hw = [150, 235];
      E.forEach(function (e, n) {
        line(g, X0 - hw[n], eY(e), X0 + hw[n], eY(e), COOL, 5);
        var pts = [], b = lam - n; for (var x = -hw[n] / SX; x <= hw[n] / SX; x += .05) { var s = 1 / Math.cosh(x / p.w); pts.push([X0 + x * SX, eY(e) - (n ? 62 * 1.6 * Math.tanh(x / p.w) : 52) * Math.pow(s, Math.max(b, .15))]); }
        path(g, pts, COOL, 2.5, .55);
        txt(g, "E", X0 + hw[n] + 18, eY(e), { c: COOL, s: 36, halo: 1 }); txt(g, n ? "2" : "1", X0 + hw[n] + 40, eY(e) + 13, { c: COOL, s: 23, halo: 1 });
      });
      var u = smooth((p.ph - .58) / .42); dot(g, X0, mix(eY(E[0]), eY(E[1]), u), 13, INK);
      if (p.ph > 0 && p.ph < 1) { var pts = [], cx = mix(180, X0 - 30, smooth(p.ph * 1.7)); for (var s = -80; s <= 80; s += 2) pts.push([cx + s, eY(E[0]) - 30 + 15 * Math.sin(s / 7) * Math.exp(-s * s / 1600)]); path(g, pts, WARM, 4, 1 - smooth((p.ph - .52) * 8)); }
      // the light that gets through: 3 to 8 eV
      var xa = 1180, xb = 1800, ys = 800, gap = E[1] - E[0], xe = function (e) { return xa + (e - 3) / 5 * (xb - xa); };
      var gr = g.createLinearGradient(xa, 0, xb, 0); gr.addColorStop(0, "#5b5570"); gr.addColorStop(1, "#8d86ad"); g.fillStyle = gr; g.fillRect(xa, ys, xb - xa, 110);
      if (p.ph > 0) { g.save(); g.globalAlpha = smooth(p.ph * 4 - 3); g.fillStyle = "#0b0b0b"; g.fillRect(xe(gap) - 5, ys, 10, 110); g.restore(); txt(g, gap.toFixed(1) + " eV", xe(gap), ys - 28, { c: WARM, al: "center", a: smooth(p.ph * 4 - 3) }); }
      txt(g, "photon energy →", xa, ys + 142, { c: MUTED, s: 28 });
    }
  });

  /* ---------------------------------------------------------- 3. two atoms */
  var A0 = 4.5, A1 = 12, curve = [], pairCache = {};
  for (var ai = 0; ai <= 75; ai++) { var av = A0 + (A1 - A0) * ai / 75; curve.push([av].concat(levels(2, av))); }
  function pair(a) {
    var k = a.toFixed(3); if (!pairCache[k]) { var cs = centres(2, a); pairCache[k] = [wave(cs, 1, 0), wave(cs, -1, 0), wave(cs, 1, 1), wave(cs, -1, 1)]; }
    return pairCache[k];
  }
  fig("two", {
    base: { a: 12, tag: 0 },
    beats: [{}, { a: 5, duration: 4200 }, { tag: 1 }],
    controls: [{ key: "a", input: $("a-slider") },
      { key: "a", min: 4.5, max: 12, area: [120, 60, 1060, 1060], at: function (x) { return Math.abs(x - 590) / 25; } },             // grab an atom
      { key: "a", min: 4.5, max: 12, area: [1250, 170, 1800, 870], at: function (x) { return 4 + (x - 1250) / 540 * 8; } }],         // or slide along the plot
    draw: function (g, p) {
      var cs = centres(2, p.a), st = pair(p.a), sx = 50, X = 590;
      well(g, cs, W0, X, sx, 120, 1060);
      var split = st[3].e - st[2].e, wa = smooth(split / .7), c = [COOL, COOL, COOL, INK];
      st.forEach(function (s, n) {
        var hw = n < 2 ? 78 : 118, far = p.a * sx / 2;
        // a level sits on each atom when far apart, and spans both once the waves overlap
        var j = n < 2 ? 0 : wa;
        line(g, X - far - hw, eY(s.e), X - (far - hw) * (1 - j), eY(s.e), c[n] === INK ? (wa > .02 ? INK : COOL) : COOL, n < 2 ? 4 : 5, n < 2 ? .75 : 1);
        line(g, X + (far - hw) * (1 - j), eY(s.e), X + far + hw, eY(s.e), c[n] === INK ? (wa > .02 ? INK : COOL) : COOL, n < 2 ? 4 : 5, n < 2 ? .75 : 1);
        if (n > 1) { var pts = []; for (var x = 130; x <= 1050; x += 3) pts.push([x, eY(s.e) - 46 * s.f((x - X) / sx)]); path(g, pts, c[n], 3, .85 * wa); }
      });
      cs.forEach(function (q) { dot(g, X + q * sx, 1000, 14, COOL); }); line(g, X + cs[0] * sx + 24, 1000, X + cs[1] * sx - 24, 1000, MUTED, 2);
      txt(g, p.a.toFixed(1) + " Å", X, 1036, { c: MUTED, s: 28, al: "center" });
      // energy against distance, on the same energy scale
      var x0 = 1250, x1 = 1790, xa = function (a) { return x0 + (a - 4) / 8 * (x1 - x0); };
      line(g, x0, 200, x0, 860, RULE, 2); line(g, x0, 860, x1, 860, RULE, 2);
      txt(g, "distance between the atoms →", x1, 962, { c: MUTED, s: 28, al: "right" }); txt(g, "energy", x0 - 14, 178, { c: MUTED, s: 28 });
      for (var n = 1; n <= 4; n++) {
        path(g, curve.map(function (q) { return [xa(q[0]), eY(q[n])]; }), n === 4 ? INK : COOL, 2.5, .22);
        path(g, curve.filter(function (q) { return q[0] >= p.a - .05; }).map(function (q) { return [xa(q[0]), eY(q[n])]; }).concat([]), n === 4 ? INK : COOL, 4);
        dot(g, xa(p.a), eY(st[n - 1].e), 9, n === 4 ? INK : COOL);
      }
      var t = p.tag * smooth(split / .5);
      dot(g, X, eY(st[3].e), 11, INK, t); dot(g, X, eY(st[2].e) - 46 * st[2].f(0), 11, COOL, t);
      txt(g, "cancel in the middle", x0 + 90, eY(st[3].e) - 40, { a: t });
      txt(g, "add up in the middle", x0 + 90, eY(st[2].e) + 44, { c: COOL, a: t });
    }
  });

  /* -------------------------------------- 3b. the same fork, as a 2 x 2 matrix */
  function at(a, n) { var i = clamp((a - A0) / (A1 - A0) * 75, 0, 75), j = Math.min(74, Math.floor(i)); return mix(curve[j][n], curve[j + 1][n], i - j); }
  fig("pair", {
    base: { a: 5, al: 0, be: 0, num: 0 },
    beats: [{}, { al: 1 }, { be: 1 }, { num: 1, demo: { key: "a", seq: [5, 9, 5], duration: 4200 } }],
    controls: [{ key: "a", min: 4.5, max: 12, area: [1130, 130, 1760, 860], at: function (x) { return 4 + (x - 1130) / 630 * 8; } }],
    draw: function (g, p) {
      var x0 = 1130, x1 = 1760, x = function (a) { return x0 + (a - 4) / 8 * (x1 - x0); }, y = function (e) { return 480 - (e + 1.8) * 400; };
      line(g, x0, 130, x0, 860, RULE, 2); line(g, x0, 860, x1, 860, RULE, 2); txt(g, "energy", x0 - 14, 104, { c: MUTED, s: 28 }); txt(g, "distance between the atoms →", x1, 900, { c: MUTED, s: 28, al: "right" });
      var mean = function (q) { return (q[3] + q[4]) / 2; };
      path(g, curve.map(function (q) { return [x(q[0]), y(mean(q))]; }), MUTED, 3, .9 * p.al, [10, 9]); txt(g, "α", x1 + 16, y(-1.693), { s: 44, a: p.al });
      [3, 4].forEach(function (n) { path(g, curve.map(function (q) { return [x(q[0]), y(q[n])]; }), n === 4 ? INK : COOL, 5); });
      var hi = at(p.a, 4), lo = at(p.a, 3), m = (hi + lo) / 2, X = x(p.a), b = (hi - lo) / 2;
      if (b > .06) { arrow(g, X, y(m), mix(y(m), y(hi) + 6, p.be), WARM, 5, p.be); arrow(g, X, y(m), mix(y(m), y(lo) - 6, p.be), WARM, 5, p.be); }
      if (b > .14) [hi, lo].forEach(function (e) { txt(g, "β", X + 22, y((m + e) / 2), { c: WARM, s: 44, a: p.be * smooth((b - .14) / .1), halo: 1 }); });
      dot(g, X, y(hi), 13, INK); dot(g, X, y(lo), 13, COOL);
      txt(g, p.a.toFixed(1) + " Å", X, 822, { c: MUTED, s: 28, al: "center", halo: 1 });
      txt(g, m.toFixed(2).replace("-", "−") + " ± " + b.toFixed(2) + " eV", x1, 180, { s: 44, al: "right", a: p.num });
    }
  });

  /* ------------------------------------------------------------ 4. bands */
  var NS = [1, 2, 3, 5, 10, 20], LV = NS.map(function (N) { return levels(N, 5); });
  function by(e) { return 120 - e * 104; }
  var L20 = LV[5], edges = { lo: [L20[0], L20[19]], hi: [L20[20], L20[39]] };
  function block(g, x, w, e0, e1, a) { g.save(); g.globalAlpha *= a; var y = by(e1), h = by(e0) - y; g.fillStyle = COOL; g.globalAlpha *= .75; g.fillRect(x, y, w, h); g.restore(); }
  fig("bands", {
    base: { s0: 1, s1: 1, s2: 0, s3: 0, s4: 0, s5: 0, sol: 0 },
    beats: [{}, { s2: 1, s3: 1, s4: 1, s5: 1, duration: 1800 }, { sol: 1 }],
    draw: function (g, p) {
      NS.forEach(function (N, i) {
        var s = p["s" + i], x = 190 + i * 215, w = 140; if (s <= .01) return;
        var L = LV[i], k = smooth(s);
        [0, 1].forEach(function (b) { for (var j = 0; j < N; j++) { var c = LV[0][b], e = mix(c, L[b * N + j], k); line(g, x, by(e), x + w, by(e), COOL, N > 9 ? 2.5 : 4, clamp(s * 2)); } });
        txt(g, String(N), x + w / 2, 930, { al: "center", a: s }); if (!i) txt(g, "atom", x + w / 2, 972, { al: "center", c: MUTED, s: 28 }); else txt(g, "atoms", x + w / 2, 972, { al: "center", c: MUTED, s: 28, a: s });
      });
      var x = 190 + 6 * 215; block(g, x, 140, edges.lo[0], edges.lo[1], p.sol); block(g, x, 140, edges.hi[0], edges.hi[1], p.sol);
      txt(g, "10", x + 60, 930, { al: "center", a: p.sol }); txt(g, "23", x + 92, 916, { al: "center", s: 23, a: p.sol }); txt(g, "a crystal", x + 70, 972, { al: "center", c: MUTED, s: 28, a: p.sol });
      txt(g, "band", x + 164, by((edges.hi[0] + edges.hi[1]) / 2), { c: COOL, a: p.sol }); txt(g, "band", x + 164, by((edges.lo[0] + edges.lo[1]) / 2), { c: COOL, a: p.sol });
      txt(g, "gap", x + 164, by((edges.lo[1] + edges.hi[0]) / 2), { c: WARM, a: p.sol });
    }
  });

  /* -------------------------------- 4b. Bloch: the band is a cosine, and its test */
  var FIT = D.fit;
  function cosine(c, k, more) { var e = c[0]; for (var q = 1; q < c.length; q++) e += c[q] * Math.cos(q * k) * (q > 1 ? more : 1); return e; }
  function lower(k) { return cosine(FIT.lo, k, 1); }
  function upper(k, more) { var a = cosine(FIT.hi, k, 1), b = cosine(FIT.hi4, k, 1); return mix(a, b, more); }
  function kAxis(g, x, y0, y1, a) {
    line(g, x(0), y0, x(0), y1, RULE, 2, a); line(g, x(0), y1, x(1), y1, RULE, 2, a);
    txt(g, "0", x(0), y1 + 36, { c: MUTED, s: 30, al: "center", a: a }); txt(g, "π", x(1), y1 + 36, { c: MUTED, s: 34, al: "center", a: a }); txt(g, "ka", x(.5), y1 + 36, { c: MUTED, s: 34, al: "center", a: a });
  }
  function curveK(g, f, x, to, c, w, a) { var q = []; for (var i = 0; i <= 80 * to; i++) q.push([x(i / 80), by(f(i / 80 * Math.PI))]); if (q.length > 1) path(g, q, c, w, a); }
  fig("chain", {
    base: { c: 0, d: 0, more: 0, wid: 0 },
    beats: [{}, { c: 1, wid: 1, duration: 1500 }, { d: 1, wid: 0, duration: 1900 }, { more: 1, duration: 1300 }],
    draw: function (g, p) {
      var x = function (u) { return 1230 + u * 500; }, xc = 1040, up = function (k) { return upper(k, p.more); };
      kAxis(g, x, 110, 900, smooth(p.c * 2)); txt(g, "20 atoms", xc + 60, 936, { c: MUTED, s: 28, al: "center" });
      curveK(g, lower, x, p.c, WARM, 5); curveK(g, up, x, p.c, WARM, 5);
      for (var b = 0; b < 2; b++) for (var j = 0; j < 20; j++) {
        var e = L20[b * 20 + j], n = b ? 20 - j : j + 1, u = smooth(clamp(p.d * 1.6 - .6 * n / 20)), k = n / 21;
        line(g, xc, by(e), xc + 120, by(e), COOL, 2.5, mix(1, .4, p.d)); if (p.d > .01) dot(g, mix(xc + 120, x(k), u), by(e), 8, COOL, smooth(p.d * 6));
      }
      var t = by(up(0)), m = by(up(Math.PI)), X = x(1) + 34, w = p.wid * smooth(p.c * 3 - 2);
      arrow(g, X, (t + m) / 2, t, WARM, 4, w); arrow(g, X, (t + m) / 2, m, WARM, 4, w); txt(g, "4β", X + 22, (t + m) / 2, { c: WARM, s: 44, a: w });
    }
  });

  /* ------------------------------------------------- 5. line -> range of light */
  fig("light", {
    base: { b: 0, k: 0, f: 0 }, beats: [{}, { b: 1, duration: 1400 }, { k: 1, f: 1, duration: 3600 }],
    controls: [{ key: "k", min: 0, max: 1, area: [240, 110, 900, 900], when: function (p, s) { return s > 1; }, at: function (x) { return (x - 260) / 620; } }],
    draw: function (g, p) {
      var x = function (u) { return 260 + u * 620; }, b = smooth(p.b);
      var E1 = function (k) { return mix(LV[0][0], lower(k), b); }, E2 = function (k) { return mix(LV[0][1], upper(k, 1), b); }, hf = function (u) { return E2(u * Math.PI) - E1(u * Math.PI); };
      kAxis(g, x, 110, 900, b); curveK(g, E1, x, 1, COOL, 5); curveK(g, E2, x, 1, COOL, 5);
      txt(g, "E", x(1) + 26, by(E1(Math.PI)), { c: COOL, s: 40 }); txt(g, "1", x(1) + 50, by(E1(Math.PI)) + 14, { c: COOL, s: 25 }); txt(g, "E", x(1) + 26, by(E2(Math.PI)), { c: COOL, s: 40 }); txt(g, "2", x(1) + 50, by(E2(Math.PI)) + 14, { c: COOL, s: 25 });
      var k = p.k * Math.PI, X = x(mix(.5, p.k, b)), kk = mix(Math.PI / 2, k, b); arrow(g, X, by(E1(kk)), by(E2(kk)), WARM, 6); dot(g, X, by(E1(kk)), 12, INK);
      var xa = 1070, xb = 1800, ys = 500, xe = function (v) { return xa + (v - 2.5) / 5.5 * (xb - xa); };
      var gr = g.createLinearGradient(xa, 0, xb, 0); gr.addColorStop(0, "#5b5570"); gr.addColorStop(1, "#8d86ad"); g.fillStyle = gr; g.fillRect(xa, ys, xb - xa, 130);
      var now = hf(p.k), g0 = hf(p.f), g1 = hf(0); g.fillStyle = "#0b0b0b"; g.fillRect(xe(g0) - 5, ys, xe(g1) - xe(g0) + 10, 130); line(g, xe(now), ys, xe(now), ys + 130, WARM, 5, b * (p.f > 0 ? 1 : 0));
      txt(g, now.toFixed(1) + " eV", xe(now), ys - 34, { c: WARM, al: "center" });
      txt(g, "absorbed", (xe(g0) + xe(g1)) / 2, ys + 66, { al: "center", c: MUTED, a: smooth(p.f * 3 - 2) * smooth((Math.abs(xe(now) - (xe(g0) + xe(g1)) / 2) - 75) / 30) });      // out of the marker's way
      txt(g, "photon energy →", xa, ys + 168, { c: MUTED, s: 28 });
    }
  });

  /* ---------------------------------------------------- 6. diamond to grey tin */
  var G14 = [["diamond", 1.545, 5.47], ["silicon", 2.352, 1.12], ["germanium", 2.450, .66], ["grey tin", 2.810, 0]];
  fig("spacing", {
    base: { s: 0, r: 0 }, beats: [{}, { s: 1 }, { r: 1 }],
    draw: function (g, p) {
      var x = function (d) { return 330 + (d - 1.4) / 1.6 * 1330; }, y = function (e) { return 850 - e * 118; };
      // visible photons, 380-750 nm
      for (var i = 0; i < 190; i++) { var e = 1.653 + (3.263 - 1.653) * i / 190; g.globalAlpha = .5; g.fillStyle = spectral(1239.84 / e); g.fillRect(330, y(e) - 1.6, 1330, 1.9); } g.globalAlpha = 1;
      txt(g, "visible light", 1640, y(2.46), { al: "right", s: 32 });
      line(g, 330, 180, 330, 850, RULE, 2); line(g, 330, 850, 1660, 850, RULE, 2);
      [0, 2, 4].forEach(function (e) { txt(g, e + " eV", 310, y(e), { al: "right", c: MUTED, s: 28 }); }); txt(g, "gap", 330, 146, { c: MUTED, s: 28, al: "center" });
      [1.5, 2, 2.5].forEach(function (d) { txt(g, d + " Å", x(d), 886, { al: "center", c: MUTED, s: 28 }); }); txt(g, "distance between atoms →", 1660, 932, { al: "right", c: MUTED, s: 28 });
      var al = [1, p.s, p.r, p.r];
      path(g, G14.map(function (q) { return [x(q[1]), y(q[2])]; }), MUTED, 2, .7 * p.r, [9, 9]);
      G14.forEach(function (q, i) {
        dot(g, x(q[1]), y(q[2]), 13, INK, al[i]);
        var o = [[26, -4, "left"], [-24, 6, "right"], [16, -38, "left"], [20, -34, "left"]][i];
        txt(g, q[0], x(q[1]) + o[0], y(q[2]) + o[1], { al: o[2], a: al[i] });
      });
      txt(g, "clear", x(1.545) - 6, y(5.47) + 44, { c: MUTED, s: 30, al: "center", halo: 1 }); txt(g, "grey mirror", x(2.352) - 24, y(1.12) + 46, { c: MUTED, s: 30, al: "right", a: p.s });
    }
  });

  /* ------------------------------------------------------ 7. one chromium ion */
  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var cloud = [];
  while (cloud.length < 2600) {          // |d(x2-y2)|^2 with a hydrogen-like 3d radial part
    var r = rnd() * 1.05, ct = 2 * rnd() - 1, ph = 2 * Math.PI * rnd(), sth2 = 1 - ct * ct, a = sth2 * Math.cos(2 * ph);
    var rho = r * 14; if (rnd() * 62 < Math.pow(rho, 6) * Math.exp(-rho) / 134.4 * 62 * a * a) cloud.push([r, ct, ph, a > 0]);
  }
  var grid = [], CR = { "7,5": 1, "16,2": 1, "19,9": 1 }, NX = 24, NY = 12, GS = 62, GX = 235, GY = 175;
  for (var gy = 0; gy < NY; gy++) for (var gx = 0; gx < NX; gx++) grid.push([GX + gx * GS, GY + gy * GS, !!CR[gx + "," + gy]]);
  var CX = GX + 7 * GS, CY = GY + 5 * GS, PX = 620, PY = 535;
  fig("ion", {
    base: { z: 0, D: 2.6, phi: 0, yaw: .42, gap: 0, ax: 0 },
    beats: [{}, { z: 1, D: 1, ax: 1, duration: 1900 }, { phi: 45, duration: 2400 }, { gap: 1 }],
    controls: [{ key: "phi", input: $("phi-slider") },
      { key: "phi", min: 0, max: 90, area: [1240, 215, 1780, 830], when: function (p, s) { return s > 1; }, at: function (x) { return (x - 1240) / 540 * 90; } },
      { key: "yaw", drag: "x", per: .006, area: [120, 60, 1100, 1060], when: function (p, s) { return s > 0; } }],
    draw: function (g, p) {
      var z = smooth(p.z), sc = 1 + z * 9, fade = clamp(1 - p.z * 1.8);
      if (fade > .01) {
        grid.forEach(function (q) { var x = mix(CX, PX, z) + (q[0] - CX) * sc, y = mix(CY, PY, z) + (q[1] - CY) * sc; if (x > -40 && x < 1960 && y > -40 && y < 1120) dot(g, x, y, (q[2] ? 15 : 9) * (1 + z * 1.5), q[2] ? RUBY : "#6a6a6a", fade); });
        txt(g, "about 1 in 100", CX, GY + 12 * GS + 12, { c: RUBY, a: fade * (1 - z), al: "center" });
      }
      if (p.z <= .15) return;
      var on = smooth(p.z * 1.5 - .5), S = 285, cy = Math.cos(p.yaw), sy = Math.sin(p.yaw), cp = Math.cos(.62), sp = Math.sin(.62), ph0 = p.phi * Math.PI / 180;
      function pr(x, y, zz) { return [PX + S * (x * cy - y * sy), PY - S * (x * sy * sp + y * cy * sp + zz * cp), x * sy * cp + y * cy * cp - zz * sp]; }
      var items = [];
      [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(function (o) { var q = pr(o[0] * p.D, o[1] * p.D, o[2] * p.D); q.o = 1; q.c = pr(0, 0, 0); items.push(q); });
      cloud.forEach(function (c) { var s = Math.sqrt(1 - c[1] * c[1]) * c[0], q = pr(s * Math.cos(c[2] + ph0), s * Math.sin(c[2] + ph0), c[0] * c[1]); q.s = c[3]; items.push(q); });
      items.sort(function (a, b) { return b[2] - a[2]; });
      items.forEach(function (q) { if (q.o) line(g, PX, PY, q[0], q[1], "#4b4660", 2, on * .8); });
      items.forEach(function (q) {
        if (q.o) { var R = 34 * (1 - .12 * q[2]), gr = g.createRadialGradient(q[0] - R * .35, q[1] - R * .4, R * .1, q[0], q[1], R); gr.addColorStop(0, "#ded4ff"); gr.addColorStop(.45, OXY); gr.addColorStop(1, "#54488c"); dot(g, q[0], q[1], R, gr, on); txt(g, "−", q[0], q[1], { c: "#241d45", s: 40, w: 600, al: "center", a: on }); }
        else dot(g, q[0], q[1], 3.1, q.s ? COOL : "#3f86d0", on * clamp(.62 - .5 * q[2], .22, .95));
      });
      dot(g, PX, PY, 13, RUBY, on);
      var lab = pr(0, 0, p.D); txt(g, "oxygen", lab[0] + 50, lab[1], { c: OXY, a: on }); 
      // energy against direction
      var F = Math.pow(1 / p.D, 5), x0 = 1240, x1 = 1780, y = function (e) { return 560 - e * 52; }, x = function (d) { return x0 + d / 90 * (x1 - x0); }, E = function (d) { return F * (1 + 5 * Math.cos(4 * d * Math.PI / 180)); };
      var A = p.ax * on; line(g, x0, 215, x0, 830, RULE, 2, A); line(g, x0, y(0), x1, y(0), MUTED, 2, .6 * A, [9, 9]); txt(g, "energy", x0 - 18, 232, { c: MUTED, s: 28, al: "right", a: A });
      var pts = []; for (var d = 0; d <= 90; d += 1) pts.push([x(d), y(E(d))]); path(g, pts, COOL, 4, A * mix(.35, 1, clamp(F)));
      txt(g, "at the oxygens", x(0) + 40, y(6 * F) - 34, { c: COOL, a: A * smooth(F * 2 - 1) }); txt(g, "between them", x(45), y(-4 * F) + 48, { c: COOL, al: "center", a: A * smooth(p.phi / 20) });
      txt(g, "direction it points →", x1, 965, { c: MUTED, s: 28, al: "right", a: A * smooth(p.phi / 20) });
      dot(g, x(p.phi), y(E(p.phi)), 14, INK, A);
      if (p.gap > 0) { line(g, x(0), y(6), x(48), y(6), WARM, 2, .5 * p.gap, [8, 8]); arrow(g, x(45), y(0), mix(y(0), y(6), p.gap), WARM, 4, p.gap); arrow(g, x(45), y(0), mix(y(0), y(-4) - 18, p.gap), WARM, 4, p.gap); txt(g, "10 Dq", x(45) + 26, y(2.2), { c: WARM, s: 44, a: p.gap, halo: 1 }); }
    }
  });

  /* ------------------------------------ 7b. the same matrix, for one d electron */
  var rings = []; while (rings.length < 1500) { var rr = rnd(), q0 = rr * 14; if (rnd() < Math.pow(q0, 6) * Math.exp(-q0) / 115.7) rings.push([rr, rnd() * 2 * Math.PI, rnd()]); }
  function top(g, cx, cy, m, a) {          // seen from above: |state|^2 = 1 + m cos 4phi, exact for cos t |+2> + sin t |-2>
    if (a <= .01) return; var R = 118;
    rings.forEach(function (q) { if (q[2] < (1 + m * Math.cos(4 * q[1])) / 2) dot(g, cx + R * q[0] * 1.15 * Math.cos(q[1]), cy - R * q[0] * 1.15 * Math.sin(q[1]), 3, COOL, a * .8); });
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (o) { var x = cx + o[0] * R, y = cy + o[1] * R; dot(g, x, y, 19, OXY, a); txt(g, "−", x, y, { c: "#241d45", s: 28, w: 600, al: "center", a: a }); });
    dot(g, cx, cy, 8, RUBY, a);
  }
  function turn(g, cx, cy, s, a) {         // which way round the electron runs
    if (a <= .01) return; var R = 80, t0 = -.62, t1 = -2.52, q = []; for (var i = 0; i <= 30; i++) { var t = mix(t0, t1, i / 30); q.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]); } if (s < 0) q.reverse();
    path(g, q, INK, 4, a); var e = q[30], f = q[27], an = Math.atan2(e[1] - f[1], e[0] - f[0]);
    g.save(); g.globalAlpha *= a; g.fillStyle = INK; g.translate(e[0], e[1]); g.rotate(an); g.beginPath(); g.moveTo(14, 0); g.lineTo(-8, -10); g.lineTo(-8, 10); g.fill(); g.restore();
  }
  fig("same", {
    base: { m: 0, be: 0 }, beats: [{}, {}, { m: 1, be: 1, duration: 2200 }],
    draw: function (g, p) {
      var y = function (e) { return 545 - (e - 1) * 52; }, m = smooth(p.m), hi = y(1 + 5 * m), lo = y(1 - 5 * m), x0 = 1130, x1 = 1390, still = 1 - smooth(p.m * 3);
      line(g, x0, y(1), x1 + 60, y(1), MUTED, 3, .8 * smooth(p.m * 3), [10, 9]);
      line(g, x0, hi, x1, hi, m > .02 ? INK : COOL, 6); line(g, x0, lo + 14 * still, x1, lo + 14 * still, COOL, 6);
      var X = x0 + 130; arrow(g, X, y(1), mix(y(1), hi + 8, clamp(p.be)), WARM, 5, smooth(m * 4 - 1)); arrow(g, X, y(1), mix(y(1), lo - 8, clamp(p.be)), WARM, 5, smooth(m * 4 - 1));
      txt(g, "5 Dq", X + 22, (y(1) + hi) / 2, { c: WARM, a: smooth(p.m * 3 - 2) }); txt(g, "5 Dq", X + 22, (y(1) + lo) / 2, { c: WARM, a: smooth(p.m * 3 - 2) });
      txt(g, "1 Dq", x0 - 20, y(1) + 7 * still, { al: "right" }); txt(g, "+6 Dq", x0 - 20, hi, { al: "right", a: smooth(p.m * 3 - 2) }); txt(g, "−4 Dq", x0 - 20, lo, { al: "right", c: COOL, a: smooth(p.m * 3 - 2) });
      var ax = mix(1560, 1640, m), ay = mix(330, hi, m), bx = mix(1560, 1640, m), byy = mix(760, lo, m);
      top(g, ax, ay, p.m, 1); top(g, bx, byy, -p.m, 1); turn(g, ax, ay, 1, still); turn(g, bx, byy, -1, still);
      txt(g, "+2", ax + 160, ay, { a: still }); txt(g, "−2", bx + 160, byy, { a: still });
    }
  });

  /* ------------------------------------- 8b. how big should the gap be? */
  fig("size", {
    base: { th: 0, sl: 0 }, beats: [{}, {}, { th: 1, duration: 1400 }, { sl: 1, duration: 1400 }],
    draw: function (g, p) {
      var x0 = 1130, x1 = 1760, L = Math.log, x = function (a) { return x0 + L(a / 1.75) / L(2.25 / 1.75) * (x1 - x0); }, y = function (e) { return 860 - L(e / .2) / L(5 / .2) * 690; };
      line(g, x0, 170, x0, 860, RULE, 2); line(g, x0, 860, x1, 860, RULE, 2); txt(g, "10 Dq", x0 - 14, 132, { c: WARM }); txt(g, "distance to the oxygens →", x1, 945, { c: MUTED, s: 28, al: "right" });
      [.5, 1, 2, 4].forEach(function (e) { txt(g, e + " eV", x0 - 18, y(e), { c: MUTED, s: 28, al: "right" }); }); [1.8, 2, 2.2].forEach(function (a) { txt(g, a.toFixed(1) + " Å", x(a), 896, { c: MUTED, s: 28, al: "center" }); });
      var d = RG.d, m = RG.dq10 / 8065.54, t = D.point.ruby, run = function (e0, n, u) { var q = [], a, lo = 1.75, hi = mix(1.75, 2.25, u); for (a = lo; a <= hi + 1e-6; a += .01) q.push([x(a), y(e0 * Math.pow(a / d, -n))]); return q; };
      if (p.sl > .02) path(g, run(m, 4.5, p.sl), RUBY, 4); if (p.th > .02) path(g, run(t, 5, p.th), OXY, 4);
      dot(g, x(d), y(m), 15, RUBY); txt(g, "ruby " + m.toFixed(2) + " eV", x(d) + 26, y(m) - 32, { c: RUBY }); dot(g, x(d), y(t), 15, OXY, smooth(p.th * 2 - 1)); txt(g, "charges only " + t.toFixed(2) + " eV", x(d) + 26, y(t) - 32, { c: OXY, a: smooth(p.th * 2 - 1) });
    }
  });

  /* --------------------------------------------------------- 9. gap -> colour */
  var RG = D.ruby, EG = D.emerald, SIG = 3400 / 2.3548, OD = 11;
  function bands(dq) { return [dq, EG.t1 + (dq - EG.dq10) / (RG.dq10 - EG.dq10) * (RG.t1 - EG.t1)]; }
  function absorb(l, dq) { var n = 1e7 / l, b = bands(dq); return Math.exp(-.5 * Math.pow((n - b[0]) / SIG, 2)) + 1.15 * Math.exp(-.5 * Math.pow((n - b[1]) / (1.1 * SIG), 2)); }
  function through(dq) { var c = [0, 0, 0]; for (var l = 380; l <= 750; l += 3) { var I = Math.pow(l / 560, -5) / (Math.exp(14387770 / l / 6500) - 1) * Math.pow(10, -OD * absorb(l, dq)), q = xyz(l); for (var i = 0; i < 3; i++) c[i] += I * q[i]; } return rgb(c); }
  fig("colour", {
    base: { dq: 16130 }, beats: [{}, { dq: 18070, duration: 4500 }],
    controls: [{ key: "dq", input: $("dq-slider") },
      { key: "dq", min: 15500, max: 18500, area: [140, 180, 1140, 760], at: function (x) { return 1e7 / (380 + (x - 140) / 1000 * 370); } }],     // pull the hill along the spectrum
    draw: function (g, p) {
      var x0 = 140, x1 = 1140, y0 = 180, y1 = 760, l, x = function (l) { return x0 + (l - 380) / 370 * (x1 - x0); }, y = function (a) { return y1 - a / 1.3 * (y1 - y0 - 40); };
      spectrumBar(g, x0, y0, x1 - x0, y1 - y0, 380, 750, .92);
      g.fillStyle = "#1a1a1a"; g.beginPath(); g.moveTo(x0, y1 + 1); var pts = []; for (l = 380; l <= 750; l += 2) { pts.push([x(l), y(absorb(l, p.dq))]); g.lineTo(x(l), y(absorb(l, p.dq))); } g.lineTo(x1, y1 + 1); g.fill(); path(g, pts, INK, 3);
      txt(g, "absorbed", clamp(x(1e7 / p.dq), x0, x1 - 100), y1 - 120, { al: "center", c: MUTED });
      [400, 500, 600, 700].forEach(function (l) { txt(g, l + (l === 700 ? " nm" : ""), x(l), y1 + 32, { al: "center", c: MUTED, s: 28 }); });
      txt(g, "10 Dq = " + (p.dq / 8065.54).toFixed(2) + " eV", x0, 866, { c: WARM, s: 36 }); txt(g, "λ = hc / 10 Dq = " + (1e7 / p.dq).toFixed(0) + " nm", x1, 866, { s: 36, al: "right" });
      dot(g, 1550, 745, 128, through(p.dq)); txt(g, "computed", 1550, 910, { al: "center", c: MUTED, s: 28 });
      var f = smooth((p.dq - EG.dq10) / (RG.dq10 - EG.dq10) * 1.6 - .5); $("gem-r").style.opacity = f; $("gem-g").style.opacity = 1 - f;
    }
  });

  /* ------------------------------------------------------ 10. the whole lattice */
  fig("twist", {
    base: { a: 0, b: 0, c: 0 }, beats: [{}, {}, { a: 1 }, { b: 1, duration: 1600 }, { c: 1 }],
    draw: function (g, p) {
      [[RUBY, RG.d, 130, "ruby"], [GREEN, EG.d, 220, "emerald"]].forEach(function (q) {
        var x = 330, L = q[1] * 190; txt(g, q[3], x - 50, q[2], { c: q[0], al: "right" }); line(g, x, q[2], x + L, q[2], q[0], 5); dot(g, x, q[2], 15, q[0]); dot(g, x + L, q[2], 24, OXY); txt(g, q[1].toFixed(3) + " Å", x + L + 48, q[2], { c: q[0] });
      });
      var X = [470, 1010, 1550], y = function (v) { return 860 - (v - 15300) / 3300 * 470; }, on = [p.a, p.b, p.c], T = D.theory, eV = function (v) { return (v / 8065.54).toFixed(2) + " eV"; };
      txt(g, "six oxygens only", X[0], 935, { al: "center", a: p.a }); txt(g, "whole lattice", X[1], 935, { al: "center", a: p.b, c: WARM }); txt(g, "measured", X[2], 935, { al: "center", a: p.c });
      txt(g, "10 Dq", 190, 400, { c: WARM, a: p.a }); txt(g, "calculated", X[0], 978, { al: "center", c: MUTED, s: 28, a: p.a }); txt(g, "calculated", X[1], 978, { al: "center", c: MUTED, s: 28, a: p.b });
      line(g, 230, 440, 230, 870, RULE, 2, p.a);
      [["emerald", GREEN], ["ruby", RUBY]].forEach(function (q, i) {
        var t = T[q[0]], k = smooth(p.b), m = smooth(p.c), y1 = mix(y(t[0]), y(t[1]), k), x1 = mix(X[0], X[1], k);
        line(g, X[0], y(t[0]), x1, y1, q[1], 4, p.b * .8); line(g, X[1], y(t[1]), mix(X[1], X[2], m), mix(y(t[1]), y(t[2]), m), q[1], 4, p.c * .8, [10, 10]);
        dot(g, X[0], y(t[0]), 15, q[1], p.a); dot(g, x1, y1, 15, q[1], p.b > .01 ? 1 : 0); dot(g, X[2], y(t[2]), 15, q[1], p.c);
        txt(g, eV(t[0]), X[0] - 34, y(t[0]) + (i ? 20 : -20), { c: q[1], al: "right", a: p.a }); txt(g, eV(t[1]), X[1], y(t[1]) + (i ? -42 : 42), { c: q[1], al: "center", a: smooth(p.b * 2 - 1) }); txt(g, eV(t[2]), X[2] + 34, y(t[2]), { c: q[1], a: p.c });
      });
    }
  });

  /* ------------------------------------------------- 11. the line that stays put */
  fig("line", {
    base: { e: 0, s: 0 }, beats: [{}, { e: 1, duration: 1200 }, { s: 1 }, {}],
    draw: function (g, p) {
      var x = function (v) { return 250 + (v / 8065.54 - 1.75) / .7 * 760; }, y = function (v) { return 880 - (v / 8065.54 - 1.5) / 1.0 * 690; }, ts = D.ts;
      line(g, 250, 180, 250, 880, RULE, 2); line(g, 250, 880, 1010, 880, RULE, 2); txt(g, "energy of the jump", 250, 146, { c: MUTED, s: 28, al: "left" }); txt(g, "10 Dq →", 1010, 925, { c: MUTED, s: 28, al: "right" });
      [2.0, 1.6, 2.4].forEach(function (v) { txt(g, v.toFixed(1) + " eV", 232, y(v * 8065.54), { c: MUTED, s: 28, al: "right" }); });
      line(g, x(14150), y(14150), x(19700), y(19700), COOL, 5); txt(g, "change orbital", x(18900), y(19100) - 34, { c: COOL, al: "right" });
      var pts = []; ts.x.forEach(function (v, i) { if (v >= 14000 && v <= 20000) pts.push([x(v), y(ts.E[i])]); }); pts = pts.filter(function (q) { return q[0] >= 250 && q[0] <= 250 + 760 * p.e; }); if (pts.length > 1) path(g, pts, WARM, 5);
      txt(g, "flip a spin", 1000, y(14400) + 44, { c: WARM, al: "right", a: p.e });
      [[GREEN, EG, "emerald"], [RUBY, RG, "ruby"]].forEach(function (q, i) {
        var X = x(q[1].dq10); line(g, X, 880, X, y(q[1].dq10), q[0], 2, .6, [8, 8]); dot(g, X, y(q[1].dq10), 14, q[0]); txt(g, q[2], X, 922, { c: q[0], al: "center", a: 1 }); dot(g, X, y(1e7 / q[1].R), 14, q[0], p.e);
        // absorption hill and emission line on the visible spectrum
        var xa = 1180, xb = 1810, y0 = i ? 610 : 250, h = 190, xl = function (l) { return xa + (l - 520) / 210 * (xb - xa); }, l, a = p.s; if (a <= .01) return;
        g.save(); g.globalAlpha = a; txt(g, q[2], xa, y0 - 30, { c: q[0] });
        spectrumBar(g, xa, y0 + h, xb - xa, 16, 520, 730, .9);
        g.beginPath(); g.moveTo(xa, y0 + h); for (l = 520; l <= 730; l += 2) g.lineTo(xl(l), y0 + h - (h - 30) * Math.exp(-.5 * Math.pow((1e7 / l - q[1].dq10) / SIG, 2))); g.lineTo(xb, y0 + h); g.fillStyle = "#333"; g.fill();
        var pk = 1e7 / q[1].dq10; txt(g, "absorbs " + pk.toFixed(0) + " nm", clamp(xl(pk), xa + 140, xb), y0 + h - 60, { al: "center" });
        line(g, xl(q[1].R), y0 + h, xl(q[1].R), y0 + 10, "#ff4a3a", 6); txt(g, "glows " + q[1].R.toFixed(0) + " nm", xb, y0 - 30, { al: "right", c: "#ff7a6a" });
        g.restore();
      });
    }
  });

  /* ------------------------------------------------------- 12. pressure gauge */
  function mao(P) { return D.mao.l0 * Math.pow(1 + P * D.mao.B / D.mao.A, 1 / D.mao.B); }
  fig("press", {
    base: { P: 0, on: 0 }, beats: [{}, { on: 1, P: 50, duration: 3600 }],
    controls: [{ key: "P", input: $("p-slider") }, { key: "P", min: 0, max: 80, area: [1000, 230, 1780, 830], at: function (x) { return (x - 1000) / 780 * 80; } }],
    draw: function (g, p) {
      var cx = 470, cy = 530, gap = mix(46, 26, p.P / 80);
      [-1, 1].forEach(function (s) {
        var y = cy + s * gap, b = [[-52, 0], [52, 0], [250, 190], [250, 235], [150, 300], [-150, 300], [-250, 235], [-250, 190]].map(function (q) { return [cx + q[0], y + s * q[1]]; });
        g.beginPath(); b.forEach(function (q, i) { i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = "rgba(190,215,235,.10)"; g.fill(); g.strokeStyle = "#aac2d4"; g.lineWidth = 2.5; g.stroke();
        [[-52, -110], [52, 110]].forEach(function (q) { line(g, cx + q[0], y, cx + q[1], y + s * 300, "#aac2d4", 1.5, .4); }); line(g, cx - 250, y + s * 190, cx + 250, y + s * 190, "#aac2d4", 1.5, .4);
      });
      g.save(); g.shadowColor = "#ff2a2a"; g.shadowBlur = 40; g.fillStyle = "#ff3b45"; g.beginPath(); g.ellipse(cx, cy, mix(26, 30, p.P / 80), gap * .62, 0, 0, 7); g.fill(); g.restore();
      txt(g, "ruby", cx + 80, cy, { c: RUBY }); txt(g, "diamond", cx, cy - gap - 150, { c: "#aac2d4", al: "center", s: 32 });
      var x = function (P) { return 1000 + P / 80 * 780; }, y = function (l) { return 800 - (l - 690) / 32 * 560; };
      line(g, 1000, 230, 1000, 830, RULE, 2); line(g, 1000, 830, 1780, 830, RULE, 2); txt(g, "colour of the red line", 1000, 196, { c: MUTED, s: 28 });
      [700, 710, 720].forEach(function (l) { txt(g, l + " nm", 984, y(l), { c: MUTED, s: 28, al: "right" }); });
      [0, 40, 80].forEach(function (P) { txt(g, P + (P === 80 ? " GPa" : ""), x(P), 866, { c: MUTED, s: 28, al: "center" }); }); txt(g, "pressure →", 1780, 965, { c: MUTED, s: 28, al: "right" });
      var pts = []; for (var P = 0; P <= 80; P++) pts.push([x(P), y(mao(P))]); path(g, pts, RUBY, 5, mix(0, 1, p.on));
      dot(g, x(p.P), y(mao(p.P)), 15, INK); txt(g, mao(p.P).toFixed(1) + " nm", x(p.P) + (p.P > 55 ? -20 : 26), y(mao(p.P)) + (p.P > 55 ? -44 : 40), { s: 38, al: p.P > 55 ? "right" : "left" });
    }
  });


  /* ------------------------------------------- 12b. chromium in glass, measured */
  var GLASSES = [1441, 1482, 1502, 1526, 1489, 1497, 1505, 1490, 1440, 1600];      // Dq, cm-1: arXiv:2602.13892 Table I, arXiv:1303.3835 Table 3 and text
  fig("bottle", {
    base: { s: 0, d: 0 }, beats: [{}, {}, { s: 1, d: 1, duration: 1600 }],
    draw: function (g, p) {
      var x0 = 760, x1 = 1800, v0 = 14000, v1 = 18600, x = function (v) { return x0 + (v - v0) / (v1 - v0) * (x1 - x0); }, y = 560, a = smooth(p.s * 2);
      if (a <= .01) return; line(g, x0, y, x1, y, MUTED, 3, a);
      txt(g, "10 Dq →", x1, y + 116, { al: "right", c: WARM, a: a }); [1.8, 2, 2.2].forEach(function (e) { txt(g, e.toFixed(1) + " eV", x(e * 8065.54), y + 52, { c: MUTED, s: 28, al: "center", a: a }); });
      [[EG, "emerald", GREEN], [RG, "ruby", RUBY]].forEach(function (q) { var X = x(q[0].dq10); line(g, X, y, X, y - 130, q[2], 4, a); dot(g, X, y - 130, 18, q[2], a); txt(g, q[1], X, y - 184, { c: q[2], al: "center", a: a }); });
      GLASSES.slice().sort().forEach(function (d, n) { var u = smooth(p.d * 2.2 - .9 - n * .06), X = x(d * 10); line(g, X, y, X, y - 44, GREEN, 2, .6 * u); dot(g, X, mix(y - 160, y - 44, u), 11, GREEN, u); });
      txt(g, "ten glasses", x(14980), y - 100, { al: "center", c: GREEN, a: smooth(p.d * 2 - 1) });
    }
  });

  /* ------------------------------------------------- 13-16. no lattice: glass.
   * data/glass.js (tools/glass.py): a honeycomb scrambled one link at a time, the
   * eigenvalues of each network, and two boxes of simulated atoms. */
  var Q = window.GLASS;
  function i16(b) { var s = atob(b), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Int16Array(a.buffer); }
  var QP = i16(Q.pos), QE = i16(Q.eps), QN = Q.N;
  Q.has = Q.links.map(function (l) { var o = {}; l.forEach(function (q) { o[q[0] + "," + q[1]] = 1; }); return o; });
  function levelsOf(s, gam) {              // Weaire-Thorpe levels from the network's own eigenvalues, measured from alpha
    s = clamp(s, 0, Q.S); var i = Math.floor(s), j = Math.min(Q.S, i + 1), u = s - i, out = [];
    for (var k = 0; k < QN; k++) { var e = mix(QE[i * QN + k], QE[j * QN + k], u) / 1e4, r = Math.sqrt(2.25 * gam * gam + Q.beta * Q.beta - gam * Q.beta * e); out.push(-1.5 * gam - r, -1.5 * gam + r); }
    return out;
  }
  var SHEET = { x: 120, y: 100, k: 56 };
  function sheet(g, s, o) {                // the network after s switches, cut out of an endless sheet
    o = o || {}; s = clamp(s, 0, Q.S); var i = Math.floor(s), j = Math.min(Q.S, i + 1), u = s - i, W = Q.box[0], H = Q.box[1], k = SHEET.k, P = [], n;
    for (n = 0; n < QN; n++) P.push([mix(QP[(i * QN + n) * 2], QP[(j * QN + n) * 2], u) / 1000, mix(QP[(i * QN + n) * 2 + 1], QP[(j * QN + n) * 2 + 1], u) / 1000]);
    function im(q) { return [q[0] - W * Math.floor(q[0] / W), q[1] - H * Math.floor(q[1] / H)]; }
    function each(a, b, f) {               // both ends of a link that crosses the edge get drawn
      var p = im(P[a]), dx = P[b][0] - P[a][0], dy = P[b][1] - P[a][1]; dx -= W * Math.round(dx / W); dy -= H * Math.round(dy / H);
      var out = p[0] + dx < 0 || p[0] + dx > W || p[1] + dy < 0 || p[1] + dy > H; f(p[0], p[1], p[0] + dx, p[1] + dy);
      if (out) { var q = im(P[b]); f(q[0] - dx, q[1] - dy, q[0], q[1]); }
    }
    g.save(); g.globalAlpha *= o.a === undefined ? 1 : o.a; g.beginPath(); g.rect(SHEET.x - 6, SHEET.y - 6, W * k + 12, H * k + 12); g.clip(); g.translate(SHEET.x, SHEET.y);
    var seg = function (c, w, a) { return function (x1, y1, x2, y2) { line(g, x1 * k, y1 * k, x2 * k, y2 * k, c, w, a); }; };
    var dim = o.dim === undefined ? 1 : o.dim, w = clamp(u * 6), w2 = clamp((1 - u) * 6);     // a link glows while it is being swapped
    Q.links[i].forEach(function (q) { var stay = Q.has[j][q[0] + "," + q[1]]; each(q[0], q[1], seg("#8c8c8c", 3, stay ? dim : dim * (1 - w))); if (!stay) each(q[0], q[1], seg(WARM, 5, w * (1 - u))); });
    if (u > 0) Q.links[j].forEach(function (q) { if (!Q.has[i][q[0] + "," + q[1]]) { each(q[0], q[1], seg(WARM, 5, u * w2)); each(q[0], q[1], seg("#8c8c8c", 3, dim * (1 - w2))); } });
    if (o.link) each(o.link[0], o.link[1], seg(WARM, 11, o.la));
    if (o.atom !== undefined) Q.links[i].forEach(function (q) { if (q[0] === o.atom || q[1] === o.atom) each(o.atom, q[0] === o.atom ? q[1] : q[0], function (x1, y1, x2, y2) { line(g, x1 * k, y1 * k, mix(x1, x2, .5) * k, mix(y1, y2, .5) * k, OXY, 11, o.aa); }); });
    P.forEach(function (q, n) { var p = im(q), hot = (o.link && (n === o.link[0] || n === o.link[1])) ? o.la : n === o.atom ? o.aa : 0; dot(g, p[0] * k, p[1] * k, 8 + 5 * hot, INK, mix(dim, 1, hot)); });
    g.restore();
  }
  function enY(e) { return 330 - (e - .4) * 238; }          // energy axis shared by the next two slides
  var LX = 1500, LW = 210;
  function lines(g, E, a) { if (a <= .01) return; g.save(); g.globalAlpha *= a; g.strokeStyle = COOL; g.lineWidth = 2; g.globalAlpha *= .3; g.beginPath(); E.forEach(function (e) { g.moveTo(LX, enY(e)); g.lineTo(LX + LW, enY(e)); }); g.stroke(); g.restore(); [-1, 1].forEach(function (e) { line(g, LX, enY(e * Q.beta), LX + LW, enY(e * Q.beta), COOL, 3, a); }); }
  function gapOf(E) { var lo = -9, hi = 9; E.concat([-Q.beta, Q.beta]).forEach(function (e, k) { e < -.55 ? lo = Math.max(lo, e) : hi = Math.min(hi, e); }); return [lo, hi]; }
  fig("net", {
    base: { s: 0, lv: 1, q: 0 }, beats: [{}, { s: Q.S, lv: 0, q: 1, duration: 6500 }, { lv: 1, q: 0 }],
    controls: [{ key: "s", input: $("s-slider"), min: 0, max: Q.S }, { key: "s", drag: "x", per: Q.S / 776, min: 0, max: Q.S, area: [114, 94, 902, 950] }],
    draw: function (g, p) {
      sheet(g, p.s); var E = levelsOf(p.s, Q.gamma), G = gapOf(E), m = enY((G[0] + G[1]) / 2);
      lines(g, E, p.lv); txt(g, "energy", LX, 60, { c: MUTED, s: 28 });
      txt(g, "gap", LX + LW + 34, m, { c: WARM, s: 44, a: p.lv }); arrow(g, LX + LW / 2, m, enY(G[1]) + 4, WARM, 4, p.lv); arrow(g, LX + LW / 2, m, enY(G[0]) - 4, WARM, 4, p.lv);
      txt(g, "gap?", LX + LW / 2, m, { c: WARM, s: 72, al: "center", a: smooth(p.q * 3 - 2) });
    }
  });
  var ATOM = Q.show.atom, LINK = Q.show.link;
  fig("stays", {
    base: { la: 1, aa: 0, t: 0, b: 0, gam: Q.gamma }, beats: [{}, { aa: 1 }, { t: 1, b: 1, duration: 2200 }],
    controls: [{ key: "gam", drag: "y", per: .0009, min: 0, max: .64 }],
    draw: function (g, p) {
      sheet(g, Q.S, { dim: .32, link: LINK, la: p.la, atom: ATOM, aa: p.aa }); txt(g, "energy", LX, 60, { c: MUTED, s: 28 });
      var gm = p.gam * smooth(p.t), E = levelsOf(Q.S, Math.max(gm, 1e-4)), b = p.b, t3 = 3 * gm;
      lines(g, E, 1); txt(g, "α + β", LX - 24, enY(1), { al: "right", c: WARM }); txt(g, "α − β", LX - 24, enY(-1), { al: "right", c: WARM });
      var X = LX + LW + 34; if (t3 > .12) [1, -1].forEach(function (s) { arrow(g, X, enY(s), enY(s - t3), OXY, 5, b); txt(g, "3γ", X + 20, enY(s - t3 / 2), { c: OXY, s: 40, a: b }); });
      if (1 - t3 > -1 + .2) { var Y = LX + LW / 2, m = enY(-t3 / 2); arrow(g, Y, m, enY(1 - t3) + 5, WARM, 4, b); arrow(g, Y, m, enY(-1) - 5, WARM, 4, b); }
    }
  });
  var MD = Q.md, MW = i16(MD.warm.x), MC = i16(MD.cold.x), TRACK = [];
  (function () { var c = [[.2, .2], [.5, .16], [.8, .24], [.16, .5], [.5, .5], [.84, .55], [.22, .82], [.52, .82], [.8, .84]]; [MW, MC].forEach(function (M, b) { TRACK[b] = {}; c.forEach(function (q) { var best = 9, n = 0; for (var k = 0; k < MD.N; k++) { var x = M[2 * k] / 8192 % 1, y = M[2 * k + 1] / 8192 % 1; x += x < 0; y += y < 0; var d = Math.hypot(x - q[0], y - q[1]); if (d < best) { best = d; n = k; } } TRACK[b][n] = 1; }); }); })();
  function boxOf(g, b, x0, y0, W, t, tr) {
    var M = b ? MC : MW, ty = (b ? MD.cold : MD.warm).ty, f = clamp(t, 0, 1) * (MD.F - 1), i = Math.min(MD.F - 2, Math.floor(f)), u = f - i, k = W / 8192, R = W / MD.L;
    var at = function (n, fr) { var a = Math.min(MD.F - 2, Math.floor(fr)), v = fr - a, o = (a * MD.N + n) * 2, q = o + MD.N * 2; return [mix(M[o], M[q], v) * k, mix(M[o + 1], M[q + 1], v) * k]; };
    g.save(); g.beginPath(); g.rect(x0, y0, W, W); g.clip(); g.translate(x0, y0);
    for (var pass = 0; pass < 2; pass++) for (var n = 0; n < MD.N; n++) {
      var hot = TRACK[b][n] ? tr : 0; if ((pass === 1) !== (hot > 0)) continue;
      var p = at(n, f), ox = Math.floor(p[0] / W) * W, oy = Math.floor(p[1] / W) * W, r = (ty[n] === "1" ? .42 : .48) * R;
      if (hot) { var pts = []; for (var a = 0; a <= f; a += .5) { var z = at(n, a); pts.push([z[0] - ox, z[1] - oy]); } pts.push([p[0] - ox, p[1] - oy]); path(g, pts, WARM, 4, .9 * hot); }
      [-1, 0, 1].forEach(function (cx) { [-1, 0, 1].forEach(function (cy) { var X = p[0] - ox + cx * W, Y = p[1] - oy + cy * W; if (X < -r || X > W + r || Y < -r || Y > W + r) return; dot(g, X, Y, r, ty[n] === "1" ? "#3f86d0" : COOL, .85); if (hot && !cx && !cy) dot(g, X, Y, r, WARM, hot); }); });
    }
    g.restore();
  }
  fig("which", {
    base: { t: 0, tr: 0, nm: 0, nb: 0, pick: 0 }, beats: [{}, { t: 1, tr: 1, duration: 9000 }, { nm: 1 }, { nb: 1 }],
    controls: [{ key: "t", drag: "x", per: .0009, min: 0, max: 1, when: function (p, s) { return s > 0; } },
      { key: "pick", share: "glass", area: [180, 90, 1740, 790], when: function (p, s) { return s === 0; }, at: function (x) { return x < 960 ? 0 : 1; } }],     // the box the room says is glass
    draw: function (g, p) {
      var W = 700, y = 90, xs = [180, 1040], tr = clamp(p.tr * 30), pick = Talk.shared.glass;
      if (pick != null) { g.font = '400 44px "Fira Sans"'; g.textAlign = "center"; g.textBaseline = "alphabetic"; Live.strike(g, "glass?", xs[pick] + W / 2, 62, pick ? 0 : p.nm, INK); }
      [0, 1].forEach(function (b) {
        boxOf(g, b, xs[b], y, W, p.t, tr); var c = xs[b] + W / 2;
        txt(g, b ? "glass" : "liquid", c, 846, { al: "center", s: 48, a: p.nm }); txt(g, (b ? MD.cold : MD.warm).nn.toFixed(1) + " neighbours each", c, 918, { al: "center", c: COOL, a: p.nb });
      });
    }
  });
  function visc(T) { return T > 834 ? -2.5602 + 4852.2 / (T - 192.462) : -3.012 + 5495.3 / (T - 148.1); }      // NIST SRM 717a, log10 Pa s
  var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  fig("thick", {
    base: { T: 1500, on: 0, q: 0 }, beats: [{}, { T: 545, on: 1, duration: 5200 }, { q: 1 }],
    controls: [{ key: "T", input: $("t-slider"), min: 540, max: 1555 },
      { sketch: "cooling", area: [330, 120, 1390, 850], when: function (p, s) { return s === 0; } },                 // the room's line, before NIST's
      { key: "T", min: 540, max: 1555, area: [330, 120, 1390, 850], when: function (p, s) { return s > 0; }, at: function (x) { return 1560 - (x - 330) / 1060 * 1030; } }],
    draw: function (g, p) {
      var x = function (T) { return 330 + (1560 - T) / 1030 * 1060; }, y = function (v) { return 850 - (v - .5) / 11 * 720; };
      line(g, 330, 120, 330, 850, RULE, 2); line(g, 330, 850, 1390, 850, RULE, 2);
      [2, 4, 6, 8, 10].forEach(function (v) { txt(g, "10" + (v === 10 ? "¹⁰" : SUP[v]), 310, y(v), { al: "right", c: MUTED, s: 30 }); }); txt(g, "how thick", 330, 84, { c: MUTED, s: 28 });
      [1500, 1200, 900, 600].forEach(function (T) { txt(g, T + " °C", x(T), 886, { al: "center", c: MUTED, s: 28 }); });
      [["honey", 1], ["pitch", Math.log10(2.3e8)]].forEach(function (q) { line(g, 330, y(q[1]), 1390, y(q[1]), RULE, 2, 1, [8, 10]); txt(g, q[0], 1410, y(q[1]), { c: MUTED, s: 32 }); });
      var a = [], b = [], T; for (T = 1555; T >= 540; T -= 5) (T >= p.T ? a : b).push([x(T), y(visc(T))]); a.push([x(p.T), y(visc(p.T))]); b.unshift([x(p.T), y(visc(p.T))]);
      Live.sketch(g, Talk.shared.cooling, INK, 6, mix(1, .45, p.on));
      path(g, b, COOL, 4, .18 * smooth(p.on * 6 - 5)); path(g, a, COOL, 6);      // the rest of the curve only once it has been shown
      var v = visc(p.T); dot(g, x(p.T), y(v), 15, INK); var n = Math.round(v), s = String(n).split("").map(function (d) { return SUP[+d]; }).join("");
      txt(g, "10" + s, 620, 270, { s: 130, al: "center" }); txt(g, "Pa·s", 760, 292, { s: 44, c: MUTED });
      txt(g, "why?", 1560, 470, { s: 96, c: WARM, a: p.q });
    }
  });

  Promise.all(["400", "600"].map(function (w) { return document.fonts.load(w + ' 34px "Fira Sans"', "aαβγλπ⁰¹²³⁴⁵⁶⁷⁸⁹"); })).then(function () { figs.forEach(function (f) { f.redraw(); }); });
})();
