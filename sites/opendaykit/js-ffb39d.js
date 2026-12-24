/* rooms.js */
/* rooms.js: the three rooms where the school sets things up:
   the classroom (classes, age rule), the hall (visit times, places), the library (answers). */
(function () {
  'use strict';
  var K = window.ODK, R = window.Rules, V = K.views.school, A = K.acts, I = K.ins, T = K.T, tr = K.tr, esc = K.esc, $ = K.$;
  function uid(p) { return p + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); }
  function nums(a, b) { var o = []; for (var i = a; i <= b; i++) o.push([i, i]); return o; }
  function clamp(v, a, b) { v = Math.round(+v); return isFinite(v) ? Math.min(b, Math.max(a, v)) : a; }

  /* ---------- the classroom ---------- */
  var SETS = {
    hk: { cutD: 1, cutM: 9, startM: 9, classes: null },
    uk: { cutD: 31, cutM: 8, startM: 9, classes: [['Nursery', 3, 0, '幼兒班', '小班', ''], ['Reception', 4, 0, '低班', '中班', ''], ['Year 1', 5, 0, '一年級', '一年级', '']] },
    fr: { cutD: 31, cutM: 12, startM: 9, classes: [['PS', 3, 0, '小班', '小班', 'petite section', 'petite section'], ['MS', 4, 0, '中班', '中班', 'moyenne section', 'moyenne section'], ['GS', 5, 0, '大班', '大班', 'grande section', 'grande section']] }
  };
  V['class'] = function () {
    var S = K.S, sc = S.school, f = K.f(), list = R.classes(sc), m = S.me, r = R.findClass(sc, m.by, m.bm, m.bd, S.day);
    return '<h2>' + T('setClsH') + '</h2><p class="lead">' + T('setClsP') + '</p><div class="blk"><div class="pair wide">' + K.field('cutM', tr('cutLabel'), '<div class="pair">' + K.select('cutD', nums(1, 31), sc.cutD, 'data-change="rule" aria-label="' + T('dayWord') + '"') + K.select('cutM', K.months(), sc.cutM, 'data-change="rule"') + '</div>') + K.field('startM', tr('startLabel'), K.select('startM', K.months(), sc.startM, 'data-change="rule"')) + '</div>' +
      '<label class="tick"><input type="checkbox" id="midYear" data-change="rule"' + (sc.midYear ? ' checked' : '') + '><span>' + T('midYear') + '</span></label></div>' +
      '<ul class="classes">' + list.map(function (c) {
        return '<li><div class="crow">' + K.field('cc-' + c.id, tr('clsWord'), K.input('cc-' + c.id, c.code, 'data-change="cls" data-id="' + c.id + '" data-k="code" maxlength="14"')) + '<div class="field"><span class="lab" id="ca-' + c.id + '">' + T('atLeast') + '</span><div class="pair" role="group" aria-labelledby="ca-' + c.id + '">' + K.select('cy-' + c.id, nums(0, 8).map(function (n) { return [n[0], f.age(n[0] * 12) || '0']; }), c.y, 'data-change="cls" data-id="' + c.id + '" data-k="y" aria-label="' + T('yearsWord') + '"') + K.select('cm-' + c.id, nums(0, 11).map(function (n) { return [n[0], f.monthsOnly(n[0])]; }), c.m, 'data-change="cls" data-id="' + c.id + '" data-k="m" aria-label="' + T('monthsWord') + '"') + '</div></div></div><details><summary>' + T('otherNames') + '</summary><div class="pair wide">' + R.LANGS.map(function (l) { return K.field('cn-' + l + c.id, tr('in_' + l), K.input('cn-' + l + c.id, (c.name || {})[l] || '', 'data-change="cls" data-id="' + c.id + '" data-k="name" data-l="' + l + '" lang="' + K.CODES[l] + '" maxlength="40"')); }).join('') + '</div></details>' + K.btn(T('remove'), 'delCls', 'data-id="' + c.id + '" aria-label="' + esc(tr('remove') + ' ' + c.code) + '"', 'link') + '</li>';
      }).join('') + '</ul><div class="row">' + K.btn(T('addCls'), 'addCls', 'id="add-cls"', 'plain') + '</div>' +
      '<div class="blk"><h3>' + T('tryRule') + '</h3><div class="pair">' + '<div><label class="vh" for="bm">' + T('month') + '</label>' + K.select('bm', K.months(), m.bm, 'data-change="birth"') + '</div><div><label class="vh" for="by">' + T('year') + '</label>' + K.select('by', K.years(7, m.by), m.by, 'data-change="birth"') + '</div></div>' + K.board(r) + '</div>' +
      '<div class="blk"><h3>' + T('setsH') + '</h3><p>' + T('setsP') + '</p><div class="row tight">' + ['hk', 'uk', 'fr'].map(function (k) { return K.btn(T('set_' + k), 'preset', 'data-k="' + k + '" id="set-' + k + '"', 'plain small'); }).join('') + '</div></div>';
  };
  I.rule = function (e) { K.change(function (S) { S.school[e.id] = e.type === 'checkbox' ? e.checked : +e.value; }); };
  I.cls = function (e) { K.change(function (S) { var c = S.school.classes.filter(function (x) { return x.id === e.getAttribute('data-id'); })[0], k = e.getAttribute('data-k'); if (k === 'name') { c.name = c.name || {}; c.name[e.getAttribute('data-l')] = e.value.trim(); } else if (k === 'code') c.code = e.value.trim() || c.code; else c[k] = +e.value; }); };
  A.addCls = function () { K.change(function (S) { var l = R.classes(S.school).slice(-1)[0], y = l ? Math.min(8, l.y + 1) : 2, m = l ? l.m : 0; S.school.classes.push({ id: uid('c'), code: 'K' + (S.school.classes.length + 1), y: y, m: m, name: {} }); }); };
  A.delCls = function (b) { K.change(function (S) { S.school.classes = S.school.classes.filter(function (c) { return c.id !== b.getAttribute('data-id'); }); }, { say: tr('removed'), undo: true }); };
  A.preset = function (b) { var k = b.getAttribute('data-k'), p = SETS[k]; K.change(function (S) { var sc = S.school; sc.cutD = p.cutD; sc.cutM = p.cutM; sc.startM = p.startM; S.me.bd = null; sc.classes = p.classes ? p.classes.map(function (c, i) { return { id: k + i, code: c[0], y: c[1], m: c[2], name: { tc: c[3], sc: c[4], fr: c[5], en: c[6] || '' } }; }) : Sample.make(S.day, Date.now()).school.classes; }, { say: tr('setDone'), undo: true }); };

  /* ---------- the hall ---------- */
  function dots(s) { if (s.cap <= 12) { var o = ''; for (var i = 0; i < s.cap; i++) o += '<i class="' + (i < s.taken ? 'on' : '') + '"></i>'; return '<span class="dots">' + o + '</span>'; } return '<span class="fillbar"><i style="width:' + Math.min(100, s.taken / s.cap * 100).toFixed(0) + '%"></i></span>'; }
  V.hall = function () {
    var S = K.S, sc = S.school, f = K.f(), all = R.slots(sc, S.families, S.day, 84), show = all.slice(0, S.view.more ? 30 : 6), dows = [1, 2, 3, 4, 5, 6, 0].map(function (d) { return [d, f.weekdayLong(d)]; });
    return '<h2>' + T('setHallH') + '</h2>' + (show.length ? '<ul class="visits">' + show.map(function (s) { var t = K.type(s.type), has = s.taken > 0; return '<li><div class="vd"><b>' + esc(f.date(s.date, 'short')) + '</b><span>' + esc(f.time(s.time)) + '</span></div><div class="vt"><span>' + esc(K.say(t.name)) + '</span>' + dots(s) + '<small>' + (s.unit === 'family' ? T(s.taken ? 'bookedOne' : 'free') : T('takenOf', { n: s.taken, of: s.cap })) + '</small></div>' + (has ? K.btn(T('who2'), 'seeDay', 'data-day="' + s.date + '" aria-label="' + esc(tr('who2') + ' ' + f.date(s.date)) + '"', 'plain small') : '') + '</li>'; }).join('') + '</ul>' : '<p class="empty">' + T('noTimes2') + '</p>') +
      '<div class="row tight">' + (all.length > show.length ? K.btn(T('moreDays'), 'moreDays', 'id="more-days"', 'plain small') : '') + (S.families.some(function (x) { return x.visit && x.visit.date >= S.day; }) ? K.btn(T('allIcs'), 'allIcs', 'id="all-ics"', 'plain small') : '') + '</div>' +
      '<h3>' + T('timesH') + '</h3><p>' + T('timesP') + '</p><ul class="times">' + sc.times.map(function (t) {
        var i = t.id, d = 'data-change="time" data-id="' + i + '" data-k="'; return '<li><div class="tgrid">' + K.field('tt-' + i, tr('kindWord'), K.select('tt-' + i, sc.types.map(function (x) { return [x.id, K.say(x.name)]; }), t.type, d + 'type"')) + K.field('tr-' + i, tr('repeat'), K.select('tr-' + i, [['week', tr('rep_week')]].concat([1, 2, 3, 4].map(function (n) { return ['m' + n, tr('rep_month', { n: n })]; })).concat([['once', tr('rep_once')]]), t.rep === 'month' ? 'm' + t.nth : t.rep, d + 'rep"')) +
          (t.rep === 'once' ? K.field('td-' + i, tr('dateWord'), K.input('td-' + i, t.date || '', 'type="date" ' + d + 'date"')) : K.field('td-' + i, tr('weekdayWord'), K.select('td-' + i, dows, t.dow, d + 'dow"'))) + K.field('th-' + i, tr('startsAt'), K.input('th-' + i, t.time, 'type="time" ' + d + 'time"')) + K.field('tn-' + i, tr('minsWord'), K.input('tn-' + i, t.mins, 'type="number" min="5" max="480" ' + d + 'mins"')) + (K.type(t.type).unit === 'family' ? '<div class="field"><span class="lab">' + T('placesWord') + '</span><p class="fixed">' + T('oneFam') + '</p></div>' : K.field('tp-' + i, tr('placesWord'), K.input('tp-' + i, t.places, 'type="number" min="1" max="999" ' + d + 'places"'))) + '</div>' + K.btn(T('remove'), 'delTime', 'data-id="' + i + '" aria-label="' + esc(tr('remove') + ' ' + K.say(K.type(t.type).name) + ' ' + t.time) + '"', 'link') + '</li>';
      }).join('') + '</ul><div class="row">' + K.btn(T('addTime'), 'addTime', 'id="add-time"', 'plain') + '</div>' +
      '<div class="blk"><h3>' + T('closedH') + '</h3><p>' + T('closedP') + '</p><ul class="closed">' + sc.closed.map(function (c, i) { return '<li>' + K.field('cf-' + i, tr('from'), K.input('cf-' + i, c.from, 'type="date" data-change="closed" data-i="' + i + '" data-k="from"')) + K.field('cu-' + i, tr('until'), K.input('cu-' + i, c.to, 'type="date" data-change="closed" data-i="' + i + '" data-k="to"')) + K.btn(T('remove'), 'delClosed', 'data-i="' + i + '" aria-label="' + esc(tr('remove') + ' ' + c.from) + '"', 'link') + '</li>'; }).join('') + '</ul>' + K.btn(T('addClosed'), 'addClosed', 'id="add-closed"', 'plain small') + '</div>' +
      '<div class="blk"><div class="pair wide">' + K.field('maxPeople', tr('maxPeople'), K.input('maxPeople', sc.maxPeople, 'type="number" min="1" max="20" data-change="limit"')) + K.field('notice', tr('notice'), K.input('notice', sc.notice, 'type="number" min="0" max="30" data-change="limit"')) + '</div></div>';
  };
  function tidySlot(S) { var ok = K.freeSlots().some(function (s) { return s.key === S.me.slot && s.free; }); if (!ok) { var s = K.freeSlots().filter(function (x) { return x.free > 2; })[0]; S.me.slot = s ? s.key : ''; if (s) S.me.type = s.type; } }
  I.time = function (e) { K.change(function (S) { var t = S.school.times.filter(function (x) { return x.id === e.getAttribute('data-id'); })[0], k = e.getAttribute('data-k'), v = e.value; if (k === 'rep') { t.rep = v === 'week' || v === 'once' ? v : 'month'; if (t.rep === 'month') t.nth = +v.slice(1); if (t.rep === 'once') t.date = t.date || R.add(S.day, 14); else if (t.dow == null) t.dow = 2; } else if (k === 'type') { t.type = v; if (K.type(v).unit === 'family') t.places = 1; else if (t.places < 2) t.places = 8; } else if (k === 'mins') t.mins = clamp(v, 5, 480); else if (k === 'places') t.places = clamp(v, 1, 999); else if (k === 'dow') t.dow = +v; else if (v) t[k] = v; tidySlot(S); }); };
  I.closed = function (e) { K.change(function (S) { var c = S.school.closed[+e.getAttribute('data-i')], k = e.getAttribute('data-k'); if (e.value) c[k] = e.value; if (c.to < c.from) c[k === 'from' ? 'to' : 'from'] = c[k]; tidySlot(S); }); };
  I.limit = function (e) { K.change(function (S) { S.school[e.id] = e.id === 'notice' ? clamp(e.value, 0, 30) : clamp(e.value, 1, 20); while (S.me.ad + S.me.ki > S.school.maxPeople && (S.me.ki || S.me.ad > 1)) { if (S.me.ki) S.me.ki--; else S.me.ad--; } tidySlot(S); }); };
  A.addTime = function () { K.change(function (S) { S.school.times.push({ id: uid('t'), type: 'group', rep: 'week', dow: 1, time: '10:00', mins: 45, places: 8 }); }); };
  A.delTime = function (b) { K.change(function (S) { S.school.times = S.school.times.filter(function (t) { return t.id !== b.getAttribute('data-id'); }); tidySlot(S); }, { say: tr('removed'), undo: true }); };
  A.addClosed = function () { K.change(function (S) { S.school.closed.push({ from: R.add(S.day, 30), to: R.add(S.day, 30) }); tidySlot(S); }); };
  A.delClosed = function (b) { K.change(function (S) { S.school.closed.splice(+b.getAttribute('data-i'), 1); }, { say: tr('removed'), undo: true }); };
  A.seeDay = function (b) { K.S.view.day = b.getAttribute('data-day'); K.S.view.door = 'sheet'; K.go('door', 'panel'); };
  A.allIcs = function () { var S = K.S, by = {}; S.families.forEach(function (f) { if (f.visit && f.visit.date >= S.day && f.step === 'booked') { var k = R.keyOf(f.visit); (by[k] = by[k] || []).push(f); } }); K.download('visits.ics', R.ics(Object.keys(by).map(function (k) { var a = by[k], v = a[0].visit; return { uid: k.replace(/\W/g, ''), date: v.date, time: v.time, mins: v.mins, title: K.say(K.type(v.type).name) + ' (' + a.map(function (f) { return f.child; }).join(', ') + ')', place: K.say(S.school.address), text: a.map(function (f) { return f.child + ' / ' + f.parent + ' / ' + K.f().people(f.ad, f.ki) + ' / ' + tr('in_' + f.lang); }).join('\n') }; }), K.school()), 'text/calendar'); K.toast(tr('icsDone')); };

  /* ---------- the library: answers ---------- */
  var E = null;                                                                 /* the answer being written; nothing changes until Save */
  function state(a, l) { return !a.a[l] || !a.q[l] ? 'none' : a.st[l] === 'ok' ? 'ok' : 'check'; }
  function marks(a) { return '<span class="marks">' + R.LANGS.map(function (l) { var s = state(a, l); return '<span class="mk ' + s + '">' + { en: 'EN', tc: '繁', sc: '简', fr: 'FR' }[l] + '<span class="vh"> ' + T('mk_' + s) + '</span></span>'; }).join('') + '</span>'; }
  V.library = function () {
    var S = K.S, qs = S.questions.slice().sort(function (a, b) { return a.t - b.t; }), only = S.view.only, list = S.answers.filter(function (a) { return !only || R.LANGS.some(function (l) { return state(a, l) !== 'ok'; }); }), n = S.answers.filter(function (a) { return R.LANGS.some(function (l) { return state(a, l) !== 'ok'; }); }).length;
    return '<h2>' + (qs.length ? T('openQH', { n: qs.length }) : T('openQNone')) + '</h2>' + (qs.length ? '<p class="lead">' + T('openQP') + '</p><ul class="qs">' + qs.map(function (q) { var f = K.fam(q.fam), sp = K.f().span(Date.now() - q.t); return '<li><p class="big" lang="' + K.CODES[q.lang] + '">' + esc(q.text) + '</p><p class="small">' + (f ? esc(f.parent) + K.f().join : '') + T('in_' + q.lang) + K.f().join + T('waits', { t: sp[0] + K.f().gap + sp[1] }) + '</p>' + K.btn(T('do_write'), 'write', 'data-id="' + q.id + '" id="w-' + q.id + '"', 'go small') + '</li>'; }).join('') + '</ul>' : '<p class="lead">' + T('openQNoneP') + '</p>') +
      '<h3>' + T('answersH', { n: S.answers.length }) + '</h3><p>' + T('answersP') + '</p><div class="row tight"><button type="button" class="chip" id="only" data-do="only" aria-pressed="' + !!only + '">' + T('onlyCheck', { n: n }) + '</button>' + K.btn(T('addAns'), 'write', 'data-id="" id="add-ans"', 'plain small') + '</div><ul class="answers">' + list.map(function (a) { return '<li><button type="button" data-do="editAns" data-id="' + a.id + '" id="ed-' + a.id + '"><span>' + esc(K.say(a.q, null, a.src)) + '</span>' + marks(a) + '</button></li>'; }).join('') + '</ul>' + (list.length ? '' : '<p class="empty">' + T('allChecked') + '</p>');
  };
  A.only = function () { K.S.view.only = !K.S.view.only; K.draw(); };
  A.write = function (b) { var q = K.S.questions.filter(function (x) { return x.id === b.getAttribute('data-id'); })[0], l = K.S.lang; E = { id: null, qid: q ? q.id : null, asked: q, src: q ? q.lang : l, tab: q ? q.lang : l, q: {}, a: {}, st: {}, keys: '', facts: {}, err: '' }; if (q) E.q[q.lang] = q.text; if (q && q.lang !== l) { E.src = E.tab = l; } K.open(ansSheet); };
  A.editAns = function (b) { var a = K.answer(b.getAttribute('data-id')); E = JSON.parse(JSON.stringify(a)); E.tab = state(a, K.S.lang) === 'none' ? a.src : K.S.lang; E.was = a.q[a.src] + a.a[a.src]; E.err = ''; K.open(ansSheet); };
  function ansSheet() {
    var l = E.tab, isNew = !E.id, src = E.src === l, has = E.q[l] && E.a[l], f = Object.keys(E.facts || {});
    return '<h2>' + T(isNew ? 'newAnsH' : 'editAnsH') + '</h2>' + (E.asked ? '<p class="asked" lang="' + K.CODES[E.asked.lang] + '">“' + esc(E.asked.text) + '”</p>' : '') +
      '<div class="ltabs" role="group" aria-label="' + T('langWord') + '">' + R.LANGS.map(function (x) { var s = E.q[x] && E.a[x] ? (E.st[x] === 'ok' || x === E.src ? 'ok' : 'check') : 'none'; return '<button type="button" id="lt-' + x + '" data-do="ansTab" data-l="' + x + '" aria-pressed="' + (l === x) + '" lang="' + K.CODES[x] + '">' + L10N[x].name + ' <span class="mk ' + s + '">' + T('mk_' + s) + '</span></button>'; }).join('') + '</div>' +
      (l === 'sc' && E.a.tc && !src ? '<p>' + K.btn(T('fromTc'), 'fromTc', 'id="from-tc"', 'plain small') + '</p>' : '') +
      K.field('e-q', tr('qWord'), K.input('e-q', E.q[l] || '', 'data-input="edit" data-k="q" maxlength="300" lang="' + K.CODES[l] + '"')) + K.field('e-a', tr('aWord'), '<textarea id="e-a" rows="5" maxlength="2000" data-input="edit" data-k="a" lang="' + K.CODES[l] + '">' + esc(E.a[l] || '') + '</textarea>', '', f.length ? tr('factsHint', { x: '{' + f[0] + '}' }) : isNew && src ? tr('writeOnce') : '') +
      (src ? '' : '<label class="tick"><input type="checkbox" id="e-ok" data-change="ansOk"' + (E.st[l] === 'ok' ? ' checked' : '') + '><span>' + T('checkedBy') + '</span></label>') +
      (f.length ? '<div class="factset" role="group" aria-labelledby="facts-h"><p id="facts-h"><b>' + T('factsH') + '</b></p>' + f.map(function (k) { return K.field('fa-' + k, K.say((E.factNames || {})[k] || { en: k }), K.input('fa-' + k, E.facts[k], 'data-input="fact" data-k="' + k + '" maxlength="40"')); }).join('') + '</div>' : '') +
      K.field('e-keys', tr('keysWord'), K.input('e-keys', E.keys || '', 'data-input="keys" maxlength="1500"'), '', tr('keysHint')) + (E.err ? '<p class="err" role="alert">' + esc(E.err) + '</p>' : '') +
      '<div class="row">' + K.btn(T('save'), 'saveAns', 'id="save-ans"', 'go') + K.btn(T('cancel'), 'close', '', 'plain') + (isNew ? '' : K.btn(T('delete'), 'delAns', '', 'link')) + '</div>';
  }
  I.edit = function (e) { var k = e.getAttribute('data-k'); E[k][E.tab] = e.value; if (E.tab !== E.src) { E.st[E.tab] = 'check'; var c = $('#e-ok'); if (c) c.checked = false; } };
  I.ansOk = function (e) { E.st[E.tab] = e.checked ? 'ok' : 'check'; };
  I.fact = function (e) { E.facts[e.getAttribute('data-k')] = e.value; };
  I.keys = function (e) { E.keys = e.value; };
  A.ansTab = function (b) { E.tab = b.getAttribute('data-l'); K.draw(); };
  A.fromTc = function () { E.q.sc = Zh.draft(E.q.tc || ''); E.a.sc = Zh.draft(E.a.tc); E.st.sc = 'check'; K.draw(); };
  A.saveAns = function () {
    var filled = R.LANGS.filter(function (l) { return (E.q[l] || '').trim() && (E.a[l] || '').trim(); });
    if (filled.indexOf(E.src) < 0) { var got = R.LANGS.filter(function (l) { return (E.a[l] || '').trim(); })[0]; if (got && E.asked && E.asked.lang === got && !(E.q[got] || '').trim()) E.q[got] = E.asked.text; if (got && (E.q[got] || '').trim()) E.src = got; else { E.tab = E.src; E.err = tr('errAns'); K.draw(); return; } }
    E.st[E.src] = 'ok'; if (E.src === 'tc' && !(E.a.sc || '').trim()) { E.a.sc = Zh.draft(E.a.tc); E.q.sc = E.q.sc || Zh.draft(E.q.tc); E.st.sc = 'check'; }
    if (E.id && E.was !== E.q[E.src] + E.a[E.src]) R.LANGS.forEach(function (l) { if (l !== E.src && E.st[l] === 'ok') { var o = K.answer(E.id); if (o.a[l] === E.a[l] && o.q[l] === E.q[l]) E.st[l] = 'check'; } });
    var q = E.asked, fam = q && K.fam(q.fam), id = E.id || uid('a'), a = { id: id, src: E.src, q: E.q, a: E.a, st: E.st, keys: E.keys, facts: E.facts, factNames: E.factNames, 'short': E['short'] }; if (!a['short']) delete a['short']; if (q && !a.q[q.lang]) a.keys = (a.keys ? a.keys + ', ' : '') + q.text;
    K.close(); K.change(function (S) { if (E.id) S.answers = S.answers.map(function (x) { return x.id === id ? a : x; }); else S.answers.unshift(a); if (q) S.questions = S.questions.filter(function (x) { return x.id !== q.id; }); if (fam) { fam.ans = id; delete fam.sent.answer; } });
    if (fam) A.msg({ getAttribute: function (k) { return k === 'data-id' ? fam.id : 'answer'; } }); K.toast(tr('savedAns'));
  };
  A.delAns = function () { var id = E.id; K.close(); K.change(function (S) { S.answers = S.answers.filter(function (a) { return a.id !== id; }); S.families.forEach(function (f) { if (f.ans === id) delete f.ans; }); }, { say: tr('removed'), undo: true }); };

  /* ---------- the school itself: name, address, what to bring, the way ---------- */
  function multi(k, rows) {
    var S = K.S, o = S.school[k], l = S.view.ml[k] || S.lang;
    return '<div class="blk"><h3>' + T('sd_' + k) + '</h3><div class="ltabs small" role="group" aria-label="' + T('langWord') + '">' + R.LANGS.map(function (x) { return '<button type="button" id="ml-' + k + x + '" data-do="mlTab" data-k="' + k + '" data-l="' + x + '" aria-pressed="' + (l === x) + '" lang="' + K.CODES[x] + '">' + L10N[x].name + '</button>'; }).join('') + '</div>' + (l === 'sc' && o.tc ? '<p>' + K.btn(T('fromTc'), 'mlTc', 'data-k="' + k + '"', 'plain small') + '</p>' : '') + '<label class="vh" for="mt-' + k + '">' + T('sd_' + k) + '</label>' + (rows > 1 ? '<textarea id="mt-' + k + '" rows="' + rows + '" maxlength="900" data-input="ml" data-k="' + k + '" lang="' + K.CODES[l] + '">' + esc(o[l] || '') + '</textarea>' : K.input('mt-' + k, o[l] || '', 'data-input="ml" data-k="' + k + '" maxlength="120" lang="' + K.CODES[l] + '"')) + '</div>';
  }
  K.schoolDetails = function () { return '<h2>' + T('detH') + '</h2><p class="lead">' + T('detP') + '</p>' + multi('name', 1) + multi('address', 2) + multi('way', 4) + multi('bring', 4); };
  A.mlTab = function (b) { K.S.view.ml[b.getAttribute('data-k')] = b.getAttribute('data-l'); K.draw(); };
  A.mlTc = function (b) { var k = b.getAttribute('data-k'); K.change(function (S) { S.school[k].sc = Zh.draft(S.school[k].tc); }, { say: tr('draftDone') }); };
  I.ml = function (e) { var S = K.S, k = e.getAttribute('data-k'), l = S.view.ml[k] || S.lang; S.school[k][l] = e.value; if (k === 'name') { var o = Sample.make(S.day, Date.now()).school.name; if (S.school.sample) { S.school.sample = false; R.LANGS.forEach(function (x) { if (x !== l && S.school.name[x] === o[x]) S.school.name[x] = ''; }); } $('#sign').innerHTML = '<span>' + esc(K.school() || 'OpenDayKit') + '</span>'; } K.keep(); };
})();
;
/* tour.js */
/* tour.js: the tool shows itself in about fifty seconds, using its own buttons on a copy of the sample.
   What the visitor typed before is kept aside and comes back afterwards. */
(function () {
  'use strict';
  var K = window.ODK, $ = K.$, R = window.Rules, run = 0, at = 0, paused = false, still = false, goal = 0 /* the step a still picture is made for */, before = null, spent = 0, home = 'en', LEN = [4200, 5200, 5600, 9400, 5200, 6200, 5200, 6800, 5000];
  function Stop() { } /* thrown to leave a step when the visitor jumps or skips */
  function sleep(ms) {
    var me = run; if (K.fast) return Promise.resolve();
    return new Promise(function (ok, no) { var left = ms, t = performance.now(); (function tick() { if (me !== run) { no(new Stop()); return; } var n = performance.now(), d = Math.min(120, n - t); t = n; if (!paused) { left -= d; spent += d; progress(); } if (left <= 0) ok(); else setTimeout(tick, 40); })(); });
  }
  function progress() { var s = $('.segs'); if (s && s.children[at]) s.children[at].style.setProperty('--p', Math.min(1, spent / LEN[at]).toFixed(3)); }
  function bar() { var b = $('.tbar'); return b ? b.offsetHeight : 160; }
  function show(el, part) {                                                    /* bring a thing into the free space above the caption */
    if (!el) return; var box = el.closest('dialog'), free = window.innerHeight - bar(), r = el.getBoundingClientRect();
    if (box) { box.scrollTo({ top: Math.max(0, box.scrollTop + r.top - box.getBoundingClientRect().top - 60), behavior: K.fast ? 'auto' : 'smooth' }); return; }
    var top = r.height > free - 30 ? r.top - 14 : r.top - (free - r.height) * (part || 0.5); window.scrollTo({ top: Math.max(0, window.scrollY + top), behavior: K.fast ? 'auto' : 'smooth' });
  }
  async function point(q) {
    var el = typeof q === 'string' ? $(q) : q; if (!el) return null; if (K.fast) return el;
    var r = el.getBoundingClientRect(), free = window.innerHeight - bar(); if (r.top < 8 || r.bottom > free - 8) { show(el); await sleep(520); r = el.getBoundingClientRect(); }
    var f = $('.finger'); f.classList.add('on'); f.style.transform = 'translate(' + Math.round(r.left + Math.min(r.width * 0.5, 170)) + 'px,' + Math.round(r.top + r.height * 0.6) + 'px)'; await sleep(640); return el;
  }
  async function tap(q) { var el = await point(q); if (!el) return; if (!K.fast) { $('.finger').classList.add('press'); await sleep(170); } el = typeof q === 'string' ? $(q) : el; if (el) el.click(); if (!K.fast) { await sleep(130); $('.finger').classList.remove('press'); } }
  async function pick(q, v) { var el = await point(q); if (!el) return; if (!K.fast) { $('.finger').classList.add('press'); await sleep(170); } el = $(q); el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); if (!K.fast) { await sleep(130); $('.finger').classList.remove('press'); } }
  async function type(q, text) { var el = await point(q); if (!el) return; var a = Array.from(text); for (var i = 1; i <= a.length; i++) { el = $(q); el.value = a.slice(0, i).join(''); el.dispatchEvent(new Event('input', { bubbles: true })); await sleep(110); } }
  function hide() { var f = $('.finger'); if (f) f.classList.remove('on'); }

  var STEPS = [
    async function () { window.scrollTo(0, 0); var L = ['door', 'library', 'hall', 'class']; for (var i = 0; i < 4; i++) { K.S.room = L[i]; K.draw(); await sleep(i < 3 ? 560 : 2500); } },
    async function () { var o = ['tc', 'fr', 'en', 'sc'].filter(function (l) { return l !== home; }).slice(0, 2); await tap('#to-' + o[0]); if (still && goal === 1) return; await sleep(1050); await tap('#to-' + o[1]); await sleep(1050); await tap('#to-' + home); await sleep(300); hide(); },
    async function () { var y = R.nextStart(K.S.school, K.S.day) - 3; await pick('#bm', '5'); await sleep(300); await pick('#by', String(y)); hide(); show($('.board'), 0.3); await sleep(2600); },
    async function () { K.fast || await point('#to-hall'); K.go('hall'); window.scrollTo(0, 0); show($('#panel h2'), 0.06); await sleep(700); var d = document.querySelectorAll('.day:not(.full) input'); await tap(d[1]); await sleep(450); await tap('#ki-p'); await sleep(500); await tap('#fill'); if (still && goal === 3) { show($('.days'), 0.1); return; } await sleep(500); await tap('#book'); },
    async function () { hide(); window.scrollTo({ top: 0, behavior: K.fast ? 'auto' : 'smooth' }); await sleep(1900); show($('.ticket'), 0.35); await sleep(2700); },
    async function () { K.S.room = 'library'; K.S.view.query = ''; K.draw(); show($('.find'), 0.12); await sleep(500); await type('#query', home === 'tc' ? '校车' : '校車'); hide(); await sleep(1250); $('#query').value = ''; await type('#query', 'navette'); hide(); await sleep(1500); },
    async function () { window.scrollTo({ top: 0, behavior: K.fast ? 'auto' : 'smooth' }); await sleep(300); await tap('#to-school'); hide(); await sleep(1300); show($('.fams'), 0.3); await sleep(2300); },
    async function () { var f = K.waiting().filter(function (x) { return x.lang !== home; }).map(function (x) { return $('#nx-' + x.id); }).filter(function (b) { return b && b.getAttribute('data-tpl'); })[0]; await tap(f || $('.fams .btn')); hide(); await sleep(2500); if (!still) show($('.same')); await sleep(2400); },
    async function () { K.close(); K.S.room = 'door'; K.S.view.door = 'sheet'; var my = K.fam(K.S.me.fam); if (my && my.visit) K.S.view.day = my.visit.date; K.draw(); show($('#panel h2'), 0.08); await sleep(1500); await point('#print'); await sleep(2300); hide(); }
  ];

  function draw() {
    var S = K.tr, box = $('#tourbox'), n = STEPS.length; document.documentElement.style.setProperty('--bar', bar() + 'px');
    box.innerHTML = '<button type="button" class="shield" tabindex="-1" aria-hidden="true"></button><div class="finger"><i></i></div><div class="tbar" role="region"><div class="segs" aria-hidden="true">' + STEPS.map(function (x, i) { return '<i style="--p:' + (i < at ? 1 : 0) + '"></i>'; }).join('') + '</div><p class="cap" aria-live="polite"></p><div class="tctl"><button type="button" class="back"></button>' + (still ? '' : '<button type="button" class="pp"></button>') + '<button type="button" class="nx"></button><button type="button" class="skipit"></button></div></div>';
    $('.shield').onclick = function () { if (!still) toggle(); }; $('.back').onclick = function () { jump(Math.max(0, at - 1)); }; $('.nx').onclick = function () { if (at + 1 >= n) end(); else jump(at + 1); }; $('.skipit').onclick = end; if (!still) $('.pp').onclick = toggle;
    label(); document.documentElement.style.setProperty('--bar', bar() + 'px');
  }
  function label() {
    var x = function (k, v) { return K.in(home, k, v); }; $('.tbar').setAttribute('aria-label', x('tourName')); $('.tbar').lang = K.CODES[home]; $('.cap').textContent = L10N[home].tour[at]; $('.back').textContent = x('tourBack'); $('.back').disabled = at === 0; $('.nx').textContent = x('tourNext'); $('.skipit').textContent = x('tourSkip');
    if ($('.pp')) { $('.pp').innerHTML = paused ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1 L15 8 L3 15 Z" fill="currentColor"/></svg>' + x('tourPlay') : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 1 H6 V15 H2 Z M10 1 H14 V15 H10 Z" fill="currentColor"/></svg>' + x('tourPause'); }
    var s = $('.segs').children; for (var i = 0; i < s.length; i++) s[i].style.setProperty('--p', i < at || (still && i === at) ? 1 : 0);
  }
  function toggle() { paused = !paused; label(); progress(); }
  function clean() {                                                           /* the same start each time, one class away from the answer that will appear */
    if (K.sheet) K.close(); K.reset(home); var S = K.S; S.side = 'family'; S.room = 'class'; S.me.bm = 11; S.me.by -= 1; K.draw();
  }
  async function jump(n) {
    var me = ++run; paused = false; goal = n; K.fast = true; hide(); clean();
    try { for (var i = 0; i < n; i++) await STEPS[i](); } catch (e) { if (!(e instanceof Stop)) throw e; return; }
    if (me !== run) return; at = n; spent = 0; label();
    if (still) { await STEPS[n](); hide(); K.fast = false; return; }
    K.fast = false;
    try { for (; at < STEPS.length; at++) { spent = 0; label(); await sleep(250); await STEPS[at](); await sleep(Math.max(700, LEN[at] - spent)); } if (me === run) end(); } catch (e) { if (!(e instanceof Stop)) throw e; }
  }
  function quiet(on) { ['.top', 'main', '.foot', '#windows'].forEach(function (q) { var e = $(q); if (e) e.inert = on; }); }
  function start() {
    if (K.tour) return; if (K.sheet) K.close(); before = K.S && K.S.touched ? JSON.stringify(K.S) : null; home = K.S.lang; K.tour = true; still = K.calm(); at = 0; paused = false; quiet(true); K.reset(home); K.draw(); draw(); var b = $('.pp') || $('.nx'); b.focus({ preventScroll: true }); jump(0);
  }
  function leave(side) {
    run++; K.fast = false; if (K.sheet) K.close(); K.tour = false; quiet(false); $('#tourbox').innerHTML = ''; if (location.hash === '#tour') try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    if (before) K.S = JSON.parse(before); else K.reset(home); K.S.side = side; K.S.room = side === 'school' ? 'office' : 'class'; K.S.view.query = ''; K.draw(); window.scrollTo(0, 0); var b = $('#to-' + side); if (b) b.focus({ preventScroll: true });
  }
  function end() {
    run++; K.fast = false; hide(); if (K.sheet) K.close(); var x = function (k) { return K.esc(K.in(home, k)); };
    $('#tourbox').innerHTML = '<div class="tend"><div class="tcard" role="dialog" aria-modal="true" aria-labelledby="tend-h" lang="' + K.CODES[home] + '">' + K.pegs(2, 2) + '<h2 id="tend-h" tabindex="-1">' + x('tourEndH') + '</h2><p class="lead">' + x('tourEndP') + '</p><button type="button" class="btn go" id="end-family">' + x('tourEndFamily') + '</button><button type="button" class="btn plain" id="end-school">' + x('tourEndSchool') + '</button><button type="button" class="btn link" id="end-again">' + x('tourAgain') + '</button><a class="btn link" href="index.html#prices">' + x('tourEndHome') + '</a></div></div>';
    $('#end-family').onclick = function () { leave('family'); }; $('#end-school').onclick = function () { leave('school'); }; $('#end-again').onclick = function () { draw(); at = 0; jump(0); }; $('#tend-h').focus({ preventScroll: true });
  }
  document.addEventListener('keydown', function (e) { if (K.tour && e.key === 'Escape') { if ($('.tend')) leave('family'); else end(); } });
  document.addEventListener('visibilitychange', function () { if (K.tour && !still && document.hidden && !paused && $('.tbar')) toggle(); });
  window.Tour = { start: start, end: end, leave: leave, jump: jump, count: STEPS.length, at: function () { return at; }, toggle: toggle };
})();
;