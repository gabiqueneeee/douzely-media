/* page.js: the public page. Scrolling the page moves the playhead along the sample episode. */
(function (BB) {
'use strict';
var $ = function (id) { return document.getElementById(id); }, L = document.documentElement.lang === 'fr' ? 'fr' : 'en', W = BB.say[L], cv = $('strip'), tag = $('tag'), line = $('line'), box = cv.parentNode;
var s = BB.samples[L], ep = BB.mark(BB.episode(BB.parse(BB.sampleSRT(L)), { show: s.show, title: s.title })), peaks = BB.textPeaks(ep);
var figs = [].slice.call(document.querySelectorAll('.cut')), cuts = figs.map(function (f) { return [+f.dataset.s, +f.dataset.e]; });
BB.store.set('lang', L);

/* ---------- the strip and the line ---------- */
var bars = [], step = 5, W0 = 0;
function level(a, b) { var m = 0, n = 0, i; for (i = Math.floor(a * BB.RATE); i < b * BB.RATE && i < peaks.length; i++) { m += peaks[i]; n++; } return n ? m / n : 0; }
function measure() {
  W0 = document.documentElement.clientWidth; step = W0 < 700 ? 4 : 7; var n = Math.floor(W0 / step), d = ep.dur / n, i, o; bars = [];
  for (i = 0; i < n; i++) bars.push(level(i * d, (i + 1) * d)); o = bars.slice().sort(function (a, b) { return a - b; });
  var lo = o[Math.floor(n * 0.03)], hi = o[Math.floor(n * 0.97)]; bars = bars.map(function (v) { return 0.14 + 0.86 * BB.clamp((v - lo) / (hi - lo), 0, 1); });
}
function progress() { var max = document.documentElement.scrollHeight - innerHeight; return max > 0 ? BB.clamp(scrollY / max, 0, 1) : 0; }
function paint() {
  var big = W0 < 1100 ? 84 : 170, small = W0 < 1100 ? 40 : 46, h = Math.max(small, big - Math.max(0, scrollY - box.offsetTop0)), d = Math.min(devicePixelRatio || 1, 2), p = progress(), px = p * W0, x, i;
  if (cv.style.height !== h + 'px') cv.style.height = h + 'px'; var cw = Math.round(W0 * d), ch = Math.round(h * d); if (cv.width !== cw) cv.width = cw; if (cv.height !== ch) cv.height = ch;
  x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.fillStyle = '#FFD60A'; x.fillRect(0, 0, W0, h);
  var bw = step * 0.62, H = h - (h > small + 1 ? 14 : 12);
  for (i = 0; i < bars.length; i++) {
    var bx = i * step, t = (bx + bw / 2) / W0 * ep.dur; if (cuts.some(function (c) { return t >= c[0] && t <= c[1]; })) continue;
    var a = bars[i] * H; x.globalAlpha = bx < px ? 1 : 0.42; if (h > small + 30) x.globalAlpha = 1; x.fillStyle = '#000'; x.fillRect(bx, (h - a) / 2, bw, a);
  }
  x.globalAlpha = 1; cuts.forEach(function (c) { x.fillStyle = '#000'; var a = c[0] / ep.dur * W0, b = c[1] / ep.dur * W0; if (h <= small + 30) { x.fillStyle = '#FF5A47'; x.fillRect(a, h - 8, b - a, 5); } else x.fillRect(a, h / 2 - 1, b - a, 2); });
  x.fillStyle = '#FF5A47'; x.fillRect(Math.min(px, W0 - 4), 0, 4, h);
  if (h <= small + 1) { x.fillStyle = '#000'; x.fillRect(0, h - 3, W0, 3); }
  line.style.transform = 'translateX(' + Math.min(px, W0 - 4) + 'px)'; tag.textContent = BB.clock(p * ep.dur); tag.style.transform = 'translateX(' + BB.clamp(px - tag.offsetWidth / 2, 0, W0 - tag.offsetWidth) + 'px)';
}
box.onclick = function (e) { var max = document.documentElement.scrollHeight - innerHeight; scrollTo({ top: e.clientX / W0 * max, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };

/* ---------- three blocks, cut out of the strip, become three clips ---------- */
function beams() {
  var hero = $('hero').getBoundingClientRect(), svg = $('beams'), top = (W0 < 1100 ? 84 : 170) - box.offsetHeight, h = '';
  svg.setAttribute('viewBox', '0 0 ' + hero.width + ' ' + hero.height);
  figs.forEach(function (f, i) {
    var y = f.offsetTop + f.offsetParent.offsetTop, a = cuts[i][0] / ep.dur * W0, b = cuts[i][1] / ep.dur * W0, l = f.offsetLeft + f.offsetParent.offsetLeft, q = l + f.offsetWidth;
    if (f.offsetParent === $('hero')) { y = f.offsetTop; l = f.offsetLeft; q = l + f.offsetWidth; }
    h += '<path fill="#FFF1A8" d="M ' + [a, top].join(' ') + ' L ' + [b, top].join(' ') + ' L ' + [q, y].join(' ') + ' L ' + [l, y].join(' ') + ' Z"/>';
    var n = 13, m = '', d = (cuts[i][1] - cuts[i][0]) / n, v = [], k; for (k = 0; k < n; k++) v.push(level(cuts[i][0] + k * d, cuts[i][0] + (k + 1) * d)); var mx = Math.max.apply(0, v), mn = Math.min.apply(0, v);
    v.forEach(function (z, k) { var hh = 14 + 84 * (z - mn) / (mx - mn || 1); m += '<rect x="' + (k * 10 + 1) + '" y="' + (50 - hh / 2).toFixed(1) + '" width="6" height="' + hh.toFixed(1) + '"/>'; });
    var g = f.querySelector('.mini'); g.setAttribute('viewBox', '0 0 130 100'); g.setAttribute('preserveAspectRatio', 'none'); g.innerHTML = m;
  });
  svg.innerHTML = h;
}

/* ---------- the live clip ---------- */
var all = BB.choose(ep, Object.assign({}, BB.RULES, { n: 8 })), clip = all.reduce(function (b, c) { return Math.abs(ep.sents[c.a].s - 575) < Math.abs(ep.sents[b.a].s - 575) ? c : b; }), look = { style: 'box', fmt: 'tall', pal: 'ink', chars: 24, names: true };
var demo = $('demo'), btn = $('demoPlay'), view, P = new BB.Player(function (t, on) { if (!view) return; BB.draw(demo, view, !on && t <= P.s + 0.02 ? P.s + 1.6 : t); btn.textContent = on ? btn.dataset.stop : btn.dataset.play; });
function fresh() { view = BB.view(ep, clip, BB.titles(ep, clip.a, clip.b)[0].t, look, peaks, null); P.set(view.r.s, view.r.e, true); P.seek(P.t); }
btn.onclick = demo.onclick = function () { if (P.on) P.pause(); else P.play(); };
document.querySelectorAll('input[name=demo]').forEach(function (r) { r.onchange = function () { look.style = r.value; look.pal = { box: 'ink', strip: 'canary', fill: 'sea' }[r.value]; fresh(); if (!P.on && !matchMedia('(prefers-reduced-motion: reduce)').matches) P.play(); }; });
if (window.IntersectionObserver) new IntersectionObserver(function (e) { if (!e[0].isIntersecting && P.on) P.pause(); }).observe(demo);

/* ---------- contact ---------- */
$('mail').href = BB.mailto(W.mailSub, W.mailBody);
$('copyMail').onclick = function () { BB.copy(BB.address(), function (ok) { $('mailMsg').textContent = ok ? W.copied : W.notCopied.replace('{a}', BB.address()); }); };

function all0() { box.offsetTop0 = document.querySelector('.bar').offsetHeight; measure(); beams(); paint(); }
var busy = false; addEventListener('scroll', function () { if (!busy) { busy = true; requestAnimationFrame(function () { busy = false; paint(); }); } }, { passive: true });
addEventListener('resize', all0); all0(); BB.fontsReady(function () { all0(); fresh(); });
})(window.BB = window.BB || {});
