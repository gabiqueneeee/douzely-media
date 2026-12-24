/* shop.js */
/* HamperDesk: the shop's side. Board, one order, packing, labels and cards, season dates. */
(function (root) {
  'use strict';
  var HD = root.HD, t = HD.t, h = HD.h;
  var FLOW = ['new', 'quoted', 'confirmed', 'packed', 'delivered'];
  HD.FLOW = FLOW;
  function S() { return HD.S; }
  function byId(id) { return S().orders.filter(function (o) { return o.id === id; })[0]; }
  function pricing(o) { return o.snap || S().shop; }
  function gapsIn(o) { return HD.check(o, S().shop); }
  function countGaps(b) { var n = 0; for (var k in b) n += b[k].length; return n; }

  /* ---------- the board ---------- */
  function orderTag(o) {
    var p = HD.price(o, pricing(o)), miss = countGaps(gapsIn(o)), i = FLOW.indexOf(o.status), next = FLOW[i + 1], tied = i >= 2, act = '';
    if (o.status === 'new') act = '<button type="button" class="btn small red" id="c-' + o.id + '" data-do="move" data-a="' + o.id + '" data-v="confirmed">' + t('do_confirmed') + '</button><button type="button" class="link" id="n-' + o.id + '" data-do="move" data-a="' + o.id + '" data-v="quoted">' + t('do_quoted') + '</button>';
    else if (next) act = '<button type="button" class="btn small ' + (next === 'confirmed' ? 'red' : 'line') + '" id="c-' + o.id + '" data-do="move" data-a="' + o.id + '" data-v="' + next + '">' + t('do_' + next) + '</button>';
    return '<li class="tag otag' + (miss && i < 3 ? ' has-gaps' : '') + '" id="b-' + o.id + '"><span class="hole"></span>' + HD.loop() + '<a class="o-main" href="#order-' + h(o.ref) + '" aria-label="' + h(t('openOrder', { ref: o.ref, name: o.client.company || o.client.contact })) + '"><span class="o-ref num">' + h(o.ref) + '</span><span class="o-n serif">' + h(o.client.company || o.client.contact) + '</span></a>'
      + (tied ? HD.ribbon(HD.ui.tie === o.id) : '')
      + '<div class="o-in"><div class="o-day">' + (o.day ? HD.leaf(o.day, 'mini') : t('noDay')) + '</div><p class="o-sum"><span>' + t('boxes', { n: p.boxes }) + '</span><strong class="num">' + HD.money(p.total) + '</strong></p></div>' + (miss && i < 3 ? '<p class="o-gap">' + t('missing', { n: miss }) + '</p>' : '') + (act ? '<div class="o-act">' + act + '</div>' : '') + '</li>';
  }
  HD.VIEWS.orders = function () {
    var all = S().orders, tie = HD.ui.tie;
    if (tie) HD.after = function () { HD.ui.tie = ''; };
    return '<header class="hd wide"><div><h2>' + t('ordersH') + '</h2><p>' + t('ordersP') + '</p></div><button type="button" class="btn small line" data-do="openOrderFile">' + t('openFile') + '</button></header>'
      + (all.length ? '<div class="board">' + FLOW.map(function (st) {
        var L = all.filter(function (o) { return o.status === st; }).sort(function (a, b) { return a.day < b.day ? -1 : a.day > b.day ? 1 : 0; });
        return '<section class="col" data-key="' + st + '"><h3>' + t('st_' + st) + ' <span class="num">' + L.length + '</span></h3><div class="twine-h"></div>' + (L.length ? '<ul>' + L.map(orderTag).join('') + '</ul>' : '<p class="none">' + t('noOrders') + '</p>') + '</section>';
      }).join('') + '</div>' : '<p class="empty">' + t('noOrdersYet') + '</p>');
  };
  function setStatus(o, st) {
    var i = FLOW.indexOf(st); if (i >= 1 && !o.snap) o.snap = HD.snapshot(S().shop); if (i === 0) delete o.snap;
    o.status = st; if (st === 'confirmed') HD.ui.tie = o.id;
  }
  HD.act.move = function (el) {
    var o = byId(el.getAttribute('data-a')), was = JSON.stringify(S()), st = el.getAttribute('data-v'); setStatus(o, st); HD.say(t('moved', { ref: o.ref, status: t('st_' + st) }), was);
    HD.afterMove = o.id; var old = HD.ui.view;
    if (old === 'orders') { setTimeout(function () { var c = HD.$('#b-' + o.id); if (c && !HD.touring) { var r = c.getBoundingClientRect(); if (r.top < 60 || r.top > root.innerHeight * .7) c.scrollIntoView({ block: 'center', behavior: HD.calm() ? 'auto' : 'smooth' }); var b = HD.$('.o-main', c); if (b) b.focus({ preventScroll: true }); } }, 0); }
  };
  HD.on.status = function (el, type) { if (type !== 'change') return false; HD.act.move({ getAttribute: function (k) { return k === 'data-a' ? el.getAttribute('data-a') : el.value; } }); };

  /* ---------- order files sent by a client ---------- */
  function str(v, n) { return typeof v === 'string' ? v.slice(0, n) : ''; }
  HD.readOrderFile = function (x) { // takes only what an order may contain, nothing else
    if (!x || x.hamperdesk !== 'order' || !x.order || !Array.isArray(x.order.people)) return null;
    var a = x.order, o = HD.newOrder(), c = a.client || {};
    o.client = { company: str(c.company, 120), contact: str(c.contact, 120), phone: str(c.phone, 40), email: str(c.email, 120) };
    o.from = str(a.from, 80); o.message = str(a.message, 600); o.day = HD.isDate(a.day) ? a.day : ''; o.cards = a.cards !== false; o.adult = a.adult === true;
    S().shop.products.forEach(function (p) { var q = a.items && Math.floor(+a.items[p.id]); if (q > 0) o.items[p.id] = Math.min(q, 9999); });
    a.people.slice(0, HD.MAX_PEOPLE).forEach(function (p, i) {
      if (!p || typeof p !== 'object') return;
      var q = HD.person({ name: str(p.name, 120), company: str(p.company, 120), phone: str(p.phone, 40), address: str(p.address, 300), district: str(p.district, 60), message: str(p.message, 1000), gift: HD.product(S().shop, p.gift) ? p.gift : '', qty: Math.max(1, Math.min(999, Math.floor(+p.qty) || 1)) }, i + 1);
      if (p.ok && typeof p.ok === 'object') Object.keys(p.ok).slice(0, 12).forEach(function (k) { if (/^[a-z]+$/.test(k)) q.ok[k] = 1; });
      o.people.push(q);
    });
    if (!HD.boxes(o) && !o.people.length) return null;
    o.ref = HD.nextRef(true); o.status = 'new'; return o;
  };
  HD.act.openOrderFile = function () { HD.pickFile(function (x) { var o = HD.readOrderFile(x); if (!o) { HD.say(t('fileBad')); return; } S().orders.push(o); HD.say(t('fileOk', { ref: o.ref })); HD.render(); HD.save(); }); return false; };

  /* ---------- one order ---------- */
  HD.VIEWS.order = function () {
    var o = HD.byRef(HD.ui.order); if (!o) return '<p class="empty">' + t('noOrders') + '</p>';
    var s = pricing(o), bad = gapsIn(o), miss = countGaps(bad), i = FLOW.indexOf(o.status), txt = HD.quoteText(o, S().shop, false); HD.assign(o, s);
    if (HD.ui.tie) HD.after = function () { HD.ui.tie = ''; };
    return '<p><a class="link back" href="#orders">' + HD.icon.left + ' ' + t('back') + '</a></p><header class="hd"><p class="o-ref num">' + h(o.ref) + '</p><h2>' + h(o.client.company || o.client.contact) + '</h2><p>' + h([o.client.contact, o.client.phone, o.client.email].filter(Boolean).join(', ')) + '</p></header>'
      + (i >= 2 ? HD.ribbon(HD.ui.tie === o.id) : '')
      + '<div class="ord"><div class="ord-l"><div class="ord-top">' + (o.day ? HD.leaf(o.day) : '<p>' + t('noDay') + '</p>') + '<div class="field"><label for="st">' + t('moveTo') + '</label><select class="in" id="st" data-in="status" data-a="' + o.id + '">' + FLOW.map(function (x) { return HD.optHTML(x, t('st_' + x), x === o.status); }).join('') + '</select></div></div>'
      + '<div class="acts-v"><a class="btn small" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(txt) + '">' + t('sendQuote') + '</a><button type="button" class="btn small line" data-do="printOrderQuote" data-a="' + o.id + '">' + t('printQuote') + '</button><button type="button" class="btn small line" data-do="printFor" data-a="' + o.id + '" data-v="labels">' + t('printLabels') + '</button>' + (o.cards ? '<button type="button" class="btn small line" data-do="printFor" data-a="' + o.id + '" data-v="cards">' + t('printCards') + '</button>' : '') + '<button type="button" class="btn small line" data-do="csvOrder" data-a="' + o.id + '">' + t('courier') + '</button></div>'
      + (miss ? '<div class="fit"><p><strong>' + t('missing', { n: miss }) + '</strong></p><ul class="gaps">' + o.people.filter(function (p) { return bad[p.id]; }).map(function (p) { return '<li><b class="num">' + p.row + '</b> ' + h(p.name || t('noName')) + ': ' + bad[p.id].map(function (x) { return h(HD.issueText(x, p)); }).join(' ') + '</li>'; }).join('') + '</ul><a class="btn small" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(HD.missingText(o, bad)) + '">' + t('askMissing') + '</a></div>' : '')
      + '</div><div class="docket slip"><span class="hole"></span>' + HD.docket(o, s) + (o.snap ? '<p class="hint">' + t('kept') + '</p>' : '') + '</div></div>'
      + (o.people.length ? '<h3>' + t('listH') + '</h3><ol class="who-l">' + o.people.slice(0, HD.ui.shown).map(function (p) { var g = HD.product(s, p.gift); return '<li><span class="num">' + p.row + '</span><p><strong>' + h(p.name || t('noName')) + '</strong>' + (p.company ? ', ' + h(p.company) : '') + '<br>' + h([p.address, HD.whereText(p), p.phone].filter(Boolean).join(', ')) + '</p><p class="who-g">' + (g ? h(HD.nm(g.name)) : t('noGift')) + (p.qty > 1 ? ' × ' + p.qty : '') + '</p></li>'; }).join('') + '</ol>' + (o.people.length > HD.ui.shown ? '<button type="button" class="btn line small" data-do="showMore">' + t('showMore', { n: Math.min(60, o.people.length - HD.ui.shown) }) + '</button>' : '') : '')
      + '<div class="row after"><button type="button" class="btn small line" data-do="editOrder" data-a="' + o.id + '">' + t('editOrder') + '</button><button type="button" class="link" data-do="deleteOrder" data-a="' + o.id + '">' + t('delete') + '</button></div>';
  };
  HD.act.printOrderQuote = function (el) { var o = byId(el.getAttribute('data-a')); HD.printPages(HD.quoteHTML(o, S().shop), 'quote'); return false; };
  HD.act.printFor = function (el) { HD.ui.pick = 'o:' + el.getAttribute('data-a'); HD.ui.what = el.getAttribute('data-v'); HD.after = function () { HD.go('labels'); }; };
  HD.act.csvOrder = function (el) { var o = byId(el.getAttribute('data-a')); HD.download('courier-' + HD.slug(o.ref) + '.csv', HD.courierCSV([o]), 'text/csv'); return false; };
  HD.act.editOrder = function (el) { var o = JSON.parse(JSON.stringify(byId(el.getAttribute('data-a')))); o.sentAs = ''; o.sample = false; S().draft = o; HD.ui.did = null; HD.after = function () { HD.go('people'); }; };
  HD.act.deleteOrder = function (el) { var o = byId(el.getAttribute('data-a')), was = JSON.stringify(S()); S().orders = S().orders.filter(function (x) { return x !== o; }); HD.ui.view = 'orders'; HD.say(t('deleted', { ref: o.ref }), was); HD.after = function () { HD.go('orders'); }; };

  /* ---------- packing ---------- */
  function packDays() { var m = {}; S().orders.forEach(function (o) { if (o.day && (o.status === 'confirmed' || o.status === 'packed')) (m[o.day] = m[o.day] || []).push(o); }); return m; }
  function dayStrip(m, on, act) { return '<div class="strip" role="group" aria-label="' + t('packDay') + '">' + Object.keys(m).sort().map(function (d) { var n = m[d].reduce(function (a, o) { return a + HD.boxes(o); }, 0); return '<button type="button" class="strip-b" data-do="' + act + '" data-a="' + d + '" aria-pressed="' + (d === on) + '" aria-label="' + HD.date(d) + '">' + HD.leaf(d, 'mini') + '<span>' + t('boxes', { n: n }) + '</span></button>'; }).join('') + '</div>'; }
  function tickKey(x) { return x.o.id + '|' + x.p.id + '|' + x.i; }
  HD.VIEWS.packing = function () {
    var m = packDays(), days = Object.keys(m).sort(), s = S().shop, head = '<header class="hd"><h2>' + t('packH') + '</h2><p>' + t('packP') + '</p></header>';
    if (!days.length) return head + '<p class="empty">' + t('packNone') + '</p>';
    var on = m[HD.ui.pack] ? HD.ui.pack : days.filter(function (d) { return m[d].some(function (o) { return o.status === 'confirmed'; }); })[0] || days[0], orders = m[on]; HD.ui.pack = on;
    var list = HD.boxList(orders), T = S().ticks, n = list.filter(function (x) { return x.o.status === 'packed' || T[tickKey(x)]; }).length, open = orders.some(function (o) { return o.status === 'confirmed'; });
    var kinds = {}; list.forEach(function (x) { var k = x.gift ? x.gift.id : ''; if (k) (kinds[k] = kinds[k] || { g: x.gift, n: 0 }).n++; });
    return head + dayStrip(m, on, 'packDay') + '<div class="pack"><section class="docket slip"><span class="hole"></span><h3>' + t('shelfH') + '</h3><ul class="pull">' + HD.shelf(orders, s).map(function (x) { return '<li><b class="num">' + x.n + '</b> ' + h(HD.inside(x.what)) + '</li>'; }).join('') + '</ul></section><section><h3>' + t('makeH') + '</h3><ul class="make">' + Object.keys(kinds).map(function (k) { var g = kinds[k].g; return '<li>' + HD.art(g.art) + '<p><b class="num serif">' + kinds[k].n + '</b> <strong>' + h(HD.nm(g.name)) + '</strong>' + (g.cold ? '<br><span class="cold">' + t('cold') + '</span>' : '') + '</p></li>'; }).join('') + '</ul></section></div>'
      + '<div class="state"><p class="state-n" role="status"><strong' + (n === list.length ? ' class="ok"' : '') + '>' + t('packed', { n: n, all: list.length }) + '</strong></p><button type="button" class="btn small line" data-do="printPacking">' + t('printPack') + '</button></div><h3>' + t('goH') + '</h3><ul class="close">' + list.map(function (x) {
        var k = tickKey(x), done = x.o.status === 'packed' || !!T[k]; return '<li><label class="tick"><input type="checkbox" id="k-' + h(k.replace(/\|/g, '-')) + '" data-in="packed" data-a="' + h(k) + '"' + (done ? ' checked' : '') + (x.o.status === 'packed' ? ' disabled' : '') + '><span><strong>' + h(x.gift ? HD.nm(x.gift.name) : t('noGift')) + '</strong>' + (x.of > 1 ? ', ' + t('boxOf', { n: x.i, all: x.of }) : '') + '<br>' + h(x.p.name) + ', ' + h(HD.whereText(x.p)) + '<br><span class="soft num">' + h(x.o.ref) + ', ' + x.p.row + '</span></span></label></li>';
      }).join('') + '</ul>' + (open ? '<div class="row after"><button type="button" class="btn small" data-do="markPacked">' + t('markPacked') + '</button></div>' : '');
  };
  HD.act.packDay = function (el) { HD.ui.pack = el.getAttribute('data-a'); };
  HD.on.packed = function (el) { var k = el.getAttribute('data-a'); if (el.checked) S().ticks[k] = 1; else delete S().ticks[k]; };
  HD.act.markPacked = function () { var was = JSON.stringify(S()); (packDays()[HD.ui.pack] || []).forEach(function (o) { if (o.status === 'confirmed') setStatus(o, 'packed'); }); HD.ui.tie = ''; HD.say(t('allPacked'), was); };
  HD.act.printPacking = function () { HD.printPages(HD.packingHTML(HD.ui.pack, packDays()[HD.ui.pack]), 'quote'); return false; };

  /* ---------- labels and cards ---------- */
  function chosen() { // which orders the sheet is for
    var m = packDays(), k = HD.ui.pick || '', o = k.indexOf('o:') === 0 && byId(k.slice(2)), days = Object.keys(m).sort();
    if (o) return { key: k, orders: [o] };
    if (k.indexOf('d:') === 0 && m[k.slice(2)]) return { key: k, orders: m[k.slice(2)] };
    var d = days.filter(function (x) { return m[x].some(function (y) { return y.status === 'confirmed'; }); })[0] || days[0];
    if (d) return { key: 'd:' + d, orders: m[d] };
    return S().orders.length ? { key: 'o:' + S().orders[0].id, orders: [S().orders[0]] } : { key: '', orders: [] };
  }
  function build() {
    var c = chosen(), what = HD.ui.what === 'cards' ? 'cards' : 'labels', size = HD.ui.size || {}, lay = what === 'cards' ? size.cards || 'c8' : size.labels || 'l8';
    var list = HD.boxList(what === 'cards' ? c.orders.filter(function (o) { return o.cards; }) : c.orders), skip = what === 'labels' ? HD.ui.skip || 0 : 0;
    return { c: c, what: what, lay: lay, list: list, skip: skip, pages: HD.sheets(list, lay, skip, what === 'cards' ? function (x) { return HD.cardHTML(x.p, x.o); } : HD.labelHTML) };
  }
  HD.sheetBuild = build;
  HD.VIEWS.labels = function () {
    var b = build(), m = packDays(), per = HD.LAY[b.lay].c * HD.LAY[b.lay].r, gaps = 0; b.c.orders.forEach(function (o) { gaps += Object.keys(gapsIn(o)).length; });
    var head = '<header class="hd"><h2>' + t('printH') + '</h2><p>' + t('printP') + '</p></header>'; if (!b.c.orders.length) return head + '<p class="empty">' + t('noOrdersYet') + '</p>';
    HD.after = (function (prev) { return function () { if (prev) prev(); HD.fitPages(); }; })(HD.after);
    var G = HD.LAY[b.lay];
    return head + '<div class="make-sheet"><div class="opts"><div class="seg" role="group" aria-label="' + t('what') + '"><button type="button" data-do="what" data-a="labels" aria-pressed="' + (b.what === 'labels') + '">' + t('labelsN') + '</button><button type="button" data-do="what" data-a="cards" aria-pressed="' + (b.what === 'cards') + '">' + t('cardsN') + '</button></div>'
      + '<div class="field"><label for="pick">' + t('whichOrders') + '</label><select class="in" id="pick" data-in="pick">' + Object.keys(m).sort().map(function (d) { return HD.optHTML('d:' + d, t('allOn', { date: HD.date(d, 'short') }), b.c.key === 'd:' + d); }).join('') + S().orders.map(function (o) { return HD.optHTML('o:' + o.id, o.ref + ', ' + (o.client.company || o.client.contact), b.c.key === 'o:' + o.id); }).join('') + '</select></div>'
      + '<div class="field"><label for="size">' + t('size') + '</label><select class="in" id="size" data-in="size">' + (b.what === 'cards' ? ['c8', 'c4'] : ['l8', 'l14', 'l21']).map(function (k) { return HD.optHTML(k, t(k), k === b.lay); }).join('') + '</select></div>'
      + (b.what === 'labels' ? '<div class="field"><label for="skip">' + t('skipN') + '</label><select class="in" id="skip" data-in="skip">' + Array.from({ length: per }, function (x, i) { return HD.optHTML(i, String(i), i === b.skip); }).join('') + '</select></div>' : '')
      + (gaps && b.what === 'labels' ? '<p class="wait">' + t('gapsHere', { n: gaps }) + '</p>' : '')
      + (b.list.length ? '<p class="count-n"><strong>' + t(b.what === 'cards' ? 'cardCount' : 'labelCount', { n: b.list.length }) + '</strong>, ' + t('pages', { n: b.pages.length }) + '</p><button type="button" class="btn" id="printnow" data-do="printSheets">' + t('printNow') + '</button><button type="button" class="link" data-do="csvSheet">' + t('courier') + '</button>' : '<p class="empty">' + t('cardsOff') + '</p>') + '</div>'
      + (b.list.length ? '<div class="prev"><figure class="first"><figcaption>' + t('firstOne') + '</figcaption><div class="cell real lay-' + b.lay + '" style="aspect-ratio:' + G.w + '/' + G.h + ';--w:' + G.w + '">' + (b.what === 'cards' ? HD.cardHTML(b.list[0].p, b.list[0].o) : HD.labelHTML(b.list[0])) + '</div></figure><div class="pages">' + b.pages.slice(0, 4).map(function (p, i) { return '<figure><div class="a4-box">' + p + '</div><figcaption>' + t('page', { n: i + 1, all: b.pages.length }) + '</figcaption></figure>'; }).join('') + '</div></div>' : '') + '</div>';
  };
  HD.act.what = function (el) { HD.ui.what = el.getAttribute('data-a'); };
  HD.on.pick = function (el) { HD.ui.pick = el.value; };
  HD.on.size = function (el) { var b = build(); HD.ui.size = HD.ui.size || {}; HD.ui.size[b.what] = el.value; HD.ui.skip = 0; };
  HD.on.skip = function (el) { HD.ui.skip = +el.value; };
  HD.act.printSheets = function () { HD.printPages(build().pages.join(''), 'sheet'); return false; };
  HD.act.csvSheet = function () { var b = build(); HD.download('courier-' + (b.c.orders[0].day || HD.slug(b.c.orders[0].ref)) + '.csv', HD.courierCSV(b.c.orders), 'text/csv'); return false; };

  /* ---------- season ---------- */
  HD.VIEWS.season = function () {
    var s = S().shop, now = HD.now(), ahead = HD.SEASONS.filter(function (x) { return x.date >= now.date; }), cur = HD.SEASONS.filter(function (x) { return x.id === HD.ui.season; })[0] || ahead[0] || HD.SEASONS[2], p = HD.seasonPlan(cur.date, s); HD.ui.season = cur.id;
    function when(d) { var n = HD.diff(now.date, d); return n < 0 ? t('passed') : n === 0 ? t('today') : t('inDays', { n: n }); }
    function stop(d, title, text, cls) { // cls 'days': the text already names the days
      return '<li class="' + (HD.diff(now.date, d) < 0 ? 'gone ' : '') + (cls || '') + '">' + HD.leaf(d) + '<div class="tag stop' + (cls === 'fest' ? ' dark' : '') + '"><h3>' + title + '</h3>' + (cls === 'days' ? '' : '<p>' + HD.date(d) + '</p>') + (text ? '<p>' + text + '</p>' : '') + '<p class="when">' + when(d) + '</p></div></li>'; }
    var range = p.pack.length ? p.pack : [], booked = range.concat([p.last]).map(function (d) { return [d, HD.bookedOn(d, S().orders)]; }), cap = s.days.cap;
    return '<header class="hd"><h2>' + t('seasonH') + '</h2><p>' + t('seasonP') + '</p></header><div class="seg three" role="group" aria-label="' + t('season') + '">' + HD.SEASONS.map(function (x) { return '<button type="button" data-do="season" data-a="' + x.id + '" aria-pressed="' + (x === cur) + '">' + h(HD.nm(x.name)) + '</button>'; }).join('') + '</div>'
      + '<div class="seas"><ol class="way">' + stop(p.catalogue, t('d_cat'), t('d_cat_t', { weeks: s.season.weeks })) + stop(p.order, t('d_order'), t('d_orderP', { hour: HD.hour(s.days.cut) }))
      + (p.pack.length ? stop(p.pack[0], t('d_pack'), p.pack.map(function (d) { return HD.date(d, 'short'); }).join(HD.lang === 'zh' ? '、' : ', '), 'days') : '') + stop(p.last, t('d_last'), '') + stop(p.festival, h(HD.nm(cur.name)), '', 'fest') + '</ol>'
      + '<div class="seas-s"><div class="docket slip"><span class="hole"></span><h3>' + t('booked') + '</h3><dl class="sum">' + booked.map(function (b) { return '<dt>' + HD.date(b[0], 'short') + '</dt><dd>' + (b[1] ? cap ? t('of', { n: b[1], cap: cap }) : b[1] : t('noneBooked')) + '</dd>'; }).join('') + '</dl></div><button type="button" class="btn small" data-do="ics">' + t('ics') + '</button><a class="link" href="#settings">' + t('changeRules') + '</a></div></div>';
  };
  HD.act.season = function (el) { HD.ui.season = el.getAttribute('data-a'); };
  HD.seasonEvents = function () {
    var s = S().shop, cur = HD.SEASONS.filter(function (x) { return x.id === HD.ui.season; })[0], p = HD.seasonPlan(cur.date, s), n = HD.nm(cur.name), y = cur.date.slice(0, 4);
    function ev(k, d, title, text) { return { id: cur.id + y + '-' + k, date: d, title: n + ': ' + title, text: text || '' }; }
    return [ev('catalogue', p.catalogue, t('d_cat')), ev('order', p.order, t('d_order'), t('d_orderP', { hour: HD.hour(s.days.cut) }))].concat(p.pack.map(function (d, i) { return ev('pack' + (i + 1), d, t('d_pack')); }), [ev('last', p.last, t('d_last')), { id: cur.id + y, date: p.festival, title: n, text: '' }]);
  };
  HD.act.ics = function () { var cur = HD.SEASONS.filter(function (x) { return x.id === HD.ui.season; })[0]; HD.download('season-' + cur.id + '-' + cur.date.slice(0, 4) + '.ics', HD.ics(HD.seasonEvents(), new Date().toISOString().replace(/[-:]|\.\d+/g, '')), 'text/calendar'); return false; };
})(window);
;
/* setup.js */
/* HamperDesk: the shop's settings. Every change is worked through all open orders at once. */
(function (root) {
  'use strict';
  var HD = root.HD, t = HD.t, h = HD.h;
  function shop() { return HD.S.shop; }
  function get(path) { return path.split('.').reduce(function (o, k) { return o && o[k]; }, shop()); }
  function put(path, v) { var p = path.split('.'), last = p.pop(); p.reduce(function (o, k) { return o[k]; }, shop())[last] = v; }
  function show(kind, v) { return kind === 'money' ? HD.money(v, true).replace(/,/g, '') : kind === 'pct' ? String(v / 100) : v == null ? '' : String(v); }
  function read(kind, v, max) {
    if (kind === 'money') return HD.cents(v);
    if (kind === 'pct') { v = v.replace(',', '.').replace('%', '').trim(); return /^\d{1,2}(\.\d{0,2})?$/.test(v) ? Math.round(parseFloat(v) * 100) : null; }
    if (kind === 'int') { v = v.trim(); return /^\d{1,5}$/.test(v) && +v <= max ? +v : null; }
    return v;
  }
  function field(path, label, kind, o) {
    o = o || {}; var id = 's-' + path.replace(/\./g, '-'), data = ' id="' + id + '" data-in="set" data-f="' + path + '" data-k="' + (kind || 'text') + '" data-max="' + (o.max || 99999) + '"';
    return '<div class="field ' + (o.cls || '') + '" data-key="' + path + '"><label for="' + id + '">' + label + '</label>' + (kind === 'lines' ? '<textarea class="in"' + data + ' rows="4" maxlength="600">' + h(get(path).join('\n')) + '</textarea>' : '<input class="in' + (kind && kind !== 'text' ? ' num' : '') + '" type="text"' + (kind && kind !== 'text' ? ' inputmode="decimal"' : '') + ' maxlength="' + (o.len || 160) + '"' + data + ' value="' + h(show(kind, get(path))) + '">') + (o.hint ? '<p class="hint">' + o.hint + '</p>' : '') + '</div>';
  }
  function tick(path, label) { var id = 's-' + path.replace(/\./g, '-'); return '<label class="tick"><input type="checkbox" id="' + id + '" data-in="setTick" data-f="' + path + '"' + (get(path) ? ' checked' : '') + '><span>' + label + '</span></label>'; }
  function part(key, title, body, open) { return '<details class="part" data-key="' + key + '" id="part-' + key + '"' + (open ? ' open' : '') + '><summary><span class="serif">' + title + '</span></summary><div class="part-in">' + body + '</div></details>'; }
  HD.VIEWS.settings = function () {
    var s = shop(), p = HD.price(HD.S.draft, s);
    var gifts = s.products.map(function (g, i) {
      var P = 'products.' + i + '.';
      return '<details class="pedit" data-key="' + g.id + '" id="pe-' + g.id + '"><summary>' + HD.art(g.art) + '<span><strong>' + h(HD.nm(g.name)) + '</strong><br><span class="num">' + HD.money(g.price) + '</span></span></summary><div class="fields">'
        + field(P + 'name.0', t('p_en')) + field(P + 'name.1', t('p_zh')) + field(P + 'name.2', t('p_fr')) + field(P + 'price', t('p_price'), 'money', { len: 10 }) + field(P + 'has', t('p_has'), 'lines')
        + '<div class="field" data-key="art"><label for="art-' + g.id + '">' + t('p_art') + '</label><select class="in" id="art-' + g.id + '" data-in="art" data-a="' + i + '">' + Object.keys(HD.ART).map(function (k) { return HD.optHTML(k, t('a_' + k), g.art === k); }).join('') + '</select></div><div>' + tick(P + 'wine', t('p_wine')) + tick(P + 'cold', t('p_cold')) + '</div></div><button type="button" class="link" data-do="delGift" data-a="' + g.id + '">' + t('delGift') + '</button></details>';
    }).join('') + '<button type="button" class="btn small line" id="addgift" data-do="addGift">' + t('addGift') + '</button>';
    var steps = '<ol class="steps">' + s.steps.map(function (x, i) { return '<li data-key="st' + i + '">' + field('steps.' + i + '.from', t('v_from'), 'int', { max: 9999, len: 4 }) + field('steps.' + i + '.bp', t('v_off'), 'pct', { len: 5 }) + '<button type="button" class="sq" data-do="delStep" data-a="' + i + '" aria-label="' + t('delStep') + '">' + HD.icon.minus + '</button></li>'; }).join('') + '</ol><button type="button" class="btn small line" data-do="addVol">' + t('addStep') + '</button>';
    var del = '<div class="fields">' + HD.ZONES.map(function (z) { return field('fees.' + z, t('feeFor', { zone: t(z) }), 'money', { len: 8 }); }).join('') + '</div>' + tick('oneFee', t('oneFee')) + '<h4>' + t('extraH') + '</h4><p class="soft">' + t('extraP') + '</p><div class="fields add"><div class="field"><label for="xn">' + t('extraName') + '</label><input class="in" id="xn" type="text" maxlength="40" data-free="1"></div><div class="field"><label for="xz">' + t('extraZone') + '</label><select class="in" id="xz">' + HD.ZONES.map(function (z) { return HD.optHTML(z, t(z)); }).join('') + '</select></div><button type="button" class="btn small line" data-do="addPlace">' + t('extraAdd') + '</button></div>'
      + (s.extra.length ? '<ul class="chips">' + s.extra.map(function (x, i) { return '<li>' + h(x.en) + ', ' + t(x.zone) + ' <button type="button" class="link" data-do="delPlace" data-a="' + i + '">' + t('remove') + '</button></li>'; }).join('') + '</ul>' : '');
    var days = '<div class="fields">' + field('days.lead', t('lead'), 'int', { max: 60, len: 2 }) + field('days.cut', t('cut'), 'int', { max: 23, len: 2 }) + field('days.cap', t('cap'), 'int', { max: 99999, len: 5 }) + '</div>' + tick('days.sunday', t('sunday')) + tick('days.holidays', t('holidays')) + '<div class="fields add"><div class="field"><label for="cd">' + t('closed') + '</label><input class="in" id="cd" type="date" data-free="1"></div><button type="button" class="btn small line" data-do="addClosed">' + t('addClosed') + '</button></div>'
      + (s.days.closed.length ? '<ul class="chips">' + s.days.closed.map(function (d, i) { return '<li>' + HD.date(d) + ' <button type="button" class="link" data-do="delClosed" data-a="' + i + '">' + t('remove') + '</button></li>'; }).join('') + '</ul>' : '');
    return '<header class="hd"><h2>' + t('setH') + '</h2><p>' + t('setP') + '</p></header><p class="live"><span>' + t('live') + '</span> <strong class="num" id="live-total">' + HD.money(p.total) + '</strong></p>'
      + part('gifts', t('g_gifts'), gifts, true) + part('vol', t('g_vol'), steps, true) + part('del', t('g_del'), del) + part('days', t('g_days'), days)
      + part('card', t('g_card'), '<div class="fields">' + field('card.price', t('cardPrice'), 'money', { len: 7 }) + field('card.max', t('cardMax'), 'int', { max: 400, len: 3, hint: t('cardMaxP') }) + '</div>')
      + part('season', t('g_season'), '<div class="fields">' + field('season.weeks', t('s_weeks'), 'int', { max: 30, len: 2 }) + field('season.before', t('s_before'), 'int', { max: 30, len: 2 }) + field('season.pack', t('s_pack'), 'int', { max: 15, len: 2 }) + '</div>')
      + part('shop', t('g_shop'), '<div class="fields">' + field('name', t('n_name'), 'text', { len: 80 }) + field('phone', t('n_phone'), 'text', { len: 40 }) + field('email', t('n_email'), 'text', { len: 100 }) + field('address', t('n_address'), 'text', { len: 200 }) + field('prefix', t('n_prefix'), 'text', { len: 6 }) + field('valid', t('n_valid'), 'int', { max: 365, len: 3 }) + field('deposit', t('n_deposit'), 'int', { max: 100, len: 3 }) + '</div>')
      + part('file', t('g_file'), '<p class="soft">' + t('copyP') + '</p><div class="row"><button type="button" class="btn small line" data-do="saveCopy">' + t('saveCopy') + '</button><button type="button" class="btn small line" data-do="openCopy">' + t('openCopy') + '</button></div>');
  };
  HD.on.set = function (el, type) {
    var k = el.getAttribute('data-k'), f = el.getAttribute('data-f'), v = k === 'lines' ? el.value.split('\n').map(HD.clean).filter(Boolean).slice(0, 20) : read(k, el.value, +el.getAttribute('data-max'));
    if (v == null) { el.setAttribute('aria-invalid', 'true'); if (type === 'change') { el.value = show(k, get(f)); el.removeAttribute('aria-invalid'); HD.say(t('badNumber', { eg: k === 'money' ? '680.00' : k === 'pct' ? '5' : '3' })); } return false; }
    if (k === 'lines' && type === 'input') return false;
    put(f, v);
  };
  HD.on.setTick = function (el) { put(el.getAttribute('data-f'), el.checked); };
  HD.on.art = function (el) { shop().products[+el.getAttribute('data-a')].art = el.value; };
  HD.act.addGift = function () { var id = HD.newId('p'); shop().products.push({ id: id, art: 'crate', price: 50000, wine: false, cold: false, name: [t('newGift', null, 'en'), t('newGift', null, 'zh'), t('newGift', null, 'fr')], has: [] }); HD.after = function () { var e = HD.$('#pe-' + id); e.open = true; HD.$('input', e).focus(); }; };
  HD.act.delGift = function (el) { var id = el.getAttribute('data-a'), was = JSON.stringify(HD.S), g = HD.product(shop(), id); shop().products = shop().products.filter(function (x) { return x !== g; }); HD.S.orders.concat([HD.S.draft]).forEach(function (o) { if (!o.snap) delete o.items[id]; }); HD.say(t('giftGone', { name: HD.nm(g.name) }), was); };
  HD.act.addVol = function () { var m = shop().steps.reduce(function (a, x) { return [Math.max(a[0], x.from), Math.max(a[1], x.bp)]; }, [0, 0]); if (shop().steps.length < 8) shop().steps.push({ from: Math.min(9999, m[0] * 2 || 10), bp: Math.min(9900, m[1] + 200) }); };
  HD.act.delStep = function (el) { shop().steps.splice(+el.getAttribute('data-a'), 1); };
  HD.act.addPlace = function () { var n = HD.clean(HD.$('#xn').value); if (!n) { HD.$('#xn').focus(); return false; } if (!HD.district(n)) shop().extra.push({ en: n, zh: '', zone: HD.$('#xz').value }); HD.$('#xn').value = ''; };
  HD.act.delPlace = function (el) { shop().extra.splice(+el.getAttribute('data-a'), 1); };
  HD.act.addClosed = function () { var d = HD.$('#cd').value; if (HD.isDate(d) && shop().days.closed.indexOf(d) < 0 && shop().days.closed.length < 120) { shop().days.closed.push(d); shop().days.closed.sort(); } };
  HD.act.delClosed = function (el) { shop().days.closed.splice(+el.getAttribute('data-a'), 1); };
  HD.act.saveCopy = function () { HD.download('hamperdesk-copy-' + HD.now().date + '.json', JSON.stringify({ hamperdesk: 'copy', v: 1, state: HD.S }), 'application/json'); return false; };
  HD.act.openCopy = function () { HD.pickFile(function (x) { if (!x || x.hamperdesk !== 'copy' || !HD.goodState(x.state)) { HD.say(t('copyBad')); return; } var was = JSON.stringify(HD.S); HD.setState(x.state); HD.say(t('copyOk'), was); HD.render(); HD.save(); }); return false; };
})(window);
;
/* tour.js */
/* HamperDesk: the tour. It drives the real tool with the sample order, step by step, in about 55 seconds.
   Pause, back, next and skip always work. With "reduce motion" switched on it becomes a set of still screens. */
(function (root) {
  'use strict';
  var HD = root.HD, t = HD.t, D = document;
  var run = 0, at = 0, paused = false, still = false, kept = '', STOP = {}, ended = false;
  function $(s) { return HD.$(s); }

  /* ---------- time that can be stopped ---------- */
  function wait(ms, me) {
    return new Promise(function (ok, no) {
      var left = ms, last = performance.now();
      (function tick() {
        if (me !== run) return no(STOP);
        var n = performance.now(); if (!paused) left -= n - last; last = n;
        if (left <= 0) ok(); else setTimeout(tick, Math.min(40, Math.max(4, left)));
      })();
    });
  }
  function panelH() { var p = $('#tour-panel'), b = $('#bar'); return (p ? p.offsetHeight : 0) + (b && !b.hidden && root.innerWidth < 900 ? b.offsetHeight : 0); }
  function scrollTo(el, place) { // place: 0 = near the top, .5 = middle of the free part of the screen
    if (!el) return; var r = el.getBoundingClientRect(), free = root.innerHeight - panelH(), y = root.scrollY + r.top - Math.max(14, (free - r.height) * (place == null ? .5 : place));
    y = Math.max(0, Math.min(y, D.documentElement.scrollHeight - root.innerHeight)); if (Math.abs(y - root.scrollY) > 6) root.scrollTo({ top: y, behavior: still ? 'instant' : 'smooth' });
  }
  function K(me) { // the hands of the tour
    var k = {
      wait: function (ms) { return wait(ms, me); },
      see: async function (sel, place, ms) { scrollTo($(sel), place); await wait(ms || 550, me); },
      finger: async function (sel) {
        var el = $(sel), f = $('#finger'); if (!el) return null;
        var r = el.getBoundingClientRect(), low = root.innerHeight - panelH();
        if (!el.closest('#bar') && (r.top < 10 || r.bottom > low - 6)) { scrollTo(el, .5); await wait(480, me); r = el.getBoundingClientRect(); }
        f.style.transform = 'translate(' + (r.left + Math.min(r.width / 2, 130)) + 'px,' + (r.top + r.height / 2) + 'px)'; f.className = 'on'; await wait(430, me); return el;
      },
      press: async function () { var f = $('#finger'); f.className = 'on down'; await wait(170, me); f.className = 'on'; },
      tap: async function (sel) { var el = await k.finger(sel); if (!el) return; await k.press(); el.click(); await wait(120, me); },
      type: async function (sel, text, from) {
        var el = await k.finger(sel); if (!el) return; await k.press(); $('#finger').className = '';
        for (var i = from || 0; i <= text.length; i++) { el = $(sel); if (!el) return; el.value = text.slice(0, i); el.dispatchEvent(new Event('input', { bubbles: true })); await wait(text.length - (from || 0) > 6 ? 30 : 100, me); }
      },
      view: function (v) { HD.ui.view = v; HD.ui.open = null; HD.ui.bar = false; HD.render(); root.scrollTo({ top: 0, behavior: 'instant' }); $('#finger').className = ''; },
      top: function () { scrollTo($('#main'), 0); }
    };
    return k;
  }

  /* ---------- the seven steps: what is true when each one is over, and how it is played ---------- */
  function row(n) { return HD.S.draft.people.filter(function (p) { return p.row === n; })[0]; }
  function field(n, f) { return '#f-' + f + '-' + row(n).id; }
  function fixed(o) {
    var by = {}; o.people.forEach(function (p) { by[p.row] = p; });
    by[5].phone = '0000 0005'; by[6].address = '4/F, ' + by[6].address; by[12].district = 'Causeway Bay'; by[15].message = ''; by[21].phone = '0000 0020';
    o.people = o.people.filter(function (p) { return p.row !== 19; });
  }
  var STEPS = [
    { view: 'gifts', still: '#g-p1', done: function (o) { o.items = Object.assign({}, HD.SAMPLE_ITEMS); o.adult = true; }, play: async function (k) {
      var i; await k.wait(900); await k.see('.shelf', .1, 550); await k.finger('#more-p1'); await k.press();
      for (i = 1; i <= 18; i++) { $('#more-p1').click(); await k.wait(i < 4 ? 170 : 62); }
      await k.wait(250); await k.finger('#more-p2'); await k.press(); for (i = 1; i <= 6; i++) { $('#more-p2').click(); await k.wait(110); }
      await k.wait(350); await k.see('#adult', .6, 600); await k.tap('#adult-tick'); await k.wait(700);
    } },
    { view: 'people', still: '#sheet', done: function (o) { o.people = HD.readList(HD.sampleText(), HD.S.shop).people; }, play: async function (k) {
      if (HD.ui.view !== 'people') { await k.finger('.bar-go, .slip-go .btn'); await k.press(); } k.view('people'); await k.see('.paste', .15, 700);
      await k.finger('#paste'); await k.press(); $('#paste').value = HD.sampleText(); await k.wait(1100);
      await k.finger('[data-do="readList"]'); await k.press(); $('#finger').className = ''; $('[data-do="readList"]').click(); await k.wait(60); await HD.flight; await k.wait(1300);
    } },
    { view: 'people', still: '#state', done: fixed, play: async function (k) {
      var S = '.tag.open .btn[data-do="saveTag"]'; await k.tap('#fixnext'); await k.wait(700);
      await k.type(field(5, 'phone'), '0000 0005', 7); await k.wait(300); await k.tap(S); await k.wait(380);
      var a = '4/F, ' + row(6).address; $(field(6, 'address')).value = ''; await k.type(field(6, 'address'), a, 0); await k.wait(150); await k.tap(S); await k.wait(450);
      await k.tap('.tag.open [data-do="useGuess"]'); await k.wait(400); await k.tap('.tag.open [data-do="sharedMessage"]'); await k.wait(400); await k.tap('.tag.open [data-do="removePerson"]'); await k.wait(400);
      await k.type(field(21, 'phone'), '0000 0020', 0); await k.wait(250); await k.tap(S); $('#finger').className = ''; await k.see('#state', .03, 1600);
    } },
    { view: 'day', still: '.day', done: function (o) { o.day = HD.workdays(HD.earliest(HD.now(), HD.S.shop), 6, HD.S.shop); }, play: async function (k) {
      var now = HD.now(), soon = HD.earliest(now, HD.S.shop), want = HD.workdays(soon, 6, HD.S.shop), late = HD.workdays(soon, -1, HD.S.shop); if (late.slice(0, 7) !== soon.slice(0, 7)) late = '';
      k.view('day'); await k.see('.day', 0, 900);
      if (late) { await k.tap('#d-' + late); await k.wait(2000); }
      if (want.slice(0, 7) !== soon.slice(0, 7)) { await k.tap('.cal [data-a="1"]'); await k.wait(450); }
      await k.tap('#d-' + want); $('#finger').className = ''; await k.wait(1900);
    } },
    { view: 'quote', still: '.paper', done: function () { }, play: async function (k) {
      k.view('quote'); await k.see('.paper', 0, 2100); await k.see('.q-total', .75, 2000); await k.see('.paper', 1, 1200);
    } },
    { view: 'orders', still: '#tour-order', done: function (o) { HD.act.send(); var x = HD.byRef(o.ref); x.status = 'confirmed'; x.snap = HD.snapshot(HD.S.shop); HD.ui.tourOrder = x.id; HD.after = null; }, play: async function (k) {
      if (HD.ui.view === 'quote') { await k.finger('.bar-go, .slip-go .btn'); await k.press(); } HD.act.send(); HD.after = null; var x = HD.byRef(HD.S.draft.ref); HD.ui.tourOrder = x.id; k.view('orders'); await k.see('#b-' + x.id, .3, 1300);
      await k.tap('#c-' + x.id); $('#finger').className = ''; await k.see('#b-' + x.id, .3, 3300);
    } },
    { view: 'labels', still: '.prev', done: function () { HD.ui.pick = 'o:' + HD.ui.tourOrder; HD.ui.what = 'labels'; }, play: async function (k) {
      HD.ui.pick = 'o:' + HD.ui.tourOrder; HD.ui.what = 'labels'; k.view('labels'); await k.see('.prev', .1, 2300); await k.see('.pages', .3, 1200);
      await k.see('.seg', .1, 500); await k.tap('.seg [data-a="cards"]'); $('#finger').className = ''; await k.see('.prev', .1, 2800);
    } }
  ];
  function build(n) { // the state after n steps
    var s = HD.fresh(), o = HD.newOrder(); o.sample = true; o.client = Object.assign({}, HD.SAMPLE_CLIENT); o.from = HD.SAMPLE_FROM; o.message = HD.SAMPLE_MESSAGE; s.draft = o;
    s.orders = s.orders.filter(function (x) { return x.status !== 'new'; }); // the new order hangs alone, so the eye finds it
    HD.setState(s); HD.ui.pick = ''; HD.ui.what = 'labels'; HD.ui.tie = ''; HD.ui.view = 'gifts';
    for (var i = 0; i < n; i++) STEPS[i].done(HD.S.draft);
    HD.after = null;
  }

  /* ---------- the panel ---------- */
  function panel() {
    var bars = STEPS.map(function (x, i) { return '<i class="' + (i < at || ended ? 'past' : i === at ? 'now' : '') + '"></i>'; }).join('');
    var langs = '<div class="langs" role="group" aria-label="' + t('lang') + '">' + [['en', 'EN'], ['zh', '繁'], ['fr', 'FR']].map(function (l) { return '<button type="button" data-do="lang" data-a="' + l[0] + '" aria-pressed="' + (HD.lang === l[0]) + '">' + l[1] + '</button>'; }).join('') + '</div>';
    var body = ended
      ? '<h2 tabindex="-1" id="tour-end">' + t('yourTurn') + '</h2><p>' + t('yourTurnP') + '</p><div class="tour-end"><button type="button" class="btn" data-do="tourSample">' + t('endTry') + '</button><button type="button" class="btn line" data-do="tourOwn">' + t('endOwn') + '</button><button type="button" class="link" data-do="tourMail">' + t('endMail') + '</button><button type="button" class="link" data-do="tourAgain">' + t('endAgain') + '</button></div>'
      : '<p class="tour-say" aria-live="polite">' + t('c' + (at + 1)) + '</p><div class="tour-go">' + (still ? '' : '<button type="button" class="btn small" id="tour-pause" data-do="tourPause">' + t(paused ? 'play' : 'pause') + '</button>') + '<button type="button" class="btn small line" data-do="tourBack"' + (at ? '' : ' disabled') + '>' + t('backStep') + '</button><button type="button" class="btn small ' + (still ? '' : 'line') + '" id="tour-next" data-do="tourNext">' + t('nextStep') + '</button><button type="button" class="link" data-do="tourSkip">' + t('skipTour') + '</button></div>';
    HD.put($('#tour-panel'), '<div class="tour-top"><div class="tour-bars" role="img" aria-label="' + t('stepOf', { n: at + 1, all: STEPS.length }) + '">' + bars + '</div>' + langs + '</div>' + body);
    $('#tourbox').className = (ended ? 'end' : '') + (paused ? ' paused' : ''); D.documentElement.style.setProperty('--th', $('#tour-panel').offsetHeight + 'px');
  }
  async function play(n, jump) {
    var me = ++run; at = n; ended = false; if (jump) { D.getAnimations().forEach(function (a) { a.finish && a.effect && a.effect.getComputedTiming().endTime !== Infinity && a.finish(); }); paused = false; }
    if (still) { build(n + 1); HD.ui.view = STEPS[n].view; panel(); HD.render(); root.scrollTo({ top: 0, behavior: 'instant' }); scrollTo($(STEPS[n].still === '#tour-order' ? '#b-' + HD.ui.tourOrder : STEPS[n].still), .1); return; }
    if (jump) { build(n); HD.ui.view = STEPS[n].view; if (n === 5) HD.ui.view = 'orders'; HD.render(); root.scrollTo({ top: 0, behavior: 'instant' }); }
    panel();
    try { for (; at < STEPS.length; at++) { panel(); await STEPS[at].play(K(me)); } finish(); } catch (e) { if (e !== STOP) { if (root.console) console.error('tour', e); if (me === run) finish(); } }
  }
  function finish() { run++; at = STEPS.length - 1; ended = true; paused = false; $('#finger').className = ''; build(STEPS.length); HD.ui.view = 'labels'; HD.ui.what = 'cards'; HD.render(); scrollTo($('.prev'), .1); panel(); var e = $('#tour-end'); if (e) e.focus({ preventScroll: true }); }
  function leave(view) { run++; HD.touring = false; $('#tourbox').hidden = true; $('#tourbox').innerHTML = ''; HD.setState(JSON.parse(kept)); HD.ui.pick = ''; HD.ui.what = 'labels'; HD.$$('.top,.note,.nav,.bench,.foot,.bar').forEach(function (e) { e.inert = false; }); root.history.replaceState(null, '', '#' + view); HD.route(); }
  HD.tour = {
    start: function () {
      if (HD.touring) return; kept = JSON.stringify(HD.S); HD.touring = true; still = HD.calm(); paused = false;
      $('#tourbox').hidden = false; $('#tourbox').innerHTML = '<div id="shield"></div><div id="finger"></div><section id="tour-panel" tabindex="-1" aria-label="' + t('tourLab') + '"></section>';
      HD.$$('.top,.note,.nav,.bench,.foot,.bar').forEach(function (e) { e.inert = true; });
      $('#shield').onclick = function () { if (!still && !ended) HD.act.tourPause(); };
      play(0, true); $('#tour-panel').focus({ preventScroll: true });
    },
    words: function () { panel(); }, scenes: STEPS.length, state: function () { return { at: at, ended: ended, paused: paused }; }
  };
  HD.act.tourPause = function () {
    paused = !paused; D.getAnimations().forEach(function (a) { try { if (paused) a.pause(); else if (a.playState === 'paused') a.play(); } catch (e) { /* an animation without a timeline cannot be paused */ } });
    panel(); return false;
  };
  HD.act.tourBack = function () { play(Math.max(0, at - 1), true); return false; };
  HD.act.tourNext = function () { if (at >= STEPS.length - 1) finish(); else play(at + 1, true); return false; };
  HD.act.tourSkip = function () { finish(); return false; };
  HD.act.tourAgain = function () { play(0, true); return false; };
  HD.act.tourSample = function () { leave('gifts'); return false; };
  HD.act.tourOwn = function () { leave('people'); if (HD.S.draft.sample) { HD.S.draft = HD.newOrder(); HD.S.draft.items = {}; HD.render(); HD.save(); } var p = $('#paste'); if (p) p.focus(); return false; };
  HD.act.tourMail = function () { location.href = HD.mail(); return false; };
  D.addEventListener('keydown', function (e) { if (HD.touring && e.key === 'Escape') { if (ended) leave('gifts'); else finish(); } });
})(window);
;