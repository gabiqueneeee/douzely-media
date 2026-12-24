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
/* list.js */
/* list.js: the last step. The same facts as a list to print, save or send. */
(function () {
  'use strict';
  var LS = window.LS, esc = LS.esc;
  var ABOUT = {
    ask: ['Ask about these', 'Shopify has its own option, or you are not sure you still use the app.'],
    merge: ['Merge these', 'Another app on your bill does the same job.'],
    keep: ['Keep these', 'No rule questions them.']
  };
  function today() { var d = new Date(); return d.getDate() + ' ' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()] + ' ' + d.getFullYear(); }
  function title(r) { return (r.app.trim() ? r.app.trim() + ' (' + LS.jobName(r.job).toLowerCase() + ')' : LS.jobName(r.job)); }

  LS.drawList = function () {
    var S = LS.S, C = LS.C, V = C.V, P = document.getElementById('p-list'), h, say = LS.say, any = S.rows.length || S.R, off = Object.keys(S.off).length;
    if (!any) { P.innerHTML = '<div class="lead"><h2>Your list is empty</h2><p>Add your apps or paste your page code. The list writes itself.</p></div><button class="btn main" type="button" data-go="bill">Open the app bill</button>'; return; }
    h = '<div class="lead"><h2>' + (S.rows.length ? esc(LS.cash(V.stake)) + ' a year to question' : 'Your page, as a list') + '</h2>' + (S.rows.length ? '<p>This is the yearly price of the apps marked "ask" and "merge" below. It is not a promised saving. You decide what goes.</p>' : '<p>Fill in your app bill to see the yearly cost as well.</p>') + '</div>';
    if (S.bill === 'sample' || (S.R && S.code !== 'own')) h += '<p class="flag"><b>Sample data.</b> ' + (S.bill === 'sample' ? 'This shop, its prices and its page are invented.' : 'The page code is invented. The bill is yours.') + '</p>';
    h += '<p class="date">' + today() + '</p>';
    h += '<table class="ba"><caption class="hide">Before and after the boxes you took off</caption><thead><tr><th scope="col">On the scale</th><th scope="col">Before</th><th scope="col">After</th></tr></thead><tbody>';
    if (S.rows.length) h += '<tr><th scope="row">Bill, each month</th><td>' + esc(LS.cash(C.before.money)) + '</td><td>' + esc(LS.cash(C.after.money)) + '</td></tr><tr><th scope="row">Bill, each year</th><td>' + esc(LS.cash(C.before.year)) + '</td><td>' + esc(LS.cash(C.after.year)) + '</td></tr>';
    if (S.R) h += ['scripts', 'bytes'].map(function (k) { return '<tr><th scope="row">' + (k === 'scripts' ? 'Scripts on the page' : 'Code in the page') + '</th><td>' + esc(say[k].full(C.before[k])) + '</td><td>' + esc(say[k].full(C.after[k])) + '</td></tr>'; }).join('');
    h += '</tbody></table><div class="acts noprint">' + (V.stake ? '<button class="link" type="button" id="offAll">Take off everything marked ask or merge</button>' : '') + (off ? '<button class="link" type="button" id="onAll">Put every box back</button>' : '') + '</div>';
    ['ask', 'merge', 'keep'].forEach(function (k) {
      if (!V[k].length) return;
      h += '<section class="part"><h3>' + ABOUT[k][0] + '</h3><p class="soft">' + ABOUT[k][1] + '</p><ul>' + V[k].map(function (r) { var o = S.off['r' + r.id]; return '<li><b>' + esc(title(r)) + (o ? ' <small>taken off</small>' : '') + '</b><span>' + esc(LS.cash(LS.yearly(r))) + ' a year</span><p>' + esc(V.rows[r.id].why) + '</p></li>'; }).join('') + '</ul></section>';
    });
    if (S.R) h += '<section class="part"><h3>On your page</h3><p class="soft">' + (C.F.length ? 'Give this part to the person who looks after your theme.' : 'The rules found nothing to report in the code you pasted.') + '</p><ul>' + C.F.map(function (f) { return '<li><b>' + esc(f.title) + '</b><span>' + where(f) + '</span><p>' + esc(f.text) + ' ' + LS.SURE[f.sure] + '.</p></li>'; }).join('') + '</ul></section>';
    h += '<div class="acts noprint keepit"><button class="btn main" type="button" id="print">Print or save as PDF</button><button class="btn" type="button" id="csv">Download for a spreadsheet</button></div>';
    h += '<section class="offer noprint" id="contact"><h2>Want me to do the clean-up?</h2><p>I take out what you no longer need on a copy of your theme. You check it, then it goes live. The price is fixed: US$900 (HK$7,000) for the first three shops, then US$1,250 (HK$9,800).</p><div class="mail" data-list data-button="Email me this list" data-subject="LighterShop: my list"></div><p class="soft">Your own mail app opens with the list inside. Read it before you send it.</p></section>';
    P.innerHTML = h; LS.contact(P.querySelector('.mail'));
    function on(id, f) { var b = document.getElementById(id); if (b) b.addEventListener('click', f); }
    on('offAll', function () { V.ask.concat(V.merge).forEach(function (r) { S.off['r' + r.id] = true; }); LS.draw(true); });
    on('onAll', function () { S.off = {}; LS.draw(true); });
    on('print', function () { window.print(); });
    on('csv', function () { LS.save('lightershop-list.csv', 'text/csv;charset=utf-8', LS.csv()); });
  };
  function where(f) { var n = f.lines.map(function (l) { return l.line; }); return (n.length === 1 ? 'Line ' : 'Lines ') + n.slice(0, 8).join(', ') + (n.length > 8 ? ' and ' + (n.length - 8) + ' more' : ''); }

  /* A spreadsheet file: marked as UTF-8, every cell quoted, and no cell can act as a formula. */
  LS.csv = function () {
    var S = LS.S, V = LS.C.V, L = [['Part', 'Item', 'Job', 'Answer', 'Per month (' + LS.money + ')', 'Per year (' + LS.money + ')', 'On the scale', 'Why', 'Lines']];
    S.rows.forEach(function (r) { L.push(['App bill', r.app.trim() || LS.jobName(r.job), LS.jobName(r.job), LS.WORD[V.rows[r.id].kind], LS.month(r).toFixed(2), LS.yearly(r).toFixed(2), S.off['r' + r.id] ? 'taken off' : 'yes', V.rows[r.id].why, '']); });
    LS.C.F.forEach(function (f) { L.push(['Page code', f.title, '', LS.SURE[f.sure], '', '', '', f.text, f.lines.map(function (l) { return l.line; }).join(' ')]); });
    return '\ufeff' + L.map(function (r) { return r.map(function (c) { c = String(c); if (/^[=+\-@\t\r]/.test(c)) c = "'" + c; return '"' + c.replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n') + '\r\n';
  };
  LS.mailBody = function () {
    var S = LS.S, C = LS.C, V = C.V, t = ['Hello Gabriel,', '', 'My shop: ', ''];
    if (S.rows.length) t.push('App bill: ' + LS.cash(V.month) + ' a month, ' + LS.cash(V.year) + ' a year.');
    ['ask', 'merge', 'keep'].forEach(function (k) { if (V[k].length) t.push(LS.WORD[k] + ': ' + V[k].map(function (r) { return title(r) + ' ' + LS.cash(LS.month(r)); }).join(', ')); });
    if (S.R) { t.push('', 'Page code: ' + LS.many(C.before.scripts, 'script') + ', ' + LS.kb(C.before.bytes) + ' in the page.'); C.F.slice(0, 12).forEach(function (f) { t.push('- ' + f.title); }); }
    if (S.bill === 'sample') t.push('', '(This is the sample shop.)');
    t = t.join('\r\n'); return t.length > 1700 ? t.slice(0, 1700) + '\r\n...' : t;
  };
})();
;
/* app.js */
/* app.js: the working tool. One state object, one function that recounts, small functions that draw. */
(function () {
  'use strict';
  var LS = window.LS, esc = LS.esc, KEY = 'lightershop-1';
  var $ = function (id) { return document.getElementById(id); };
  var S = { rows: [], off: {}, measure: 'money', bill: 'sample', code: null, R: null, next: 1 }, C = {}, scale;
  LS.S = S;

  /* ---------- counting ---------- */
  function count() {
    var R = S.R, mixed = S.code !== 'own' && S.bill === 'own', pays;
    C = { V: LS.verdicts(S.rows), items: [], byId: {}, F: R ? LS.findings(R, mixed ? [] : S.rows) : [], mixed: R && mixed };
    pays = R ? LS.match(R, S.rows) : {}; C.pays = pays;
    S.rows.forEach(function (r) { var it = { id: 'r' + r.id, row: r, label: r.app.trim() || (LS.job(r.job) || {}).short || LS.jobName(r.job), money: LS.month(r), year: LS.yearly(r), scripts: 0, bytes: 0, groups: [] }; C.items.push(it); C.byId[it.id] = it; });
    if (R) R.groups.forEach(function (g) {
      if (g.id === 'shopify' || g.id === 'theme') return;
      var it = pays[g.id] !== undefined ? C.byId['r' + pays[g.id]] : null;
      if (!it) { it = { id: 'g' + g.id, group: g, label: g.name.replace(/^App: /, ''), money: 0, year: 0, scripts: 0, bytes: 0, groups: [], ghost: true }; C.items.push(it); C.byId[it.id] = it; }
      it.scripts += g.scripts; it.bytes += g.bytes; it.groups.push(g);
    });
    C.before = { money: C.V.month, year: C.V.year, scripts: R ? R.total.scripts : 0, bytes: R ? R.total.bytes : 0 };
    C.after = { money: C.before.money, year: C.before.year, scripts: C.before.scripts, bytes: C.before.bytes };
    C.items.forEach(function (it) { it.off = !!S.off[it.id]; if (it.off) ['money', 'year', 'scripts', 'bytes'].forEach(function (k) { C.after[k] -= it[k]; }); });
    if (C.after.money < 0.005) C.after.money = 0; if (C.after.year < 0.005) C.after.year = 0;
    LS.C = C;
  }
  var SAY = {
    money: { name: 'Monthly bill', unit: function () { return LS.MONEY[LS.money]; }, full: function (v) { return LS.cash(v); }, box: function (it) { return it.ghost ? (it.group.tool && LS.KINDS[it.group.kind] || it.group.kind === 'data' ? 'page code' : 'not on bill') : it.money ? LS.cash(it.money) : LS.price(it.row.price) === 0 ? 'free' : 'no price'; } },
    scripts: { name: 'Scripts', unit: function () { return 'scripts'; }, full: String, box: function (it) { return it.scripts ? LS.many(it.scripts, 'script') : S.R ? 'none seen' : 'not read'; } },
    bytes: { name: 'Code in page', unit: function () { return 'KB'; }, full: function (v) { return LS.kb(v); }, box: function (it) { return it.bytes ? LS.kb(it.bytes) : S.R ? '0 KB' : 'not read'; } }
  };
  LS.say = SAY;

  /* ---------- the scale ---------- */
  function drawScale() {
    var k = S.measure, list = C.items, max = window.innerWidth < 900 ? 14 : 18, div = k === 'bytes' ? 1000 : 1, shown = list, more = null;
    if (list.length > max) {
      shown = list.slice().sort(function (a, b) { return b[k] - a[k]; }).slice(0, max - 1); shown = list.filter(function (i) { return shown.indexOf(i) > -1; });
      var rest = list.filter(function (i) { return shown.indexOf(i) < 0; }); more = { id: 'more', label: rest.length + ' more', value: 'in your list', weight: rest.reduce(function (s, i) { return s + (i.off ? 0 : i[k]); }, 0) / div, off: false };
    }
    var boxes = shown.map(function (it) { return { id: it.id, label: it.label, value: SAY[k].box(it), weight: it[k] / div, off: it.off, ghost: it.ghost }; });
    if (more) boxes.push(more);
    var W = $('stage').clientWidth, per = Math.max(3, Math.min(5, Math.floor((Math.min(W - 24, 560) + 7) / 91))), rows = Math.ceil(boxes.length / (per - 0.5));
    if (window.innerWidth < 900) $('stage').style.height = (S.stage || 430 + Math.max(0, rows - 1) * 45) + 'px'; else $('stage').style.height = '';
    scale.show({ boxes: boxes, weight: C.after[k] / div, full: LS.roundUp(C.before[k] / div), unit: SAY[k].unit(), sign: S.bill === 'sample' ? 'Sample' : 'My shop' });
    $('dockNeedle').setAttribute('transform', 'rotate(' + Math.round(-135 + 270 * (C.before[k] ? C.after[k] / div / LS.roundUp(C.before[k] / div) : 0)) + ' 20 19)');
    $('dockText').innerHTML = change(k);
  }
  function change(k) { var a = SAY[k].full(C.before[k]), b = SAY[k].full(C.after[k]); return Math.abs(C.before[k] - C.after[k]) > 0.004 ? '<s>' + esc(a) + '</s> <strong>' + esc(b) + '</strong>' : '<strong>' + esc(a) + '</strong>'; }
  function drawWeigh() {
    $('weigh').innerHTML = ['money', 'scripts', 'bytes'].map(function (k) {
      var none = k !== 'money' && !S.R;
      return '<button type="button" data-weigh="' + k + '" aria-pressed="' + (S.measure === k) + '"><span>' + SAY[k].name + '</span>' + (none ? '<em>Paste your code</em>' : change(k)) + '</button>';
    }).join('');
  }

  /* ---------- step 1: the bill ---------- */
  function drawChips() {
    $('chips').innerHTML = LS.JOBS.map(function (j) { var n = S.rows.filter(function (r) { return r.job === j.id; }).length; return '<button type="button" data-job="' + j.id + '" aria-pressed="' + (n > 0) + '">' + esc(j.name) + (n > 1 ? ' <b>' + n + '</b>' : '') + '</button>'; }).join('');
  }
  function drawRows() {
    $('rows').innerHTML = S.rows.map(function (r) {
      var n = LS.jobName(r.job), i = esc(r.id);
      return '<li class="row" data-row="' + i + '"><label class="tick"><input type="checkbox" data-on="r' + i + '"><span class="hide">Keep on the scale: ' + esc(n) + '</span></label>' +
        '<div class="job"><h3>' + esc(n) + '</h3><p class="app"></p></div>' +
        '<label class="price"><span class="hide">Price you pay for ' + esc(n) + '</span><i>' + LS.MONEY[LS.money] + '</i><input type="text" inputmode="decimal" autocomplete="off" maxlength="16" data-f="price" value="' + esc(r.price) + '" placeholder="0"><small class="per"></small></label>' +
        '<p class="why"></p>' +
        '<details' + (r.open ? ' open' : '') + '><summary>More about this app</summary><div class="more">' +
        '<label>App name, if you like<input type="text" data-f="app" maxlength="60" autocomplete="off" value="' + esc(r.app) + '"></label>' +
        '<label>I pay this price<select data-f="per"><option value="month"' + (r.per === 'month' ? ' selected' : '') + '>every month</option><option value="year"' + (r.per === 'year' ? ' selected' : '') + '>once a year</option></select></label>' +
        '<label class="check"><input type="checkbox" data-f="unsure"' + (r.unsure ? ' checked' : '') + '> I am not sure we still use it</label>' +
        '<div class="acts"><button class="link" type="button" data-twin="' + i + '">Add another app for this job</button><button class="link" type="button" data-del="' + i + '">Remove this line</button></div></div></details></li>';
    }).join('');
  }
  var WORD = { keep: 'Keep', merge: 'Merge', ask: 'Ask' };
  LS.WORD = WORD;
  function fillRows() { /* only words change here, so the field being typed in keeps its cursor */
    [].forEach.call($('rows').children, function (li) {
      var id = li.getAttribute('data-row'), r = S.rows.filter(function (x) { return String(x.id) === id; })[0]; if (!r) return;
      var v = C.V.rows[r.id], it = C.byId['r' + r.id], bad = r.price !== '' && (LS.price(r.price) === null || isNaN(LS.price(r.price))), seen = '';
      li.classList.toggle('is-off', it.off); li.querySelector('[data-on]').checked = !it.off;
      li.querySelector('.app').textContent = r.app.trim(); li.querySelector('.per').textContent = r.per === 'year' ? 'a year' : 'a month';
      li.querySelector('.price').classList.toggle('bad', bad); li.querySelector('.price input').setAttribute('aria-invalid', bad);
      if (S.R && !C.mixed) seen = it.scripts ? ' Your page loads ' + LS.many(it.scripts, 'script') + ' from it.' : '';
      li.querySelector('.why').innerHTML = bad ? '<b>Check the price.</b> Type one number, like 29.90.' : it.off ? '<b>Taken off.</b> The scale no longer counts it.' : '<b class="w-' + v.kind + '">' + WORD[v.kind] + '.</b> ' + esc(v.why + seen);
    });
    $('noRows').hidden = S.rows.length > 0; $('untick').hidden = !S.rows.length;
    $('billFlag').hidden = S.bill !== 'sample'; $('billFlag').innerHTML = S.bill === 'sample' ? '<b>Sample data.</b> This shop and its prices are invented.' : '';
    $('sum').innerHTML = S.rows.length ? '<p class="big">' + esc(LS.cash(C.after.money)) + ' <span>a month</span></p><p class="big">' + esc(LS.cash(C.after.year)) + ' <span>a year</span></p>' +
      (C.after.money !== C.before.money ? '<p>Before: ' + esc(LS.cash(C.before.money)) + ' a month, ' + esc(LS.cash(C.before.year)) + ' a year.</p>' : '') +
      (C.V.doubles.length ? '<p><b>Paid for more than once:</b> ' + esc(C.V.doubles.join(', ')) + '.</p>' : '') : '';
  }

  /* ---------- step 2: the page code ---------- */
  function lines(list) {
    var max = 6;
    return '<ol class="lines">' + list.slice(0, max).map(function (l) { return '<li><b>Line ' + l.line + '</b><code>' + esc(l.raw) + '</code></li>'; }).join('') + '</ol>' + (list.length > max ? '<p class="soft">And ' + (list.length - max) + ' more, on lines ' + esc(list.slice(max, max + 12).map(function (l) { return l.line; }).join(', ')) + (list.length > max + 12 ? ' and further' : '') + '.</p>' : '');
  }
  function drawFound() {
    var box = $('found'), R = S.R, h;
    if (S.error) { box.innerHTML = '<div class="oops"><h3>' + esc(S.error[0]) + '</h3><p>' + esc(S.error[1]) + '</p></div>'; return; }
    if (!R) { box.innerHTML = ''; return; }
    var T = R.total, F = C.F;
    h = '<div class="read"><h2>' + (F.length ? LS.many(F.length, 'thing') + ' to look at' : 'Nothing to report') + '</h2>' +
      (S.code !== 'own' ? '<p class="flag"><b>Sample data.</b> This page is invented' + (C.mixed ? ', so it is not compared with your own bill' : '') + '.</p>' : '') +
      '<p>The tool read ' + LS.many(R.lines, 'line') + (R.isLiquid ? ' of theme code' : '') + ' and found ' + LS.many(T.scripts, 'script') + ', ' + LS.many(T.styles, 'style file') + ', ' + LS.many(T.images, 'picture') + ' and ' + esc(LS.kb(T.bytes)) + ' of code written straight into the page.</p>' +
      '<p class="soft">This shows what is there. It cannot measure speed.</p>' + (!S.rows.length ? '<p class="oops">Fill in your app bill first and this list can also say which tools are not on it. <button class="link" type="button" data-go="bill">Open the app bill</button></p>' : '') + '</div>';
    h += '<div class="finds">' + F.map(function (f, i) {
      var it = f.group ? C.byId['g' + f.group] : null;
      return '<article class="find" data-kind="' + f.kind + '"><h3>' + esc(f.title) + '</h3><p class="sure s' + f.sure + '"><i></i><i></i><i></i>' + LS.SURE[f.sure] + '</p><p>' + esc(f.text) + '</p>' +
        '<details' + (i === 0 ? ' open' : '') + '><summary>' + (f.lines.length === 1 ? 'Show the line' : 'Show the ' + f.lines.length + ' lines') + '</summary>' + lines(f.lines) + '</details>' +
        (it ? '<button class="link" type="button" data-flip="' + esc(it.id) + '">' + (it.off ? 'Put it back on the scale' : 'Take it off the scale') + '</button>' : '') + '</article>';
    }).join('') + '</div>';
    if (!F.length && !R.empty) h += '<p>None of the rules found a leftover, a double or a mistake in this code. That is a good sign for this page. Other pages can differ.</p>';
    h += '<details class="all"' + (S.allOpen ? ' open' : '') + '><summary>Everything this page loads, by tool</summary><ul class="groups">' + R.groups.map(function (g) {
      var it = C.pays[g.id] !== undefined ? C.byId['r' + C.pays[g.id]] : C.byId['g' + g.id], what = g.kind === 'app' ? 'Installed app' : LS.jobName(g.kind);
      return '<li>' + (it ? '<label class="tick"><input type="checkbox" data-on="' + esc(it.id) + '"' + (it.off ? '' : ' checked') + '><span class="hide">Keep on the scale: ' + esc(g.name) + '</span></label>' : '<span class="fixed" aria-hidden="true"></span>') +
        '<div><h3>' + esc(g.name + (g.line ? ', line ' + g.line : '')) + '</h3><p>' + esc([what === g.name ? 'Part of the shop' : what, g.scripts ? LS.many(g.scripts, 'script') : '', g.styles ? LS.many(g.styles, 'style file') : '', g.bytes ? LS.kb(g.bytes) + ' in the page' : ''].filter(Boolean).join(', ')) + '</p>' + (g.items.length ? '<details><summary>Lines</summary>' + lines(g.items) + '</details>' : '') + '</div></li>';
    }).join('') + '</ul></details>';
    box.innerHTML = h;
  }

  /* ---------- everything together ---------- */
  function note() {
    $('sayNote').textContent = S.bill === 'sample' ? 'Invented shop. Tap a box to take it off.' : S.rows.length || S.R ? 'Tap a box to take it off the scale.' : 'Add your apps below. Each one becomes a box.';
    $('mine').hidden = S.bill !== 'sample';
  }
  function draw(all) {
    count(); if (all) { drawChips(); drawRows(); drawFound(); }
    note(); fillRows(); drawWeigh(); if (!S.hold) drawScale(); if (!$('p-list').hidden) LS.drawList(); keep();
  }
  LS.draw = draw;
  function keep() { if (S.tour) return; try { if (S.bill === 'own') localStorage.setItem(KEY, JSON.stringify({ rows: S.rows, off: S.off, money: LS.money, next: S.next })); } catch (e) { /* private window: nothing is kept */ } }
  function tell(t) { $('live').textContent = ''; setTimeout(function () { $('live').textContent = t; }, 60); }

  LS.flip = function (id) {
    if (id === 'more') { go('list'); return; }
    if (S.off[id]) delete S.off[id]; else S.off[id] = true;
    draw(); [].forEach.call(document.querySelectorAll('#found [data-on]'), function (b) { b.checked = !S.off[b.getAttribute('data-on')]; });
    [].forEach.call(document.querySelectorAll('[data-flip="' + id.replace(/[^\w-]/g, '') + '"]'), function (b) { b.textContent = S.off[id] ? 'Put it back on the scale' : 'Take it off the scale'; });
    var it = C.byId[id]; if (it) tell(it.label + (it.off ? ' taken off. ' : ' is back. ') + SAY[S.measure].name + ': ' + SAY[S.measure].full(C.after[S.measure]) + '.');
  };
  LS.addRow = function (job, first) {
    var r = { id: S.next++, job: job, app: '', price: '', per: 'month', unsure: false }, at = -1;
    S.rows.forEach(function (x, i) { if (x.job === job) at = i; });
    if (at > -1) S.rows.splice(at + 1, 0, r); else if (first) S.rows.unshift(r); else S.rows.push(r);
    draw(true); return r;
  };
  function drop(id) { S.rows = S.rows.filter(function (r) { return String(r.id) !== String(id); }); delete S.off['r' + id]; draw(true); }
  LS.measure = function (k) { S.measure = k; drawWeigh(); drawScale(); };

  function go(name, quiet) {
    ['bill', 'code', 'list'].forEach(function (n) { var on = n === name; $('p-' + n).hidden = !on; $('t-' + n).setAttribute('aria-selected', on); $('t-' + n).tabIndex = on ? 0 : -1; });
    if (name === 'list') LS.drawList();
    if (!quiet) { var y = $('work').getBoundingClientRect().top + window.pageYOffset; if (window.innerWidth < 900 ? window.pageYOffset > y : window.pageYOffset > 0) window.scrollTo({ top: window.innerWidth < 900 ? y : 0, behavior: 'auto' }); $('t-' + name).focus({ preventScroll: true }); }
  }
  LS.go = go;

  LS.useCode = function (text, kind) {
    S.error = null; S.allOpen = false;
    Object.keys(S.off).forEach(function (k) { if (k.charAt(0) === 'g') delete S.off[k]; });
    if (!text.trim()) { S.R = null; S.code = null; S.error = ['There is no code here yet', 'Paste the code of your page in the field above, then press the button again.']; draw(true); return; }
    var R = LS.read(text);
    if (R.empty) {
      S.R = null; S.code = null;
      S.error = R.address ? ['This is an address, not the code', 'This tool does not open web pages. Open the address yourself, choose "View page source", then copy the code.'] : ['We found no page code in this text', 'It looks like plain words. In the page source you should see lines that begin with "<script" and "<link". Copy those.'];
      draw(true); return;
    }
    if (kind === 'own' && S.bill === 'sample') { S.bill = 'own'; S.rows = []; S.off = {}; tell('The sample bill is cleared so that it does not mix with your page.'); }
    S.R = R; S.code = kind; draw(true);
  };
  function sample(kind) {
    var page = kind === 'tidy' ? LS.cleanPage() : LS.samplePage(); $('code').value = page;
    if (S.bill === 'sample') { S.rows = kind === 'tidy' ? LS.cleanBill() : LS.sampleBill(); S.off = {}; }
    LS.useCode(page, kind);
  }
  LS.sampleShop = function () { S.bill = 'sample'; S.off = {}; S.measure = 'money'; LS.money = 'USD'; $('cur').value = 'USD'; sample('heavy'); };
  LS.ownShop = function (quiet) { S.bill = 'own'; S.rows = []; S.off = {}; S.R = null; S.code = null; S.error = null; S.measure = 'money'; $('code').value = ''; if (!quiet) draw(true); };

  /* the bill of an earlier visit, if there is one */
  function load() {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }
    if (!saved || !Array.isArray(saved.rows) || !saved.rows.length) return false;
    LS.ownShop(true); S.next = +saved.next || 1; LS.money = LS.MONEY[saved.money] ? saved.money : 'USD'; $('cur').value = LS.money;
    S.rows = saved.rows.filter(function (r) { return r && LS.job(r.job); }).map(function (r) { return { id: +r.id || S.next++, job: r.job, app: String(r.app || '').slice(0, 60), price: String(r.price || '').slice(0, 16), per: r.per === 'year' ? 'year' : 'month', unsure: !!r.unsure }; });
    S.rows.forEach(function (r) { S.next = Math.max(S.next, r.id + 1); if (saved.off && saved.off['r' + r.id]) S.off['r' + r.id] = true; });
    draw(true);
    return true;
  }
  LS.mine = function () { if (!load()) LS.ownShop(); };

  /* ---------- events ---------- */
  function start() {
    scale = LS.Scale($('stage'), { tap: function (id) { if (!S.tour) LS.flip(id); }, name: 'The shop on its scale. Press a box to take it off or put it back.', words: function (b) { return b.label + ', ' + b.value + (b.id === 'more' ? '' : b.off ? ', taken off' : ', on the scale'); } });
    LS.scale = scale;
    $('cur').innerHTML = Object.keys(LS.MONEY).map(function (k) { return '<option value="' + k + '">' + LS.MONEY[k] + '</option>'; }).join('');
    $('knownN').textContent = LS.knownTools.length; $('known').textContent = LS.knownTools.map(function (t) { return t.name; }).sort(function (a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; }).join(', ') + '.';
    S.tour = location.hash === '#tour';
    if (S.tour || !load()) LS.sampleShop();

    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button,[data-go]') : null, d; if (!b) return;
      if ((d = b.getAttribute('data-go'))) go(d);
      else if ((d = b.getAttribute('data-weigh'))) { LS.measure(d); document.querySelector('[data-weigh="' + d + '"]').focus(); }
      else if ((d = b.getAttribute('data-job'))) {
        var mine = S.rows.filter(function (r) { return r.job === d; });
        if (mine.length) { mine.forEach(function (r) { S.rows = S.rows.filter(function (x) { return x !== r; }); delete S.off['r' + r.id]; }); draw(true); document.querySelector('[data-job="' + d + '"]').focus(); }
        else { var n = LS.addRow(d); field(n.id); }
      }
      else if ((d = b.getAttribute('data-twin'))) { var r = S.rows.filter(function (x) { return String(x.id) === d; })[0]; if (r) { r.open = false; field(LS.addRow(r.job).id); } }
      else if ((d = b.getAttribute('data-del'))) { drop(d); $('t-bill').focus({ preventScroll: true }); }
      else if ((d = b.getAttribute('data-flip'))) LS.flip(d);
    });
    function field(id) { var f = document.querySelector('[data-row="' + id + '"] [data-f="price"]'); if (f) { f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center', behavior: LS.calm() ? 'auto' : 'smooth' }); } }
    document.addEventListener('change', function (e) { var d = e.target.getAttribute && e.target.getAttribute('data-on'); if (d) LS.flip(d); });
    $('rows').addEventListener('input', function (e) {
      var f = e.target.getAttribute('data-f'), li = e.target.closest('[data-row]'), r; if (!f || !li) return;
      r = S.rows.filter(function (x) { return String(x.id) === li.getAttribute('data-row'); })[0]; if (!r) return;
      r[f] = f === 'unsure' ? e.target.checked : e.target.value; count(); drawFound(); draw();
    });
    $('rows').addEventListener('change', function (e) { /* "HK$ 1,250.50" becomes 1250.50 once you leave the field */
      if (e.target.getAttribute('data-f') !== 'price') return; var v = LS.price(e.target.value), t; if (v === null || isNaN(v)) return;
      t = v % 1 ? v.toFixed(2) : String(v); if (t !== e.target.value) { e.target.value = t; e.target.dispatchEvent(new Event('input', { bubbles: true })); }
    });
    $('rows').addEventListener('toggle', function (e) { var li = e.target.closest('[data-row]'); S.rows.forEach(function (r) { if (li && String(r.id) === li.getAttribute('data-row')) r.open = e.target.open; }); }, true);
    $('found').addEventListener('toggle', function (e) { if (e.target.classList.contains('all')) S.allOpen = e.target.open; }, true);
    $('cur').addEventListener('change', function () { LS.money = this.value; draw(true); });
    $('mine').addEventListener('click', function () { LS.mine(); go('bill', true); $('work').scrollIntoView({ behavior: LS.calm() ? 'auto' : 'smooth' }); $('work').focus({ preventScroll: true }); });
    $('read').addEventListener('click', function () { LS.useCode($('code').value, 'own'); show(); });
    $('code').addEventListener('paste', function () { setTimeout(function () { LS.useCode($('code').value, 'own'); show(); }, 30); });
    $('heavy').addEventListener('click', function () { sample('heavy'); show(); }); $('tidy').addEventListener('click', function () { sample('tidy'); show(); });
    function show() { $('found').scrollIntoView({ block: 'start', behavior: LS.calm() ? 'auto' : 'smooth' }); }
    $('file').addEventListener('change', function () {
      var f = this.files && this.files[0], r = new FileReader(); this.value = ''; if (!f) return;
      if (f.size > 8e6) { S.R = null; S.error = ['This file is too large', 'The tool reads files up to 8 MB. The code of one page is far smaller.']; draw(true); return; }
      r.onload = function () { $('code').value = String(r.result).slice(0, 8e6); LS.useCode($('code').value, 'own'); show(); };
      r.onerror = function () { S.error = ['We could not open this file', 'Try to open it in a text editor, then copy and paste its text.']; draw(true); };
      r.readAsText(f);
    });
    var sureClear = 0;
    $('clear').addEventListener('click', function () { var b = this; if (Date.now() - sureClear > 5000) { sureClear = Date.now(); b.textContent = 'Press again to clear everything'; setTimeout(function () { b.textContent = 'Clear my data'; }, 5000); return; } sureClear = 0; b.textContent = 'Cleared'; try { localStorage.removeItem(KEY); } catch (e) { /* nothing was kept */ } LS.ownShop(); go('bill'); tell('Everything is cleared.'); });
    $('dock').addEventListener('click', function () { $('sky').scrollIntoView({ behavior: LS.calm() ? 'auto' : 'smooth' }); });
    if (window.IntersectionObserver) new IntersectionObserver(function (l) { $('dock').classList.toggle('on', !l[0].isIntersecting); }, { rootMargin: '-80px 0px 0px 0px' }).observe($('stage'));
    document.querySelector('.tabs').addEventListener('keydown', function (e) {
      var n = ['bill', 'code', 'list'], i = n.indexOf(document.activeElement.id.slice(2)), k = { ArrowRight: 1, ArrowLeft: 2 }[e.key]; if (i < 0 || !k) return; e.preventDefault(); go(n[(i + k) % 3]);
    });
    n3('t-bill', 'bill'); n3('t-code', 'code'); n3('t-list', 'list');
    function n3(id, n) { $(id).addEventListener('click', function () { go(n); }); }
    var wide = window.innerWidth; window.addEventListener('resize', function () { if (window.innerWidth !== wide) { wide = window.innerWidth; drawScale(); } });
  }
  document.addEventListener('DOMContentLoaded', start);
})();
;