/* brief.js */
/* FiveDaySite: the brief. One A4 page made from the same answers, shown only on paper. */
window.FDS = window.FDS || {};
FDS.brief = function (st, notes, missing) {
  var e = FDS.esc, x = FDS.texts(st), a = {}, p = FDS.colour.palette(st.a.colour), box = document.getElementById('brief');
  Object.keys(st.a).forEach(function (k) { a[k] = FDS.tidy(st.a[k]); });
  function part(title, list, tag) {
    list = list.filter(Boolean);
    return list.length ? '<section><h2>' + title + '</h2>' + (tag === 'ol' && list.length > 1 ? '<ol>' + list.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ol>' : list.map(function (t) { return '<p>' + e(t) + '</p>'; }).join('')) + '</section>' : '';
  }
  var days = [['Mon', 'Words', 'mon'], ['Tue', 'Layout', 'tue'], ['Wed', 'Colour and pictures', 'wed'], ['Thu', 'Checks and domain', 'thu'], ['Fri', 'Live and handover', 'fri']];
  box.innerHTML = '<header><p>Website brief</p><h1>' + e(a.name || 'No name yet') + '</h1><p>' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + (st.sample ? '. Sample data, invented company.' : '') + '</p></header>' +
    '<div class="cols"><div>' + part('What we do', [a.what]) + part('For whom', [a.who]) + part('The problem', [a.problem]) + part('How it works', [a.s1, a.s2, a.s3], 'ol') + part('True today', [a.f1, a.f2, a.f3]) + part('Price or first step', [a.price]) + part('Contact', [a.email, a.phone, a.place, a.hours]) + '</div>' +
    '<div><section><h2>Look</h2><div class="chip" style="background:' + p.brand + ';color:' + p.onBrand + '">' + p.brand + '</div><p>' + FDS.DESIGNS[st.design].name + '. ' + FDS.DESIGNS[st.design].about + '</p><p>' + (p.onBrand === '#ffffff' ? 'White' : 'Black') + ' text on the colour, contrast ' + p.ratio.toFixed(1) + ' to 1.</p><p>Headings in ' + (st.lang === 'fr' ? 'French' : 'English') + '.</p></section>' +
    (missing.length ? part('Not answered yet', [missing.join(', ')]) : '') +
    (notes.length ? '<section><h2>Still to improve</h2>' + notes.slice(0, 5).map(function (n) { return '<p><b>' + e(n.title) + '.</b> ' + e(n.text) + '</p>'; }).join('') + (notes.length > 5 ? '<p>And ' + (notes.length - 5) + ' more in the tool.</p>' : '') + '</section>' : '') +
    '<section><h2>To collect before day one</h2><ul class="todo"><li>Logo, if there is one</li><li>Pictures that you took or are allowed to use</li><li>Final prices and opening hours</li><li>The domain name you own or want</li></ul></section></div></div>' +
    '<footer><ol>' + days.map(function (d) { return '<li style="border-color:var(--' + d[2] + ')"><b>' + d[0] + '</b>' + d[1] + '</li>'; }).join('') + '</ol><p>Made with the free draft tool of FiveDaySite.</p></footer>';
  /* Long answers: make the type smaller until everything fits on one sheet. */
  box.classList.add('measure');
  for (var z = 100; z > 45; z -= 3) { box.style.fontSize = (z / 100 * 10.5) + 'pt'; if (box.scrollHeight <= box.clientHeight + 1) break; }
  box.classList.remove('measure');
};
;
/* app.js */
/* FiveDaySite: the tool. Questions on one side, the live page on the other.
   There is one state object. The form and the preview both write to it and are both drawn from it. */
(function () {
  var $ = function (id) { return document.getElementById(id); }, esc = FDS.esc, KEY = 'fivedaysite-draft';
  var EMPTY = { what: '', who: '', problem: '', s1: '', s2: '', s3: '', f1: '', f2: '', f3: '', price: '', email: '', phone: '', place: '', hours: '', name: '', colour: '#1f43a8' };
  var SWATCHES = [['#1f43a8', 'Cobalt'], ['#7a1f3d', 'Burgundy'], ['#ffd400', 'Yellow'], ['#0b6b4f', 'Green'], ['#e4572e', 'Orange'], ['#a9c5b4', 'Sage'], ['#5b3a8e', 'Violet'], ['#111111', 'Black']];

  var Q = [
    { id: 'what', short: 'What you do', ask: 'What do you do?', hint: 'One sentence. Start with the action: we repair, I teach, we sell.', key: 'what.0' },
    { id: 'who', short: 'Who it is for', ask: 'Who is it for?', hint: 'The kind of person or company that would call you first.', key: 'who' },
    { id: 'problem', short: 'The problem', ask: 'What goes wrong without you?', hint: 'One moment from their day. Leave yourself out of it for now.', key: 'problem.0' },
    { id: 'steps', short: 'Three steps', ask: 'How does it work, in three steps?', hint: 'Start each step with a verb. Two steps are fine too.', key: 's1', labels: { s1: 'First', s2: 'Then', s3: 'Finally' } },
    { id: 'facts', short: 'True today', ask: 'What is already true today?', hint: 'Facts a stranger could check: years, a diploma, a material, a rule you follow. Leave a line empty if you have nothing. The tool never fills it for you.', key: 'f1', labels: { f1: 'Fact 1', f2: 'Fact 2', f3: 'Fact 3' } },
    { id: 'price', short: 'Price or start', ask: 'What does it cost, or how do people start?', hint: 'One number, or one easy first step.', key: 'price.0' },
    { id: 'contact', short: 'Contact', ask: 'How do people reach you?', hint: 'Only fill in what you want to be public.', key: 'email', labels: { email: 'Email', phone: 'Phone', place: 'Where', hours: 'When' } },
    { id: 'name', short: 'Name and colour', ask: 'What is the name, and which colour is yours?', hint: '', key: 'name', labels: { name: 'Company name', colour: 'Colour' } }
  ];

  var st = fresh('clay'), at = 0, device = 'phone', view = 'ask', lastSeen = '', undoState = null, wide = window.matchMedia('(min-width: 1000px)');
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function fresh(id) {
    var s = FDS.SAMPLES[id];
    return { a: Object.assign({}, EMPTY, s ? s.a : {}), t: {}, lang: 'en', design: s ? s.design : 'letter', kept: {}, sample: s ? id : '' };
  }

  /* ---------- remember the draft in this browser ---------- */
  function save() {
    if (st.sample || api.touring) return;
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* private window: the draft lives until the tab closes */ }
  }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY));
      if (!o || !o.a) return false;
      var n = fresh('');
      Object.keys(EMPTY).forEach(function (k) { if (typeof o.a[k] === 'string') n.a[k] = o.a[k].slice(0, 600); });
      if (FDS.DESIGNS[o.design]) n.design = o.design;
      n.lang = o.lang === 'fr' ? 'fr' : 'en';
      Object.keys(FDS.HEADINGS.en).forEach(function (k) { if (o.t && typeof o.t[k] === 'string') n.t[k] = o.t[k].slice(0, 200); });
      Object.keys(o.kept || {}).forEach(function (k) { n.kept[k] = 1; });
      st = n; return true;
    } catch (e) { return false; }
  }
  function mine() { if (st.sample) { st.sample = ''; drawData(); } }

  /* ---------- the line above the tool ---------- */
  function drawData(back) {
    $('dataText').innerHTML = api && api.touring ? '<b>Sample data.</b> The tour uses an invented company.' : st.sample ? '<b>Sample data.</b> ' + esc(st.a.name) + ' is invented.' : back ? 'Your draft from last time is back.' : 'This is your own draft.';
    $('own').hidden = !st.sample; $('clear').hidden = !!st.sample; $('sample').value = st.sample;
  }

  /* ---------- questions ---------- */
  function field(k, label, rows) {
    var v = esc(st.a[k]), base = 'id="f-' + k + '" data-f="' + k + '" aria-describedby="n-' + k + '"', max = k === 'what' || k === 'problem' || k === 'price' ? 400 : 160;
    var type = k === 'email' ? 'type="email" inputmode="email" autocomplete="email"' : k === 'phone' ? 'type="tel" autocomplete="tel"' : k === 'name' ? 'type="text" autocomplete="organization"' : 'type="text"';
    return '<div class="field"><label for="f-' + k + '"' + (label ? '' : ' class="sr"') + '>' + esc(label || Q[at].ask) + '</label>' +
      (rows ? '<textarea ' + base + ' rows="' + rows + '" maxlength="' + max + '">' + v + '</textarea>' : '<input ' + type + ' ' + base + ' maxlength="' + max + '" value="' + v + '">') + '<div class="notes" id="n-' + k + '" aria-live="polite"></div></div>';
  }
  function drawQuestion() {
    var q = Q[at], fields = FDS.QUESTIONS[at].fields, h = '<p class="num" aria-hidden="true">' + (at + 1) + '</p><h2 id="ask-title" tabindex="-1">' + q.ask + '</h2>' + (q.hint ? '<p class="hint">' + q.hint + '</p>' : '');
    fields.forEach(function (k) {
      if (k === 'colour') h += '<fieldset class="field colour"><legend>Colour</legend><div class="swatches">' + SWATCHES.map(function (s) { return '<button type="button" data-swatch="' + s[0] + '" aria-label="' + s[1] + '" style="background:' + s[0] + '"></button>'; }).join('') +
        '</div><div class="own"><label for="f-colour">Any other colour</label><input type="color" id="f-colour" data-f="colour"><label for="hex" class="sr">Colour code</label><input type="text" id="hex" maxlength="24" spellcheck="false" autocomplete="off"></div><p class="read" id="read" aria-live="polite"></p></fieldset>';
      else h += field(k, q.labels && q.labels[k], q.labels ? 0 : 3);
    });
    $('q').innerHTML = h;
    if (at === 7) drawColour();
    fields.forEach(drawNotes); grow();
    $('back').hidden = at === 0;
    $('next').textContent = at < 7 ? 'Next: ' + Q[at + 1].short.toLowerCase() : 'See the whole page';
    drawSteps(); mark(true);
  }
  function drawSteps() {
    $('steps8').innerHTML = Q.map(function (q, i) {
      var s = FDS.stateOf(FDS.QUESTIONS[i], st.a, st.kept);
      return '<li><button type="button" data-go="' + i + '" class="' + s + '"' + (i === at ? ' aria-current="step"' : '') + ' aria-label="Question ' + (i + 1) + ', ' + q.short + ': ' + { empty: 'not answered', push: 'has a suggestion', ok: 'answered' }[s] + '">' + (i + 1) + '</button></li>';
    }).join('');
  }
  function drawNotes(k) {
    var box = $('n-' + k); if (!box) return;
    var r = FDS.check(k, st.a[k], st.a, st.kept), show = r.notes.slice(0, 2), h = show.map(function (n) {
      return '<div class="note"><p><b>' + esc(n.title) + '</b> ' + esc(n.text) + '</p><p class="acts">' + (n.fix ? '<button type="button" data-fix="' + esc(n.id) + '" data-of="' + k + '">' + esc(n.fix.label) + '</button>' : '') + '<button type="button" class="keep" data-keep="' + esc(n.id) + '" data-of="' + k + '">Keep mine</button></p></div>';
    }).join('');
    if (r.notes.length > 2) h += '<p class="more">' + (r.notes.length - 2) + ' more after ' + (show.length > 1 ? 'these' : 'this') + '.</p>';
    if (!h && r.state === 'ok' && /^(what|who|problem|price)$/.test(k)) h = '<p class="fineNote">Clear. Nothing to change.</p>';
    if (box.innerHTML !== h) box.innerHTML = h;
  }
  function drawColour() {
    var p = FDS.colour.palette(st.a.colour), hex = $('hex');
    if (!hex) return;
    $('f-colour').value = p.brand; if (document.activeElement !== hex) hex.value = p.brand;
    document.querySelectorAll('[data-swatch]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.swatch === p.brand); });
    $('read').innerHTML = '<span style="background:' + p.brand + ';color:' + p.onBrand + '">' + (p.onBrand === '#ffffff' ? 'White' : 'Black') + ' text</span> chosen for you, because it is the easier one to read on this colour.' + (p.ink !== p.brand ? ' Links on white use <span style="color:' + p.ink + ';background:#fff">a darker shade</span>.' : '');
  }
  function grow() { document.querySelectorAll('.q textarea').forEach(function (t) { t.style.height = 'auto'; t.style.height = Math.min(320, t.scrollHeight + 4) + 'px'; }); }

  function go(i, focus) {
    at = Math.max(0, Math.min(7, i)); drawQuestion();
    if (focus) $('ask-title').focus({ preventScroll: true });
    if (!wide.matches && focus) { var t = $('desk').getBoundingClientRect().top; if (t < 0) window.scrollTo(0, window.scrollY + t - 60); }
  }

  /* one answer changed in the form */
  var wait = {};
  function set(k, v, quick) {
    if (k === 'colour') { v = FDS.colour.clean(v); if (!v) return; }
    mine(); st.a[k] = v;
    if (k === 'colour') drawColour();
    clearTimeout(wait[k]);
    wait[k] = setTimeout(function () { drawNotes(k); drawSteps(); drawTake(); }, quick ? 0 : 450);
    render(); save();
  }

  /* ---------- the page itself, inside a frame ---------- */
  var page = $('page'), doc = null;
  var EDITCSS = 'html{scroll-behavior:auto!important}[data-k]{cursor:text;overflow-wrap:anywhere!important}[data-k]:hover{outline:2px dashed currentColor;outline-offset:4px}[data-k]:focus{outline:2px solid currentColor;outline-offset:4px}[data-k].now{outline:2px dashed currentColor;outline-offset:4px}[data-k]:empty::before{content:"\\200b"}';
  /* Redraw after an edit, but not while the next sentence is already being edited. */
  var dirty = false;
  function tidyUp() { var on = doc.activeElement; if (dirty && !(on && on.dataset && on.dataset.k && doc.hasFocus())) { dirty = false; render(); } }
  function start(then) {
    page.onload = function () {
      doc = page.contentDocument;
      doc.addEventListener('click', function (e) {
        var a = e.target.closest('a'); if (!a) return;
        e.preventDefault();
        var h = a.getAttribute('href') || '';
        if (h.charAt(0) === '#' && !e.target.closest('[data-k]')) { var t = doc.getElementById(h.slice(1)); if (t) t.scrollIntoView(); }
      });
      doc.addEventListener('focusin', function (e) { var el = e.target.closest('[data-k]'); if (el) el.dataset.other = FDS.other(st, el.dataset.k); });
      doc.addEventListener('input', function (e) {
        var el = e.target.closest('[data-k]'); if (!el) return;
        mine();
        var f = FDS.put(st, el.dataset.k, el.textContent, el.dataset.other), i = $('f-' + f);
        if (i && i.value !== st.a[f]) { i.value = st.a[f]; grow(); }
        if (st.a[f] != null) { drawNotes(f); drawSteps(); drawTake(); }
        el.dataset.dirty = 1; save();
      });
      doc.addEventListener('focusout', function (e) { if (e.target.closest && e.target.closest('[data-dirty]')) dirty = true; setTimeout(tidyUp, 0); });
      doc.addEventListener('keydown', function (e) { if (e.target.closest('[data-k]') && (e.key === 'Enter' || e.key === 'Escape')) { e.preventDefault(); e.target.blur(); } });
      doc.addEventListener('paste', function (e) {
        if (!e.target.closest || !e.target.closest('[data-k]')) return;
        e.preventDefault(); doc.execCommand('insertText', false, FDS.tidy((e.clipboardData || window.clipboardData).getData('text')).slice(0, 400));
      });
      page.onload = null; render(); size(); mark(true); if (then) then();
    };
    page.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
      [].map.call(document.querySelectorAll('link.f'), function (l) { return '<link rel="stylesheet" href="' + l.href + '">'; }).join('') + '<style id="look"></style><style>' + EDITCSS + '</style></head><body></body></html>';
  }
  function render() {
    if (!doc) return;
    var b = FDS.build(st, { edit: true }), win = page.contentWindow, y = win.scrollY;
    doc.documentElement.lang = st.lang;
    if (doc.getElementById('look').textContent !== b.css) doc.getElementById('look').textContent = b.css;
    doc.body.innerHTML = b.body;
    doc.querySelectorAll('[data-k]').forEach(function (el) {
      try { el.contentEditable = 'plaintext-only'; } catch (e) { el.contentEditable = 'true'; }
      el.spellcheck = false;
    });
    win.scrollTo(0, y);
    var none = !Object.keys(FDS.texts(st)).some(function (k) { return k !== 'h' && k.slice(0, 2) !== 't.' && FDS.texts(st)[k]; });
    $('blank').hidden = !none; doc.body.hidden = none;
    $('pageTitle').textContent = b.title;
    mark(!wide.matches && view === 'ask');
    document.querySelectorAll('[data-design]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.design === st.design); });
    $('designAbout').textContent = FDS.DESIGNS[st.design].about; $('lang').value = st.lang;
    drawTake();
  }
  /* Show which part of the page belongs to the question on screen. */
  function mark(jump) {
    if (!doc) return;
    doc.querySelectorAll('.now').forEach(function (e) { e.classList.remove('now'); });
    if (view !== 'ask' && !wide.matches) return;
    var first = null;
    FDS.QUESTIONS[at].fields.forEach(function (f) {
      doc.querySelectorAll('[data-k="' + f + '"],[data-k^="' + f + '."]').forEach(function (e) { e.classList.add('now'); first = first || e; });
    });
    if (jump) {
      var y = first && (at || !wide.matches) ? first.getBoundingClientRect().top + page.contentWindow.scrollY - (wide.matches ? 160 : 60) : 0;
      page.contentWindow.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
    }
  }
  function size() {
    var box = $('stage'), W = box.clientWidth, slice = !wide.matches && view === 'ask', dev = device === 'desk' && !slice ? 1280 : 390;
    if (!W) return;
    var w = dev === 390 ? Math.min(W, wide.matches ? 390 : W) : W, sc = w / dev;
    if (sc > 1.15 && dev === 390) { w = 448; sc = w / dev; }
    var top = $('screen').getBoundingClientRect().top + window.scrollY - (wide.matches ? $('look').getBoundingClientRect().top + window.scrollY : 0);
    var H = slice ? 250 : wide.matches ? Math.max(420, window.innerHeight - top - 22) : Math.max(380, window.innerHeight - (api.touring ? 330 : 170));
    if (dev === 1280) H = Math.min(H, w * 0.95);
    $('frame').style.width = w + 'px'; $('screen').style.height = H + 'px';
    page.style.width = dev + 'px'; page.style.height = H / sc + 'px'; page.style.transform = 'scale(' + sc + ')';
    document.querySelectorAll('[data-device]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.device === device); });
  }
  function show(v, focus) {
    view = v; $('desk').dataset.view = v; document.body.classList.toggle('deep', v !== 'ask');
    ['ask', 'look', 'take'].forEach(function (x) { var t = $('tab-' + x); t.setAttribute('aria-selected', x === v); t.tabIndex = x === v ? 0 : -1; if (focus && x === v) t.focus(); });
    size(); mark(v === 'ask'); if (v === 'look' && doc) page.contentWindow.scrollTo(0, 0);
  }

  /* ---------- take it with you ---------- */
  /* The font rules are copied from this page's own style files, so the download looks like the preview. */
  function fontCSS(names) {
    var out = [];
    [].forEach.call(document.styleSheets, function (s) {
      if (!s.ownerNode || s.ownerNode.className !== 'f') return;
      try { [].forEach.call(s.cssRules, function (r) { if (r.style && names.indexOf(r.style.fontFamily.replace(/["']/g, '')) >= 0) out.push(r.cssText); }); } catch (e) { /* opened from a disk: the browser keeps the rules to itself */ }
    });
    return out.join('\n');
  }
  function openNotes() {
    var n = [];
    Q.forEach(function (q, i) { FDS.QUESTIONS[i].fields.forEach(function (f) { FDS.check(f, st.a[f], st.a, st.kept).notes.forEach(function (x) { n.push({ q: i, f: f, title: x.title, text: x.text }); }); }); });
    return n;
  }
  function missing() { return Q.filter(function (q, i) { return FDS.stateOf(FDS.QUESTIONS[i], st.a, st.kept) === 'empty'; }).map(function (q) { return q.short; }); }
  function drawTake() {
    var n = openNotes(), m = missing(), h = '';
    if (m.length === 8) h = 'Nothing written yet.';
    else {
      h = m.length ? 'Left out, because empty: ' + m.join(', ').toLowerCase() + '. ' : 'All eight questions are answered. ';
      if (n.length) h += '<button type="button" class="link" data-go="' + n[0].q + '">' + (n.length === 1 ? 'One suggestion is' : n.length + ' suggestions are') + ' still open</button>';
    }
    if ($('open').innerHTML !== h) $('open').innerHTML = h;
    ['save', 'print', 'words'].forEach(function (b) { $(b).disabled = m.length === 8; });
    var f = fontCSS(FDS.DESIGNS[st.design].fonts);
    $('fontNote').textContent = /url\("?https?:/.test(f) ? 'Online, the file loads its typeface from the public font library jsDelivr. Without internet it uses a similar one from your device.' : f ? 'The typeface is inside the file.' : 'This copy of the tool was opened from a disk, so the file uses a similar typeface from your device.';
    $('send').href = FDS.mailto('FiveDaySite: ' + (FDS.tidy(st.a.name) || 'my draft'), 'Hello Gabriel,\n\nHere is my draft. I would like to talk about the five days.\n\n' + words().slice(0, 1300) + '\n\nDesign: ' + FDS.DESIGNS[st.design].name + ', colour ' + FDS.colour.palette(st.a.colour).brand + '\n');
  }
  function words() {
    return Q.map(function (q, i) {
      var v = FDS.QUESTIONS[i].fields.filter(function (f) { return f !== 'colour' && FDS.tidy(st.a[f]); }).map(function (f) { return FDS.tidy(st.a[f]); });
      return v.length ? q.short + '\n' + v.join('\n') : '';
    }).filter(Boolean).join('\n\n');
  }
  function fileName(ext) { return (FDS.tidy(st.a.name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 50) || 'my-website') + ext; }
  function download(name, text, type) {
    var a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type: type }));
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }
  var toastT;
  function toast(text, undo) {
    var t = $('toast'); t.hidden = false; t.firstElementChild.textContent = text; t.lastElementChild.hidden = !undo; undoState = undo || null;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, undo ? 9000 : 3500);
  }
  function swap(next, text) {
    var was = copy(st); st = next; drawData(); go(0); render(); save(); toast(text, was);
  }
  function forget() { try { localStorage.removeItem(KEY); } catch (e) { /* nothing was stored */ } }

  /* ---------- wiring ---------- */
  Object.keys(FDS.SAMPLES).forEach(function (k) { $('sample').insertAdjacentHTML('beforeend', '<option value="' + k + '">' + FDS.SAMPLES[k].label + '</option>'); });
  $('designs').innerHTML = Object.keys(FDS.DESIGNS).map(function (k) { return '<button type="button" class="d-' + k + '" data-design="' + k + '">' + FDS.DESIGNS[k].name + '</button>'; }).join('');
  document.addEventListener('input', function (e) {
    var f = e.target.dataset && e.target.dataset.f;
    if (f) { set(f, e.target.value); grow(); } else if (e.target.id === 'hex') set('colour', e.target.value);
  });
  document.addEventListener('focusout', function (e) { var f = e.target.dataset && e.target.dataset.f; if (f && f !== 'colour') { clearTimeout(wait[f]); wait[f] = setTimeout(function () { drawNotes(f); drawSteps(); drawTake(); }, 300); } /* later, so that the button being pressed does not move */ if (e.target.id === 'hex') drawColour(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.go) { if (!wide.matches && view !== 'ask') show('ask'); go(+d.go, true); }
    else if (d.swatch) set('colour', d.swatch);
    else if (d.design) { st.design = d.design; render(); mark(true); save(); }
    else if (d.device) { device = d.device; size(); }
    else if (d.fix || d.keep) {
      var k = d.of, n = FDS.check(k, st.a[k], st.a, st.kept).notes.filter(function (x) { return x.id === (d.fix || d.keep); })[0];
      if (d.keep) st.kept[k + ':' + d.keep] = 1; else if (n && n.fix) { mine(); st.a[k] = n.fix.to; $('f-' + k).value = n.fix.to; }
      drawNotes(k); drawSteps(); grow(); render(); save(); $('f-' + k).focus({ preventScroll: true });
    }
  });
  $('next').onclick = function () { if (at < 7) go(at + 1, true); else if (!wide.matches) { show('look', true); window.scrollTo(0, 0); } else { page.contentWindow.scrollTo(0, 0); $('take').scrollIntoView({ block: 'nearest' }); } };
  $('back').onclick = function () { go(at - 1, true); };
  $('own').onclick = function () { swap(fresh(''), 'The sample is cleared.'); $('f-what').focus(); };
  $('sample').onchange = function () { if (this.value) swap(fresh(this.value), 'Sample loaded.'); };
  $('clear').onclick = function () { swap(fresh('clay'), 'Your data is cleared from this browser.'); forget(); };
  $('lang').onchange = function () { st.lang = this.value; st.t = {}; render(); save(); };
  $('toast').lastElementChild.onclick = function () { if (undoState) { st = undoState; drawData(); go(at); render(); save(); $('toast').hidden = true; } };
  $('save').onclick = function () { var n = fileName('.html'); download(n, FDS.file(st, fontCSS(FDS.DESIGNS[st.design].fonts)), 'text/html;charset=utf-8'); toast('Downloaded: ' + n); };
  $('words').onclick = function () { FDS.copy(words(), function (ok) { toast(ok ? 'All the words are copied.' : 'This browser did not allow copying. Print the brief instead.'); }); };
  $('print').onclick = function () { FDS.brief(st, openNotes(), missing()); window.print(); };
  window.addEventListener('beforeprint', function () { FDS.brief(st, openNotes(), missing()); });
  ['ask', 'look', 'take'].forEach(function (v, i, all) {
    $('tab-' + v).onclick = function () { show(v); };
    $('tab-' + v).onkeydown = function (e) { var n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); show(all[(i + n + 3) % 3], true); } };
  });
  window.addEventListener('resize', size);
  if (wide.addEventListener) wide.addEventListener('change', function () { size(); mark(true); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { grow(); size(); });

  /* ---------- what the tour may use ---------- */
  var api = FDS.app = {
    touring: false, start: null,
    get: function () { return copy(st); }, put: function (s) { st = copy(s); drawData(); go(at); render(); },
    fresh: fresh, go: go, show: show, set: function (k, v) { st.a[k] = v; var i = $('f-' + k); if (i) { i.value = v; grow(); } render(); if (k === 'colour') drawColour(); },
    notes: function (k) { drawNotes(k); drawSteps(); }, design: function (d) { st.design = d; render(); mark(); }, device: function (d) { device = d; size(); },
    page: function () { return doc; }, wide: function () { return wide.matches; }, lang: function (l) { st.lang = l; render(); }, state: function () { return st; }, load: load, drawData: drawData, size: size
  };
  /* The home page may send the first sentence along: app.html#w=We%20make%20bowls */
  var sent = /^#w=(.+)/.exec(location.hash), back = location.hash !== '#tour' && !sent && load();
  if (sent) {
    st = fresh('');
    try { st.a.what = FDS.tidy(decodeURIComponent(sent[1])).slice(0, 400); } catch (e) { /* a broken link simply starts empty */ }
    history.replaceState(null, '', location.pathname + location.search); save();
  }
  if (wide.matches) device = 'desk';
  drawData(back); drawQuestion();
  start(function () { if (api.start) api.start(); });
})();
;
/* tour.js */
/* FiveDaySite: the self-playing tour (app.html#tour).
   It drives the real tool, not a recording. "beat" is a moment to look at: it lasts some
   seconds, or, for people who asked their device for less motion, until they press Next. */
(function () {
  var app = FDS.app, box = document.getElementById('tour'), main = document.querySelector('main'), $ = function (id) { return document.getElementById(id); };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)'), run = 0, paused = false, nextBeat = null, had = false, STEPS = 9;
  var S = FDS.SAMPLES.clay;

  function STOP() {}
  function draw() {
    box.className = 'tour'; box.hidden = false;
    box.innerHTML = '<div class="ticks" aria-hidden="true">' + new Array(STEPS + 1).join('<i></i>') + '</div><p class="cap" id="cap" role="status"></p><div class="row"><span>Sample data, invented company</span><div><button type="button" class="link" id="hold">' + (still.matches ? 'Next' : 'Pause') + '</button><button type="button" class="link" id="skip">Skip</button></div></div>';
    $('skip').onclick = end;
    $('hold').onclick = function () {
      if (still.matches) { if (nextBeat) nextBeat(); return; }
      paused = !paused; this.textContent = paused ? 'Play' : 'Pause';
    };
    box.tabIndex = -1; box.focus({ preventScroll: true });
  }
  function say(i, text) {
    $('cap').textContent = text;
    [].forEach.call(box.querySelectorAll('.ticks i'), function (t, k) { t.className = k <= i ? 'on' : ''; });
  }
  /* Time that stops when the tour is paused or the tab is hidden. each(0..1) is called while it runs. */
  function time(ms, each) {
    var me = run;
    return new Promise(function (ok, no) {
      var last = null, sum = 0;
      function tick(now) {
        if (me !== run) return no(STOP);
        if (last !== null && !paused) sum += Math.min(100, now - last);
        last = now; if (each) each(Math.min(1, sum / ms));
        if (sum >= ms) ok(); else requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  function wait(ms) { return still.matches ? Promise.resolve() : time(ms); }
  function beat(ms) {
    if (!still.matches) return time(ms);
    var me = run;
    return new Promise(function (ok, no) { nextBeat = function () { nextBeat = null; if (me === run) ok(); else no(STOP); }; });
  }
  function type(key, text, ms) {
    if (still.matches) { app.set(key, text); return Promise.resolve(); }
    var n = -1;
    return time(ms, function (t) { var k = Math.round(t * text.length); if (k !== n) { n = k; app.set(key, text.slice(0, k)); } });
  }
  function pan(to, ms) {
    var w = $('page').contentWindow, from = w.scrollY, html = app.page().documentElement; html.style.scrollBehavior = 'auto';
    if (still.matches) return Promise.resolve();
    return time(ms, function (t) { w.scrollTo(0, from + (to - from) * (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)); });
  }
  function spot(el) { [].forEach.call(document.querySelectorAll('.spot'), function (e) { e.classList.remove('spot'); }); if (el) el.classList.add('spot'); }
  function press(el) { spot(el); return wait(450); }
  function top() { $('page').contentWindow.scrollTo({ top: 0, behavior: 'instant' }); }

  async function play() {
    var a = S.a, i;
    app.touring = true; document.body.classList.add('touring'); main.inert = true; paused = false; window.scrollTo(0, 0);
    draw();
    /* 1. the result first */
    app.put(app.fresh('clay')); app.device(app.wide() ? 'desk' : 'phone'); app.show('look'); top();
    say(0, 'A company website like this one starts with eight short answers.');
    await beat(1600); await pan(520, 2000); await wait(300);
    /* 2. typing */
    app.put(app.fresh('')); app.design('catalogue'); app.set('colour', a.colour); app.set('name', a.name); app.show('ask'); app.go(0);
    say(1, 'Say what you do. Your page builds itself as you type.');
    spot($('f-what')); await wait(500); await type('what', a.what, 3400); app.notes('what'); await beat(1500);
    /* 3. the gentle push */
    app.go(1); spot($('f-who')); say(2, 'Vague answers get a gentle push.');
    await wait(400); await type('who', 'Businesses', 800); await wait(250); app.notes('who'); spot($('n-who')); await beat(3400);
    say(2, 'Now the reader knows it is about them.');
    spot($('f-who')); await type('who', a.who, 1900); app.notes('who'); await beat(1500);
    /* 4. the other answers */
    say(3, 'The other answers go quickly. Empty lines are simply left out.');
    var rest = [['problem'], ['s1', 's2', 's3'], ['f1', 'f2', 'f3'], ['price'], ['email', 'phone', 'place', 'hours']];
    for (i = 0; i < rest.length; i++) {
      app.go(i + 2); spot(null); rest[i].forEach(function (k) { app.set(k, a[k]); app.notes(k); }); app.go(i + 2);
      if (i === 4) await beat(1100); else await wait(1050);
    }
    /* 5. three designs */
    app.show('look'); top(); say(4, 'Same words, three different designs.');
    var d = ['letter', 'poster', 'catalogue'];
    for (i = 0; i < 3; i++) {
      await press(document.querySelector('[data-design="' + d[i] + '"]')); app.design(d[i]); top();
      await wait(700); await pan(i === 2 ? 300 : 420, 900); await beat(500); top();
    }
    /* 6. colour */
    app.design('poster'); top(); spot(null); say(5, 'Any colour works. The text turns black or white, whichever reads better.');
    var c = ['#ffd400', '#7a1f3d', '#a9c5b4', a.colour];
    for (i = 0; i < 4; i++) { app.set('colour', c[i]); await (i === 0 || i === 1 ? beat(1300) : wait(1100)); }
    /* 7. edit on the page */
    app.design('catalogue'); app.show('look'); say(6, 'Press any sentence on the page and rewrite it.');
    var y = 0, h = app.page().querySelector('[data-k="what.0"]'); if (!app.wide()) y = h.getBoundingClientRect().top + $('page').contentWindow.scrollY - 60;
    function lit() { var e = app.page().querySelector('[data-k="what.0"]'); if (e) e.classList.add('now'); }
    if (still.matches) $('page').contentWindow.scrollTo(0, y); else await pan(y, 500);
    lit(); await wait(700);
    var one = 'We make stoneware plates and bowls for restaurants, ', from = 'in small sets.', to = 'twelve at a time.', w;
    async function edit(text, n0, n1, ms) { if (still.matches) return; var last = -1; await time(ms, function (t) { w = Math.round(n0 + (n1 - n0) * t); if (w !== last) { last = w; app.set('what', one.trim() + (w ? ' ' + text.slice(0, w) : '')); lit(); } }); }
    await edit(from, from.length, 0, 500); await edit(to, 0, to.length, 1200); app.set('what', one + to); lit(); await beat(1300);
    /* 8. the other screen */
    say(7, app.wide() ? 'Check it as a phone shows it.' : 'Check it as a computer shows it.');
    await press(document.querySelector('[data-device="' + (app.wide() ? 'phone' : 'desk') + '"]')); app.device(app.wide() ? 'phone' : 'desk'); top(); await wait(900); await pan(700, 1500); await beat(700);
    /* 9. keep it */
    app.show('take'); spot($('save')); say(8, 'Download the website file and print the brief. Both are free.');
    if (app.wide()) $('take').scrollIntoView({ block: 'start', behavior: 'instant' });
    await beat(4200);
    end();
  }

  function leave() {
    app.touring = false; app.drawData(); document.body.classList.remove('touring'); main.inert = false; spot(null); window.scrollTo(0, 0);
    if (location.hash === '#tour') history.replaceState(null, '', location.pathname + location.search);
  }
  function end() {
    run++; paused = false; nextBeat = null;
    app.device(app.wide() ? 'desk' : 'phone'); app.put(app.fresh('clay')); app.go(0); app.show('look'); top(); window.scrollTo(0, 0); spot(null);
    box.className = 'tour end';
    box.innerHTML = '<div class="ticks bar5" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><h2 class="cap" id="cap" tabindex="-1">Your turn</h2><div class="ends"><button type="button" class="btn solid" id="mine">' + (had ? 'Back to my draft' : 'Start with my own words') + '</button><button type="button" class="btn" id="stay">Try it with the sample</button></div><div class="row"><a class="link" href="index.html">How the five days work</a><button type="button" class="link" id="again">Play again</button></div>';
    $('mine').onclick = function () { box.hidden = true; leave(); app.show('ask'); if (had) { app.load(); app.put(app.state()); app.drawData(true); } else $('own').click(); };
    $('stay').onclick = function () { box.hidden = true; leave(); app.go(0); app.show('ask'); app.size(); $('ask-title').focus({ preventScroll: true }); };
    $('again').onclick = begin;
    $('cap').focus({ preventScroll: true });
  }
  function begin() {
    run++; var keep = app.get(); had = app.touring ? had : !keep.sample || app.load();
    play().catch(function (e) { if (e !== STOP) { end(); throw e; } });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && app.touring && !box.classList.contains('end')) end(); });
  $('play').onclick = begin;
  app.start = function () { if (location.hash === '#tour') (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(begin); };
  window.addEventListener('hashchange', function () { if (location.hash === '#tour') begin(); });
})();
;