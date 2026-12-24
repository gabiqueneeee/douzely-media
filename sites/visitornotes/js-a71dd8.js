/* app.js */
/* VisitorNotes: the note maker. State in, five views out. Nothing leaves the browser. */
(function (VN) {
  'use strict';
  var $ = VN.$, $$ = VN.$$, esc = VN.esc, KEY = 'visitornotes-1';
  var copyOf = function (o) { return JSON.parse(JSON.stringify(o)); };
  var S, mine = null, seeds = {}, tab = 'place', side = 'notes', openNote = 'way', english = true, made = null, plan = [];
  var cover = { note: 'way', title: null, line: null, style: null, photo: null, zoom: 1, x: 0.5, y: 0.5, pos: 'bottom' };
  var wide = function () { return window.matchMedia('(min-width:1100px)').matches; };

  /* ---------- remember, forget ---------- */
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY)); if (o && o.S && VN.TYPES[o.S.type] && Array.isArray(o.S.items)) { var e = VN.empty(), k; for (k in e) if (typeof o.S[k] === typeof e[k]) e[k] = o.S[k]; S = e; mine = S.sample ? (o.mine && Array.isArray(o.mine.items) ? o.mine : null) : S; return true; } } catch (x) { /* storage is off or holds something else: start with the sample */ } return false; }
  function store() { if (VN.touring) return; try { localStorage.setItem(KEY, JSON.stringify({ S: S, mine: mine })); } catch (x) { /* private window: everything still works, it is just not remembered */ } }

  /* ---------- fill the form ---------- */
  function opts(sel, list) { sel.innerHTML = list.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join(''); }
  function chips(box, list, on, pick) {
    box.innerHTML = list.map(function (o) { return '<button type="button" data-v="' + esc(o[0]) + '" aria-pressed="' + !!on(o[0]) + '"' + (o[2] ? ' aria-label="' + esc(o[2]) + '"' : '') + '>' + esc(o[1]) + '</button>'; }).join('');
    box.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; var v = b.getAttribute('data-v'); pick(v); $$('button', box).forEach(function (x) { x.setAttribute('aria-pressed', !!on(x.getAttribute('data-v'))); }); changed(); };
  }
  function toggle(list, v) { var i = list.indexOf(v); if (i < 0) list.push(v); else list.splice(i, 1); }
  function districtOptions(box) { var g = '', h = '<option value="">Choose</option>'; VN.net.districts.forEach(function (d) { if (d.region !== g) { h += (g ? '</optgroup>' : '') + '<optgroup label="' + d.region + '">'; g = d.region; } h += '<option value="' + d.id + '">' + esc(d.en) + '</option>'; }); box.innerHTML = h + '</optgroup>'; }

  function fixed() {
    opts($('#type'), Object.keys(VN.TYPES).map(function (k) { return [k, VN.TYPES[k].en]; }));
    opts($('#start'), Object.keys(VN.net.starts).map(function (k) { return [k, VN.net.starts[k].by]; }));
    opts($('#last'), Object.keys(VN.LAST).map(function (k) { return [k, VN.LAST[k][2]]; }));
    opts($('#day'), Object.keys(VN.DAYS).map(function (k) { return [k, VN.DAYS[k][2]]; }));
    opts($('#station'), [['', 'Choose']].concat(VN.net.stations.map(function (s) { return [s.code, s.en]; })));
    districtOptions($('#district'));
  }
  function fillForm() {
    $$('[data-k]').forEach(function (el) { var v = S[el.getAttribute('data-k')]; if (el.type === 'checkbox') el.checked = !!v; else el.value = v == null ? '' : v; });
    $('#items').innerHTML = [0, 1, 2].map(function (i) {
      var n = i + 1; return '<div class="item"><div class="f"><label for="i' + i + 'en">Thing ' + n + '</label><input id="i' + i + 'en" data-i="' + i + '" data-f="en" maxlength="60"></div><div class="f"><label for="i' + i + 'price">HK$</label><input id="i' + i + 'price" data-i="' + i + '" data-f="price" inputmode="decimal" maxlength="9"></div><div class="f"><label for="i' + i + 'zh">In Chinese</label><input id="i' + i + 'zh" data-i="' + i + '" data-f="zh" lang="zh-Hans" maxlength="40"></div><p class="miss" id="i' + i + 'm" role="status" hidden></p></div>';
    }).join('');
    $$('[data-i]').forEach(function (el) { el.value = S.items[+el.getAttribute('data-i')][el.getAttribute('data-f')] || ''; });
    chips($('#closed'), VN.WEEK.map(function (d, i) { return [i, d[2], d[1]]; }), function (v) { return S.closed.indexOf(+v) > -1; }, function (v) { toggle(S.closed, +v); });
    chips($('#booking'), [['no', 'Not needed'], ['good', 'A good idea'], ['must', 'Needed']], function (v) { return S.booking === v; }, function (v) { S.booking = S.booking === v ? '' : v; });
    chips($('#mandarin'), [['yes', 'Yes'], ['some', 'A little'], ['no', 'Not really']], function (v) { return S.mandarin === v; }, function (v) { S.mandarin = S.mandarin === v ? '' : v; });
    chips($('#pay'), Object.keys(VN.PAY).map(function (k) { var n = VN.PAY[k][1]; return [k, n.charAt(0).toUpperCase() + n.slice(1)]; }), function (v) { return S.pay.indexOf(v) > -1; }, function (v) { toggle(S.pay, v); });
    byType(); byDistrict();
  }
  function byType() {
    var G = VN.GROUPS[VN.TYPES[S.type].group];
    $('#itemq').textContent = G.q; $('#spendq').textContent = G.spendQ;
    opts($('#tip'), [['', 'Leave this out']].concat(VN.tipsFor(S.type).map(function (t) { return [t.id, t.en]; }), [['own', 'Write my own']]));
    if (S.tip && S.tip !== 'own' && !VN.tipsFor(S.type).some(function (t) { return t.id === S.tip; })) S.tip = '';
    $('#tip').value = S.tip;
  }
  function byDistrict() {
    var n = VN.nearFor(S.district); $('#nearbox').hidden = !n.length;
    S.near = S.near.filter(function (z) { return n.some(function (x) { return x.zh === z; }); });
    chips($('#near'), n.map(function (x) { return [x.zh, x.en.charAt(0).toUpperCase() + x.en.slice(1)]; }), function (v) { return S.near.indexOf(v) > -1; }, function (v) { toggle(S.near, v); });
  }
  function hints() { // what the word list makes of each thing, shown while typing
    S.items.forEach(function (it, i) {
      var r = VN.sayInChinese(it.en), z = $('#i' + i + 'zh'), m = $('#i' + i + 'm'); if (!z) return;
      z.placeholder = it.en && r.full ? r.zh : ''; m.hidden = !(it.en && !r.full && !it.zh.trim());
      m.textContent = m.hidden ? '' : 'Not in our word list. Type the Chinese, or the note keeps your English words.';
    });
    $('#tipown').hidden = S.tip !== 'own';
    $('.two.hrs').hidden = S.all;
  }

  /* ---------- draw everything that follows from the answers ---------- */
  function key() { return [S.start, S.station, S.exit, S.mins, S.last, S.name, S.nameZh].join('|'); }
  var lastWay = null, timer;
  function changed(slow) { store(); hints(); clearTimeout(timer); if (slow) timer = setTimeout(paint, 160); else paint(); }
  function gate() { var g = !S.district || !S.station; $('#stage').classList.toggle('gated', g); return g; }
  function paint() {
    clearTimeout(timer); hints(); bar();
    var g = gate();
    if (g) { $('#wayview').innerHTML = '<p>Choose your district and the way is drawn here, from the train to your door.</p>'; lastWay = null; made = null; return; }
    made = VN.makeNotes(S, seeds);
    if (key() !== lastWay) { var move = lastWay !== null && lastWay.split('|').slice(0, 2).join() !== [S.start, S.station].join(); $('#wayview').innerHTML = VN.wayHTML(made.facts, { draw: move && !VN.still() }); lastWay = key(); }
    var now = wide() ? side : tab;
    if (now === 'notes') paintNotes(); else if (now === 'photos') paintPhotos(); else if (now === 'cover') paintCover(true); else if (now === 'take') paintTake();
  }
  function bar() {
    var s = S.sample && VN.SAMPLES[S.sample];
    $('#sampletext').innerHTML = s ? '<b>Sample data.</b> ' + esc(VN.SAMPLES[S.sample].name) + ' is invented.' : '<b>Your place.</b> Kept in this browser only.';
    $('#own').textContent = s ? (mine ? 'Back to my place' : 'Use my own place') : 'Clear my data'; $('#samples').value = '';
  }
  function noteOf(id) { return made.notes.filter(function (n) { return n.id === id; })[0]; }

  function paintNotes() {
    VN.wall($('#wall'), made, openNote, function (id) { openNote = id; paintNotes(); });
    $('#todo').innerHTML = made.facts.ask.map(function (t) { return '<li>' + esc(t) + '.</li>'; }).join('');
    var n = noteOf(openNote), bad = VN.check(n.title, n.text), box = $('#open');
    box.innerHTML = VN.noteHTML(n, { tools: '<div class="tools"><button type="button" class="btn plain small" data-act="title">Another title</button><button type="button" class="btn plain small" data-act="words">Another wording</button><label class="tick"><input type="checkbox" id="en"' + (english ? ' checked' : '') + '><span>Show the English</span></label></div><p class="key"><u>Underlined</u> words are your facts. The rest are fixed sentences.</p>' }) +
      '<p class="status' + (bad.length ? ' bad' : '') + '">' + (bad.length ? 'The word check marks ' + bad.length + (bad.length === 1 ? ' thing: ' : ' things: ') + esc(bad.slice(0, 3).map(function (b) { return b.word; }).join(', ')) + '. They come from your answers.' : 'The word check finds no risky word in this note.') + '</p>' +
      '<div class="tools"><button type="button" class="btn" data-act="text">Copy the text</button><button type="button" class="btn plain" data-act="copytitle">Copy the title</button><button type="button" class="btn plain" data-act="check">' + (bad.length ? 'See the check' : 'Open in the check') + '</button></div>';
    box.classList.toggle('noen', !english);
  }
  $('#open').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return; var n = noteOf(openNote), k = b.getAttribute('data-act'), s = seeds[openNote] = seeds[openNote] || { t: 0, w: 0 };
    if (k === 'title') { s.t++; cover.title = cover.note === openNote ? null : cover.title; paint(); }
    if (k === 'words') { s.w++; paint(); }
    if (k === 'text') VN.copy(n.text, 'Text copied');
    if (k === 'copytitle') VN.copy(n.title, 'Title copied');
    if (k === 'check') { $('#ktitle').value = n.title; $('#kbody').value = n.text; runCheck(); go('check', true); }
    if (k === 'title' || k === 'words') { var again = $('[data-act=' + k + ']'); if (again) again.focus({ preventScroll: true }); }
  });
  $('#open').addEventListener('change', function (e) { if (e.target.id === 'en') { english = e.target.checked; $('#open').classList.toggle('noen', !english); } });

  function shotHTML(x) { return x.svg + '<h3><span class="no">' + x.n + '. </span>' + esc(x.what) + '</h3><p><b>Where:</b> ' + esc(x.from) + '</p><p><b>When:</b> ' + esc(x.when) + '.</p><p><b>For:</b> ' + esc(x.use) + '</p>'; }
  function paintPhotos() { $('#shots').innerHTML = VN.photoPlan(made.facts).map(function (x) { return '<li>' + shotHTML(x) + '</li>'; }).join(''); }

  /* ---------- the cover ---------- */
  function coverArgs(w) { var n = noteOf(cover.note); return { f: made.facts, title: cover.title == null ? n.title : cover.title, line: cover.line == null ? VN.lineUnder(made.facts) : cover.line, style: cover.style || n.style, photo: cover.photo ? { img: cover.photo, zoom: cover.zoom, x: cover.x, y: cover.y } : null, pos: cover.pos, width: w || 1080 }; }
  function paintCover(all) {
    if (!made) return; var a = coverArgs(), n = VN.count(a.title.trim());
    VN.drawCover($('#cover'), a); $('#cover').setAttribute('aria-label', 'Preview of the cover with the title ' + a.title);
    $('#ccount').textContent = n + ' of ' + VN.TITLE_MAX + ' characters.' + (n > VN.TITLE_MAX ? ' Too long for the app’s title field: take out ' + (n - VN.TITLE_MAX) + '.' : '');
    $('#photoctl').hidden = !cover.photo; $('.preview').classList.toggle('has', !!cover.photo); $('.file').textContent = cover.photo ? 'Choose another photo' : 'Use my own photo';
    if (!all) return;
    opts($('#cnote'), made.notes.map(function (x) { return [x.id, x.kind]; })); $('#cnote').value = cover.note;
    if (document.activeElement !== $('#ctitle')) $('#ctitle').value = a.title; if (document.activeElement !== $('#cline')) $('#cline').value = a.line;
    var box = $('#styles');
    box.innerHTML = VN.COVER_STYLES.map(function (s) { return '<button type="button" data-style="' + s[0] + '" aria-pressed="' + (!cover.photo && a.style === s[0]) + '"><canvas></canvas>' + s[1] + '</button>'; }).join('');
    $$('button', box).forEach(function (b) { var q = coverArgs(240); q.style = b.getAttribute('data-style'); q.photo = null; VN.drawCover($('canvas', b), q); });
    chips($('#pos'), [['top', 'Top'], ['middle', 'Middle'], ['bottom', 'Bottom']], function (v) { return cover.pos === v; }, function (v) { cover.pos = v; });
  }
  $('#cnote').onchange = function () { cover.note = this.value; cover.title = cover.style = null; $('#ctitle').blur(); paintCover(true); };
  $('#ctitle').oninput = function () { cover.title = this.value; paintCover(); };
  $('#cline').oninput = function () { cover.line = this.value; paintCover(); };
  $('#ctitle').onchange = $('#cline').onchange = function () { paintCover(true); };
  $('#styles').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; cover.style = b.getAttribute('data-style'); cover.photo = null; $('#photo').value = ''; paintCover(true); $('[data-style=' + cover.style + ']').focus({ preventScroll: true }); };
  $('#photo').onchange = function () {
    var f = this.files && this.files[0], note = $('#photonote'); if (!f) return;
    var u = URL.createObjectURL(f), img = new Image();
    img.onload = function () {
      // a very large phone photo is made smaller once, so that moving it stays quick
      var k = Math.min(1, 2600 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      cover.photo = c; cover.zoom = 1; cover.x = cover.y = 0.5; $('#zoom').value = 1; $('#px').value = $('#py').value = 0.5; note.textContent = 'The photo is not uploaded. Drag it on the preview, or use the sliders.'; paintCover(true);
    };
    img.onerror = function () { URL.revokeObjectURL(u); note.textContent = 'This file could not be opened as a picture. Try a JPG or a PNG.'; $('#photo').value = ''; };
    img.src = u;
  };
  $('#nophoto').onclick = function () { cover.photo = null; $('#photo').value = ''; paintCover(true); $('.file').scrollIntoView({ block: 'nearest' }); };
  [['#zoom', 'zoom'], ['#px', 'x'], ['#py', 'y']].forEach(function (p) { $(p[0]).oninput = function () { cover[p[1]] = +this.value; paintCover(); }; });
  (function () { // drag the photo on the preview
    var c = $('#cover'), from = null;
    c.addEventListener('pointerdown', function (e) { if (cover.photo) { from = [e.clientX, e.clientY, cover.x, cover.y]; c.setPointerCapture(e.pointerId); } });
    c.addEventListener('pointermove', function (e) {
      if (!from || !cover.photo) return; var w = c.clientWidth, h = c.clientHeight, i = cover.photo, k = Math.max(w / i.width, h / i.height) * cover.zoom, fx = i.width * k - w, fy = i.height * k - h, lim = function (v) { return Math.max(0, Math.min(1, v)); };
      if (fx > 1) cover.x = lim(from[2] - (e.clientX - from[0]) / fx); if (fy > 1) cover.y = lim(from[3] - (e.clientY - from[1]) / fy); $('#px').value = cover.x; $('#py').value = cover.y; paintCover();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { from = null; }); });
  })();
  $('#png').onclick = function () { paintCover(); $('#cover').toBlob(function (b) { if (b) { VN.save('cover-' + cover.note + '-' + VN.fileName(S.name) + '.png', b); VN.toast('Cover downloaded'); } else VN.toast('The picture could not be made in this browser.'); }, 'image/png'); };

  /* ---------- the word check ---------- */
  var found = [];
  function runCheck() {
    var t = $('#ktitle').value, b = $('#kbody').value, any = (t + b).trim(); found = any ? VN.check(t, b, $('#kpaid').checked) : [];
    $('#kcount').textContent = VN.count(t.trim()) + ' of ' + VN.TITLE_MAX + ' characters';
    var hard = found.filter(function (f) { return !f.soft; }).length;
    $('#verdict').textContent = !any ? 'Paste a text on this page to check it.' : hard ? hard + (hard === 1 ? ' thing to look at' : ' things to look at') : 'No risky word found.';
    var h = '', at = 0; found.filter(function (f) { return f.where === 'body' && f.at > -1; }).forEach(function (f) { h += esc(b.slice(at, f.at)) + '<mark>' + esc(f.word) + '</mark>'; at = f.at + f.word.length; });
    $('#marked').innerHTML = h + esc(b.slice(at)); $('#marked').hidden = !b.trim();
    $('#kall').hidden = found.filter(function (f) { return f.safe != null; }).length < 2;
    $('#finds').innerHTML = found.map(function (f, i) {
      var act = f.safe != null ? (f.safe ? 'Use the safer wording' : 'Take it out') : f.fix === 'simplify' ? 'Change to Simplified' : f.fix === 'label' ? 'Add 广告 at the start' : '';
      return '<li><p class="w">' + (f.safe != null ? '<s lang="zh-Hans">' + esc(f.word) + '</s>' + (f.safe ? '<span class="sr">becomes</span><b lang="zh-Hans">' + esc(f.safe) + '</b>' : '<b>leave out</b>') : '<span>' + esc(f.word) + '</span>') + '<span class="kind">' + VN.CHECK_GROUPS[f.group] + '</span></p><p>' + esc(f.why) + '</p>' + (act ? '<button type="button" class="btn plain small" data-fix="' + i + '">' + act + '</button>' : '') + '</li>';
    }).join('');
  }
  function fix(f) {
    var el = f.where === 'title' ? $('#ktitle') : $('#kbody');
    if (f.fix === 'simplify') { $('#ktitle').value = VN.toSimplified($('#ktitle').value); $('#kbody').value = VN.toSimplified($('#kbody').value); }
    else if (f.fix === 'label') $('#kbody').value = '【广告】' + $('#kbody').value;
    else if (f.safe != null) el.value = VN.replaceAt(el.value, f.at, f.word, f.safe);
  }
  $('#finds').onclick = function (e) { var b = e.target.closest('[data-fix]'); if (!b) return; fix(found[+b.getAttribute('data-fix')]); runCheck(); var next = $('[data-fix]') || $('#kcopy'); next.focus({ preventScroll: true }); };
  $('#kall').onclick = function () { for (var i = 0; i < 80; i++) { var l = found.filter(function (f) { return f.safe != null; }); if (!l.length) break; fix(l[l.length - 1]); runCheck(); } VN.toast('Safer wordings are in. Let a native reader check the sentences.'); };
  $('#ktitle').oninput = $('#kbody').oninput = $('#kpaid').onchange = runCheck;
  $('#kbad').onclick = function () { $('#ktitle').value = '全港最好的咖啡店'; $('#kbody').value = '亲测好喝，香港第一！\n顶级咖啡豆，绝对不踩雷，一杯52元。\n想预约加微信：sample000'; runCheck(); };
  $('#kcopy').onclick = function () { var t = $('#ktitle').value.trim(), b = $('#kbody').value; if (t || b) VN.copy((t ? t + '\n\n' : '') + b, 'Text copied'); else VN.toast('The box is empty'); };
  $('#kclear').onclick = function () { $('#ktitle').value = $('#kbody').value = ''; $('#kpaid').checked = false; runCheck(); $('#kbody').focus(); };

  /* ---------- take it away ---------- */
  var WARN = 'These drafts are written by rules and need a native reader before posting.';
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function nextMonday() { var d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); return iso(d); }
  $('#from').value = nextMonday(); $('#from').onchange = function () { if (!this.value) this.value = nextMonday(); paint(); };
  function head() { return (S.sample ? 'SAMPLE DATA. ' + (VN.SAMPLES[S.sample].name) + ' is invented.\n' : '') + WARN; }
  function textFile() {
    return 'VisitorNotes: ' + (made.facts.nameEn || 'my place') + '\n' + head() + '\n' + (made.facts.ask.length ? '\nStill to do:\n' + made.facts.ask.map(function (a) { return '- ' + a; }).join('\n') + '\n' : '') +
      made.notes.map(function (n, i) { return '\n==================================================\nNOTE ' + (i + 1) + ': ' + n.kind + '\n\nTITLE (' + VN.count(n.title) + ' characters)\n' + n.title + '\n\nTEXT\n' + n.text + '\n\n---- in English ----\n' + n.titleEn + '\n\n' + n.textEn + '\n'; }).join('');
  }
  function csvCell(v) { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function csv() {
    var rows = [['No.', 'Week', 'Date', 'Day', 'Title (Chinese)', 'Title (English)', 'Characters', 'Photos from the plan', 'Tags', 'Text', 'Checked by native reader', 'Posted']];
    plan.forEach(function (r) { rows.push([r.n, r.week, r.date, r.day, r.zh, r.en, VN.count(r.zh), r.photos, r.tags, r.drafted ? 'Draft ready' : 'To write', '', '']); });
    return '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n';
  }
  function paintTake() {
    plan = VN.weekPlan(made, S, $('#from').value);
    $('#plan').innerHTML = plan.map(function (r) { var d = r.date.split('-'); return '<li class="' + (r.drafted ? '' : 'no') + '"><time datetime="' + r.date + '">' + +d[2] + ' ' + 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[d[1] - 1] + '<small>' + r.day.slice(0, 3) + '</small></time><span lang="zh-Hans">' + esc(r.zh) + '</span><p>' + esc(r.en) + '</p><p><span class="st">' + (r.drafted ? 'Draft ready' : 'Text to write') + '</span>, photo ' + r.photos + '</p></li>'; }).join('');
  }
  $('#dtxt').onclick = function () { VN.save('notes-' + VN.fileName(S.name) + '.txt', '\ufeff' + textFile()); VN.toast('Text file downloaded'); };
  $('#dcopy').onclick = function () { VN.copy(textFile(), 'Everything copied'); };
  $('#dcsv').onclick = function () { paintTake(); VN.save('plan-' + VN.fileName(S.name) + '.csv', csv(), 'text/csv;charset=utf-8'); VN.toast('Plan downloaded'); };

  function sheets(what) {
    var h = '', who = esc(made.facts.nameEn || 'My place') + (S.sample ? ' (sample data)' : '');
    if (what === 'all') h += made.notes.map(function (n) { return '<div class="sheet"><h1 lang="zh-Hans">' + esc(n.title) + '</h1><p>' + esc(n.titleEn) + '. ' + VN.count(n.title) + ' characters.</p><p>' + who + ', ' + esc(n.kind) + '. ' + WARN + '</p><table>' + n.body.reduce(function (a, p) { return a.concat(p); }, []).concat(n.block).map(function (l) { return '<tr><td lang="zh-Hans">' + (l.h ? '<b>' : '') + VN.mark(l.zh).replace(/<\/?u>/g, '') + (l.h ? '</b>' : '') + '</td><td>' + esc(l.en) + '</td></tr>'; }).join('') + '<tr><td lang="zh-Hans">' + n.tags.map(function (t) { return '#' + esc(t[0]); }).join(' ') + '</td><td>' + n.tags.map(function (t) { return '#' + esc(t[1]); }).join(' ') + '</td></tr></table><p class="sign">Read by: ______________________ &nbsp; Date: ______________ &nbsp; OK to post: yes / no</p></div>'; }).join('');
    h += '<div class="sheet"><h1>Six photos to take</h1><p>' + who + '. Hold the phone upright.</p><div class="grid">' + VN.photoPlan(made.facts).map(function (x) { return '<div>' + shotHTML(x) + '</div>'; }).join('') + '</div></div>';
    $('#printout').innerHTML = h;
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-print]'); if (b && made) { sheets(b.getAttribute('data-print')); window.print(); } });
  window.addEventListener('beforeprint', function () { if (made && !$('#printout').innerHTML) sheets('all'); });
  window.addEventListener('afterprint', function () { $('#printout').innerHTML = ''; });

  /* ---------- moving between the steps ---------- */
  function go(id, move) {
    tab = id; if (id !== 'place') side = id;
    $$('.panel').forEach(function (p) { var n = p.id.slice(2); p.classList.toggle('on', n === tab); p.classList.toggle('side', n === side); });
    var sel = wide() ? side : tab; $$('#tabs [role=tab]').forEach(function (b) { var on = b.getAttribute('data-go') === sel; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    paint();
    if (move) { var y = $('#tabs').getBoundingClientRect().top + pageYOffset; if (!wide() || pageYOffset > y) window.scrollTo({ top: $('#stage').getBoundingClientRect().top + pageYOffset - $('#tabs').offsetHeight + 2, behavior: 'instant' }); if (move === 'focus') $('#p-' + id).focus({ preventScroll: true }); }
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b) go(b.getAttribute('data-go'), b.getAttribute('role') === 'tab' ? true : 'focus'); });
  $('#tabs').addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; var l = $$('[role=tab]', this).filter(function (b) { return b.offsetParent; }), i = l.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); var n = l[(i + d + l.length) % l.length]; go(n.getAttribute('data-go')); n.focus(); });

  /* ---------- the form talks back ---------- */
  $('#form').addEventListener('input', function (e) {
    var el = e.target, k = el.getAttribute('data-k'), i = el.getAttribute('data-i');
    if (i != null) { S.items[+i][el.getAttribute('data-f')] = el.value; changed(true); return; }
    if (!k) return; S[k] = el.type === 'checkbox' ? el.checked : el.value;
    if (k === 'type') byType();
    if (k === 'district') { var d = VN.net.district(S.district); S.station = d ? d.st : ''; $('#station').value = S.station; S.exit = ''; $('#exit').value = ''; S.last = VN.FAR[S.district] || 'foot'; $('#last').value = S.last; S.mins = ''; $('#mins').value = ''; byDistrict(); }
    changed(el.tagName === 'INPUT' && el.type !== 'checkbox');
  });
  $('#form').addEventListener('submit', function (e) { e.preventDefault(); });

  function use(state) { S = state; seeds = {}; cover.title = cover.line = cover.style = null; if (!S.sample) mine = S; lastWay = null; fillForm(); store(); paint(); }
  function startOwn() { use(mine || VN.empty()); go('place', true); $('#name').focus({ preventScroll: wide() }); }
  function wipe() { mine = null; cover.photo = null; $('#photo').value = ''; $('#ktitle').value = $('#kbody').value = ''; runCheck(); use(copyOf(VN.SAMPLES.cafe)); try { localStorage.removeItem(KEY); } catch (x) { /* nothing was kept */ } VN.toast('Your data is cleared. The sample is back.'); }
  $('#own').onclick = function () { if (S.sample) startOwn(); else wipe(); };
  $('#wipe').onclick = wipe;
  $('#samples').onchange = function () { if (this.value) use(copyOf(VN.SAMPLES[this.value])); };
  $$('#stage .panel').forEach(function (p) { if (p.id === 'p-place' || p.id === 'p-check') return; p.insertAdjacentHTML('afterbegin', '<div class="gate"><h2>Tell us where you are first</h2><p>Choose your district in the first step. The notes, photos and cover appear as soon as you do.</p><button type="button" class="btn" data-go="place">Go to the first step</button></div>'); });
  var was = wide(); window.addEventListener('resize', function () { if (wide() !== was) { was = wide(); go(tab); } });

  VN.app = { use: use, go: go, paint: paint, changed: changed, runCheck: runCheck, state: function () { return S; }, copyOf: copyOf, setOpen: function (id) { openNote = id; paint(); }, cover: cover, mine: function (m) { if (arguments.length) mine = m; return mine; } };
  fixed(); if (!load()) S = copyOf(VN.SAMPLES.cafe);
  fillForm(); runCheck();
  VN.ready(function () { go('place'); if (location.hash === '#own' && S.sample) startOwn(); else if (/^#(notes|photos|cover|check|take)$/.test(location.hash)) go(location.hash.slice(1)); VN.loaded = true; document.dispatchEvent(new Event('vn-ready')); });
})(window.VN = window.VN || {});
;
/* tour.js */
/* VisitorNotes: the tour. The tool uses itself on the invented café, step by step, for just under a minute.
   Pause and skip at any time. Without motion it becomes a set of still screens with a Next button. */
(function (VN) {
  'use strict';
  var $ = VN.$, A = VN.app, run = 0, paused = false, still = false, bar = null, kept = null;

  function wait(ms, id) { // a clock that stops while the tour is paused
    return new Promise(function (ok) {
      if (still) return ok(); var left = ms, last = performance.now();
      (function tick() { if (id !== run) return; var n = performance.now(); if (!paused) left -= n - last; last = n; if (left <= 0) ok(); else setTimeout(tick, Math.min(50, Math.max(4, left))); })();
    });
  }
  function hot(el) { VN.$$('.hot').forEach(function (x) { x.classList.remove('hot'); }); if (el) el.classList.add('hot'); }
  function look(el, gap) { // bring something into view above the caption
    if (!el) return; var way = still || VN.still() ? 'instant' : 'smooth', box = $('#p-place'), wide = matchMedia('(min-width:1100px)').matches;
    if (wide && box.contains(el)) { box.scrollTo({ top: el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 24, behavior: way }); window.scrollTo({ top: Math.max(0, box.parentNode.getBoundingClientRect().top + pageYOffset - 8), behavior: way }); return; }
    window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + pageYOffset - $('#tabs').offsetHeight - (gap == null ? 14 : gap)), behavior: way });
  }
  function put(sel, v) { var el = $(sel); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }
  function type(sel, text, ms, id) {
    if (still) { put(sel, text); return Promise.resolve(); }
    var l = Array.from(text), i = 0; return (function next() { if (id !== run) return new Promise(function () {}); put(sel, l.slice(0, ++i).join('')); return i < l.length ? wait(ms / l.length, id).then(next) : Promise.resolve(); })();
  }

  var STEPS = [
    [6000, 'You answer in English. This café is invented.', function (id) { A.go('place'); look($('#p-place fieldset')); hot($('#name')); put('#name', ''); put('#nameZh', ''); return wait(700, id).then(function () { return type('#name', 'Lanternfish Coffee', 1500, id); }).then(function () { hot($('#nameZh')); return type('#nameZh', '灯笼鱼咖啡', 700, id); }); }],
    [7500, 'The way is worked out, from the train to the door.', function (id) { hot(null); look($('#wayview')); $('#wayview').innerHTML = ''; return wait(500, id).then(function () { put('#station', 'SSP'); $('#wayview').innerHTML = VN.wayHTML(VN.facts(A.state()), { draw: !still }); hot($('#wayview')); }); }],
    [6500, 'Type what people come for. The word list finds the Chinese.', function (id) { put('#i0en', ''); look($('#items').parentNode); hot($('#i0en')); return wait(700, id).then(function () { return type('#i0en', 'Osmanthus latte', 1500, id); }).then(function () { hot($('#i0zh')); }); }],
    [5500, 'Three notes in Simplified Chinese, each for another visitor.', function (id) { hot(null); A.setOpen('way'); A.go('notes'); look($('#p-notes')); return wait(1600, id).then(function () { A.setOpen('quiet'); return wait(1300, id); }).then(function () { A.setOpen('half'); return wait(1200, id); }).then(function () { A.setOpen('way'); }); }],
    [7500, 'English under every line. Underlined words are your facts.', function (id) { A.setOpen('way'); look($('#open')); return wait(2600, id).then(function () { look($('#open .lines .para:nth-child(3)'), 20); return wait(2500, id); }).then(function () { look($('#open .block'), 20); }); }],
    [6000, 'Six photos to take: what, where to stand, and when.', function (id) { A.go('photos'); look($('#p-photos')); return wait(2800, id).then(function () { look($('#shots li:nth-child(3)')); }); }],
    [6000, 'A cover for each note, or the title on your own photo.', function (id) { A.go('cover'); look($('#p-cover')); return ['half', 'ticket', 'way'].reduce(function (p, s) { return p.then(function () { return wait(1500, id); }).then(function () { A.cover.style = s; A.paint(); }); }, Promise.resolve()); }],
    [7000, 'The word check marks risky words and offers safer ones.', function (id) { A.cover.style = null; A.go('check'); $('#kbad').click(); look(matchMedia('(min-width:700px)').matches ? $('#p-check') : $('.result')); hot($('#marked')); return wait(3300, id).then(function () { hot($('#kall')); return wait(900, id); }).then(function () { if (!still) { $('#kall').click(); $('#toast').hidden = true; } hot($('#marked')); }); }],
    [4500, 'Take the text, the covers and a four-week plan with you.', function () { hot(null); A.go('take'); look($('#p-take')); return Promise.resolve(); }]
  ];
  VN.TOUR_MS = STEPS.reduce(function (t, s) { return t + s[0]; }, 0);

  function build() {
    if (bar) bar.remove(); bar = document.createElement('section'); bar.className = 'tourbar'; bar.setAttribute('aria-label', 'Tour');
    bar.innerHTML = '<div class="dots" aria-hidden="true">' + STEPS.map(function () { return '<i><b></b></i>'; }).join('') + '</div><p class="cap" aria-live="polite"></p><div class="row"><button type="button" class="btn small" data-t="pause">' + (still ? 'Next' : 'Pause') + '</button><button type="button" class="btn plain small" data-t="skip">Skip the tour</button></div>';
    document.body.appendChild(bar);
    bar.onclick = function (e) {
      var b = e.target.closest('[data-t]'), k = b && b.getAttribute('data-t'); if (!k) return;
      if (k === 'pause' && !still) { paused = !paused; b.textContent = paused ? 'Go on' : 'Pause'; document.documentElement.classList.toggle('halt', paused); }
      else if (k === 'pause') step(at + 1); else if (k === 'skip') end(); else if (k === 'again') start(); else close(k === 'own');
    };
  }
  var at = 0;
  function step(i) {
    if (i >= STEPS.length) return end();
    at = i; var id = ++run, s = STEPS[i], left = 0; $('.cap', bar).textContent = s[1];
    VN.$$('.dots b', bar).forEach(function (b, k) { b.style.width = k < i || (still && k === i) ? '100%' : '0'; });
    s[2](id); if (still) return;
    var b = VN.$$('.dots b', bar)[i], last = performance.now();
    (function tick(n) { if (id !== run) return; n = performance.now(); if (!paused) left += n - last; last = n; b.style.width = Math.min(100, left / s[0] * 100) + '%'; if (left >= s[0]) step(i + 1); else requestAnimationFrame(tick); })();
  }
  function restore() { VN.touring = false; if (kept) { var k = kept; kept = null; A.cover.style = null; $('#ktitle').value = k.t; $('#kbody').value = k.b; A.runCheck(); A.mine(k.mine); A.use(k.S); } }
  function start() {
    still = VN.still(); paused = false;
    if (!kept) kept = { S: A.state(), mine: A.mine(), t: $('#ktitle').value, b: $('#kbody').value };
    VN.touring = true; document.documentElement.classList.add('touring'); A.use(A.copyOf(VN.SAMPLES.cafe)); build(); step(0);
  }
  function end() {
    run++; hot(null); paused = false; document.documentElement.classList.remove('halt'); restore(); A.go('notes'); look($('#p-notes'));
    bar.classList.add('end'); bar.innerHTML = '<p class="cap" tabindex="-1">Your turn</p><p>Put in your own place. It is free, and nothing you type leaves this browser.</p><div class="row"><button type="button" class="btn lamp" data-t="own">Use my own place</button><button type="button" class="btn plain" data-t="close">Look around</button></div><div class="row"><button type="button" class="btn small" data-t="again">Watch again</button><a class="btn small" href="index.html#prices">See the prices</a></div>';
    $('.cap', bar).focus({ preventScroll: true });
  }
  function close(own) {
    run++; if (bar) bar.remove(); bar = null; document.documentElement.classList.remove('touring', 'halt'); restore();
    if (location.hash === '#tour') try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    if (own) { if (A.state().sample) $('#own').click(); else A.go('place', 'focus'); } else $('#t-notes').focus({ preventScroll: true });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bar && !bar.classList.contains('end')) end(); });
  $('#playtour').addEventListener('click', start);
  window.addEventListener('hashchange', function () { if (location.hash === '#tour' && !bar) start(); });
  VN.tour = { start: start, end: end, step: step };
  document.addEventListener('vn-ready', function () { if (location.hash === '#tour') start(); });
  if (VN.loaded && location.hash === '#tour') start();
})(window.VN = window.VN || {});
;