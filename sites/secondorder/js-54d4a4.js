/* street.js */
/* street.js: draws the street. Time runs from left to right.
   A shop front stands wherever the shopper visits, a letterbox wherever an email is due,
   and the dark stretches are the quiet hours. The picture is made from the state in engine.js,
   so it always shows what the rules decided. All drawings are made here, as SVG. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};
  var E = SO.engine, DAY = E.DAY;
  var H = 300, G = 212;                      // height of the picture, and of the pavement edge
  var C = { navy: '#16184d', tomato: '#dc321e', deep: '#a81f10', day: '#d3c5f3', night: '#1c1e5b', lamp: '#ffd25e', pave: '#f7f4fe', white: '#fff', mid: '#8f7bd0', ink: '#4a427d' };
  function esc(s) { return SO.esc(s); }
  function r1(n) { return Math.round(n * 10) / 10; }
  // the same "random" number for the same place, so the street never changes behind her back
  function rnd(i, k) { var x = Math.sin(i * 127.1 + k * 311.7 + 9.2) * 43758.5453; return x - Math.floor(x); }

  /* ---------- where things stand ---------- */
  function gap(a, b, wide) {
    var dt = Math.max(0, b - a), d = dt / DAY, nights = Math.floor((b - E.QUIET_TO) / DAY) - Math.floor((a - E.QUIET_TO) / DAY);
    if (d <= 3) return 150 + Math.max(0, nights) * 58 + 8 * d + (wide ? 74 : 0);
    return 150 + 116 + 96 + (Math.min(120, d) - 2) * 3 + (wide ? 74 : 0);
  }
  function layout(S, keep) {
    var stops = [];
    S.visits.forEach(function (v) { stops.push({ id: v.id, shop: true, a: v.t0, b: v.t1, v: v }); });
    S.letters.forEach(function (l) { if (l.due !== null) { var t = l.status === 'sent' ? l.at : l.due; stops.push({ id: l.id, a: t, b: t, l: l }); } });
    stops.sort(function (p, q) { return p.a - q.a || (p.shop ? -1 : 0) - (q.shop ? -1 : 0) || (p.l && q.l ? p.l.serial - q.l.serial : 0); });
    var x = 0, end = 0, anchors = [];
    stops.forEach(function (s, i) {
      var a = Math.max(s.a, end), dx = i ? gap(end, a, s.l && s.l.why.indexOf('quiet') >= 0 && s.l.status !== 'cancelled') : 92;
      x += dx; if (s.shop && keep && keep[s.id] > x) x = keep[s.id];
      s.x = x; s.left = s.shop ? 70 : 74; s.half = s.shop ? 70 : 36;
      if (i) {
        var p = stops[i - 1], d = (a - end) / DAY;
        if (d > 3) {                          // a long road: keep the first and last day readable
          var t0 = noonAfter(end), t1 = noonBefore(a);
          anchors.push([t0, p.x + p.half + 74], [t1, x - s.left - 74]); s.road = [p.x + p.half + 74, x - s.left - 74, t0, t1, Math.round(d)];
        }
      }
      anchors.push([a, x - s.left], [Math.max(a, s.b), x + s.half]);
      end = Math.max(a, s.b); s.end = end;
    });
    return { stops: stops, anchors: anchors, last: x };
  }
  function noonAfter(t) { var n = Math.floor(t / DAY) * DAY + DAY / 2; while (n < t + 300) n += DAY; return n; }
  function noonBefore(t) { var n = Math.floor(t / DAY) * DAY + DAY / 2; while (n > t - 300) n -= DAY; return n; }
  function xAt(L, t) {
    var A = L.anchors, i;
    if (t <= A[0][0]) return A[0][1] - (A[0][0] - t) / 60 * 9;
    for (i = 1; i < A.length; i++) if (t < A[i][0]) { var p = A[i - 1], q = A[i]; return q[0] === p[0] ? q[1] : p[1] + (q[1] - p[1]) * (t - p[0]) / (q[0] - p[0]); }
    var z = A[A.length - 1], d = (t - z[0]) / DAY;
    return z[1] + (d <= 1 ? d * 130 : d <= 3 ? 130 + (d - 1) * 60 : 250 + (d - 3) * 3);
  }
  // where the shopper stands now
  function standing(L, S) {
    var v = S.visits[S.visits.length - 1], i, s;
    if (S.inShop) for (i = 0; i < L.stops.length; i++) if (L.stops[i].id === v.id) return L.stops[i].x + 41;
    for (i = L.stops.length - 1; i >= 0; i--) { s = L.stops[i]; if (s.a <= S.t) { if (s.l && s.a === S.t && s.l.status !== 'waiting' && !(v.t1 === S.t)) return s.x - 76; return Math.max(xAt(L, S.t), s.x + s.half); } }
    return 60;
  }

  /* ---------- drawings ---------- */
  function rect(x, y, w, h, f, more) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + f + '"' + (more || '') + '/>'; }
  function path(d, f, more) { return '<path d="' + d + '" fill="' + f + '"' + (more || '') + '/>'; }

  function defs(id) {
    // fine engraved lines, as on printed stamps
    return '<defs>' +
      '<pattern id="' + id + 'h" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="1.3" height="4" fill="#16184d" opacity=".2"/></pattern>' +
      '<pattern id="' + id + 'n" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="1.3" height="4" fill="#b7a6ee" opacity=".22"/></pattern>' +
      '<linearGradient id="' + id + 'd"><stop offset="0" stop-color="' + C.night + '" stop-opacity="0"/><stop offset="1" stop-color="' + C.night + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'u"><stop offset="0" stop-color="' + C.night + '"/><stop offset="1" stop-color="' + C.night + '" stop-opacity="0"/></linearGradient>' +
      '</defs>';
  }
  function windows(x, y, cols, rows, dx, dy, w, h, i, night, arch) {
    var s = '', a, b, f;
    for (a = 0; a < rows; a++) for (b = 0; b < cols; b++) {
      f = night ? (rnd(i * 7 + a, b + 3) > .5 ? C.lamp : '#3c3f8c') : '#8b79c6';
      s += arch ? path('M' + r1(x + b * dx) + ',' + r1(y + a * dy + h) + 'v' + r1(-h + w / 2) + 'a' + w / 2 + ',' + w / 2 + ' 0 0 1 ' + w + ',0v' + r1(h - w / 2) + 'z', f) : rect(x + b * dx, y + a * dy, w, h, f);
      if (!night) s += rect(x + b * dx - 1.5, y + a * dy + h, w + 3, 2, '#fff', ' opacity=".75"');
    }
    return s;
  }
  // five kinds of house, drawn from the left edge x, standing on the pavement
  function house(i, x, w, night, id) {
    var kind = Math.floor(rnd(i, 1) * 5), h = 92 + Math.floor(rnd(i, 2) * 5) * 12, y = G - h, s = '';
    var wall = night ? ['#2b2d72', '#343780', '#262868'][i % 3 < 0 ? 0 : i % 3] : ['#efe8fc', '#e2d7f8', '#f7f3fe'][i % 3 < 0 ? 0 : i % 3];
    var roof = night ? '#14164a' : '#9a88d6', hatch = 'url(#' + id + (night ? 'n' : 'h') + ')', door = night ? '#14164a' : '#6f5cb4';
    var cols = w > 74 ? 3 : 2, ww = 11, dx = (w - 14) / cols, x0 = x + 7 + (dx - ww) / 2;
    if (kind === 0) { s += path('M' + (x - 3) + ',' + y + 'L' + (x + w / 2) + ',' + (y - 26) + 'L' + (x + w + 3) + ',' + y + 'z', roof) + rect(x + w * .68, y - 27, 9, 18, roof); }
    if (kind === 1) { s += rect(x - 2, y - 7, w + 4, 7, roof); }
    if (kind === 2) { var q = w / 6; s += path('M' + x + ',' + y + 'v-9h' + r1(q) + 'v-9h' + r1(q) + 'v-9h' + r1(q * 2) + 'v9h' + r1(q) + 'v9h' + r1(q) + 'v9z', wall) + '<circle cx="' + r1(x + w / 2) + '" cy="' + (y - 12) + '" r="4" fill="' + (night ? C.lamp : '#8b79c6') + '"/>'; }
    if (kind === 3) { s += path('M' + (x + 4) + ',' + y + 'l8,-20h' + (w - 24) + 'l8,20z', roof) + rect(x + w / 2 - 6, y - 15, 12, 11, night ? C.lamp : '#e2d7f8'); }
    if (kind === 4) { s += rect(x + 6, y - 5, w - 12, 5, roof) + rect(x + w * .3, y - 19, 3, 15, roof) + path('M' + r1(x + w * .3 - 9) + ',' + (y - 19) + 'h21', 'none', ' stroke="' + roof + '" stroke-width="2.5"'); }
    s += rect(x, y, w, h, wall) + rect(x + w - 12, y, 12, h, hatch);
    var floors = Math.floor((h - 44) / 25);
    s += windows(x0, y + 11, cols, floors, dx, 25, ww, 15, i, night, kind === 2 || kind === 0);
    s += path('M' + r1(x0) + ',' + G + 'v-20a5.5,6 0 0 1 11,0v20z', door);
    s += rect(x0 + dx, G - 25, w - (x0 - x) - dx - 12, 14, night ? (rnd(i, 9) > .4 ? C.lamp : '#3c3f8c') : '#8b79c6');
    return s;
  }
  function tree(x, s, night) {
    var f = night ? '#2f3280' : '#ab9ae0';
    return rect(x - 1.5, G - 26 * s, 3, 26 * s, night ? '#14164a' : '#6f5cb4') + '<ellipse cx="' + x + '" cy="' + r1(G - 42 * s) + '" rx="' + r1(15 * s) + '" ry="' + r1(24 * s) + '" fill="' + f + '"/>' + path('M' + x + ',' + r1(G - 24 * s) + 'v' + r1(-30 * s) + 'm0,14l7,-7m-7,14l-7,-7', 'none', ' stroke="' + (night ? '#14164a' : '#6f5cb4') + '" stroke-width="1.6" stroke-linecap="round"');
  }
  function lamp(x) {
    return path('M' + (x - 5) + ',' + (G - 92) + 'L' + (x - 30) + ',' + G + 'h60L' + (x + 5) + ',' + (G - 92) + 'z', C.lamp, ' opacity=".2"') + rect(x - 1.5, G - 92, 3, 92, '#0f1140') + rect(x - 5, G - 3, 10, 3, '#0f1140') +
      path('M' + (x - 7) + ',' + (G - 104) + 'h14l-3,13h-8z', C.lamp) + path('M' + (x - 9) + ',' + (G - 104) + 'h18l-9,-7z', '#0f1140');
  }

  // products in the shop window, by kind
  function goods(type, x, y) {
    if (type === 'runs') return [0, 21, 42].map(function (d, i) { return path('M' + (x + d) + ',' + y + 'v-17q0,-3 3,-3h9q3,0 3,3v17z', i === 1 ? C.navy : '#6f5cb4') + rect(x + d + 2.5, y - 24, 10, 4, C.navy) + rect(x + d + 3, y - 13, 9, 7, '#fff', ' opacity=".85"'); }).join('');
    if (type === 'gift') return [0, 24, 44].map(function (d, i) { var h = [18, 25, 15][i], w = [20, 16, 17][i], f = i === 1 ? C.navy : '#6f5cb4'; return rect(x + d, y - h, w, h, f) + rect(x + d + w / 2 - 1.5, y - h, 3, h, '#fff') + path('M' + (x + d + w / 2) + ',' + (y - h) + 'c-8,-9 -10,0 0,0c10,0 8,-9 0,0', 'none', ' stroke="' + f + '" stroke-width="2"'); }).join('');
    return [0, 22, 43].map(function (d, i) { var h = [15, 12, 18][i], f = i === 1 ? C.navy : '#6f5cb4'; return path('M' + (x + d) + ',' + (y - h) + 'h14v' + (h - 4) + 'q0,4 -4,4h-6q-4,0 -4,-4z', f) + path('M' + (x + d + 14) + ',' + (y - h + 3) + 'q6,0 6,4t-6,4', 'none', ' stroke="' + f + '" stroke-width="2.4"'); }).join('');
  }
  function shopFront(s, ctx, night, fit) {
    var o = '', x = s.x, y = G - 158, i, b = ctx.brand, sign = fit.sign(ctx.shop), wall = night ? '#e9e2fa' : '#fff';
    o += rect(x - 70, y - 4, 140, 162, wall, ' stroke="#fff" stroke-width="5"') + rect(x - 66, y, 132, 158, wall) + rect(x + 54, y + 28, 12, 130, 'url(#' + ctx.id + 'h)');
    o += rect(x - 66, y, 132, 27, b) + '<text class="st-sign" x="' + x + '" y="' + (y + 19) + '" text-anchor="middle" style="fill:' + ctx.on + ';font-size:' + sign.s + 'px">' + esc(sign.t) + '</text>';
    o += rect(x - 54, y + 60, 74, 72, night ? C.lamp : '#d9cdf6') + rect(x - 54, y + 94, 74, 2.5, C.navy, ' opacity=".35"') + goods(ctx.type, x - 49, y + 130) + path('M' + (x - 54) + ',' + (y + 96) + 'l28,-36h12l-40,51z', '#fff', ' opacity=".35"') + rect(x - 57, y + 132, 80, 5, C.navy);
    o += rect(x + 28, y + 70, 27, 88, C.navy) + rect(x + 32.5, y + 75, 18, 44, night ? C.lamp : '#d9cdf6') + '<circle cx="' + (x + 50) + '" cy="' + (y + 128) + '" r="2" fill="#fff"/>';
    for (i = 0; i < 8; i++) o += path('M' + (x - 72 + i * 18) + ',' + (y + 27) + 'h18v17a9,8 0 0 1 -18,0z', i % 2 ? '#fff' : b);
    o += rect(x - 72, y + 27, 144, 4, C.navy, ' opacity=".25"');
    return '<g>' + o + '</g>';
  }

  // A postmark: ring, time in the middle, day above, waves to the right.
  function postmark(x, y, day, time, ink, dashed) {
    if (dashed) return '<circle cx="' + x + '" cy="' + y + '" r="29" fill="#fff"/><g class="st-ring" fill="none" stroke="' + ink + '" stroke-width="1.8" stroke-dasharray="4 4"><circle cx="' + x + '" cy="' + y + '" r="28"/></g><g class="st-mark" fill="' + ink + '" text-anchor="middle"><text x="' + x + '" y="' + (y - 6) + '" class="st-day">' + esc(day) + '</text><text x="' + x + '" y="' + (y + 12) + '" class="st-time">' + time + '</text></g>';
    var w = '', i;
    for (i = 0; i < 4; i++) w += 'M' + (x + 27) + ',' + (y - 13 + i * 9) + 'q5,-5 10,0t10,0t10,0';
    return '<g class="st-stampin" style="transform-origin:' + x + 'px ' + y + 'px"><g transform="rotate(-9 ' + x + ' ' + y + ')" fill="none" stroke="' + ink + '"><path d="' + w + '" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="28" stroke="#fff" fill="#fff" stroke-width="6"/><circle cx="' + x + '" cy="' + y + '" r="28" stroke-width="2.4"/><circle cx="' + x + '" cy="' + y + '" r="24" stroke-width="1"/><path d="' + w + '" stroke-width="2"/><g fill="' + ink + '" stroke="none" text-anchor="middle"><text x="' + x + '" y="' + (y - 6) + '" class="st-day">' + esc(day) + '</text><text x="' + x + '" y="' + (y + 12) + '" class="st-time">' + time + '</text></g></g></g>';
  }

  function box(s, ctx, night) {
    var l = s.l, st = l.status, o = '', X = s.x, post = night ? '#8f7bd0' : C.navy;
    var side = st === 'sent' ? C.tomato : st === 'waiting' ? '#fbf9ff' : '#a89acb', face = st === 'sent' ? C.deep : st === 'waiting' ? '#fff' : '#8a7bb4', line = st === 'waiting' ? C.navy : 'none';
    function body(stroke, sw) {
      var a = stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"' : '';
      return rect(-3, -46, 8, 46, stroke || post, a) + path('M-14,-84H14A14,17 0 0 1 28,-67V-46H-14z', stroke || side, a) + path('M-30,-46V-67A15,17 0 0 1 0,-67V-46z', stroke || face, a);
    }
    o += body('#fff', 6);
    if (st === 'sent') o += path('M-30,-46h30v14a15,15 0 0 1 -30,0z', '#fff', ' stroke="#fff" stroke-width="6" stroke-linejoin="round"');
    o += body();
    if (line !== 'none') o += path('M-15,-84H14A14,17 0 0 1 28,-67V-46H-30V-67A15,17 0 0 1 -15,-84zM0,-46V-67A15,17 0 0 0 -15,-84', 'none', ' stroke="' + line + '" stroke-width="2" stroke-dasharray="4 3"');
    if (st === 'sent') {
      o += path('M-27,-47V-67A12,14 0 0 1 -3,-67V-47z', C.navy);
      o += '<g class="st-env"><g transform="rotate(-9 -24 -62)">' + rect(-49, -75, 38, 26, '#fff', ' stroke="#16184d" stroke-width="1.8" rx="1.5"') + path('M-48,-74l18,13l18,-13', 'none', ' stroke="#16184d" stroke-width="1.6" stroke-linejoin="round"') + rect(-20.5, -61, 6, 7.5, C.tomato) + '</g></g>';
      o += '<g class="st-lid">' + path('M-30,-46h30v14a15,15 0 0 1 -30,0z', C.tomato) + path('M-24,-42h18v9a9,9 0 0 1 -18,0z', 'none', ' stroke="#fff" stroke-width="1.4" opacity=".6"') + '</g>';
      o += '<g class="st-flag">' + rect(15, -101, 3, 40, night ? '#fff' : C.navy) + path('M18,-101h15l-4,5.5l4,5.5h-15z', night ? '#fff' : C.navy) + '</g>';
      o += rect(5, -72, 16, 3, '#fff', ' opacity=".55"');
    } else {
      o += rect(-23, -70, 16, 3.5, st === 'waiting' ? C.navy : '#fff');
      if (st === 'cancelled') o += '<g class="st-tape">' + path('M-34,-58l62,-15l1.6,8l-62,15z', '#fff', ' stroke="#16184d" stroke-width="1.2"') + path('M-31,-73l60,17l-2,8l-60,-17z', '#fff', ' stroke="#16184d" stroke-width="1.2"') + '</g>' + rect(6, -58, 18, 3, C.navy, ' transform="rotate(0)" opacity=".5"');
    }
    var t = E.clock(s.a), tm = SO.hm(t), day = ctx.day(Math.floor(s.a / DAY) + 1), ink = C.navy;
    var mark = st === 'cancelled' ? '' : postmark(X + 9, G - 138, day, tm, ink, st === 'waiting');
    return '<g class="st-mail is-' + st + '" data-id="' + l.id + '">' + '<g class="st-in">' + mark + '<g transform="translate(' + X + ' ' + G + ')"><g class="st-box">' + o + '</g></g></g></g>';
  }

  // one shut letterbox on its own, for the public page
  SO.shutBox = function () { return '<svg viewBox="-40 -92 78 94" aria-hidden="true" focusable="false"><defs><clipPath id="none"/></defs>' + box({ x: 0, a: 0, l: { status: 'cancelled', id: 'x', key: 'b1' } }, { day: function () { return ''; } }, false).replace('translate(0 ' + G + ')', 'translate(0 0)') + '</svg>'; };

  /* the shopper: hair, coat, scarf, bag. Drawn twice, first thick and white, so she reads on day and night. */
  function person(ctx) {
    function shapes(o) {
      var k = o ? function () { return '#fff'; } : function (c) { return c; }, a = o ? ' stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"' : '';
      function leg(n) { return '<g data-j="hip' + n + '" transform="translate(' + (n ? 3 : -3) + ' -38)"><path d="M0,0V19" fill="none" stroke="' + k(n ? '#2c2f7a' : C.navy) + '" stroke-width="' + (o ? 12 : 6.4) + '" stroke-linecap="round"/><g data-j="knee' + n + '" transform="translate(0 19)"><path d="M0,0V15" fill="none" stroke="' + k(n ? '#2c2f7a' : C.navy) + '" stroke-width="' + (o ? 11 : 5.6) + '" stroke-linecap="round"/>' + path('M-4,13h7q6,2 7,6h-14z', k(n ? '#c02a18' : C.tomato), a) + '</g></g>'; }
      function arm(n) { return '<g data-j="arm' + n + '" transform="translate(' + (n ? 1 : -2) + ' -64)"><path d="M0,0V21" fill="none" stroke="' + k(n ? '#6a54bf' : '#5b47ad') + '" stroke-width="' + (o ? 12 : 6.6) + '" stroke-linecap="round"/><circle cy="25" r="3.2" fill="' + k('#e8a98a') + '"' + a + '/>' + (n && ctx.bag ? '<g data-j="bag">' + path('M-5,30q5,-9 10,0', 'none', ' stroke="' + k(C.navy) + '" stroke-width="' + (o ? 6 : 1.8) + '"') + path('M-9,30h18l1.5,19h-21z', k(ctx.brand), a) + (o ? '' : rect(-4, 36, 8, 7, '#fff', ' opacity=".9"')) + '</g>' : '') + '</g>'; }
      return arm(0) + leg(1) + leg(0) + path('M-7,-70Q0,-74 7,-70L14,-31Q0,-26 -14,-31z', k('#7a63d2'), a) + (o ? '' : path('M7,-70L14,-31Q10,-29 6,-28.5L2,-71z', '#6a54bf')) + arm(1) +
        path('M-6,-74h11l1,6q-6,3 -13,0z', k(C.tomato), a) + '<path data-j="tail" d="M-6,-71q-9,1 -14,8l5,3q5,-6 11,-6z" fill="' + k(C.tomato) + '"' + a + '/>' +
        '<circle cx="1.5" cy="-82" r="9" fill="' + k('#f0b999') + '"' + a + '/>' + path('M9,-86Q7,-94 -1,-93.5Q-11,-93 -11.5,-82Q-12,-75 -9,-73Q-3,-72 -2.5,-78Q-2,-84 2,-87Q6,-88 9,-86z', k(C.navy), a) + (o ? '' : '<circle cx="7" cy="-82.5" r="1.2" fill="#16184d"/>' + path('M6,-77.5q2,1 3.4,0', 'none', ' stroke="#16184d" stroke-width="1.1" stroke-linecap="round"'));
    }
    return '<g data-j="body">' + '<g class="o">' + shapes(true) + '</g><g class="c">' + shapes(false) + '</g></g>';
  }

  /* ---------- the street as a thing on the page ---------- */
  var count = 0;
  SO.hm = function (t) { t = E.clock(Math.round(t)); return (t < 600 ? '0' : '') + Math.floor(t / 60) + ':' + (t % 60 < 10 ? '0' : '') + t % 60; };

  SO.street = function (el, opt) {
    var id = 'st' + (++count), me = {}, S = null, L = null, ctx = null, keep = {}, old = {}, scale = opt.scale || 1;
    var x = 0, shown = 0, phase = 0, amp = 0, raf = 0, jobs = null, follow = true, lead = opt.lead || .27;
    el.classList.add('st');
    el.innerHTML = '<div class="st-scroll" tabindex="0" role="img"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + defs(id) + '<g class="st-world"></g><g class="st-who"></g></svg></div>';
    var sc = el.firstChild, svg = sc.firstChild, world = svg.querySelector('.st-world'), who = svg.querySelector('.st-who');
    var cv = document.createElement('canvas').getContext('2d'), fonts = { sign: '700 15px "Bricolage Small",sans-serif', lab: '500 13.5px "Instrument Sans",sans-serif', name: '700 14px "Bricolage Small",sans-serif' };
    function width(t, f) { cv.font = fonts[f]; return cv.measureText(t).width; }
    function fit(t, w, f) { if (width(t, f) <= w) return t; var a = Array.from(t); while (a.length > 1 && width(a.join('') + '…', f) > w) a.pop(); return a.join('').trim() + '…'; }
    // a long shop name gets smaller letters before it gets cut
    fit.sign = function (t) { var w = width(t, 'sign'), z = Math.max(12, Math.min(15, 15 * 122 / w)); return { t: fit(t, 122 * 15 / z, 'sign'), s: r1(z) }; };
    function wrap(t, w, max) {
      var words = /[\u3400-\u9fff]/.test(t) ? Array.from(t) : t.split(' '), sep = /[\u3400-\u9fff]/.test(t) ? '' : ' ', out = [], cur = '';
      words.forEach(function (q) { var n = cur ? cur + sep + q : q; if (cur && width(n, 'lab') > w) { out.push(cur); cur = q; } else cur = n; });
      if (cur) out.push(cur);
      if (out.length > max) { out = out.slice(0, max); out[max - 1] = fit(out[max - 1] + ' …', w, 'lab'); }
      return out.map(function (q) { return fit(q, w, 'lab'); });
    }
    function reduced() { return opt.reduced ? opt.reduced() : false; }

    me.set = function (state, c) {
      S = state; ctx = c; ctx.id = id;
      var was = L; L = layout(S, keep);
      L.stops.forEach(function (s) { if (s.shop && s.v === S.visits[S.visits.length - 1] && was && !keep[s.id] && s.x < x + 60 && s.v.id !== 'v0') { keep[s.id] = x + 60; } });
      L = layout(S, keep);
      draw();
    };
    function draw() {
      var view = sc.clientWidth / scale || 390, W = Math.max(L.last + 300, view + 20, Math.max(x, standing(L, S)) + view * .8), o = '', i, b;
      // quiet hours that fall inside the street, except in the middle of a long road
      var t0 = -DAY, t1 = Math.max(S.t, L.stops.length ? L.stops[L.stops.length - 1].end : 0) + 2 * DAY, bands = [], roads = [];
      L.stops.forEach(function (s) { if (s.road) roads.push(s.road); });
      for (i = Math.floor(t0 / DAY); i * DAY < t1; i++) {
        var a = i * DAY + E.QUIET_FROM, z = (i + 1) * DAY + E.QUIET_TO, skip = roads.some(function (r) { return a >= r[2] && z <= r[3]; });
        if (skip) continue;
        var xa = xAt(L, a), xz = xAt(L, z); if (xz > 0 && xa < W && xz - xa > 8 && Math.max(S.t, L.anchors[L.anchors.length - 1][0]) + 600 >= a) bands.push([Math.max(-40, xa), Math.min(xz, W + 40)]);
      }
      function nightAt(q) { return bands.some(function (n) { return q >= n[0] - 6 && q <= n[1] + 6; }); }
      function roadAt(q) { return roads.some(function (r) { return q > r[0] && q < r[1]; }); }
      o += rect(0, 0, W, G, C.day);
      // engraved sky: lines that get thinner towards the houses
      for (i = 0; i < 15; i++) o += rect(0, 4 + i * i * .55 + i * 3.2, W, Math.max(.5, 2.1 - i * .13), C.navy, ' opacity=".09"');
      bands.forEach(function (n, k) {
        o += rect(n[0], 0, n[1] - n[0], G, C.night) + rect(n[0] - 26, 0, 26.5, G, 'url(#' + id + 'd)') + rect(n[1] - .5, 0, 26, G, 'url(#' + id + 'u)');
        var w = n[1] - n[0], j;
        for (j = 0; j < w / 13; j++) { var sx = n[0] + rnd(k * 31 + j, 5) * w, sy = (w > 128 ? 38 : 8) + rnd(k * 31 + j, 6) * 90; o += '<circle cx="' + r1(sx) + '" cy="' + r1(sy) + '" r="' + (rnd(j, 7) > .8 ? 1.7 : 1) + '" fill="#fff" opacity=".8"/>'; }
        if (w > 50) o += path('M' + r1(n[0] + w - 24) + ',30a11,11 0 1 0 9,17a9,9 0 1 1 -9,-17z', C.lamp);
      });
      // houses stand on a fixed grid, trees take their place along a long road
      for (i = 0, b = -30; b < W; i++) {
        var w = 62 + Math.floor(rnd(i, 4) * 4) * 9, mid = b + w / 2;
        if (roadAt(mid)) o += tree(b + 14, .9 + rnd(i, 8) * .5, false) + tree(b + 44, .8 + rnd(i, 9) * .4, false) + (w > 70 ? tree(b + 70, .7, false) : '');
        else o += house(i, b, w, nightAt(mid), id);
        b += w + (roadAt(mid) ? 0 : 1);
      }
      roads.forEach(function (r) {
        var m = (r[0] + r[1]) / 2, d = r[4];
        o += path('M' + r[0] + ',' + G + 'v-13q6,-8 12,0' + new Array(Math.ceil((r[1] - r[0] - 12) / 12) + 1).join('q6,-8 12,0') + 'V' + G + 'z', '#8f7bd0') + rect(m - 2, G - 78, 4, 78, C.navy) + path('M' + (m - 44) + ',' + (G - 96) + 'h82l12,14l-12,14h-82z', '#fff', ' stroke="#16184d" stroke-width="2" stroke-linejoin="round"') + '<text class="st-road" x="' + m + '" y="' + (G - 77) + '" text-anchor="middle">' + esc(ctx.days(d)) + '</text>';
      });
      bands.forEach(function (n) { var w = n[1] - n[0]; if (w > 40) o += lamp(r1(n[0] + (w > 150 ? 24 : w / 2))); });
      L.stops.forEach(function (s) { if (s.shop) o += shopFront(s, ctx, nightAt(s.x), fit); });
      // pavement, with one slab per day along a long road
      o += rect(0, G, W, H - G, C.pave) + rect(0, G, W, 4.5, C.navy);
      roads.forEach(function (r) { var d = Math.round((r[3] - r[2]) / DAY), k; for (k = 0; k <= d; k++) o += rect(r[0] + (r[1] - r[0]) * k / d, G + 4, 1, k % 10 ? 5 : 10, C.navy, ' opacity=".55"'); });
      L.stops.forEach(function (s) { if (s.l) o += box(s, ctx, nightAt(s.x)); });
      L.stops.forEach(function (s) {
        var t = ctx.label(s), y = G + 24; if (!t) return;
        o += '<text class="st-l1" x="' + r1(s.x) + '" y="' + y + '" text-anchor="middle">' + esc(fit(t.head, 128, 'name')) + '</text>';
        t.lines.slice(0, 4).reduce(function (all, q) { return all.concat(wrap(q, 126, 2)); }, []).slice(0, 4).forEach(function (q, k) { o += '<text class="st-l2' + (t.tone ? ' is-' + t.tone : '') + '" x="' + r1(s.x) + '" y="' + (y + 18 + k * 16.5) + '" text-anchor="middle">' + esc(q) + '</text>'; });
      });
      bands.forEach(function (n) { if (n[1] - n[0] > 128) { var m = (n[0] + n[1]) / 2; o += '<text class="st-quiet" x="' + r1(m) + '" y="24" text-anchor="middle">' + esc(ctx.quiet) + '</text>'; } });
      svg.setAttribute('viewBox', '0 0 ' + r1(W) + ' ' + H); svg.setAttribute('width', r1(W * scale)); svg.setAttribute('height', H * scale);
      world.innerHTML = o; me.W = W;
      // letterboxes slide to their new place, new ones pop up
      var now = {};
      world.querySelectorAll('.st-mail').forEach(function (g) {
        var q = g.getAttribute('data-id'), s = L.stops.filter(function (z) { return z.id === q; })[0], st = s.l.status; now[q] = { x: s.x, st: st };
        if (reduced() || !g.animate || me.quietly) return;
        var p = old[q];
        if (!p) g.animate([{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
        else if (Math.abs(p.x - s.x) > 1) g.animate([{ transform: 'translateX(' + (p.x - s.x) + 'px)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.3,.7,.2,1)' });
        if (p && p.st !== st) g.classList.add(st === 'sent' ? 'just-sent' : 'just-shut');
      });
      old = now;
      who.innerHTML = '<g class="st-tag"></g>' + person(ctx); tag(); pose();
      sc.setAttribute('aria-label', ctx.aria || '');
    }
    function tag() {
      var n = fit(ctx.who, 92, 'name'), w = width(n, 'name') + 16;
      who.firstChild.innerHTML = path('M' + r1(-w / 2) + ',-124h' + r1(w) + 'v20h' + r1(-w / 2 + 5) + 'l-5,5l-5,-5h' + r1(-w / 2 + 5) + 'z', C.navy, ' stroke="#fff" stroke-width="2.5" paint-order="stroke" stroke-linejoin="round"') + '<text class="st-name" x="0" y="-109" text-anchor="middle">' + esc(n) + '</text>';
    }
    function pose() {
      var j = {}, p = phase, a = amp, th = 27 * Math.sin(p) * a;
      j.hip0 = 'translate(-3 -38) rotate(' + r1(-th) + ')'; j.hip1 = 'translate(3 -38) rotate(' + r1(th) + ')';
      j.knee0 = 'translate(0 19) rotate(' + r1(44 * a * Math.max(0, Math.cos(p))) + ')'; j.knee1 = 'translate(0 19) rotate(' + r1(44 * a * Math.max(0, -Math.cos(p))) + ')';
      j.arm0 = 'translate(-2 -64) rotate(' + r1(-th * .9 + 4) + ')'; j.arm1 = 'translate(1 -64) rotate(' + r1(th * .9 - 4) + ')';
      j.bag = 'rotate(' + r1(-th * .7 + 4) + ' 0 26)'; j.body = 'translate(0 ' + r1(Math.abs(Math.sin(p)) * 2.4 * a) + ') rotate(' + r1(2.5 * a) + ')'; j.tail = 'rotate(' + r1(a * (16 + 9 * Math.sin(p * 2))) + ' -6 -71)';
      who.querySelectorAll('[data-j]').forEach(function (g) { var v = j[g.getAttribute('data-j')]; if (v) g.setAttribute('transform', v); });
      who.setAttribute('transform', 'translate(' + r1(x) + ' ' + (G + 1) + ')');
    }
    function camera(hard) {
      var to = Math.max(0, x * scale - sc.clientWidth * lead);
      if (hard || reduced()) sc.scrollLeft = to; else sc.scrollLeft += (to - sc.scrollLeft) * .14;
    }
    function tick(now) {
      raf = 0; if (!jobs) return;
      var J = jobs, dt = Math.min(64, now - (J.last || now)); J.last = now;
      if (!me.paused) J.at += dt;
      var k = J.ms ? Math.min(1, J.at / J.ms) : 1, e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, nx = J.x0 + (J.x1 - J.x0) * e;
      phase += Math.abs(nx - x) / 7.4; amp = Math.min(1, Math.sin(Math.PI * k) * 2.6); x = nx; shown = J.t0 + (J.t1 - J.t0) * e;
      pose(); camera(); if (opt.onClock) opt.onClock(shown);
      if (k >= 1) { amp = 0; pose(); jobs = null; settle(); J.done(); } else raf = requestAnimationFrame(tick);
    }
    // lets the camera come to rest after a walk
    function settle() { var n = 0; (function f() { if (jobs || n++ > 40 || reduced()) return; camera(); requestAnimationFrame(f); })(); }
    function go(x1, t1) {
      me.finish();
      return new Promise(function (done) {
        var d = Math.abs(x1 - x);
        if (reduced() || opt.still || d < 1) { x = x1; shown = t1; pose(); camera(true); if (opt.onClock) opt.onClock(shown); done(); return; }
        jobs = { x0: x, x1: x1, t0: shown, t1: t1, at: 0, ms: Math.max(420, Math.min(2300, d / .21)) / (me.speed || 1), done: done };
        raf = requestAnimationFrame(tick);
      });
    }
    me.finish = function () { if (jobs) { var J = jobs; jobs = null; if (raf) cancelAnimationFrame(raf); x = J.x1; shown = J.t1; amp = 0; pose(); camera(true); if (opt.onClock) opt.onClock(shown); J.done(); } };
    me.goNow = function () { return go(standing(L, S), S.t); };
    me.goTo = function (stopId) { var s = L.stops.filter(function (z) { return z.id === stopId; })[0]; return s ? go(s.x - 76, s.a) : Promise.resolve(); };
    me.jump = function () { x = standing(L, S); shown = S.t; amp = 0; draw(); camera(true); if (opt.onClock) opt.onClock(shown); };
    me.reset = function () { me.finish(); keep = {}; old = {}; x = 0; shown = E.START; };
    me.busy = function () { return !!jobs; };
    me.enter = function (from) { x = from; pose(); };
    me.redraw = function () { if (S) { me.quietly = true; draw(); me.quietly = false; camera(true); } };
    me.scroll = sc; me.lead = function (v) { lead = v; };
    var lastW = 0; window.addEventListener('resize', function () { if (sc.clientWidth !== lastW) { lastW = sc.clientWidth; me.redraw(); } });
    return me;
  };
  SO.streetHeight = H;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* app.js */
/* app.js: the form, the eight emails, the downloads. The shopper's street is in follow.js. */
(function () {
  'use strict';
  var SO = window.SO, E = SO.engine, Q = function (s, r) { return (r || document).querySelector(s); }, QA = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = 'secondorder.v1', VIEWS = ['shop', 'emails', 'follow', 'take'], TEXT = ['shop', 'sell', 'product', 'price', 'detail', 'delivery', 'sign'];
  var esc = SO.esc, wide = window.matchMedia('(min-width: 1000px)');
  var A = SO.app = { ui: 'en', o: null, who: 'Mei', edits: {}, links: {}, touched: false, view: 'shop', sel: 'w1', dark: false };

  /* ---------- remember, forget ---------- */
  function store() { if (A.touring) return; try { localStorage.setItem(KEY, JSON.stringify({ o: A.o, who: A.who, edits: A.edits, links: A.links, touched: A.touched, ui: A.ui })); } catch (e) { /* private window: nothing is kept */ } }
  function recall() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function forget() { try { localStorage.removeItem(KEY); } catch (e) { /* nothing to remove */ } }

  /* ---------- words ---------- */
  function T(k) { return A.ui === 'fr' ? SO.say.nb(SO.fr[k] || k, 'fr') : (T.en[k] || k); }
  T.en = { r_light: 'Light', r_dark: 'Dark', r_save: 'Download', r_edit: 'Change the words', r_close: 'Close', r_done: 'Done', r_reset: 'Back to the original words', r_subject: 'Subject', r_preview: 'Preview line', r_text: 'Text', r_button: 'Button', r_marks: 'Keep markers such as [button] on a line of their own: they say where those parts go. An empty line starts a new paragraph.', street: 'The street. Scroll sideways to look ahead or back.', copied: 'Address copied', copyNo: 'Copying isn’t possible here. The address is', cleared: 'Cleared. This is the sample shop again.', title: document.title };
  function speak() {
    document.documentElement.lang = A.ui; document.title = T('title');
    QA('[data-t]').forEach(function (n) { var k = n.getAttribute('data-t'); if (n._en === undefined) { n._en = n.textContent; T.en[k] = n._en; } if (k !== 'sample') n.textContent = T(k); });
    Q('#lang').lang = A.ui === 'fr' ? 'en' : 'fr';
    ['brand', 'homelink'].forEach(function (i) { Q('#' + i).href = A.ui === 'fr' ? 'fr.html' : 'index.html'; });
    flag();
  }
  function flag() { Q('#flag').textContent = A.touched ? (A.ui === 'fr' ? SO.fr.mine : 'Your shop') : T('sample'); Q('#flag').classList.toggle('mine', A.touched); }
  A.T = T;

  /* ---------- the form ---------- */
  var form = Q('#form');
  SO.currencies.forEach(function (c) { var p = document.createElement('option'); p.textContent = c; Q('#i-cur').appendChild(p); });
  function fillForm() {
    var o = A.o;
    TEXT.concat(['cur', 'lasts', 'pct', 'code']).forEach(function (k) { form.elements[k].value = o[k] === undefined ? '' : o[k]; });
    ['type', 'tone', 'lang'].forEach(function (k) { form.elements[k].value = o[k]; });
    form.elements.discount.value = o.discount ? 'yes' : 'no';
    colourIn(); conditional();
  }
  function colourIn() { var c = SO.letters.colours(A.o.colour); Q('#i-colour').value = c.brand; Q('#i-hex').value = A.o.colour; document.documentElement.style.setProperty('--shop', c.brand); document.documentElement.style.setProperty('--on', c.on); }
  function conditional() { Q('#w-lasts').hidden = A.o.type !== 'runs'; Q('#w-disc').hidden = !A.o.discount; Q('#h-lang').hidden = !(A.touched && A.typedIn && A.typedIn !== A.o.lang); }
  // the preview shows the email in which the field you are typing in appears
  var SHOWS = { shop: 'w1', sell: 'w1', colour: 'b1', product: 'b1', price: 'b1', cur: 'b1', type: 'c1', lasts: 'c1', detail: 'w2', delivery: 'b2', tone: 'b1', lang: 'w1', sign: 'w1', discount: 'b2', pct: 'b2', code: 'b2' };
  A.focus = 'shop';
  function swapSample(which, lang) { var keep = A.o ? { discount: A.o.discount, pct: A.o.pct, code: A.o.code } : {}; A.o = Object.assign(SO.sample(which, lang), keep); }
  A.set = function (k, v) {
    var o = A.o;
    if (k === 'discount') v = v === 'yes' || v === true;
    if (!A.touched && o.sample && k === 'type' && v !== o.type) { swapSample({ one: 'pots', runs: 'tea', gift: 'gifts' }[v], o.lang); fillForm(); }
    else if (!A.touched && o.sample && k === 'lang' && v !== o.lang) { var t = o.tone, c = o.colour; swapSample(o.sample, v); A.o.tone = t; A.o.colour = c; fillForm(); }
    else o[k] = v;
    if (TEXT.indexOf(k) >= 0) { if (!A.touched) { A.touched = true; flag(); } A.typedIn = A.o.lang; delete A.o.sample; }
    if (k === 'colour') colourIn();
    A.focus = k; conditional(); A.changed();
  };
  form.addEventListener('input', function (e) { var n = e.target; if (n.id === 'i-hex') { if (/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(n.value.trim())) { var h = n.value.trim(); A.o.colour = h.charAt(0) === '#' ? h : '#' + h; document.documentElement.style.setProperty('--shop', SO.letters.colours(h).brand); Q('#i-colour').value = SO.letters.colours(h).brand; A.focus = 'colour'; A.changed(); } return; } if (n.name) A.set(n.name, n.value); });
  form.addEventListener('focusin', function (e) { var k = e.target.id === 'i-hex' ? 'colour' : e.target.name; if (k && k !== A.focus && SHOWS[k]) { A.focus = k; peek(); if (wide.matches) paint(); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); location.hash = '#emails'; });
  QA('[data-from]').forEach(function (b) { b.addEventListener('click', function () { A.from(b.getAttribute('data-from')); }); });
  A.from = function (w) {
    A.touched = w === 'blank'; A.edits = {}; A.typedIn = A.o.lang;
    if (w === 'blank') A.o = { lang: A.o.lang, type: 'one', tone: 'warm', colour: '#16184d', cur: A.ui === 'fr' ? '€' : 'HK$', lasts: '30', discount: false, pct: '10', code: 'HELLO10', shop: '', sell: '', product: '', price: '', detail: '', delivery: '', sign: '' };
    else swapSample(w, A.o.lang);
    A.focus = 'shop'; fillForm(); flag(); A.changed(); if (w === 'blank') Q('#i-shop').focus();
  };
  QA('.clear').forEach(function (b) { b.addEventListener('click', function () { forget(); A.touched = false; A.typedIn = null; A.edits = {}; A.links = {}; A.who = 'Mei'; A.o = null; A.o = SO.sample('pots', A.ui); fillForm(); fillLinks(); flag(); A.changed(); if (A.resetStory) A.resetStory(); b.textContent = T('cleared'); setTimeout(function () { b.textContent = T('clear'); }, 2600); }); });

  /* ---------- small parts ---------- */
  A.letter = function (k, who) { return SO.letters.compose(k, A.o, who === undefined ? A.who : who, A.edits); };
  function back() { return SO.letters.values(A.o).back; }
  function avatar(m) { return '<span class="av" aria-hidden="true">' + esc(Array.from(m.shop.replace(/^\[/, ''))[0] || '?') + '</span>'; }
  A.avatar = avatar;
  function peek() {
    var f = A.focus, k = SHOWS[f] || 'w1', m = A.letter(k), v = SO.letters.values(A.o), line = '', i;
    var p = m.parts.filter(function (x) { return x.t === 'p'; });
    if (f === 'delivery') line = v.delivery; else if (f === 'detail') line = v.detail || p[0].x; else if (f === 'price' || f === 'cur') line = v.itemName + (v.price ? ', ' + v.price : '');
    else if (f === 'discount' || f === 'pct' || f === 'code') { for (i = 0; i < m.parts.length; i++) if (m.parts[i].t === 'code') line = m.parts[i].x; }
    else if (f === 'sign') line = p[0] ? p[0].x : '';
    line = line || (p[0] ? p[0].x : m.preview);
    Q('#peek').innerHTML = '<button type="button" data-open="' + k + '">' + avatar(m) + '<span class="pk"><b>' + esc(m.subject) + '</b><span>' + esc(line) + '</span></span></button>';
  }

  /* ---------- reading one email ---------- */
  function frame(host, m, opt) {
    var f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-same-origin'); f.title = m.subject; f.className = 'mailframe'; f.tabIndex = -1;
    f.srcdoc = SO.letters.toHTML(m, A.o, { mode: A.dark ? 'dark' : 'light', address: A.links.address });
    f.addEventListener('load', function () {
      var d = f.contentDocument; if (!d) return;
      function fit() { f.style.height = Math.ceil(d.documentElement.getBoundingClientRect().height) + 'px'; } fit(); setTimeout(fit, 120);
      d.addEventListener('click', function (e) { var a = e.target.closest ? e.target.closest('a') : null; if (!a) return; e.preventDefault(); if (opt && opt.press) opt.press(a.getAttribute('href').slice(1)); });
    });
    host.innerHTML = ''; host.appendChild(f);
  }
  A.read = function (host, k, opt) {
    opt = opt || {}; var m = opt.letter || A.letter(k); host._k = k; host._o = opt;
    host.innerHTML = '<div class="rd"><div class="rd-bar"><div class="seg" role="group"><button type="button" data-r="light" aria-pressed="' + !A.dark + '">' + T('r_light') + '</button><button type="button" data-r="dark" aria-pressed="' + A.dark + '">' + T('r_dark') + '</button></div>' + (opt.close ? '<button type="button" class="btn slim" data-r="close">' + T('r_close') + '</button>' : '') + '</div>' +
      '<div class="rd-in"><div class="rd-from">' + avatar(m) + '<span><b>' + esc(m.shop) + '</b><span>' + esc(m.preview) + '</span></span>' + SO.stamp(k, A.ui, back()) + '</div><h3 class="rd-s">' + esc(m.subject) + '</h3><div class="rd-f"></div></div>' +
      (opt.plain ? '' : '<div class="rd-tools"><button type="button" class="btn slim" data-r="edit">' + T('r_edit') + '</button><button type="button" class="btn slim" data-r="save">' + T('r_save') + '</button></div>') + '</div>';
    frame(Q('.rd-f', host), m, opt);
  };
  function editor(host) {
    var k = host._k, m = A.letter(k), L = A.o.lang, text = SO.letters.toEdit(m);
    host.innerHTML = '<div class="rd ed"><div class="rd-bar"><b>' + esc(SO.say.name(k, A.ui)) + '</b><button type="button" class="btn slim go" data-r="done">' + T('r_done') + '</button></div><div class="ed-in">' +
      ['subject', 'preview', 'button'].map(function (f) { return '<div class="f"><label for="ed-' + f + '">' + T('r_' + f) + '</label><input id="ed-' + f + '" maxlength="' + (f === 'button' ? 60 : 200) + '"></div>'; }).join('') +
      '<div class="f"><label for="ed-text">' + T('r_text') + '</label><textarea id="ed-text" rows="14"></textarea><p class="hint">' + T('r_marks') + '</p></div><button type="button" class="plain" data-r="reset">' + T('r_reset') + '</button></div></div>';
    ['subject', 'preview', 'button'].forEach(function (f) { Q('#ed-' + f, host).value = m[f]; }); Q('#ed-text', host).value = text;
    host.oninput = function () { A.edits[L + k] = { subject: Q('#ed-subject', host).value, preview: Q('#ed-preview', host).value, button: Q('#ed-button', host).value, text: Q('#ed-text', host).value }; store(); };
    Q('#ed-subject', host).focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-r]'), h; if (!b) return; h = b.closest('.phone, .over'); if (!h) return;
    var r = b.getAttribute('data-r');
    if (r === 'light' || r === 'dark') { A.dark = r === 'dark'; A.read(h, h._k, h._o); Q('[data-r="' + r + '"]', h).focus(); }
    if (r === 'close') A.close();
    if (r === 'save') SO.files.save(SO.files.fileName(h._k, A.ui), SO.letters.toHTML(A.letter(h._k, ''), A.o, A.links), 'text/html;charset=utf-8');
    if (r === 'edit') editor(h);
    if (r === 'reset') { delete A.edits[A.o.lang + h._k]; h.oninput = null; A.read(h, h._k, h._o); A.changed(); }
    if (r === 'done') { h.oninput = null; A.changed(); A.read(h, h._k, h._o); }
  });
  var over = Q('#over');
  A.openLetter = function (k, opt) { opt = Object.assign({ close: true }, opt); A.read(over, k, opt); if (!over.open) { if (over.showModal && !A.touring) over.showModal(); else over.setAttribute('open', ''); } over.scrollTop = 0; };
  A.close = function () { over.oninput = null; if (over.open) { try { over.close(); } catch (e) { /* old browser */ } over.removeAttribute('open'); } };
  over.addEventListener('close', function () { if (A.view === 'emails') list(); });
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-open]'); if (!b) return; var k = b.getAttribute('data-open'); A.sel = k; if (wide.matches && A.view === 'emails') { list(); A.read(Q('#ph-emails'), k); } else if (!(wide.matches && A.view === 'shop')) A.openLetter(k); });

  /* ---------- the list of eight ---------- */
  var RULE = {
    en: { welcome: ['Welcome', 'Starts when someone joins the list. Stops at the first order.'], basket: ['Forgotten basket', 'Starts when someone on the list leaves with a full basket. Stops at the order.'], comeback: ['Come back', 'Starts at every order. A new order starts the count again.'] },
    fr: { welcome: ['Bienvenue', 'Démarre à l’inscription. S’arrête à la première commande.'], basket: ['Panier oublié', 'Démarre quand une personne de la liste part avec un panier plein. S’arrête à la commande.'], comeback: ['Retour', 'Démarre à chaque commande. Une nouvelle commande remet le compte à zéro.'] }
  };
  function list() {
    Q('#list').innerHTML = Object.keys(E.FLOWS).map(function (f) {
      return '<section class="flow"><h3>' + RULE[A.ui][f][0] + '</h3><p>' + RULE[A.ui][f][1] + '</p>' + E.FLOWS[f].map(function (k) {
        var m = A.letter(k);
        return '<button type="button" class="mailrow" data-open="' + k + '"' + (A.sel === k ? ' aria-current="true"' : '') + '>' + SO.stamp(k, A.ui, back()) + '<span><b lang="' + (A.o.lang === 'zh' ? 'zh-Hant' : A.o.lang) + '">' + esc(m.subject) + '</b><span>' + esc(m.preview) + '</span></span></button>';
      }).join('') + '</section>';
    }).join('');
    Q('#quick').innerHTML = '<div class="seg" role="group" aria-label="' + esc(T('f_tone')) + '">' + ['warm', 'plain', 'playful'].map(function (t) { return '<button type="button" data-q="tone" data-val="' + t + '" aria-pressed="' + (A.o.tone === t) + '">' + T('n_' + t) + '</button>'; }).join('') + '</div><div class="seg" role="group" aria-label="' + esc(T('f_lang')) + '">' + [['en', 'EN'], ['fr', 'FR'], ['zh', '繁']].map(function (t) { return '<button type="button" data-q="lang" data-val="' + t[0] + '" aria-pressed="' + (A.o.lang === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>';
  }
  Q('#quick').addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (!b) return; var k = b.getAttribute('data-q'), v = b.getAttribute('data-val'); A.set(k, v); fillForm(); Q('[data-q="' + k + '"][data-val="' + v + '"]').focus(); });

  /* ---------- the files ---------- */
  function files() {
    Q('#files').innerHTML = E.ALL.map(function (k) { return '<li><button type="button" data-file="' + k + '">' + SO.stamp(k, A.ui, back()) + '<span>' + SO.files.fileName(k, A.ui) + '</span></button></li>'; }).join('');
    var c = SO.files.checklist(A.o, A.ui, A.edits, A.links);
    Q('#sheet').innerHTML = '<h3>' + esc(c.title) + '</h3><p>' + esc(c.intro) + '</p>' + c.groups.map(function (g) { return '<section><h4>' + esc(g.h) + '</h4>' + (g.p ? '<p>' + esc(g.p) + '</p>' : '') + '<ul>' + g.x.map(function (s) { return '<li><i></i>' + esc(s).replace(/\[\[(\w+)\]\]/g, '<code>[[$1]]</code>') + '</li>'; }).join('') + '</ul></section>'; }).join('');
  }
  Q('#files').addEventListener('click', function (e) { var b = e.target.closest('[data-file]'); if (!b) return; var k = b.getAttribute('data-file'); SO.files.save(SO.files.fileName(k, A.ui), SO.letters.toHTML(A.letter(k, ''), A.o, A.links), 'text/html;charset=utf-8'); });
  function slug() { return SO.clean(A.o.shop, 40).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'shop'; }
  Q('#d-zip').addEventListener('click', function () { SO.files.save(SO.files.W[A.ui].zip + '-' + slug() + '.zip', SO.files.zip(SO.files.everything(A.o, A.ui, A.edits, A.links))); });
  Q('#d-csv').addEventListener('click', function () { SO.files.save(SO.files.W[A.ui].csv, SO.files.csv(A.o, A.ui, A.edits), 'text/csv;charset=utf-8'); });
  Q('#d-list').addEventListener('click', function () { SO.files.save(SO.files.W[A.ui].list, '\ufeff' + SO.files.checklistText(SO.files.checklist(A.o, A.ui, A.edits, A.links))); });
  Q('#d-print').addEventListener('click', function () { window.print(); });
  function fillLinks() { QA('[data-k]').forEach(function (n) { n.value = A.links[n.getAttribute('data-k')] || ''; }); }
  QA('[data-k]').forEach(function (n) { n.addEventListener('input', function () {
    var k = n.getAttribute('data-k'), v = SO.clean(n.value, 300);
    if (/Link$/.test(k)) { if (v && !/^https?:\/\//i.test(v)) v = /^[\w-]+(\.[\w-]+)+/.test(v) ? 'https://' + v : ''; v = v.replace(/\s/g, '%20'); }
    A.links[k] = v; files(); store(); }); });

  /* ---------- contact: the address is put together here, so that robots don't collect it ---------- */
  function address() { return ['gleplingardquenette', ['gmail', 'com'].join('.')].join('@'); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mail],[data-copy]'); if (!b) return;
    if (b.hasAttribute('data-mail')) { location.href = 'mailto:' + address() + '?subject=' + encodeURIComponent((A.ui === 'fr' ? 'SecondOrder pour ' : 'SecondOrder for ') + (A.touched && SO.clean(A.o.shop, 60) || (A.ui === 'fr' ? 'ma boutique' : 'my shop'))); return; }
    var out = Q('[data-copied]', b.closest('.done, .endcard') || document), no = function () { out.textContent = T('copyNo') + ' ' + address(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(address()).then(function () { out.textContent = T('copied') + ': ' + address(); }, no); else no();
  });

  /* ---------- drawing the page again after a change ---------- */
  function paint() {
    if (A.view === 'shop') { peek(); if (wide.matches) A.read(Q('#ph-shop'), SHOWS[A.focus] || 'w1', { plain: true }); }
    if (A.view === 'emails') { list(); if (wide.matches) { var h = Q('#ph-emails'); if (!Q('.ed', h)) A.read(h, A.sel); } }
    if (A.view === 'follow' && A.paintStory) A.paintStory();
    if (A.view === 'take') files();
  }
  A.paint = paint;
  var wait = 0;
  A.changed = function () { store(); if (A.view === 'shop') { peek(); clearTimeout(wait); wait = setTimeout(paint, wide.matches ? 160 : 0); } else paint(); if (A.storyChanged) A.storyChanged(); };

  A.show = function (v) {
    if (VIEWS.indexOf(v) < 0) v = 'shop';
    var was = A.view; A.view = v; document.body.setAttribute('data-view', v); if (was !== v) A.close();
    VIEWS.forEach(function (x) { Q('#v-' + x).hidden = x !== v; });
    QA('#steps a').forEach(function (a) { if (a.getAttribute('data-v') === v) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
    paint(); if (was !== v) window.scrollTo(0, 0);
  };
  A.setUI = function (ui) {
    if (ui === A.ui && T.done) return; A.ui = ui; speak(); T.done = true;
    if (!A.touched) { var t = A.o.tone; A.o = Object.assign(SO.sample(A.o.sample || 'pots', ui), { tone: t }); fillForm(); }
    A.changed(); paint();
  };
  Q('#lang').addEventListener('click', function () { A.setUI(A.ui === 'fr' ? 'en' : 'fr'); });
  window.addEventListener('hashchange', function () { route(); });
  function route() { var h = location.hash.slice(1); if (h === 'tour') { if (SO.tour) SO.tour.start(); return; } if (h === 'main') return; if (A.touring && SO.tour) return; A.show(h || 'shop'); }
  if (wide.addEventListener) wide.addEventListener('change', function () { A.close(); paint(); });

  A.boot = function () {
    Q('#mark').innerHTML = SO.mark;
    var saved = recall(), q = /[?&]lang=(en|fr)/.exec(location.search), ui = q ? q[1] : saved && saved.ui ? saved.ui : /^fr/i.test(navigator.language || '') ? 'fr' : 'en';
    A.ui = ui; A.o = SO.sample('pots', ui);
    if (saved && saved.o && typeof saved.o === 'object' && SO.copy[saved.o.lang]) { A.o = Object.assign(A.o, saved.o); if (saved.touched) delete A.o.sample; A.touched = !!saved.touched; A.edits = saved.edits || {}; A.links = saved.links || {}; A.who = saved.who || 'Mei'; }
    if (!E.FLOWS.welcome || ['warm', 'plain', 'playful'].indexOf(A.o.tone) < 0) A.o.tone = 'warm'; if (['one', 'runs', 'gift'].indexOf(A.o.type) < 0) A.o.type = 'one';
    A.store = store; A.fillForm = fillForm; A.flag = flag;
    speak(); T.done = true; fillForm(); fillLinks(); if (A.initStory) A.initStory(); route();
    window.addEventListener('beforeprint', files);
  };
  document.addEventListener('DOMContentLoaded', function () { A.boot(); });
})();
;