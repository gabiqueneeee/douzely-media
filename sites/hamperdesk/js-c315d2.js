/* client.js */
/* HamperDesk: the client's side. Gifts, people, day, quote. */
(function (root) {
  'use strict';
  var HD = root.HD, t = HD.t, h = HD.h, D = document;
  function S() { return HD.S; }
  function draft() { return HD.S.draft; }
  function shop() { return HD.S.shop; }
  function person(id) { return draft().people.filter(function (p) { return p.id === id; })[0]; }
  function opt(v, label, on) { return '<option value="' + h(v) + '"' + (on ? ' selected' : '') + '>' + h(label) + '</option>'; }
  function check(id, on, label, data) { return '<label class="tick"><input type="checkbox" id="' + id + '" data-in="' + data + '"' + (on ? ' checked' : '') + '><span>' + label + '</span></label>'; }
  HD.optHTML = opt; HD.tickHTML = check;

  /* ---------- 1. gifts ---------- */
  HD.adultBlock = function (o) {
    if (!HD.price(o, shop()).wine) return '';
    return '<section class="adult" id="adult"><h3>' + t('adultH') + '</h3><p>' + HD.NOTICE.en + '</p><p lang="zh-Hant">' + HD.NOTICE.zh + '</p>' + check('adult-tick', o.adult, '<strong>' + t('adultTick') + '</strong>', 'adult') + '</section>';
  };
  HD.VIEWS.gifts = function () {
    var o = draft(), s = shop(), n = HD.boxes(o), steps = HD.sortedSteps(s), next = HD.nextStep(o, s), cur = HD.stepFor(n, s);
    var shelf = s.products.map(function (p) {
      var q = o.items[p.id] || 0, nm = h(HD.nm(p.name));
      return '<li class="gift" id="g-' + p.id + '"><div class="gift-pic">' + HD.art(p.art) + (q ? '<span class="gift-q num" aria-hidden="true">' + q + '</span>' : '') + '</div><div class="gift-txt"><h3>' + nm + '</h3><p class="gift-price num">' + HD.money(p.price) + '</p><ul class="has">' + p.has.map(function (x) { return '<li>' + h(HD.inside(x)) + '</li>'; }).join('') + '</ul>'
        + (p.wine || p.cold ? '<p class="marks">' + (p.wine ? '<span>' + t('wine') + '</span>' : '') + (p.cold ? '<span>' + t('cold') + '</span>' : '') + '</p>' : '') + '</div>'
        + '<div class="count"><button type="button" id="less-' + p.id + '" data-do="less" data-a="' + p.id + '" aria-label="' + t('less', { name: nm }) + '"' + (q ? '' : ' aria-disabled="true"') + '>' + HD.icon.minus + '</button><input class="num" type="text" inputmode="numeric" maxlength="4" id="q-' + p.id + '" data-in="qty" data-a="' + p.id + '" value="' + q + '" aria-label="' + t('howMany', { name: nm }) + '"><button type="button" id="more-' + p.id + '" data-do="more" data-a="' + p.id + '" aria-label="' + t('more', { name: nm }) + '">' + HD.icon.plus + '</button></div></li>';
    }).join('');
    return '<header class="hd"><p class="shop-n serif">' + h(s.name) + '<span>' + t('shopSub') + '</span></p><h2>' + t('giftsH') + '</h2><p>' + t('giftsP') + '</p></header>'
      + (shelf ? '<ul class="shelf">' + shelf + '</ul>' : '<p class="empty">' + t('shelfEmpty') + '</p>')
      + HD.adultBlock(o)
      + (steps.length ? '<section class="vol"><h3>' + t('volH') + '</h3><p class="soft">' + t('volP') + '</p><ol class="rule">' + steps.map(function (x) { return '<li class="' + (n >= x.from ? 'got' : '') + (cur === x ? ' now' : '') + '"><span>' + t('volAt', { n: x.from }) + '</span><strong>' + t('volOff', { pct: HD.pct(x.bp) }) + '</strong></li>'; }).join('') + '</ol>'
        + (next && next.add <= 15 ? '<p class="nudge">' + t('nudge', { add: next.add, pct: HD.pct(next.bp), boxes: t('boxes', { n: next.add }), name: h(HD.nm(next.name)), sum: '<strong class="num">' + HD.money(next.extra) + '</strong>' }) + ' <button type="button" class="link" data-do="addStep" data-a="' + next.id + '" data-n="' + next.add + '">' + t('nudgeDo', { boxes: t('boxes', { n: next.add }) }) + '</button></p>' : '') + '</section>' : '')
      + '<section class="one">' + check('cards-tick', o.cards, t('cardsTick', { sum: HD.money(s.card.price) }), 'cards') + '</section>';
  };
  function setQty(id, n) { var o = draft(); n = Math.max(0, Math.min(9999, n || 0)); if (n) o.items[id] = n; else delete o.items[id]; }
  HD.act.less = function (el) { var a = el.getAttribute('data-a'); setQty(a, (draft().items[a] || 0) - 1); };
  HD.act.more = function (el) { var a = el.getAttribute('data-a'); setQty(a, (draft().items[a] || 0) + 1); };
  HD.act.addStep = function (el) { var a = el.getAttribute('data-a'); setQty(a, (draft().items[a] || 0) + parseInt(el.getAttribute('data-n'), 10)); };
  HD.on.qty = function (el, type) { var v = el.value.replace(/\D/g, ''); setQty(el.getAttribute('data-a'), parseInt(v, 10)); if (type === 'change') el.value = draft().items[el.getAttribute('data-a')] || 0; };
  HD.on.adult = function (el) { draft().adult = el.checked; };
  HD.on.cards = function (el) { draft().cards = el.checked; };

  /* ---------- 2. people ---------- */
  var FIELD_OF = { name: 'name', nophone: 'phone', phone: 'phone', address: 'address', pobox: 'address', shortaddress: 'address', unit: 'address', nodistrict: 'district', district: 'district', message: 'message' };
  var FINE = { unit: 'isFine', nophone: 'keepNoPhone', shortaddress: 'keepAddress' };
  function issueText(x, p) {
    if (x.k === 'phone') return t('i_' + x.why, { n: x.n });
    return t('i_' + x.k, { typed: x.typed, n: x.n, max: x.max, name: p.name, row: x.row });
  }
  HD.issueText = issueText;
  HD.districtOptions = function (now) {
    var d = HD.district(now), out = opt('', t('chooseDistrict'), !now);
    if (now && !d) out += opt(now, t('notKnown', { name: now }), true);
    HD.ZONES.forEach(function (z) {
      var list = HD.DISTRICTS.filter(function (x) { return x[2] === z; }).map(function (x) { return [x[0], x[1]]; }).concat(HD.extraDistricts.filter(function (x) { return x.zone === z; }).map(function (x) { return [x.en, x.zh || '']; }));
      list.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
      var rg = HD.REGIONS.filter(function (x) { return x[2] === z; })[0];
      out += '<optgroup label="' + t(z) + '">' + list.map(function (x) { return opt(x[0], HD.lang === 'zh' && x[1] ? x[1] + ' ' + x[0] : x[0] + (x[1] ? ' ' + x[1] : ''), d && !d.region && d.en === x[0]); }).join('') + opt(rg[0], t('elsewhere', { zone: t(z) }), d && d.region && d.zone === z) + '</optgroup>';
    });
    return out;
  };
  function input(p, f, wrong) {
    var id = 'f-' + f + '-' + p.id, common = ' id="' + id + '" data-in="person" data-a="' + p.id + '" data-f="' + f + '"' + (wrong ? ' aria-invalid="true" aria-describedby="why-' + p.id + '"' : ''), max = shop().card.max;
    var box = f === 'district' ? '<select class="in"' + common + '>' + HD.districtOptions(p.district) + '</select>'
      : f === 'gift' ? '<select class="in"' + common + '>' + (p.gift ? '' : opt('', t('noGift'), true)) + shop().products.map(function (g) { return opt(g.id, HD.nm(g.name), p.gift === g.id); }).join('') + '</select>'
      : f === 'address' || f === 'message' ? '<textarea class="in"' + common + ' maxlength="' + (f === 'message' ? 1000 : 300) + '">' + h(p[f]) + '</textarea>'
      : '<input class="in" autocomplete="off"' + common + (f === 'phone' ? ' type="tel" inputmode="tel" maxlength="40"' : f === 'qty' ? ' type="text" inputmode="numeric" maxlength="3"' : ' type="text" maxlength="120"') + ' value="' + h(p[f]) + '">';
    return '<div class="field f-' + f + '" data-key="' + f + '"><label for="' + id + '">' + t('f_' + f) + '</label>' + box + (f === 'message' ? '<p class="hint num">' + t('left', { n: HD.letters(p.message), max: max }) + '. ' + t('ownMessage') + '</p>' : '') + '</div>';
  }
  function openTag(p, now) { // the tag laid open: what is wrong first, then every detail
    var keys = HD.ui.open.keys, live = {}, used = {}, L = '';
    (now || []).forEach(function (x) { live[x.k] = x; });
    keys.forEach(function (x) {
      var f = FIELD_OF[x.k], still = live[x.k]; if (f) used[f] = 1;
      L += '<div class="fix' + (still ? '' : ' good') + '" data-key="' + x.k + '"><p class="why" id="why-' + p.id + '">' + (still ? h(issueText(still, p)) : HD.icon.check + ' ' + t('done')) + '</p>';
      if (x.k === 'district' && still && still.guess) L += '<button type="button" class="btn small" data-do="useGuess" data-a="' + p.id + '" data-v="' + h(still.guess) + '">' + t('useGuess', { name: h(HD.lang === 'zh' ? HD.district(still.guess).zh : still.guess) }) + '</button>';
      if (x.k === 'twin') L += '<div class="row"><button type="button" class="btn small" data-do="removePerson" data-a="' + p.id + '">' + t('removeRow') + '</button><button type="button" class="link" data-do="fine" data-a="' + p.id + '" data-v="twin">' + t('keepBoth') + '</button></div>';
      if (f) L += input(p, f, !!still);
      if (still && x.k === 'message') L += '<button type="button" class="link" data-do="sharedMessage" data-a="' + p.id + '">' + t('useShared') + '</button>';
      if (still && FINE[x.k]) L += '<button type="button" class="link" data-do="fine" data-a="' + p.id + '" data-v="' + x.k + '">' + t(FINE[x.k]) + '</button>';
      L += '</div>';
    });
    var rest = ['name', 'company', 'phone', 'address', 'district', 'gift', 'qty', 'message'].filter(function (f) { return !used[f]; }).map(function (f) { return input(p, f, false); }).join('');
    var left = Object.keys(HD.bad).filter(function (id) { return id !== p.id; }).length;
    return '<div class="tag-edit"><p class="tag-r num">' + p.row + '</p><p class="tag-n serif">' + (h(p.name) || t('noName')) + '</p>' + L
      + (keys.length ? '<details' + (HD.ui.open.all ? ' open' : '') + '><summary>' + t('details') + '</summary><div class="fields">' + rest + '</div></details>' : '<div class="fields">' + rest + '</div>')
      + '<div class="row ends"><button type="button" class="btn small" id="save-' + p.id + '" data-do="saveTag">' + (left && keys.length ? t('saveNext', { n: left }) : t(keys.length ? 'save' : 'done')) + '</button><button type="button" class="link" data-do="removePerson" data-a="' + p.id + '">' + t('remove') + '</button></div></div>';
  }
  function tagHTML(p) {
    var bad = HD.bad[p.id], open = HD.ui.open && HD.ui.open.id === p.id, g = HD.product(shop(), p.gift), d = HD.district(p.district);
    return '<li class="tag gtag' + (bad ? ' todo' : ' tied') + (open ? ' open' : '') + '" id="t-' + p.id + '"><span class="hole"></span>' + (bad ? '' : HD.loop())
      + (open ? openTag(p, bad) : '<button type="button" class="tag-b" id="o-' + p.id + '" data-do="openTag" data-a="' + p.id + '" aria-expanded="false"><span class="tag-r num">' + p.row + '</span><span class="tag-n serif">' + (h(p.name) || t('noName')) + '</span><span class="tag-c">' + h(p.company) + '</span><span class="tag-d">' + h(d ? (HD.lang === 'zh' ? d.zh : d.en) : p.district) + '</span>'
        + (bad ? '<span class="tag-x">' + t('s_' + bad[0].k, { row: bad[0].row }) + '</span>' : '<span class="tag-g">' + (g ? h(HD.nm(g.name)) : t('noGift')) + (p.qty > 1 ? ', ' + t('times', { n: p.qty }) : '') + '</span>') + '</button>') + '</li>';
  }
  function pasteBox(o) {
    return '<section class="paste"><label class="lab" for="paste">' + t('pasteLab') + '</label><textarea class="in sheet" id="paste" data-free="1" data-in="paste" rows="6" spellcheck="false" placeholder="' + h(t('pasteHint')) + '"></textarea><div class="row">'
      + (o.people.length ? '<button type="button" class="btn small" data-do="readList" data-v="replace">' + t('replace') + '</button><button type="button" class="btn small line" data-do="readList" data-v="add">' + t('addTo') + '</button><button type="button" class="link" data-do="pasteOff">' + t('cancel') + '</button>'
        : '<button type="button" class="btn small" data-do="readList" data-v="replace">' + t('read') + '</button><button type="button" class="btn small line" data-do="sampleList">' + t('sample24') + '</button><button type="button" class="link" data-do="addPerson">' + t('addOne') + '</button>') + '</div></section>';
  }
  function columnsHTML() {
    var r = HD.ui.did; if (!r) return '';
    var d = r.did, L = [];
    if (d.phone) L.push(t('tidPhone', { n: d.phone })); if (d.district) L.push(t('tidDistrict', { n: d.district })); if (d.found) L.push(t('tidFound', { n: d.found }));
    return (r.cut ? '<p class="wait">' + t('cut', { n: HD.MAX_PEOPLE }) + '</p>' : '') + (L.length ? '<p class="soft">' + t('tidied', { list: L.join(', ') }) + '</p>' : '')
      + (r.columns ? '<details class="cols" id="cols"><summary>' + t('readAs') + '</summary><p class="hint">' + t('readAsP') + '</p><ul>' + r.columns.map(function (c, i) {
        return '<li><label for="col-' + i + '"><strong>' + h(c.title || t('colN', { n: i + 1 })) + '</strong><span>' + h(c.sample) + '</span></label><select class="in" id="col-' + i + '" data-in="column" data-a="' + i + '">' + HD.FIELDS.map(function (f) { return opt(f, t('f_' + f), c.as === f); }).join('') + '</select></li>';
      }).join('') + '</ul></details>' : '');
  }
  function fitHTML(o) { // do the boxes and the people match?
    var n = HD.boxes(o), need = HD.peopleBoxes(o), f = HD.fit, best = null;
    if (!o.people.length) return '';
    shop().products.forEach(function (p) { if ((o.items[p.id] || 0) > (best ? o.items[best.id] : 0)) best = p; });
    if (!n) return !shop().products.length ? '' : '<div class="fit"><p><strong>' + t('noBoxes', { people: t('persons', { n: o.people.length }) }) + '</strong></p><div class="row"><label class="vh" for="give">' + t('f_gift') + '</label><select class="in" id="give">' + shop().products.map(function (p) { return opt(p.id, HD.nm(p.name) + ', ' + HD.money(p.price)); }).join('') + '</select><button type="button" class="btn small" data-do="giveAll">' + t('giveAll') + '</button></div></div>';
    var twins = Object.keys(HD.bad).filter(function (id) { return HD.bad[id].some(function (x) { return x.k === 'twin'; }); }).length; // rows that may still be removed
    if (need > n && need - n <= twins) return '';
    if (need > n) return '<div class="fit"><p><strong>' + t('short', { boxes: t('boxes', { n: n }), people: t('persons', { n: o.people.length }) }) + '</strong></p><button type="button" class="btn small" data-do="addShort" data-a="' + best.id + '" data-n="' + (need - n) + '">' + t('shortDo', { boxes: t('boxes', { n: need - n }), name: h(HD.nm(best.name)) }) + '</button></div>';
    if (f.spare > 0 && !twins) return '<div class="fit"><p><strong>' + t('spare', { n: f.spare }) + '</strong> ' + t('spareP') + '</p><div class="row"><button type="button" class="btn small line" data-do="spareOff">' + t('spareOff', { n: f.spare }) + '</button><button type="button" class="link" data-do="spareOffice">' + t('spareOffice', { n: f.spare }) + '</button></div></div>';
    return '';
  }
  function sampleCard(o) {
    if (!o.cards) return '<p class="hint">' + t('noCards') + '</p>';
    var id = HD.ui.open && HD.ui.open.id, p = (id && person(id)) || o.people.filter(function (x) { return !HD.bad[x.id]; })[0] || { name: '', message: '' };
    return '<div class="card-prev">' + HD.cardHTML(p, o) + '</div>';
  }
  HD.VIEWS.people = function () {
    var o = draft(), bad = Object.keys(HD.bad).length, all = o.people.length, q = HD.norm(HD.ui.q || ''), list = o.people;
    if (q) list = list.filter(function (p) { return HD.norm([p.name, p.company, p.address, p.district, p.phone].join(' ')).indexOf(q) >= 0; });
    var some = list.slice(0, HD.ui.shown);
    return '<header class="hd"><h2>' + t('peopleH') + '</h2>' + (all ? '' : '<p>' + t('peopleP') + '</p>') + '</header>'
      + (!all || HD.ui.paste ? pasteBox(o) : '')
      + (all ? '<div class="state" id="state"><p class="state-n" role="status">' + (bad ? '<strong>' + t('toFix', { n: bad }) + '</strong><span>' + t('ready', { n: all - bad }) + '</span>' : '<strong class="ok">' + t('allReady', { n: all }) + '</strong>') + '</p>' + (bad ? '<button type="button" class="btn small" id="fixnext" data-do="fixNext">' + t(HD.ui.open ? 'fixNext' : 'fixFirst') + '</button>' : '') + '</div>' + fitHTML(o)
        + (all > 12 ? '<div class="find"><label class="vh" for="find">' + t('search') + '</label><input class="in" id="find" type="search" placeholder="' + t('search') + '" data-in="find" value="' + h(HD.ui.q || '') + '"></div>' : '')
        + '<h3 class="vh">' + t('tagsLab') + '</h3><div class="sheet-wrap" id="sheet"><ul class="tags" id="tags">' + some.map(tagHTML).join('') + '</ul></div>' + (some.length ? '' : '<p class="empty">' + h(t('noHit', { q: HD.ui.q })) + '</p>')
        + (list.length > some.length ? '<button type="button" class="btn line" data-do="showMore">' + t('showMore', { n: Math.min(60, list.length - some.length) }) + '</button>' : '')
        + '<div class="row after">' + (HD.ui.paste ? '' : '<button type="button" class="btn small line" data-do="pasteOn">' + t('pasteAgain') + '</button>') + '<button type="button" class="link" data-do="addPerson">' + t('addOne') + '</button></div>' + columnsHTML() : '')
      + '<section class="msg"><h3>' + t('cardH') + '</h3><p class="soft">' + t('cardP') + '</p><div class="msg-in"><div class="fields one-col"><div class="field"><label for="msg">' + t('cardMsg') + '</label><textarea class="in" id="msg" data-in="message" maxlength="600">' + h(o.message) + '</textarea><p class="hint num">' + t('left', { n: HD.letters(o.message), max: shop().card.max }) + '</p></div><div class="field"><label for="from">' + t('cardFrom') + '</label><input class="in" id="from" type="text" maxlength="80" data-in="from" value="' + h(o.from) + '"></div></div>' + sampleCard(o) + '</div></section>';
  };
  /* reading a list, and the rows turning into tags */
  function readText(text, mode, forced) {
    var o = draft(), r = HD.readList(text, shop(), forced);
    if (!r.people.length) { HD.say(t('noneRead')); return false; }
    if (mode === 'add') { r.people.forEach(function (p) { p.row = o.people.length + 1; if (o.people.length < HD.MAX_PEOPLE) o.people.push(p); }); r.columns = null; } else o.people = r.people;
    HD.ui.did = { columns: r.columns, did: r.did, cut: r.cut, text: text }; HD.ui.paste = false; HD.ui.open = null; HD.ui.q = ''; HD.ui.shown = 60;
    var raw = r.raw || [];
    HD.after = function () { HD.flight = HD.fly(raw, r.header); };
    return true;
  }
  HD.readText = readText;
  HD.act.readList = function (el) { return readText(HD.$('#paste').value, el.getAttribute('data-v')); };
  HD.act.sampleList = function () { return readText(HD.sampleText(), 'replace'); };
  HD.act.fromSite = function (enc) { // a list typed on the public page
    var text = ''; try { text = decodeURIComponent(enc); } catch (e) { text = enc; }
    HD.S.draft = Object.assign(HD.newOrder(), { items: {}, message: '' }); HD.ui.view = 'people'; root.history.replaceState(null, '', '#people'); readText(text, 'replace'); HD.render(); HD.save();
  };
  HD.on.paste = function (el, type) { // a pasted table is read at once; typed text waits for the button
    if (type !== 'input' || draft().people.length || !/\t.*\n|\n.*\t/.test(el.value)) return false;
    return readText(el.value, 'replace');
  };
  HD.on.column = function (el) {
    var r = HD.ui.did, as = r.columns.map(function (c) { return c.as; }); as[+el.getAttribute('data-a')] = el.value;
    var x = HD.readList(r.text, shop(), as); draft().people = x.people; HD.ui.did = { columns: x.columns, did: x.did, cut: x.cut, text: r.text };
  };
  HD.fly = function (raw, header) {
    var wrap = HD.$('#sheet'); if (!wrap || HD.calm() || !wrap.animate) return Promise.resolve();
    var slow = HD.touring ? 1.35 : 1, box = wrap.getBoundingClientRect(), tags = HD.$$('#tags > .tag'), n = Math.min(tags.length, box.width > 700 ? 15 : 12), H = 28, jobs = [];
    var target = root.scrollY + box.top - 96; if (Math.abs(target - root.scrollY) > 8) root.scrollTo({ top: Math.max(0, target), behavior: 'instant' });
    box = wrap.getBoundingClientRect(); var rows = raw.slice(header ? 1 : 0), cut = 'polygon(CUT 0,calc(100% - CUT) 0,100% CUT,100% 100%,0 100%,0 CUT)';
    tags.forEach(function (tag, i) {
      if (i >= n) { jobs.push(tag.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: (650 + n * 80 + 300) * slow, fill: 'backwards' }).finished); return; }
      var r = tag.getBoundingClientRect(), g = D.createElement('div'), cells = rows[i] || []; g.className = 'ghost'; g.setAttribute('aria-hidden', 'true');
      g.innerHTML = '<b>' + (i + 1) + '</b>' + cells.slice(0, box.width > 700 ? 6 : 4).map(function (c) { return '<span>' + h(c) + '</span>'; }).join('');
      if (tag.classList.contains('todo')) g.className += ' todo';
      wrap.appendChild(g);
      var from = { left: '0px', top: i * H + 'px', width: box.width + 'px', height: H + 'px', clipPath: cut.replace(/CUT/g, '0px') }, to = { left: r.left - box.left + 'px', top: r.top - box.top + 'px', width: r.width + 'px', height: r.height + 'px', clipPath: cut.replace(/CUT/g, '20px') };
      var delay = (650 + i * 80) * slow, time = 620 * slow;
      g.animate([from, to], { duration: time, delay: delay, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'both' });
      Array.prototype.forEach.call(g.children, function (c) { c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: time * .5, delay: delay + time * .15, fill: 'both' }); });
      jobs.push(tag.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 * slow, delay: delay + time - 60, fill: 'backwards' }).finished.then(function () { g.remove(); }, function () { g.remove(); }));
      var lp = HD.$('.loop', tag); if (lp) lp.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 260 * slow, delay: delay + time + 60, fill: 'backwards' });
    });
    return Promise.all(jobs.map(function (j) { return j.catch(function () { }); }));
  };
  /* opening, fixing and closing a tag */
  function show(id) {
    var i = draft().people.findIndex(function (p) { return p.id === id; }); if (i >= HD.ui.shown) HD.ui.shown = i + 20;
    HD.ui.open = { id: id, keys: (HD.issues()[id] || []).slice(), all: false };
    HD.after = function () {
      var el = HD.$('#t-' + id); if (!el) return;
      var top = el.getBoundingClientRect().top + root.scrollY - (root.innerWidth < 900 ? 96 : 120);
      root.scrollTo({ top: Math.max(0, top), behavior: HD.calm() ? 'instant' : 'smooth' });
      var f = HD.$('.fix .btn, .fix .in', el) || HD.$('.in', el); if (f && !HD.touring) f.focus({ preventScroll: true });
    };
  }
  HD.showTag = show;
  HD.act.openTag = function (el) { show(el.getAttribute('data-a')); };
  HD.act.fixNext = function () { HD.act.saveTag(true); };
  HD.act.saveTag = function (force) {
    var was = HD.ui.open, bad = HD.issues(), list = draft().people, i = was ? list.findIndex(function (p) { return p.id === was.id; }) : -1, next = null, k;
    HD.ui.open = null; if (was) tidyPerson(person(was.id));
    if ((was && was.keys.length) || force === true) for (k = 1; k <= list.length; k++) { var p = list[(i + k + list.length) % list.length]; if (bad[p.id] && (!was || p.id !== was.id)) { next = p; break; } }
    if (next) show(next.id); else if (was) HD.after = function () { var b = HD.$('#o-' + was.id); if (b && !HD.touring) b.focus({ preventScroll: true }); };
  };
  function tidyPerson(p) { if (!p) return; var ph = HD.phone(p.phone), d = HD.district(p.district); if (!ph.bad) p.phone = ph.v; if (d && !/[\u4e00-\u9fff]/.test(p.district)) p.district = d.en; p.address = HD.clean(p.address.replace(/\s*\n\s*/g, ', ')); p.name = HD.clean(p.name); }
  HD.on.person = function (el, type) {
    var p = person(el.getAttribute('data-a')), f = el.getAttribute('data-f'), v = el.value, o = draft(); if (!p) return false;
    if (HD.ui.open && !HD.ui.open.all) { var d = el.closest('details'); if (d) HD.ui.open.all = true; }
    if (f === 'qty') { v = Math.max(1, Math.min(999, parseInt(v, 10) || 1)); if (type !== 'change' && !el.value) return false; if (p.gift) o.items[p.gift] = Math.max(0, (o.items[p.gift] || 0) + v - p.qty); p.qty = v; return; }
    if (f === 'gift') { if (!v) return false; if (p.gift && o.items[p.gift]) { setQty(p.gift, o.items[p.gift] - p.qty); setQty(v, (o.items[v] || 0) + p.qty); } p.gift = v; p.set = true; return; }
    p[f] = v; if (f !== 'message') p.ok = {};
    if (type === 'change') tidyPerson(p);
  };
  function closeAnd(id) { var o = HD.ui.open; if (o && o.id === id) { if (o.keys.length <= 1) HD.act.saveTag(); else o.keys = o.keys.slice(); } }
  HD.act.useGuess = function (el) { var p = person(el.getAttribute('data-a')); p.district = el.getAttribute('data-v'); closeAnd(p.id); };
  HD.act.fine = function (el) { var p = person(el.getAttribute('data-a')); p.ok[el.getAttribute('data-v')] = 1; closeAnd(p.id); };
  HD.act.sharedMessage = function (el) { var p = person(el.getAttribute('data-a')); p.message = ''; closeAnd(p.id); };
  HD.act.removePerson = function (el) {
    var id = el.getAttribute('data-a'), o = draft(), p = person(id), was = JSON.stringify(HD.S), had = HD.ui.open && HD.ui.open.keys.length, i = o.people.indexOf(p), bad, next;
    o.people.splice(i, 1); HD.ui.open = null; HD.say(t('removed', { name: p.name || t('noName') }), was);
    if (had) { bad = HD.issues(); next = o.people.slice(i).concat(o.people.slice(0, i)).filter(function (x) { return bad[x.id]; })[0]; if (next) show(next.id); }
  };
  HD.act.addPerson = function () { var o = draft(), p = HD.person({}, o.people.reduce(function (m, x) { return Math.max(m, x.row); }, 0) + 1); o.people.push(p); HD.ui.q = ''; HD.ui.shown = Math.max(HD.ui.shown, o.people.length); show(p.id); HD.ui.open.keys = []; };
  HD.act.pasteOn = function () { HD.ui.paste = true; HD.after = function () { var p = HD.$('#paste'); p.value = ''; p.focus(); }; };
  HD.act.pasteOff = function () { HD.ui.paste = false; };
  HD.act.showMore = function () { HD.ui.shown += 60; };
  HD.on.find = function (el) { HD.ui.q = el.value; HD.ui.open = null; };
  HD.on.message = function (el) { draft().message = el.value; };
  HD.on.from = function (el) { draft().from = el.value; };
  HD.act.giveAll = function () { var id = HD.$('#give').value, o = draft(); o.items = {}; setQty(id, HD.peopleBoxes(o)); o.people.forEach(function (p) { p.set = false; }); };
  HD.act.addShort = HD.act.addStep;
  HD.act.spareOff = function () { var o = draft(), l = HD.fit.left; for (var k in l) if (l[k] > 0) setQty(k, o.items[k] - l[k]); };
  HD.act.spareOffice = function () {
    var o = draft(), l = HD.fit.left, first = null; o.people.forEach(function (p) { if (p.gift) p.set = true; });
    for (var k in l) if (l[k] > 0) { var p = HD.person({ name: o.client.contact, company: o.client.company, phone: HD.phone(o.client.phone).v, gift: k, qty: l[k] }, o.people.reduce(function (m, x) { return Math.max(m, x.row); }, 0) + 1); o.people.push(p); first = first || p; }
    if (first) show(first.id);
  };

  /* ---------- 3. the day ---------- */
  HD.leaf = function (d, cls) {
    var red = HD.dow(d) === 0 || HD.HOLIDAYS[d], fr = HD.lang === 'fr' ? 'fr' : 'en';
    return '<div class="leaf ' + (red ? 'red ' : '') + (cls || '') + '"><span>' + HD.monthOnly(d, fr, !!cls) + ' <span lang="zh-Hant">' + HD.monthOnly(d, 'zh') + '</span></span><b class="num">' + (+d.slice(8)) + '</b><span>' + (cls ? HD.dayName(HD.dow(d), fr, true) : HD.dayName(HD.dow(d), fr)) + ' <span lang="zh-Hant">' + HD.dayName(HD.dow(d), 'zh') + '</span></span></div>';
  };
  function whyText(st) {
    var d = HD.date(st.date), s = shop(); d = d.charAt(0).toUpperCase() + d.slice(1);
    return t('w_' + st.why, { date: d, n: s.days.lead, name: st.holiday ? HD.nm(st.holiday) : '', booked: st.booked, cap: s.days.cap });
  }
  HD.VIEWS.day = function () {
    var o = draft(), s = shop(), now = HD.now(), soon = HD.earliest(now, s), m = HD.ui.month || (o.day && o.day >= now.date ? o.day : soon).slice(0, 7), first = m + '-01', monday = HD.lang === 'fr' ? 1 : 0;
    var lead = (HD.dow(first) - monday + 7) % 7, days = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate(), cells = '', heads = '', i, st, d, notes = [];
    for (i = 0; i < 7; i++) heads += '<th scope="col" abbr="' + HD.dayName((i + monday) % 7, HD.lang) + '">' + HD.dayName((i + monday) % 7, HD.lang, true) + '</th>';
    var row = ''; for (i = 0; i < lead; i++) row += '<td></td>';
    for (i = 1; i <= days; i++) {
      d = m + '-' + (i < 10 ? '0' : '') + i; st = HD.dayState(d, now, s, S().orders, o); if (st.holiday) notes.push([i, HD.nm(st.holiday)]);
      row += '<td><button type="button" id="d-' + d + '" data-do="pickDay" data-a="' + d + '" class="dy ' + (st.why || 'free') + (st.holiday ? ' hol' : st.sunday ? ' sun' : '') + (o.day === d ? ' on' : '') + (d === now.date ? ' now' : '') + '"' + (o.day === d ? ' aria-pressed="true"' : '') + (st.open ? '' : ' aria-disabled="true"') + ' aria-label="' + HD.date(d) + (st.open ? '' : ', ' + t(st.why === 'late' || st.why === 'past' ? 'kLate' : st.why === 'full' ? 'kFull' : st.why === 'holiday' ? 'kHol' : 'kOff')) + '">' + i + '</button></td>';
      if ((lead + i) % 7 === 0) { cells += '<tr>' + row + '</tr>'; row = ''; }
    }
    if (row) cells += '<tr>' + row + '</tr>';
    var pick = o.day ? HD.dayState(o.day, now, s, S().orders, o) : null, firms = o.people.filter(function (p) { return p.company; }).length, ask = HD.ui.why ? HD.dayState(HD.ui.why, now, s, S().orders, o) : null;
    var say = ask && ask.why ? '<p class="wait" role="status">' + h(whyText(ask)) + '</p>' : '';
    var side = pick ? HD.leaf(o.day) + '<div class="day-say">' + (pick.open ? '<p class="day-full">' + HD.date(o.day) + '</p><p>' + t('dayBy', { hour: HD.hour(s.days.cut), date: HD.date(HD.lastOrder(o.day, s)) }) + '</p>' + (HD.dow(o.day) === 6 && firms ? '<p class="wait">' + t('satHint', { n: firms }) + '</p>' : '') : '<p class="wait">' + h(whyText(pick)) + '</p><button type="button" class="btn small" data-do="pickDay" data-a="' + soon + '">' + t('takeSoonest') + '</button>') + say + '</div>'
      : '<div class="day-say"><p>' + t('soonest', { date: HD.date(soon) }) + '</p><button type="button" class="btn small" data-do="pickDay" data-a="' + soon + '">' + t('takeSoonest') + '</button>' + say + '</div>';
    return '<header class="hd"><h2>' + t('dayH') + '</h2><p>' + t('dayP', { n: s.days.lead }) + '</p></header><div class="day"><div class="day-pick" id="daypick">' + side + '</div><div class="cal"><div class="cal-h"><button type="button" class="sq" data-do="month" data-a="-1" aria-label="' + t('prev') + '"' + (m <= now.date.slice(0, 7) ? ' disabled' : '') + '>' + HD.icon.left + '</button><h3 aria-live="polite">' + HD.month(first) + '</h3><button type="button" class="sq" data-do="month" data-a="1" aria-label="' + t('next') + '">' + HD.icon.right + '</button></div><table><thead><tr>' + heads + '</tr></thead><tbody>' + cells + '</tbody></table>'
      + (notes.length ? '<ul class="cal-n">' + notes.map(function (n) { return '<li><b class="num">' + n[0] + '</b> ' + h(n[1]) + '</li>'; }).join('') + '</ul>' : '') + (first > HD.HOLIDAYS_UNTIL ? '<p class="hint">' + t('noHolidays') + '</p>' : '')
      + '<p class="key"><span><i class="dy late">8</i>' + t('kLate') + '</span><span><i class="dy sunday sun">8</i>' + t('kOff') + '</span><span><i class="dy holiday hol">8</i>' + t('kHol') + '</span><span><i class="dy on">8</i>' + t('kPick') + '</span></p></div></div>';
  };
  HD.act.month = function (el) { var now = HD.now(), cur = HD.ui.month || HD.$('.dy').getAttribute('data-a').slice(0, 7), y = +cur.slice(0, 4), m = +cur.slice(5) - 1 + (+el.getAttribute('data-a')); var d = new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 7); if (d >= now.date.slice(0, 7) && d < '2035') HD.ui.month = d; HD.ui.why = ''; };
  HD.act.pickDay = function (el) { var d = el.getAttribute('data-a'), st = HD.dayState(d, HD.now(), shop(), S().orders, draft()); if (st.open) { draft().day = d; HD.ui.why = ''; HD.ui.month = d.slice(0, 7); } else HD.ui.why = d; };

  /* ---------- 4. the quote ---------- */
  HD.gaps = function (o, s) { // what is still needed before the order can be sent
    var g = [], p = HD.price(o, s);
    if (!p.boxes) g.push(['needGifts', 'gifts']);
    if (!o.day || !HD.dayState(o.day, HD.now(), s, S().orders, o).open) g.push(['needDay', 'day']);
    if (!HD.clean(o.client.company) && !HD.clean(o.client.contact)) g.push(['needWho', 'quote']);
    if (p.wine && !o.adult) g.push(['needAdult', 'quote']);
    return g;
  };
  function print(o) { return JSON.stringify([o.items, o.people.map(function (p) { return [p.name, p.company, p.phone, p.address, p.district, p.message, p.gift, p.qty]; }), o.day, o.client, o.from, o.message, o.cards]); }
  HD.changedSinceSent = function (o) { return o.sentAs !== print(o); };
  HD.VIEWS.quote = function () {
    var o = draft(), s = shop(), g = HD.gaps(o, s), bad = Object.keys(HD.bad).length, sent = o.ref && !HD.changedSinceSent(o), txt = HD.quoteText(o, s, true);
    function who(k, type) { return '<div class="field"><label for="w-' + k + '">' + t('q_' + k) + '</label><input class="in" id="w-' + k + '" type="' + type + '" maxlength="120" data-in="who" data-f="' + k + '" value="' + h(o.client[k]) + '"></div>'; }
    return '<header class="hd"><h2>' + t('quoteH') + '</h2><p>' + t('quoteP') + '</p></header>'
      + (sent ? '<section class="sent" id="sent"><h3>' + t('sentH') + '</h3><p>' + t('sentP') + '</p><div class="row"><a class="btn small" href="#orders">' + t('sentGo') + '</a><button type="button" class="link" data-do="newOrder">' + t('newOrder') + '</button></div></section>' : '')
      + (o.ref && !sent ? '<p class="wait">' + t('editing', { ref: h(o.ref) }) + '</p>' : '')
      + (g.length ? '<div class="need" id="need"><p><strong>' + t('beforeSend') + '</strong></p><ul>' + g.map(function (x) { return '<li>' + (x[1] === 'quote' ? t(x[0]) : '<a href="#' + x[1] + '">' + t(x[0]) + '</a>') + '</li>'; }).join('') + '</ul></div>' : '')
      + (HD.price(o, s).wine && !o.adult ? HD.adultBlock(o) : '')
      + (bad ? '<p class="wait">' + t('stillFix', { n: bad }) + '</p>' : '')
      + '<div class="paper">' + HD.quoteHTML(o, s) + '</div>'
      + '<div class="row acts"><button type="button" class="btn small" data-do="printQuote">' + t('print') + '</button><a class="btn small line" id="wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(txt) + '">' + t('whats') + '</a><button type="button" class="link" data-do="copyQuote">' + t('copyText') + '</button><button type="button" class="link" data-do="saveOrder">' + t('saveFile') + '</button></div>' + (o.people.length ? check('with-list', HD.ui.withList, t('withList'), 'withList') : '')
      + '<section class="who"><h3>' + t('whoH') + '</h3><div class="fields">' + who('company', 'text') + who('contact', 'text') + who('phone', 'tel') + who('email', 'email') + '</div></section>';
  };
  HD.on.withList = function (el) { HD.ui.withList = el.checked; };
  HD.on.who = function (el) { draft().client[el.getAttribute('data-f')] = el.value; };
  HD.act.printQuote = function () { HD.printPages(HD.quoteHTML(draft(), shop()) + (HD.ui.withList ? HD.peopleTable(draft(), shop()) : ''), 'quote'); return false; };
  HD.act.copyQuote = function () { HD.copy(HD.quoteText(draft(), shop(), true)); return false; };
  HD.act.saveOrder = function () { var o = JSON.parse(JSON.stringify(draft())); o.ref = o.ref || nextRef(false); HD.download('order-' + HD.slug(o.client.company || o.ref) + '.json', JSON.stringify({ hamperdesk: 'order', v: 1, order: o }, null, 1), 'application/json'); return false; };
  function nextRef(take) { var n = S().seq, r = (shop().prefix || 'HD') + '-0' + n; if (take) S().seq = n + 1; return r; }
  HD.nextRef = nextRef;
  HD.act.send = function () {
    var o = draft(), g = HD.gaps(o, shop());
    if (g.length) { HD.after = function () { if (HD.ui.view !== 'quote') return HD.go('quote'); var n = HD.$('#need'); if (n) n.scrollIntoView({ block: 'center' }); }; HD.say(t('beforeSend') + ' ' + t(g[0][0]) + '.'); return; }
    var had = o.ref && HD.byRef(o.ref); if (!o.ref) o.ref = nextRef(true);
    o.sentAs = print(o); var c = JSON.parse(JSON.stringify(o)); c.status = 'new'; delete c.snap; c.created = HD.now().date;
    if (had) S().orders[S().orders.indexOf(had)] = c; else S().orders.push(c);
    if (had) HD.say(t('updated')); HD.after = function () { var n = HD.$('#sent'); if (n && !HD.touring) n.scrollIntoView({ block: 'center' }); };
  };
  HD.act.newOrder = function () { HD.S.draft = HD.newOrder(); HD.setState(HD.S); HD.after = function () { HD.go('gifts'); }; };
})(window);
;
/* paper.js */
/* HamperDesk: everything that ends up on paper or in a file. Quote, labels, gift cards, packing list, courier list. */
(function (root) {
  'use strict';
  var HD = root.HD, t = HD.t, h = HD.h, D = document;
  function zh(s) { return ' <span lang="zh-Hant" class="zh">' + s + '</span>'; }
  HD.slug = function (s) { return HD.clean(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'hamperdesk'; };

  /* ---------- printing ---------- */
  HD.printPages = function (html, kind) { // sheets of labels go to the very edge; letters keep a margin
    var css = D.getElementById('pagecss') || D.head.appendChild(D.createElement('style')); css.id = 'pagecss';
    css.textContent = '@page{size:A4 portrait;margin:' + (kind === 'sheet' ? '0' : '14mm 15mm') + '}';
    var el = HD.$('#print'); el.className = 'print-' + kind; el.innerHTML = html; root.print();
  };

  /* ---------- the quote, always in English and Traditional Chinese ---------- */
  var ZONE_ZH = { hki: '香港島', kln: '九龍', nt: '新界', isl: '大嶼山及離島' };
  HD.quoteHTML = function (o, s) {
    var k = o.snap || s, p = HD.price(o, k), E = function (key, v) { return t(key, v, 'en'); }, day = o.created || HD.now().date, rows = '', sh = HD.S.shop;
    function dt(d) { return HD.date(d, 'plain', 'en') + '<br>' + zh(HD.date(d, 'plain', 'zh')); }
    function row(en, cn, q, unit, amount) { rows += '<tr><td>' + h(en) + (cn && cn !== en ? '<br>' + zh(h(cn)) : '') + (q ? '<span class="q-sub num">' + q + ' × ' + unit + '</span>' : '') + '</td><td class="q-c num">' + (q || '') + '</td><td class="q-c num">' + (unit || '') + '</td><td class="num">' + amount + '</td></tr>'; }
    p.lines.forEach(function (x) { row(x.name[0], x.name[1], x.q, HD.money(x.unit, true), HD.money(x.amount, true)); });
    if (p.step) row('Volume price, ' + p.step.from + ' boxes or more: ' + HD.pct(p.step.bp) + ' off', '批量優惠（' + p.step.from + '盒或以上減' + HD.pct(p.step.bp) + '）', '', '', HD.money(-p.off, true));
    if (p.cardCount) row('Message cards', '心意卡', p.cardCount, HD.money(k.card.price, true), HD.money(p.cards, true));
    p.stops.forEach(function (x) { row('Delivery, ' + E(x.zone) + ', per address', '送貨（' + ZONE_ZH[x.zone] + '，按地址計）', x.n, HD.money(x.fee, true), HD.money(x.amount, true)); });
    var by = o.day ? HD.lastOrder(o.day, sh) : '';
    return '<article class="q" lang="en"><header class="q-h"><div><p class="q-shop serif">' + h(sh.name) + '</p><p>' + h(sh.address) + '<br>' + h([sh.phone, sh.email].filter(Boolean).join('  ')) + '</p></div><div class="q-t"><p class="serif">Quotation' + zh('報價單') + '</p><p class="num">' + h(o.ref || HD.nextRef(false)) + '</p></div></header>'
      + '<dl class="q-m"><div class="q-to"><dt>To' + zh('致') + '</dt><dd>' + (h(o.client.company) || '&nbsp;') + (o.client.contact ? '<br>' + h(o.client.contact) : '') + (o.client.phone || o.client.email ? '<br>' + h([o.client.phone, o.client.email].filter(Boolean).join('  ')) : '') + '</dd></div><div><dt>Date' + zh('日期') + '</dt><dd>' + dt(day) + '</dd></div><div><dt>Valid until' + zh('有效期至') + '</dt><dd>' + dt(HD.add(day, sh.valid)) + '</dd></div><div><dt>Delivery day' + zh('送貨日期') + '</dt><dd>' + (o.day ? dt(o.day) : 'To be chosen<br>' + zh('待定')) + '</dd></div></dl>'
      + '<table class="q-l"><thead><tr><th scope="col">Item' + zh('項目') + '</th><th scope="col" class="q-c">Qty' + zh('數量') + '</th><th scope="col" class="q-c">Each' + zh('單價') + '</th><th scope="col">HK$' + zh('港元') + '</th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<dl class="q-s"><div class="q-total"><dt>Total' + zh('總額') + '</dt><dd class="num" id="q-total">' + HD.money(p.total) + '</dd></div>' + (k.deposit > 0 ? '<div><dt>Deposit to confirm, ' + k.deposit + '%' + zh('確認訂金') + '</dt><dd class="num">' + HD.money(p.deposit) + '</dd></div>' : '') + '</dl>'
      + (p.waiting || !o.people.length ? '<p class="q-n">Delivery is not complete yet: ' + (o.people.length ? p.waiting + ' address' + (p.waiting === 1 ? ' has' : 'es have') + ' no known district.' : 'the list of people is still to come.') + zh('送貨費尚未齊全，待補資料。') + '</p>' : '')
      + (by ? '<p class="q-n">To keep this delivery day, please confirm before ' + HD.hour(sh.days.cut, 'en') + ' on ' + HD.date(by, 'plain', 'en') + '.' + zh('如需保留此送貨日，請於' + HD.date(by, 'plain', 'zh') + HD.hour(sh.days.cut, 'zh') + '前確認。') + '</p>' : '')
      + (p.wine ? '<p class="q-n q-law">' + HD.NOTICE.en + '<br>' + zh(HD.NOTICE.zh) + '</p>' : '')
      + '<div class="q-sign"><p>Accepted by, signature and company chop' + zh('客戶簽署及公司印章') + '</p><p>Date' + zh('日期') + '</p></div></article>';
  };
  HD.peopleTable = function (o, s) { // second sheet of the quote
    if (!o.people.length) return '';
    return '<section class="q q-list" lang="en"><h2>Who receives what' + zh('收件名單') + '</h2><table class="q-l"><thead><tr><th>No.</th><th>Name' + zh('姓名') + '</th><th>Address' + zh('地址') + '</th><th>Gift' + zh('禮品') + '</th></tr></thead><tbody>' + o.people.map(function (p, i) {
      var g = HD.product(o.snap || s, p.gift); return '<tr><td class="num">' + (i + 1) + '</td><td>' + h(p.name) + '<br>' + h(p.company) + '</td><td>' + h(p.address) + '<br>' + h(where(p)) + '</td><td>' + (g ? h(g.name[0]) : '') + (p.qty > 1 ? ' × ' + p.qty : '') + '</td></tr>';
    }).join('') + '</tbody></table></section>';
  };
  /* the same quote as a plain message */
  HD.quoteText = function (o, s, fromClient) {
    var k = o.snap || s, p = HD.price(o, k), sh = HD.S.shop, L = [];
    if (fromClient) L.push(t('wa_client', { shop: sh.name }), ''); else L.push(t('wa_hi', { name: o.client.contact || o.client.company }), t('wa_quote', { ref: o.ref || HD.nextRef(false), shop: sh.name }), '');
    p.lines.forEach(function (x) { L.push(x.q + ' × ' + HD.nm(x.name) + ': ' + HD.money(x.amount)); });
    if (p.step) L.push(t('volume', { from: p.step.from, pct: HD.pct(p.step.bp) }) + ': ' + HD.money(-p.off));
    if (p.cardCount) L.push(t('cards', { n: p.cardCount }) + ': ' + HD.money(p.cards));
    p.stops.forEach(function (x) { L.push(t('delivery') + ', ' + t('stop', { zone: t(x.zone), n: x.n }) + ': ' + HD.money(x.amount)); });
    L.push('*' + t('wa_total', { sum: HD.money(p.total) }) + '*');
    if (k.deposit > 0) L.push(t('wa_deposit', { sum: HD.money(p.deposit) }));
    if (o.day) L.push('', t('wa_day', { date: HD.date(o.day) }), t('wa_by', { hour: HD.hour(sh.days.cut), date: HD.date(HD.lastOrder(o.day, sh)) }));
    if (p.wine) L.push('', HD.NOTICE.en, HD.NOTICE.zh);
    return L.join('\n');
  };
  HD.missingText = function (o, bad) {
    var L = [t('wa_hi', { name: o.client.contact || o.client.company }), t('wa_missing', { ref: o.ref }), ''];
    o.people.forEach(function (p) { (bad[p.id] || []).forEach(function (x) { L.push('- ' + t('wa_row', { row: p.row, name: p.name || t('noName'), what: HD.issueText(x, p) })); }); });
    return L.join('\n');
  };

  /* ---------- gift cards and address labels ---------- */
  function where(p) { var d = HD.district(p.district); return d ? d.en + (d.zh ? ' ' + d.zh : '') : p.district; }
  HD.cardHTML = function (p, o) {
    var m = HD.clean(p.message) || HD.clean(o.message), n = HD.letters(m);
    return '<div class="gcard' + (n > 110 ? ' long' : n > 60 ? ' mid' : '') + '"><svg class="gc-cut" viewBox="0 0 95 68" preserveAspectRatio="none" aria-hidden="true"><path d="M8 .4H87L94.600 8V67.600H.4V8Z"/></svg><span class="gc-hole"></span><p class="gc-to">' + h(t('cardTo', { name: p.name || '' })) + '</p><p class="gc-m serif">' + h(m) + '</p><p class="gc-f">' + h(o.from) + '</p></div>';
  };
  HD.LAY = { // printed sizes in millimetres, for common A4 sheets
    l8: { c: 2, r: 4, w: 99.1, h: 67.7, x: 4.65, y: 13.1, gx: 2.5 }, l14: { c: 2, r: 7, w: 99.1, h: 38.1, x: 4.65, y: 15.15, gx: 2.5 }, l21: { c: 3, r: 7, w: 63.5, h: 38.1, x: 7.25, y: 15.15, gx: 2.5 },
    c8: { c: 2, r: 4, w: 95, h: 68, x: 7.5, y: 8, gx: 5, gy: 3 }, c4: { c: 2, r: 2, w: 98, h: 140, x: 4.5, y: 6, gx: 5, gy: 5 }
  };
  /* one entry for every box: a person with three boxes gets three labels */
  HD.boxList = function (orders) {
    var L = [];
    orders.forEach(function (o) {
      var s = o.snap || HD.S.shop; HD.assign(o, s);
      o.people.forEach(function (p) { var g = HD.product(s, p.gift); for (var i = 1; i <= p.qty; i++) L.push({ o: o, p: p, i: i, of: p.qty, gift: g }); });
    });
    return L;
  };
  HD.labelHTML = function (x) {
    var p = x.p, d = HD.district(p.district), sh = HD.S.shop, ph = HD.phone(p.phone);
    return '<div class="lbl"><p class="lb-top"><span>' + h(sh.name) + '</span><span class="num">' + h(x.o.ref) + ', ' + p.row + '</span></p><p class="lb-n">' + h(p.name) + '</p><p class="lb-c">' + h(p.company) + '</p><p class="lb-a">' + h(p.address) + '</p><p class="lb-d">' + h(where(p)) + '</p><p class="lb-p num">' + h(ph.v) + '</p><p class="lb-b"><span>' + (x.gift ? h(HD.nm(x.gift.name)) : '') + (x.of > 1 ? ', ' + t('boxOf', { n: x.i, all: x.of }) : '') + '</span>' + (x.gift && x.gift.cold ? '<strong>Keep cold 請冷藏</strong>' : '') + '</p></div>';
  };
  HD.sheets = function (list, lay, skip, draw) {
    var G = HD.LAY[lay], per = G.c * G.r, pages = [], i, k, n, pg = '';
    skip = Math.max(0, Math.min(per - 1, skip || 0));
    for (i = 0; i < list.length; i++) {
      k = i + skip; n = k % per; if (n === 0 && pg) { pages.push(pg); pg = ''; }
      pg += '<div class="cell" style="left:' + (G.x + (n % G.c) * (G.w + (G.gx || 0))).toFixed(2) + 'mm;top:' + (G.y + Math.floor(n / G.c) * (G.h + (G.gy || 0))).toFixed(2) + 'mm;width:' + G.w + 'mm;height:' + G.h + 'mm">' + draw(list[i]) + '</div>';
    }
    if (pg) pages.push(pg);
    return pages.map(function (x) { return '<div class="a4 lay-' + lay + '">' + x + '</div>'; });
  };
  HD.fitPages = function () { HD.$$('.a4-box').forEach(function (b) { b.style.setProperty('--k', (b.clientWidth / 793.7).toFixed(4)); }); };
  root.addEventListener('resize', HD.fitPages);

  /* ---------- list for the courier ---------- */
  HD.courierCSV = function (orders) {
    var rows = [t('csvHead').split(',')], n = 0;
    HD.boxList(orders).forEach(function (x) {
      var d = HD.district(x.p.district), ph = HD.phone(x.p.phone); n++;
      rows.push([x.o.day, x.o.ref, x.i, x.of, x.p.name, x.p.company, ph.v, x.p.address, where(x.p), d ? t(d.zone) : '', x.gift ? HD.nm(x.gift.name) : '', x.gift && x.gift.cold ? t('keepCold') : '', x.o.client.company]);
    });
    return HD.csv(rows);
  };

  /* ---------- packing list on paper ---------- */
  HD.packingHTML = function (day, orders) {
    var s = HD.S.shop, list = HD.boxList(orders);
    list.sort(function (a, b) { var x = HD.district(a.p.district), y = HD.district(b.p.district); return HD.ZONES.indexOf(x && x.zone) - HD.ZONES.indexOf(y && y.zone) || (where(a.p) < where(b.p) ? -1 : where(a.p) > where(b.p) ? 1 : 0); });
    return '<section class="q pk"><header class="q-h"><p class="q-shop serif">' + t('packH') + '</p><p class="serif">' + HD.date(day) + '</p></header><h2>' + t('shelfH') + '</h2><ul class="pk-s">' + HD.shelf(orders, s).map(function (x) { return '<li><i></i><b class="num">' + x.n + '</b> ' + h(HD.inside(x.what)) + '</li>'; }).join('') + '</ul><h2>' + t('goH') + '</h2><table class="q-l"><tbody>' + list.map(function (x) {
      return '<tr><td class="pk-t"><i></i></td><td><strong>' + h(x.gift ? HD.nm(x.gift.name) : '') + '</strong><br>' + h(x.o.ref) + ', ' + x.p.row + (x.of > 1 ? '<br>' + t('boxOf', { n: x.i, all: x.of }) : '') + '</td><td><strong>' + h(x.p.name) + '</strong><br>' + h(x.p.company) + '</td><td>' + h(x.p.address) + '<br>' + h(where(x.p)) + '</td></tr>';
    }).join('') + '</tbody></table></section>';
  };
  HD.whereText = where;
})(window);
;