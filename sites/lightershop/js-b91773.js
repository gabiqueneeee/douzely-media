/* common.js */
/* common.js: small helpers used on every page. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {};
  LS.esc = function (s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* The address is put together here so that robots do not collect it from the page. */
  function address() { return ['gleplingard' + 'quenette', ['gmail', 'com'].join('.')].join('@'); }
  LS.mailLink = function (subject, body) { return 'mailto:' + address() + '?subject=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body) : ''); };
  LS.copy = function (text, done) {
    function old() { var t = document.createElement('textarea'), ok = false; t.value = text; t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (e) { ok = false; } document.body.removeChild(t); done(ok); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, old); else old();
  };
  /* <div class="mail" data-subject="..."> gets one mail button and one copy button. LS.mailBody may add a text. */
  LS.contact = function (box) {
    box.innerHTML = '<a class="btn main" href="#contact">' + LS.esc(box.getAttribute('data-button') || 'Email Gabriel') + '</a><button class="btn" type="button">Copy address</button><output></output>';
    var a = box.querySelector('a'), out = box.querySelector('output');
    function set() { a.href = LS.mailLink(box.getAttribute('data-subject') || 'LighterShop', LS.mailBody && box.hasAttribute('data-list') ? LS.mailBody() : ''); }
    ['pointerdown', 'focus', 'click'].forEach(function (n) { a.addEventListener(n, set); });
    box.querySelector('button').addEventListener('click', function () { LS.copy(address(), function (ok) { out.textContent = (ok ? 'Copied: ' : 'Copy this address: ') + address(); }); });
  };
  LS.save = function (name, type, text) { /* a real file, made in the browser */
    var a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type: type }));
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  };
  document.addEventListener('DOMContentLoaded', function () { [].forEach.call(document.querySelectorAll('.mail'), LS.contact); });
})();
;
/* scale.js */
/* scale.js: the balloon scale.
   A balloon carries a dial. A spring hangs from it, then a shop, then one box per item.
   Every box pulls. The spring stretches in proportion to the weight (Hooke's law), so the
   needle and the height of the shop always tell the same number. Take a box off and it falls
   to the ground; the shop comes up.

   var s = LS.Scale(element, { tap: function (id) {}, words: function (box) { return 'label for screen readers'; } });
   s.show({ boxes: [{ id, label, value, weight, off, ghost }], weight: 120, full: 250, unit: 'US$', sign: 'Sample' });

   Nothing moves by itself: the drawing loop stops as soon as everything hangs still. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {};
  var NS = 'http://www.w3.org/2000/svg';
  var calmQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  LS.calm = function () { return !!(LS.forceCalm || calmQuery.matches); };

  var INK = '#14304a', ROPE = '#8fb9d3', PALE = '#dceef9', STRIPE = '#a5d0e8', CORAL = '#ff6a55';

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name), k;
    for (k in attrs) if (attrs[k] !== null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A round number just above v, so that the dial has clean marks: 214 becomes 250. */
  LS.roundUp = function (v) {
    if (!(v > 0)) return 10;
    var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10], i;
    for (i = 0; i < steps.length; i++) if (steps[i] * p >= v * 1.04) return steps[i] * p;
    return 15 * p;
  };

  /* The small shop, drawn around x = 0, hook at y = 0. beam is the length of the bar the boxes hang from. */
  function drawShop(g, w, h, beam, small) {
    var line = small ? 1.3 : 1.8, i, n = small ? 6 : 8, top = -0.39 * w, step = 0.78 * w / n, lowTop = -0.47 * w, low = 0.94 * w / n;
    var y1 = 0.34 * h, y2 = 0.56 * h, base = h - (small ? 3 : 6), d;
    el('path', { d: 'M0 0L' + r1(-0.3 * w) + ' ' + r1(y1) + 'M0 0L' + r1(0.3 * w) + ' ' + r1(y1), stroke: INK, 'stroke-width': line, fill: 'none' }, g);
    el('rect', { x: r1(-0.4 * w), y: r1(0.46 * h), width: r1(0.8 * w), height: r1(base - 0.46 * h), fill: '#fff', stroke: INK, 'stroke-width': line }, g);
    /* window with two things on the shelf, then the door */
    el('rect', { x: r1(-0.31 * w), y: r1(0.66 * h), width: r1(0.34 * w), height: r1(0.2 * h), fill: PALE, stroke: INK, 'stroke-width': line }, g);
    if (!small) {
      d = 'M' + r1(-0.255 * w) + ' ' + r1(0.86 * h) + 'v' + r1(-0.06 * h) + 'q' + r1(-0.02 * w) + ' ' + r1(-0.03 * h) + ' ' + r1(0.008 * w) + ' ' + r1(-0.055 * h) + 'h' + r1(0.024 * w) + 'q' + r1(0.028 * w) + ' ' + r1(0.025 * h) + ' ' + r1(0.008 * w) + ' ' + r1(0.055 * h) + 'v' + r1(0.06 * h);
      el('path', { d: d, fill: '#fff', stroke: INK, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, g);
      el('path', { d: 'M' + r1(-0.13 * w) + ' ' + r1(0.8 * h) + 'h' + r1(0.11 * w) + 'q0 ' + r1(0.06 * h) + ' ' + r1(-0.055 * w) + ' ' + r1(0.06 * h) + 'q' + r1(-0.055 * w) + ' 0 ' + r1(-0.055 * w) + ' ' + r1(-0.06 * h) + 'z', fill: '#fff', stroke: INK, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, g);
    }
    el('rect', { x: r1(0.13 * w), y: r1(0.64 * h), width: r1(0.17 * w), height: r1(base - 0.64 * h), fill: PALE, stroke: INK, 'stroke-width': line }, g);
    if (!small) el('circle', { cx: r1(0.265 * w), cy: r1(0.81 * h), r: 2, fill: INK }, g);
    /* striped awning with a scalloped edge */
    for (i = 0; i < n; i++) {
      el('path', { d: 'M' + r1(top + i * step) + ' ' + r1(y1) + 'h' + r1(step) + 'L' + r1(lowTop + (i + 1) * low) + ' ' + r1(y2) + 'a' + r1(low / 2) + ' ' + r1(low / 2) + ' 0 0 1 ' + r1(-low) + ' 0z',
        fill: i % 2 ? '#fff' : STRIPE, stroke: INK, 'stroke-width': line * 0.8, 'stroke-linejoin': 'round' }, g);
    }
    /* the bar the boxes hang from */
    el('rect', { x: r1(-beam / 2), y: r1(base), width: r1(beam), height: r1(h - base), rx: 1.5, fill: INK }, g);
  }

  LS.Scale = function (host, opt) {
    opt = opt || {};
    var me = {}, svg = el('svg', { 'class': 'scale', focusable: 'false' }), data = null, P = null, boxes = [], byId = {}, raf = 0, last = 0;
    var d = 0, vd = 0, th = 0, vth = 0, dT = 0, thT = 0, started = false;
    if (opt.tap) { svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', opt.name || ''); } else svg.setAttribute('aria-hidden', 'true');
    host.appendChild(svg);
    var gSky = el('g', {}, svg), gStrings = el('g', { stroke: INK, 'stroke-width': 1.2, fill: 'none' }, svg), gLoad = el('g', {}, svg), gBoxes = el('g', {}, svg), gBalloon = el('g', {}, svg);
    var coil, needle, dialText, shop, sign, signText, clouds = [];

    /* Sizes for this container. All numbers are screen pixels, so words never shrink. */
    function plan() {
      var W = host.clientWidth, H = host.clientHeight, n = boxes.length, small = !!opt.compact, p = { W: W, H: H, small: small };
      var roomy = Math.min(W - (small ? 8 : 24), small ? 230 : 560), per, rows, k;
      p.gap = small ? 3 : 7;
      if (small) { per = n > 18 ? 8 : 7; p.bw = Math.min(26, (roomy - (per - 1) * p.gap) / per); p.bh = n > 21 ? 11 : 14; }
      else { per = clamp(Math.floor((roomy + p.gap) / (84 + p.gap)), 3, 5); if (n <= 7) per = Math.min(per, 4); p.bw = Math.min(104, (roomy - (per - 1) * p.gap) / per); p.bh = 46; }
      /* rows take turns: 4 boxes, then 3 between them, then 4 again */
      p.slots = []; rows = 0; k = 0;
      while (k < n) {
        var room = rows % 2 ? per - 1 : per, inRow = Math.min(room, n - k), c;
        for (c = 0; c < inRow; c++) p.slots.push({ x: (c - (inRow - 1) / 2) * (p.bw + p.gap), row: rows });
        k += inRow; rows++;
      }
      if (!small && rows > 3 && H < 900) p.bh = 38;
      p.rows = Math.max(rows, 1);
      p.first = small ? 6 : 18; p.rowGap = small ? 3 : 8;
      var rowsH = p.first + p.rows * p.bh + (p.rows - 1) * p.rowGap, floor = small ? 4 : p.bh + 12 /* room on the ground for what was taken off */, pad = small ? 5 : 14;
      var rest = Math.max(H - rowsH - floor - pad, small ? 110 : 260);
      p.R = Math.min(rest * (small ? 0.2 : 0.165), W * 0.2, 112);
      p.shopH = clamp(rest * 0.27, small ? 34 : 78, 150); p.shopW = p.shopH * 1.42;
      p.top = pad + p.R; p.lift = p.R * 0.14;
      var spring = rest - 2.4 * p.R - p.shopH; p.L0 = Math.max(small ? 7 : 20, spring * 0.2); p.max = Math.max(spring - p.L0 - 2, 12);
      p.cx = opt.center ? W * opt.center : W / 2;
      p.beam = Math.max(p.shopW * 1.02, Math.min(per, Math.max(n, 1)) * (p.bw + p.gap) - p.gap + (small ? 2 : 6) - p.bw * 0.5);
      /* places on the ground */
      p.cols = Math.max(1, Math.floor((W - 12 + p.gap) / (p.bw + p.gap))); p.colX = [];
      var used = p.cols * (p.bw + p.gap) - p.gap;
      for (k = 0; k < p.cols; k++) p.colX.push((W - used) / 2 + p.bw / 2 + k * (p.bw + p.gap));
      return p;
    }

    function cloud(x, y, s) {
      var g = el('g', { fill: '#fff' }, gSky);
      [[0, 0, 15], [19, -9, 20], [42, -2, 16]].forEach(function (c) { el('circle', { cx: c[0] * s, cy: c[1] * s, r: c[2] * s }, g); });
      el('rect', { x: -28 * s, y: 0, width: 96 * s, height: 15 * s, rx: 7.5 * s }, g);
      clouds.push({ g: g, x: x, y: y });
    }

    /* Draw everything that does not change while it moves. */
    function build() {
      P = plan();
      svg.setAttribute('viewBox', '0 0 ' + P.W + ' ' + P.H); svg.setAttribute('width', P.W); svg.setAttribute('height', P.H);
      [gSky, gBalloon, gLoad].forEach(function (g) { while (g.firstChild) g.removeChild(g.firstChild); });
      clouds = [];
      var R = P.R, r = R * 0.68, i, a, big = r > 58, marks = data ? data.full : 100;
      if (P.small) { cloud(P.W * 0.14, P.H * 0.36, 0.42); cloud(P.W * 0.8, P.H * 0.17, 0.32); }
      else { cloud(P.W * 0.09, P.H * 0.3, clamp(P.W / 620, 0.62, 1.15)); cloud(P.W * 0.8, P.H * 0.13, clamp(P.W / 800, 0.5, 0.9)); cloud(P.W * 0.83, P.H * 0.52, clamp(P.W / 560, 0.62, 1.2)); }

      /* balloon */
      var id = 'b' + Math.random().toString(36).slice(2, 8);
      var shape = 'M0 ' + r1(-R) + 'C' + r1(0.56 * R) + ' ' + r1(-R) + ' ' + r1(R) + ' ' + r1(-0.56 * R) + ' ' + r1(R) + ' ' + r1(0.02 * R) + 'C' + r1(R) + ' ' + r1(0.56 * R) + ' ' + r1(0.44 * R) + ' ' + r1(0.96 * R) + ' ' + r1(0.07 * R) + ' ' + r1(1.17 * R) + 'H' + r1(-0.07 * R) + 'C' + r1(-0.44 * R) + ' ' + r1(0.96 * R) + ' ' + r1(-R) + ' ' + r1(0.56 * R) + ' ' + r1(-R) + ' ' + r1(0.02 * R) + 'C' + r1(-R) + ' ' + r1(-0.56 * R) + ' ' + r1(-0.56 * R) + ' ' + r1(-R) + ' 0 ' + r1(-R) + 'z';
      var clip = el('clipPath', { id: id }, gBalloon); el('path', { d: shape }, clip);
      el('path', { d: 'M' + r1(-0.05 * R) + ' ' + r1(1.15 * R) + 'L' + r1(-0.12 * R) + ' ' + r1(1.32 * R) + 'Q0 ' + r1(1.25 * R) + ' ' + r1(0.12 * R) + ' ' + r1(1.32 * R) + 'L' + r1(0.05 * R) + ' ' + r1(1.15 * R) + 'z', fill: '#e9513b' }, gBalloon);
      var body = el('g', { 'clip-path': 'url(#' + id + ')' }, gBalloon);
      el('rect', { x: -1.1 * R, y: -1.1 * R, width: 2.2 * R, height: 2.4 * R, fill: '#ec5742' }, body);
      el('ellipse', { cx: -0.1 * R, cy: -0.1 * R, rx: 1.02 * R, ry: 1.14 * R, fill: CORAL }, body);
      el('path', { d: 'M' + r1(-0.8 * R) + ' ' + r1(-0.18 * R) + 'Q' + r1(-0.72 * R) + ' ' + r1(-0.72 * R) + ' ' + r1(-0.2 * R) + ' ' + r1(-0.84 * R), fill: 'none', stroke: '#ffb0a3', 'stroke-width': r1(0.075 * R), 'stroke-linecap': 'round' }, body);

      /* dial: 0 at the lower left, full at the lower right */
      el('circle', { r: r1(r), fill: '#fff', stroke: INK, 'stroke-width': P.small ? 1.4 : 2.2 }, gBalloon);
      var many = P.small ? 10 : 50, d1 = '', d2 = '';
      for (i = 0; i <= many; i++) {
        a = (-135 + 270 * i / many) * Math.PI / 180;
        var long = i % 5 === 0, o = r * 0.9, n = r * (long ? 0.76 : 0.83), seg = 'M' + r1(Math.sin(a) * o) + ' ' + r1(-Math.cos(a) * o) + 'L' + r1(Math.sin(a) * n) + ' ' + r1(-Math.cos(a) * n);
        if (long) d1 += seg; else d2 += seg;
      }
      el('path', { d: d1, stroke: INK, 'stroke-width': P.small ? 1.1 : 1.8 }, gBalloon); if (d2) el('path', { d: d2, stroke: ROPE, 'stroke-width': 1.1 }, gBalloon);
      dialText = null;
      if (!P.small && r > 39) { /* below that there is no room for numbers */
        var step = big ? 1 : 5; /* a big dial shows a number at each fifth, a smaller one only at both ends */
        for (i = 0; i <= 5; i += step) {
          a = (-135 + 54 * i) * Math.PI / 180;
          var t = el('text', { x: r1(Math.sin(a) * r * (big ? 0.58 : 0.44)), y: r1(-Math.cos(a) * r * (big ? 0.58 : 0.6) + 4), 'text-anchor': 'middle', 'class': 'scale-num' }, gBalloon);
          t.textContent = LS.short ? LS.short(marks * i / 5) : Math.round(marks * i / 5);
        }
        /* the unit has room only on a big dial; on a small one the page writes it next to the scale */
        if (big) { dialText = el('text', { x: 0, y: r1(r * 0.71), 'text-anchor': 'middle', 'class': 'scale-unit' }, gBalloon); dialText.textContent = data ? data.unit || '' : ''; }
      }
      needle = el('g', {}, gBalloon);
      el('path', { d: 'M' + r1(-r * 0.045) + ' ' + r1(r * 0.16) + 'L0 ' + r1(-r * 0.7) + 'L' + r1(r * 0.045) + ' ' + r1(r * 0.16) + 'z', fill: INK }, needle);
      el('circle', { r: r1(Math.max(r * 0.09, 2.4)), fill: INK }, gBalloon);

      /* spring and shop */
      coil = el('path', { fill: 'none', stroke: INK, 'stroke-width': P.small ? 1.3 : 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, gLoad);
      shop = el('g', {}, gLoad);
      drawShop(shop, P.shopW, P.shopH, P.beam, P.small);
      if (!P.small) {
        sign = el('g', {}, shop); signText = null;
        var sw = P.shopW * 0.6, sh = clamp(P.shopH * 0.19, 19, 27);
        el('rect', { x: r1(-sw / 2), y: r1(0.34 * P.shopH - sh + 1), width: r1(sw), height: r1(sh), rx: 2, fill: '#fff', stroke: INK, 'stroke-width': 1.8 }, sign);
        signText = el('text', { x: 0, y: r1(0.34 * P.shopH - sh / 2 + 5.3), 'text-anchor': 'middle', 'class': 'scale-sign' }, sign);
        fit(signText, data ? data.sign || '' : '', sw - 10);
      }
      boxes.forEach(place); boxes.forEach(paint); stack();
    }

    function fit(t, words, room) {
      t.textContent = words;
      try { while (words.length > 2 && t.getComputedTextLength() > room) { words = words.slice(0, -1); t.textContent = words.replace(/[\s.,]+$/, '') + '\u2026'; } } catch (e) { /* not on screen yet */ }
    }

    function place(b, i) { var s = P.slots[i]; b.tx = s.x; b.tl = P.first + s.row * (P.bh + P.rowGap); if (b.sx === undefined) { b.sx = b.tx; b.len = b.tl; } }

    /* One box: lid, words, focus ring. */
    function paint(b) {
      while (b.g.firstChild) b.g.removeChild(b.g.firstChild);
      var w = P.bw, h = P.bh, light = b.weight > 0 ? '' : ' is-light';
      b.g.setAttribute('class', 'box' + (b.ghost ? ' is-ghost' : '') + light);
      if (opt.tap) el('rect', { x: r1(-w / 2 - 4), y: r1(-h / 2 - 4), width: r1(w + 8), height: r1(h + 8), rx: 5, 'class': 'box-ring' }, b.g);
      el('rect', { x: r1(-w / 2), y: r1(-h / 2), width: r1(w), height: r1(h), rx: P.small ? 1.5 : 3, 'class': 'box-side' }, b.g);
      if (P.small) { el('path', { d: 'M' + r1(-w / 2) + ' ' + r1(-h / 2 + 4) + 'h' + r1(w), 'class': 'box-lid' }, b.g); return; }
      el('path', { d: 'M' + r1(-w / 2) + ' ' + r1(-h / 2 + 7) + 'h' + r1(w), 'class': 'box-lid' }, b.g);
      var t = el('text', { x: r1(-w / 2 + 6), y: r1(h > 40 ? -h / 2 + 22 : -h / 2 + 19), 'class': 'box-name' }, b.g), v = el('text', { x: r1(-w / 2 + 6), y: r1(h / 2 - (h > 40 ? 8 : 5)), 'class': 'box-value' }, b.g);
      fit(t, b.label, w - 9); fit(v, b.value || '', w - 9);
    }

    /* Where the boxes that were taken off lie: columns on the ground, oldest at the bottom. */
    function stack() {
      var tall = P.colX.map(function () { return 0; });
      boxes.filter(function (b) { return b.mode === 'rest' || b.mode === 'fall'; }).sort(function (a, b) { return a.since - b.since; }).forEach(function (b) {
        if (b.col === undefined || b.col >= P.cols) {
          var best = 0, cost = 1e9; P.colX.forEach(function (x, i) { var c = Math.abs(x - b.x) + tall[i] * (P.bh * 7); if (c < cost) { cost = c; best = i; } }); b.col = best;
        }
        b.gx = P.colX[b.col]; b.gy = P.H - P.bh / 2 - (P.small ? 1 : 1.5) - tall[b.col] * (P.bh + 1.5); tall[b.col]++;
      });
    }

    function anchor(b) { /* the point on the bar this box hangs from */
      var c = Math.cos(th), s = Math.sin(th), y = P.shopH; return { x: P.cx + b.sx * c - y * s, y: hook() + b.sx * s + y * c };
    }
    function balloonY() { return P.top - P.lift * (1 - d / P.max) + (P.small ? 0 : P.lift); }
    function hook() { return balloonY() + 1.3 * P.R + P.L0 + d; }
    function hangPoint(b) { var a = anchor(b); return { x: a.x + Math.sin(b.phi) * b.len, y: a.y + Math.cos(b.phi) * b.len + P.bh / 2 }; }

    /* What the weights ask for: stretch and tilt. */
    function aim() {
      var turn = 0, half = P.beam / 2 || 1, on = 0;
      boxes.forEach(function (b) { if (!b.off && !b.leaving) { on += b.weight; turn += b.weight * b.tx; } });
      dT = P.max * clamp(data.weight / (data.full || 1), 0, 1.02);
      thT = on > 0 ? clamp(turn / (on * half), -1, 1) * 0.085 * Math.min(1, dT / P.max + 0.35) : 0;
    }

    function physics(dt) {
      var heavy = clamp(dT / P.max, 0, 1), w = 6.6 + 3.4 * (1 - heavy), z = 0.2, moving = false, g = P.small ? 900 : 2100;
      vd += (w * w * (dT - d) - 2 * z * w * vd) * dt; d += vd * dt;
      var wt = 5.2; vth += (wt * wt * (thT - th) - 2 * 0.15 * wt * vth) * dt; th += vth * dt;
      if (Math.abs(vd) > 0.6 || Math.abs(dT - d) > 0.15 || Math.abs(vth) > 0.004 || Math.abs(thT - th) > 0.0008) moving = true;
      boxes.forEach(function (b) {
        if (b.mode === 'hang') {
          var ease = 1 - Math.exp(-dt * 11); b.sx += (b.tx - b.sx) * ease; b.len += (b.tl - b.len) * ease;
          var wp = Math.sqrt((P.small ? 500 : 900) / Math.max(b.len + P.bh / 2, 8));
          b.vphi += (-wp * wp * (b.phi + vth * 0.05) - 2 * 0.11 * wp * b.vphi) * dt; b.phi += b.vphi * dt;
          if (Math.abs(b.vphi) > 0.012 || Math.abs(b.phi) > 0.004 || Math.abs(b.tx - b.sx) > 0.2 || Math.abs(b.tl - b.len) > 0.2) moving = true;
        } else if (b.mode === 'fall') {
          moving = true; b.vy += g * dt; b.y += b.vy * dt; b.x += b.vx * dt; b.rot += b.vrot * dt;
          if (b.leaving) { if (b.y > P.H + P.bh) b.gone = true; }
          else if (b.y >= b.gy && b.vy > 0) { b.y = b.gy; if (b.vy > (P.small ? 90 : 170)) { b.vy *= -0.2; b.vx *= 0.3; b.vrot *= -0.3; } else { b.mode = 'rest'; b.vy = 0; } }
        } else if (b.mode === 'rest') {
          var q = 1 - Math.exp(-dt * 16); b.x += (b.gx - b.x) * q; b.y += (b.gy - b.y) * q; b.rot += (0 - b.rot) * q;
          if (Math.abs(b.gx - b.x) + Math.abs(b.gy - b.y) + Math.abs(b.rot) * 20 > 0.3) moving = true;
        } else if (b.mode === 'rise') {
          moving = true; var h = hangPoint(b), k = 90, c = 17;
          b.vx += (k * (h.x - b.x) - c * b.vx) * dt; b.vy += (k * (h.y - b.y) - c * b.vy) * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += -b.rot * (1 - Math.exp(-dt * 9)); b.age += dt;
          if (b.age > 0.16 && Math.abs(h.x - b.x) + Math.abs(h.y - b.y) < 3) { b.mode = 'hang'; b.phi = 0; b.vphi = clamp(b.vx / 260, -0.8, 0.8); vd += P.max * 0.35; }
        }
      });
      if (boxes.some(function (b) { return b.gone; })) { boxes.filter(function (b) { return b.gone; }).forEach(drop); }
      return moving;
    }

    function drop(b) { if (b.g.parentNode) b.g.parentNode.removeChild(b.g); if (b.s.parentNode) b.s.parentNode.removeChild(b.s); boxes = boxes.filter(function (o) { return o !== b; }); if (byId[b.id] === b) delete byId[b.id]; }

    function draw() {
      var by = balloonY(), y0 = by + 1.29 * P.R, y1 = hook(), turns = P.small ? 5 : 8, amp = P.small ? 4.5 : Math.min(13, P.R * 0.17), n = turns * 14, i, f, s, lead = P.small ? 2 : 7;
      gBalloon.setAttribute('transform', 'translate(' + r1(P.cx) + ' ' + r1(by) + ')');
      needle.setAttribute('transform', 'rotate(' + r1(-135 + 270 * clamp(d / P.max, -0.03, 1.06)) + ')');
      s = 'M' + r1(P.cx) + ' ' + r1(y0 - 3); 
      for (i = 0; i <= n; i++) { f = i / n * turns * 2 * Math.PI; s += 'L' + r1(P.cx + amp * Math.sin(f)) + ' ' + r1(y0 + lead + (y1 - y0 - 2 * lead) * i / n + amp * 0.3 * (1 - Math.cos(f)) * (i < n - 7 ? 1 : (n - i) / 7)); }
      coil.setAttribute('d', s + 'L' + r1(P.cx) + ' ' + r1(y1));
      shop.setAttribute('transform', 'translate(' + r1(P.cx) + ' ' + r1(y1) + ') rotate(' + (Math.round(th * 5729.6) / 100) + ')');
      boxes.forEach(function (b) {
        var a, h;
        if (b.mode === 'hang') { h = hangPoint(b); b.x = h.x; b.y = h.y; b.rot = -b.phi * 22; }
        if (b.mode === 'hang' || b.mode === 'rise') { a = anchor(b); b.s.setAttribute('d', 'M' + r1(a.x) + ' ' + r1(a.y) + 'L' + r1(b.x) + ' ' + r1(b.y - P.bh / 2)); }
        else b.s.setAttribute('d', '');
        b.g.setAttribute('transform', 'translate(' + r1(b.x) + ' ' + r1(b.y) + ') rotate(' + r1(b.rot) + ')');
      });
      var up = 1 - d / P.max;
      clouds.forEach(function (c, k) { c.g.setAttribute('transform', 'translate(' + r1(c.x) + ' ' + r1(c.y + up * (P.small ? 6 : 26 + 8 * k)) + ')'); });
    }

    function finish() { /* jump to the end: used when motion is reduced */
      d = dT; vd = 0; th = thT; vth = 0;
      boxes.filter(function (b) { return b.leaving; }).forEach(drop);
      boxes.forEach(function (b) { b.sx = b.tx; b.len = b.tl; b.phi = b.vphi = b.vx = b.vy = 0; b.rot = 0; if (b.off) { b.mode = 'rest'; } else b.mode = 'hang'; });
      stack(); boxes.forEach(function (b) { if (b.off) { b.x = b.gx; b.y = b.gy; } });
      draw();
    }

    function advance(ms) { var left = Math.min(ms, 48) / 1000, moving = true, h; while (left > 0) { h = Math.min(left, 0.004); moving = physics(h); left -= h; } draw(); return moving; }
    function loop(now) { raf = 0; var moving = advance(last ? now - last : 16); last = now; if (moving) wake(); else last = 0; }
    function wake() { if (LS.byHand) return; if (LS.calm()) { finish(); return; } if (!raf) raf = requestAnimationFrame(loop); }

    /* New content. Boxes are matched by id, so what did not change keeps still. */
    me.show = function (next) {
      var first = !data, fullChanged = data && (data.full !== next.full || data.unit !== next.unit), before = boxes.filter(function (b) { return !b.leaving; }).map(function (b) { return b.id; }).join('|'), signChanged = data && data.sign !== next.sign, seen = {}, fresh = [];
      data = next;
      var list = next.boxes.map(function (n) {
        var b = byId[n.id]; seen[n.id] = 1;
        if (b && b.leaving) { drop(b); b = null; }
        if (!b) {
          b = { id: n.id, phi: 0, vphi: 0, vx: 0, vy: 0, rot: 0, vrot: 0, since: 0, mode: n.off ? 'rest' : 'hang', isNew: true };
          b.g = el('g', {}, gBoxes); b.s = el('path', {}, gStrings);
          if (opt.tap) {
            b.g.setAttribute('role', 'button'); b.g.setAttribute('tabindex', '0');
            b.g.addEventListener('click', function () { opt.tap(b.id); });
            b.g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); opt.tap(b.id); } });
          }
          byId[n.id] = b; fresh.push(b);
        }
        b.changed = b.label !== n.label || b.value !== n.value || b.ghost !== !!n.ghost || (b.weight > 0) !== (n.weight > 0);
        b.label = n.label; b.value = n.value; b.weight = n.weight || 0; b.ghost = !!n.ghost; b.wasOff = b.off; b.off = !!n.off;
        if (opt.tap) { b.g.setAttribute('aria-label', opt.words ? opt.words(n) : n.label + ' ' + n.value); b.g.setAttribute('aria-pressed', b.off ? 'true' : 'false'); }
        return b;
      });
      boxes.forEach(function (b) { if (!seen[b.id] && !b.leaving) { b.leaving = true; b.off = true; b.mode = 'fall'; b.vy = vd; b.vx = 0; b.vrot = 40; } });
      var going = boxes.filter(function (b) { return b.leaving; }); boxes = list;
      var same = !first && before === list.map(function (b) { return b.id; }).join('|');
      if (!same || fullChanged || signChanged) build(); else boxes.forEach(function (b) { if (b.changed) paint(b); });
      boxes = boxes.concat(going);
      aim();
      list.forEach(function (b) {
        if (b.isNew) {
          b.isNew = false;
          if (b.off) { b.mode = 'rest'; b.since = ++count; b.x = P.cx + b.tx; }
          else if (!first && started) { b.mode = 'rise'; b.age = 0; b.x = P.cx + b.tx * 0.6; b.y = P.H + P.bh; b.vx = 0; b.vy = 0; }
          else b.mode = 'hang';
        } else if (b.off && !b.wasOff) {
          var a = hangPoint(b); b.x = a.x; b.y = a.y; b.mode = 'fall'; b.since = ++count; b.col = undefined; b.vy = vd; b.vrot = (Math.random() - 0.5) * 70; vth += (b.tx > 0 ? -1 : 1) * 0.16; kick();
        } else if (!b.off && b.wasOff) { b.mode = 'rise'; b.age = 0; b.vx = b.vy = 0; b.phi = b.vphi = 0; b.col = undefined; }
      });
      stack();
      list.forEach(function (b) { if (b.mode === 'fall' && !b.leaving && b.gx !== undefined) { var T = (-b.vy + Math.sqrt(Math.max(b.vy * b.vy + 2 * (P.small ? 900 : 2100) * Math.max(b.gy - b.y, 1), 0))) / (P.small ? 900 : 2100); b.vx = (b.gx - b.x) / Math.max(T, 0.15); } if (b.mode === 'rest' && b.y === undefined) { b.x = b.gx; b.y = b.gy; } });
      if (first) { d = LS.calm() ? dT : dT * (opt.enter === undefined ? 0.45 : opt.enter); th = 0; draw(); }
      started = true; wake();
    };
    var count = 0;
    function kick() { boxes.forEach(function (b) { if (b.mode === 'hang') b.vphi += (Math.random() - 0.5) * 0.55; }); }

    me.resize = function () { if (!data || !host.clientWidth || !host.clientHeight) return; if (P && P.W === host.clientWidth && P.H === host.clientHeight) return; var r = P && P.max ? d / P.max : 0; build(); aim(); d = r * P.max; boxes.forEach(function (b) { if (b.mode === 'hang') { b.sx = b.tx; b.len = b.tl; } if (b.mode === 'rest') { b.col = undefined; } }); stack(); if (LS.calm()) finish(); else { draw(); wake(); } };
    me.advance = function (ms) { return advance(ms); }; /* one frame by hand, for tests and films */
    me.jump = function () { if (data) finish(); };
    me.box = function (id) { return byId[id] ? byId[id].g : null; };
    me.svg = svg;
    if (window.ResizeObserver) new ResizeObserver(function () { me.resize(); }).observe(host); else window.addEventListener('resize', me.resize);
    return me;
  };
})();
;
/* home.js */
/* home.js: the scale at the top of the public page. An invented shop; tap a box to take it off. */
(function () {
  'use strict';
  var LS = window.LS, off = {}, scale;
  var BOXES = [['Reviews', 15], ['Pop-ups', 29], ['Pop-ups', 19], ['Page builder', 39], ['Search', 19], ['Translation', 24], ['Email', 45], ['Upsell', 20]].map(function (b, i) { return { id: 'b' + i, label: b[0], value: 'US$' + b[1], weight: b[1] }; });
  var full = BOXES.reduce(function (s, b) { return s + b.weight; }, 0);
  function draw() {
    var now = BOXES.reduce(function (s, b) { return s + (off[b.id] ? 0 : b.weight); }, 0), n = Object.keys(off).length;
    scale.show({ boxes: BOXES.map(function (b) { return { id: b.id, label: b.label, value: b.value, weight: b.weight, off: !!off[b.id] }; }), weight: now, full: LS.roundUp(full), unit: 'US$', sign: 'Sample' });
    document.getElementById('read').innerHTML = '<strong>' + (n ? '<s>US$' + full + '</s> ' : '') + 'US$' + now + ' a month</strong><span>' + (n === BOXES.length ? 'All off. A real shop needs some of them.' : 'What a sample shop pays for apps. Tap a box to take it off.') + '</span>';
  }
  document.addEventListener('DOMContentLoaded', function () {
    scale = LS.Scale(document.getElementById('stage'), { name: 'A sample shop on a scale. Press a box to take it off or put it back.', words: function (b) { return b.label + ', ' + b.value + ' a month' + (b.off ? ', taken off' : ', on the scale'); }, tap: function (id) { if (off[id]) delete off[id]; else off[id] = true; draw(); } });
    draw();
  });
})();
;