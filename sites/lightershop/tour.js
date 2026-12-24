/* tour.js: the tool plays itself for about 50 seconds (app.html#tour).
   Each step first puts the tool in a known state, then does a few things at set moments.
   With reduced motion nothing plays: every step is a still screen and you press Next. */
(function () {
  'use strict';
  var LS = window.LS, S, box, dot, at = -1, clock = 0, todo = [], paused = false, timer = 0, last = 0, over = true;
  var $ = function (q) { return document.querySelector(q); };
  function phone() { return window.innerWidth < 900; }

  /* ---------- small moves ---------- */
  function see(q, gap) {
    var e = typeof q === 'string' ? $(q) : q; if (!e) return;
    var y = q === '#sky' ? 0 : e.getBoundingClientRect().top + window.pageYOffset - (gap === undefined ? 84 : gap);
    window.scrollTo({ top: Math.max(0, y), behavior: LS.calm() ? 'auto' : 'smooth' });
  }
  function point(q) { /* a ring shows where a finger would be */
    var e = q && (typeof q === 'string' ? $(q) : q); if (!e || LS.calm()) { dot.classList.remove('on'); return; }
    var r = e.getBoundingClientRect(); dot.style.transform = 'translate(' + Math.round(r.left + r.width / 2 - 23) + 'px,' + Math.round(r.top + r.height / 2 - 23) + 'px)'; dot.classList.add('on');
  }
  function boxOf(id) { return LS.scale.box(id); }
  function flip(id) { if (!S.off[id]) LS.flip(id); }
  function base(bill, page, off) { /* a known state for the start of a step */
    S.bill = 'sample'; S.rows = LS.sampleBill(); if (bill) S.rows.push({ id: 'wish', job: 'wishlist', app: '', price: '12', per: 'month', unsure: false });
    S.off = {}; S.R = null; S.code = null; S.error = null; $('#code').value = ''; (off || []).forEach(function (i) { S.off[i] = true; });
    if (page) { $('#code').value = LS.samplePage(); var o = S.off; LS.useCode($('#code').value, 'heavy'); S.off = o; }
    LS.draw(true);
  }
  var GONE = ['rs2', 'rs4', 'gchattool', 'gline' + LS.read(LS.samplePage()).groups.filter(function (g) { return g.kind === 'data'; })[0].line];

  var STEPS = [
    { say: 'Every app this shop pays for is a box. The boxes pull it down.', time: 6, set: function () { S.measure = 'money'; base(); LS.go('bill', true); see('#sky'); }, acts: [] },
    { say: 'Press a job, then type what you really pay.', time: 9, set: function () { S.measure = 'money'; base(); LS.go('bill', true); see('#chips', 90); }, acts: [
      [1.3, function () { point('[data-job="wishlist"]'); }],
      [2.2, function () { S.hold = phone(); S.rows.push({ id: 'wish', job: 'wishlist', app: '', price: '', per: 'month', unsure: false }); LS.draw(true); }],
      [2.9, function () { see('[data-row="wish"]', 200); point(); }], [3.8, function () { point('[data-row="wish"] .price'); }],
      [4.5, function () { type('1'); }], [4.9, function () { type('12'); }], [5.6, function () { point(); if (phone()) see('#sky'); }],
      [6.5, function () { S.hold = false; LS.draw(true); }]] },
    { say: 'Two apps do the same job here. The tool marks the cheaper one: merge.', time: 7, set: function () { base(true); LS.go('bill', true); see('[data-row="s1"]', 76); }, acts: [[1.4, function () { mark('[data-row="s2"]'); }]] },
    { say: 'Paste the code of your home page. It never leaves your browser.', time: 6.5, set: function () { base(true); LS.go('code', true); see('.lab', 84); }, acts: [
      [1.2, function () { $('#code').value = LS.samplePage(); point('#read'); }], [2.7, function () { point(); LS.useCode($('#code').value, 'heavy'); see('.read', 60); }]] },
    { say: 'It finds a chat tool that is not on the bill, and shows the exact lines.', time: 8, set: function () { base(true, true); LS.go('code', true); see('.find', 74); }, acts: [[1.6, function () { mark('.find .lines li'); }], [3.4, function () { mark('.find .lines li:nth-child(2)'); }]] },
    { say: 'Take off what you no longer need. The shop comes up.', time: 9.5, set: function () { base(true, true); LS.go('code', true); see('#sky'); }, acts: [
      [1.6, function () { point(boxOf(GONE[0])); }], [2.4, function () { flip(GONE[0]); }], [3.1, function () { point(boxOf(GONE[1])); }], [3.8, function () { flip(GONE[1]); }],
      [4.4, function () { point(boxOf(GONE[2])); }], [5.1, function () { flip(GONE[2]); }], [5.6, function () { point(boxOf(GONE[3])); }], [6.2, function () { flip(GONE[3]); point(); }]] },
    { say: 'You leave with a list: ask, merge or keep. Print it or save it.', time: 7.5, set: function () { base(true, true, GONE); LS.go('list', true); see('#p-list', 56); }, acts: [[3.2, function () { see('#p-list .part', 76); }]] }
  ];
  function type(v) { var f = $('[data-row="wish"] [data-f="price"]'); S.rows[S.rows.length - 1].price = v; if (f) f.value = v; LS.draw(); }
  function mark(q) { [].forEach.call(document.querySelectorAll('.marked'), function (e) { e.classList.remove('marked'); }); var e = q && $(q); if (e) e.classList.add('marked'); }

  /* ---------- playing ---------- */
  function room() { /* on a phone the scale fills what the caption leaves free */
    if (!phone()) { S.stage = 0; return; }
    S.stage = Math.max(360, window.innerHeight - box.firstElementChild.offsetHeight - $('.top').offsetHeight);
  }
  function step(n) {
    mark(); point(); S.hold = false; at = n; clock = 0;
    if (n >= STEPS.length) { end(); return; }
    var s = STEPS[n]; todo = s.acts.slice();
    box.querySelector('.cap').textContent = s.say; bar(0); room(); s.set(); room();
    box.querySelector('[data-t="back"]').disabled = n === 0;
    if (LS.calm()) { while (todo.length) todo.shift()[1](); }
  }
  function bar(f) { [].forEach.call(box.querySelectorAll('.bars i'), function (i, k) { i.style.transform = 'scaleX(' + (k < at ? 1 : k > at ? 0 : LS.calm() ? 1 : f) + ')'; }); }
  function tick(ms) {
    if (over || paused || LS.calm() || at >= STEPS.length) return;
    clock += ms / 1000;
    while (todo.length && todo[0][0] <= clock) todo.shift()[1]();
    bar(Math.min(1, clock / STEPS[at].time)); if (clock >= STEPS[at].time) step(at + 1);
  }
  function loop(now) { if (over) return; if (!LS.byHand) { tick(Math.min(120, now - (last || now))); last = now; timer = requestAnimationFrame(loop); } }
  function pause(v) { paused = v; var b = box.querySelector('[data-t="pause"]'); if (b) b.textContent = v ? 'Play' : 'Pause'; }

  function end() {
    over = true; cancelAnimationFrame(timer); mark(); point();
    box.innerHTML = '<div class="tourbox done"><h2 tabindex="-1">Your turn</h2><p>Weigh your own shop. It is free, and nothing you type leaves your browser.</p><div><button class="btn main" type="button" data-t="own">Weigh my own shop</button><button class="btn" type="button" data-t="stay">Keep looking at the sample</button></div><p><a href="index.html#price">What the clean-up costs</a></p></div>';
    box.querySelector('h2').focus({ preventScroll: true });
  }
  function close(own) {
    over = true; cancelAnimationFrame(timer); mark(); point(); box.innerHTML = ''; document.body.classList.remove('touring'); S.tour = false; S.hold = false; S.stage = 0;
    if (location.hash === '#tour') { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* opened from disk */ } }
    if (own) { LS.mine(); LS.go('bill', true); see('#work', 0); $('#work').focus({ preventScroll: true }); } else { LS.draw(true); see('#sky'); $('#playTour').focus({ preventScroll: true }); }
  }
  function begin() {
    S = LS.S; S.tour = true; over = false; last = 0; document.body.classList.add('touring');
    box.innerHTML = '<div class="tourbox" role="region" aria-label="Tour"><div class="bars" aria-hidden="true">' + STEPS.map(function () { return '<b><i></i></b>'; }).join('') + '</div><p class="tag">Sample data, invented shop</p><p class="cap" aria-live="polite"></p><div class="ctl">' + (LS.calm() ? '' : '<button class="link" type="button" data-t="pause">Pause</button>') + '<button class="link" type="button" data-t="back">Back</button><button class="link" type="button" data-t="next">Next</button><button class="link" type="button" data-t="skip">Skip the tour</button></div></div>';
    pause(false); step(0); cancelAnimationFrame(timer); if (!LS.calm() && !LS.byHand) timer = requestAnimationFrame(loop);
  }
  LS.tour = { begin: begin, step: function (n) { step(n); }, tick: tick, steps: STEPS.length, state: function () { return { at: at, clock: clock, over: over, paused: paused }; } };

  document.addEventListener('DOMContentLoaded', function () {
    box = $('#tour'); dot = document.createElement('div'); dot.className = 'dot'; dot.setAttribute('aria-hidden', 'true'); document.body.appendChild(dot);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'), t = b && b.getAttribute('data-t'); if (!t) return;
      if (t === 'pause') pause(!paused); else if (t === 'next') { pause(LS.calm() ? false : paused); step(at + 1); } else if (t === 'back') step(Math.max(0, at - 1)); else if (t === 'skip') end(); else close(t === 'own');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !over) end(); });
    document.addEventListener('visibilitychange', function () { last = 0; });
    window.addEventListener('hashchange', function () { if (location.hash === '#tour' && over) begin(); });
    window.addEventListener('resize', function () { if (!over) { room(); LS.draw(); } });
    $('#playTour').addEventListener('click', begin);
    if (location.hash === '#tour') setTimeout(begin, 60);
  });
})();
