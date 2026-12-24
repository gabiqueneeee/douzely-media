/* cut.js */
/* cut.js: from a moment to a clip. Exact start and end, captions in short lines, subtitle file, text file. */
(function (BB) {
'use strict';

/* The clip starts a breath before the first word and stops a breath after the last one, without eating the neighbours. */
BB.range = function (ep, c) {
  var S = ep.sents, A = S[c.a], B = S[c.b], before = c.a ? S[c.a - 1].e : 0, after = c.b + 1 < S.length ? S[c.b + 1].s : B.e + 0.6;
  return { s: Math.max(0, A.s - Math.min(0.2, Math.max(0, (A.s - before) / 2))), e: B.e + Math.min(0.45, Math.max(0, (after - B.e) * 0.7)) };
};

/* Width of a word in letters. A Chinese character counts for two. */
function wide(t) { var c = (t.match(/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/g) || []).length; return t.length + c; }
function lineLen(ws, i, j) { var n = 0; for (var k = i; k <= j; k++) n += wide(ws[k].t) + (k > i && ws[k].sp ? 1 : 0); return n; }

/* What it costs to break a line after word i. Names, numbers and titles such as "Dr." are kept together. */
function breaks(ws, L) {
  var out = ws.map(function () { return 0; }), i, k;
  var cap = function (w) { return /^["'(\u201c\u2018\u00ab\u00a0]*[A-Z\u00c0-\u00de]/.test(w.t); }, stop = function (w) { return /[.,;:!?\u2026\u3002\uff0c]["'\u201d\u2019\u00bb)]*$/.test(w.t); };
  for (i = 0; i < ws.length - 1; i++) {
    var a = BB.norm(ws[i].t).replace(/[^a-z0-9'.-]/g, ''), b = BB.norm(ws[i + 1].t).replace(/[^a-z0-9'-]/g, '');
    if (stop(ws[i])) out[i] -= 5;
    else if (/^(and|but|or|because|that|which|who|when|where|if|while|et|mais|ou|parce|que|qui|quand|si|comme)$/.test(b)) out[i] -= 2;
    else if (/^(of|to|de|du|des|a|au)$/.test(b)) out[i] += 3;
    if (L.small.test(a) && !stop(ws[i])) out[i] += 7;
    if (cap(ws[i]) && cap(ws[i + 1]) && !stop(ws[i]) && !(i === 0 && L.small.test(a))) out[i] += 80;
    if (i + 2 < ws.length && cap(ws[i]) && cap(ws[i + 2]) && !stop(ws[i]) && /^(de|du|des|van|von|da|di|la|le|of|the|bin|el|and|et|&)$/.test(b) && i > 0) { out[i] += 60; out[i + 1] += 60; }
    if (/^(dr|mr|mrs|ms|prof|st|m|mme|mlle|no)\.?$/.test(a) && cap(ws[i])) out[i] += 80;
    if (!ws[i + 1].sp) out[i] += 1;
  }
  for (i = 0; i < ws.length; i++) { var n = BB.numberAt(ws, i, L); if (n) { for (k = i; k < i + n - 1 && k < ws.length - 1; k++) out[k] += 80; i += n - 1; } }
  return out;
}

/* Splits one sentence into captions of one or two lines. Tries every way and keeps the cheapest. */
BB.splitCaptions = function (ws, max, L) {
  var n = ws.length, br = breaks(ws, L), best = [{ c: 0 }], i, j, k;
  for (j = 1; j <= n; j++) best[j] = { c: Infinity };
  for (i = 0; i < n; i++) {
    for (j = i; j < n; j++) {
      var len = lineLen(ws, i, j); if (len > max * 2 + 1 && j > i) break;
      var cost, cut = -1;
      if (len <= max || j === i) cost = 0;
      else {
        cost = Infinity;
        for (k = i; k < j; k++) {
          var l1 = lineLen(ws, i, k), l2 = lineLen(ws, k + 1, j), over = Math.max(0, l1 - max) + Math.max(0, l2 - max);
          var c = br[k] + Math.abs(l1 - l2) * 0.35 + over * 25 + (j - i > 2 && (k === i || k === j - 1) && Math.min(l1, l2) < 8 ? 6 : 0);   // no word alone on a line
          if (c < cost) { cost = c; cut = k; }
        }
        cost = Math.max(0, cost + 1);
      }
      var d = ws[j].e - ws[i].s;
      cost += 5 + (j < n - 1 ? br[j] * 1.3 + 2 : 0) + (len < 9 && n > 3 ? 6 : 0) + (d < 0.8 ? 4 : 0) + (d > 5 ? (d - 5) * 6 : 0);
      if (best[i].c + cost < best[j + 1].c) best[j + 1] = { c: best[i].c + cost, i: i, cut: cut };
    }
  }
  var out = []; for (j = n; j > 0; j = best[j].i) { var b = best[j]; out.unshift({ i: b.i, j: j - 1, lines: b.cut < 0 ? [ws.slice(b.i, j)] : [ws.slice(b.i, b.cut + 1), ws.slice(b.cut + 1, j)] }); }
  return out;
};

/* All the captions of a clip, with exact times. si: sentence, i..j: words of that sentence. */
BB.captions = function (ep, c, max) {
  var L = BB.lex(ep.lang), out = [], r = BB.range(ep, c);
  for (var si = c.a; si <= c.b; si++) {
    var ws = ep.sents[si].words;
    BB.splitCaptions(ws, max || 32, L).forEach(function (k) { k.si = si; k.who = ep.sents[si].who; k.s = ws[k.i].s; k.end = ws[k.j].e; out.push(k); });
  }
  out.forEach(function (k, i) {
    var n = out[i + 1]; k.e = Math.min(n ? n.s : r.e, k.end + (n && n.s - k.end < 0.7 ? 0.7 : 0.35));
    if (k.e < k.end) k.e = k.end;
    k.text = k.lines.map(BB.join).join('\n');
  });
  return out;
};

/* A corrected caption: new words take the time of the old ones. */
BB.fixWords = function (ep, si, i, j, text) {
  var s = ep.sents[si], old = s.words.slice(i, j + 1), toks = BB.tokens(text); if (!toks.length) return false;
  if (toks.length === old.length) toks.forEach(function (k, x) { k.s = old[x].s; k.e = old[x].e; });
  else BB.timeWords(toks, old[0].s, old[old.length - 1].e);
  toks[0].sp = old[0].sp || i === 0;
  s.words = s.words.slice(0, i).concat(toks, s.words.slice(j + 1)); s.text = BB.join(s.words);
  return true;
};
/* The same correction everywhere in the episode, for names that the transcript got wrong. Returns how many. */
BB.fixAll = function (ep, from, to) {
  var n = 0, f = BB.tokens(from), t = BB.tokens(to); if (!f.length || !t.length) return 0;
  var core = function (x) { return BB.norm(x).replace(/^[^a-z0-9\u3040-\u9fff]+|[^a-z0-9\u3040-\u9fff]+$/g, ''); }, F = f.map(function (x) { return core(x.t); });
  if (!F.join('')) return 0;
  ep.sents.forEach(function (s, si) {
    for (var i = 0; i + F.length <= s.words.length; i++) {
      var ok = F.every(function (x, k) { var w = core(s.words[i + k].t); return w === x || (k === F.length - 1 && (w === x + "'s")); }); if (!ok) continue;
      var a = /^[^\p{L}\p{N}]*/u.exec(s.words[i].t)[0], last = s.words[i + F.length - 1].t, z = /(?:['\u2019]s)?[^\p{L}\p{N}]*$/u.exec(last)[0], was = BB.join(s.words.slice(i, i + F.length));
      var now = a + to.trim() + z; if (now === was) continue;
      BB.fixWords(ep, si, i, i + F.length - 1, now); n++; i += t.length - 1;
    }
  });
  return n;
};

/* ---------- files ---------- */
BB.clipSRT = function (ep, c, max) {
  var r = BB.range(ep, c);
  return BB.captions(ep, c, max).map(function (k, i) { return (i + 1) + '\r\n' + BB.stamp(k.s - r.s) + ' --> ' + BB.stamp(k.e - r.s) + '\r\n' + k.text.replace('\n', '\r\n') + '\r\n'; }).join('\r\n');
};
/* The post text: the title, one sentence taken from the clip, who speaks and where to hear the rest. */
BB.describe = function (ep, c, title, T) {
  var S = ep.sents, who = BB.voice(ep, c.a, c.b), best = null, top = -1;
  for (var i = c.a; i <= c.b; i++) {
    var f = S[i].f, n = S[i].text.length; if (!f || f.q || f.hard || f.soft || f.pron || n < 30 || n > 170) continue;
    var v = f.strong + (f.num ? 1 : 0) + (f.con ? 0.6 : 0) + (S[i].who === ep.main ? 1 : 0) - (BB.norm(title).indexOf(BB.norm(S[i].text).slice(0, 20)) >= 0 ? 3 : 0); if (v > top) { top = v; best = S[i]; }
  }
  var out = []; if (best) out.push(best.text);
  var name = who >= 0 ? ep.people[who].name : '';
  if (ep.show || ep.title) out.push((name ? name + (ep.lang === 'fr' ? ' dans ' : ' on ') : '') + [ep.show, ep.title].filter(Boolean).join(', ') + '.');
  else if (name) out.push(name + '.');
  return out.join('\r\n\r\n');
};
BB.csv = function (rows) {
  return '\ufeff' + rows.map(function (r) { return r.map(function (x) { x = String(x == null ? '' : x); if (/^[=+\-@\t]/.test(x)) x = "'" + x; return '"' + x.replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n') + '\r\n';
};
BB.save = function (blob, name) {
  var a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
};
BB.saveText = function (text, name, type) { BB.save(new Blob([text], { type: (type || 'text/plain') + ';charset=utf-8' }), name); };
})(window.BB = window.BB || {});
;
/* draw.js */
/* draw.js: paints one frame of a clip on a canvas. The preview, the video file and the cover all use this same code,
   so what you see is what you save. */
(function (BB) {
'use strict';
var CJKF = ',"PingFang HK","PingFang SC","Noto Sans CJK HK","Microsoft JhengHei",sans-serif';
BB.BIG = '"Unbounded"' + CJKF; BB.TXT = '"Inter Tight"' + CJKF;
BB.SIZES = { tall: [1080, 1920], square: [1080, 1080], wide: [1920, 1080] };
BB.PALS = { canary: ['#FFD60A', '#000000', '#FF5A47'], ink: ['#000000', '#FFFFFF', '#FFD60A'], paper: ['#FFFFFF', '#000000', '#FF5A47'], sea: ['#0B3C5D', '#FFFFFF', '#FFD60A'] };

function lum(h) { var n = parseInt(h.slice(1), 16), f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(n >> 16) + 0.7152 * f(n >> 8 & 255) + 0.0722 * f(n & 255); }
/* Black or white, whichever reads better on this colour. */
BB.inkOn = function (h) { var l = lum(h); return (l + 0.05) / 0.05 >= 1.05 / (l + 0.05) ? '#000000' : '#FFFFFF'; };
BB.palette = function (look) { if (look.pal === 'own') return [look.bg, BB.inkOn(look.bg), look.accent]; return BB.PALS[look.pal] || BB.PALS.canary; };

/* ---------- loudness ---------- */
var RATE = BB.RATE = 20;                                        // bars a second
/* No recording yet: the bars follow the words. Each word is a small hill, silence is flat. */
BB.textPeaks = function (ep) {
  var p = new Float32Array(Math.ceil((ep.dur + 2) * RATE));
  ep.sents.forEach(function (s, si) { var mood = 0.5 + 0.5 * BB.hash('m' + si * 3.7); s.words.forEach(function (w, wi) {
    var top = mood * (0.5 + 0.5 * BB.hash(w.t + wi)), a = Math.floor(w.s * RATE), b = Math.max(a + 1, Math.ceil(w.e * RATE));
    for (var i = a; i < b && i < p.length; i++) { var x = (i + 0.5 - a) / (b - a); p[i] = Math.max(p[i], top * Math.pow(Math.sin(Math.PI * BB.clamp(x, 0.08, 0.92)), 0.6) * (0.72 + 0.28 * BB.hash(i * 7.3))); }
  }); });
  return p;
};
BB.amp = function (p, t) { var i = Math.floor(t * RATE); return p && i >= 0 && i < p.length ? p[i] : 0; };

/* ---------- text ---------- */
function wrap(x, text, w) {
  var out = [], line = '';
  BB.tokens(text).forEach(function (k) {
    var next = line + (line && k.sp ? ' ' : '') + k.t; if (line && x.measureText(next).width > w) { out.push(line); line = k.t; } else line = next;
  });
  if (line) out.push(line); return out;
}
/* The largest size at which the text fits in the box. */
function fit(x, text, font, max, min, w, lines) {
  for (var z = max; ; z -= 2) {
    x.font = '800 ' + z + 'px ' + font; var l = wrap(x, text, w), ok = l.length <= lines && l.every(function (s) { return x.measureText(s).width <= w; });
    if (ok || z <= min) { if (!ok) { l = l.slice(0, lines); l = l.map(function (s, i) { var cut = i === lines - 1; while (s.length > 1 && x.measureText(s + (cut ? '\u2026' : '')).width > w) { s = s.slice(0, -1); cut = true; } return s + (cut && x.measureText(s + '\u2026').width <= w ? '\u2026' : ''); }); } return { size: z, lines: l }; }
  }
}
function box(x, l, t, w, h, r) { x.beginPath(); if (x.roundRect) x.roundRect(l, t, w, h, r); else x.rect(l, t, w, h); x.fill(); }

/* ---------- the clip ---------- */
/* v: { ep, clip, caps, r (range), title, look, peaks, video } */
BB.view = function (ep, clip, title, look, peaks, video) {
  return { ep: ep, clip: clip, caps: BB.captions(ep, clip, look.chars), r: BB.range(ep, clip), title: title, look: look, peaks: peaks, video: video, memo: {} };
};
BB.draw = function (cv, v, t) {
  var x = cv.getContext('2d'), size = BB.SIZES[v.look.fmt] || BB.SIZES.tall, W = size[0], H = size[1], k = cv.width / W, P = BB.palette(v.look), bg = P[0], ink = P[1], hot = P[2], m = 76;
  var tall = v.look.fmt === 'tall', wideF = v.look.fmt === 'wide', vid = v.video && v.video.videoWidth ? v.video : null;
  x.setTransform(k, 0, 0, k, 0, 0); x.textBaseline = 'alphabetic'; x.textAlign = 'left'; x.globalAlpha = 1;
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  if (vid) { var q = Math.max(W / vid.videoWidth, H / vid.videoHeight), vw = vid.videoWidth * q, vh = vid.videoHeight * q; x.drawImage(vid, (W - vw) / 2, (H - vh) / 2, vw, vh); }

  // title, on its own block when there is a picture behind it
  var tw = wideF ? 1240 : W - m * 2, tt = v.memo.title;
  if (!tt || tt.key !== v.title + v.look.fmt) tt = v.memo.title = Object.assign(fit(x, v.title || ' ', BB.BIG, tall ? 74 : 58, 26, tw - (vid ? 60 : 0), tall ? 4 : 3), { key: v.title + v.look.fmt });
  var y = tall ? 220 : 84, lh = tt.size * 1.18;
  if (v.title) {
    x.font = '800 ' + tt.size + 'px ' + BB.BIG;
    if (vid) { var mw = Math.max.apply(0, tt.lines.map(function (s) { return x.measureText(s).width; })); x.fillStyle = bg; x.fillRect(m, y, mw + 60, lh * tt.lines.length + 44); }
    x.fillStyle = ink; tt.lines.forEach(function (s, i) { x.fillText(s, m + (vid ? 30 : 0), y + (vid ? 22 : 0) + tt.size * 0.92 + i * lh); });
  }

  // waveform: the bars run past a fixed playhead
  var wy = tall ? 1420 : wideF ? 850 : 850, wh = tall ? 190 : 130, step = 24, bw = 14, px = W / 2, base = (t - v.r.s) * RATE / 2;
  var cur = null; for (var ci = 0; ci < v.caps.length; ci++) if (t >= v.caps[ci].s - 0.001) cur = v.caps[ci]; else break;
  if (!cur) cur = v.caps[0];                                    // the breath before the first word
  if (!vid) {
    x.fillStyle = ink; var n = Math.ceil(W / step / 2) + 1, b0 = Math.floor(base);
    for (var i = -n; i <= n; i++) {
      var bi = b0 + i, bt = v.r.s + bi * 2 / RATE, a = bt < v.r.s - 0.01 || bt > v.r.e ? 0 : Math.max(BB.amp(v.peaks, bt), BB.amp(v.peaks, bt + 1 / RATE)), h = Math.max(8, a * wh);
      x.globalAlpha = bi < base ? 1 : 0.32; x.fillRect(px + (bi - base) * step, wy - h / 2, bw, h);
    }
    x.globalAlpha = 1; x.fillStyle = hot; x.fillRect(px - 4, wy - wh / 2 - 26, 8, wh + 52);
  }

  // who is speaking
  var who = cur ? cur.who : v.caps[0] ? v.caps[0].who : -1, name = who >= 0 && v.ep.people[who] ? v.ep.people[who].name : '', ny = vid ? (tall ? 1290 : 800) : wy - wh / 2 - 62;
  if (name && v.look.names !== false) {
    x.font = '700 48px ' + BB.TXT; var nm = fitLine(x, name, W - m * 2 - 40);
    if (vid) { x.fillStyle = bg; x.fillRect(m, ny - 52, x.measureText(nm).width + 36, 72); x.fillStyle = ink; x.fillText(nm, m + 18, ny); }
    else { x.fillStyle = ink; x.fillText(nm, m, ny); }
  }

  // captions, word by word
  if (cur && t <= cur.e + 0.001) caption(x, v, cur, t, W, tall ? (vid ? 1090 : 890) : vid ? 640 : 520, m, [bg, ink, hot], vid);

  // how much is left
  var py = tall ? 1600 : H - 84, done = BB.clamp((t - v.r.s) / (v.r.e - v.r.s), 0, 1);
  x.fillStyle = vid ? bg : ink; x.globalAlpha = vid ? 0.55 : 0.2; x.fillRect(m, py, W - m * 2, 12); x.globalAlpha = 1; x.fillStyle = vid ? hot : ink; x.fillRect(m, py, (W - m * 2) * done, 12);
  if (v.ep.show) { x.font = '600 38px ' + BB.TXT; if (!vid) { x.fillStyle = ink; x.fillText(fitLine(x, v.ep.show, W - m * 2), m, py + 60); } }
  x.setTransform(1, 0, 0, 1, 0, 0);
};
function fitLine(x, s, w) { if (x.measureText(s).width <= w) return s; while (s.length > 1 && x.measureText(s + '\u2026').width > w) s = s.slice(0, -1); return s + '\u2026'; }

function caption(x, v, c, t, W, cy, m, P, vid) {
  var max = v.look.chars || 32, w = W - m * 2, room = W > 1500 ? 1500 : w, z = Math.min(Math.floor(room / (max * 0.49)), 118), lines = c.lines, st = v.look.style, i;
  x.font = '800 ' + z + 'px ' + BB.TXT;
  var wd = lines.map(function (l) { return x.measureText(BB.join(l)).width; }), big = Math.max.apply(0, wd), roomIn = w - (st === 'strip' ? 56 : 20);
  if (big > roomIn) { z = Math.floor(z * roomIn / big); x.font = '800 ' + z + 'px ' + BB.TXT; }
  var sp = x.measureText(' ').width, lh = z * (st === 'strip' ? 1.5 : 1.28), y0 = cy - lh * lines.length / 2 + z * 0.92;
  lines.forEach(function (l, li) {
    var full = x.measureText(BB.join(l)).width, left = (W - full) / 2, y = y0 + li * lh;
    if (st === 'strip') { x.fillStyle = P[1]; x.fillRect(left - 28, y - z * 1.0, full + 56, z * 1.4); }
    else if (vid) { x.fillStyle = P[0]; x.fillRect(left - 24, y - z * 0.98, full + 48, z * 1.3); }
    for (i = 0; i < l.length; i++) {
      var k = l[i], ww = x.measureText(k.t).width, said = t >= k.s - 0.02, now = said && t < (l[i + 1] ? l[i + 1].s : lines[li + 1] && i === l.length - 1 ? lines[li + 1][0].s : c.e) - 0.02;
      if (i && k.sp) left += sp;
      if (st === 'box') {
        if (now) { x.fillStyle = P[2]; box(x, left - z * 0.1, y - z * 0.93, ww + z * 0.2, z * 1.2, z * 0.14); }
        x.fillStyle = now ? BB.inkOn(P[2]) : P[1]; x.fillText(k.t, left, y);
      } else if (st === 'strip') { x.fillStyle = said ? (now ? hotOn(P[2], P[1]) : P[0]) : P[0]; x.globalAlpha = said ? 1 : 0.6; x.fillText(k.t, left, y); x.globalAlpha = 1; }
      else { x.fillStyle = P[1]; x.globalAlpha = said ? 1 : 0.3; x.fillText(k.t, left, y); x.globalAlpha = 1; if (now) { x.fillStyle = P[2]; x.fillRect(left, y + z * 0.16, ww, z * 0.11); } }
      left += ww;
    }
  });
}
/* The accent colour on the strip, unless it would be hard to read there. */
function hotOn(hot, strip) { var a = lum(hot), b = lum(strip), c = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); return c >= 3 ? hot : BB.inkOn(strip); }

/* The cover: the title as large as it fits, and the name. */
BB.cover = function (cv, v) {
  var x = cv.getContext('2d'), size = BB.SIZES[v.look.fmt], W = size[0], H = size[1], k = cv.width / W, P = BB.palette(v.look), m = 76, tall = v.look.fmt === 'tall', vid = v.video && v.video.videoWidth ? v.video : null;
  x.setTransform(k, 0, 0, k, 0, 0); x.globalAlpha = 1; x.textAlign = 'left'; x.fillStyle = P[0]; x.fillRect(0, 0, W, H);
  if (vid) { var q = Math.max(W / vid.videoWidth, H / vid.videoHeight); x.drawImage(vid, (W - vid.videoWidth * q) / 2, (H - vid.videoHeight * q) / 2, vid.videoWidth * q, vid.videoHeight * q); }
  var top = tall ? 330 : 110, f = fit(x, v.title || ' ', BB.BIG, tall ? 124 : 104, 34, W - m * 2 - (vid ? 80 : 0), tall ? 8 : 5), lh = f.size * 1.14, h = lh * f.lines.length;
  if (vid) { x.fillStyle = P[0]; x.fillRect(m, top - 30, W - m * 2, h + 70); }
  x.fillStyle = P[1]; f.lines.forEach(function (s, i) { x.fillText(s, m + (vid ? 40 : 0), top + f.size * 0.92 + i * lh); });
  // the clip's own waveform, end to end
  var n = 40, step = (W - m * 2) / n, wy = tall ? 1430 : H - 250, wh = tall ? 260 : 150, d = (v.r.e - v.r.s) / n;
  if (!vid) for (var i = 0; i < n; i++) { var a = 0, j; for (j = 0; j < 6; j++) a = Math.max(a, BB.amp(v.peaks, v.r.s + (i + j / 6) * d)); x.fillStyle = P[1]; x.fillRect(m + i * step, wy - Math.max(10, a * wh) / 2, step * 0.6, Math.max(10, a * wh)); }
  if (!vid) { x.fillStyle = P[2]; x.fillRect(m + step * n * 0.31, wy - wh / 2 - 30, 8, wh + 60); }
  var who = BB.voice(v.ep, v.clip.a, v.clip.b), name = who >= 0 ? v.ep.people[who].name : '', by = tall ? 1650 : H - 90, line = [v.look.names === false ? '' : name, v.ep.show].filter(Boolean);
  if (vid && line.length) { x.font = '700 46px ' + BB.TXT; x.fillStyle = P[0]; x.fillRect(m, by - 60, W - m * 2, tall && line.length > 1 ? 150 : 90); }
  x.fillStyle = P[1]; x.font = '700 46px ' + BB.TXT;
  if (tall) line.forEach(function (s, i) { x.font = (i ? '500 ' : '700 ') + '46px ' + BB.TXT; x.fillText(fitLine(x, s, W - m * 2 - 60), m + (vid ? 30 : 0), by + i * 62); });
  else x.fillText(fitLine(x, line.join(', '), W - m * 2 - 60), m + (vid ? 30 : 0), by);
  x.setTransform(1, 0, 0, 1, 0, 0);
};
/* The canvas needs both typefaces before the first frame. */
BB.fontsReady = function (cb) {
  if (!document.fonts || !document.fonts.load) return cb();
  var done = false, go = function () { if (!done) { done = true; cb(); } };
  Promise.all([document.fonts.load('800 40px Unbounded'), document.fonts.load('800 40px "Inter Tight"'), document.fonts.load('500 40px "Inter Tight"')]).then(go, go); setTimeout(go, 2500);
};
})(window.BB = window.BB || {});
;
/* media.js */
/* media.js: plays a clip, reads the loudness of the visitor's own recording, and records the preview into a video file. */
(function (BB) {
'use strict';

/* ---------- the player ---------- */
/* Without a recording it is a clock. With one, it follows the sound. shift: seconds between transcript and recording. */
BB.Player = function (onTick) {
  var P = this; P.el = null; P.t = 0; P.s = 0; P.e = 1; P.on = false; P.shift = 0; P.loop = false; P.graph = null;
  var last = 0, raf = 0;
  function tick(now) {
    if (!P.on) return;
    if (P.el) { if (!P.el.paused || P.el.ended) P.t = P.el.currentTime - P.shift; if (P.el.ended) P.t = P.e; }
    else P.t += Math.min(0.25, (now - last) / 1000);
    last = now;
    if (P.graph && P.live) P.live(P.t, P.graph.level());
    if (P.t >= P.e) { P.t = P.e; P.pause(); if (P.done) P.done(); onTick(P.t, false); return; }
    onTick(P.t, true); raf = requestAnimationFrame(tick);
  }
  P.set = function (s, e, keep) { P.s = s; P.e = e; if (!keep || P.t < s || P.t > e) P.seek(s); };
  P.seek = function (t) { P.t = t; if (P.el) { try { P.el.currentTime = Math.max(0, t + P.shift); } catch (x) { /* not ready yet */ } } onTick(P.t, P.on); };
  P.play = function () {
    if (P.on) return Promise.resolve(); if (P.t >= P.e - 0.05) P.t = P.s;
    var go = function () { P.on = true; last = performance.now(); raf = requestAnimationFrame(tick); onTick(P.t, true); };
    if (!P.el) { go(); return Promise.resolve(); }
    P.wire(); P.el.currentTime = Math.max(0, P.t + P.shift);
    return P.el.play().then(go);
  };
  P.pause = function () { P.on = false; cancelAnimationFrame(raf); if (P.el && !P.el.paused) P.el.pause(); onTick(P.t, false); };
  /* The sound goes to the loudspeaker, to a level meter and, while recording, to the video file. */
  P.wire = function () {
    var AC = window.AudioContext || window.webkitAudioContext; if (P.graph || !P.el || !AC) { if (P.graph) P.graph.ac.resume(); return; }
    var ac = new AC(), src = ac.createMediaElementSource(P.el), an = ac.createAnalyser(), buf = new Float32Array(1024); an.fftSize = 1024;
    src.connect(ac.destination); src.connect(an); ac.resume();
    P.graph = { ac: ac, src: src, level: function () { an.getFloatTimeDomainData(buf); var m = 0; for (var i = 0; i < buf.length; i++) m = Math.max(m, Math.abs(buf[i])); return m; } };
  };
  P.load = function (el) { P.pause(); if (P.graph) { P.graph.ac.close(); P.graph = null; } if (P.el) { P.el.removeAttribute('src'); P.el.load(); } P.el = el; };
};

/* ---------- loudness of a real file ---------- */
/* Long MP3 files are read in pieces, so that a two-hour episode does not fill the memory.
   done(peaks) or done(null) when the browser cannot read the sound that way. */
BB.readPeaks = function (file, dur, step, done) {
  var OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, mp3 = /mpeg|mp3/i.test(file.type) || /\.mp3$/i.test(file.name), HZ = 8000;
  if (!OC || !(dur > 0) || !isFinite(dur) || (!mp3 && (file.size > 9e7 || dur > 2700))) return done(null);
  var out = [], size = mp3 && file.size > 6e6 ? 3e6 : file.size, at = 0, win = HZ / BB.RATE;
  function piece() {
    file.slice(at, at + size).arrayBuffer().then(function (b) { return new Promise(function (ok, no) { var p = new OC(1, 1, HZ).decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); }); }).then(function (a) {
      var d = a.getChannelData(0);
      for (var i = 0; i < d.length; i += win) { var m = 0; for (var j = i; j < i + win && j < d.length; j++) { var v = d[j] < 0 ? -d[j] : d[j]; if (v > m) m = v; } out.push(m); }
      at += size; step(Math.min(1, at / file.size)); if (at < file.size) piece(); else finish();
    }).catch(function () { if (out.length && at + size >= file.size) finish(); else done(null); });
  }
  function finish() {
    if (!out.length) return done(null);
    var n = Math.ceil(dur * BB.RATE), p = new Float32Array(n), k = out.length / n, sorted = out.slice().sort(function (x, y) { return x - y; }), top = sorted[Math.floor(sorted.length * 0.97)] || 1;
    for (var i = 0; i < n; i++) p[i] = Math.min(1, (out[Math.floor(i * k)] || 0) / top);
    done(p);
  }
  piece();
};

/* ---------- recording ---------- */
BB.videoType = function () {
  if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return null;
  var l = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1.4D0028,mp4a.40.2', 'video/mp4;codecs=avc1.42E028,mp4a.40.2', 'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
    'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];   // MP4 first, but only the kind that every phone can play
  for (var i = 0; i < l.length; i++) if (MediaRecorder.isTypeSupported(l[i])) return { mime: l[i], ext: /mp4/.test(l[i]) ? 'mp4' : 'webm' };
  return null;
};
/* Plays the clip once and records it. It takes as long as the clip lasts. Returns { stop } ; end(blob or null, ext) */
BB.record = function (o) {
  var P = o.player, type = BB.videoType(), size = BB.SIZES[o.view.look.fmt], k = o.small ? 2 / 3 : 1, cv = document.createElement('canvas'), chunks = [], over = false, dest = null, rec;
  if (!type) { o.end(null, 'none'); return { stop: function () {} }; }
  cv.width = Math.round(size[0] * k / 2) * 2; cv.height = Math.round(size[1] * k / 2) * 2;
  P.pause(); P.seek(P.s); BB.draw(cv, o.view, P.s);
  var stream = cv.captureStream(30);
  if (P.el) { P.wire(); if (P.graph) { dest = P.graph.ac.createMediaStreamDestination(); P.graph.src.connect(dest); dest.stream.getAudioTracks().forEach(function (a) { stream.addTrack(a); }); } }
  try { rec = new MediaRecorder(stream, { mimeType: type.mime, videoBitsPerSecond: o.small ? 4e6 : 8e6, audioBitsPerSecond: 160000 }); } catch (e) { o.end(null, 'none'); return { stop: function () {} }; }
  rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
  rec.onstop = function () { clean(); o.end(over === 'stop' || !chunks.length ? null : new Blob(chunks, { type: type.mime.split(';')[0] }), over === 'stop' ? 'stopped' : type.ext); };
  rec.onerror = function () { over = 'stop'; P.pause(); clean(); o.end(null, 'none'); };
  function clean() { document.removeEventListener('visibilitychange', away); P.frame = null; P.done = null; if (dest) { try { P.graph.src.disconnect(dest); } catch (e) { /* already gone */ } } stream.getTracks().forEach(function (t) { t.stop(); }); }
  function away() { if (over) return; if (document.hidden) { P.pause(); if (rec.state === 'recording') rec.pause(); } else { if (rec.state === 'paused') rec.resume(); P.play(); } }
  document.addEventListener('visibilitychange', away);
  P.frame = function (t) { BB.draw(cv, o.view, t); o.step((t - P.s) / (P.e - P.s), cv); };
  P.done = function () { over = 'end'; BB.draw(cv, o.view, P.e); setTimeout(function () { if (rec.state !== 'inactive') rec.stop(); }, 180); };
  rec.start(1000);
  P.play().catch(function () { over = 'stop'; if (rec.state !== 'inactive') rec.stop(); });
  return { stop: function () { if (over) return; over = 'stop'; P.pause(); if (rec.state !== 'inactive') rec.stop(); } };
};
})(window.BB = window.BB || {});
;
/* sample-en.js */
/* Sample data: an invented show and two invented speakers. The bridges are real.
   One line per subtitle: start, end (seconds), text. The page turns it into a normal .srt file and reads it like any other file. */
(function (BB) {
BB.samples = BB.samples || {};
BB.samples.en = { show: 'How It Holds', title: 'Why bridges fail', no: 14, file: 'how-it-holds-14.srt', lines: `
1.28 3.21 Mira Vantel: Welcome back to How It Holds,
3.28 6.83 the show about things that stay up, and things that don't.
7.13 8.16 I'm Mira Vantel.
8.81 12.18 If you're new here, subscribe, it helps us a lot.
12.61 14.59 My guest today is Jonas Okemba.
14.95 18.07 He has been inspecting bridges for nineteen years.
18.61 19.51 Jonas, hello.
20.57 21.5 Jonas Okemba: Hello, Mira.
21.98 23.63 Thank you for having me.
24.62 27.19 Mira Vantel: Before the disasters, tell me about you.
27.82 30.03 What made you want to do this job?
30.91 32.52 Jonas Okemba: My father drove a truck.
32.98 36.35 When I was nine, I went with him one summer,
36.41 42.02 and before every old bridge he stopped, got out, and looked at it for a minute.
42.49 46.46 I was bored, so I asked him what he was looking for.
46.76 49.52 He said, “I'm asking it if it's tired.”
50 51.94 I laughed at him for years.
52.59 58.17 And then one day I was standing under a bridge with a hammer in my hand,
58.24 60.2 and I heard myself say it.
60.7 61.74 Are you tired?
62.44 64.14 That's still the whole job.
64.6 69.29 You ask the question, and you have to know how to hear the answer.
69.92 72.32 Mira Vantel: Let's start with something simple, then.
72.88 74.73 Is a bridge supposed to move?
75.73 77.63 Jonas Okemba: Yes, and it never stops.
78.29 82.6 Every bridge you have ever crossed was moving under your feet.
82.99 87.37 People think strong means stiff, but it's closer to the opposite.
87.7 92.51 A bridge that can't move will crack, because the weather moves it anyway.
93.12 96.28 Take a steel bridge that is one kilometre long.
96.63 101.8 When it warms up by ten degrees, it gets about twelve centimetres longer.
102.2 103.46 You can't stop that.
104.11 106.43 You can only leave room for it.
106.9 111.61 So the next time you drive over those metal teeth in the road,
111.67 117.63 and you hear that double knock under the tyres, that's the gap we left for summer.
118.83 122.1 Mira Vantel: I always thought that noise meant something was broken.
123.1 126.01 Jonas Okemba: No, it's the sound of something working.
127.27 129.23 Mira Vantel: And so every bridge has those?
130.57 132.07 Jonas Okemba: Almost every long one.
132.78 135.76 Short ones hide the movement in their supports.
136.22 140.31 There's a thick rubber pad between the deck and the pillar,
140.37 143 and it bends a little, all day long.
143.54 145.53 As I said, it never stops.
146.92 147.25 Mira Vantel: Okay.
147.95 149.5 Let's do the famous ones.
150.14 153.06 What happened to the wobbly bridge in London?
153.9 157.89 Jonas Okemba: In June 2000, London opened a new footbridge
157.95 160.69 across the Thames, the Millennium Bridge.
160.97 162.88 Two days later it was closed.
163.63 164.65 It wasn't weak.
165.29 167.35 It could carry the crowd easily.
167.85 170.37 The problem was the way people walk.
170.91 176.07 With every step you push a little to the side, and you never notice.
176.45 182.72 That day the deck moved by a few millimetres, so people did what you do on a boat.
183.23 186.22 They spread their feet and leaned with it.
186.73 189.37 And that pushed the bridge even more.
189.7 193.66 Thousands of strangers were shaking a bridge together,
193.72 196.12 just by trying not to fall over.
197.07 198.86 Mira Vantel: That's wonderful and terrifying.
199.28 201.94 And so how do you fix something like that?
203.16 206.98 Jonas Okemba: With shock absorbers, a bit like the ones in a car.
207.5 214.08 They put about ninety of them under the deck, and it opened again in 2002.
214.58 216.6 It has been calm ever since.
217.35 219.56 What I like is what came after.
219.92 223.72 Before that day, most of us treated people as weight.
224.29 230.63 Now, when somebody draws a footbridge, they also have to ask how the crowd will walk.
231.46 235.38 Mira Vantel: There's also that old film of a bridge twisting like a ribbon.
235.85 236.73 What was that?
237.65 242.34 Jonas Okemba: That's Tacoma Narrows, in the United States, in 1940.
242.68 245.47 It opened in July and it fell in November.
245.81 249.66 The wind that morning was about sixty-five kilometres an hour.
249.98 252.95 That's a windy day, it isn't a hurricane.
253.59 257.54 People often say the wind pushed at just the right rhythm,
257.6 259.58 like a parent pushing a swing.
259.92 261.58 But the wind was steady.
262.16 267.25 The deck was thin, with flat sides, and once it started to twist,
267.31 270.71 the twist changed the way the air pushed on it.
271.12 273.8 So each twist made the next one bigger.
274.36 276.42 The bridge was feeding itself.
277.46 278.52 Mira Vantel: Did anybody die?
279.57 280.24 Jonas Okemba: No people.
280.84 281.63 A dog did.
282.06 286.29 He was called Tubby, and he was too scared to leave the car.
286.87 290.61 Since then, models of long bridges go into a wind
290.67 293.66 tunnel before anyone builds the real thing.
294.64 299.01 Mira Vantel: When engineers talk among themselves, which failure comes up the most?
299.95 302.07 Jonas Okemba: Quebec, in 1907.
302.65 306.39 It was going to have the longest span in the world.
306.81 309.75 The engineers made it longer on paper,
309.81 313.98 but they didn't redo the sums for its own weight in time.
314.45 316.18 The workers saw it first.
316.7 318.03 Plates were bending.
318.54 321.26 Holes that should have lined up didn't.
321.74 324.49 Letters went back and forth for weeks.
325.07 330.88 And on the twenty-ninth of August, near the end of the working day, it came down.
331.31 332.95 Seventy-five workers died.
333.69 337.02 What stays with me is that it wasn't a surprise.
337.53 342.99 The bridge had been sending a message for weeks, and nobody acted on it in time.
343.91 348.87 Mira Vantel: Is it true that Canadian engineers wear a ring made from a bridge that fell?
349.86 351.28 Jonas Okemba: They do wear a ring.
351.71 357.18 It's a small plain one, on the little finger of the hand they write with,
357.25 360.74 so it touches the paper when they sign a drawing.
361.28 367.2 The story says the first rings were made from the steel of that bridge in Quebec.
367.59 370.41 It's a beautiful story, and it isn't true.
370.71 373.34 But the reason for the ring is true.
373.95 379.15 It's there to remind you that someone will stand under the thing you draw.
380.43 384.16 Mira Vantel: What's the smallest thing that ever brought down a big bridge?
385.14 388.33 Jonas Okemba: A crack about two and a half millimetres deep.
388.75 395.66 In December 1967, a road bridge between Ohio and West Virginia was full of cars,
395.72 397.49 ten days before Christmas.
398.04 403.16 The deck hung from chains, and the chains were made of long steel bars.
403.7 409.88 One bar had that crack, hidden inside a joint, where no inspector could have seen it.
410.37 411.1 It snapped.
411.8 415.86 The bar next to it took all the load and couldn't hold it.
416.19 419.94 In about a minute the whole bridge was in the river.
420.38 421.77 Forty-six people died.
422.37 425.53 After that, the United States made a rule.
426.15 428.85 Bridges get inspected on a fixed calendar.
429.17 433.05 My whole job exists because of two and a half millimetres.
433.92 436.4 Mira Vantel: So what does an inspection look like?
436.99 438.06 I imagine lasers.
439.14 441.14 Jonas Okemba: People are always disappointed.
441.75 445.27 It's a torch, a hammer, a rope and a notebook.
445.84 448.05 I tap the concrete and I listen.
448.66 450.05 Good concrete rings.
450.76 453.97 Bad concrete sounds hollow, like a cardboard box.
454.31 458.47 I've found more problems with my ears than with any machine.
458.79 460.67 And then I write it down,
460.74 465.79 because a crack only means something when you know how long it was last year.
466.74 470.56 Mira Vantel: When I see a crack in a concrete bridge, should I worry?
471.55 473.23 Jonas Okemba: Most of the time, no.
473.66 476.4 Concrete is supposed to have fine cracks.
477.04 481.34 It's very strong when you squeeze it, and weak when you pull it.
481.65 484.51 So we put steel inside to do the pulling.
485.07 487.75 A crack as thin as a hair is normal.
488.13 491.67 What I don't like is a brown stain under the crack.
491.98 494.69 Brown means water has reached the steel.
495.12 500.95 Rust takes up more room than steel, so it pushes the concrete off from the inside.
501.28 506.02 If you see brown streaks, and lumps of concrete on the ground,
506.08 509.32 take a photo and tell the city the same day.
510.27 514.99 Mira Vantel: If you had to name the biggest enemy of a bridge, what would it be?
515.28 515.69 Trucks?
516.36 517.08 Earthquakes?
518.22 518.63 Jonas Okemba: Water.
519.15 523.46 Everybody looks up at the cables, and I look down at the river.
523.78 529.37 When a river floods, the water speeds up around the pillars, and it digs.
529.9 533.77 It carries away the ground that the bridge is standing on.
534.23 535.5 We call that scour.
536.09 538.83 From the road, everything looks perfect.
539.39 543.96 The paint is clean, the lights work, and underneath there's a hole.
544.5 549.17 In the United States, it's the most common reason why bridges collapse.
549.53 555.24 And when the flood goes down, loose sand fills the hole again, so you'd never know.
555.84 557.48 That's why we send divers.
558.59 560.8 Mira Vantel: I had no idea there were divers.
561.75 566.97 Jonas Okemba: Yes, and they work mostly by touch, because the water is usually brown.
567.31 571.15 They put a hand on the pillar and they follow it down.
571.45 572.52 I did it once.
573.19 574.4 I didn't like it.
575.32 579.88 Mira Vantel: Is it true that soldiers have to stop marching when they cross a bridge?
580.86 583.8 Jonas Okemba: It's true, and we know the day it started.
584.13 587.96 In April 1831, seventy-four soldiers marched
588.03 590.77 across a suspension bridge near Manchester.
591.17 594.95 They felt it bounce, and they thought it was funny.
595.53 601.45 So they stepped harder, all together, and some of them whistled a marching tune.
602 607.17 Then an iron column came down, and about forty men fell into the river.
607.76 610.29 Nobody died, the water was shallow.
610.82 615.2 After that, the British Army gave an order that still exists.
615.59 617.37 On a bridge, break step.
618.02 620.64 Walk like a crowd, not like an army.
621.46 623.44 Mira Vantel: But in London it was a crowd.
624.5 625.03 Jonas Okemba: Exactly.
625.52 628.45 An army that walks like a crowd is safe.
628.91 631.5 A crowd that walks like an army isn't.
631.92 635.53 That's my favourite joke, and nobody laughs at it.
636.34 641.03 Mira Vantel: After nineteen years of looking for problems, do you still trust bridges?
642.07 644.48 Jonas Okemba: More than almost anything else I use.
644.91 648.13 Ask yourself how many collapses you can name.
648.67 649.07 Three?
649.73 650.07 Four?
650.82 653.62 We've covered most of the famous ones today.
654.17 656.46 You know them because they're rare.
656.82 660.29 For each one that fell, there are thousands that
660.35 663.3 stood up this morning, and nobody clapped.
663.66 668.93 Somebody went out in the cold, with a torch and a hammer, and looked.
669.57 674.7 On a good day, the best news I can bring back is that nothing happened.
675.32 677.61 I think that's a good job to have.
678.35 681.87 Mira Vantel: What should our listeners look at, on their way to work?
683 684.18 Jonas Okemba: Look at the ends.
684.58 687.12 Look where the bridge meets the road.
687.64 693.43 If there's a step there, or a bump that wasn't there last year, something has moved.
693.9 697.61 And look underneath, if you can walk there safely.
698 702.14 You'll see the supports, the rubber pads, the little gaps.
702.67 704.92 Those ugly details are the bridge.
705.23 708.24 The pretty part is just what they hold up.
709.04 711.19 Mira Vantel: Jonas Okemba, thank you so much.
712.34 713.59 Jonas Okemba: Thank you, Mira.
714.81 716.28 Mira Vantel: That was How It Holds.
716.95 721.05 If you enjoyed it, send it to someone who's afraid of bridges.
721.55 722.75 See you next week.
` };
})(window.BB = window.BB || {});
;
/* sample-fr.js */
/* Sample data: an invented show and two invented speakers. The bridges are real.
   One line per subtitle: start, end (seconds), text. The page turns it into a normal .srt file and reads it like any other file. */
(function (BB) {
BB.samples = BB.samples || {};
BB.samples.fr = { show: 'Ça tient', title: 'Pourquoi les ponts tombent', no: 14, file: 'ca-tient-14.srt', lines: `
1.18 5.07 Mira Vantel: Bienvenue dans Ça tient, le podcast des choses qui tiennent debout,
5.13 6.54 et de celles qui tombent.
6.81 8.08 Je suis Mira Vantel.
8.68 12.27 Si vous nous découvrez, abonnez-vous, ça nous aide beaucoup.
12.67 15.09 Mon invité aujourd'hui, c'est Jonas Okemba.
15.42 17.82 Il inspecte des ponts depuis dix-neuf ans.
18.32 19.24 Jonas, bonjour.
20.22 21.02 Jonas Okemba: Bonjour Mira.
21.46 22.87 Merci de m'avoir invité.
23.79 26.79 Mira Vantel: Avant de parler des catastrophes, parlez-moi de vous.
27.37 30.37 Qu'est-ce qui vous a donné envie de faire ce métier ?
31.19 32.98 Jonas Okemba: Mon père conduisait un camion.
33.29 37.22 Quand j'avais neuf ans, je suis parti avec lui tout un été,
37.28 42.76 et avant chaque vieux pont il s'arrêtait, il descendait, et il le regardait une minute.
43.2 46.96 Je m'ennuyais, alors je lui ai demandé ce qu'il cherchait.
47.24 50.81 Il m'a répondu : « Je lui demande s'il est fatigué. »
51.25 54.08 Je me suis moqué de lui pendant des années.
54.56 57.41 Et puis un jour, j'étais sous un pont,
57.47 61.23 un marteau à la main, et je me suis entendu le dire.
61.69 62.77 Tu es fatigué ?
63.42 64.79 Tout le métier est là.
65.22 68.96 On pose la question, et il faut savoir écouter la réponse.
69.55 71.43 Mira Vantel: Commençons par une question simple.
71.94 74.26 Est-ce qu'un pont a le droit de bouger ?
75.06 76.93 Jonas Okemba: Oui, et il n'arrête jamais.
77.54 81.68 Tous les ponts que vous avez traversés bougeaient sous vos pieds.
82.05 86.41 On croit que solide veut dire rigide, mais c'est presque le contraire.
86.71 89.49 Un pont qui ne peut pas bouger se fissure,
89.55 92.57 parce que la météo le fait bouger de toute façon.
93.13 95.49 Prenez un pont en acier d'un kilomètre.
95.81 100.68 Quand il se réchauffe de dix degrés, il s'allonge d'environ douze centimètres.
101.05 102.57 On ne peut pas l'empêcher.
103.17 105.98 On peut seulement lui laisser de la place.
106.42 110.48 La prochaine fois que vous roulerez sur ces dents en métal,
110.54 117.48 et que vous entendrez ce double choc sous les pneus, dites-vous que c'est l'espace qu'on a laissé pour l'été.
118.59 122.66 Mira Vantel: J'ai toujours cru que ce bruit voulait dire que quelque chose était cassé.
123.59 126.85 Jonas Okemba: Non, c'est le bruit de quelque chose qui marche.
128.02 130 Mira Vantel: Et donc tous les ponts en ont ?
131.23 132.68 Jonas Okemba: Presque tous les longs.
133.32 136.23 Les petits cachent le mouvement dans leurs appuis.
136.66 140.92 Il y a un gros bloc de caoutchouc entre le tablier et le pilier,
140.98 143.78 et il se déforme un peu, toute la journée.
144.28 146.93 Comme je l'ai dit, ça ne s'arrête jamais.
148.09 148.54 Mira Vantel: D'accord.
149.19 150.71 Passons aux ponts célèbres.
151.3 154.97 Que s'est-il passé avec la passerelle qui tremblait à Londres ?
155.75 159.79 Jonas Okemba: En juin 2000, Londres ouvre une nouvelle passerelle
159.85 162.13 sur la Tamise, le Millennium Bridge.
162.39 164.77 Deux jours plus tard, elle est fermée.
165.34 166.89 Elle n'était pas fragile.
167.48 170.08 Elle pouvait porter la foule sans difficulté.
170.54 173.36 Le problème, c'était notre façon de marcher.
173.85 179.39 À chaque pas, on pousse un peu sur le côté, et on ne s'en rend jamais compte.
179.74 183.59 Ce jour-là, le tablier a bougé de quelques millimètres,
183.65 186.65 alors les gens ont fait comme sur un bateau.
187.13 190.79 Ils ont écarté les pieds et ils ont suivi le mouvement.
191.25 193.99 Et ça a poussé le pont encore plus fort.
194.29 197.73 Des milliers d'inconnus secouaient un pont ensemble,
197.79 200.44 simplement en essayant de ne pas tomber.
201.32 202.93 Mira Vantel: C'est magnifique et terrifiant.
203.32 205.24 Et comment est-ce qu'on répare ça ?
206.37 209.95 Jonas Okemba: Avec des amortisseurs, un peu comme ceux d'une voiture.
210.42 214.04 On en a posé environ quatre-vingt-dix sous le tablier,
214.1 217.4 et la passerelle a rouvert en 2002.
217.86 219.29 Elle est calme depuis.
219.98 221.92 Ce que j'aime, c'est la suite.
222.25 227.11 Avant ce jour-là, la plupart d'entre nous comptaient les gens comme un poids.
227.63 231.02 Maintenant, quand quelqu'un dessine une passerelle,
231.08 234.64 il doit aussi se demander comment la foule va marcher.
235.41 239.3 Mira Vantel: Il y a aussi ce vieux film d'un pont qui se tord comme un ruban.
239.73 240.88 Qu'est-ce que c'était ?
241.73 245.82 Jonas Okemba: C'est le pont de Tacoma, aux États-Unis, en 1940.
246.13 249.26 Il a ouvert en juillet et il est tombé en novembre.
249.58 253.74 Le vent soufflait ce matin-là à environ soixante-cinq kilomètres à l'heure.
254.03 257.63 C'est un jour de grand vent, ce n'est pas un ouragan.
258.21 261.42 On dit souvent que le vent poussait au bon rythme,
261.48 263.95 comme un parent qui pousse une balançoire.
264.27 266.01 Mais le vent était régulier.
266.55 272.3 Le tablier était mince, avec des côtés plats, et quand il a commencé à se tordre,
272.36 275.71 la torsion a changé la façon dont l'air le poussait.
276.09 278.86 Chaque torsion rendait la suivante plus forte.
279.38 281.34 Le pont se nourrissait lui-même.
282.31 283.77 Mira Vantel: Il y a eu des morts ?
284.74 285.52 Jonas Okemba: Aucun humain.
286.07 286.68 Un chien.
287.08 291.4 Il s'appelait Tubby, et il avait trop peur pour sortir de la voiture.
291.93 295.04 Depuis, on teste une maquette des longs ponts
295.1 297.82 en soufflerie avant de construire le vrai.
298.72 303.31 Mira Vantel: Quand les ingénieurs parlent entre eux, quel accident revient le plus souvent ?
304.17 306.14 Jonas Okemba: Québec, en 1907.
306.67 309.73 Ce devait être la plus longue portée du monde.
310.12 313.11 Les ingénieurs l'ont allongée sur le papier,
313.17 317.47 mais ils n'ont pas refait à temps le calcul de son propre poids.
317.91 320.03 Les ouvriers l'ont vu les premiers.
320.4 321.68 Des plaques pliaient.
322.15 325.49 Des trous qui devaient s'aligner ne s'alignaient plus.
325.94 329.16 Pendant des semaines, on a échangé des lettres.
329.7 334.75 Et le vingt-neuf août, vers la fin de la journée de travail, tout est tombé.
335.15 337.26 Soixante-quinze ouvriers sont morts.
337.83 341.4 Ce qui me reste, c'est que ce n'était pas une surprise.
341.87 346.6 Le pont envoyait un message depuis des semaines, et personne n'a agi à temps.
347.46 350.21 Mira Vantel: Est-ce vrai que les ingénieurs canadiens portent
350.27 353 une bague faite avec un pont qui est tombé ?
353.91 355.58 Jonas Okemba: Ils portent bien une bague.
355.98 360.77 Elle est petite, toute simple, au petit doigt de la main qui écrit,
360.83 364.37 pour qu'elle touche le papier quand ils signent un plan.
364.87 369.84 On raconte que les premières ont été faites avec l'acier du pont de Québec.
370.2 373.01 C'est une belle histoire, et elle est fausse.
373.29 375.77 Mais la raison de la bague est vraie.
376.33 380.8 Elle est là pour rappeler que quelqu'un marchera sous ce qu'on dessine.
381.98 385.89 Mira Vantel: Quelle est la plus petite chose qui ait fait tomber un grand pont ?
386.79 389.62 Jonas Okemba: Une fissure d'environ deux millimètres et demi.
390.01 395.54 En décembre 1967, un pont routier entre l'Ohio et la Virginie-Occidentale
395.6 398.67 était plein de voitures, dix jours avant Noël.
399.18 401.9 Le tablier était suspendu à des chaînes,
401.96 405.41 et ces chaînes étaient faites de longues barres d'acier.
405.91 409.92 Une barre avait cette fissure, cachée dans une articulation,
409.98 412.69 là où aucun inspecteur ne pouvait la voir.
413.15 413.99 Elle a cassé.
414.64 418.29 La barre d'à côté a pris toute la charge et n'a pas tenu.
418.59 422.5 En une minute environ, tout le pont était dans la rivière.
422.91 424.93 Quarante-six personnes sont mortes.
425.37 428.35 Après ça, les États-Unis ont créé une règle.
428.92 431.13 On inspecte les ponts à dates fixes.
431.42 434.75 Mon métier existe à cause de deux millimètres et demi.
435.55 438.49 Mira Vantel: Alors, ça ressemble à quoi, une inspection ?
439.03 440.17 J'imagine des lasers.
441.16 442.98 Jonas Okemba: Les gens sont toujours déçus.
443.66 447.23 C'est une lampe, un marteau, une corde et un carnet.
447.75 449.81 Je tape sur le béton et j'écoute.
450.37 452.06 Le bon béton sonne clair.
452.72 455.19 Le mauvais sonne creux, comme un carton.
455.5 460.43 J'ai trouvé plus de problèmes avec mes oreilles qu'avec n'importe quelle machine.
460.72 464.34 Et ensuite je note, parce qu'une fissure ne veut rien dire
464.4 467.85 si on ne sait pas quelle longueur elle avait l'an dernier.
468.72 473.62 Mira Vantel: Quand je vois une fissure dans un pont en béton, est-ce que je dois m'inquiéter ?
474.53 476.3 Jonas Okemba: La plupart du temps, non.
476.69 479.08 Le béton a toujours de fines fissures.
479.66 483.79 Il est très fort quand on l'écrase, et faible quand on tire dessus.
484.07 487.41 C'est l'acier, à l'intérieur, qui se charge de tirer.
487.93 490.82 Une fissure fine comme un cheveu est normale.
491.17 495.04 Ce que je n'aime pas, c'est une tache brune sous la fissure.
495.33 498.16 Le brun veut dire que l'eau a atteint l'acier.
498.57 503.84 La rouille prend plus de place que l'acier, et elle pousse le béton de l'intérieur.
504.15 508.85 Si vous voyez des coulures brunes et des morceaux de béton par terre,
508.91 512.33 prenez une photo et prévenez la mairie le jour même.
513.21 515.39 Mira Vantel: Quel est le pire ennemi d'un pont ?
515.66 516.43 Les camions ?
517.04 518.71 Les tremblements de terre ?
519.77 520.09 Jonas Okemba: L'eau.
520.57 525.07 Tout le monde regarde les câbles, là-haut, et moi je regarde la rivière.
525.36 530.91 Quand une rivière est en crue, l'eau accélère autour des piliers, et elle creuse.
531.4 534.42 Elle emporte le sol sur lequel le pont est posé.
534.85 536.51 On appelle ça l'affouillement.
536.94 539.39 Depuis la route, tout a l'air parfait.
539.9 544.5 La peinture est propre, les lampes marchent, et dessous il y a un trou.
545 548.73 Aux États-Unis, c'est la première cause d'effondrement des ponts.
549.07 554.16 Et quand la crue redescend, le sable remplit le trou, et on ne voit plus rien.
554.71 557.02 C'est pour ça qu'on envoie des plongeurs.
557.93 560.7 Mira Vantel: Je ne savais pas qu'il y avait des plongeurs.
561.58 564.55 Jonas Okemba: Si, et ils travaillent surtout au toucher,
564.61 567.39 parce que l'eau est presque toujours trouble.
567.7 571.84 Ils posent une main sur le pilier et ils le suivent jusqu'en bas.
572.12 573.53 Je l'ai fait une fois.
574.15 575.27 Je n'ai pas aimé.
576.12 580.49 Mira Vantel: Est-ce vrai que les soldats doivent arrêter de marcher au pas sur un pont ?
581.39 584.69 Jonas Okemba: C'est vrai, et on connaît le jour où ça a commencé.
585 588.9 En avril 1831, soixante-quatorze soldats traversent
588.96 591.14 un pont suspendu près de Manchester.
591.51 594.34 Ils le sentent rebondir, et ça les amuse.
594.87 600.41 Alors ils tapent plus fort, tous ensemble, et certains sifflent un air de marche.
600.92 606.17 Une colonne en fer s'effondre, et une quarantaine d'hommes tombent dans la rivière.
606.71 609.59 Personne n'est mort, l'eau était peu profonde.
610.08 614.39 Après ça, l'armée britannique a donné un ordre qui existe toujours.
614.75 616.62 Sur un pont, rompez le pas.
617.22 620.1 Marchez comme une foule, pas comme une armée.
620.86 622.93 Mira Vantel: Mais à Londres, c'était une foule.
623.8 624.45 Jonas Okemba: Exactement.
624.9 628.31 Une armée qui marche comme une foule ne risque rien.
628.74 631.46 Une foule qui marche comme une armée, si.
631.85 634.9 C'est ma blague préférée, et personne n'en rit.
635.65 640.64 Mira Vantel: Après dix-neuf ans à chercher des problèmes, vous faites encore confiance aux ponts ?
641.6 643.48 Jonas Okemba: Plus qu'à presque tout le reste.
643.88 647.21 Demandez-vous combien d'effondrements vous pouvez citer.
647.71 648.2 Trois ?
648.8 649.33 Quatre ?
650.03 652.41 On a parlé des plus célèbres aujourd'hui.
652.92 655.56 Vous les connaissez parce qu'ils sont rares.
655.89 661.26 Pour chaque pont tombé, il y en a des milliers qui sont restés debout ce matin,
661.32 662.81 et personne n'a applaudi.
663.14 668.74 Quelqu'un est sorti dans le froid, avec une lampe et un marteau, et il a regardé.
669.34 672.99 Les bons jours, la meilleure nouvelle que je rapporte,
673.05 674.94 c'est qu'il ne s'est rien passé.
675.51 677.62 Je trouve que c'est un beau métier.
678.3 681.95 Mira Vantel: Qu'est-ce que nos auditeurs devraient regarder en allant au travail ?
682.99 684.12 Jonas Okemba: Regardez les bouts.
684.5 687.37 Regardez l'endroit où le pont rejoint la route.
687.85 690.81 S'il y a une marche, ou une bosse qui n'était
690.86 693.59 pas là l'an dernier, quelque chose a bougé.
694.03 697.97 Et regardez dessous, si vous pouvez y marcher sans danger.
698.32 702.79 Vous verrez les appuis, les blocs de caoutchouc, les petits espaces.
703.28 706.38 Ces détails pas très beaux, c'est eux, le pont.
706.67 709.87 La jolie partie, c'est seulement ce qu'ils portent.
710.61 712.34 Mira Vantel: Jonas Okemba, merci beaucoup.
713.52 714.23 Jonas Okemba: Merci Mira.
715.36 716.31 Mira Vantel: C'était Ça tient.
716.93 721.03 Si l'épisode vous a plu, envoyez-le à quelqu'un qui a peur des ponts.
721.49 722.85 À la semaine prochaine.
` };
})(window.BB = window.BB || {});
;