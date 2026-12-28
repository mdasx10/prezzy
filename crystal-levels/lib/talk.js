/*
 * talk.js - presenter engine for immersive science talks. No dependencies
 * besides the bundled KaTeX and (optionally) manim-steps.js. Works from file://.
 *
 * The talk is a deterministic sequence of presenter advances. Each
 * <section class="slide"> has steps 0..N; N comes from its stepped elements
 * (data-step / data-exit / data-dim-at), its Manim clips (data-steps-from) and
 * its hook (Talk.define). See references/runtime.md for the full markup.
 *
 * Keys (audience or presenter window):
 *   Right / Space / PageDown / Enter / L   advance    Left / PageUp / Backspace / K   reverse
 *   R  replay the current step         N  presenter window      Shift+N  notes overlay
 *   Home / End  first / last state     B  drawing board (W: white/black)     .  blank screen
 *   F  fullscreen     S  slow motion     P  freeze mid-move / carry on
 *   C  bright-room mode (more contrast for a washed-out projector; also ?bright)
 *   T  contents (slides grouped by data-module; Enter or click jumps, Esc closes)
 *
 * Deep links: the address bar shows #s3-2 (slide 3, step 2). Loading the page
 * with #s3-2, #s3, #<slide-id>, #<slide-id>-2 or the old #/3/2 opens that state.
 * Time budgets: data-minutes="2" on a slide gives the presenter window a slide
 * clock and an ahead/behind line against the planned schedule.
 */
(function () {
  "use strict";

  var reduceQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var params = new URLSearchParams(location.search);
  var isPresenter = params.has("presenter");

  var Talk = window.Talk = {
    hooks: {}, slides: [], cur: 0, step: 0, ready: false, isPresenter: isPresenter,
    get reducedMotion() { return !!(reduceQuery && reduceQuery.matches); }
  };

  var stage, scrubber, fill, blank, overlay, live, panel, contents;
  var board, ink = null, strokes = [], stroke = null, boardOn = false, boardWhite = false;
  var clips = [];            // {slide, el, inst, from}
  var sweeps = new Set();    // active slider demonstrations
  var listeners = [];
  Talk.still = params.has("still");                // idle loops at rest (screenshots, checks)
  var peers = [];            // other talk windows (presenter <-> audience)
  var startedAt = null;
  var spent = [], enteredAt = null, furthest = 0;   // seconds banked per slide; when the current visit began
  var inPage = false, panelTimer = null, toastEl = null, toastTimer = null, panelState = "";

  /* ---------------------------------------------------------------- API */

  // Talk.define("slide-id", { steps, enter(ctx), update(ctx), leave(ctx), isSettled() })
  // ctx = { slide, step, prev, dir: "forward"|"back"|"jump"|"replay", reduced, entering }
  // One clock drives every parameter move, so the presenter can slow it (S) or
  // stop it at the instant that matters (P). 1 = real time, .25 = slow, 0 = frozen.
  var speed = 1, slow = false, clockV = 0, clockR = performance.now();
  Talk.now = function () { var r = performance.now(); clockV += (r - clockR) * speed; clockR = r; return clockV; };
  Talk.speed = function (v, quiet) {
    if (v == null) return speed;
    Talk.now(); speed = v; if (v > 0) slow = v < 1;
    document.body.classList.toggle("slow", slow); document.body.classList.toggle("frozen", v === 0);
    pace();
    if (!quiet) post({ talk: "speed", v: v });
    return speed;
  };
  // CSS moves and Manim sections follow the same clock.
  function pace() {
    if (document.getAnimations) document.getAnimations().forEach(function (a) {
      if (speed === 0) { if (a.playState === "running") { a.pause(); a._froze = true; } }
      else { a.playbackRate = speed; if (a._froze) { a._froze = false; a.play(); } }
    });
    clips.forEach(function (c) {
      var v = c.inst.playing >= 0 && c.inst.videos[c.inst.playing];
      if (!v) return;
      if (speed === 0) v.pause(); else { v.playbackRate = speed; if (v.paused) v.play().catch(function () {}); }
    });
  }
  // Small values that belong to the whole talk, not to one slide (the room's
  // guess, a vote). Both windows keep them; nothing is stored after a reload.
  Talk.shared = {};
  Talk.share = function (key, value, quiet) {
    Talk.shared[key] = value;
    if (!quiet) post({ talk: "share", key: key, value: value });
    listeners.forEach(function (fn) { fn({ slide: Talk.cur, step: Talk.step, how: "share", key: key }); });
  };

  Talk.define = function (id, hook) { Talk.hooks[id] = hook; };
  Talk.on = function (fn) { listeners.push(fn); };

  Talk.next = function () {
    var n = stepsOf(Talk.cur);
    if (Talk.step < n) go(Talk.cur, Talk.step + 1, "forward");
    else if (Talk.cur < Talk.slides.length - 1) go(Talk.cur + 1, 0, "forward");
  };
  Talk.prev = function () {
    if (Talk.step > 0) go(Talk.cur, Talk.step - 1, "back");
    else if (Talk.cur > 0) go(Talk.cur - 1, stepsOf(Talk.cur - 1), "back");
  };
  // The drawing board: { on, white, strokes }. B and W drive it.
  Talk.board = function () { return { on: boardOn, white: boardWhite, strokes: strokes.length }; };
  Talk.replay = function () { go(Talk.cur, Talk.step, "replay"); };
  Talk.goTo = function (slide, step) {
    var si = typeof slide === "string" ? Talk.slides.findIndex(function (s) { return s.id === slide; }) : slide;
    go(Math.max(0, si), step || 0, "jump");
  };
  // The plain hash for a state ("#s3-2"), for links from other pages or a guide.
  // Hand-written links can use the slide id instead ("#fps-3"), which survives
  // inserting slides before it.
  Talk.hashFor = function (slide, step) {
    var si = typeof slide === "string" ? Talk.slides.findIndex(function (s) { return s.id === slide; }) : slide;
    return "#s" + (si + 1) + "-" + (step || 0);
  };
  // Each note of a slide split into its parts: { step, say: [html], next, understand: [html] }.
  // Lines starting "Next:" bridge to the following slide; "Understand it:" starts
  // the depth block the presenter reads rather than recites.
  Talk.notes = function (slide) {
    var s = typeof slide === "number" ? Talk.slides[slide] : slide, out = [];
    s.querySelectorAll(".notes").forEach(function (n) { out.push(noteParts(n)); });
    return out;
  };
  // Opacity for a point at a given depth (from Talk.project): nearer is brighter.
  // The manim skill's talkcam.depth_alpha is the same function, so a Manim clip
  // and the live canvas shade a point cloud identically.
  Talk.depthAlpha = function (depth, o) {
    o = o || {};
    var a0 = o.a0 != null ? o.a0 : 0.7, k = o.k != null ? o.k : 1.2, lo = o.min != null ? o.min : 0.25, hi = o.max != null ? o.max : 1;
    return Math.max(lo, Math.min(hi, a0 - k * depth));
  };
  Talk.position = function () { return positionOf(Talk.cur, Talk.step); };
  Talk.total = function () { return totalAdvances(); };
  Talk.sequence = function () {
    var out = [];
    Talk.slides.forEach(function (s, i) {
      for (var k = 0; k <= stepsOf(i); k++) out.push({ slide: i, step: k, id: s.id, name: s.dataset.name || s.id });
    });
    return out;
  };

  // Resolves once nothing is moving: no CSS transition or animation running,
  // no Manim section playing, no slider demonstration, every hook settled.
  Talk.settled = function () {
    return new Promise(function (resolve) {
      var calm = 0;
      (function check() {
        var busy = sweeps.size > 0 ||
          clips.some(function (c) { return c.inst.playing >= 0; }) ||
          Object.keys(Talk.hooks).some(function (k) { var h = Talk.hooks[k]; return h.isSettled && h.isSettled() === false; }) ||
          (document.getAnimations && document.getAnimations().some(function (a) { return a.playState === "running"; }));
        calm = busy ? 0 : calm + 1;
        if (calm >= 3) resolve(); else requestAnimationFrame(check);
      })();
    });
  };

  // Demonstrate a slider once on entry: from -> pauseAt (hold) -> to, updating
  // the calculation through the input's normal "input" event. Any manual
  // touch takes over at once; navigation finishes it at its endpoint.
  Talk.sweep = function (input, o) {
    o = o || {};
    var from = o.from != null ? +o.from : +input.min, to = o.to != null ? +o.to : +input.max;
    var pauseAt = o.pauseAt != null ? +o.pauseAt : null;
    var dur = o.duration || 2600, hold = o.hold || 900;
    var set = function (v) { input.value = v; input.dispatchEvent(new Event("input", { bubbles: true })); };
    if (Talk.reducedMotion) { set(to); return { cancel: function () {} }; }
    var seg1 = pauseAt == null ? 1 : Math.abs(pauseAt - from) / (Math.abs(pauseAt - from) + Math.abs(to - pauseAt) || 1);
    var t0 = Talk.now(), raf = 0, done = false;
    var ease = function (u) { return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; };
    var sw = {
      cancel: function (finish) {
        if (done) return; done = true; cancelAnimationFrame(raf); sweeps.delete(sw);
        input.removeEventListener("pointerdown", takeover); input.removeEventListener("keydown", takeover);
        if (finish) set(to);
      }
    };
    var takeover = function () { sw.cancel(false); };
    input.addEventListener("pointerdown", takeover); input.addEventListener("keydown", takeover);
    sweeps.add(sw);
    (function frame() {
      var t = Talk.now() - t0, a1 = dur * seg1, v;
      if (pauseAt == null) v = from + (to - from) * ease(Math.min(1, t / dur));
      else if (t < a1) v = from + (pauseAt - from) * ease(t / a1);
      else if (t < a1 + hold) v = pauseAt;
      else v = pauseAt + (to - pauseAt) * ease(Math.min(1, (t - a1 - hold) / (dur - a1)));
      set(v);
      if (t >= dur + hold * (pauseAt == null ? 0 : 1)) { sw.cancel(false); set(to); return; }
      raf = requestAnimationFrame(frame);
    })();
    return sw;
  };

  // Parameter beats. Each step names target values for the slide's parameters
  // (a camera angle, a grid size, a highlighted index); draw(p, info) renders a
  // parameter set. Numbers animate from what is on screen, so an interrupted
  // move continues from where it stopped; other values switch when the move
  // starts. Arriving any other way (entering, reverse, jump, reduced motion)
  // draws the step's settled parameters directly. A beat may carry
  // demo: { key, seq: [..], duration } to sweep one parameter through a sequence
  // once after its move (navigation finishes it); it ends on the beat's value.
  // controls: [{ key, input }] binds range inputs both ways.
  // Beat options (none of them is a parameter):
  //   duration: ms for this move (spec.duration is the default)
  //   ease: "linear" for physical time, or a function of 0..1; the default eases in and out
  //   from: { .. }  rewind to these values first, then play the move from them
  //   idle: function (t, p) { return { key: value } }  keep the settled picture
  //         alive while the presenter talks. t is seconds, starting at 0, where it
  //         must return the settled values (use sin, not cos). A touch or the next
  //         advance stops it, and the move carries on from what is on screen.
  // draw(p, info): info.moving, info.u (0..1 through the move), info.label (alpha
  // for text that would blur if it moved: out during a move, back at the end),
  // info.prev (the previous step's settled parameters, for a ghost), info.idle (s).
  // controls, besides { key, input }:
  //   { key, drag: "x"|"y", per }  relative drag      { key, wheel: true, per }
  //   { key, at: function (x, y, p) { return value } }  grab: the value under the pointer, in stage px
  //   { key, pour: true, max }     a click adds one, holding adds faster and faster (after max it starts over)
  //   { sketch: "name" }           the presenter draws a line on the figure (the room's guess). It goes
  //                                to Talk.shared.name as [[x, y], ..] in stage px; Live.sketch draws it.
  //                                A new line replaces the old one and a click wipes it.
  // A control may carry share: "name" to keep its value for later slides (Talk.shared),
  // when: function (p, step) to be live on some steps only, and area: [x0, y0, x1, y1]
  // in stage px, so that two pictures on one canvas can each have their own.
  // Manual changes show in both windows (audience and presenter).
  Talk.beats = function (id, spec) {
    var beats = spec.beats && spec.beats.length ? spec.beats : [{}];
    var dur = spec.duration || 900, shown = null, step = 0, raf = 0, running = false, idling = 0, mv = null, dirty = null;
    var controls = spec.controls || [], grabs = [];
    var cubic = function (u) { return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
    var easing = function (e) { return typeof e === "function" ? e : e === "linear" ? function (u) { return u; } : cubic; };
    var meta = { demo: 1, cue: 1, duration: 1, ease: 1, from: 1, idle: 1 };
    function target(k) {
      var p = {}, b = (typeof spec.base === "function" ? spec.base() : spec.base) || {}, key;
      for (key in b) p[key] = b[key];
      for (var i = 0; i <= Math.min(k, beats.length - 1); i++) for (key in beats[i]) if (!meta[key]) p[key] = beats[i][key];
      return p;
    }
    function merge(a, b) { var p = {}, k; for (k in a) p[k] = a[k]; for (k in b || {}) p[k] = b[k]; return p; }
    function render(p) {
      shown = p;
      controls.forEach(function (c) { if (c.input && p[c.key] != null && document.activeElement !== c.input) c.input.value = p[c.key]; });
      var u = mv == null ? 1 : mv;
      spec.draw(p, {
        step: step, slide: document.getElementById(id), beat: beats[Math.min(step, beats.length - 1)],
        moving: mv != null, u: u, label: mv == null ? 1 : Math.max(0, 1 - u / .12, (u - .85) / .15), prev: target(Math.max(0, step - 1)), idle: idling
      });
    }
    function stop() { cancelAnimationFrame(raf); running = false; idling = 0; mv = null; }
    function tween(to, done, ms, ease) {
      var from = shown || to, t0 = Talk.now(), key, mid = {}, dur1 = ms || dur;
      for (key in to) mid[key] = (typeof to[key] === "number" && typeof from[key] === "number") ? from[key] : to[key];
      running = true;
      (function frame() {
        var u = Math.max(0, Math.min(1, (Talk.now() - t0) / dur1)), e = easing(ease)(u), p = {};
        for (key in to) p[key] = (typeof to[key] === "number" && typeof mid[key] === "number") ? mid[key] + (to[key] - mid[key]) * e : to[key];
        if (u < 1) { mv = u; render(p); raf = requestAnimationFrame(frame); }
        else if (done) { mv = 1; render(p); done(); }
        else { mv = null; running = false; render(p); idle(); }
      })();
    }
    function demo(d, settledP) {
      var seq = d.seq, n = seq.length, t0 = Talk.now(), dd = d.duration || 3000, live = true;
      var sw = { owner: id, cancel: function (finish) { if (!live) return; live = false; cancelAnimationFrame(raf); sweeps.delete(sw); running = false; mv = null; if (finish) render(settledP); } };
      sweeps.add(sw); running = true;
      controls.forEach(function (c) { if (c.key === d.key && c.input) c.input.addEventListener("pointerdown", function once() { c.input.removeEventListener("pointerdown", once); sw.cancel(false); }); });
      (function frame() {
        if (!live) return;
        var u = Math.max(0, Math.min(1, (Talk.now() - t0) / dd)), x = u * (n - 1), i = Math.min(n - 2, Math.floor(x)), f = easing(d.ease)(x - i), p = merge(shown);
        p[d.key] = seq[i] + (seq[i + 1] - seq[i]) * f;
        if (d.round) p[d.key] = Math.round(p[d.key]);
        mv = u; render(p);
        if (u < 1) raf = requestAnimationFrame(frame); else { sw.cancel(true); idle(); }
      })();
    }
    // The settled picture kept alive. It never counts as "moving": the step is
    // settled, the presenter can advance, and reduced motion and ?still show it at rest.
    function idle() {
      var fn = beats[Math.min(step, beats.length - 1)].idle;
      if (!fn || Talk.reducedMotion || Talk.still) return;
      var t0 = Talk.now(), rest = shown;
      (function frame() {
        idling = Math.max(1e-6, (Talk.now() - t0) / 1000);
        render(merge(rest, fn(idling, rest)));
        raf = requestAnimationFrame(frame);
      })();
    }
    function move(ctx) {
      stop(); step = ctx.step;
      var to = target(step), beat = beats[Math.min(step, beats.length - 1)];
      var animate = (ctx.dir === "forward" || ctx.dir === "replay") && !ctx.entering && !ctx.reduced;
      if (ctx.dir === "replay" && !beat.from) shown = target(Math.max(0, step - 1));
      if (!animate) { render(to); idle(); return; }
      var play = function () { tween(to, beat.demo ? function () { demo(beat.demo, to); } : null, beat.duration, beat.ease); };
      if (beat.from) tween(merge(to, beat.from), play, 420); else play();
    }
    function takeOver() { stop(); sweeps.forEach(function (sw) { if (sw.owner === id) sw.cancel(); }); }
    function mine() { return shown && Talk.slides[Talk.cur].id === id; }
    function setParam(key, v, c, quiet) {
      if (!mine()) return;
      if (c && c.min != null) v = Math.max(c.min, v);
      if (c && c.max != null) v = Math.min(c.max, v);
      var d = {}; d[key] = v; render(merge(shown, d));
      if (c && c.share) Talk.share(c.share, v);
      if (!quiet) tell();
    }
    function tell() {                              // one message a frame is plenty
      if (dirty) return;
      dirty = requestAnimationFrame(function () { dirty = null; if (mine()) post({ talk: "param", id: id, st: step, p: shown }); });
    }
    controls.forEach(function (c) {
      if (c.input) c.input.addEventListener("input", function (e) { if (e.isTrusted) takeOver(); setParam(c.key, +c.input.value, c, true); });
      if (!c.drag && !c.wheel && !c.at && !c.pour && !c.sketch) return;
      // Direct manipulation: drag (or scroll) on the picture itself. Manual
      // changes are temporary: the next advance animates on from here, and
      // reverse, jumps and reloads land on the step's settled picture.
      var target = c.el || document.querySelector("#" + id + " canvas") || document.getElementById(id);
      var spot = function (e) { var r = stage.getBoundingClientRect(), k = 1920 / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
      var inside = function (e) { var a = c.area, q = a && spot(e); return !a || (q[0] >= a[0] && q[0] <= a[2] && q[1] >= a[1] && q[1] <= a[3]); };
      var on = function (e) { return mine() && inside(e) && (!c.when || c.when(shown, step)); };
      var report = { area: c.area || [0, 0, 1920, 1080], sketch: c.sketch || "", wheel: !!(c.wheel && !c.drag && !c.at && !c.pour), uses: 0 };   // for check_talk.py
      grabs.push(report);
      target.addEventListener("pointerdown", function (e) { if (!report.wheel && on(e)) report.uses++; });
      var hand = c.sketch ? "crosshair" : c.pour ? "pointer" : "grab";
      target.style.touchAction = "none"; target.style.cursor = c.area ? "" : hand;
      var last = null, pouring = 0;
      if (c.area) target.addEventListener("pointermove", function (e) {   // the cursor says which part can be handled now
        if (!e.buttons && (on(e) || target._over === c)) { target._over = on(e) ? c : null; target.style.cursor = target._over ? hand : ""; }
      });
      if (c.sketch) {
        var line = null, due = 0;
        var send = function () { if (!due) due = requestAnimationFrame(function () { due = 0; Talk.share(c.sketch, (line || Talk.shared[c.sketch] || []).slice()); }); };
        target.addEventListener("pointerdown", function (e) {
          if (!on(e)) return;
          takeOver(); tell(); target.setPointerCapture(e.pointerId); line = [spot(e)]; send();
        });
        target.addEventListener("pointermove", function (e) {
          if (!line) return;
          var q = spot(e), z = line[line.length - 1], a = c.area || [0, 0, 1920, 1080];
          q = [Math.round(Math.max(a[0], Math.min(a[2], q[0]))), Math.round(Math.max(a[1], Math.min(a[3], q[1])))];
          if (Math.hypot(q[0] - z[0], q[1] - z[1]) >= 5) { line.push(q); send(); }
        });
        var lift = function () {
          if (!line) return;
          cancelAnimationFrame(due); due = 0;
          var done = line.length > 2 ? line : []; line = null; Talk.share(c.sketch, done);
        };
        ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (n) { target.addEventListener(n, lift); });
      }
      if (c.at) {
        target.addEventListener("pointerdown", function (e) {
          if (!on(e)) return;
          takeOver(); last = 1; target.setPointerCapture(e.pointerId); target.style.cursor = "grabbing";
          var q = spot(e); setParam(c.key, c.at(q[0], q[1], shown), c);
        });
        target.addEventListener("pointermove", function (e) { if (last) { var q = spot(e); setParam(c.key, c.at(q[0], q[1], shown), c); } });
      }
      if (c.drag) {
        target.addEventListener("pointerdown", function (e) {
          if (!on(e)) return;
          takeOver(); tell(); last = [e.clientX, e.clientY]; target.setPointerCapture(e.pointerId); target.style.cursor = "grabbing";
        });
        target.addEventListener("pointermove", function (e) {
          if (!last) return;
          var k = 1920 / stage.getBoundingClientRect().width;     // screen px -> stage px
          var d = (c.drag === "y" ? e.clientY - last[1] : e.clientX - last[0]) * k;
          last = [e.clientX, e.clientY];
          setParam(c.key, shown[c.key] + d * (c.per || 0.01), c);
        });
      }
      if (c.pour) target.addEventListener("pointerdown", function (e) {
        if (!on(e)) return;
        takeOver(); target.setPointerCapture(e.pointerId);
        var t0 = performance.now(), n0 = Math.floor(shown[c.key]) + 1;
        if (n0 > c.max) n0 = 1;                          // all in: start over
        setParam(c.key, n0, c);
        (function more() {
          var t = Math.max(0, (performance.now() - t0) / 1000 - .35);       // a click stays one
          if (t > 0) setParam(c.key, Math.floor(n0 + 5 * t + 18 * t * t * t), c);
          pouring = requestAnimationFrame(more);
        })();
      });
      var end = function () { last = null; cancelAnimationFrame(pouring); target.style.cursor = c.area ? "" : hand; };
      target.addEventListener("pointerup", end); target.addEventListener("pointercancel", end); target.addEventListener("lostpointercapture", end);
      if (c.wheel) target.addEventListener("wheel", function (e) {
        if (!on(e)) return;
        e.preventDefault(); takeOver(); setParam(c.key, shown[c.key] * Math.exp(-e.deltaY * (c.per || 0.001)), c);
      }, { passive: false });
    });
    Talk.on(function (ev) { if (ev.how === "share" && mine() && !running) render(shown); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (shown) render(shown); });
    Talk.define(id, { steps: beats.length - 1, enter: move, update: move, leave: stop,
      idles: beats.map(function (b, i) { return b.idle ? i : -1; }).filter(function (i) { return i >= 0; }),
      grabs: grabs,
      param: function (p) { takeOver(); render(merge(shown, p)); },
      isSettled: function () { return !running; } });
    return { redraw: function () { if (shown) render(shown); }, params: function () { return shown; }, target: target };
  };

  // Project a z-up world point for a camera {yaw, pitch, dist, scale, cx, cy}.
  // Returns [x, y, depth] in stage pixels; draw far points first (sort by depth, descending).
  Talk.project = function (pt, cam) {
    var cy = Math.cos(cam.yaw || 0), sy = Math.sin(cam.yaw || 0), cp = Math.cos(cam.pitch || 0), sp = Math.sin(cam.pitch || 0);
    var x = pt[0] * cy - pt[1] * sy, y = pt[0] * sy + pt[1] * cy, z = pt[2];
    var depth = y * cp + z * sp, up = z * cp - y * sp, dist = cam.dist || 6, f = dist / (dist + depth);
    return [(cam.cx || 960) + (cam.scale || 300) * f * x, (cam.cy || 540) - (cam.scale || 300) * f * up, depth];
  };

  /* -------------------------------------------------------------- setup */

  function init() {
    stage = document.getElementById("stage");
    Talk.slides = Array.prototype.slice.call(stage.querySelectorAll(":scope > section.slide"));
    Talk.slides.forEach(function (s, i) {
      if (!s.id) s.id = slug(s.dataset.name || "slide-" + (i + 1));
      s.setAttribute("aria-label", s.dataset.name || s.id);
    });
    renderTex(document);
    if (window.ManimSteps) {
      Talk.slides.forEach(function (s) {
        s.querySelectorAll("[data-manim-clip]").forEach(function (el) {
          clips.push({ slide: s, el: el, inst: ManimSteps.mount(el), from: +(el.dataset.stepsFrom || 1) });
        });
      });
    }
    buildChrome();
    window.addEventListener("resize", fit); fit();
    document.addEventListener("keydown", onKey);
    window.addEventListener("message", onMessage);
    var bright = params.has("bright");
    try { bright = bright || sessionStorage.getItem("talk-bright") === "1"; } catch (e) {}
    if (bright) document.body.classList.add("bright");
    if (isPresenter && window.opener) { peers.push(window.opener); post({ talk: "hello" }); }
    window.addEventListener("hashchange", function () { var h = parseHash(); if (h) go(h[0], h[1], "jump"); });
    var h = parseHash() || [0, 0];
    Talk.slides.forEach(function (s, i) { s.classList.add(i < h[0] ? "before" : i > h[0] ? "after" : "current"); });
    Talk.ready = true;
    go(h[0], h[1], "jump", { initial: true });
  }

  function renderTex(root) {
    if (!window.katex) return;
    var macros = {
      "\\warm": "\\htmlClass{term-warm}{#1}", "\\cool": "\\htmlClass{term-cool}{#1}",
      "\\green": "\\htmlClass{term-green}{#1}", "\\rose": "\\htmlClass{term-rose}{#1}",
      "\\violet": "\\htmlClass{term-violet}{#1}", "\\muted": "\\htmlClass{term-muted}{#1}",
      "\\live": "\\htmlClass{live live-#1}{#2}"
    };
    root.querySelectorAll("[data-tex]").forEach(function (el) {
      try {
        katex.render(el.getAttribute("data-tex"), el, {
          displayMode: !el.hasAttribute("data-inline"), throwOnError: true, macros: Object.assign({}, macros),
          trust: function (c) { return c.command === "\\htmlClass"; }, strict: "ignore", output: "htmlAndMathml"
        });
      } catch (e) {
        el.textContent = el.getAttribute("data-tex");
        el.style.color = "#ff6b6b";
        console.error("KaTeX error in", el, e.message);
      }
    });
  }

  function buildChrome() {
    scrubber = el("div", { id: "scrubber", role: "slider", tabindex: "0", "aria-label": "Talk position",
      "aria-valuemin": "0" }, stage);
    fill = el("div", { "class": "fill" }, scrubber);
    blank = el("div", { id: "blank" }, stage);
    overlay = el("div", { id: "notes-overlay", "aria-hidden": "true" }, stage);
    buildBoard();
    live = el("div", { "class": "sr-only", "aria-live": "polite" }, document.body);
    var dragging = false;
    var seek = function (e) {
      var r = scrubber.getBoundingClientRect();
      var f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      var p = positionToState(Math.round(f * totalAdvances()));
      go(p[0], p[1], "jump");
    };
    scrubber.addEventListener("pointerdown", function (e) { dragging = true; scrubber.setPointerCapture(e.pointerId); seek(e); });
    scrubber.addEventListener("pointermove", function (e) { if (dragging) seek(e); });
    scrubber.addEventListener("pointerup", function () { dragging = false; });
    if (isPresenter) {
      document.body.classList.add("presenter");
      panel = el("div", { id: "presenter-panel" }, document.body);
      setInterval(updatePanel, 1000);
    }
  }

  /* ----------------------------------------------------- drawing board */

  // One board for the whole talk, over the stage. It lives in stage px, so the
  // audience and presenter windows show the same ink whatever their size. The
  // writing stays through every toggle and slide change until the page reloads.
  function buildBoard() {
    board = el("div", { id: "drawing-board", role: "img", "aria-label": "Drawing board. W switches white and black, B returns to the slide.", "aria-hidden": "true" }, stage);
    var canvas = el("canvas", {}, board);
    var at = function (e) {
      var r = canvas.getBoundingClientRect();
      return [Math.round((e.clientX - r.left) / r.width * 1920), Math.round((e.clientY - r.top) / r.height * 1080)];
    };
    var id = null;
    canvas.addEventListener("pointerdown", function (e) {
      if (!boardOn || id !== null || e.button !== 0) return;
      e.preventDefault(); id = e.pointerId; canvas.setPointerCapture(id);
      inkPoint(at(e), true);
    });
    canvas.addEventListener("pointermove", function (e) {
      if (e.pointerId !== id) return;
      (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(function (c) { inkPoint(at(c), false); });
    });
    var end = function (e) { if (e.pointerId === id) { id = null; stroke = null; } };
    canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);
    canvas.addEventListener("lostpointercapture", end);
  }
  function inkPoint(p, starts, remote) {
    if (starts || !stroke) { stroke = []; strokes.push(stroke); starts = true; }
    var last = stroke[stroke.length - 1];
    if (last && last[0] === p[0] && last[1] === p[1]) return;
    stroke.push(p); inkSegment(last || p, p);
    if (!remote) post({ talk: "ink", p: p, starts: starts });
  }
  function inkSegment(a, b) {
    var c = board.firstChild;
    if (!ink) {                                    // sized on first use only: setting a canvas's size clears it
      c.width = 3840; c.height = 2160;
      ink = c.getContext("2d"); ink.scale(2, 2);
      ink.strokeStyle = ink.fillStyle = "#fff"; ink.lineWidth = 5; ink.lineCap = "round";
    }
    ink.beginPath();
    if (a === b) { ink.arc(a[0], a[1], 2.5, 0, 2 * Math.PI); ink.fill(); return; }   // a tap: a zero-length line paints nothing
    ink.moveTo(a[0], a[1]); ink.lineTo(b[0], b[1]); ink.stroke();
  }
  function setBoard(on, white, tell) {
    boardOn = on; boardWhite = white; stroke = null;
    board.classList.toggle("on", on); board.classList.toggle("white", white);
    document.body.classList.toggle("board-on", on); document.body.classList.toggle("board-white", on && white);
    board.setAttribute("aria-hidden", on ? "false" : "true");
    live.textContent = on ? "Drawing board" : (Talk.slides[Talk.cur].dataset.name || Talk.slides[Talk.cur].id);
    if (tell) post({ talk: "board", on: on, white: white });
  }
  function boardKey(e) {                             // the slide is hidden, so nothing else may move it
    var k = e.key.toLowerCase();
    e.preventDefault();
    if (e.repeat) return;
    if (k === "b") setBoard(false, boardWhite, true);
    else if (k === "w") setBoard(true, !boardWhite, true);
  }

  function fit() {
    var box = (isPresenter || inPage) ? { w: innerWidth * 0.66, h: innerHeight } : { w: innerWidth, h: innerHeight };
    var s = Math.min(box.w / 1920, box.h / 1080);
    stage.style.transform = "scale(" + s + ")";
    stage.style.left = Math.round((box.w - 1920 * s) / 2) + "px";
    stage.style.top = Math.round((box.h - 1080 * s) / 2) + "px";
  }

  /* --------------------------------------------------------- navigation */

  function stepsOf(i) {
    var s = Talk.slides[i];
    if (s._steps != null) return s._steps;
    var n = 0;
    s.querySelectorAll("[data-step],[data-exit],[data-dim-at]").forEach(function (e) {
      ["step", "exit", "dimAt"].forEach(function (k) { if (e.dataset[k]) n = Math.max(n, +e.dataset[k]); });
    });
    clips.forEach(function (c) { if (c.slide === s) n = Math.max(n, c.from + c.inst.steps - 1); });
    var h = Talk.hooks[s.id];
    if (h && h.steps) n = Math.max(n, h.steps);
    return (s._steps = n);
  }
  function totalAdvances() {
    var t = 0;
    for (var i = 0; i < Talk.slides.length; i++) t += stepsOf(i) + 1;
    return t - 1;
  }
  function positionOf(si, st) {
    var p = 0;
    for (var i = 0; i < si; i++) p += stepsOf(i) + 1;
    return p + st;
  }
  function positionToState(p) {
    for (var i = 0; i < Talk.slides.length; i++) {
      var n = stepsOf(i) + 1;
      if (p < n) return [i, p];
      p -= n;
    }
    var last = Talk.slides.length - 1;
    return [last, stepsOf(last)];
  }

  function go(si, st, how, opt) {
    opt = opt || {};
    si = Math.max(0, Math.min(Talk.slides.length - 1, si | 0));
    st = Math.max(0, Math.min(stepsOf(si), st | 0));
    if (!opt.initial) {                                    // the clock starts on the first advance
      var now = Date.now();
      if (startedAt === null) { startedAt = now; enteredAt = now; }
      else if (si !== Talk.cur) { spent[Talk.cur] = (spent[Talk.cur] || 0) + (now - enteredAt) / 1000; enteredAt = now; }
      furthest = Math.max(furthest, si);
    }
    if (speed === 0) Talk.speed(slow ? .25 : 1, opt.remote);  // advancing thaws a frozen move
    sweeps.forEach(function (sw) { sw.cancel(true); });   // navigation finishes demonstrations
    var prevSlide = Talk.cur, prevStep = Talk.step, entering = opt.initial || si !== prevSlide;
    var reduced = Talk.reducedMotion;

    if (entering && !opt.initial) {
      var oldHook = Talk.hooks[Talk.slides[prevSlide].id];
      if (oldHook && oldHook.leave) oldHook.leave({ slide: Talk.slides[prevSlide], dir: how, reduced: reduced });
      clips.forEach(function (c) { if (c.slide === Talk.slides[prevSlide]) c.inst.stop(); });
    }
    var s = Talk.slides[si];
    var instant = how === "jump" || entering || reduced;
    if (instant) s.classList.add("no-anim");
    applyFragments(s, st, how);
    applyClips(s, st, how, entering);
    if (instant) { void s.offsetWidth; s.classList.remove("no-anim"); }

    if (entering) {
      Talk.slides.forEach(function (x, i) {
        x.classList.toggle("current", i === si);
        x.classList.toggle("before", i < si);
        x.classList.toggle("after", i > si);
        if (i === si) { x.removeAttribute("aria-hidden"); x.inert = false; }
        else { x.setAttribute("aria-hidden", "true"); x.inert = true; }
      });
      if (how === "jump" || reduced) {
        stage.classList.add("no-anim"); void stage.offsetWidth; stage.classList.remove("no-anim");
      }
      live.textContent = s.dataset.name || s.id;
    }
    Talk.cur = si; Talk.step = st;
    var hook = Talk.hooks[s.id];
    var ctx = { slide: s, step: st, prev: entering ? null : prevStep, dir: how, reduced: reduced, entering: entering };
    if (hook) {
      if (entering && hook.enter) hook.enter(ctx);
      else if (hook.update) hook.update(ctx);
    }
    sync();
    if (speed !== 1) requestAnimationFrame(pace);
    if (!opt.remote && !opt.initial) post({ talk: "go", si: si, st: st, how: how });
    listeners.forEach(function (fn) { fn({ slide: si, step: st, how: how }); });
  }

  function applyFragments(s, st, how) {
    s.querySelectorAll("[data-step]").forEach(function (e) {
      var on = st >= +e.dataset.step;
      if (how === "replay" && +e.dataset.step === st) {
        e.classList.add("no-anim"); e.classList.remove("shown"); void e.offsetWidth; e.classList.remove("no-anim");
      }
      e.classList.toggle("shown", on);
    });
    s.querySelectorAll("[data-exit]").forEach(function (e) { e.classList.toggle("exited", st >= +e.dataset.exit); });
    s.querySelectorAll("[data-dim-at]").forEach(function (e) { e.classList.toggle("dimmed", st >= +e.dataset.dimAt); });
  }

  function applyClips(s, st, how, entering) {
    clips.forEach(function (c) {
      if (c.slide !== s) return;
      var clip = c.inst;
      var want = Math.max(0, Math.min(clip.steps, st - c.from + 1));
      var shown = clip.playing >= 0 ? clip.playing + 1 : clip.state;   // where the clip is heading
      if (how === "replay") {
        if (want > 0 && want === shown && st - c.from + 1 === want) clip.replay();
        return;
      }
      if (!entering && how === "forward" && want === shown + 1) clip.forward();
      else if (want !== shown || clip.playing >= 0) clip.show(want);
    });
  }

  /* -------------------------------------------------------------- input */

  function onKey(e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    var inRange = tag === "INPUT" && t.type === "range";
    if ((tag === "INPUT" && !inRange) || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
    var k = e.key;
    if (boardOn) { boardKey(e); return; }
    if (contents && contents.classList.contains("on")) { contentsKey(e); return; }
    // A focused slider keeps its arrow keys; clickers send PageUp/PageDown.
    if (inRange && (k === "ArrowLeft" || k === "ArrowRight" || k === "ArrowUp" || k === "ArrowDown" || k === "Home" || k === "End")) return;
    if (k === "ArrowRight" || k === " " || k === "PageDown" || k === "Enter" || k === "l" || k === "L") { e.preventDefault(); Talk.next(); }
    else if (k === "ArrowLeft" || k === "PageUp" || k === "Backspace" || k === "k" || k === "K") { e.preventDefault(); Talk.prev(); }
    else if (k === "Home") { e.preventDefault(); go(0, 0, "jump"); }
    else if (k === "End") { e.preventDefault(); var l = Talk.slides.length - 1; go(l, stepsOf(l), "jump"); }
    else if (k === "r" || k === "R") Talk.replay();
    else if (k === "s" || k === "S") { if (!e.repeat) Talk.speed(slow ? 1 : .25); }
    else if (k === "p" || k === "P") { if (!e.repeat) Talk.speed(speed === 0 ? (slow ? .25 : 1) : 0); }
    else if (k === "n" || k === "N") { if (e.shiftKey) toggleOverlay(); else openPresenter(); }
    else if (k === "b" || k === "B") { e.preventDefault(); if (!e.repeat) setBoard(true, boardWhite, true); }
    else if (k === ".") { blank.classList.toggle("on"); post({ talk: "blank", on: blank.classList.contains("on") }); }
    else if (k === "t" || k === "T") openContents();
    else if (k === "c" || k === "C") setBright(!document.body.classList.contains("bright"), true);
    else if (k === "f" || k === "F") {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {});
    }
  }

  // After a pointer drag on a slider, return the keyboard to navigation.
  document.addEventListener("pointerup", function (e) {
    var t = e.target;
    if (t && t.tagName === "INPUT" && t.type === "range") setTimeout(function () { t.blur(); }, 0);
  });

  // A slider moved by hand moves in the other window too.
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!e.isTrusted || !stage || !t || t.tagName !== "INPUT" || !stage.contains(t)) return;
    post({ talk: "input", i: Array.prototype.indexOf.call(stage.querySelectorAll("input"), t), value: t.value });
  });

  /* ------------------------------------------------ presenter / overlay */

  function openPresenter() {
    if (isPresenter) return;
    if (inPage) { setInPage(false); return; }          // N again hides the in-page notes
    var w = null;
    try { w = window.open(location.pathname + "?presenter" + location.hash, "talk-presenter", "width=1500,height=860"); }
    catch (e) { w = null; }
    if (w && !w.closed) {
      if (peers.indexOf(w) < 0) peers.push(w);
      try { w.focus(); } catch (e) {}
      setTimeout(function () { try { if (w.closed && !inPage && !peers.some(function (p) { return p && !p.closed; })) inPageFallback(); } catch (e) {} }, 600);
      return;
    }
    inPageFallback();
  }
  function inPageFallback() {
    setInPage(true);
    toast("A second window can't open here, so your notes are beside the slide. Press N again to hide them.");
  }
  function setInPage(on) {
    inPage = on;
    document.body.classList.toggle("presenter", on);
    if (on && !panel) panel = el("div", { id: "presenter-panel" }, document.body);
    clearInterval(panelTimer);
    panelTimer = on ? setInterval(updatePanel, 1000) : null;
    fit(); updatePanel();
  }
  function toast(text) {
    if (!toastEl) toastEl = el("div", { id: "talk-toast", role: "status" }, document.body);
    toastEl.textContent = text;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 6000);
  }
  function post(msg) {
    peers = peers.filter(function (w) { return w && !w.closed; });
    peers.forEach(function (w) { try { w.postMessage(msg, "*"); } catch (e) {} });
  }
  function onMessage(e) {
    var m = e.data;
    if (!m || !m.talk) return;
    if (peers.indexOf(e.source) < 0 && e.source) peers.push(e.source);
    if (m.talk === "hello") {
      post({ talk: "go", si: Talk.cur, st: Talk.step, how: "jump" });
      if (boardOn || strokes.length) post({ talk: "board", on: boardOn, white: boardWhite, strokes: strokes });
      Object.keys(Talk.shared).forEach(function (k) { post({ talk: "share", key: k, value: Talk.shared[k] }); });
      if (slow || speed === 0) post({ talk: "speed", v: speed });
    }
    else if (m.talk === "go") go(m.si, m.st, m.how === "replay" || m.how === "forward" || m.how === "back" ? m.how : "jump", { remote: true });
    else if (m.talk === "blank") blank.classList.toggle("on", !!m.on);
    else if (m.talk === "board") {
      if (m.strokes && !strokes.length) m.strokes.forEach(function (s) { s.forEach(function (p, i) { inkPoint(p, i === 0, true); }); });
      setBoard(!!m.on, !!m.white, false);
    }
    else if (m.talk === "ink") inkPoint(m.p, m.starts, true);
    else if (m.talk === "bright") setBright(!!m.on, false);
    else if (m.talk === "speed") Talk.speed(m.v, true);
    else if (m.talk === "share") Talk.share(m.key, m.value, true);
    else if (m.talk === "param") {                      // the other window grabbed the figure
      var h = Talk.hooks[m.id];
      if (h && h.param && Talk.slides[Talk.cur].id === m.id && Talk.step === m.st) h.param(m.p);   // a late one must not stop the next move
    }
    else if (m.talk === "input") {                      // ... or moved a slider
      var box = stage.querySelectorAll("input")[m.i];
      if (box) { box.value = m.value; box.dispatchEvent(new Event("input", { bubbles: true })); }
    }
  }
  // Bright-room mode: a washed-out projector lifts the black level and greys out
  // muted labels, rules and dimmed items. Raise their contrast for the whole stage.
  function setBright(on, tell) {
    document.body.classList.toggle("bright", on);
    if (tell) post({ talk: "bright", on: on });
    try { sessionStorage.setItem("talk-bright", on ? "1" : ""); } catch (e) {}
  }
  // Contents: every slide by name, grouped under the data-module of the slide
  // that starts each group. For long lectures; it never shows counts.
  function openContents() {
    if (!contents) {
      contents = el("div", { id: "contents", role: "dialog", "aria-label": "Contents" }, stage);
    }
    var html = "", mod;
    Talk.slides.forEach(function (s, i) {
      var m = s.dataset.module || mod || "";
      if (i === 0 || m !== mod) { html += (i ? "</ol></div>" : "") + '<div class="grp">' + (m ? "<h3>" + m + "</h3>" : "") + "<ol>"; mod = m; }
      html += '<li><button data-i="' + i + '"' + (i === Talk.cur ? ' class="here" aria-current="true"' : "") + '>' + (s.dataset.name || s.id) + "</button></li>";
    });
    contents.innerHTML = html + "</ol></div>";
    contents.querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { closeContents(); go(+b.dataset.i, 0, "jump"); };
    });
    contents.classList.add("on");
    var here = contents.querySelector(".here") || contents.querySelector("button");
    if (here) { here.focus(); here.scrollIntoView({ block: "center" }); }
  }
  function closeContents() { if (contents) contents.classList.remove("on"); if (document.activeElement) document.activeElement.blur(); }
  function contentsKey(e) {
    var bs = [].slice.call(contents.querySelectorAll("button")), i = bs.indexOf(document.activeElement);
    if (e.key === "Escape" || e.key === "t" || e.key === "T") { e.preventDefault(); closeContents(); }
    else if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); (bs[Math.min(bs.length - 1, i + 1)] || bs[0]).focus(); }
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); (bs[Math.max(0, i - 1)] || bs[0]).focus(); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (bs[i]) bs[i].click(); }
  }
  function toggleOverlay() { overlay.classList.toggle("on"); updateOverlay(); }
  function noteParts(n) {
    var p = { step: n.dataset.step != null ? +n.dataset.step : 0, say: [], next: "", understand: [] }, deep = false;
    n.innerHTML.replace(/<br\s*\/?>/gi, "\n").split("\n").forEach(function (l) {
      var m; l = l.trim();
      if (!l) return;
      if ((m = /^next:\s*/i.exec(l))) { p.next = l.slice(m[0].length); deep = false; }
      else if ((m = /^understand it:\s*/i.exec(l))) { deep = true; if (l.length > m[0].length) p.understand.push(l.slice(m[0].length)); }
      else if (deep) p.understand.push(l);
      else p.say.push(l.replace(/^say:\s*/i, ""));
    });
    return p;
  }
  // Delivery cues in parentheses, e.g. (pause), stand out from the words to say.
  function cues(h) {
    return h.split(/(<[^>]*>)/).map(function (seg, i) {
      return i % 2 ? seg : seg.replace(/\(([^()]{1,80})\)/g, '<span class="cue">($1)</span>');
    }).join("");
  }
  function noteHtml(p, now) {
    return '<div class="note' + (now ? " now" : "") + '">' +
      p.say.map(function (l) { return '<p class="say">' + cues(l) + "</p>"; }).join("") +
      (p.next ? '<p class="bridge">→ ' + p.next + "</p>" : "") +
      (p.understand.length ? '<div class="deep"><span class="tag">understand it</span>' +
        p.understand.map(function (l) { return "<p>" + l + "</p>"; }).join("") + "</div>" : "") + "</div>";
  }
  function notesHtml(s, st) {
    var out = "";
    s.querySelectorAll(".notes").forEach(function (n) {
      var p = noteParts(n);
      if (p.step <= st) out += noteHtml(p, p.step === st);
    });
    return out || '<div class="note muted">No notes for this slide.</div>';
  }
  function updateOverlay() {
    if (overlay.classList.contains("on")) overlay.innerHTML = notesHtml(Talk.slides[Talk.cur], Talk.step);
  }
  function describeNext() {
    var n = stepsOf(Talk.cur);
    if (Talk.step < n) return "Next: step " + (Talk.step + 1) + " of " + n + " on this slide";
    var nx = Talk.slides[Talk.cur + 1];
    return nx ? "Next: " + (nx.dataset.name || nx.id) : "End of talk";
  }
  function clock(sec) {
    sec = Math.max(0, Math.round(sec));
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }
  function budgetOf(i) { var m = parseFloat(Talk.slides[i].dataset.minutes); return m > 0 ? m * 60 : 0; }
  // Slide clock against data-minutes, and where the talk stands against the
  // plan: the planned time at the furthest slide reached, plus the time spent
  // there up to its budget. Going back to an earlier slide doesn't rewind the plan.
  function budgetHtml() {
    var start = [], total = 0, i;
    for (i = 0; i < Talk.slides.length; i++) { start.push(total); total += budgetOf(i); }
    if (!total) return "";
    var now = Date.now(), running = startedAt !== null;
    var visit = running ? (now - enteredAt) / 1000 : 0, el = running ? (now - startedAt) / 1000 : 0;
    var here = (spent[Talk.cur] || 0) + visit, b = budgetOf(Talk.cur), html = "";
    if (b) html += '<div class="slide-clock' + (here > b ? " over" : "") + '">' + clock(here) + " of " + clock(b) + " on this slide" +
      '<span class="bar"><span style="width:' + Math.min(100, 100 * here / b).toFixed(1) + '%"></span></span></div>';
    else html += '<div class="slide-clock none">no budget for this slide</div>';
    var atF = (spent[furthest] || 0) + (Talk.cur === furthest ? visit : 0);
    var d = el - (start[furthest] + Math.min(atF, budgetOf(furthest)));
    html += '<div class="schedule' + (d > 60 ? " behind" : "") + '">' +
      (Math.abs(d) < 15 ? "on plan" : clock(Math.abs(d)) + (d > 0 ? " behind" : " ahead")) + " · planned " + clock(total) + "</div>";
    return html;
  }
  function updatePanel() {
    if (!panel || !(isPresenter || inPage)) return;
    if (!panel.querySelector(".timer")) panel.innerHTML = '<div class="head"><div class="timer"></div><div class="budget"></div>' +
      '<div class="where"></div><div class="next"></div></div><div class="notes-now"></div><div class="keys"></div>';
    panel.querySelector(".timer").textContent = clock(startedAt ? (Date.now() - startedAt) / 1000 : 0);
    panel.querySelector(".budget").innerHTML = budgetHtml();
    var key = Talk.cur + "/" + Talk.step + "/" + inPage;
    if (key === panelState) return;                      // notes change only on navigation
    panelState = key;
    var s = Talk.slides[Talk.cur];
    panel.querySelector(".where").textContent = (s.dataset.name || s.id) + " - step " + Talk.step + " of " + stepsOf(Talk.cur);
    panel.querySelector(".next").textContent = describeNext();
    panel.querySelector(".notes-now").innerHTML = notesHtml(s, Talk.step);
    var now = panel.querySelector(".note.now"), head = panel.querySelector(".head").offsetHeight;
    if (now && now.offsetTop + now.offsetHeight > panel.scrollTop + panel.clientHeight)   // keep the current note in view,
      panel.scrollTop = Math.min(now.offsetTop + now.offsetHeight - panel.clientHeight + 24, now.offsetTop - head - 8);  // its start first
    panel.querySelector(".keys").textContent = "Right/Space/L advance, Left/K reverse, R replay, S slow motion, P freeze, B board (W white), . blank, C bright room, T contents, Home/End. " +
      (inPage ? "Press N to hide these notes." : "This window drives the audience view.");
  }

  function sync() {
    var p = positionOf(Talk.cur, Talk.step), t = totalAdvances();
    fill.style.width = (t ? 100 * p / t : 100) + "%";
    scrubber.setAttribute("aria-valuemax", String(t));
    scrubber.setAttribute("aria-valuenow", String(p));
    var s = Talk.slides[Talk.cur];
    scrubber.setAttribute("aria-valuetext", (s.dataset.name || s.id) + ", step " + Talk.step);
    var hash = Talk.hashFor(Talk.cur, Talk.step);
    if (location.hash !== hash) {
      try { history.replaceState(null, "", location.pathname + location.search + hash); } catch (e) {}
    }
    updateOverlay(); updatePanel();
  }

  // #s3-2 / #s3 (slide 3, step 2 / 0), #<slide-id> / #<slide-id>-2, and the old #/3/2.
  function parseHash() {
    var h = location.hash.replace(/^#/, ""), m, i;
    try { h = decodeURIComponent(h); } catch (e) {}
    if (!h) return null;
    if ((m = /^\/(\d+)\/(\d+)$/.exec(h)) || (m = /^s(\d+)(?:-(\d+))?$/i.exec(h))) return [+m[1] - 1, +(m[2] || 0)];
    var byId = function (id) { return Talk.slides.findIndex(function (s) { return s.id === id; }); };
    if ((i = byId(h)) >= 0) return [i, 0];
    if ((m = /^(.+)-(\d+)$/.exec(h)) && (i = byId(m[1])) >= 0) return [i, +m[2]];
    return null;
  }

  /* ------------------------------------------------------------- helpers */

  function el(tag, attrs, parent) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else setTimeout(init, 0);
})();
