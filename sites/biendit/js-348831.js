/* app.js */
/* BienDit, the French shelf test: the page */
(function () {
  var BD = window.BD, $ = function (id) { return document.getElementById(id); }, add = BD.add, esc = BD.esc;
  var A = BD.ui = { lang: BD.pickLang(), src: 'robot', tab: 'mark', no: 0, all: false, view: 'good', mine: BD.load('text') || '', ticks: BD.load('ticks') || {} };
  /* typed quotes become printed ones in the English and Chinese texts */
  function curl(o) { Object.keys(o).forEach(function (k) { if (typeof o[k] === 'string') o[k] = o[k].replace(/"([^"]*)"/g, '“$1”'); else if (o[k] && typeof o[k] === 'object') curl(o[k]); }); }
  curl(BD.app); curl(BD.checklist);
  /* and the French texts get the spaces the tool itself asks for */
  Object.keys(BD.app.fr).forEach(function (k) { var v = BD.app.fr[k]; BD.app.fr[k] = typeof v === 'string' ? BD.bind(v) : function (a, b) { return BD.bind(v(a, b)); }; });
  BD.checklist.forEach(function (c) { c.fr = c.fr.map(BD.bind); c.look = BD.bind(c.look); }); BD.samples.forEach(function (s) { curl(s.why); });
  function t() { return BD.app[A.lang]; }
  A.t = t;
  function sample() { return BD.samples.filter(function (s) { return s.id === A.src; })[0] || null; }
  A.sample = sample;
  function wide() { return window.innerWidth >= 1000; }
  function smooth() { return BD.still() ? 'auto' : 'smooth'; }

  /* ---------- the four parts ---------- */
  var copy = A.copy = new BD.Copy($('copy'), { pick: function (n) { A.pick(n.no, true); } });
  var bad = A.badCopy = new BD.Copy($('bad'), { instant: true, single: true }), good = A.goodCopy = new BD.Copy($('good'), { single: true, pick: function (n) { why(n.no, true); } });

  /* writes French, or a mix, safely; French words are marked as French for screen readers */
  function fr(s) { return '<span lang="fr" translate="no">' + esc(s) + '</span>'; }
  function clip(s, n) { s = s.replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s\S*$/, '') + ' …' : s; }
  function found(n) {                       /* what the visitor wrote, with a little context for very small marks */
    var tx = A.res.text, seen = {}, out = [];
    n.hits.forEach(function (h) {
      var a = h.a, b = h.b; if (n.rule.pen === 'bar') { out = [clip(tx.slice(a, b), 70)]; return; }
      if (b - a < 4) { while (a > 0 && /[\p{L}\d'’.,*~]/u.test(tx[a - 1]) && h.a - a < 14) a--; while (b < tx.length && /[\p{L}\d'’.,%€*]/u.test(tx[b]) && b - h.b < 14) b++; }
      var s = tx.slice(a, b).replace(/\s+/g, ' ').trim(); if (s && !seen[s]) { seen[s] = 1; out.push(s); }
    });
    return out;
  }
  function advice(n) {                      /* what to write instead */
    var s = [], seen = {}; n.hits.forEach(function (h) { if (h.say && !seen[h.say]) { seen[h.say] = 1; s.push(h.say); } });
    if (n.rule.id === 'title-case') return s.slice(0, 1);
    if (!s.length && n.rule.auto) { var f = found(n)[0], c = f ? BD.correct(f).text : ''; if (c && c !== f) return [c]; return [n.rule.ex[1]]; }
    if (n.rule.pen === 'strike' && !s.length) return null;
    if (!s.length || s[0] === '') return n.rule.pen === 'strike' ? null : [];
    return s;
  }
  A.found = found; A.advice = advice;
  function noteHTML(n) {
    var f = found(n), w = advice(n), T = t(), x = f.slice(0, 2).map(fr).join(A.lang === 'zh' ? '、' : ', ') + (f.length > 2 ? ' …' : '');
    return '<span class="n-top"><b class="n-no">' + n.no + '</b><span class="n-found">' + x + '</span>' + (n.hits.length > 1 ? '<span class="n-x">' + T.times(n.hits.length) + '</span>' : '') + '</span>' +
      (w === null ? '<span class="n-say del">' + esc(T.del) + '</span>' : w.length ? '<span class="n-say"><i>' + esc(T.write) + '</i> ' + w.slice(0, 2).map(function (s) { return fr(clip(s, 96)); }).join(' / ') + '</span>' : '') +
      '<span class="n-why">' + esc(n.rule[A.lang]) + '</span>';
  }

  A.run = function () {                     /* marks the current text and fills every part */
    var s = sample(); A.text = s ? s.bad : A.mine; A.res = BD.analyse(A.text); A.no = 0; A.all = false;
    A.fix = BD.correct(A.text, $('caps').checked);
    paint();
  };
  function paint() { strings(); chips(); marked(); fixed(); native(); list(); panels(); }

  function strings() {
    var T = t(), d = document.documentElement; d.lang = A.lang === 'zh' ? 'zh-Hans' : A.lang; document.title = T.title;
    Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (e) { var v = T[e.dataset.t]; if (typeof v === 'string') e.textContent = v; });
    Array.prototype.forEach.call(document.querySelectorAll('#langs button'), function (b) { b.setAttribute('aria-pressed', b.dataset.lang === A.lang); });
    $('langs').setAttribute('aria-label', T.langs); $('pick').setAttribute('aria-label', T.pick); $('text').placeholder = T.ph; $('rules-s').textContent = T.rulesAll(BD.rules.length);
    $('mail').href = BD.mailto(T.subj, T.body(BD.markText(A.res.mark), A.res.notes.length)); if ($('allrules').open) rules();
  }
  function chips() {
    var p = $('pick'), T = t(); p.textContent = '';
    BD.samples.concat([{ id: 'mine', name: null }]).forEach(function (s) {
      var b = add(p, 'button', s.id === 'mine' ? 'chip own' : 'chip'); b.type = 'button'; b.textContent = s.name ? s.name[A.lang] : T.mine; b.dataset.id = s.id; b.setAttribute('aria-pressed', A.src === s.id);
      b.onclick = function () { A.open(s.id, true); };
    });
  }
  A.open = function (id, focus) {
    A.src = id; dock(0);
    if (id === 'mine') { A.edit = !A.mine.trim() || BD.analyse(A.mine).words === 0; if (A.tab !== 'mark') A.tab = 'mark'; } else A.edit = false;
    A.run(); if (id === 'mine' && focus && A.edit) { $('text').focus(); }
  };

  function marked() {
    var T = t(), r = A.res, own = A.src === 'mine', blank = own && A.edit;
    $('form').hidden = !blank; $('copy').hidden = $('head').hidden = $('side').hidden = $('tag').hidden = blank; $('foot-row').hidden = blank || !own; document.querySelector('#p-mark .below').hidden = blank; $('sheet').classList.toggle('typing', blank); $('sheet').parentNode.classList.toggle('solo', blank);
    if (blank) { $('text').value = A.mine; $('warn').hidden = true; return; }
    var w = r.kind !== 'french' ? T[r.kind] : r.cut ? T.cut : ''; if (r.kind === 'french' || !w) w = r.cut ? T.cut : ''; $('warn').hidden = !w; $('warn').textContent = w;
    BD.drawMark($('mark'), r.mark); $('mark').setAttribute('aria-label', BD.markText(r.mark) + ' / 20'); requestAnimationFrame(function () { requestAnimationFrame(function () { $('mark').querySelector('.st').classList.add('on'); }); });
    $('com-fr').textContent = r.comment.fr; $('com').textContent = A.lang === 'fr' ? '' : r.comment[A.lang];
    copy.body.setAttribute('aria-label', T.tMark + '. ' + T.tap); BD.snap($('head')); if (w) BD.snap($('warn')); copy.show(r);
    $('tag').innerHTML = own ? '' : '<span class="tag">' + esc(T.sample) + '</span> ' + esc(T.sampleNote); $('tag').hidden = own; BD.snap($('tag'));
    $('count').textContent = r.notes.length ? T.notes(r.notes.length, r.marks) : T.none; $('hint').textContent = r.notes.length ? T.tap : r.noFrench ? w : T.noneText;
    notes(); families();
  }
  function notes() {
    var o = $('notes'), r = A.res, lim = wide() || A.all ? 1e9 : 5; o.textContent = '';
    r.notes.forEach(function (n, i) { if (i >= lim) return; var li = add(o, 'li'), b = add(li, 'button', 'note'); b.type = 'button'; b.dataset.no = n.no; b.innerHTML = noteHTML(n); b.setAttribute('aria-pressed', A.no === n.no); b.onclick = function () { A.pick(n.no, false); }; });
    $('more').hidden = r.notes.length <= lim; $('more').textContent = t().all(r.notes.length);
  }
  function families() {
    var T = t(), r = A.res, h = '<thead><tr><th scope="col">' + esc(T.famCol) + '</th><th scope="col">' + esc(T.famN) + '</th></tr></thead><tbody>';
    BD.families.forEach(function (f) { var k = r.by[f.id].marks; h += '<tr><th scope="row">' + esc(f[A.lang]) + '</th><td><span class="tally" data-k="' + k + '"></span><b>' + k + '</b></td></tr>'; });
    $('fam').innerHTML = h + '</tbody>';
    Array.prototype.forEach.call(document.querySelectorAll('.tally'), function (e) {        /* counted with little sticks, five by five */
      var k = Math.min(20, +e.dataset.k), s = BD.pen.svg('svg', { width: Math.ceil(k / 5) * 34 + 2, height: 22, 'aria-hidden': 'true' }), i;
      for (i = 0; i < k; i++) { var g = Math.floor(i / 5) * 34 + 3, j = i % 5; s.appendChild(BD.pen.svg('path', { d: j < 4 ? 'M ' + (g + j * 6 + 1.5) + ' 3 L ' + (g + j * 6 + (i % 2)) + ' 19' : 'M ' + (g - 2.5) + ' 15 L ' + (g + 22) + ' 6', 'class': 'stick' })); }
      e.appendChild(s);
    });
  }

  /* choosing a note: from the text (red mark) or from the list */
  A.pick = function (no, fromText) {
    A.no = no; var at = copy.select(no), li, n = A.res.notes[no - 1];
    Array.prototype.forEach.call(document.querySelectorAll('#notes .note'), function (b) { var on = +b.dataset.no === no; b.setAttribute('aria-pressed', on); if (on) li = b; });
    if (wide()) {
      if (fromText && li) { var box = $('notes'), y = li.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 40; box.scrollTo({ top: y, behavior: smooth() }); }
      if (!fromText && at && (at.y < 120 || at.y > innerHeight - 100)) window.scrollBy({ top: at.y - innerHeight * 0.4, behavior: smooth() });
      dock(0);
    } else { dock(no); if (at && (at.y < 110 || at.y > innerHeight - $('dock').offsetHeight - 40)) window.scrollBy({ top: at.y - (innerHeight - $('dock').offsetHeight) * 0.55, behavior: smooth() }); }
    return n;
  };
  function dock(no) {
    var d = $('dock'), T = t(), k = A.res ? A.res.notes.length : 0; if (!no) { d.hidden = true; document.body.classList.remove('docked'); return; }
    var n = A.res.notes[no - 1], f = BD.family[n.rule.fam];
    d.innerHTML = '<div class="d-in"><p class="d-fam">' + esc(f[A.lang]) + '<button type="button" class="d-x" data-d="x" aria-label="' + esc(T.close) + '"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M 4 4 L 16 16 M 16 4 L 4 16"/></svg></button></p><div class="note big">' + noteHTML(n) + '</div><div class="d-nav"><button type="button" data-d="-1" class="btn line">' + esc(T.prev) + '</button><span>' + no + ' / ' + k + '</span><button type="button" data-d="1" class="btn">' + esc(T.next) + '</button></div></div>';
    d.hidden = false; document.body.classList.add('docked');
  }
  A.dock = dock;
  $('dock').addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; if (b.dataset.d === 'x') { dock(0); copy.select(0); A.no = 0; copy.body.focus({ preventScroll: true }); return; } var k = A.res.notes.length, d = +b.dataset.d; A.pick((A.no - 1 + d + k) % k + 1, false); var q = $('dock').querySelector('[data-d="' + d + '"]'); if (q) q.focus({ preventScroll: true }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('dock').hidden && !BD.tourOn) { dock(0); copy.select(0); A.no = 0; } });

  /* ---------- safe fixes ---------- */
  function fixed() {
    var T = t(), f = A.fix, box = $('fixed'), n = 0; box.textContent = '';
    BD.diff(A.res.text, f.text).forEach(function (p) { if (p.c && p.t.trim()) { var m = add(box, 'mark'); m.textContent = p.t; } else box.appendChild(document.createTextNode(p.t)); });
    var ids = Object.keys(f.done).sort(function (a, b) { return f.done[b] - f.done[a]; }), ul = $('fix-list'); ul.textContent = '';
    ids.forEach(function (id) { n += f.done[id]; });
    ids.slice(0, 6).forEach(function (id) { var r = BD.rules.filter(function (x) { return x.id === id; })[0], li = add(ul, 'li'); li.innerHTML = '<b>' + f.done[id] + '</b><span class="ex">' + fr(clip(r.ex[0], 34)) + ' <svg viewBox="0 0 22 10" width="22" height="10" aria-hidden="true"><path d="M 1 5 L 20 5 M 15 1 L 20 5 L 15 9"/></svg> ' + fr(clip(r.ex[1], 34)) + '</span>'; });
    $('fix-n').textContent = n ? T.fixDone(n) : T.fixNone; $('fix-left').textContent = T.left(BD.analyse(f.text).notes.length);
    $('copy-s').textContent = '';
  }

  /* ---------- rewritten by a native ---------- */
  A.natSample = function () { return sample() || BD.samples[0]; };
  function goodRes(s) {
    var r = { text: s.good, notes: [], title: null }; s.why.forEach(function (w, i) { var a = s.good.indexOf(w.at); r.notes.push({ no: i + 1, rule: { id: 'bien', fam: 'ton', pts: 1, pen: 'under', m: t().bien }, hits: [{ a: a, b: a + w.at.length }] }); });
    r.notes.sort(function (a, b) { return a.hits[0].a - b.hits[0].a; }); return r;
  }
  function native() {
    var T = t(), s = A.natSample(), o = $('whys'), rb = BD.analyse(s.bad), rg = BD.analyse(s.good);
    $('nat-p').textContent = sample() ? T.natP : T.natMine; $('nat-m').textContent = T.natMark(BD.markText(rb.mark), BD.markText(rg.mark));
    bad.show(rb); good.show(goodRes(s)); good.body.setAttribute('aria-label', T.native);
    o.textContent = ''; s.why.forEach(function (w, i) { var li = add(o, 'li'), b = add(li, 'button', 'note'); b.type = 'button'; b.dataset.no = i + 1; b.innerHTML = '<span class="n-top"><b class="n-no">' + (i + 1) + '</b><span class="n-found">' + fr(w.at) + '</span></span><span class="n-why">' + esc(w[A.lang]) + '</span>'; b.onclick = function () { why(i + 1, false); }; });
    view(A.view);
  }
  function why(no, fromText) {
    var at = good.select(no); Array.prototype.forEach.call(document.querySelectorAll('#whys .note'), function (b) { var on = +b.dataset.no === no; b.setAttribute('aria-pressed', on); if (on && fromText) b.scrollIntoView({ block: 'center', behavior: smooth() }); });
    if (!fromText) { if (A.view !== 'good') view('good', true); if (at && !wide()) setTimeout(function () { at = good.select(no); if (at && (at.y < 100 || at.y > innerHeight - 60)) window.scrollBy({ top: at.y - innerHeight * 0.45, behavior: smooth() }); }, 60); }
  }
  A.why = why;
  function view(v, turn) {
    var b = $('book'); A.view = v; b.dataset.v = v; Array.prototype.forEach.call(document.querySelectorAll('#flip button'), function (x) { x.setAttribute('aria-pressed', x.dataset.v === v); });
    b.classList.remove('turn'); bad.layout(); good.layout();                 /* measured flat, before the page turns */
    if (turn && !BD.still() && !wide()) { void b.offsetWidth; b.classList.add('turn'); }
  }
  A.view_ = view;
  $('book').addEventListener('animationend', function () { this.classList.remove('turn'); });
  $('flip').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) view(b.dataset.v, true); });

  /* ---------- checklist ---------- */
  function list() {
    var T = t(), u = $('checks'); u.textContent = '';
    BD.checklist.forEach(function (c) {
      var li = add(u, 'li'), l = add(li, 'label', 'check'), i = add(l, 'input'); i.type = 'checkbox'; i.checked = !!A.ticks[c.id];
      var b = add(l, 'span', 'box'); b.innerHTML = '<svg viewBox="0 0 34 30" aria-hidden="true"><path class="sq" d="M 4 6 H 24 V 26 H 4 Z"/><path class="tk" pathLength="1" d="' + BD.pen.check(7, 15, 20) + '"/></svg>';
      var x = add(l, 'span', 'c-t'); x.innerHTML = '<b>' + esc(c[A.lang][0]) + '</b><span>' + esc(c[A.lang][1]) + '</span><span class="c-look"><i>' + esc(T.look) + '</i> ' + fr(c.look) + '</span><span class="c-law">' + esc(c.law ? T.law : T.habit) + '</span>';
      i.onchange = function () { if (i.checked) A.ticks[c.id] = 1; else delete A.ticks[c.id]; if (!BD.tourOn) BD.save('ticks', A.ticks); count(); };
    });
    count();
  }
  function count() { $('list-n').textContent = t().listN(Object.keys(A.ticks).length, BD.checklist.length); }

  /* ---------- tabs ---------- */
  var TABS = ['mark', 'fix', 'native', 'list'];
  function panels() { TABS.forEach(function (k) { var on = A.tab === k, b = $('tab-' + k); $('p-' + k).hidden = !on; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); document.body.dataset.tab = A.tab; }
  A.go = function (k) { A.tab = k; dock(0); panels(); if (k === 'mark') copy.layout(); if (k === 'native') { bad.layout(); good.layout(); } };
  $('tabs').addEventListener('click', function (e) { var b = e.target.closest('[role=tab]'); if (b) { A.go(b.id.slice(4)); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: smooth() }); } });
  $('tabs').addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); A.go(TABS[(TABS.indexOf(A.tab) + d + 4) % 4]); $('tab-' + A.tab).focus(); });

  /* ---------- buttons ---------- */
  function top() { var y = $('tabs').getBoundingClientRect().top + scrollY - 66; window.scrollTo({ top: y, behavior: smooth() }); }
  $('form').addEventListener('submit', function (e) { e.preventDefault(); A.mine = $('text').value; if (!A.mine.trim()) { $('warn').hidden = false; $('warn').textContent = t().empty; $('text').focus(); return; } BD.save('text', A.mine.slice(0, BD.MAX)); A.edit = false; A.run(); top(); $('count').focus({ preventScroll: true }); });
  $('edit').onclick = function () { A.edit = true; marked(); $('text').focus(); };
  $('more').onclick = function () { A.all = true; notes(); };
  $('caps').onchange = function () { A.fix = BD.correct(A.text, this.checked); fixed(); };
  $('langs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; A.lang = b.dataset.lang; BD.save('lang', A.lang); var no = A.no, dk = !$('dock').hidden; paint(); if (no) { A.no = no; copy.select(no); if (dk) dock(no); } });
  $('addr').onclick = function () { BD.copyText(BD.address(), function (ok) { $('addr-s').textContent = ok ? t().addrOk : BD.address(); }); };
  $('copy-t').onclick = function () { BD.copyText(A.fix.text, function (ok) { $('copy-s').textContent = ok ? t().copied : t().copyFail; }); };
  function file(name, text, type) { var u = URL.createObjectURL(new Blob([text], { type: type })), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 2000); }
  $('txt').onclick = function () { file('biendit-' + A.src + '-corrected.txt', '\uFEFF' + A.fix.text.replace(/\n/g, '\r\n'), 'text/plain;charset=utf-8'); };
  A.csvRows = function () {
    var rows = [['No.', 'Family', 'Found', 'Times', 'Write instead', 'Why (English)', '原因（中文）', 'Pourquoi (français)']];
    A.res.notes.forEach(function (n) { var w = advice(n); rows.push([n.no, BD.family[n.rule.fam].en, found(n).join(' | '), n.hits.length, w === null ? 'Delete it' : w.join(' | '), n.rule.en, n.rule.zh, n.rule.fr]); });
    return rows;
  };
  $('csv').onclick = function () { file('biendit-' + A.src + '-notes.csv', BD.csv(A.csvRows()), 'text/csv;charset=utf-8'); };
  $('clear').onclick = function () { ['text', 'ticks', 'lang'].forEach(function (k) { BD.save(k, null); }); A.mine = ''; A.ticks = {}; $('text').value = ''; A.tab = 'mark'; A.open('robot'); $('clear-s').textContent = t().cleared; };

  /* ---------- every rule ---------- */
  function rules() {
    var o = $('rules'); o.textContent = '';
    BD.families.forEach(function (f) {
      var s = add(o, 'section'), h = add(s, 'h3'), d = add(s, 'dl'); h.textContent = f[A.lang];
      BD.rules.forEach(function (r) { if (r.fam !== f.id) return; var w = add(d, 'div'); w.innerHTML = '<dt>' + fr(clip(r.ex[0], 60)) + ' <svg viewBox="0 0 22 10" width="22" height="10" aria-hidden="true"><path d="M 1 5 L 20 5 M 15 1 L 20 5 L 15 9"/></svg> ' + fr(clip(r.ex[1], 60)) + '</dt><dd>' + esc(r[A.lang]) + '</dd>'; });
    });
  }
  $('allrules').addEventListener('toggle', function () { if (this.open) rules(); });

  var last = wide(); window.addEventListener('resize', function () { if (wide() !== last) { last = wide(); notes(); if (last) dock(0); } });
  function start() {
    var h = location.hash.slice(1); if (h === 'mine' || (A.mine && h !== 'tour')) { A.src = 'mine'; A.edit = !A.mine; }
    if (BD.samples.some(function (s) { return s.id === h; })) A.src = h;
    if (h === 'checklist') A.tab = 'list'; if (h === 'native') A.tab = 'native'; if (h === 'fix') A.tab = 'fix';
    A.run(); if (h === 'mine' && A.edit) $('text').focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (h === 'tour') BD.tour && BD.tour(); else if (/^(mine|native|checklist|fix)$/.test(h)) { if (h === 'mine') A.open('mine', true); else A.go(h === 'checklist' ? 'list' : h); } });
  start();
})();
;
/* report.js */
/* BienDit, the printed pages: marked report and checklist. Built just before printing. */
(function () {
  var BD = window.BD, A = BD.ui, esc = BD.esc, $ = function (id) { return document.getElementById(id); }, mode = null;
  function when() { var d = new Date(); try { return d.toLocaleDateString(A.lang === 'zh' ? 'zh-CN' : A.lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d.toISOString().slice(0, 10); } }
  function text() {                          /* the text with red lines under the marks and the number of each note */
    var r = A.res, ev = {}, cover = new Uint8Array(r.text.length + 1), out = '', on = false, i;
    r.notes.forEach(function (n) { n.hits.forEach(function (h, k) { for (var j = h.a; j < h.b; j++) cover[j] = 1; var e = h.b; while (e < r.text.length && /\p{L}/u.test(r.text[e])) e++; if (k < 2) (ev[e] = ev[e] || []).push(n.no); }); });
    for (i = 0; i <= r.text.length; i++) {
      if (on && (!cover[i] || ev[i])) { out += '</u>'; on = false; } if (ev[i]) out += '<sup>' + ev[i].join(' ') + '</sup>';
      if (i === r.text.length) break; if (cover[i] && !on) { out += '<u>'; on = true; } out += esc(r.text[i]);
    }
    return out;
  }
  function head(title) { return '<header><b class="r-logo">BienDit</b><span>' + esc(title) + '</span><span>' + esc(when()) + '</span></header>'; }
  function checks() { var T = A.t(); return '<h2>' + esc(T.listH) + '</h2><p>' + esc(T.listP) + '</p><p><b>' + esc(T.listN(Object.keys(A.ticks).length, BD.checklist.length)) + '</b></p><table class="r-list"><tbody>' + BD.checklist.map(function (c) { return '<tr><td class="r-box">' + (A.ticks[c.id] ? '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M 3 3 H 21 V 21 H 3 Z"/><path class="r-tk" d="M 6 12 L 11 18 L 22 2"/></svg>' : '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M 3 3 H 21 V 21 H 3 Z"/></svg>') + '</td><td><b>' + esc(c[A.lang][0]) + '</b><br>' + esc(c[A.lang][1]) + '</td><td lang="fr">' + esc(c.look) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  BD.report = function (kind) {
    var T = A.t(), r = A.res, h = '';
    if (kind === 'list') h = head(T.tList) + checks();
    else {
      h = head(T.rep) + '<div class="r-mark"><b>' + BD.markText(r.mark) + '<small>/20</small></b><div><p class="r-fr" lang="fr">' + esc(r.comment.fr) + '</p>' + (A.lang === 'fr' ? '' : '<p>' + esc(r.comment[A.lang]) + '</p>') + '<p>' + esc(r.notes.length ? T.notes(r.notes.length, r.marks) : T.none) + '</p></div></div>' +
        '<p class="r-small">' + esc(T.outof) + '</p><h2>' + esc(T.repText) + '</h2>' + (A.src === 'mine' ? '' : '<p class="r-small"><b>' + esc(T.sample) + '</b> ' + esc(T.sampleNote) + '</p>') + '<div class="r-text" lang="fr">' + text() + '</div>' +
        '<h2>' + esc(T.fam) + '</h2><table class="r-fam"><tbody>' + BD.families.map(function (f) { return '<tr><td>' + esc(f[A.lang]) + '</td><td>' + r.by[f.id].marks + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<h2>' + esc(T.repNotes) + '</h2><table class="r-notes"><thead><tr><th>' + esc(T.no) + '</th><th>' + esc(T.found) + '</th><th>' + esc(T.write) + '</th><th>' + esc(T.why) + '</th></tr></thead><tbody>' +
        r.notes.map(function (n) { var w = A.advice(n); return '<tr><td>' + n.no + '</td><td lang="fr">' + esc(A.found(n).slice(0, 3).join(' | ')) + '</td><td lang="fr">' + (w === null ? '<span lang="' + A.lang + '">' + esc(T.del) + '</span>' : esc(w.slice(0, 2).join(' / '))) + '</td><td>' + esc(n.rule[A.lang]) + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<h2>' + esc(T.repFix) + '</h2><div class="r-text fix" lang="fr">' + esc(A.fix.text) + '</div>' + (Object.keys(A.ticks).length ? checks() : '');
    }
    $('report').innerHTML = h + '<p class="r-small">' + esc(kind === 'list' ? T.privacy : T.repBy) + '</p>';
  };
  function print(kind) { mode = kind; BD.report(kind); window.print(); mode = null; }
  $('pdf').onclick = function () { print('mark'); }; $('list-pdf').onclick = function () { print('list'); };
  window.addEventListener('beforeprint', function () { if (!mode) BD.report(A.tab === 'list' ? 'list' : 'mark'); });
})();
;
/* tour.js */
/* BienDit, the tour: the tool plays itself for about 55 seconds. One clock drives everything,
   so it can be paused, moved forward, or shown as still screens when motion is reduced. */
(function () {
  var BD = window.BD, A = BD.ui, $ = function (id) { return document.getElementById(id); }, add = BD.add;
  var CAP = {
    en: { s: ['Here is a French product page, written by a machine.', 'The red pen marks what a French shopper would notice.', 'Tap a mark: what is wrong, why, and what to write.', 'A mark out of 20, as at school in France. 10 is a pass.', 'Spaces, numbers and accents are corrected for you.', 'The rest needs a person. Same product, written by a native.', 'And a checklist of what French shoppers expect to find.'],
      pause: 'Pause', play: 'Play', next: 'Next', back: 'Back', skip: 'Skip the tour', turn: 'Your turn', turnP: 'Paste the French text of one of your pages. It stays in your browser.', b1: 'Mark my own text', b2: 'Look at the sample again', name: 'Tour' },
    zh: { s: ['这是一个法语商品页，由机器翻译写成。', '红笔标出法国顾客会注意到的问题。', '点一下标记：哪里不对、为什么、该怎么写。', '像法国学校一样，满分 20 分，10 分及格。', '空格、数字和重音符号，已自动改好。', '其余的需要人来写。同一件商品，由母语者改写。', '还有一份清单：法国顾客希望在店里看到什么。'],
      pause: '暂停', play: '播放', next: '下一步', back: '上一步', skip: '跳过演示', turn: '轮到您了', turnP: '贴入您自己的一个法语商品页。文字只留在您的浏览器里。', b1: '批改我的文字', b2: '再看一遍示例', name: '演示' },
    fr: { s: ['Voici une fiche produit en français, écrite par une machine.', 'Le stylo rouge marque ce qu’un client français remarquerait.', 'Touchez une marque : l’erreur, la raison, et quoi écrire.', 'Une note sur 20, comme à l’école. La moyenne est à 10.', 'Espaces, nombres et accents sont corrigés pour vous.', 'Le reste demande une personne. Le même produit, réécrit.', 'Et une liste de ce qu’un client s’attend à trouver.'],
      pause: 'Pause', play: 'Lecture', next: 'Suivant', back: 'Retour', skip: 'Passer la visite', turn: 'À vous', turnP: 'Collez le texte français d’une de vos fiches. Il reste dans votre navigateur.', b1: 'Corriger mon texte', b2: 'Revoir l’exemple', name: 'Visite' }
  };
  var LEN = [5500, 15500, 9500, 6500, 7500, 9500, 5500];
  var T = null;
  function ease(p) { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }
  function part(p, a, b) { return Math.max(0, Math.min(1, (p - a) / (b - a))); }
  function docY(el) { return el.getBoundingClientRect().top + scrollY; }
  function wide() { return innerWidth >= 1000; }
  function head() { return wide() ? 0 : $('tour-bar').offsetHeight; }
  function free() { return innerHeight - (wide() ? 190 : head()); }                    /* height left for the page itself */
  function scroll(y) { window.scrollTo(0, Math.max(0, y)); }

  function pen() {
    var s = BD.pen.svg('svg', { viewBox: '0 0 120 120', 'class': 'the-pen', 'aria-hidden': 'true' });
    [['M 0 120 L 9 100 L 20 111 Z', '#f3e3c8'], ['M 0 120 L 3.4 112.4 L 7.6 116.6 Z', '#cb1433'], ['M 9 100 L 92 17 L 103 28 L 20 111 Z', '#d81e3e'], ['M 9 100 L 92 17 L 96 21 L 13 104 Z', '#f0607a'], ['M 80 29 L 92 17 L 103 28 L 91 40 Z', '#fdfdff'], ['M 92 17 C 98 9 111 22 103 28 Z', '#a80f2a'], ['M 95 24 L 72 59 L 68 57 L 91 21 Z', '#c9cfe0']].forEach(function (x) { s.appendChild(BD.pen.svg('path', { d: x[0], fill: x[1] })); });
    return s;
  }

  var STEP = [
    { /* the text arrives */
      enter: function () { A.go('mark'); A.copy.manual = true; A.copy.seek(0); A.copy.select(0); A.dock(0); document.body.classList.add('t-early'); T.y = docY($('copy')) - head() - (wide() ? 90 : 46); },
      run: function (p) { scroll(T.y); var q = ease(part(p, 0.06, 0.62)); A.copy.body.style.clipPath = q < 1 ? 'inset(-10px 0 ' + (100 - q * 100) + '% 0)' : ''; }
    },
    { /* the pen marks it */
      enter: function () { A.copy.body.style.clipPath = ''; A.copy.manual = true; T.y = docY($('copy')) - head() - (wide() ? 90 : 46); T.pen.style.display = ''; },
      run: function (p) {
        var c = A.copy, q = part(p, 0.02, 0.985), tip, base = docY(c.el), want, at = q * c.total, i, a, b;
        tip = c.seek(q); if (tip) T.tip = tip; if (T.tip) T.pen.style.transform = 'translate(' + (T.tip.x).toFixed(1) + 'px,' + T.tip.y.toFixed(1) + 'px)';
        for (i = 0; i < c.lines.length - 1 && c.lines[i + 1].items[0].t0 <= at; i++); a = c.lines[i]; b = c.lines[Math.min(i + 1, c.lines.length - 1)];
        if (a) { var t0 = a.items[0].t0, t1 = b === a ? c.total : b.items[0].t0; want = base + a.y + (b.y - a.y) * part(at, t0, t1); scroll(Math.max(T.y, want - head() - free() * 0.52)); }
        T.pen.style.opacity = q >= 1 ? 0 : 1;
      },
      leave: function () { A.copy.seek(1); T.pen.style.display = 'none'; }
    },
    { /* one mark, then another */
      enter: function () {
        A.copy.manual = true; A.copy.seek(1); T.y0 = scrollY; T.no = 0;
        T.ids = ['pet-hair', 'vadrouille'].map(function (id) { return A.res.notes.filter(function (n) { return n.rule.id === id; })[0]; });
      },
      run: function (p) {
        var k = p < 0.52 ? 0 : 1, n = T.ids[k], h = A.copy.hits.filter(function (x) { return x.n === n; })[0], base = docY($('copy')), y = base + h.y - head() - (wide() ? 320 : free() * 0.2);
        scroll(k ? y : T.y0 + (y - T.y0) * ease(part(p, 0, 0.13)));
        var q = k ? part(p, 0.52, 0.6) : part(p, 0.13, 0.21); T.tap.style.display = q > 0 && q < 1 ? '' : 'none'; T.tap.style.left = h.x + h.w * 0.4 + 'px'; T.tap.style.top = h.y + h.h / 2 + 'px'; T.tap.style.transform = 'scale(' + (1.5 - q * 0.8) + ')'; T.tap.style.opacity = 1 - q * 0.4;
        var no = (k ? p > 0.57 : p > 0.18) ? n.no : k ? T.ids[0].no : 0; if (no !== T.no) { T.no = no; A.no = no; show(no); }
      },
      leave: function () { T.tap.style.display = 'none'; show(0); A.no = 0; }
    },
    { /* the mark */
      enter: function () { A.copy.manual = true; A.copy.seek(1); document.body.classList.remove('t-early'); T.y0 = scrollY; T.ring = $('mark').querySelector('.st'); T.ring.style.transition = 'none'; },
      run: function (p) {
        scroll(T.y0 + (docY($('sheet')) - head() - T.y0) * ease(part(p, 0, 0.14)));
        var q = ease(part(p, 0.16, 0.36)); T.ring.style.strokeDashoffset = 1 - q; T.ring.style.opacity = q > 0 ? 1 : 0;
        $('mark').querySelector('.mark-n').textContent = BD.markText(Math.round((20 - (20 - A.res.mark) * ease(part(p, 0.12, 0.5))) * 2) / 2);
        $('com-fr').style.clipPath = 'inset(-10% ' + (100 - 100 * part(p, 0.4, 0.62)) + '% -10% 0)'; $('com').style.opacity = part(p, 0.6, 0.68);
      },
      leave: function () { T.ring.style.cssText = ''; $('mark').querySelector('.mark-n').textContent = BD.markText(A.res.mark); $('com-fr').style.clipPath = ''; $('com').style.opacity = ''; }
    },
    { /* safe fixes */
      enter: function () { A.go('fix'); T.m = Array.prototype.slice.call($('fixed').querySelectorAll('mark')); },
      run: function (p) {
        var top = docY($('p-fix')) - head(), n = part(p, 0.08, 0.7) * T.m.length; T.m.forEach(function (m, i) { m.style.backgroundColor = i < n ? '' : 'transparent'; m.style.boxShadow = i < n ? '' : 'none'; });
        scroll(top + (wide() ? 0 : ease(part(p, 0.3, 0.95)) * Math.max(0, $('fixed').offsetHeight - free() + 60)));
      },
      leave: function () { T.m.forEach(function (m) { m.style.cssText = ''; }); }
    },
    { /* before and after */
      enter: function () { A.go('native'); A.view_('bad'); A.goodCopy.manual = true; A.goodCopy.seek(0); T.v = 'bad'; },
      run: function (p) {
        var v = p < 0.27 && !wide() ? 'bad' : 'good'; if (v !== T.v) { T.v = v; A.view_(v, true); } if (v === 'good' || wide()) A.goodCopy.seek(part(p, 0.34, 0.95));
        var y = docY($('book')) - head(); scroll(y + (v === 'good' && !wide() ? ease(part(p, 0.42, 0.95)) * Math.max(0, $('book').offsetHeight - free()) : 0));
      },
      leave: function () { A.goodCopy.seek(1); }
    },
    { /* the checklist */
      enter: function () { A.go('list'); T.c = Array.prototype.slice.call(document.querySelectorAll('#checks input')); T.c.forEach(function (x) { x.checked = false; }); },
      run: function (p) { T.c.forEach(function (x, i) { x.checked = (i === 0 && p > 0.2) || (i === 1 && p > 0.4) || (i === 3 && p > 0.6); }); $('list-n').textContent = A.t().listN(T.c.filter(function (x) { return x.checked; }).length, BD.checklist.length); scroll(docY($('p-list')) - head() + (wide() ? 0 : 150) + ease(part(p, 0.45, 0.8)) * (wide() ? 0 : 130)); }
    }
  ];
  function show(no) { A.copy.select(no); if (!wide()) A.dock(no); else Array.prototype.forEach.call(document.querySelectorAll('#notes .note'), function (b) { var on = +b.dataset.no === no; b.setAttribute('aria-pressed', on); if (on) $('notes').scrollTop = b.offsetTop - $('notes').offsetTop - 60; }); }

  function caption() { var c = CAP[A.lang], b = T.bar; b.setAttribute('aria-label', c.name); T.cap.textContent = c.s[T.i]; T.b.play.innerHTML = (T.on ? '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M 3 2 H 6.5 V 14 H 3 Z M 9.5 2 H 13 V 14 H 9.5 Z"/></svg>' : '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M 3 1.5 L 14 8 L 3 14.5 Z"/></svg>') + (T.on ? c.pause : c.play); T.b.play.hidden = T.still; T.b.back.textContent = c.back; T.b.back.hidden = !T.still; T.b.next.textContent = c.next; T.b.skip.textContent = c.skip; }
  function to(i) { if (T.i >= 0 && STEP[T.i].leave) STEP[T.i].leave(); T.i = i; T.t = 0; STEP[i].enter(); caption(); T.segs.forEach(function (s, k) { s.style.transform = 'scaleX(' + (k < i || T.still && k === i ? 1 : 0) + ')'; }); draw(T.still ? 1 : 0); }
  function draw(p) { STEP[T.i].run(p); T.segs[T.i].style.transform = 'scaleX(' + (T.still ? 1 : p) + ')'; }
  function next() { if (T.i + 1 < STEP.length) to(T.i + 1); else finish(); }
  function loop(now) { if (!T) return; var d = Math.min(60, now - (T.last || now)); T.last = now; if (T.on) { T.t += d; if (T.t >= LEN[T.i]) next(); else draw(T.t / LEN[T.i]); } if (T) T.raf = requestAnimationFrame(loop); }
  function set(on) { T.on = on; caption(); }

  function leave() {                         /* gives the page back exactly as a visitor expects it */
    if (!T) return; cancelAnimationFrame(T.raf); if (T.i >= 0 && STEP[T.i].leave) STEP[T.i].leave(); T.bar.remove(); T.pen.remove(); T.tap.remove(); document.removeEventListener('keydown', T.key); $('desk').removeEventListener('pointerdown', T.hold);
    A.copy.body.style.clipPath = ''; A.copy.manual = A.goodCopy.manual = false; A.copy.p = null; document.body.classList.remove('touring', 't-early'); BD.tourOn = false; A.ticks = T.ticks; T = null;
    if (location.hash === '#tour') history.replaceState(null, '', location.pathname + location.search);
  }
  function finish() { leave(); A.tab = 'mark'; A.view_('good'); A.src = 'robot'; A.run(); scrollTo(0, 0); card(); }
  function skip() { leave(); A.tab = 'mark'; A.src = 'robot'; A.run(); scrollTo(0, 0); $('tab-mark').focus({ preventScroll: true }); }
  function card() {
    var c = CAP[A.lang], d = add(document.body, 'div', 'turn-card'), h, b; d.setAttribute('role', 'dialog'); d.setAttribute('aria-labelledby', 'turn-h');
    h = add(d, 'h2'); h.id = 'turn-h'; h.tabIndex = -1; h.textContent = c.turn; add(d, 'p').textContent = c.turnP;
    b = add(d, 'button', 'btn'); b.type = 'button'; b.textContent = c.b1; b.onclick = function () { d.remove(); A.open('mine', true); $('desk').scrollIntoView(); window.scrollBy(0, -130); };
    b = add(d, 'button', 'btn line'); b.type = 'button'; b.textContent = c.b2; b.onclick = function () { d.remove(); $('tab-mark').focus({ preventScroll: true }); };
    var a = add(d, 'a'); a.href = 'index.html#prices'; a.textContent = A.t().details;
    d.onkeydown = function (e) { if (e.key === 'Escape') b.onclick(); }; h.focus({ preventScroll: true });
  }

  BD.tour = function (hold) {
    if (T) leave(); var old = document.querySelector('.turn-card'); if (old) old.remove();
    BD.tourOn = true; T = { i: -1, t: 0, on: true, still: BD.still(), ticks: A.ticks, segs: [], b: {} }; A.ticks = {};
    if (T.still) T.on = false;
    document.body.classList.add('touring', 't-early'); A.src = 'robot'; A.edit = false; A.tab = 'mark'; A.copy.manual = true; A.copy.p = 0; A.goodCopy.manual = true; A.goodCopy.p = 0; A.run();
    var b = T.bar = document.createElement('div'), s; b.className = 'tour-bar'; b.id = 'tour-bar'; b.setAttribute('role', 'region'); document.body.insertBefore(b, document.body.firstChild);
    s = add(b, 'div', 'tour-seg'); s.setAttribute('aria-hidden', 'true'); STEP.forEach(function (x, i) { var g = add(s, 'i'); g.style.flexGrow = LEN[i] / 1000; T.segs.push(add(g, 'b')); });
    T.cap = add(b, 'p', 'tour-cap'); T.cap.setAttribute('aria-live', 'polite'); s = add(b, 'div', 'tour-nav');
    ['play', 'back', 'next', 'skip'].forEach(function (k) { T.b[k] = add(s, 'button'); T.b[k].type = 'button'; });
    T.b.play.onclick = function () { set(!T.on); }; T.b.back.onclick = function () { if (T.i) to(T.i - 1); }; T.b.next.onclick = next; T.b.skip.onclick = skip;
    T.key = function (e) { if (e.key === 'Escape') skip(); }; document.addEventListener('keydown', T.key);
    T.hold = function () { if (T && T.on) set(false); }; $('desk').addEventListener('pointerdown', T.hold);      /* touching the page pauses the tour */
    T.pen = pen(); T.pen.style.display = 'none'; A.copy.el.appendChild(T.pen); T.tap = add(A.copy.el, 'div', 'tap'); T.tap.style.display = 'none';
    var go = function () { if (!T || T.i >= 0) return; A.copy.layout(); to(0); if (!T.still && !hold) T.raf = requestAnimationFrame(loop); };
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(go); setTimeout(go, 1500); } else go();
  };
  /* moves the tour to one moment, in milliseconds: used by the tests and for filming */
  BD.tourLength = LEN.reduce(function (a, b) { return a + b; }, 0);
  BD.tourAt = function (ms) { var i = 0; if (!T) return; T.on = false; while (i < LEN.length - 1 && ms >= LEN[i]) ms -= LEN[i++]; if (T.i > i) to(0); while (T.i < i) { draw(1); to(T.i + 1); } T.t = ms; draw(Math.min(1, ms / LEN[i])); };
  if (location.hash === '#tour') BD.tour();
})();
;