/* house.js */
/* house.js: the open doll's house, drawn as one SVG out of flat building blocks.
   The picture is live: it shows the class that was found, the family that is coming,
   the letters that wait in the office and the questions that have no answer yet.
   House.svg(o) returns markup; House.places(o) says where the five room labels go (in %). */
(function (root) {
  'use strict';

  var C = {
    tomato: '#D63F2A', tomatoD: '#B02F1D', tomatoL: '#FAD5CB',
    sun: '#FFC93C', sunD: '#E3A61B', sunL: '#FFEBB0',
    sky: '#7FC6EC', skyD: '#1F6C9A', skyL: '#CFEAF8',
    leaf: '#58AE6E', leafD: '#2B7A45', leafL: '#D4ECD0',
    wood: '#EBCBA0', woodD: '#D2A872', woodDD: '#A97B48',
    ink: '#26324F', white: '#FFFFFF', board: '#2C5B4C', attic: '#FFF6DF'
  };

  /* ---- small drawing helpers: every shape is a block ---- */
  function r(x, y, w, h, f, rx) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function c(x, y, q, f) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(q) + '" fill="' + f + '"/>'; }
  function p(d, f, more) { return '<path d="' + d + '" fill="' + f + '"' + (more || '') + '/>'; }
  function poly(a, f, cls) { return '<polygon points="' + a.map(function (q) { return n(q[0]) + ',' + n(q[1]); }).join(' ') + '" fill="' + f + '"' + (cls ? ' class="' + cls + '"' : '') + '/>'; }
  function n(v) { return Math.round(v * 10) / 10; }
  function dome(x, y, q, f) { return p('M' + n(x - q) + ' ' + n(y) + 'A' + q + ' ' + q + ' 0 0 1 ' + n(x + q) + ' ' + n(y) + 'Z', f); }
  function bowl(x, y, q, f) { return p('M' + n(x - q) + ' ' + n(y) + 'A' + q + ' ' + q + ' 0 0 0 ' + n(x + q) + ' ' + n(y) + 'Z', f); }
  function arch(x, y, w, h, f) { return p('M' + n(x) + ' ' + n(y + h) + 'V' + n(y + w / 2) + 'A' + n(w / 2) + ' ' + n(w / 2) + ' 0 0 1 ' + n(x + w) + ' ' + n(y + w / 2) + 'V' + n(y + h) + 'Z', f); }

  /* a wooden peg doll, x = middle, y = floor, h = height */
  function peg(x, y, h, col, hair) {
    var w = h * 0.5, b = h * 0.6, q = h * 0.22, cy = y - b - q * 0.62;
    return arch(x - w / 2, y - b, w, b, col) + c(x, cy, q, C.wood) +
      p('M' + n(x - q) + ' ' + n(cy) + 'A' + n(q) + ' ' + n(q) + ' 0 0 1 ' + n(x + q) + ' ' + n(cy) + 'Q' + n(x) + ' ' + n(cy - q * 0.75) + ' ' + n(x - q) + ' ' + n(cy) + 'Z', hair || C.ink) +
      c(x - q * 0.36, cy + q * 0.18, Math.max(1, q * 0.12), C.ink) + c(x + q * 0.36, cy + q * 0.18, Math.max(1, q * 0.12), C.ink);
  }
  /* a hanging lamp and the light it throws; the light is only seen in the lit room */
  function lamp(x, top, floor, spread, col) {
    return '<g class="glow">' + poly([[x - 15, top + 37], [x + 15, top + 37], [x + spread, floor], [x - spread, floor]], C.white) + '</g>' +
      r(x - 1.2, top, 2.4, 24, C.ink) + '<g class="bulb">' + c(x, top + 38, 7, C.white) + '</g>' + dome(x, top + 39, 17, col || C.tomato);
  }
  function letter(x, y, w, f) { var h = w * 0.66; return r(x, y, w, h, f || C.white, 1) + p('M' + n(x) + ' ' + n(y) + 'L' + n(x + w / 2) + ' ' + n(y + h * 0.62) + 'L' + n(x + w) + ' ' + n(y) + 'Z', 'rgba(38,50,79,.16)'); }
  function ply(x, y, w, h) { /* cut edge of plywood */
    var s = r(x, y, w, h, C.wood);
    if (w > h) s += r(x, y + h * 0.3, w, 1.4, C.woodD) + r(x, y + h * 0.66, w, 1.4, C.woodD);
    else s += r(x + w * 0.3, y, 1.4, h, C.woodD) + r(x + w * 0.66, y, 1.4, h, C.woodD);
    return s;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }

  /* the paper boat of the sample school */
  function boat(x, y, s) {
    return poly([[x - s, y], [x + s, y], [x + s * 0.62, y + s * 0.52], [x - s * 0.62, y + s * 0.52]], C.tomato) +
      poly([[x - s * 0.52, y - s * 0.06], [x, y - s * 0.86], [x, y - s * 0.06]], C.sun) +
      poly([[x + s * 0.06, y - s * 0.86], [x + s * 0.58, y - s * 0.06], [x + s * 0.06, y - s * 0.06]], C.sky);
  }

  var FAMILY = [C.tomato, C.skyD, C.leafD, C.sunD], KIDS = [C.sun, C.leaf, C.sky, C.tomato], HAIR = [C.ink, '#7A4A2A', C.ink, '#B9762F'];

  /* geometry shared by the drawing and by the labels */
  function geo(o) {
    var H = o.H || 150, S = o.S === undefined ? 46 : o.S, R = 150, t = 10, W = 680;
    var y1 = S + R + t, y2 = y1 + H + t, g = y2 + H;
    return { W: W, S: S, R: R, H: H, t: t, L: 50, M: 335, N: 345, E: 630, y1: y1, y2: y2, g: g, T: g + t + (o.grass === undefined ? 24 : o.grass) };
  }

  function room(id, o, wall, body) {
    var lit = o.lit === id || o.lit === 'all';
    return '<g class="room r-' + id + (lit ? ' lit' : '') + '" data-room="' + id + '">' + wall + body + '</g>';
  }

  function svg(o) {
    o = o || {};
    var G = geo(o), H = G.H, s = '', f1 = G.y1 + H, f2 = G.y2 + H, W1 = G.M - G.L, i, x, y;

    /* outside: trees, chimney, grass */
    s += r(-400, G.g + G.t - 4, G.W + 800, G.T - G.g - G.t + 4, C.leaf);
    s += r(14, G.g - 60, 8, 72, C.woodDD) + c(18, G.g - 74, 26, C.leaf) + c(4, G.g - 52, 16, C.leafD);
    s += r(657, G.g - 44, 7, 56, C.woodDD) + poly([[634, G.g - 36], [661, G.g - 104], [688, G.g - 36]], C.leafD) + poly([[640, G.g - 62], [661, G.g - 116], [682, G.g - 62]], C.leaf);
    s += r(520, G.S - 14, 38, 80, C.woodDD) + r(514, G.S - 22, 50, 12, C.ink);
    /* roof, and the two posts that hold the school's sign */
    s += r(236, G.S - 30, 6, 40, C.ink) + r(438, G.S - 30, 6, 40, C.ink);
    s += poly([[8, G.S + G.R], [178, G.S], [502, G.S], [672, G.S + G.R]], C.tomato);
    for (i = 1; i < 5; i++) { y = G.S + i * 30; x = 170 * i * 30 / G.R; s += r(178 - x, y, 324 + 2 * x, 2, C.tomatoD).replace('<rect', '<rect class="tile"'); }

    /* attic: the office */
    var ax = [[96, G.S + G.R], [214, G.S + 24], [466, G.S + 24], [584, G.S + G.R]], af = G.S + G.R;
    var pig = '', counts = o.letters || [0, 0, 0, 0, 0, 0], px = 354, py = af - 88, cw = 29, ch = 25;
    pig += r(px - 5, py - 5, cw * 3 + 14, ch * 2 + 14, C.woodDD);
    for (i = 0; i < 6; i++) {
      x = px + (i % 3) * (cw + 2); y = py + Math.floor(i / 3) * (ch + 4);
      pig += r(x, y, cw, ch, C.woodD);
      var k = Math.min(3, counts[i]);
      for (var j = 0; j < k; j++) pig += letter(x + 3 + j * 2, y + ch - 17 - j * 3.4, 21, j === k - 1 ? C.white : '#E6EAF1');
    }
    pig += r(px + 4, py + ch * 2 + 9, 6, af - (py + ch * 2 + 9), C.woodDD) + r(px + cw * 3 - 8, py + ch * 2 + 9, 6, af - (py + ch * 2 + 9), C.woodDD);
    var desk = r(222, af - 38, 104, 8, C.woodDD) + r(230, af - 30, 8, 30, C.woodDD) + r(296, af - 30, 22, 30, C.sky) + r(303, af - 19, 8, 3, C.ink);
    var lap = r(262, af - 62, 34, 22, C.ink, 2) + r(265, af - 59, 28, 16, C.skyL) + r(256, af - 41, 46, 3.4, C.ink);
    var mail = o.waiting ? c(327, af - 84, 0, C.tomato) : '';
    s += room('office', o, poly(ax, C.attic, 'wall'),
      lamp(338, G.S + 24, af, 104, C.leafD) + '<g class="things">' + peg(248, af - 36, 58, C.leafD, HAIR[0]) + desk + lap + pig + mail +
      p('M 500 ' + af + ' v -34 a 13 13 0 0 1 26 0 v 34 z', C.tomato) + r(504, af - 14, 18, 3, C.white) + '</g>');
    s += ply(30, af, 620, G.t);

    /* walls and floors */
    var shell = ply(G.L - G.t, G.y1, G.t, f2 - G.y1) + ply(G.E, G.y1, G.t, f2 - G.y1) + ply(G.M, G.y1, G.t, f2 - G.y1) + ply(G.L - G.t, f1, G.E - G.L + 2 * G.t, G.t);

    /* classroom */
    x = G.L; y = G.y1;
    var bx = x + 104, by = y + 30, bw = 134, bh = Math.min(84, H - 72);
    var cls = r(bx - 5, by - 5, bw + 10, bh + 10, C.woodDD) + r(bx, by, bw, bh, C.board) + r(bx + bw - 38, by + bh + 1, 22, 4, C.white);
    var t1 = o.board ? o.board[0] : '', t2 = o.board ? o.board[1] : '';
    cls += '<text x="' + (bx + bw / 2) + '" y="' + n(by + bh * 0.5 + 4) + '" class="chalk" text-anchor="middle" font-size="' + (String(t1).length > 9 ? 19 : String(t1).length > 5 ? 26 : 38) + '">' + esc(t1) + '</text>' +
      '<text x="' + (bx + bw / 2) + '" y="' + n(by + bh - 10) + '" class="chalk" text-anchor="middle" font-size="' + (String(t2).length > 15 ? 14 : 18) + '">' + esc(t2) + '</text>';
    cls += r(x + 14, f1 - 34, 92, 8, C.tomato) + r(x + 22, f1 - 26, 8, 26, C.woodDD) + r(x + 90, f1 - 26, 8, 26, C.woodDD);
    cls += r(x + 24, f1 - 52, 18, 18, C.sun) + dome(x + 58, f1 - 34, 11, C.leaf) + poly([[x + 78, f1 - 34], [x + 88, f1 - 53], [x + 98, f1 - 34]], C.skyD);
    cls += peg(x + 186, f1, 35, C.sun, HAIR[1]) + peg(x + 212, f1, 35, C.leaf, HAIR[0]) + peg(x + 262, f1, 62, C.tomato, HAIR[0]);
    s += room('class', o, r(x, y, W1, H, C.skyL).replace('<rect', '<rect class="wall"'), lamp(x + 62, y, f1, 60, C.sun) + '<g class="things">' + cls + '</g>');

    /* library */
    x = G.N; var lib = '', sx = x + 158, sh = H - 34, rows = 3, rh = (sh - 6) / rows;
    lib += r(sx, f1 - sh, 112, sh, C.woodDD);
    var hues = [[C.tomato, C.sun, C.leafD, C.skyD, C.white, C.tomato, C.sun], [C.skyD, C.white, C.tomato, C.leaf, C.sun, C.skyD], [C.leafD, C.sun, C.sky, C.tomato, C.white, C.leaf, C.skyD]], ws = [[11, 9, 14, 10, 8, 13, 10], [13, 9, 11, 14, 10, 12], [9, 13, 10, 12, 9, 11, 10]];
    for (i = 0; i < rows; i++) {
      var yy = f1 - sh + 6 + i * rh; lib += r(sx + 6, yy, 100, rh - 6, C.woodD); x = sx + 9;
      hues[i].forEach(function (h, k2) { var hh = (rh - 6) * (0.7 + ((k2 * 7 + i * 5) % 4) * 0.09); lib += r(x, yy + rh - 6 - hh, ws[i][k2], hh, h); x += ws[i][k2] + 1.6; });
    }
    x = G.N;
    lib += c(x + 134, f1 - 40, 14, C.sky) + p('M' + (x + 126) + ' ' + (f1 - 51) + ' q 14 4 8 14 q 8 6 2 10 q -14 -4 -16 -12 z', C.leaf) + r(x + 131, f1 - 26, 6, 10, C.woodDD) + r(x + 122, f1 - 17, 24, 17, C.sun);
    lib += dome(x + 64, f1, 38, C.leafD) + r(x + 26, f1 - 10, 76, 10, C.leaf) + peg(x + 64, f1 - 8, 46, C.sky, HAIR[3]) + p('M' + (x + 44) + ' ' + (f1 - 22) + ' l 20 5 l 20 -5 v 13 l -20 5 l -20 -5 z', C.white) + r(x + 63.3, f1 - 17, 1.4, 13, C.woodD);
    for (i = 0; i < Math.min(3, o.notes || 0); i++) {
      lib += '<g transform="rotate(' + [-5, 4, -2][i] + ' ' + (x + 78 + i * 27) + ' ' + (G.y1 + 54) + ')">' + r(x + 66 + i * 27, G.y1 + 42, 23, 26, C.white) + r(x + 66 + i * 27, G.y1 + 42, 23, 5, C.tomato) + '<text x="' + (x + 77.5 + i * 27) + '" y="' + (G.y1 + 64) + '" text-anchor="middle" font-size="17" class="ask">?</text></g>';
    }
    s += room('library', o, r(x, G.y1, W1, H, C.leafL).replace('<rect', '<rect class="wall"'), lamp(x + 128, G.y1, f1, 80, C.skyD) + '<g class="things">' + lib + '</g>');

    /* hall */
    x = G.L; y = G.y2; var hall = '';
    var flags = [C.tomato, C.leafD, C.skyD, C.white, C.tomato, C.leafD, C.skyD];
    for (i = 0; i < 7; i++) hall += poly([[x + 146 + i * 19, y + 8 + Math.sin(i / 6 * Math.PI) * 7], [x + 162 + i * 19, y + 8 + Math.sin((i + 0.85) / 6 * Math.PI) * 7], [x + 154 + i * 19, y + 25 + Math.sin((i + 0.4) / 6 * Math.PI) * 7]], flags[i]);
    var dx = x + 214, dy = y + 44;
    hall += r(dx, dy, 52, 52, C.white, 3) + r(dx, dy, 52, 15, C.tomato, 3) + r(dx, dy + 9, 52, 6, C.tomato) + '<text x="' + (dx + 26) + '" y="' + (dy + 43) + '" text-anchor="middle" font-size="27" class="day">' + esc(o.day || '') + '</text>';
    hall += r(x + 18, y + 56, 88, 5, C.woodDD);
    [C.tomato, C.skyD, C.leaf].forEach(function (h, k3) { hall += r(x + 30 + k3 * 28, y + 56, 4, 12, C.woodDD) + p('M' + (x + 21 + k3 * 28) + ' ' + (y + 88) + ' v -12 a 11 11 0 0 1 22 0 v 12 z', h); });
    hall += r(x + 200, f2 - 20, 74, 8, C.woodDD) + r(x + 208, f2 - 12, 7, 12, C.woodDD) + r(x + 259, f2 - 12, 7, 12, C.woodDD);
    hall += '<g class="family">' + family(o, x + 118, f2) + '</g>';
    s += room('hall', o, r(x, y, W1, H, C.sunL).replace('<rect', '<rect class="wall"'), lamp(x + 126, y, f2, 90, C.leafD) + '<g class="things">' + hall + '</g>');

    /* front door */
    x = G.N; var door = '', dw = 78, dh = Math.min(118, H - 24), ox = x + 178;
    door += arch(ox - 7, f2 - dh - 7, dw + 14, dh + 7, C.white) + arch(ox, f2 - dh, dw, dh, C.leafD) + c(ox + dw / 2, f2 - dh + 38, 17, C.skyL) + r(ox + dw / 2 - 1.4, f2 - dh + 21, 2.8, 34, C.leafD) + r(ox + dw / 2 - 17, f2 - dh + 36.6, 34, 2.8, C.leafD) + c(ox + dw - 14, f2 - 48, 4.5, C.sun) + r(ox + 14, f2 - 26, dw - 28, 6, C.sun);
    door += r(ox - 8, f2 - 5, dw + 16, 5, C.woodDD);
    door += c(x + 142, y + 48, 19, C.white) + c(x + 142, y + 48, 15.5, '#F2F6FA') + r(x + 141, y + 36, 2.4, 13, C.ink) + r(x + 142, y + 47, 10, 2.4, C.ink);
    door += r(x + 140, f2 - 30, 20, 30, C.skyD) + p('M' + (x + 144) + ' ' + (f2 - 30) + ' l 3 -30 l 5 0 l 3 30 z', C.tomato) + p('M' + (x + 148) + ' ' + (f2 - 60) + ' v -6 a 4 4 0 0 1 8 0', 'none', ' stroke="' + C.woodDD + '" stroke-width="3" stroke-linecap="round"');
    door += peg(x + 38, f2, 62, C.skyD, HAIR[0]) + r(x + 46, f2 - 32, 17, 22, C.woodDD, 2) + r(x + 48.5, f2 - 28, 12, 16, C.white);
    if (o.arrived) door += '<g class="family">' + family({ adults: o.arrived[0], kids: o.arrived[1] }, x + 102, f2, 0.86) + '</g>';
    s += room('door', o, r(x, y, W1, H, C.tomatoL).replace('<rect', '<rect class="wall"'), lamp(x + 88, y, f2, 84, C.sunD) + '<g class="things">' + door + '</g>');

    s += shell + ply(18, f2, 644, G.t);
    if (o.fly) s += '<g class="fly">' + letter(-15, -10, 30, C.white) + '</g>';
    return '<svg class="house-svg" viewBox="0 0 ' + G.W + ' ' + G.T + '" aria-hidden="true" focusable="false">' + s + '</svg>';
  }

  /* the family that is coming: up to four grown-ups and four children, closer together when there are many */
  function family(o, mid, floor, k) {
    k = k || 1; var a = Math.min(4, o.adults || 0), b = Math.min(4, o.kids || 0), s = '', x, i, gap = (a + b > 4 ? 25 : 31) * k, wide = (a + b - 1) * gap;
    x = mid - wide / 2;
    for (i = 0; i < a; i++) { s += peg(x, floor, 64 * k, FAMILY[i], HAIR[i]); x += gap; }
    for (i = 0; i < b; i++) { s += peg(x, floor, 40 * k, KIDS[i], HAIR[(i + 1) % 4]); x += gap; }
    return s;
  }

  /* top left corner of each room, in percent, for the label buttons */
  function places(o) {
    var G = geo(o || {}), W = G.W, T = G.T;
    function q(x, y, w, h) { return { left: x / W * 100, top: y / T * 100, width: w / W * 100, height: h / T * 100 }; }
    return { office: q(96, G.S + 24, 488, G.R - 24), 'class': q(G.L, G.y1, 285, G.H), library: q(G.N, G.y1, 285, G.H), hall: q(G.L, G.y2, 285, G.H), door: q(G.N, G.y2, 285, G.H), ratio: W / T };
  }

  root.House = { svg: svg, places: places, colours: C, peg: peg, boat: boat, letter: letter, arch: arch, dome: dome };
})(window);
;
/* app.js */
/* app.js: the frame of the tool. It keeps the state, switches side, room and language,
   draws the house and the open room, and handles the sheet, the messages and downloads.
   What stands in each room is in family.js and school.js; the texts are in lang-*.js. */
(function () {
  'use strict';
  var R = window.Rules, STORE = 'opendaykit-2', K = window.ODK = { views: { family: {}, school: {} }, acts: {}, ins: {}, tour: false };
  var ROOMS = ['class', 'hall', 'library', 'door', 'office'], CODES = { en: 'en', tc: 'zh-Hant-HK', sc: 'zh-Hans', fr: 'fr' };
  var $ = K.$ = function (q, el) { return (el || document).querySelector(q); };
  K.ROOMS = ROOMS; K.CODES = CODES; K.STEPS = ['asked', 'booked', 'visited', 'offered', 'accepted', 'notnow'];

  /* ---------- words ---------- */
  var esc = K.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  K.fill = function (s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; }); };
  K.in = function (lang, key, v) { var x = L10N[lang][key]; if (x === undefined) { x = L10N.en[key]; if (x === undefined) return '[' + key + ']'; } return typeof x === 'function' ? x(v) : K.fill(x, v); };
  var tr = K.tr = function (key, v) { return K.in(K.S.lang, key, v); };        /* plain text */
  var T = K.T = function (key, v) { return esc(tr(key, v)); };                 /* safe to put in the page */
  K.f = function (lang) { return L10N[lang || K.S.lang].f; };
  /* a text kept in several languages: the asked one, or else the one it was written in */
  K.say = function (o, lang, src) { lang = lang || K.S.lang; return (o && (o[lang] || o[src || 'en'] || o.en || o.tc || o.sc || o.fr)) || ''; };
  K.school = function (lang) { return K.say(K.S.school.name, lang); };
  K.className = function (c, lang) { if (!c || typeof c === 'string') return K.in(lang || K.S.lang, 'primary'); var x = c.name && c.name[lang || K.S.lang]; return !x ? c.code : (lang || K.S.lang) === 'fr' ? c.code + ' (' + x + ')' : c.code + ' ' + x; };
  K.type = function (id) { return R.typeById(K.S.school, id) || { name: { en: id }, text: {} }; };
  K.answerText = function (a, lang) {                                          /* puts the numbers and the address into an answer */
    var s = K.say(a.a, lang, a.src), sc = K.S.school, v = { address: K.say(sc.address, lang), way: K.say(sc.way, lang) }, k;
    for (k in a.facts || {}) v[k] = lang === 'fr' ? String(a.facts[k]).replace(/(\d),(?=\d{3}\b)/g, '$1\u00a0') : a.facts[k];
    return K.fill(s, v);
  };
  K.when = function (v, lang, how) { var f = K.f(lang); return f.date(v.date, how) + f.join + f.time(v.time); };
  K.classOf = function (f) { return R.findClass(K.S.school, f.by, f.bm, f.bd, K.S.day); };
  K.classLine = function (f, lang) { var r = f.by && f.bm ? K.classOf(f) : { state: 'none' }; if (r.state === 'line') r = r.b.state === 'ok' ? r.b : r.a; return r.state !== 'ok' ? '' : K.className(r.cls, lang) + K.f(lang).join + K.f(lang).month(r.year, K.S.school.startM); };
  K.icon = function (name) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>'; };
  var ICONS = {
    'class': '<path d="M0 2 h24 v15 h-24 z" fill="#EBCBA0"/><path d="M2 4 h20 v11 h-20 z" fill="#2C5B4C"/><path d="M6 8 h8 v2 h-8 z M6 12 h5 v2 h-5 z" fill="#fff"/><path d="M5 16 h2.4 v5 h-2.4 z M16.600 16 h2.4 v5 h-2.4 z" fill="#A97B48"/>',
    hall: '<path d="M3 4 h18 v17 h-18 z" fill="#fff"/><path d="M3 4 h18 v6 h-18 z" fill="#D63F2A"/><path d="M7 13 h4 v4 h-4 z" fill="#26324F"/>',
    library: '<path d="M2 5 l10 2.500 l10 -2.500 v13 l-10 2.500 l-10 -2.500 z" fill="#fff"/><path d="M11.200 7.300 h1.600 v13 h-1.600 z" fill="#2B7A45"/><path d="M15 9 h1 l4 -1 v5 l-5 1.200 z" fill="#58AE6E"/>',
    door: '<path d="M3 23 v-13 a9 9 0 0 1 18 0 v13 z" fill="#fff"/><path d="M5 23 v-13 a7 7 0 0 1 14 0 v13 z" fill="#2B7A45"/><circle cx="15.500" cy="14" r="1.500" fill="#FFC93C"/>',
    office: '<path d="M2 6 h20 v13 h-20 z" fill="#fff"/><path d="M2 6 l10 8 l10 -8 z" fill="#7FC6EC"/>'
  };

  /* ---------- state ---------- */
  function guess() { var a = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']); for (var i = 0; i < a.length; i++) { var l = String(a[i]).toLowerCase(); if (/^zh.*(hant|hk|tw|mo)/.test(l) || /^yue/.test(l)) return 'tc'; if (/^zh/.test(l)) return 'sc'; if (/^fr/.test(l)) return 'fr'; if (/^en/.test(l)) return 'en'; } return 'en'; }
  function fresh(lang) {
    var day = R.today(), m = Sample.make(day, Date.now());
    return { v: 2, day: day, touched: false, side: 'family', room: 'class', lang: lang || guess(), school: m.school, answers: m.answers, families: m.families, questions: m.questions, asks: m.asks, me: newMe(m.school, m.families, day), view: newView() };
  }
  function newMe(school, fams, day) {
    var y = R.nextStart(school, day), s = R.slots(school, fams, R.add(day, school.notice), 90).filter(function (x) { return x.type === 'group' && x.free > 2; })[0];
    return { by: y - 3, bm: 5, bd: null, type: 'group', slot: s ? s.key : '', ad: 2, ki: 1, parent: '', child: '', ch: 'wa', to: '', q: '', fam: null, moving: false, err: {}, sentQ: [] };
  }
  function newView() { return { tab: 'list', step: 'wait', open: '', day: '', query: '', more: false, door: 'sheet', range: 30, ml: {} }; }
  function store() { if (K.tour) return; try { localStorage.setItem(STORE, JSON.stringify(K.S)); } catch (e) { /* private window: the tool works without memory */ } }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE)); if (!s || s.v !== 2 || !s.school || !s.families) return null;
      var day = R.today();
      if (s.day !== day) {                                                     /* another day: move the sample families along, keep what the visitor made */
        var m = Sample.make(day, Date.now()), had = {}; s.families.forEach(function (f) { had[f.id] = 1; });
        s.families = m.families.filter(function (f) { return had[f.id]; }).concat(s.families.filter(function (f) { return !f.smp; }));
        s.questions = m.questions.filter(function (q) { return had[q.fam] && s.questions.some(function (o) { return o.id === q.id; }); }).concat(s.questions.filter(function (q) { return !q.smp; }));
        s.asks = m.asks.concat(s.asks.filter(function (a) { return !a.smp; })); s.day = day; s.view = newView(); if (!s.me.fam) s.me.slot = '';
      }
      s.me.err = {}; return s;
    } catch (e) { return null; }
  }
  K.reset = function (lang) { K.S = fresh(lang); };
  K.fam = function (id) { return K.S.families.filter(function (f) { return f.id === id; })[0]; };
  K.answer = function (id) { return K.S.answers.filter(function (a) { return a.id === id; })[0]; };
  /* every change goes through here: remember, draw again, and offer Undo when asked */
  K.change = function (fn, note) {
    var before = note && note.undo ? JSON.stringify(K.S) : null; fn(K.S); K.S.touched = true; K.draw(); store();
    if (note) K.toast(note.say, before ? function () { K.S = JSON.parse(before); K.draw(); store(); } : null);
  };
  K.keep = function () { K.S.touched = true; store(); };

  /* ---------- the house ---------- */
  function houseData() {
    var S = K.S, r = R.findClass(S.school, S.me.by, S.me.bm, S.me.bd, S.day), f = K.f(), my = K.fam(S.me.fam), v = my && my.visit ? my.visit : S.me.slot ? { date: S.me.slot.split('|')[1] } : null;
    if (r.state === 'line') r = r.a;
    var board = r.state === 'ok' ? [r.cls.code, f.monthShort(r.year, S.school.startM)] : r.state === 'old' ? ['✓', ''] : ['?', ''];
    return { lit: S.room, H: window.innerWidth < 760 ? 138 : 168, S: 58, grass: 14, board: board, adults: my ? my.ad : S.me.ad, kids: my ? my.ki : S.me.ki, day: v ? +v.date.split('-')[2] : '', arrived: my && my.visit ? [my.ad, my.ki] : null,
      notes: S.questions.length, letters: K.STEPS.map(function (s) { return S.families.filter(function (x) { return x.step === s; }).length; }) };
  }
  function house() {
    var o = houseData(), P = House.places(o), S = K.S, box = $('#house'), wait = K.waiting().length, sig = o.H;
    if (box.getAttribute('data-h') !== String(sig)) {
      box.setAttribute('data-h', sig); box.style.aspectRatio = P.ratio;
      box.innerHTML = '<div class="pic">' + House.svg(o) + '</div>' + '<h1 class="sign" id="sign"></h1>' + ROOMS.map(function (id) { var q = P[id]; return '<button type="button" class="spot s-' + id + '" data-do="room" data-room="' + id + '" style="left:' + q.left.toFixed(2) + '%;top:' + q.top.toFixed(2) + '%;width:' + q.width.toFixed(2) + '%;height:' + q.height.toFixed(2) + '%"><span class="plate"></span></button>'; }).join('');
    } else {                                                                   /* keep the drawing, change only what moved, so the lamps can fade */
      var t = document.createElement('div'); t.innerHTML = House.svg(o);
      t.querySelectorAll('.room').forEach(function (g) { var old = $('.house-svg .room[data-room="' + g.getAttribute('data-room') + '"]', box), a = $('.things', old), b = $('.things', g); old.setAttribute('class', g.getAttribute('class')); if (a.innerHTML !== b.innerHTML) a.innerHTML = b.innerHTML; });
    }
    $('#sign').innerHTML = (S.school.sample ? '<svg class="boat" viewBox="0 0 40 32" aria-hidden="true">' + House.boat(20, 20, 17) + '</svg>' : '') + '<span>' + esc(K.school() || 'OpenDayKit') + '</span>';
    box.querySelectorAll('.spot').forEach(function (b) {
      var id = b.getAttribute('data-room'), n = S.side === 'school' ? (id === 'office' ? wait : id === 'library' ? S.questions.length : 0) : 0, on = id === S.room;
      b.setAttribute('aria-pressed', on); $('.plate', b).innerHTML = T(S.side + '_' + id) + (n ? ' <b class="count">' + n + '</b>' : '');
      if (n) b.setAttribute('aria-label', tr(S.side + '_' + id) + ', ' + tr('nWaiting', { n: n })); else b.removeAttribute('aria-label');
    });
    $('#windows').innerHTML = ROOMS.map(function (id) { return id === 'office' && S.side === 'family' ? '' : '<button type="button" data-do="room" data-room="' + id + '" data-far="1" aria-pressed="' + (id === S.room) + '">' + K.icon(id) + '<span>' + T(S.side + '_' + id) + '</span></button>'; }).join('');
  }
  K.waiting = function () { return K.S.families.filter(function (f) { return f.wait && f.step !== 'notnow' && f.step !== 'accepted'; }).sort(function (a, b) { return a.wait - b.wait; }); };

  /* ---------- draw everything ---------- */
  K.draw = function () {
    var S = K.S, act = document.activeElement, id = act && act.id, sel = null; try { sel = act && act.selectionStart != null ? [act.selectionStart, act.selectionEnd] : null; } catch (e) { sel = null; }
    document.documentElement.lang = CODES[S.lang]; document.body.className = 'side-' + S.side + ' in-' + S.room + (K.tour ? ' touring' : '');
    document.title = tr('title', { school: K.school() });
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = tr(e.getAttribute('data-t')); });
    $('#side').innerHTML = ['family', 'school'].map(function (s) { return '<button type="button" data-do="side" data-side="' + s + '" id="to-' + s + '" aria-pressed="' + (S.side === s) + '">' + T(s) + '</button>'; }).join('');
    $('#side').setAttribute('aria-label', tr('sideLabel')); $('#langs').setAttribute('aria-label', tr('langLabel'));
    $('#langs').innerHTML = R.LANGS.map(function (l) { return '<button type="button" data-do="lang" data-lang="' + l + '" id="to-' + l + '" lang="' + CODES[l] + '" aria-pressed="' + (S.lang === l) + '">' + L10N[l].name + '</button>'; }).join('');
    house();
    $('#panel').innerHTML = '<div class="inner">' + K.views[S.side][S.room]() + '</div>'; $('#panel').className = 'panel p-' + S.room;
    if (K.sheet) drawSheet();
    if (id && document.activeElement !== act) { var e = document.getElementById(id); if (e) { e.focus({ preventScroll: true }); if (sel) try { e.setSelectionRange(sel[0], sel[1]); } catch (x) { /* not a text field */ } } }
  };
  var calm = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  K.calm = calm;
  K.see = function (el, block) { if (el) el.scrollIntoView({ block: block || 'start', behavior: calm() || K.fast ? 'auto' : 'smooth' }); };
  /* go to a room. how: 'top' shows the house, 'panel' shows the room */
  K.go = function (room, how) {
    K.S.room = room; K.S.view.more = false; K.draw(); store();
    if (how === 'top') window.scrollTo({ top: 0, behavior: calm() || K.fast ? 'auto' : 'smooth' }); else if (how === 'panel') K.see($('#panel'));
    if (how && !K.tour) { var h = $('#panel h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  };
  /* a letter flies from one room to another: what a parent sends arrives in the office */
  K.fly = function (from, to) {
    if (calm() || K.fast) return; var P = House.places(houseData()), a = P[from], b = P[to], e = document.createElement('span'); e.className = 'fly';
    e.innerHTML = '<svg viewBox="0 0 30 20" aria-hidden="true">' + House.letter(0, 0, 30) + '</svg>'; var box = $('#house');
    e.style.left = a.left + a.width * 0.45 + '%'; e.style.top = a.top + a.height * 0.55 + '%'; box.appendChild(e);
    var w = box.clientWidth / 100, h = box.clientHeight / 100, dx = (b.left + b.width * 0.62 - a.left - a.width * 0.45) * w, dy = (b.top + b.height * 0.45 - a.top - a.height * 0.55) * h;
    if (!e.animate) { e.remove(); return; }
    e.animate([{ transform: 'translate(0,0) scale(.6)', opacity: 0 }, { transform: 'translate(0,-20px) scale(1.5)', opacity: 1, offset: 0.2 }, { transform: 'translate(' + dx * 0.6 + 'px,' + (dy * 0.75 - 30) + 'px) scale(1.5) rotate(-8deg)', opacity: 1, offset: 0.7 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.6)', opacity: 0.9 }], { duration: 1300, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = function () { e.remove(); };
  };

  /* ---------- sheet (a dialog), toast, downloads ---------- */
  K.sheet = null; var opener = null;
  K.open = function (fn) { if (!K.sheet) opener = document.activeElement && document.activeElement.id; K.sheet = fn; drawSheet(true); var d = $('#sheet'); if (!d.open) { if (K.tour || !d.showModal) d.setAttribute('open', ''); else d.showModal(); } var h = $('h2', d); if (h && !K.tour) { h.tabIndex = -1; h.focus({ preventScroll: true }); } d.scrollTop = 0; };
  K.close = function () { K.sheet = null; var d = $('#sheet'); if (d.open) { if (d.close) d.close(); else d.removeAttribute('open'); } if (toastBox && toastBox.parentNode !== document.body) document.body.appendChild(toastBox); var o = opener && document.getElementById(opener); if (o) o.focus({ preventScroll: true }); };
  function drawSheet(first) { var d = $('#sheet'), html = K.sheet(); if (html === null) { K.close(); return; } d.innerHTML = '<div class="sheet-in">' + html + '</div>'; if (toastBox && toastBox.classList.contains('on')) d.appendChild(toastBox); if (first) { var h = $('h2', d); if (h) { h.id = 'sheet-h'; d.setAttribute('aria-labelledby', 'sheet-h'); } } }
  var tt = null, toastBox = null;                                              /* kept by hand: redrawing a sheet would lose it */
  K.toast = function (text, undo) {
    toastBox = toastBox || $('#toast'); var b = toastBox, host = $('#sheet').open ? $('#sheet') : document.body; if (b.parentNode !== host) host.appendChild(b);
    b.innerHTML = '<span>' + esc(text) + '</span>' + (undo ? '<button type="button" id="undo">' + T('undo') + '</button>' : ''); b.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { b.classList.remove('on'); }, undo ? 7000 : 4000);
    if (undo) $('#undo').onclick = function () { b.classList.remove('on'); undo(); };
  };
  K.download = function (name, text, type) { K.lastFile = { name: name, text: text }; if (K.tour) return; var u = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' })), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); };
  K.copy = function (text, done) {
    function old() { var t = document.createElement('textarea'), dlg = $('#sheet'), host = dlg && dlg.open ? dlg : document.body; t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;opacity:0'; host.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } t.remove(); return ok; }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(old()); }); else done(old());
  };

  /* ---------- small building blocks used on both sides ---------- */
  K.field = function (id, label, html, err, hint) { return '<div class="field' + (err ? ' bad' : '') + '"><label for="' + id + '">' + esc(label) + '</label>' + (hint ? '<p class="hint" id="' + id + '-h">' + esc(hint) + '</p>' : '') + html + (err ? '<p class="err" id="' + id + '-e">' + esc(err) + '</p>' : '') + '</div>'; };
  K.input = function (id, val, more, err) { return '<input id="' + id + '" value="' + esc(val) + '" ' + (more || '') + (err ? ' aria-invalid="true" aria-describedby="' + id + '-e"' : '') + '>'; };
  K.select = function (id, opts, val, more) { return '<span class="sel"><select id="' + id + '" ' + (more || '') + '>' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></span>'; };
  K.btn = function (label, act, more, cls) { return '<button type="button" class="btn ' + (cls || '') + '" data-do="' + act + '" ' + (more || '') + '>' + label + '</button>'; };
  K.months = function () { var f = K.f(), o = []; for (var i = 1; i <= 12; i++) o.push([i, f.monthName(i)]); return o; };
  K.years = function (back, val) { var y = R.parts(K.S.day).y, o = []; for (var i = y; i >= y - back; i--) o.push([i, K.f().year(i)]); if (val && val < y - back) o.push([val, K.f().year(val)]); return o; };
  K.stepper = function (id, val, min, max, label) { return '<div class="stepper" role="group" aria-label="' + esc(label) + '"><button type="button" id="' + id + '-m" data-do="count" data-k="' + id + '" data-n="-1" aria-label="' + esc(tr('fewer', { what: label })) + '"' + (val <= min ? ' disabled' : '') + '>−</button><output id="' + id + '">' + val + '</output><button type="button" id="' + id + '-p" data-do="count" data-k="' + id + '" data-n="1" aria-label="' + esc(tr('more', { what: label })) + '"' + (val >= max ? ' disabled' : '') + '>+</button></div>'; };
  K.badTo = function (ch, to) { to = String(to || '').trim(); if (ch === 'mail') return /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(to) ? '' : 'errMail'; var d = to.replace(/\D/g, ''); return d.length >= 8 && d.length <= 15 && /^[+\d\s().-]+$/.test(to) ? '' : 'errPhone'; };
  K.pegs = function (ad, ki, h) { var n = Math.max(1, ad + ki), w = n * 34; h = h || 70; var s = '', x = 17, P = House.peg, C = House.colours, a = [C.tomato, C.skyD, C.leafD, C.sunD], b = [C.sun, C.leaf, C.sky, C.tomato], hr = [C.ink, '#7A4A2A', C.ink, '#B9762F'], i; for (i = 0; i < ad; i++) { s += P(x, 70, 66, a[i % 4], hr[i % 4]); x += 34; } for (i = 0; i < ki; i++) { s += P(x, 70, 42, b[i % 4], hr[(i + 1) % 4]); x += 34; } return '<svg class="pegs" viewBox="0 0 ' + w + ' 70" style="aspect-ratio:' + w + '/70" aria-hidden="true">' + s + '</svg>'; };

  /* ---------- actions shared by both sides ---------- */
  K.acts.room = function (b) { var id = b.getAttribute('data-room'); if (id === 'office' && K.S.side === 'family') { K.S.side = 'school'; K.go('office'); K.toast(tr('nowSchool')); return; } K.go(id, b.getAttribute('data-far') ? 'panel' : null); if (!b.getAttribute('data-far') && !K.tour) { var r = $('#panel').getBoundingClientRect(); if (r.top > window.innerHeight - 160) K.see($('#panel')); } };
  K.acts.side = function (b) { var s = b.getAttribute('data-side'); if (s === K.S.side) return; K.S.side = s; K.S.view.tab = 'list'; K.go(s === 'school' ? 'office' : 'class'); };
  K.acts.lang = function (b) { K.S.lang = b.getAttribute('data-lang'); K.draw(); store(); };
  K.acts.close = function () { K.close(); };
  K.acts.clear = function () { K.open(function () { return '<h2>' + T('clearH') + '</h2><p>' + T('clearP') + '</p><div class="row">' + K.btn(T('clearYes'), 'clearYes', 'id="clear-yes"', 'go') + K.btn(T('keepIt'), 'close') + '</div>'; }); };
  K.acts.clearYes = function () { var l = K.S.lang, s = K.S.side; try { localStorage.removeItem(STORE); } catch (e) { /* nothing was kept */ } K.close(); K.reset(l); K.S.side = s; K.S.room = s === 'school' ? 'office' : 'class'; K.draw(); window.scrollTo(0, 0); K.toast(tr('cleared')); };
  K.acts.tour = function () { window.Tour.start(); };

  document.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('[data-do]') : null; if (!b || b.disabled) return; var f = K.acts[b.getAttribute('data-do')]; if (f) { if (b.tagName === 'A' && !b.hasAttribute('data-link')) e.preventDefault(); f(b, e); } });
  ['input', 'change'].forEach(function (ev) { document.addEventListener(ev, function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-' + ev); if (k && K.ins[k]) K.ins[k](e.target); }); });
  document.addEventListener('submit', function (e) { e.preventDefault(); var k = e.target.getAttribute('data-submit'); if (k && K.acts[k]) K.acts[k](e.target); });

  /* ---------- start ---------- */
  K.start = function () {
    K.S = load() || fresh(); var h = decodeURIComponent(location.hash.replace('#', '')).split('/'), room = h[0]; if (h[1] && L10N[h[1]]) K.S.lang = h[1];
    if (room === 'school') { K.S.side = 'school'; K.S.room = 'office'; } else if (ROOMS.indexOf(room) >= 0) { K.S.side = room === 'office' ? 'school' : 'family'; K.S.room = room; }
    var d = $('#sheet'); d.addEventListener('cancel', function (e) { e.preventDefault(); K.close(); }); d.addEventListener('click', function (e) { if (e.target === d) K.close(); });
    K.draw();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (x) { document.body.classList.toggle('far', !x[0].isIntersecting); $('#windows').classList.toggle('on', !x[0].isIntersecting); }, { rootMargin: '-90px 0px 0px 0px' }).observe($('#house'));
    else $('#windows').classList.add('on');
    window.addEventListener('resize', function () { var H = window.innerWidth < 760 ? '138' : '168'; if ($('#house').getAttribute('data-h') !== H) K.draw(); });
    window.addEventListener('hashchange', function () { if (location.hash === '#tour') window.Tour.start(); });
    var u = 'gleplingardquenette', a = [u, 'gmail.com'].join('@'); K.mailTo = a;
    if (room === 'tour') window.Tour.start();
  };
})();
;