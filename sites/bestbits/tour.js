/* tour.js: the app shows itself in under a minute. It presses the real buttons on the sample interview. */
(function (BB) {
'use strict';
var $ = function (id) { return document.getElementById(id); }, calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var W = BB.say[document.documentElement.lang === 'fr' ? 'fr' : 'en'], box = $('tour'), on = false, step = -1, t = 0, last = 0, raf = 0, paused = false, did = 0, timers = [], P = BB.player, st = BB.st;
var HARD = function () { return st.clips.findIndex(function (c) { return st.ep.sents.slice(c.a, c.b + 1).some(function (s) { return /1967/.test(s.text); }); }); };

/* Puts a part of the page in the free space above the caption box. */
function show(el, light) {
  document.querySelectorAll('.lit').forEach(function (e) { e.classList.remove('lit'); }); if (light) light.classList.add('lit');
  if (window.innerWidth >= 1100 && el.closest('.work')) {                                    // wide screen: the panels stay in view and scroll inside
    var e = $('edit'), w = q('.work').getBoundingClientRect(); window.scrollTo({ top: window.scrollY + w.top + 10, behavior: calm ? 'auto' : 'smooth' });
    if (e.contains(el)) { var z = el.getBoundingClientRect(), y0 = e.scrollTop + z.top - e.getBoundingClientRect().top; e.scrollTo({ top: Math.max(0, y0 - Math.max(70, (e.clientHeight - z.height) / 2)), behavior: calm ? 'auto' : 'smooth' }); }
    return;
  }
  var b = el.getBoundingClientRect(), free = window.innerHeight - (window.innerWidth < 700 ? box.offsetHeight : 0), y = window.scrollY + b.top - Math.max(12, (free - b.height) / 2);
  window.scrollTo({ top: Math.max(0, y), behavior: calm ? 'auto' : 'smooth' });
}
function later(ms, f) { timers.push({ at: ms / 1000, f: f }); }
var q = function (s) { return document.querySelector(s); };

/* secs: how long the step lasts. run: what it presses. */
var STEPS = [
  { secs: 4.5, run: function () { BB.st.clipsKeep = st.clips; st.clips = []; BB.redrawWave(); show(q('.reel'), null); } },
  { secs: 5.5, run: function () { st.clips = BB.st.clipsKeep; BB.dropAll(); show(q('.reel'), null); } },
  { secs: 6, run: function () { BB.select(Math.max(0, HARD())); BB.tab('cut'); show($('why'), $('why')); } },
  { secs: 6, run: function () { q('[data-n="b1"]').click(); show(q('#script p:last-of-type')); later(3000, function () { q('[data-n="b-1"]').click(); }); } },
  { secs: 7.5, run: function () {
    BB.tab('words'); show($('titles'), $('titles')); later(1500, function () { var r = document.querySelectorAll('input[name=ti]')[1]; if (r) r.click(); });
    later(3400, function () { var c = $('caps'), i = [].findIndex.call(c.querySelectorAll('textarea'), function (x) { return x.value.indexOf(W.tourFix[0]) >= 0; }), f = $('cap' + i); if (!f) return; c.scrollTop = Math.max(0, f.offsetTop - c.offsetTop - 60); show(c, c); c.scrollTop = Math.max(0, f.offsetTop - c.offsetTop - 60); type(f, W.tourFix[0], W.tourFix[1]); });
  } },
  { secs: 8, run: function () { P.set(P.s, P.e); show(q('.screen'), null); later(500, function () { P.play(); }); } },
  { secs: 7.5, run: function () { if (window.innerWidth >= 1100) BB.tab('look'); show(q('.screen'), null); if (!P.on) P.play(); look(0, 'style', 'strip'); look(1900, 'pal', 'sea'); look(3600, 'fmt', 'square'); look(5400, 'style', 'box'); look(5600, 'fmt', 'tall'); look(5800, 'pal', 'canary'); } },
  { secs: 5, run: function () { P.pause(); show(q('.marks'), q('.marks')); later(1200, function () { q('input[name=mark][value=yes]').click(); }); } },
  { secs: 4.5, run: function () { BB.tab('save'); show($('p-save'), $('p-save')); } }
];
function look(ms, name, v) { if (calm && ms > 4000) return; later(ms, function () { var r = q('input[name=' + name + '][value=' + v + ']'); r.checked = true; r.dispatchEvent(new Event('input', { bubbles: true })); if (!calm && !P.on && !paused) P.play(); }); }
function type(f, from, to) { var v = f.value, base = v.replace(from, ''), n = 0; (function key() { if (!on || !f.isConnected) return; n++; f.value = base + to.slice(0, calm ? to.length : n); if (n < to.length && !calm) setTimeout(key, 90); else setTimeout(function () { if (f.isConnected) f.dispatchEvent(new Event('change', { bubbles: true })); }, calm ? 0 : 500); })(); }

function enter(i) {
  timers.forEach(function (x) { if (!x.done) { x.done = true; x.f(); } }); timers = []; step = i; t = 0; did = 0;
  if (i >= STEPS.length) return finish();
  $('tText').textContent = W.tour[i]; STEPS[i].run(); bar();
  if (calm) { timers.forEach(function (x) { x.done = true; x.f(); }); P.pause(); if (i === 5) P.seek(P.s + 6); }   // still screens
}
function bar() { var all = 0, past = 0; STEPS.forEach(function (s, i) { all += s.secs; if (i < step) past += s.secs; }); $('tBar').style.width = Math.min(100, (past + t) / all * 100) + '%'; }
function tick(n) {
  if (!on) return; var d = Math.min(0.25, (n - last) / 1000); last = n;
  if (!paused && !document.hidden) { t += d; timers.forEach(function (x) { if (!x.done && t >= x.at) { x.done = true; x.f(); } }); bar(); if (t >= STEPS[step].secs) enter(step + 1); }
  if (on) raf = requestAnimationFrame(tick);
}
function buttons() {
  $('tPause').textContent = calm ? W.tNext : paused ? W.tGo : W.tPause; $('tSkip').textContent = W.tSkip;
  $('tPause').onclick = function () { if (calm) return enter(step + 1); paused = !paused; if (paused) { st.was = P.on; P.pause(); } else if (st.was) P.play(); buttons(); };
  $('tSkip').onclick = function () { timers = []; finish(); };
}
BB.startTour = function () {
  if (on || st.rec) return; on = true; paused = false; st.quiet = false; BB.openSource(false); BB.loadSample(false); st.quiet = true; box.hidden = false; box.classList.remove('end'); document.body.classList.add('touring'); $('tBtns').innerHTML = '<button class="btn small sun" id="tPause" type="button"></button><button class="btn small sunline" id="tSkip" type="button"></button>'; buttons(); enter(0);
  if (!calm) { last = performance.now(); raf = requestAnimationFrame(tick); }
};
function finish() {
  on = false; cancelAnimationFrame(raf); P.pause(); if (!st.clips.length) st.clips = BB.st.clipsKeep; document.querySelectorAll('.lit').forEach(function (e) { e.classList.remove('lit'); });
  st.look = Object.assign(st.look, { style: 'box', fmt: 'tall', pal: 'canary' }); BB.select(st.cur); BB.tab('cut'); $('tBar').style.width = '100%'; box.classList.add('end'); $('tText').textContent = W.tourEnd; document.body.classList.remove('touring');
  show(q('.stage'));
  $('tBtns').innerHTML = '<button class="btn small sun" id="tMine" type="button"></button><button class="btn small sunline" id="tStay" type="button"></button><a class="btn small sunline" id="tAsk"></a>'; $('tMine').textContent = W.tMine; $('tStay').textContent = W.tStay; $('tAsk').textContent = W.tAsk; $('tAsk').href = BB.mailto(W.mailSub, W.mailBody);
  var close = function () { box.hidden = true; st.quiet = false; if (location.hash) history.replaceState(null, '', location.pathname + location.search); };
  $('tMine').onclick = function () { close(); BB.openSource(true); }; $('tStay').onclick = function () { close(); if (!BB.restore()) $('play').focus({ preventScroll: true }); }; $('tMine').focus({ preventScroll: true });
}
$('startTour').onclick = BB.startTour;
window.addEventListener('hashchange', function () { if (/tour/.test(location.hash)) BB.startTour(); });
// the fonts can be ready before or after this file is read: both ways must start the tour
if (/tour/.test(location.hash)) { BB.onReady = function () { setTimeout(BB.startTour, 350); }; if (BB.ready) BB.onReady(); }
})(window.BB = window.BB || {});
