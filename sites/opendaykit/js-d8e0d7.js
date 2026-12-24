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
/* school.js */
/* school.js: the office (families, messages, numbers, data) and the door (day sheet).
   The three rooms where the school sets things up are in rooms.js. */
(function () {
  'use strict';
  var K = window.ODK, R = window.Rules, V = K.views.school, A = K.acts, I = K.ins, T = K.T, tr = K.tr, esc = K.esc, $ = K.$;
  var KINDS = ['invite', 'answer', 'confirm', 'remind', 'thanks', 'offer', 'wait', 'weather'];

  /* ---------- what does this family need next ---------- */
  function openQ(f) { return K.S.questions.filter(function (q) { return q.fam === f.id; })[0]; }
  function next(f) {
    var S = K.S;
    if (f.step === 'asked') { if (openQ(f)) return { act: 'write', id: openQ(f).id }; if (f.ans && !f.sent.answer) return { tpl: 'answer' }; return f.sent.invite ? null : { tpl: 'invite' }; }
    if (f.step === 'booked') { if (f.visit && f.visit.date < S.day) return { act: 'came' }; if (!f.sent.confirm) return { tpl: 'confirm' }; if (f.visit && !f.sent.remind && f.visit.date <= R.nextSchoolDay(S.school, S.day)) return { tpl: 'remind' }; return null; }
    if (f.step === 'visited') return !f.sent.thanks ? { tpl: 'thanks' } : { tpl: 'offer', soft: 1 };
    if (f.step === 'offered') return { act: 'accept', soft: 1 };
    return null;
  }
  function due() { return K.S.families.filter(function (f) { var n = !f.wait && next(f); return n && (n.tpl === 'remind' || n.act === 'came'); }); }
  function tag(l) { return '<span class="lang l-' + l + '" title="' + T('in_' + l) + '">' + { en: 'EN', tc: '繁', sc: '简', fr: 'FR' }[l] + '</span>'; }
  function nextBtn(f, n) { n = n || next(f); if (!n) return ''; var l = n.tpl ? tr('do_' + n.tpl, { lang: tr('in_' + f.lang) }) : tr('do_' + n.act); return K.btn(esc(l), n.tpl ? 'msg' : n.act, 'data-id="' + (n.act === 'write' ? n.id : f.id) + '" data-tpl="' + (n.tpl || '') + '" id="nx-' + f.id + '"', (n.soft ? 'plain' : 'go') + ' small'); }

  /* ---------- the office ---------- */
  function row(f) {
    var days = f.wait ? (Date.now() - f.wait) / 864e5 : 0, w = '', sp = f.wait ? K.f().span(Date.now() - f.wait) : null;
    if (f.wait && f.step !== 'notnow') w = '<div class="wait ' + (days >= 3 ? 'long' : days >= 1 ? 'mid' : 'new') + '"><b>' + esc(sp[0]) + '</b><span>' + esc(sp[1]) + '</span></div>';
    else w = '<div class="wait none">' + K.pegs(Math.min(2, f.ad || 1), Math.min(1, f.ki || 1)) + '</div>';
    return '<li class="fam">' + w + '<div class="fin"><button type="button" class="name" data-do="open" data-id="' + f.id + '" id="fam-' + f.id + '">' + esc(f.child) + '<span>' + esc(f.parent) + '</span></button>' + tag(f.lang) +
      '<p>' + esc(K.classLine(f)) + '</p>' + (f.visit ? '<p>' + esc(K.say(K.type(f.visit.type).name) + K.f().join + K.when(f.visit, null, 'short')) + '</p>' : '') + (f.q ? '<p class="qq">“' + esc(f.q) + '”</p>' : '') + (f.note ? '<p class="nn">' + esc(f.note) + '</p>' : '') + '</div><div class="fdo">' + nextBtn(f) + '</div></li>';
  }
  V.office = function () {
    var S = K.S, v = S.view;
    return '<div class="tabs" role="group" aria-label="' + T('school_office') + '">' + ['list', 'numbers', 'data'].map(function (t) { return '<button type="button" id="tab-' + t + '" data-do="tab" data-tab="' + t + '" aria-pressed="' + (v.tab === t) + '">' + T('tab_' + t) + '</button>'; }).join('') + '</div>' + { list: list, numbers: numbers, data: data }[v.tab]();
  };
  A.tab = function (b) { K.S.view.tab = b.getAttribute('data-tab'); K.draw(); };
  function list() {
    var S = K.S, v = S.view, w = K.waiting(), d = due(), step = v.step;
    var holes = '<div class="holes" role="group" aria-label="' + T('steps') + '">' + K.STEPS.map(function (s) {
      var a = S.families.filter(function (f) { return f.step === s; }), need = a.filter(function (f) { return f.wait && s !== 'notnow' && s !== 'accepted'; }).length, k = '', i;
      for (i = 0; i < Math.min(4, a.length); i++) k += House.letter(4 + i * 5, 22 - i * 5, 38, i === Math.min(4, a.length) - 1 ? '#fff' : '#E3E8F0');
      return '<button type="button" class="hole" id="hole-' + s + '" data-do="step" data-step="' + s + '" aria-pressed="' + (step === s) + '"><svg viewBox="0 0 62 48" aria-hidden="true">' + k + '</svg><b>' + a.length + '</b><span>' + T('step_' + s) + '</span>' + (need ? '<i class="count" title="' + T('nWaiting', { n: need }) + '">' + need + '</i>' : '') + '</button>';
    }).join('') + '</div>';
    var head, items;
    if (step === 'wait') { head = w.length ? T('waitH', { n: w.length }) : T('waitNone'); items = w; } else if (step === 'all') { head = T('allH', { n: S.families.length }); items = S.families.slice().sort(function (a, b) { return K.STEPS.indexOf(a.step) - K.STEPS.indexOf(b.step); }); }
    else { items = S.families.filter(function (f) { return f.step === step; }).sort(function (a, b) { return (a.wait || 9e15) - (b.wait || 9e15); }); head = tr('step_' + step) + ' (' + items.length + ')'; head = esc(head); }
    return '<h2 id="list-h">' + head + '</h2>' + (step === 'wait' && w.length ? '<p class="lead">' + T('waitP') + '</p>' : '') + holes +
      '<div class="row tight">' + ['wait', 'all'].map(function (s) { return '<button type="button" class="chip" id="chip-' + s + '" data-do="step" data-step="' + s + '" aria-pressed="' + (step === s) + '">' + T('show_' + s) + '</button>'; }).join('') + K.btn(T('addFam'), 'addFam', 'id="add-fam"', 'plain small') + '</div>' +
      (items.length ? '<ul class="fams">' + items.map(row).join('') + '</ul>' : '<p class="empty">' + T(step === 'wait' ? 'waitNoneP' : 'emptyStep') + '</p>') +
      (step === 'wait' && d.length ? '<h3>' + T('dueH') + '</h3><ul class="fams">' + d.map(row).join('') + '</ul>' : '');
  }
  A.step = function (b) { K.S.view.step = b.getAttribute('data-step'); K.draw(); };

  /* ---------- messages in the family's language ---------- */
  function freeLines(lang) { return K.freeSlots().filter(function (s) { return s.free > 0; }).filter(function (s, i, a) { return a.findIndex(function (x) { return x.type === s.type; }) === i || i < 2; }).slice(0, 3).map(function (s) { return '• ' + K.say(K.type(s.type).name, lang) + K.f(lang).join + K.when(s, lang); }).join('\n'); }
  K.message = function (f, kind, lang) {
    var S = K.S, sc = S.school, fm = K.f(lang), v = f.visit, r = K.classOf(f), a = f.ans && K.answer(f.ans); if (r.state === 'line') r = r.b.state === 'ok' ? r.b : r.a;
    var o = { parent: f.parent, child: f.child, school: K.school(lang), address: K.say(sc.address, lang), way: K.say(sc.way, lang), bring: K.say(sc.bring, lang).split('\n').map(function (x) { return '• ' + x; }).join('\n'), question: f.q, answer: a ? K.answerText(a, lang) : '…', slots: freeLines(lang),
      cls: r.state === 'ok' ? K.className(r.cls, lang) : '…', start: r.state === 'ok' ? fm.month(r.year, sc.startM) : '…', deadline: fm.date(R.add(S.day, 10)), type: v ? K.say(K.type(v.type).name, lang) : '…', date: v ? fm.date(v.date) : '…', time: v ? fm.time(v.time) : '…', people: fm.people(f.ad, f.ki) };
    return K.fill(L10N[lang].msg[kind], o);
  };
  var M = null;
  A.msg = function (b) { var f = K.fam(b.getAttribute('data-id')), k = b.getAttribute('data-tpl'); M = { id: f.id, kind: k, text: K.message(f, k, f.lang) }; K.open(msgSheet); };
  function phone(f) { var d = f.to.replace(/\D/g, ''); return f.smp ? '' : d.length === 8 ? '852' + d : d; }
  function link(f) { return f.ch === 'wa' ? 'https://wa.me/' + phone(f) + '?text=' + encodeURIComponent(M.text) : 'mailto:' + encodeURIComponent(f.to).replace('%40', '@') + '?subject=' + encodeURIComponent(K.in(f.lang, 'subject', { school: K.school(f.lang) })) + '&body=' + encodeURIComponent(M.text.replace(/\n/g, '\r\n')); }
  function msgSheet() {
    var f = K.fam(M.id); if (!f) return null; var same = f.lang === K.S.lang, wide = (/^[ts]c$/.test(f.lang) ? 20 : 38) * (window.innerWidth > 700 ? 1.7 : 1), rows = Math.min(15, M.text.split('\n').reduce(function (n, l) { return n + Math.max(1, Math.ceil(l.length / wide)); }, 1));
    return '<h2>' + T('k_' + M.kind) + '</h2><p>' + T('msgTo', { parent: f.parent, lang: tr('in_' + f.lang) }) + '</p><label class="vh" for="msg">' + T('msgLabel') + '</label><textarea id="msg" class="msg" rows="' + rows + '" lang="' + K.CODES[f.lang] + '" data-input="msg">' + esc(M.text) + '</textarea>' +
      '<div class="row"><a class="btn go" id="send" data-link data-do="sent" target="_blank" rel="noopener" href="' + esc(link(f)) + '">' + T(f.ch === 'wa' ? 'openWa' : 'openMail') + '</a>' + K.btn(T('copy'), 'copyMsg', 'id="copy-msg"', 'plain') + K.btn(T('markSent'), 'sent', 'id="mark" data-stay="1"', 'plain') + '</div>' +
      '<p class="small">' + T(f.smp ? (f.ch === 'wa' ? 'smpWa' : 'smpMail') : 'youSend') + '</p>' + (same ? '' : '<details class="same"' + (K.tour ? ' open' : '') + '><summary>' + T('sameIn') + '</summary><p>' + esc(K.message(f, M.kind, K.S.lang)).replace(/\n/g, '<br>') + '</p></details>') + '<p>' + K.btn(T('close'), 'close', '', 'link') + '</p>';
  }
  I.msg = function (e) { M.text = e.value; $('#send').href = link(K.fam(M.id)); };
  A.copyMsg = function () { K.copy(M.text, function (ok) { K.toast(tr(ok ? 'copied' : 'copyNo')); }); };
  A.sent = function (b) { var f = K.fam(M.id), k = M.kind; if (K.tour && !b.getAttribute('data-stay')) return; setTimeout(function () { K.close(); K.change(function () { sent(f.id, k); }, { say: tr('sentNote', { child: f.child }), undo: true }); }, 60); };
  function sent(id, k) {
    var f = K.fam(id), t = Date.now(); f.sent[k] = t; if (k !== 'answer' || f.step !== 'booked' || f.sent.confirm) f.wait = null; f.log.push([t, k === 'offer' ? 'offered' : k]);
    if (k === 'offer') f.step = 'offered'; if (k === 'thanks' && f.step === 'booked') f.step = 'visited';
    if (k === 'weather') { f.visit = null; f.step = 'asked'; f.sent.invite = t; delete f.sent.confirm; if (K.S.me.fam === id) K.S.me.slot = ''; }
  }

  /* ---------- one family ---------- */
  var F = null;
  A.open = function (b) { F = b.getAttribute('data-id'); K.open(famSheet); };
  function famSheet() {
    var f = K.fam(F), S = K.S, fm = K.f(); if (!f) return null;
    var facts = [[tr('birth'), f.by ? fm.month(f.by, f.bm) : ''], [tr('clsWord'), K.classLine(f)], [tr('langWord'), tr('in_' + f.lang)], [tr(f.ch), f.to], [tr('visitWord'), f.visit ? K.say(K.type(f.visit.type).name) + fm.join + K.when(f.visit) + fm.join + fm.people(f.ad, f.ki) : tr('noVisitYet')]]; if (f.q) facts.push([tr('qWord'), f.q]);
    return '<h2>' + esc(f.child) + '</h2><p class="lead">' + esc(f.parent) + (f.smp ? ' <span class="smp">' + T('sample') + '</span>' : '') + '</p><dl class="facts">' + facts.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>' +
      K.field('fstep', tr('stepWord'), K.select('fstep', K.STEPS.map(function (s) { return [s, tr('step_' + s)]; }), f.step, 'data-change="fstep"')) + K.field('fnote', tr('note'), '<textarea id="fnote" rows="2" maxlength="500" data-input="fnote">' + esc(f.note) + '</textarea>') +
      '<h3>' + T('writeIn', { lang: tr('in_' + f.lang) }) + '</h3><div class="row tight">' + KINDS.filter(function (k) { return (f.visit || !/confirm|remind|weather/.test(k)) && (f.ans || k !== 'answer'); }).map(function (k) { return K.btn(T('k_' + k), 'msg', 'data-id="' + f.id + '" data-tpl="' + k + '"', 'plain small'); }).join('') + '</div>' +
      '<h3>' + T('history') + '</h3><ul class="hist">' + f.log.slice().reverse().map(function (l) { return '<li><b>' + esc(fm.date(R.dayOf(l[0]), 'short')) + '</b> ' + T('log_' + l[1]) + '</li>'; }).join('') + '</ul><div class="row">' + K.btn(T('done'), 'close', '', 'go') + K.btn(T('delFam'), 'delFam', 'id="del-fam"', 'plain') + '</div>';
  }
  I.fstep = function (e) { var id = F, s = e.value; K.change(function () { move(id, s); }); };
  function move(id, s) { var f = K.fam(id), t = Date.now(); if (f.step === s) return; f.step = s; f.log.push([t, s]); f.wait = s === 'visited' && !f.sent.thanks ? t : null; if (s === 'accepted' || s === 'notnow') K.S.questions = K.S.questions.filter(function (q) { return q.fam !== id; }); }
  K.moveFam = move;
  I.fnote = function (e) { K.fam(F).note = e.value; K.keep(); };
  A.delFam = function () { var f = K.fam(F); K.sheet = function () { return '<h2>' + T('delFamH', { child: f.child }) + '</h2><p>' + T('delFamP') + '</p><div class="row">' + K.btn(T('delYes'), 'delFamYes', 'id="del-yes"', 'go') + K.btn(T('keepIt'), 'close', '', 'plain') + '</div>'; }; K.open(K.sheet); };
  A.delFamYes = function () { var id = F; K.close(); K.change(function () { K.remove(id); }, { say: tr('deleted'), undo: true }); };
  A.accept = function (b) { var f = K.fam(b.getAttribute('data-id')); K.change(function () { move(f.id, 'accepted'); }, { say: tr('moved', { child: f.child, step: tr('step_accepted') }), undo: true }); };
  A.came = function (b) { var f = K.fam(b.getAttribute('data-id')); K.change(function () { move(f.id, 'visited'); }, { say: tr('moved', { child: f.child, step: tr('step_visited') }), undo: true }); };
  A.missed = function (b) { var f = K.fam(b.getAttribute('data-id')); K.change(function () { f.visit = null; f.step = 'asked'; f.wait = Date.now(); f.sent = {}; f.log.push([Date.now(), 'missed']); }, { say: tr('missedNote', { child: f.child }), undo: true }); };

  /* add a family by hand: the ones that phone or walk in */
  var N = null;
  A.addFam = function () { var y = R.nextStart(K.S.school, K.S.day) - 3; N = { parent: '', child: '', by: y, bm: 5, lang: K.S.lang, ch: 'wa', to: '', note: '', err: {} }; K.open(addSheet); };
  function addSheet() {
    var e = N.err; return '<h2>' + T('addFam') + '</h2><p>' + T('addFamP') + '</p><form data-submit="addSave" novalidate><div class="pair wide">' + K.field('n-parent', tr('parentName'), K.input('n-parent', N.parent, 'data-input="nf" maxlength="80" autocomplete="off"', e.parent), e.parent) + K.field('n-child', tr('child'), K.input('n-child', N.child, 'data-input="nf" maxlength="60" autocomplete="off"', e.child), e.child) + '</div>' +
      '<div class="pair wide">' + K.field('n-bm', tr('birth'), '<div class="pair">' + K.select('n-bm', K.months(), N.bm, 'data-change="nf"') + '<label class="vh" for="n-by">' + T('year') + '</label>' + K.select('n-by', K.years(7, N.by), N.by, 'data-change="nf"') + '</div>') + K.field('n-lang', tr('langWord'), K.select('n-lang', R.LANGS.map(function (l) { return [l, tr('in_' + l)]; }), N.lang, 'data-change="nf"')) + '</div>' +
      '<div class="pair wide">' + K.field('n-ch', tr('how2'), K.select('n-ch', [['wa', tr('wa')], ['mail', tr('mail')]], N.ch, 'data-change="nf"')) + K.field('n-to', tr(N.ch === 'wa' ? 'number' : 'email'), K.input('n-to', N.to, 'data-input="nf" maxlength="120" autocomplete="off"', e.to), e.to) + '</div>' + K.field('n-note', tr('note'), '<textarea id="n-note" rows="2" maxlength="500" data-input="nf">' + esc(N.note) + '</textarea>') +
      '<div class="row"><button class="btn go" id="n-save">' + T('addIt') + '</button>' + K.btn(T('cancel'), 'close', '', 'plain') + '</div></form>';
  }
  I.nf = function (e) { var k = e.id.slice(2); N[k] = k === 'by' || k === 'bm' ? +e.value : e.value; if (k === 'ch') K.draw(); };
  A.addSave = function () {
    N.err = {}; if (!N.parent.trim()) N.err.parent = tr('errParent2'); if (!N.child.trim()) N.err.child = tr('errChild'); var b = K.badTo(N.ch, N.to); if (b) N.err.to = tr(b);
    if (Object.keys(N.err).length) { K.draw(); var x = $('#sheet [aria-invalid]'); if (x) x.focus(); return; }
    var t = Date.now(); K.close(); K.change(function (S) { S.families.push({ id: 'h' + t.toString(36), smp: false, parent: N.parent.trim(), child: N.child.trim(), by: N.by, bm: N.bm, bd: null, lang: N.lang, ch: N.ch, to: N.to.trim(), step: 'asked', wait: t, visit: null, ad: 0, ki: 0, q: '', note: N.note.trim(), sent: {}, log: [[t, 'asked']] }); S.view.step = 'asked'; }, { say: tr('added', { child: N.child.trim() }), undo: true });
  };

  /* ---------- numbers ---------- */
  function numbers() {
    var S = K.S, now = Date.now(), days = S.view.range, from = now - days * 864e5, n = { asked: 0, booked: 0, visited: 0, offered: 0, accepted: 0 }, waits = [];
    S.families.forEach(function (f) { var seen = {}, start = null; f.log.forEach(function (l) { if (l[1] === 'asked' || l[1] === 'booked') { if (start === null) start = l[0]; } else if (start !== null && L10N.en.msg[l[1]]) { if (l[0] >= from) waits.push(l[0] - start); start = null; } if (l[0] >= from && !seen[l[1]] && n[l[1]] != null) { n[l[1]]++; seen[l[1]] = 1; } }); });
    var asks = S.asks.filter(function (a) { return a.t >= from; }), top = {}, langs = { en: 0, tc: 0, sc: 0, fr: 0 }; asks.forEach(function (a) { if (K.answer(a.id)) top[a.id] = (top[a.id] || 0) + 1; }); S.families.forEach(function (f) { langs[f.lang]++; });
    var ids = Object.keys(top).sort(function (a, b) { return top[b] - top[a]; }).slice(0, 6), max = ids.length ? top[ids[0]] : 1, avg = waits.length ? waits.reduce(function (a, b) { return a + b; }, 0) / waits.length : 0, sp = K.f().span(avg);
    var tiles = [['num_booked', n.booked], ['num_visited', n.visited], ['num_offered', n.offered], ['num_accepted', n.accepted]];
    return '<h2>' + T('numH') + '</h2><div class="row tight">' + [30, 7].map(function (d) { return '<button type="button" class="chip" id="rg-' + d + '" data-do="range" data-n="' + d + '" aria-pressed="' + (days === d) + '">' + T('lastDays', { n: d }) + '</button>'; }).join('') + '</div>' +
      '<div class="tiles">' + tiles.map(function (t, i) { return '<div class="tile t' + i + '"><b id="' + t[0] + '">' + t[1] + '</b><span>' + T(t[0], { n: t[1] }) + '</span></div>'; }).join('') + '</div>' +
      '<p class="lead" id="avg">' + (waits.length ? T('avgWait', { t: sp[0] + K.f().gap + sp[1] }) : T('avgNone')) + ' ' + T('selfServe', { n: asks.length }) + '</p>' +
      '<h3>' + T('topH') + '</h3>' + (ids.length ? '<dl class="bars">' + ids.map(function (id) { var a = K.answer(id); return '<div><dt>' + esc(a['short'] ? K.say(a['short']) : K.say(a.q, null, a.src)) + '</dt><dd><i style="width:' + (top[id] / max * 100).toFixed(1) + '%"></i><b>' + top[id] + '</b></dd></div>'; }).join('') + '</dl>' : '<p class="empty">' + T('topNone') + '</p>') +
      '<h3>' + T('langsH') + '</h3><p class="small">' + T('langsP') + '</p><div class="towers">' + R.LANGS.map(function (l) { var c = Math.min(langs[l], 12), s = ''; for (var i = 0; i < c; i++) s += '<i></i>'; return '<div class="tower"><div class="tw">' + s + '</div><b>' + langs[l] + '</b><span>' + T('in_' + l) + '</span></div>'; }).join('') + '</div>';
  }
  A.range = function (b) { K.S.view.range = +b.getAttribute('data-n'); K.draw(); };

  /* ---------- data: take it out, keep it short ---------- */
  function lastNews(f) { return Math.max.apply(null, f.log.map(function (l) { return l[0]; }).concat([0])); }
  function old() { var lim = new Date(R.addMonths(K.S.day, -K.S.school.keepMonths) + 'T00:00').getTime(); return K.S.families.filter(function (f) { return lastNews(f) < lim; }); }
  function data() {
    var S = K.S, o = old().length;
    return '<h2>' + T('dataH') + '</h2><div class="blk"><h3>' + T('csvH') + '</h3><p>' + T('csvP', { n: S.families.length }) + '</p>' + K.btn(T('csvBtn'), 'csv', 'id="csv"', 'go') + '</div>' +
      '<div class="blk"><h3>' + T('keepH') + '</h3><p>' + T('keepP') + '</p>' + K.field('keepm', tr('keepFor'), K.select('keepm', [3, 6, 12, 18, 24].map(function (m) { return [m, K.f().age(m)]; }), S.school.keepMonths, 'data-change="keepm"')) + (o ? K.btn(T('delOld', { n: o }), 'delOld', 'id="del-old"', 'plain') : '<p class="small">' + T('noOld') + '</p>') + '</div>' +
      '<div class="blk"><h3>' + T('setupH') + '</h3><p>' + T('setupP') + '</p><div class="row">' + K.btn(T('setupSave'), 'setupSave', 'id="setup-save"', 'plain') + '<label class="btn plain filebtn" for="setup-file">' + T('setupOpen') + '</label><input class="vh" type="file" id="setup-file" accept=".json,application/json" data-change="setupFile"></div></div>' +
      '<div class="blk"><h3>' + T('clear') + '</h3><p>' + T('clearP2') + '</p>' + K.btn(T('clear'), 'clear', 'id="clear2"', 'plain') + '</div>';
  }
  K.csvText = function () {
    var S = K.S, f0 = K.f(), head = ['c_child', 'c_birth', 'clsWord', 'c_start', 'parentName', 'langWord', 'c_by', 'c_to', 'stepWord', 'c_type', 'c_date', 'c_time', 'adults', 'kids', 'qWord', 'c_wait', 'note'].map(function (k) { return tr(k); });
    return R.csv([head].concat(S.families.map(function (f) { var r = K.classOf(f); if (r.state === 'line') r = r.b.state === 'ok' ? r.b : r.a; return [f.child, f.by + '-' + R.pad(f.bm), r.state === 'ok' ? K.className(r.cls) : '', r.state === 'ok' ? r.year + '-' + R.pad(S.school.startM) : '', f.parent, tr('in_' + f.lang), tr(f.ch), f.to, tr('step_' + f.step), f.visit ? K.say(K.type(f.visit.type).name) : '', f.visit ? f.visit.date : '', f.visit ? f.visit.time : '', f.visit ? f.ad : '', f.visit ? f.ki : '', f.q, f.wait ? Math.floor((Date.now() - f.wait) / 864e5) : '', f.note]; })));
  };
  A.csv = function () { K.download('families-' + K.S.day + '.csv', K.csvText(), 'text/csv'); K.toast(tr('saved')); };
  I.keepm = function (e) { K.change(function (S) { S.school.keepMonths = +e.value; }); };
  A.delOld = function () { var ids = old().map(function (f) { return f.id; }); K.change(function () { ids.forEach(K.remove); }, { say: tr('deleted'), undo: true }); };
  A.setupSave = function () { var s = JSON.parse(JSON.stringify(K.S.school)); K.download('opendaykit-setup.json', JSON.stringify({ kit: 'opendaykit', v: 1, school: s, answers: K.S.answers }, null, 1), 'application/json'); K.toast(tr('saved')); };
  function goodSetup(o) {                                                      /* only take a file that has the right shape, field by field */
    if (!o || o.kit !== 'opendaykit' || !o.school || !Array.isArray(o.answers) || !Array.isArray(o.school.classes) || !Array.isArray(o.school.times) || !Array.isArray(o.school.types) || !Array.isArray(o.school.closed)) return false;
    return o.school.classes.every(function (c) { return c && c.id && c.code != null && isFinite(c.y) && isFinite(c.m); }) && o.school.times.every(function (t) { return t && t.type && /^\d\d:\d\d$/.test(t.time); }) && o.school.types.every(function (t) { return t && t.id && t.name; }) && o.school.closed.every(function (c) { return c && typeof c.from === 'string'; }) && o.answers.every(function (a) { return a && /^[\w-]+$/.test(a.id) && a.q && a.a && a.st; }) && ['name', 'address', 'way', 'bring', 'st'].every(function (k) { return o.school[k] && typeof o.school[k] === 'object'; }) && ['cutD', 'cutM', 'startM', 'maxPeople', 'notice', 'keepMonths'].every(function (k) { return isFinite(o.school[k]); });
  }
  K.openSetup = function (text) { var o = null; try { o = JSON.parse(text); } catch (e) { o = null; } if (!goodSetup(o)) { K.toast(tr('setupBad')); return false; } K.change(function (S) { S.school = o.school; S.answers = o.answers; S.me.slot = ''; }, { say: tr('setupOk'), undo: true }); return true; };
  I.setupFile = function (e) { var f = e.files && e.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { K.openSetup(String(r.result)); }; r.onerror = function () { K.toast(tr('setupBad')); }; r.readAsText(f); e.value = ''; };

  /* ---------- the front door: day sheet ---------- */
  function visitDays() { var d = {}; K.S.families.forEach(function (f) { if (f.visit && f.visit.date >= K.S.day && (f.step === 'booked' || f.step === 'visited')) d[f.visit.date] = 1; }); return Object.keys(d).sort(); }
  function guests(day) { return K.S.families.filter(function (f) { return f.visit && f.visit.date === day && (f.step === 'booked' || f.step === 'visited'); }).sort(function (a, b) { return a.visit.time < b.visit.time ? -1 : a.visit.time > b.visit.time ? 1 : a.child < b.child ? -1 : 1; }); }
  V.door = function () {
    var S = K.S, v = S.view, f0 = K.f(), days = visitDays(); if (days.indexOf(v.day) < 0) v.day = days[0] || '';
    var tabs = '<div class="tabs" role="group" aria-label="' + T('school_door') + '">' + ['sheet', 'details'].map(function (t) { return '<button type="button" id="dt-' + t + '" data-do="doorTab" data-tab="' + t + '" aria-pressed="' + (v.door === t) + '">' + T('door_' + t) + '</button>'; }).join('') + '</div>';
    if (v.door === 'details') return tabs + K.schoolDetails();
    if (!v.day) return tabs + '<h2>' + T('sheetNone') + '</h2><p class="lead">' + T('sheetNoneP') + '</p><div class="row">' + K.btn(T('seeTimes'), 'room', 'data-room="hall"', 'go') + '</div>';
    var g = guests(v.day), times = {}, heads = g.reduce(function (a, f) { return a + R.heads(f); }, 0), i = days.indexOf(v.day); g.forEach(function (f) { var k = f.visit.time + f.visit.type; (times[k] = times[k] || []).push(f); });
    return tabs + '<h2>' + esc(f0.date(v.day)) + '</h2><p class="lead">' + T('sheetSum', { f: g.length, p: heads }) + '</p><div class="row tight">' + K.btn(T('prevDay'), 'day', 'id="day-m" data-day="' + (days[i - 1] || '') + '"' + (i < 1 ? ' disabled' : ''), 'plain small') + K.btn(T('nextDay'), 'day', 'id="day-p" data-day="' + (days[i + 1] || '') + '"' + (i >= days.length - 1 ? ' disabled' : ''), 'plain small') + K.btn(T('printIt'), 'print', 'id="print"', 'go small') + '</div>' +
      Object.keys(times).map(function (k) { var a = times[k], w = a[0].visit; return '<h3 class="slot"><b>' + esc(f0.time(w.time)) + '</b> ' + esc(K.say(K.type(w.type).name)) + '</h3><ul class="guests">' + a.map(function (f) { return '<li' + (f.step === 'visited' ? ' class="in"' : '') + '>' + K.pegs(f.ad, f.ki) + '<div><button type="button" class="name" data-do="open" data-id="' + f.id + '" id="g-' + f.id + '">' + esc(f.child) + '<span>' + esc(f.parent) + '</span></button>' + tag(f.lang) + '<p>' + esc(f0.people(f.ad, f.ki)) + '<br>' + esc(K.classLine(f)) + '</p>' + (f.q ? '<p class="qq">“' + esc(f.q) + '”</p>' : '') + (f.note ? '<p class="nn">' + esc(f.note) + '</p>' : '') + '</div><div class="fdo">' + (f.step === 'visited' ? '<p class="ok">' + T('arrived') + '</p>' : K.btn(T('arrivedBtn'), 'came', 'data-id="' + f.id + '" id="in-' + f.id + '"', 'go small') + K.btn(T('missedBtn'), 'missed', 'data-id="' + f.id + '"', 'plain small')) + '</div></li>'; }).join('') + '</ul>'; }).join('') +
      '<div class="note"><b>' + T('stormH') + '</b> ' + T('stormP') + ' ' + K.btn(T('stormBtn', { n: g.length }), 'storm', 'id="storm"', 'link') + '</div>';
  };
  A.doorTab = function (b) { K.S.view.door = b.getAttribute('data-tab'); K.draw(); };
  A.day = function (b) { K.S.view.day = b.getAttribute('data-day'); K.draw(); };
  A.storm = function () { var day = K.S.view.day; K.open(function () { var g = guests(day).filter(function (f) { return f.step === 'booked'; }); return '<h2>' + T('stormH2') + '</h2><p>' + T('stormP2') + '</p>' + (g.length ? '<ul class="plainlist">' + g.map(function (f) { return '<li><b>' + esc(f.child) + '</b> ' + esc(f.parent) + ' ' + K.btn(T('do_weather', { lang: tr('in_' + f.lang) }), 'msg', 'data-id="' + f.id + '" data-tpl="weather"', 'go small') + '</li>'; }).join('') + '</ul>' : '<p>' + T('stormDone') + '</p>') + '<p>' + K.btn(T('close'), 'close', '', 'link') + '</p>'; }); };
  K.paper = function () {
    var S = K.S, f0 = K.f(), g = guests(S.view.day), langs = {}; g.forEach(function (f) { langs[f.lang] = 1; });
    return '<h1>' + esc(K.school()) + '</h1><p class="d">' + T('door_sheet') + ': <b>' + esc(f0.date(S.view.day)) + '</b>. ' + T('sheetSum', { f: g.length, p: g.reduce(function (a, f) { return a + R.heads(f); }, 0) }) + (S.school.sample ? ' (' + T('sample') + ')' : '') + '</p><table><thead><tr><th>' + T('here') + '</th><th>' + T('c_time') + '</th><th>' + T('c_child') + '</th><th>' + T('people') + '</th><th>' + T('langWord') + '</th><th>' + T('clsWord') + '</th><th>' + T('p_notes') + '</th></tr></thead><tbody>' +
      g.map(function (f) { return '<tr><td><i class="box">' + (f.step === 'visited' ? '✓' : '') + '</i></td><td><b>' + esc(f0.time(f.visit.time)) + '</b><br>' + esc(K.say(K.type(f.visit.type).name)) + '</td><td><b>' + esc(f.child) + '</b><br>' + esc(f.parent) + '<br>' + esc(f.to) + '</td><td>' + esc(f0.people(f.ad, f.ki)) + '</td><td>' + T('in_' + f.lang) + '</td><td>' + esc(K.classLine(f)) + '</td><td>' + esc([f.q, f.note].filter(Boolean).join(' / ')) + '</td></tr>'; }).join('') + '</tbody></table><h2>' + T('hello') + '</h2><p class="hello">' + R.LANGS.filter(function (l) { return langs[l]; }).map(function (l) { return '<b>' + T('in_' + l) + '</b> ' + { en: 'Hello and welcome', tc: '你好，歡迎 (nei5 hou2, fun1 jing4)', sc: '你好，欢迎 (nǐ hǎo, huānyíng)', fr: 'Bonjour et bienvenue' }[l]; }).join(' &nbsp; ') + '</p>';
  };
  A.print = function () { $('#paper').innerHTML = K.paper(); if (!K.tour) window.print(); };
  K.tag = tag; K.guests = guests;
})();
;