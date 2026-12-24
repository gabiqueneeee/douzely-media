/* art.js */
/* HamperDesk: drawings. All SVG, all made for this tool, in the six colours of the site. */
(function (root) {
  'use strict';
  var HD = root.HD = root.HD || {};
  var B = '#123a2b', G = '#2f5f4c', C = '#c6d8ca', D = '#a3bdab', W = '#fbfdfa', R = '#a51c2c', K = '#7a1220', M = '#eccb7b', N = '#d0a748', L = '#f6e3ae';
  function svg(w, h, body, cls) { return '<svg class="' + (cls || 'art') + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" focusable="false">' + body + '</svg>'; }
  function p(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>'; }
  function r(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function c(x, y, q, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '"/>'; }
  function l(d, s, w, x) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; }

  /* ---------- the six kinds of gift ---------- */
  HD.ART = {
    crate: function () { // cheese, jam, ham and crackers in a slatted crate
      return p('M20 50 L52 20 L64 50Z', L) + p('M20 50H64V58H20Z', M) + c(44, 42, 3.4, N) + c(35, 47.5, 2.2, N) + c(53, 36, 2, N)
        + r(68, 26, 21, 34, R, 3) + r(66.5, 20, 24, 8, B, 2) + r(68, 36, 21, 13, W) + l('M73 40.5H84M73 44.5H81', R, 1.6)
        + p('M92 58V33c0-5 5-9 10-9s8 4 8 9v25Z', '#c9707a') + l('M97 56V36M103 56V32', '#eab7bc', 2.4)
        + r(12, 56, 98, 11, N, 1.5) + r(12, 70, 98, 11, N, 1.5) + r(12, 84, 98, 8, N, 1.5) + r(16, 54, 7, 38, M) + r(99, 54, 7, 38, M)
        + c(19.5, 61, 1.3, B) + c(19.5, 75, 1.3, B) + c(102.5, 61, 1.3, B) + c(102.5, 75, 1.3, B);
    },
    pair: function () { // two bottles in a carrier with a handle
      function bottle(x, f, cap) { return p('M' + (x - 4.5) + ' 20h9v13c0 5 7 8 7 16v38h-23V49c0-8 7-11 7-16Z', f) + r(x - 5.5, 6, 11, 19, cap, 2) + r(x - 11.5, 53, 23, 18, W) + l('M' + (x - 6) + ' 59h12M' + (x - 4) + ' 64.5h8', cap, 1.8); }
      return r(56.5, 12, 7, 52, N) + bottle(37, B, R) + bottle(83, '#8fae7a', B) + p('M16 66H104V92H16Z', M) + p('M16 66H104V70H16Z', N) + r(52, 0, 16, 18, N, 8) + r(56, 5, 8, 6, W, 3) + r(50, 77, 20, 9, W) + l('M54 81.5h12', R, 1.8);
    },
    moon: function () { // round box, lid leaning behind, four moulded cakes, a tin of tea
      function cake(x, y) { return '<ellipse cx="' + x + '" cy="' + (y + 3.6) + '" rx="12" ry="6.6" fill="' + N + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="6.6" fill="' + L + '"/>' + l('M' + (x - 6.5) + ' ' + y + 'c3-3.4 10-3.4 13 0c-3 3.4-10 3.4-13 0M' + x + ' ' + (y - 2.6) + 'v5.2', N, 1.4); }
      return c(76, 36, 33, R) + c(76, 36, 27.5, K) + c(76, 36, 24.5, R) + l('M64 36c4-9 20-9 24 0c-4 9-20 9-24 0M76 28v16M66 31l20 10M86 31L66 41', M, 1.8)
        + r(10, 20, 23, 34, G, 2) + r(8.5, 15, 26, 8, B, 2) + r(13, 30, 17, 13, W) + l('M17 36.5h9', G, 1.8)
        + p('M8 62v16c0 8 23 14 52 14s52-6 52-14V62Z', R) + '<ellipse cx="60" cy="62" rx="52" ry="15" fill="' + K + '"/>' + cake(35, 59) + cake(63, 55) + cake(58, 67) + cake(87, 61);
    },
    drawer: function () { // an open drawer of chocolates
      var s = '', shapes = [[R, 0], [B, 1], [M, 0], [W, 1], [B, 0], [W, 0], [R, 1], [B, 1], [M, 1], [R, 0], [B, 0], [W, 1]], i, x, y;
      for (i = 0; i < 12; i++) { x = 27 + (i % 4) * 22 + (i < 4 ? 0 : 0); y = 24 + Math.floor(i / 4) * 14.5; s += shapes[i][1] ? r(x - 7, y - 4.6, 14, 9.2, shapes[i][0], 2) : '<ellipse cx="' + x + '" cy="' + y + '" rx="7.4" ry="5" fill="' + shapes[i][0] + '"/>'; if (i % 3 === 0) s += l('M' + (x - 3.5) + ' ' + (y + 1) + 'l7-2.4', shapes[i][0] === W || shapes[i][0] === M ? R : W, 1.4); }
      return p('M16 12H104L112 64H8Z', G) + p('M20 15.5H100L106.5 61H13.5Z', C) + s + r(5, 62, 110, 30, B, 2) + r(9, 66, 102, 22, G, 1.5) + r(43, 71, 34, 12, W, 1.5) + l('M50 77h20', R, 1.8) + c(26, 77, 3.4, M) + c(94, 77, 3.4, M);
    },
    'case': function () { // a small trunk with straps; a gold-topped bottle looks out
      return p('M12 44L22 12H98L108 44Z', K) + p('M18 42L26 16H94L102 42Z', R)
        + p('M74 46V34c0-4 5-6 5-12V8h8v14c0 6 5 8 5 12v12Z', B) + p('M78 20c0-7 .5-14 1-16h8c.5 2 1 9 1 16Z', M) + r(77.5, 18, 11, 3, N)
        + p('M22 46c0-12 11-19 23-19s22 7 22 19Z', W) + p('M45 46V27c12 0 22 7 22 19Z', L) + l('M45 46V27', D, 1.6)
        + r(6, 44, 108, 48, B, 4) + r(6, 44, 108, 8, G, 2) + r(24, 44, 10, 48, N) + r(86, 44, 10, 48, N) + r(22, 60, 14, 11, W, 2) + r(84, 60, 14, 11, W, 2) + r(26, 63, 6, 5, B) + r(88, 63, 6, 5, B) + l('M49 66c0-9 22-9 22 0', M, 4.6) + r(46, 64, 6, 7, N) + r(68, 64, 6, 7, N);
    },
    share: function () { // a flat box of madeleines
      function shell(x, y) { return p('M' + x + ' ' + (y + 9) + 'c-7-1-10-7-8.6-12.5S-4 -11 ' + x + ' ' + (y - 11) + 's9.400 3 8.600 7.500S' + (x + 7) + ' ' + (y + 8) + ' ' + x + ' ' + (y + 9) + 'Z', M).replace(/c-7-1-10-7-8.6-12.5S-4 -11 [\d.]+ [\d.-]+/, 'C' + (x - 7) + ' ' + (y + 8) + ' ' + (x - 11) + ' ' + (y + 1) + ' ' + (x - 9) + ' ' + (y - 5) + 'S' + (x - 4) + ' ' + (y - 11) + ' ' + x + ' ' + (y - 11)) + l('M' + x + ' ' + (y + 6) + 'V' + (y - 7) + 'M' + (x - 3) + ' ' + (y + 5) + 'L' + (x - 5.5) + ' ' + (y - 5) + 'M' + (x + 3) + ' ' + (y + 5) + 'L' + (x + 5.5) + ' ' + (y - 5), N, 1.5); }
      return p('M10 10H110V28H10Z', D) + p('M14 13H106V28H14Z', C) + l('M38 20.5H82', B, 2) + p('M6 28H114V80H6Z', W) + r(6, 28, 108, 52, C) + r(10, 32, 100, 46, W) + shell(24, 45) + shell(48, 45) + shell(72, 45) + shell(96, 45) + shell(24, 67) + shell(48, 67) + shell(72, 67) + shell(96, 67) + p('M6 78H114V92H6Z', G) + r(46, 82, 28, 6, W, 1);
    }
  };
  HD.art = function (kind) { return svg(120, 96, (HD.ART[kind] || HD.ART.crate)(), 'art'); };

  /* ---------- bakers' twine: white string with a red twist ---------- */
  HD.twine = function (d) { return '<path d="' + d + '" class="tw-o"/><path d="' + d + '" class="tw-w"/><path d="' + d + '" class="tw-r"/>'; };
  /* the little loop that ties a tag through its hole */
  HD.loop = function () { return svg(27, 44, HD.twine('M13.500 40C4 30 2 12 9 5C14 0 23 4 22 14C21 24 17 32 13.500 40'), 'loop'); };
  /* the bow. Parts are separate so that it can tie itself */
  HD.bow = function (cls) {
    return svg(128, 84, '<path class="bw-t1" d="M60 42C56 56 44 66 32 78L45 76L49 83C58 72 65 58 67 46Z" fill="' + R + '"/><path class="bw-t2" d="M68 42C72 56 84 66 96 78L83 76L79 83C70 72 63 58 61 46Z" fill="' + K + '"/>'
      + '<path class="bw-l1" d="M64 40C48 16 14 8 12 28S46 54 64 40" fill="none" stroke="' + R + '" stroke-width="11" pathLength="100"/><path class="bw-l2" d="M64 40C80 16 114 8 116 28S82 54 64 40" fill="none" stroke="' + R + '" stroke-width="11" pathLength="100"/>'
      + '<path class="bw-s" d="M56 36C46 25 32 19 24 20M72 36C82 25 96 19 104 20" fill="none" stroke="' + K + '" stroke-width="2.400" stroke-linecap="round"/>'
      + '<rect class="bw-k" x="54" y="31" width="20" height="19" rx="5" fill="' + K + '"/>', 'bow ' + (cls || ''));
  };
  HD.ribbon = function (tie) { return '<div class="ribbon' + (tie ? ' tie' : '') + '" aria-hidden="true"><i></i>' + HD.bow() + '</div>'; };
  HD.mark = function () { return svg(34, 34, p('M11 5H31V29H11L3 21V13Z', B) + c(11, 17, 3.4, '#dfeae1') + l('M17 13H27M17 21H24', '#dfeae1', 2.6), 'mark'); };
  HD.icon = {
    check: svg(20, 20, l('M4 10.5L8.500 15L16 5.500', 'currentColor', 2.6), 'ic'), plus: svg(20, 20, l('M10 3.500V16.500M3.500 10H16.500', 'currentColor', 2.4), 'ic'), minus: svg(20, 20, l('M3.500 10H16.500', 'currentColor', 2.4), 'ic'),
    left: svg(20, 20, l('M12.500 4L6.500 10L12.500 16', 'currentColor', 2.4), 'ic'), right: svg(20, 20, l('M7.500 4L13.500 10L7.500 16', 'currentColor', 2.4), 'ic'), up: svg(20, 20, l('M4 12.500L10 6.500L16 12.500', 'currentColor', 2.4), 'ic')
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* ui.js */
/* HamperDesk: the frame around the screens. State, saving, drawing, buttons, moving between parts. */
(function (root) {
  'use strict';
  var HD = root.HD, t = HD.t, D = document;
  var KEY = 'hamperdesk.v1', LANG = 'hamperdesk.lang';
  HD.CLIENT = ['gifts', 'people', 'day', 'quote']; HD.SHOP = ['orders', 'packing', 'labels', 'season', 'settings'];
  HD.VIEWS = {}; HD.act = {}; HD.on = {}; // drawings of each part, button actions, field changes
  HD.ui = { view: 'gifts', open: null, shown: 60, month: '', bar: false };
  HD.$ = function (s, el) { return (el || D).querySelector(s); };
  HD.$$ = function (s, el) { return Array.prototype.slice.call((el || D).querySelectorAll(s)); };
  /* everything typed by a person goes through this before it reaches the page */
  var h = HD.h = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  HD.calm = function () { return root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /* ---------- state ---------- */
  HD.sampleDraft = function (s, now) {
    var o = HD.newOrder(); o.sample = true;
    o.client = Object.assign({}, HD.SAMPLE_CLIENT); o.from = HD.SAMPLE_FROM; o.message = HD.SAMPLE_MESSAGE; o.items = Object.assign({}, HD.SAMPLE_ITEMS);
    o.people = HD.readList(HD.sampleText(), s).people; o.day = HD.workdays(HD.earliest(now, s), 6, s); o.adult = true;
    return o;
  };
  HD.fresh = function () { var s = HD.sampleShop(), now = HD.now(); return { v: 1, shop: s, orders: HD.sampleOrders(s, now), draft: HD.sampleDraft(s, now), ticks: {}, seq: 107 }; };
  function good(x) { return x && x.v === 1 && x.shop && Array.isArray(x.shop.products) && x.shop.days && x.shop.card && x.shop.fees && x.shop.season && Array.isArray(x.orders) && x.draft && Array.isArray(x.draft.people); }
  HD.goodState = good;
  HD.S = null; HD.touring = false;
  HD.load = function () {
    var saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { saved = null; }
    HD.S = good(saved) ? saved : HD.fresh(); HD.extraDistricts = HD.S.shop.extra || (HD.S.shop.extra = []);
  };
  var timer = 0;
  HD.save = function () {
    if (HD.touring) return; clearTimeout(timer);
    timer = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(HD.S)); } catch (e) { if (!HD.ui.warned) { HD.ui.warned = true; HD.say(t('saveNo')); } } }, 250);
  };
  HD.setState = function (s) { HD.S = s; HD.extraDistricts = s.shop.extra || (s.shop.extra = []); HD.ui.open = null; HD.ui.month = ''; HD.ui.shown = 60; HD.ui.did = null; HD.ui.paste = false; HD.ui.pack = ''; };

  /* ---------- drawing: new HTML is laid over the old one, so focus, typing and running clicks survive ---------- */
  function same(a, b) { return a.nodeType === b.nodeType && a.nodeName === b.nodeName && (a.id || '') === (b.id || '') && (a.nodeType !== 1 || (a.getAttribute('data-key') || '') === (b.getAttribute('data-key') || '')); }
  function morph(a, b) {
    if (a.nodeType === 3 || a.nodeType === 8) { if (a.data !== b.data) a.data = b.data; return; }
    var i, at = b.attributes, old = a.attributes;
    for (i = old.length - 1; i >= 0; i--) if (!b.hasAttribute(old[i].name) && !(old[i].name === 'open' && a.nodeName === 'DETAILS')) a.removeAttribute(old[i].name);
    for (i = 0; i < at.length; i++) if (a.getAttribute(at[i].name) !== at[i].value) a.setAttribute(at[i].name, at[i].value);
    if (a.nodeName === 'TEXTAREA') { if (a !== D.activeElement && a.value !== b.value && !a.hasAttribute('data-free')) a.value = b.value; return; }
    var chosen = b.nodeName === 'SELECT' ? b.value : null; // read first: children may move out of b
    kids(a, b);
    if (a.nodeName === 'INPUT') { if (a.type === 'checkbox' || a.type === 'radio') a.checked = b.checked; else if (a.type !== 'file' && a !== D.activeElement && a.value !== b.value && !a.hasAttribute('data-free')) a.value = b.value; }
    if (chosen != null && a.value !== chosen) a.value = chosen;
  }
  function kids(a, b) {
    var want = Array.prototype.slice.call(b.childNodes), i, x, have, j;
    for (i = 0; i < want.length; i++) {
      x = want[i]; have = a.childNodes[i];
      if (have && !same(have, x)) {
        for (j = i + 1, have = null; j < a.childNodes.length; j++) if ((x.id || (x.getAttribute && x.getAttribute('data-key'))) && same(a.childNodes[j], x)) { have = a.childNodes[j]; a.insertBefore(have, a.childNodes[i]); break; }
      }
      if (have) morph(have, x); else a.insertBefore(x, a.childNodes[i] || null);
    }
    while (a.childNodes.length > want.length) a.removeChild(a.lastChild);
  }
  HD.put = function (el, html) { var tpl = D.createElement('template'); tpl.innerHTML = html; kids(el, tpl.content); };

  /* ---------- the frame ---------- */
  HD.sideOf = function (v) { return HD.CLIENT.indexOf(v) >= 0 ? 'client' : 'shop'; };
  HD.issues = function () { return HD.check(HD.S.draft, HD.S.shop); };
  function stepsDone(o, bad) { var g = HD.gaps(o, HD.S.shop); return { gifts: HD.boxes(o) > 0, people: o.people.length > 0 && !Object.keys(bad).length, day: !!o.day && HD.dayState(o.day, HD.now(), HD.S.shop, HD.S.orders, o).open, quote: !!o.ref, gap: g }; }
  function navHTML(side, view, bad) {
    if (side === 'client') {
      var done = stepsDone(HD.S.draft, bad), n = Object.keys(bad).length;
      return '<ol class="hang" aria-label="' + t('steps') + '">' + HD.CLIENT.map(function (v, i) {
        var on = v === view;
        return '<li><a class="tag step' + (on ? ' dark' : '') + (v === 'people' && n ? ' todo' : '') + '" href="#' + v + '"' + (on ? ' aria-current="step"' : '') + '><span class="hole"></span>' + HD.loop() + '<span class="step-w"><span class="step-n">' + (i + 1) + '</span> ' + t(v) + '</span><span class="step-s">' + (v === 'people' && n ? t('toFix', { n: n }) : done[v] ? HD.icon.check : '') + '</span></a></li>';
      }).join('') + '</ol>';
    }
    return '<ul class="tabs" aria-label="' + t('shopNav') + '">' + HD.SHOP.map(function (v) { var on = v === view || (v === 'orders' && view === 'order'); return '<li><a href="#' + v + '"' + (on ? ' aria-current="page"' : '') + '>' + t(v) + '</a></li>'; }).join('') + '</ul>';
  }
  HD.NEXT = { gifts: ['people', 'nextPeople'], people: ['day', 'nextDay'], day: ['quote', 'nextQuote'] };
  HD.nextButton = function (o, cls) {
    var v = HD.ui.view, n = HD.NEXT[v];
    if (n) return '<a class="btn ' + (cls || '') + '" href="#' + n[0] + '">' + t(n[1]) + '</a>';
    if (o.ref && !HD.changedSinceSent(o)) return '<a class="btn ' + (cls || '') + '" href="#orders">' + t('sent') + '</a>';
    return '<button type="button" class="btn ' + (cls || '') + '" data-do="send">' + t('send') + '</button>';
  };
  /* the price build up, used on both sides */
  HD.docket = function (o, s) {
    var p = HD.price(o, s), L = '';
    if (!p.boxes) return '<p class="soft">' + t('nothing') + '</p>';
    p.lines.forEach(function (x) { L += '<dt>' + h(HD.nm(x.name)) + '<br><span class="sub num">' + t('eachAt', { n: x.q, sum: HD.money(x.unit) }) + '</span></dt><dd>' + HD.money(x.amount, true) + '</dd>'; });
    if (p.step) L += '<dt>' + t('volume', { from: p.step.from, pct: HD.pct(p.step.bp) }) + '</dt><dd>' + HD.money(-p.off, true) + '</dd>';
    if (p.cardCount) L += '<dt>' + t('cards', { n: p.cardCount }) + '<br><span class="sub num">' + t('eachAt', { n: p.cardCount, sum: HD.money(s.card.price) }) + '</span></dt><dd>' + HD.money(p.cards, true) + '</dd>';
    p.stops.forEach(function (x) { L += '<dt>' + t('stop', { zone: t(x.zone), n: x.n }) + '<br><span class="sub num">' + t('eachAt', { n: x.n, sum: HD.money(x.fee) }) + '</span></dt><dd>' + HD.money(x.amount, true) + '</dd>'; });
    L += '<div class="gap"></div><div class="full total"><dt>' + t('total') + '</dt><dd>' + HD.money(p.total) + '</dd></div>';
    L += '<div class="full sub"><dt>' + t('perBox', { sum: HD.money(p.each) }) + '</dt></div>';
    var wait = !o.people.length ? t('noList') : p.waiting ? t('waiting', { n: p.waiting }) : '';
    return '<dl class="sum">' + L + '</dl>' + (wait ? '<p class="wait">' + wait + '</p>' : '');
  };
  function heads() {
    var side = HD.sideOf(HD.ui.view), own = HD.S.draft.sample || HD.S.orders.some(function (o) { return o.sample; });
    D.documentElement.lang = HD.LANGS[HD.lang]; D.title = t('title');
    HD.$$('[data-t]').forEach(function (e) { e.textContent = t(e.getAttribute('data-t')); });
    HD.$$('[data-tl]').forEach(function (e) { e.setAttribute('aria-label', t(e.getAttribute('data-tl'))); });
    HD.$$('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-a') === HD.lang)); });
    HD.$$('.sides a').forEach(function (a) { if (a.getAttribute('data-side') === side) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    HD.put(HD.$('#note'), '<p>' + t(side === 'client' ? 'seeClient' : 'seeShop') + ' ' + (own ? '<strong class="stamp">' + t('sample') + '</strong> ' + t('sampleSay') + '</p><button type="button" class="link" data-do="own">' + t('startOwn') + '</button>'
      : '<strong class="stamp own">' + t('ownNow') + '</strong></p><button type="button" class="link" data-do="sample">' + t('loadSample') + '</button>'));
    HD.$('#clear').textContent = t(HD.ui.sure ? 'clearSure' : 'clear');
  }
  /* taking a focused field off the page makes the browser report a last change: draw again afterwards, never inside */
  var busy = false, again = false;
  HD.render = function () {
    if (busy) { again = true; return; }
    busy = true; try { draw(); } finally { busy = false; }
    if (again) { again = false; HD.render(); }
  };
  function draw() {
    var v = HD.ui.view, side = HD.sideOf(v), o = HD.S.draft, bad = HD.issues();
    HD.fit = HD.assign(o, HD.S.shop, bad); HD.bad = bad;
    D.body.className = 'is-' + side + ' v-' + v + (HD.touring ? ' touring' : '');
    heads();
    HD.put(HD.$('#nav'), navHTML(side, v, bad));
    HD.put(HD.$('#main'), HD.VIEWS[v]());
    var aside = side === 'client', p = HD.price(o, HD.S.shop), slip = '<div class="slip docket"><span class="hole"></span><h2 class="slip-h">' + t('adds') + '</h2>' + HD.docket(o, HD.S.shop);
    HD.put(HD.$('#side'), aside ? slip + '<div class="slip-go">' + HD.nextButton(o) + '</div></div>' : HD.sideNote ? HD.sideNote(v) : '');
    HD.$('#bar').hidden = !aside;
    if (aside) HD.put(HD.$('#bar'), '<div class="bar-slip" id="bar-slip"' + (HD.ui.bar ? '' : ' hidden') + '>' + HD.docket(o, HD.S.shop) + '</div><div class="bar-row"><button type="button" class="bar-sum" id="bar-sum" data-do="bar" aria-expanded="' + !!HD.ui.bar + '" aria-controls="bar-slip"><span class="bar-n">' + t('boxes', { n: p.boxes }) + ' ' + HD.icon.up + '</span><strong class="num" id="bar-total">' + HD.money(p.total) + '</strong><span class="vh">' + t('adds') + '</span></button>' + HD.nextButton(o, 'bar-go') + '</div>');
    var act = side === 'shop' && HD.$('.tabs [aria-current]'), bar = act && act.closest('.tabs'); if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = act.offsetLeft - 60;
    if (HD.after) { var f = HD.after; HD.after = null; setTimeout(f, 0); }
  }
  HD.go = function (v) { if (location.hash === '#' + v) HD.route(); else location.hash = v; };
  HD.route = function (first) {
    var v = decodeURIComponent(location.hash.slice(1)), m;
    if (v === 'tour') { HD.tour.start(); return; }
    if (HD.touring) return;
    if (v.indexOf('list=') === 0) { HD.act.fromSite(v.slice(5)); return; }
    m = v.match(/^order-(.+)$/); if (m) { HD.ui.order = m[1]; v = 'order'; }
    if (v === 'main') return;
    if (!HD.VIEWS[v] || (v === 'order' && !HD.byRef(HD.ui.order))) v = first ? 'gifts' : HD.ui.view === 'order' ? 'orders' : 'gifts';
    HD.ui.view = v; HD.ui.open = null; HD.ui.bar = false; HD.ui.sure = false; HD.render();
    if (!first) { root.scrollTo({ top: 0, behavior: 'instant' }); var hd = HD.$('#main h2'); if (hd) { hd.tabIndex = -1; hd.focus({ preventScroll: true }); } }
  };
  HD.byRef = function (ref) { return HD.S.orders.filter(function (o) { return o.ref === ref; })[0]; };

  /* ---------- small messages, with undo instead of "are you sure" ---------- */
  var toastTimer = 0;
  HD.say = function (text, undo) {
    var el = HD.$('#toast'); clearTimeout(toastTimer); HD.ui.undo = undo || null;
    el.innerHTML = '<span>' + h(text) + '</span>' + (undo ? '<button type="button" data-do="undo">' + t('undo') + '</button>' : ''); el.className = 'on';
    toastTimer = setTimeout(function () { el.className = ''; }, undo ? 8000 : 4200);
  };
  HD.copy = function (text) {
    function old() { var a = D.createElement('textarea'), ok = false; a.value = text; a.style.cssText = 'position:fixed;top:0;opacity:0'; D.body.appendChild(a); a.select(); try { ok = D.execCommand('copy'); } catch (e) { ok = false; } a.remove(); HD.say(t(ok ? 'copied' : 'copyNo')); }
    if (navigator.clipboard && root.isSecureContext) navigator.clipboard.writeText(text).then(function () { HD.say(t('copied')); }, old); else old();
  };
  HD.download = function (name, text, type) {
    var a = D.createElement('a'), url = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' }));
    a.href = url; a.download = name; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  };
  HD.pickFile = function (then) {
    var i = D.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.id = 'filepick'; i.hidden = true; D.body.appendChild(i);
    i.onchange = function () { var f = i.files[0]; i.remove(); if (!f || f.size > 5e6) return then(null); var r = new FileReader(); r.onload = function () { try { then(JSON.parse(r.result)); } catch (e) { then(null); } }; r.readAsText(f); };
    i.click();
  };
  HD.mail = function () { return 'mailto:' + ['gleplingardquenette', 'gmail.com'].join('@') + '?subject=' + encodeURIComponent(t('mailSubject')) + '&body=' + encodeURIComponent(t('mailBody')); };

  /* ---------- actions that belong to the frame ---------- */
  HD.act.lang = function (el) { HD.lang = el.getAttribute('data-a'); try { localStorage.setItem(LANG, HD.lang); } catch (e) { /* private window: the choice is simply not remembered */ } if (HD.touring) HD.tour.words(); };
  HD.act.bar = function () { HD.ui.bar = !HD.ui.bar; };
  HD.act.undo = function () { var u = HD.ui.undo; HD.$('#toast').className = ''; if (u) { HD.S = JSON.parse(u); HD.extraDistricts = HD.S.shop.extra; } };
  HD.act.own = function () { // keeps the sample shop, empties the order and the board
    var was = JSON.stringify(HD.S); HD.S.draft = HD.newOrder(); HD.S.orders = HD.S.orders.filter(function (o) { return !o.sample; }); HD.setState(HD.S); HD.say(t('ownNow'), was);
    if (HD.sideOf(HD.ui.view) === 'client') HD.after = function () { HD.go('gifts'); };
  };
  HD.act.sample = function () { var was = JSON.stringify(HD.S), f = HD.fresh(); f.shop = HD.S.shop; f.orders = HD.sampleOrders(f.shop, HD.now()).concat(HD.S.orders.filter(function (o) { return !o.sample; })); f.seq = Math.max(107, HD.S.seq); HD.setState(f); HD.say(t('sample'), was); };
  HD.act.clear = function () {
    if (!HD.ui.sure) { HD.ui.sure = true; setTimeout(function () { if (HD.ui.sure) { HD.ui.sure = false; HD.render(); } }, 5000); return; }
    HD.ui.sure = false; clearTimeout(timer); try { localStorage.removeItem(KEY); } catch (e) { /* nothing was kept */ }
    HD.setState(HD.fresh()); HD.say(t('cleared')); HD.render(); return false;
  };

  /* ---------- start ---------- */
  HD.start = function () {
    var q = (location.search.match(/[?&]lang=(en|zh|fr)/) || [])[1], kept = null; try { kept = localStorage.getItem(LANG); } catch (e) { kept = null; }
    var nav = (navigator.language || 'en').toLowerCase();
    HD.lang = q || (HD.W[kept] ? kept : '') || (nav.indexOf('fr') === 0 ? 'fr' : nav.indexOf('zh') === 0 ? 'zh' : 'en');
    HD.load();
    D.addEventListener('click', function (e) {
      var el = e.target.closest('[data-do]'); if (!el || el.disabled) return;
      if (el.tagName === 'A') e.preventDefault();
      var f = HD.act[el.getAttribute('data-do')]; if (f && f(el, e) !== false) { HD.render(); HD.save(); }
    });
    function changed(e) { var k = e.target.getAttribute && e.target.getAttribute('data-in'); if (k && HD.on[k] && HD.on[k](e.target, e.type) !== false) { HD.render(); HD.save(); } }
    D.addEventListener('input', changed); D.addEventListener('change', changed);
    D.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.matches && e.target.matches('.tag-edit input')) { e.preventDefault(); e.target.dispatchEvent(new Event('change', { bubbles: true })); HD.act.saveTag(); HD.render(); HD.save(); }
      if (e.key === 'Escape' && !HD.touring && (HD.ui.open || HD.ui.bar)) { var id = HD.ui.open && HD.ui.open.id; HD.ui.open = null; HD.ui.bar = false; HD.render(); var b = id && HD.$('#o-' + id); if (b) b.focus(); }
    });
    root.addEventListener('hashchange', function () { HD.route(); });
    HD.route(true);
  };
})(window);
;