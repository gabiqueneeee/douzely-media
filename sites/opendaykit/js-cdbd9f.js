/* family.js */
/* family.js: what a parent sees in each room of the house. */
(function () {
  'use strict';
  var K = window.ODK, R = window.Rules, V = K.views.family, A = K.acts, I = K.ins, T = K.T, tr = K.tr, esc = K.esc, $ = K.$;

  /* ---------- the classroom: which class, and when ---------- */
  function result() { var m = K.S.me; return R.findClass(K.S.school, m.by, m.bm, m.bd, K.S.day); }
  K.board = function (r) {                                                     /* the blackboard with the answer; the school's test uses it too */
    var S = K.S, f = K.f(), sc = S.school, top, big, more = [];
    if (r.state === 'none') { big = T('noClasses'); }
    else if (r.state === 'future') { big = T('future'); }
    else if (r.state === 'line') { big = T('lineH'); more.push(T('lineP')); }
    else if (r.state === 'old') { big = T('oldH'); more.push(T('oldP', { date: f.fullDate(r.count), age: f.age(r.age), cls: K.className(R.classes(sc).slice(-1)[0]) })); }
    else {
      top = T('clsIn'); big = '<span class="c">' + esc(K.className(r.cls)) + '</span> <span class="w">' + esc(f.month(r.year, sc.startM)) + '</span>';
      more.push(T('clsAge', { date: f.fullDate(r.count), age: f.age(r.age) }));
      if (r.young) more.push(T('clsYoung', { when: f.month(r.next, sc.startM) }));
      if (r.now) more.push(T('clsNow', { cls: K.className(r.now) }));
    }
    return '<div class="board" id="board">' + (top ? '<p class="s">' + top + '</p>' : '') + '<p class="b">' + big + '</p>' + more.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div>';
  };
  function stairs(r) {
    if (r.state !== 'ok') return ''; var f = K.f(), n = Math.min(5, r.path.length), hue = ['sky', 'leaf', 'sun', 'tomato', 'white'];
    return '<h3 class="mini">' + T('stairs') + '</h3><ol class="stairs">' + r.path.slice(0, 5).map(function (p, i) {
      return '<li class="h-' + hue[p.cls === 'primary' ? 4 : i % 4] + '" style="--h:' + (i + 1) + ';--n:' + n + '">' + (i === 0 ? '<svg class="kid" viewBox="0 0 30 48" aria-hidden="true">' + House.peg(15, 48, 46, '#D63F2A', '#26324F') + '</svg>' : '') + '<b>' + esc(p.cls === 'primary' ? tr('primaryShort') : p.cls.code) + '</b><span>' + esc(f.monthShort(p.year, K.S.school.startM)) + '</span></li>';
    }).join('') + '</ol>';
  }
  V['class'] = function () {
    var S = K.S, m = S.me, f = K.f(), r = result(), sc = S.school, line = '', plain = R.findClass(sc, m.by, m.bm, null, S.day);
    if (plain.state === 'line') line = '<fieldset class="two"><legend>' + T('lineAsk') + '</legend>' + [[plain.upTo, plain.upTo === 1 ? tr('lineOn', { day: f.dayMonth(1, m.bm) }) : tr('lineBy', { day: f.dayMonth(plain.upTo, m.bm) })], [plain.last, tr('lineFrom', { day: f.dayMonth(plain.upTo + 1, m.bm) })]].map(function (o, i) { return '<label class="pick"><input type="radio" name="bd" id="bd' + i + '" value="' + o[0] + '" data-change="bd"' + (m.bd === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>'; }).join('') + '</fieldset>';
    var main = r.state === 'ok' ? r.cls : null;
    return '<h2>' + T('clsH') + '</h2><fieldset class="birth"><legend>' + T('birth') + '</legend><div class="pair"><div><label class="vh" for="bm">' + T('month') + '</label>' + K.select('bm', K.months(), m.bm, 'data-change="birth"') + '</div><div><label class="vh" for="by">' + T('year') + '</label>' + K.select('by', K.years(7, m.by), m.by, 'data-change="birth"') + '</div></div></fieldset>' + line +
      '<div aria-live="polite">' + K.board(r) + '</div>' + (r.state === 'ok' ? '<div class="row">' + K.btn(T('toHall'), 'toHall', 'id="to-hall"', 'go') + '</div>' : r.state === 'old' ? '<div class="row">' + K.btn(T('toAsk'), 'toAsk', '', 'plain') + '</div>' : '') +
      stairs(r) + (main ? '<p class="rule">' + T('rule', { cls: K.className(main), age: f.age(main.y * 12 + main.m), date: f.dayMonth(sc.cutD, sc.cutM) }) + '</p>' : '');
  };
  I.birth = function () { K.change(function (S) { S.me.bm = +$('#bm').value; S.me.by = +$('#by').value; S.me.bd = null; }); };
  I.bd = function (e) { K.change(function (S) { S.me.bd = +e.value; }); };
  A.toHall = function () { K.go('hall', 'panel'); };
  A.toAsk = function () { K.go('library', 'panel'); };

  /* ---------- the hall: book a visit ---------- */
  function free(type) { var S = K.S, m = S.me; return R.slots(S.school, S.families, R.add(S.day, S.school.notice), 84, m.moving ? m.fam : null).filter(function (s) { return !type || s.type === type; }); }
  K.freeSlots = free;
  function art(id) {
    var H = window.House, C = H.colours, p = H.peg, s;
    if (id === 'open') s = H.arch(4, 6, 112, 64, C.tomatoL) + p(24, 70, 40, C.tomato) + p(44, 70, 28, C.sun, '#7A4A2A') + p(62, 70, 40, C.skyD) + p(80, 70, 28, C.leaf) + p(98, 70, 38, C.leafD, '#7A4A2A');
    else if (id === 'group') s = '<rect x="8" y="16" width="104" height="54" fill="' + C.skyL + '"/>' + p(30, 70, 44, C.leafD) + p(56, 70, 38, C.tomato, '#7A4A2A') + p(74, 70, 26, C.sun) + p(94, 70, 38, C.skyD);
    else s = '<path d="M14 70 v-34 l46 -30 l46 30 v34 z" fill="' + C.leafL + '"/>' + p(44, 70, 42, C.skyD) + p(62, 70, 28, C.sun, '#7A4A2A') + p(82, 70, 42, C.tomato);
    return '<svg viewBox="0 0 120 70" aria-hidden="true">' + s + '</svg>';
  }
  function details(m) {                                                        /* name, child and how to answer: used for a visit and for a question */
    var e = m.err;
    return '<div class="pair wide">' + K.field('parent', tr('parent'), K.input('parent', m.parent, 'autocomplete="name" maxlength="80" data-input="me"', e.parent), e.parent) + K.field('child', tr('child'), K.input('child', m.child, 'autocomplete="off" maxlength="60" data-input="me"', e.child), e.child) + '</div>' +
      '<fieldset class="two"><legend>' + T('how') + '</legend>' + ['wa', 'mail'].map(function (c) { return '<label class="pick"><input type="radio" name="ch" id="ch-' + c + '" value="' + c + '" data-change="ch"' + (m.ch === c ? ' checked' : '') + '><span>' + T(c) + '</span></label>'; }).join('') + '</fieldset>' +
      K.field('to', tr(m.ch === 'wa' ? 'number' : 'email'), K.input('to', m.to, (m.ch === 'wa' ? 'type="tel" inputmode="tel" autocomplete="tel" placeholder="+852 0000 0000"' : 'type="email" inputmode="email" autocomplete="email" placeholder="name@example.com"') + ' maxlength="120" data-input="me"', e.to), e.to);
  }
  V.hall = function () {
    var S = K.S, m = S.me, f = K.f(), sc = S.school, my = K.fam(m.fam), all = free(), list = all.filter(function (s) { return s.type === m.type; }), now = all.filter(function (s) { return s.key === m.slot && s.free; })[0];
    if (my && my.visit && !m.moving) return '<h2>' + T('hallH') + '</h2><p class="lead">' + T('already', { when: K.when(my.visit) }) + '</p><div class="row">' + K.btn(T('seeVisit'), 'seeVisit', '', 'go') + K.btn(T('changeTime'), 'move', '', 'plain') + '</div>';
    if (!all.length) return '<h2>' + T('hallH') + '</h2><p class="lead">' + T('noTimes') + '</p><div class="row">' + K.btn(T('toAsk'), 'toAsk', '', 'go') + '</div>';
    var r = result(), one = K.type(m.type).unit === 'family', max = Math.min(sc.maxPeople, one ? 99 : now ? now.free : 99);
    var kinds = sc.types.filter(function (t) { return all.some(function (s) { return s.type === t.id; }); });
    var show = S.view.more ? list.slice(0, 18) : list.slice(0, 6); if (now && show.indexOf(now) < 0) show = show.concat([now]);
    var h = '<h2>' + T(m.moving ? 'moveH' : 'hallH') + '</h2>' + (!m.moving && r.state === 'ok' ? '<p class="lead">' + T('hallFor', { cls: K.className(r.cls), when: f.month(r.year, sc.startM) }) + '</p>' : '') +
      '<fieldset class="kinds"><legend>' + T('kind') + '</legend>' + kinds.map(function (t) { return '<label class="kind"><input type="radio" name="kind" id="k-' + t.id + '" value="' + t.id + '" data-change="kind"' + (m.type === t.id ? ' checked' : '') + '><span class="kin">' + art(t.id) + '<b>' + esc(K.say(t.name)) + '</b><small>' + esc(K.say(t.text)) + '</small></span></label>'; }).join('') + '</fieldset>' +
      '<fieldset class="days"><legend>' + T('day') + '</legend>' + show.map(function (s, i) {
        var q = R.parts(s.date), full = s.free < 1;
        return '<label class="day' + (full ? ' full' : '') + '"><input type="radio" name="slot" id="sl' + i + '" value="' + esc(s.key) + '" data-change="slot"' + (m.slot === s.key && !full ? ' checked' : '') + (full ? ' disabled' : '') + '><span class="din"><i>' + esc(f.weekday(R.dow(s.date))) + '</i><b>' + q.d + '</b><em>' + esc(f.monthName(q.m, true)) + '</em><span class="t">' + esc(f.time(s.time)) + '</span><span class="l">' + (full ? T('full') : one ? T('free') : T('left', { n: s.free })) + '</span></span></label>';
      }).join('') + '</fieldset>' + (list.length > show.length ? '<p>' + K.btn(T('moreDays'), 'moreDays', 'id="more-days"', 'plain small') + '</p>' : '') + (m.err.slot ? '<p class="err" id="slot-e">' + esc(m.err.slot) + '</p>' : '') +
      '<div class="who"><h3>' + T('who') + '</h3><div class="count"><span>' + T('adults') + '</span>' + K.stepper('ad', m.ad, 1, Math.max(1, max - m.ki), tr('adults')) + '</div><div class="count"><span>' + T('kids') + '</span>' + K.stepper('ki', m.ki, 0, Math.max(0, max - m.ad), tr('kids')) + '</div><div class="line">' + K.pegs(m.ad, m.ki) + '</div></div>';
    if (m.err.people) h += '<p class="err">' + esc(m.err.people) + '</p>';
    if (!m.moving) {
      h += '<div class="who-are"><h3>' + T('details') + '</h3>' + K.btn(T('fillSample'), 'fillSample', 'id="fill"', 'plain small') + '</div>' + details(m) +
        K.field('q', tr('oneQ'), '<textarea id="q" rows="2" maxlength="600" data-input="me">' + esc(m.q) + '</textarea>') + '<div id="qhint" aria-live="polite">' + hint(m.q) + '</div><p class="kept">' + T('kept', { n: sc.keepMonths }) + '</p>';
    }
    return h + '<div class="sum"><p id="sum">' + sum(now) + '</p><div class="row">' + (m.moving ? K.btn(T('moveIt'), 'book', 'id="book"', 'go') + K.btn(T('keepOld'), 'unmove', '', 'plain') : K.btn(T('book'), 'book', 'id="book"', 'go')) + '</div></div>';
  };
  function sum(s) { var m = K.S.me; return s ? '<b>' + esc(K.say(K.type(s.type).name)) + '</b> ' + esc(K.when(s) + K.f().join + K.f().people(m.ad, m.ki)) : T('pickDay'); }
  function hint(q) { if (String(q).trim().length < 3) return ''; var r = R.search(q, K.S.answers)[0]; return r && r.score >= 7 ? '<div class="note"><b>' + T('knows') + '</b> ' + esc(K.answerText(r.a)) + '</div>' : ''; }
  I.kind = function (e) { K.change(function (S) { S.me.type = e.value; S.view.more = false; var s = free(e.value).filter(function (x) { return x.free >= (x.unit === 'family' ? 1 : S.me.ad + S.me.ki); })[0]; S.me.slot = s ? s.key : ''; S.me.err = {}; }); };
  I.slot = function (e) { K.change(function (S) { S.me.slot = e.value; S.me.err = {}; var s = free().filter(function (x) { return x.key === e.value; })[0]; if (s && s.unit !== 'family') while (S.me.ad + S.me.ki > s.free && (S.me.ki || S.me.ad > 1)) { if (S.me.ki) S.me.ki--; else S.me.ad--; } }); };
  I.me = function (e) { K.S.me[e.id] = e.value; K.keep(); if (K.S.me.err[e.id]) { delete K.S.me.err[e.id]; var b = e.closest('.field'), x = b && b.querySelector('.err'); if (x) x.remove(); if (b) b.classList.remove('bad'); e.removeAttribute('aria-invalid'); } if (e.id === 'q') { var h = $('#qhint'); if (h) h.innerHTML = hint(e.value); } };
  I.ch = function (e) { K.change(function (S) { if (S.me.ch !== e.value) { S.me.ch = e.value; S.me.to = ''; delete S.me.err.to; } }); };
  A.moreDays = function () { K.S.view.more = true; K.draw(); };
  A.count = function (b) { var k = b.getAttribute('data-k'); K.change(function (S) { S.me[k] = Math.max(k === 'ad' ? 1 : 0, S.me[k] + +b.getAttribute('data-n')); }); };
  A.fillSample = function () { K.change(function (S) { var p = Sample.parents[S.lang]; S.me.parent = p[0]; S.me.child = p[1]; S.me.ch = 'wa'; S.me.to = '+852 0000 0000'; S.me.err = {}; }); };
  A.move = function () { K.change(function (S) { var f = K.fam(S.me.fam); S.me.moving = true; S.me.type = f.visit.type; S.me.slot = R.keyOf(f.visit); S.me.ad = f.ad; S.me.ki = f.ki; }); K.go('hall', 'panel'); };
  A.unmove = function () { K.change(function (S) { S.me.moving = false; }); K.go('door', 'panel'); };
  A.seeVisit = function () { K.go('door', 'panel'); };
  function check(m, visit) {
    var e = {}; m.parent = m.parent.trim(); m.child = m.child.trim(); m.to = m.to.trim();
    if (!m.parent) e.parent = tr('errParent'); if (!m.child) e.child = tr('errChild'); var b = K.badTo(m.ch, m.to); if (b) e.to = tr(b);
    if (visit === null) e.slot = tr('pickDay'); return e;
  }
  function showErrors() { K.draw(); var x = document.querySelector('#panel [aria-invalid]') || $('#slot-e'); if (x) { if (x.focus) x.focus({ preventScroll: true }); K.see(x.closest('.field') || x, 'center'); } }
  function family(m, step) { return { id: 'u' + Date.now().toString(36), smp: false, parent: m.parent, child: m.child, by: m.by, bm: m.bm, bd: m.bd, lang: K.S.lang, ch: m.ch, to: m.to, step: step, wait: Date.now(), visit: null, ad: 0, ki: 0, q: m.q.trim(), note: '', sent: {}, log: [[Date.now(), step]] }; }
  A.book = function () {
    var S = K.S, m = S.me, s = free().filter(function (x) { return x.key === m.slot; })[0], one = s && s.unit === 'family', e = m.moving ? {} : check(m, s && s.free ? s : null);
    if (!s || !s.free) e.slot = tr('pickDay'); else if (!one && m.ad + m.ki > s.free) e.people = tr('tooMany', { n: s.free });
    m.err = e; if (Object.keys(e).length) { showErrors(); return; }
    var v = { type: s.type, date: s.date, time: s.time, mins: s.mins };
    K.change(function () {
      if (m.moving) { var f = K.fam(m.fam); f.visit = v; f.ad = m.ad; f.ki = m.ki; f.step = 'booked'; f.wait = Date.now(); delete f.sent.confirm; delete f.sent.remind; f.log.push([Date.now(), 'moved']); m.moving = false; }
      else {
        var known = K.fam(m.fam), n = known || family(m, 'booked');            /* a family that asked first and books later stays one family */
        if (known) { n.parent = m.parent; n.child = m.child; n.ch = m.ch; n.to = m.to; n.step = 'booked'; n.wait = n.wait || Date.now(); n.log.push([Date.now(), 'booked']); if (m.q.trim()) n.q = m.q.trim(); } else S.families.push(n);
        n.by = m.by; n.bm = m.bm; n.bd = m.bd; n.lang = S.lang; n.visit = v; n.ad = m.ad; n.ki = m.ki; m.fam = n.id;
        if (m.q.trim() && !hint(m.q)) S.questions.push({ id: 'q' + Date.now().toString(36), text: m.q.trim(), lang: S.lang, fam: n.id, t: Date.now() });
        m.q = '';
      }
    });
    K.go('door', 'top'); setTimeout(function () { K.fly('hall', 'office'); }, K.fast ? 0 : 350);
  };

  /* ---------- the front door: my visit ---------- */
  V.door = function () {
    var S = K.S, f = K.f(), sc = S.school, my = K.fam(S.me.fam), v = my && my.visit;
    var bring = K.say(sc.bring).split('\n').filter(function (x) { return x.trim(); }), info = '<div class="two-col"><div><h3>' + T('bring') + '</h3><ul class="blocks">' + bring.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div><h3>' + T('way') + '</h3><p><b>' + esc(K.say(sc.address)) + '</b></p><p>' + esc(K.say(sc.way)) + '</p></div></div>';
    if (!v) return '<h2>' + T(my ? 'askedH' : 'noVisitH') + '</h2><p class="lead">' + T(my ? 'askedP' : 'noVisitP') + '</p><div class="row">' + K.btn(T('toHall'), 'toHall', '', 'go') + '</div>' + info + (my ? knows(my) : '');
    var q = R.parts(v.date), t = K.type(v.type);
    return '<h2>' + T('doorH') + '</h2><div class="ticket"><div class="tday"><i>' + esc(f.weekday(R.dow(v.date))) + '</i><b>' + q.d + '</b><em>' + esc(f.monthName(q.m, true)) + '</em></div><div class="tin"><p class="big">' + esc(K.say(t.name)) + '</p><p>' + esc(f.time(v.time)) + ', ' + T('mins', { n: v.mins }) + '</p><p>' + esc(f.people(my.ad, my.ki)) + '</p><p>' + esc(my.child) + f.join + esc(K.classLine(my)) + '</p></div>' + K.pegs(my.ad, my.ki) + '</div>' +
      '<p class="state">' + T(my.sent.confirm ? 'isConfirmed' : 'isWaiting', { how: tr(my.ch) }) + '</p><div class="row">' + K.btn(T('ics'), 'ics', 'id="ics"', 'go') + K.btn(T('changeTime'), 'move', '', 'plain') + K.btn(T('cancelVisit'), 'cancelAsk', 'id="cancel-visit"', 'plain') + '</div>' + info +
      '<div class="note"><b>' + T('rainH') + '</b> ' + T('rainP') + ' ' + K.btn(T('rainBtn'), 'rain', '', 'link') + '</div>' + knows(my);
  };
  function knows(my) { return '<div class="knows"><h3>' + T('knowH') + '</h3><p>' + T('knowP', { child: my.child, birth: K.f().month(my.by, my.bm), parent: my.parent, to: my.to, n: K.S.school.keepMonths }) + '</p>' + K.btn(T('delUs'), 'delUs', 'id="del-us"', 'plain small') + '</div>'; }
  A.ics = function () {
    var my = K.fam(K.S.me.fam), v = my.visit, sc = K.S.school, t = tr('icsTitle', { type: K.say(K.type(v.type).name), school: K.school() });
    K.download('visit-' + v.date + '.ics', R.ics([{ uid: my.id + '-' + v.date, date: v.date, time: v.time, mins: v.mins, title: t, place: K.say(sc.address), text: tr('bring') + '\n' + K.say(sc.bring) + '\n\n' + K.say(sc.way), remind: true }]), 'text/calendar'); K.toast(tr('icsDone'));
  };
  A.rain = function () { K.S.view.query = ''; K.S.view.open = 'rain'; K.go('library', 'panel'); };
  A.cancelAsk = function () { K.open(function () { return '<h2>' + T('cancelH') + '</h2><p>' + T('cancelP') + '</p><div class="row">' + K.btn(T('cancelYes'), 'cancelYes', 'id="cancel-yes"', 'go') + K.btn(T('keepIt'), 'close', '', 'plain') + '</div>'; }); };
  A.cancelYes = function () { K.close(); K.change(function (S) { var f = K.fam(S.me.fam); f.visit = null; f.step = 'asked'; f.ad = f.ki = 0; f.sent = {}; f.wait = Date.now(); f.log.push([Date.now(), 'cancelled']); S.me.slot = ''; }, { say: tr('cancelled'), undo: true }); };
  A.delUs = function () { K.open(function () { return '<h2>' + T('delH') + '</h2><p>' + T('delP') + '</p><div class="row">' + K.btn(T('delYes'), 'delUsYes', 'id="del-yes"', 'go') + K.btn(T('keepIt'), 'close', '', 'plain') + '</div>'; }); };
  A.delUsYes = function () { K.close(); K.change(function (S) { K.remove(S.me.fam); }, { say: tr('deleted') }); };
  K.remove = function (id) {                                                    /* takes a family and all it wrote off the list, for good */
    var S = K.S; S.families = S.families.filter(function (f) { return f.id !== id; }); S.questions = S.questions.filter(function (q) { return q.fam !== id; });
    if (S.me.fam === id) { S.me.fam = null; S.me.parent = S.me.child = S.me.to = S.me.q = ''; S.me.moving = false; S.me.sentQ = []; }
  };

  /* ---------- the library: questions ---------- */
  function answerCard(a, open, i) {
    var lang = K.S.lang, has = a.a[lang], st = a.st[lang], src = a.src;
    var note = !has ? T('onlyIn', { lang: tr('in_' + src) }) : st === 'check' ? T('unchecked') : '';
    return '<details class="ans" data-id="' + a.id + '"' + (open ? ' open' : '') + '><summary id="an' + i + '">' + esc(K.say(a.q, lang, src)) + '</summary><div class="abody"' + (has ? '' : ' lang="' + K.CODES[src] + '"') + '><p>' + esc(K.answerText(a, lang)).replace(/\n/g, '<br>') + '</p>' + (note ? '<p class="small">' + note + '</p>' : '') + '</div></details>';
  }
  function found() {
    var S = K.S, q = S.view.query.trim(), m = S.me, my = K.fam(m.fam);
    if (!q) { var n = {}; S.asks.forEach(function (a) { n[a.id] = (n[a.id] || 0) + 1; }); var list = S.answers.slice().sort(function (a, b) { return (n[b.id] || 0) - (n[a.id] || 0); }); return '<h3>' + T('mostAsked') + '</h3>' + list.map(function (a, i) { return answerCard(a, S.view.open === a.id, i); }).join(''); }
    var r = R.search(q, S.answers), out = '';
    if (m.sentQ.indexOf(q) >= 0) return '<div class="note big"><b>' + T('sentH') + '</b> ' + T('sentP', { how: tr(m.ch) }) + '</div>';
    if (r.length) out = r.map(function (x, i) { return answerCard(x.a, i === 0, i); }).join('') + '<div class="else"><p>' + T('notIt') + '</p>' + (S.view.send ? '' : K.btn(T('sendQ'), 'wantSend', 'id="want"', 'plain')) + '</div>';
    else out = '<div class="nothing"><p class="big">' + T('noAnswer') + '</p><p>' + T('noAnswerP') + '</p>' + (S.view.send ? '' : K.btn(T('sendQ'), 'wantSend', 'id="want"', 'go')) + '</div>';
    if (S.view.send) out += '<form class="sendq" data-submit="sendQ" novalidate><p class="asked">“' + esc(q) + '”</p>' + (my ? '' : '<p>' + T('whoAsks') + '</p>' + details(m)) + '<div class="row"><button class="btn go" id="send-q">' + T('sendQ') + '</button></div></form>';
    return out;
  }
  V.library = function () {
    return '<h2>' + T('libH') + '</h2><div class="find"><label for="query">' + T('libP') + '</label><input id="query" type="search" autocomplete="off" enterkeyhint="search" maxlength="300" value="' + esc(K.S.view.query) + '" placeholder="' + T('libEx') + '" data-input="query"></div><p class="tries">' + T('tries') + ' ' + ['bus', '校車', '校车', 'navette'].map(function (w) { return '<button type="button" class="chip" data-do="tryWord" data-w="' + w + '">' + w + '</button>'; }).join('') + '</p><div id="found" aria-live="polite">' + found() + '</div>';
  };
  function log(id) { var S = K.S; S.asks.push({ t: Date.now(), id: id, lang: S.lang }); K.keep(); }
  var last = '';
  I.query = function (e) { var S = K.S; S.view.query = e.value; S.view.send = false; S.view.open = ''; $('#found').innerHTML = found(); clearTimeout(I.wait); I.wait = setTimeout(function () { var r = R.search(e.value, S.answers)[0]; if (r && last !== r.a.id + e.value) { last = r.a.id + e.value; log(r.a.id); } }, 1200); };
  A.tryWord = function (b) { K.S.view.query = b.getAttribute('data-w'); K.S.view.send = false; K.draw(); var r = R.search(K.S.view.query, K.S.answers)[0]; if (r) log(r.a.id); };
  document.addEventListener('toggle', function (e) { var d = e.target; if (d.classList && d.classList.contains('ans') && d.open && !K.S.view.query && K.S.view.open !== d.getAttribute('data-id')) { K.S.view.open = d.getAttribute('data-id'); log(K.S.view.open); } }, true);
  A.wantSend = function () { K.S.view.send = true; if (K.fam(K.S.me.fam)) { A.sendQ(); return; } K.draw(); var p = $('#parent'); if (p) { p.focus({ preventScroll: true }); K.see($('.sendq'), 'center'); } };
  A.sendQ = function () {
    var S = K.S, m = S.me, q = S.view.query.trim(), my = K.fam(m.fam); if (!q) return;
    if (!my) { m.err = check(m); if (Object.keys(m.err).length) { showErrors(); return; } }
    K.change(function () {
      if (!my) { var keepQ = m.q; m.q = q; my = family(m, 'asked'); m.q = keepQ; S.families.push(my); m.fam = my.id; } else { my.q = q; my.wait = my.wait || Date.now(); my.log.push([Date.now(), 'asked']); }
      S.questions.push({ id: 'q' + Date.now().toString(36), text: q, lang: S.lang, fam: my.id, t: Date.now() }); m.sentQ.push(q); S.view.send = false;
    });
    K.toast(tr('sentH')); if (!K.tour) window.scrollTo({ top: 0, behavior: K.calm() ? 'auto' : 'smooth' }); setTimeout(function () { K.fly('library', 'office'); }, K.fast ? 0 : 350);
  };
})();
;
/* home.js */
/* home.js: the live pieces on the public page (same rules, sample and drawings as the tool),
   the lamps, the Traditional Chinese version and the contact button. */
(function () {
  'use strict';
  var K = window.ODK, R = window.Rules, $ = K.$, esc = K.esc, EN = {}, lang = 'en';
  var TC = {
    title: 'OpenDayKit：家長以自己的語言預約參觀學校', skip: '跳到內容', nHow: '製作流程', nPrice: '收費', nAsk: '常見問題', nWho: '製作人',
    h1: '家長用自己的語言\u200b預約參觀，\u200b學校在一份名單\u200b看到所有家庭。', sub: '為香港的幼稚園、幼兒園和小型國際學校而設。提供英文、繁體中文、簡體中文和法文。', 'try': '立即試用', tour: '觀看 1 分鐘影片（英語）',
    offH: '學校的一面：一份名單', offP: '等得最久的家庭排在最前。按一下，訊息便以該家庭的語言寫好，由您親自傳送。', offA: '打開校務處',
    clsH: '入讀哪一班？何時入學？', clsP: '家長選擇出生月份，其餘由學校自己的年齡規定計算。請試試：', month: '月份', year: '年份', clsA: '打開課室',
    libH: '家長用自己的說法發問', libP: '輸入 bus、校車、校车或 navette，都會找到同一個答案，就是學校自己的答案。未有答案的問題會列入學校的清單。', libL: '向示範學校提問', libA: '打開圖書角',
    hallH: '只顯示真正有空位的參觀時間', hallP: '開放日、小組參觀或單獨會面。家長只會看到仍有名額的時間，每次預約都會加入學校的名單。', hallA: '打開大堂',
    doorH: '參觀當日', doorP: '家庭已有行事曆檔案、前往方法和帶備物品。門口的同事手上有這份列印名單。', doorA: '打開正門',
    smp: '示範資料', smpP: '屋內的學校和家庭均屬虛構。您輸入的資料只留在您的瀏覽器。',
    howH: '三星期完成', w1h: '您把學校的規則交給我們', w1p: '包括班級、參觀時間和答案，不包括任何家庭。把檔案傳給我們，我們便由此開始製作您學校的版本。', w2h: '我們製作您學校的版本', w2p: '加上學校名稱、一份網上共用名單和職員登入。示範並不包括這些部分，我們會為每所學校另外製作。', w3h: '由您的職員核對每種語言', w3p: '每段文字都會標示「待核對」，直至學校有人讀過。之後頁面才向家長開放。',
    prH: '收費', pr1: '首兩所學校，每所', pr2: '其後每所學校', pr3: '每月，可自由選擇：寄存、備份及小修改', prP: '整套工具一口價，包括家長和學校兩面、四種語言、學校自己的規則和共用名單。月費計劃可自由選擇。',
    askH: '謹慎的學校會問', q1: '工具已經完成了嗎？', a1: '這個網站上的工具今天已可使用，以示範學校運作，所有資料只存放在您的瀏覽器。多人共用的名單需要伺服器和登入功能，在您決定採用後，我們會在三星期內為您的學校製作。',
    q2: '會保留小朋友的哪些資料？', a2: '名字和出生月份。家長方面：姓名，以及一個電話或電郵。另外還有參觀和問題。沒有身份證號碼、照片或文件。家長可自行刪除資料，學校亦可一按刪除舊家庭。',
    q3: '由誰核對各種語言？', a3: '由您的學校核對，工具會顯示還有哪些未核對。初稿由我們在人工智能協助下撰寫。我們的母語是法語，英語流利，普通話只有基本程度，也不會說廣東話，所以中文內容必須由學校的人讀過，才可讓家長看到。',
    q4: '它會自動傳送訊息嗎？', a4: '不會。工具只會寫好訊息，並在 WhatsApp 或電郵開啟，由學校的職員親自按傳送。', q5: '它會取代我們的收生程序嗎？', a5: '不會。它處理查詢、參觀和取錄通知，不收報名表、文件或款項。', q6: '如果您不再做下去呢？', a6: '我們為您製作的一切，包括程式碼和帳戶，都屬於您。其他開發人員可以接手。', q7: '家長需要下載應用程式或開帳戶嗎？', a7: '不需要。這是一個網頁，家長用手機打開學校網站或訊息內的連結便可。',
    whoH: '製作人', whoP: 'OpenDayKit 是新的，您會是首批學校之一，所以首批學校的收費較低。我們是香港一間很小的公司，由一名中學最後一年的學生營運。我們為您製作的一切都屬於您，包括帳戶。', mail: '寫信給我們', copy: '複製電郵地址', fTool: '工具', fTour: '示範', fNot: '與 WhatsApp 並無關聯。本網站不使用 cookies，也不會從其他網站載入任何內容。', copied: '已複製：', noCopy: '電郵地址：', subject: 'OpenDayKit：我們學校的查詢', nothing: '示範學校尚未回答這個問題。在工具內，這條問題會列入學校的清單。', nothingB: '未有答案'
  };
  var MORE = { title: document.title, copied: 'Copied: ', noCopy: 'The address is ', subject: 'OpenDayKit for our school', nothing: 'The sample school has no answer to this. In the tool, the question goes on the school’s list.', nothingB: 'No answer yet' };
  function w(k) { return lang === 'tc' ? TC[k] : EN[k] || MORE[k]; }

  /* ---------- the drawings: each room is cut out of the same house as in the tool ---------- */
  function art() {
    var S = K.S, o = { lit: '', H: 138, S: 58, adults: 2, kids: 1, day: '', notes: S.questions.length, letters: K.STEPS.map(function (s) { return S.families.filter(function (f) { return f.step === s; }).length; }), arrived: [2, 1] };
    var r = R.findClass(S.school, S.me.by, S.me.bm, null, S.day); o.board = r.state === 'ok' ? [r.cls.code, K.f().monthShort(r.year, 9)] : ['?', '']; o.day = S.me.slot ? +S.me.slot.split('|')[1].split('-')[2] : '';
    var P = House.places(o), W = 680, T = W / P.ratio, svg = House.svg(o);
    document.querySelectorAll('.art').forEach(function (e) { var id = e.getAttribute('data-art'), q = P[id], x = q.left / 100 * W, y = q.top / 100 * T, a = q.width / 100 * W, b = q.height / 100 * T; if (id === 'office') { x = 150; a = 380; y += 4; b = 122; } e.innerHTML = svg.replace(/viewBox="[^"]*"/, 'viewBox="' + [x, y, a, b].map(function (n) { return n.toFixed(1); }).join(' ') + '" preserveAspectRatio="xMidYMid slice"'); });
    lamps();
  }
  var lit = '';
  function lamps() { document.querySelectorAll('.rm').forEach(function (e) { var id = e.getAttribute('data-r'), on = id === lit; e.classList.toggle('on', on); var g = e.querySelector('.room[data-room="' + id + '"]'); if (g) g.classList.toggle('lit', on); }); }
  function light(id) { if (id && id !== lit) { lit = id; lamps(); } }

  /* ---------- the live pieces ---------- */
  function board() { var S = K.S; $('#m-board').innerHTML = K.board(R.findClass(S.school, S.me.by, S.me.bm, null, S.day)).replace(' id="board"', ''); }
  function found() { var q = $('#m-q').value, x = R.search(q, K.S.answers)[0]; $('#m-found').innerHTML = !q.trim() ? '' : '<div class="fnd"><b>' + (x ? esc(K.say(x.a.q)) : esc(w('nothingB'))) + '</b>' + (x ? esc(K.answerText(x.a, lang)).replace(/\n/g, '<br>') : esc(w('nothing'))) + '</div>'; }
  function pieces() {
    var S = K.S, f = K.f(), y = R.parts(S.day).y;
    $('#m-bm').innerHTML = K.months().map(function (m) { return '<option value="' + m[0] + '"' + (m[0] === S.me.bm ? ' selected' : '') + '>' + m[1] + '</option>'; }).join(''); $('#m-by').innerHTML = K.years(7, S.me.by).map(function (m) { return '<option value="' + m[0] + '"' + (m[0] === S.me.by ? ' selected' : '') + '>' + m[1] + '</option>'; }).join('');
    $('#m-list').innerHTML = K.waiting().slice(0, 3).map(function (x) { var ms = Date.now() - x.wait, sp = f.span(ms), d = ms / 864e5; return '<li><span class="d ' + (d >= 3 ? 'long' : d >= 1 ? 'mid' : 'new') + '"><b>' + esc(sp[0]) + '</b>' + esc(sp[1]) + '</span><span class="n"><b>' + esc(x.child) + '</b>' + esc(x.parent) + '</span><span class="g">' + { en: 'EN', tc: '繁', sc: '简', fr: 'FR' }[x.lang] + '</span></li>'; }).join('');
    $('#m-days').innerHTML = R.slots(S.school, S.families, R.add(S.day, 1), 84).filter(function (s) { return s.free && s.unit === 'people'; }).slice(0, 3).map(function (s) { var q = R.parts(s.date); return '<a class="day" href="app.html#hall"><span class="din"><i>' + esc(f.weekday(R.dow(s.date))) + '</i><b>' + q.d + '</b><em>' + esc(f.monthName(q.m, true)) + '</em><span class="t">' + esc(f.time(s.time)) + '</span><span class="l">' + esc(K.tr('left', { n: s.free })) + '</span></span></a>'; }).join('');
    var next = S.families.filter(function (x) { return x.visit && x.step === 'booked'; }).sort(function (a, b) { return a.visit.date + a.visit.time < b.visit.date + b.visit.time ? -1 : 1; }), day = next[0].visit.date;
    $('#m-sheet').innerHTML = '<h3>' + esc(f.date(day)) + '</h3><table><tbody>' + next.filter(function (x) { return x.visit.date === day; }).map(function (x) { return '<tr><td><i></i></td><td><b>' + esc(f.time(x.visit.time)) + '</b></td><td><b>' + esc(x.child) + '</b><br>' + esc(f.people(x.ad, x.ki)) + '</td><td>' + esc(K.tr('in_' + x.lang)) + '</td></tr>'; }).join('') + '</tbody></table>';
    board(); found(); art();
  }
  function say(l) {
    lang = l; K.S.lang = l; pieces(); document.documentElement.lang = K.CODES[l]; document.title = w('title'); document.querySelectorAll('[data-i]').forEach(function (e) { e.textContent = w(e.getAttribute('data-i')); });
    $('#h-en').setAttribute('aria-pressed', l === 'en'); $('#h-tc').setAttribute('aria-pressed', l === 'tc'); document.querySelectorAll('a[href^="app.html"]').forEach(function (a) { if (a.hash) a.href = 'app.html' + a.hash.split('/')[0] + (l === 'tc' ? '/tc' : ''); else a.href = 'app.html' + (l === 'tc' ? '#class/tc' : ''); }); mail();
  }
  var addr = ['gleplingardquenette', 'gmail.com'].join('@');
  function mail() { $('#mail').href = 'mailto:' + addr + '?subject=' + encodeURIComponent(w('subject')); }

  document.querySelectorAll('[data-i]').forEach(function (e) { EN[e.getAttribute('data-i')] = e.textContent; });
  K.reset('en');
  $('#h-en').onclick = function () { say('en'); }; $('#h-tc').onclick = function () { say('tc'); };
  ['m-bm', 'm-by'].forEach(function (id) { $('#' + id).addEventListener('change', function () { K.S.me.bm = +$('#m-bm').value; K.S.me.by = +$('#m-by').value; board(); art(); }); });
  $('#m-q').addEventListener('input', found);
  $('#copy').onclick = function () { K.copy(addr, function (ok) { $('#said').textContent = w(ok ? 'copied' : 'noCopy') + addr; }); };
  document.querySelectorAll('.rm').forEach(function (e) { ['pointerdown', 'focusin', 'mouseenter'].forEach(function (ev) { e.addEventListener(ev, function () { light(e.getAttribute('data-r')); }); }); });
  /* while you scroll, the lamp is on in the room nearest to the middle of the screen */
  var busy = false; function near() { busy = false; if (window.innerWidth >= 760 && window.matchMedia('(hover: hover)').matches && window.scrollY < 200) { if (!lit) light('office'); return; } var m = window.innerHeight * 0.45, best = null, bd = 1e9; document.querySelectorAll('.rm').forEach(function (e) { var r = e.getBoundingClientRect(), d = r.top > m ? r.top - m : r.bottom < m ? m - r.bottom : 0; if (d < bd) { bd = d; best = e; } }); if (best && window.innerWidth < 760) light(best.getAttribute('data-r')); }
  window.addEventListener('scroll', function () { if (!busy) { busy = true; requestAnimationFrame(near); } }, { passive: true });
  $('#m-me').innerHTML = '<svg viewBox="0 0 60 110">' + House.peg(30, 110, 108, House.colours.skyD, '#7A4A2A') + '</svg>';
  var l0 = (navigator.languages && navigator.languages[0] || navigator.language || 'en').toLowerCase(); say(/^zh.*(hant|hk|tw|mo)|^yue/.test(l0) ? 'tc' : 'en'); near();
})();
;