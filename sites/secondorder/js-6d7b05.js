/* follow.js */
/* follow.js: "Follow one shopper". Buttons go to the rules in engine.js, the answers are drawn on the street. */
(function () {
  'use strict';
  var SO = window.SO, A = SO.app, E = SO.engine, Y = SO.say, esc = SO.esc, Q = function (s) { return document.querySelector(s); };
  var S = null, st = null, running = null, fast = false, unread = {}, hot = 0;
  function fr() { return A.ui === 'fr'; }
  function name() { return SO.clean(A.who, 24) || (fr() ? 'Quelqu’un' : 'Someone'); }
  function reduced() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  // the product as it reads in a sentence of this page
  function thing() {
    var v = SO.letters.values(A.o), p = v.product, a = Array.from(p); if (a.length > 26) p = a.slice(0, 25).join('') + '…';
    if (!A.o.product) return fr() ? 'le produit' : 'the product';
    return A.o.lang === A.ui ? (fr() ? p : 'the ' + p) : fr() ? '« ' + p.replace(/^the /i, '') + ' »' : '“' + p + '”';
  }
  function ctx() {
    var v = SO.letters.values(A.o), c = SO.letters.colours(A.o.colour), n = name();
    return {
      shop: v.shop, brand: c.brand, on: c.on, type: A.o.type, who: n, bag: S.orders.length > 0,
      quiet: fr() ? 'Heures calmes' : 'Quiet hours', aria: A.T('street'),
      day: function (d) { return (fr() ? 'Jour ' : 'Day ') + d; }, days: function (d) { return d + (fr() ? ' jours' : ' days'); },
      label: function (s) {
        var W = fr() ? { join: 's’inscrit', basket: 'au panier', leave: 's’en va', buy: 'achète', unsub: 'se désinscrit' } : { join: 'joins', basket: 'basket', leave: 'leaves', buy: 'buys', unsub: 'unsubscribes' };
        if (s.shop) return { head: (fr() ? 'Jour ' : 'Day ') + Y.day(s.a), lines: s.v.acts.filter(function (a) { return a.kind !== 'leave' || s.v.acts.length < 4; }).map(function (a) { return SO.hm(a.t) + ' ' + W[a.kind]; }).concat(s.v.acts.length || s.id === 'v0' ? [] : [SO.hm(s.a) + (fr() ? ' de retour' : ' is back')]) };
        var l = s.l, h = Y.name(l.key, A.ui);
        if (l.status === 'sent') return { head: h, lines: [fr() ? 'parti' : 'sent'] };
        if (l.status === 'cancelled') return { head: h, tone: 'shut', lines: l.reason.why === 'bought' ? [fr() ? 'non envoyé :' : 'not sent:', n + (fr() ? ' a acheté' : ' has bought')] : [fr() ? 'non envoyé :' : 'not sent:', fr() ? 'désinscription' : n + ' left the list'] };
        var q = l.why.indexOf('quiet') >= 0, g = l.why.indexOf('gap') >= 0;
        return { head: h, lines: [q ? (fr() ? 'attend la fin de la nuit' : 'waits for the morning') : g ? (fr() ? 'attend 24 heures' : 'waits 24 hours') : (fr() ? 'prévu' : 'planned')] };
      }
    };
  }

  /* ---------- telling ---------- */
  function subject(k) { return A.letter(k).subject; }
  function tell(e) { return Y.tell(e, name(), thing(), A.ui, subject); }
  function caption(e) {
    var c = Q('#cap');
    if (!e) { c.innerHTML = '<p><b>' + esc(Y.nb(fr() ? name() + ' est dans la boutique. Que se passe-t-il ?' : name() + ' is in the shop. What happens next?', A.ui)) + '</b></p>'; return; }
    var t = tell(e); c.className = 'cap k-' + e.kind;
    c.innerHTML = '<p><b>' + esc(t.main) + '</b>' + (t.subs.length ? ' ' + esc(t.subs.slice(0, 2).join(' ')) : '') + '</p>' + (e.kind === 'sent' ? '<button type="button" class="btn slim" data-mail-id="' + e.id + '">' + (fr() ? 'Lire' : 'Read it') + '</button>' : '');
  }
  function diary() {
    Q('#diary').innerHTML = S.log.slice().reverse().map(function (e) {
      var t = tell(e);
      return '<li class="k-' + e.kind + '"><time>' + esc((fr() ? 'Jour ' : 'Day ') + Y.day(e.t) + ', ' + SO.hm(e.t)) + '</time><p>' + esc(t.main) + '</p>' + t.subs.map(function (s) { return '<p class="sub">' + esc(s) + '</p>'; }).join('') + '</li>';
    }).join('') || '<li class="none"><p>' + (fr() ? 'Rien encore. Choisissez ce que fait ' + esc(name()) + '.' : 'Nothing yet. Choose what ' + esc(name()) + ' does.') + '</p></li>';
  }
  function got() { return S.letters.filter(function (l) { return l.status === 'sent'; }).sort(function (a, b) { return b.at - a.at; }); }
  function inbox() {
    var G = got(); Q('#n-in').textContent = G.length ? '(' + G.length + ')' : '';
    Q('#inbox').innerHTML = G.map(function (l) {
      var m = A.letter(l.key);
      return '<button type="button" class="inrow' + (unread[l.id] ? ' new' : '') + '" data-mail-id="' + l.id + '">' + A.avatar(m) + '<span><span class="r1"><b>' + esc(m.shop) + '</b><time>' + (fr() ? 'jour ' : 'day ') + Y.day(l.at) + ', ' + SO.hm(l.at) + '</time></span><span class="r2">' + esc(m.subject) + '</span><span class="r3">' + esc(m.preview) + '</span></span></button>';
    }).join('') || '<p class="empty">' + (S.consent || S.unsubAt !== null ? (fr() ? 'Rien pour l’instant.' : 'Nothing yet.') : (fr() ? 'Vide. ' + esc(name()) + ' n’est pas sur la liste.' : 'Empty. ' + esc(name()) + ' isn’t on the list.')) + '</p>';
  }
  function buttons() {
    var p = thing(), B = Q('#a-basket'), l = E.nextStop(S), N = Q('#a-next');
    if (window.innerWidth < 640 && p.length > 14) p = fr() ? 'un produit' : 'it';
    B.textContent = Y.nb(fr() ? 'Met ' + p + ' au panier' : 'Puts ' + p + ' in the basket', A.ui);
    var off = { join: S.consent, basket: !!S.basket, leave: !S.inShop, buy: false, away: false, unsub: !S.consent };
    Object.keys(off).forEach(function (k) { var b = Q('[data-act="' + k + '"]'); if (off[k]) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); });
    N.textContent = l ? (fr() ? 'Avancer jusqu’à la prochaine boîte' : 'Walk on to the next letterbox') : (fr() ? 'Laisser passer un jour' : 'Let a day pass');
  }
  function clock(t) { Q('#clock').innerHTML = '<b>' + SO.hm(t) + '</b><span>' + (fr() ? 'Jour ' : 'Day ') + Y.day(Math.round(t)) + '</span>'; }
  function toast(l) {
    var b = Q('#toast'), m = A.letter(l.key);
    b.innerHTML = A.avatar(m) + '<span><b>' + esc(m.shop) + '</b><span>' + esc(m.subject) + '</span></span>'; b.setAttribute('data-mail-id', l.id); b.hidden = false; b.classList.remove('in'); void b.offsetWidth; b.classList.add('in');
    clearTimeout(hot); hot = setTimeout(function () { b.hidden = true; }, 5200);
  }
  function side() { inbox(); diary(); buttons(); }
  function draw() { st.set(S, ctx()); side(); }
  function pause(ms) { return new Promise(function (ok) { if (fast || reduced()) { ok(); return; } var left = ms, t = performance.now(); (function f(now) { if (!st.paused) left -= Math.max(0, now - t); t = now; if (left <= 0 || fast) ok(); else requestAnimationFrame(f); })(t); }); }

  /* ---------- moving through time ---------- */
  function reach(l) {
    var shut = l.status === 'cancelled';
    return (S.inShop ? Promise.resolve() : st.goTo(l.id)).then(function () {
      var e = E.arrive(S, l); if (l.status === 'sent') { unread[l.id] = 1; toast(l); }
      draw(); clock(S.t); caption(e); return pause(shut ? 500 : 950);
    });
  }
  function passTo(t) {
    var l = E.nextStop(S);
    if (l && l.due <= t) return reach(l).then(function () { return passTo(t); });
    if (t > S.t) S.t = t; return Promise.resolve();
  }
  function toShop(how, wait) {
    if (S.inShop) return Promise.resolve();
    return passTo(S.t + (wait === undefined ? 14 : wait)).then(function () { var e = E.visit(S, how || 'self'); draw(); caption(e); return st.goNow(); }).then(function () { return pause(250); });
  }
  function walkOut() { if (!S.inShop) return Promise.resolve(); var e = E.leave(S); draw(); caption(e); return st.goNow().then(function () { return pause(e.what === 'basket' ? 700 : 100); }); }
  function done(e) { draw(); caption(e); clock(S.t); return st.goNow(); }
  function say(text) { var c = Q('#cap'); c.className = 'cap'; c.innerHTML = '<p><b>' + esc(Y.nb(text, A.ui)) + '</b></p>'; }

  var DO = {
    join: function () {
      if (S.consent) return say(fr() ? name() + ' est déjà sur la liste.' : name() + ' is already on the list.');
      return toShop().then(function () { return passTo(S.t + (S.log.length ? 3 : 0)); }).then(function () { return done(E.join(S)); }).then(function () { return pause(700); }).then(function () { return passTo(S.t); });
    },
    basket: function () {
      if (S.basket) return say(fr() ? 'Le panier contient déjà ' + thing() + '.' : 'The basket already has ' + thing() + ' in it.');
      return toShop().then(function () { return passTo(S.t + (S.log.length ? 6 : 0)); }).then(function () { return done(E.basket(S)); });
    },
    leave: function () {
      if (!S.inShop) return say(fr() ? name() + ' est déjà dans la rue.' : name() + ' has already left the shop.');
      return passTo(S.t + 4).then(function () { return done(E.leave(S)); });
    },
    buy: function () { return toShop().then(function () { return passTo(S.t + (S.log.length ? 5 : 0)); }).then(function () { return done(E.buy(S)); }); },
    unsub: function () {
      if (!S.consent) return say(fr() ? name() + ' n’est pas sur la liste. Il n’y a rien à arrêter.' : name() + ' isn’t on the list, so there’s nothing to stop.');
      return passTo(S.t + 2).then(function () { return done(E.unsubscribe(S)); });
    },
    away: function () { var t = S.t + 60 * E.DAY; return walkOut().then(function () { return passTo(t); }).then(function () { return toShop('long', 0); }); },
    next: function () { return walkOut().then(function () { var l = E.nextStop(S); if (!l) return DO.day(); return passTo(l.due); }); },
    hour: function () { return some(60); }, day: function () { return some(E.DAY); },
    evening: function () { var n = Math.floor(S.t / E.DAY) * E.DAY + 22 * 60 + 15; if (n <= S.t) n += E.DAY; return some(n - S.t); },
    email: function () { return toShop('email', 3); },
    hold: function () { },               // waits for whatever is still running
    stay: function () { var e = { t: S.t, kind: 'stay', effects: [] }; S.log.push(e); side(); caption(e); }
  };
  function some(m) {
    var t = S.t + m, n = S.log.length;
    return walkOut().then(function () { return passTo(t); }).then(function () { draw(); return st.goNow(); }).then(function () {
      if (S.log.length === n) say(fr() ? 'Rien n’était prévu. Il est ' + SO.hm(S.t) + ', jour ' + Y.day(S.t) + '.' : 'Nothing was due. It’s ' + SO.hm(S.t) + ' on day ' + Y.day(S.t) + '.');
    });
  }
  // One thing at a time. A new press finishes what is still moving.
  A.act = function (k) {
    if (k === 'hold') return running || Promise.resolve();
    var before = running || Promise.resolve(); if (running) { fast = true; st.finish(); var again = setInterval(function () { st.finish(); }, 16); before.then(function () { clearInterval(again); }); }
    var mine = before.then(function () { fast = false; return DO[k](); }).catch(function (e) { if (window.console) console.error(e); }).then(function () { if (running === mine) running = null; });
    running = mine; return mine;
  };
  A.story = { state: function () { return S; }, street: function () { return st; }, pause: function (p) { if (st) st.paused = p; }, stop: function () { fast = true; if (st) st.finish(); var r = running; return r ? new Promise(function (ok) { var i = setInterval(function () { st.finish(); }, 16); r.then(function () { clearInterval(i); fast = false; ok(); }); }) : Promise.resolve(fast = false); }, swap: function (s) { S = s; unread = {}; st.reset(); st.set(S, ctx()); st.jump(); side(); clock(S.t); caption(S.log[S.log.length - 1]); } };

  A.resetStory = function () {
    S = E.create({ back: SO.letters.values(A.o).back }); unread = {}; Q('#toast').hidden = true;
    if (!st) return; st.reset(); st.set(S, ctx()); st.jump(); side(); caption(); clock(S.t);
  };
  A.paintStory = function () { if (!st) return; st.set(S, ctx()); if (!running) st.jump(); side(); if (S.log.length) caption(S.log[S.log.length - 1]); else caption(); clock(S.t); };
  A.storyChanged = function () { if (S && S.back !== SO.letters.values(A.o).back) A.resetStory(); else if (st && A.view === 'follow') A.paintStory(); };
  A.initStory = function () {
    st = SO.street(Q('#street'), { reduced: reduced, onClock: clock, scale: 1 });
    Q('#i-who').value = A.who; A.resetStory();
  };
  Q('#i-who').addEventListener('input', function (e) { A.who = e.target.value; A.store(); A.paintStory(); });
  Q('#restart').addEventListener('click', function () { A.story.stop().then(A.resetStory); });
  Q('#acts').addEventListener('click', function (e) { var b = e.target.closest('[data-act]'); if (!b) return;
    var top = Q('.scene').getBoundingClientRect().top; if (top < 40) window.scrollTo({ top: Math.max(0, window.scrollY + top - 60), behavior: reduced() ? 'auto' : 'smooth' });
    A.act(b.getAttribute('data-act')); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mail-id]'); if (!b) return;
    var l = S.letters.filter(function (x) { return x.id === b.getAttribute('data-mail-id'); })[0]; if (!l) return;
    delete unread[l.id]; inbox(); Q('#toast').hidden = true;
    // the links inside the email work too
    A.openLetter(l.key, { plain: true, press: function (where) { A.close(); window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); A.act(where === 'unsub' ? 'unsub' : where === 'stay' ? 'stay' : 'email'); } });
  });
})();
;
/* tour.js */
/* tour.js: the tool shows itself in about a minute. It uses the real form, the real rules and the real
   street, with the sample shop. What you typed before is put aside and comes back at the end.
   Pause and skip are always there. With "reduce motion" switched on, every step waits for a press on Next. */
(function () {
  'use strict';
  var SO = window.SO, A = SO.app, Q = function (s) { return document.querySelector(s); };
  var bar, run = 0, paused = false, kept = null, still = false, nextUp = null, index = 0;
  function fr() { return A.ui === 'fr'; }
  function W(en, f) { return fr() ? SO.say.nb(f, 'fr') : en; }

  // time that stops when the tour is paused
  function rest(ms, n) {
    return new Promise(function (ok, no) {
      if (still) { n === run ? ok() : no('stop'); return; }
      var left = ms, last = performance.now();
      (function f(now) { if (n !== run) { no('stop'); return; } if (!paused) left -= Math.max(0, Math.min(200, now - last)); last = now; if (left <= 0) ok(); else requestAnimationFrame(f); })(last);
    });
  }
  function guard(p, n) { return Promise.resolve(p).then(function (v) { if (n !== run) throw 'stop'; return v; }); }
  // shows where a finger would press, then presses
  function tap(sel, n) {
    var e = Q(sel), r = e.getBoundingClientRect(), d = Q('#tapdot');
    if (!still) { d.style.left = r.left + Math.min(r.width / 2, 200) + 'px'; d.style.top = r.top + r.height / 2 + 'px'; d.className = 'on'; }
    return rest(420, n).then(function () { d.className = ''; if (e.type === 'radio') { e.checked = true; A.set(e.name, e.value); } else e.click(); });
  }
  function type(k, text, n) {
    var e = Q('#i-' + k), a = Array.from(text), i = still ? a.length : 0; if (still) { e.value = text; A.set(k, text); A.touched = false; A.o.sample = 'pots'; return Promise.resolve(); }
    e.value = ''; e.classList.add('typing');
    return (function f() { if (i > a.length) { e.classList.remove('typing'); A.o.sample = 'pots'; return Promise.resolve(); } e.value = a.slice(0, i++).join(''); A.set(k, e.value); A.touched = false; A.flag(); return rest(52, n).then(f); })();
  }
  function view(v) { A.show(v); }
  function scrollTo(sel, where) { var e = Q(sel), r = e.getBoundingClientRect(); window.scrollTo({ top: Math.max(0, window.scrollY + r.top - (where || 150)), behavior: still ? 'auto' : 'smooth' }); }

  /* the steps: caption, what happens, how long it stays afterwards */
  function steps() {
    var phone = window.innerWidth < 1000, who = 'Mei';
    return [
      { c: W('This pottery is made up. You type a few facts about your own shop.', 'Cette poterie est inventée. Vous tapez quelques mots sur votre boutique.'), go: function (n) { view('shop'); var o = A.o, s = o.shop, p = o.product; if (still) { scrollTo('#i-shop', 222); return Promise.resolve(); } return rest(700, n).then(function () { scrollTo('#i-shop', 222); return rest(500, n); }).then(function () { return type('shop', s, n); }).then(function () { scrollTo('#i-product', 222); return rest(450, n); }).then(function () { return type('product', p, n); }); }, ms: 1250 },
      { c: W('Pick a voice. Every email changes with it.', 'Choisissez un ton. Tous les emails changent.'), go: function (n) { scrollTo('#l-tone', 180); if (still) return Promise.resolve(); return rest(650, n).then(function () { return tap('[name=tone][value=playful]', n); }).then(function () { return rest(1500, n); }).then(function () { return tap('[name=tone][value=warm]', n); }); }, ms: 1650 },
      { c: W('It writes eight short emails, in English, French or Chinese.', 'Huit emails courts, en français, en anglais ou en chinois.'), go: function (n) { view('emails'); if (still) return Promise.resolve(); return rest(1100, n).then(function () { return tap('[data-q=lang][data-val=' + (fr() ? 'en' : 'fr') + ']', n); }).then(function () { return rest(1000, n); }).then(function () { return tap('[data-q=lang][data-val=zh]', n); }).then(function () { return rest(1000, n); }).then(function () { return tap('[data-q=lang][data-val=' + A.ui + ']', n); }); }, ms: 1150 },
      { c: W('Open one: it reads like a shopkeeper wrote it.', 'Ouvrez-en un : on dirait qu’un commerçant l’a écrit.'), go: function (n) { if (phone) { A.openLetter('b1', { plain: true }); return rest(200, n); } return tap('#list [data-open=b1]', n); }, ms: 3950 },
      { c: W('Now follow one shopper. Mei joins the list, and the first email leaves at once.', 'Suivez maintenant une cliente. Mei s’inscrit, et le premier email part aussitôt.'), go: function (n) { A.close(); A.who = who; Q('#i-who').value = who; A.resetStory(); A.story.street().speed = 1.35; view('follow'); return rest(900, n).then(function () { return tap('[data-act=join]', n); }).then(function () { return guard(A.act('hold'), n); }); }, ms: 1150 },
      { c: W('Two nights pass. Nothing leaves between 21:00 and 8:00.', 'Deux nuits passent. Rien ne part entre 21:00 et 8:00.'), go: function (n) { return tap('[data-act=next]', n).then(function () { return guard(A.act('hold'), n); }); }, ms: 1150 },
      { c: W('Mei comes back, puts a cup in the basket, and forgets it.', 'Mei revient, met une tasse dans son panier, puis l’oublie.'), go: function (n) { return guard(A.act('day'), n).then(function () { return tap('[data-act=basket]', n); }).then(function () { return guard(A.act('hold'), n); }).then(function () { return rest(300, n); }).then(function () { return tap('[data-act=leave]', n); }).then(function () { return guard(A.act('hold'), n); }); }, ms: 1550 },
      { c: W('One hour later, the reminder is in the letterbox.', 'Une heure plus tard, le rappel est dans la boîte.'), go: function (n) { return tap('[data-act=next]', n).then(function () { return guard(A.act('hold'), n); }); }, ms: 1150 },
      { c: W('Mei buys. The emails still waiting are cancelled that same minute.', 'Mei achète. Les emails en attente sont annulés dans la minute.'), go: function (n) { return tap('[data-act=buy]', n).then(function () { return guard(A.act('hold'), n); }).then(function () { return rest(900, n); }).then(function () { return guard(A.act('next'), n); }); }, ms: 1550 },
      { c: W('60 days after the order, one email says hello again.', '60 jours après la commande, un email reprend des nouvelles.'), go: function (n) { return guard(A.act('next'), n).then(function () { return guard(A.act('next'), n); }); }, ms: 1750 },
      { c: W('Take the emails and the checklist with you. They’re yours.', 'Emportez les emails et la liste de contrôle. Tout est à vous.'), go: function () { view('take'); return Promise.resolve(); }, ms: 3650 }
    ];
  }

  function build() {
    if (bar) return;
    bar = document.createElement('section'); bar.className = 'tourbar'; bar.setAttribute('aria-label', 'Tour'); document.body.appendChild(bar);
    var d = document.createElement('div'); d.id = 'tapdot'; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d);
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-tour]'); if (!b) return; var k = b.getAttribute('data-tour'); if (k === 'skip') end(true); if (k === 'pause') { paused = !paused; A.story.pause(paused); b.textContent = paused ? W('Play', 'Lire') : W('Pause', 'Pause'); b.setAttribute('aria-pressed', paused); } if (k === 'next' && nextUp) { var f = nextUp; nextUp = null; f(); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && A.touring) end(true); });
  }
  function show(list) {
    bar.hidden = false;
    bar.innerHTML = '<ol class="tk" aria-hidden="true">' + list.map(function () { return '<li></li>'; }).join('') + '</ol><p class="tc" aria-live="polite"></p><div class="tb">' + (still ? '<button type="button" class="btn slim go" data-tour="next">' + W('Next', 'Suivant') + '</button>' : '<button type="button" class="btn slim" data-tour="pause" aria-pressed="false">Pause</button>') + '<button type="button" class="btn slim" data-tour="skip">' + W('Skip', 'Passer') + '</button><span>' + W('Sample data', 'Données d’exemple') + '</span></div>';
  }
  function put(list, i) { bar.querySelector('.tc').textContent = list[i].c; Array.prototype.forEach.call(bar.querySelectorAll('.tk li'), function (l, k) { l.className = k < i ? 'was' : k === i ? 'now' : ''; }); }

  function start() {
    build(); closeCard(); if (A.touring) return;
    kept = { o: Object.assign({}, A.o), who: A.who, edits: A.edits, links: A.links, touched: A.touched, typedIn: A.typedIn };
    still = window.matchMedia('(prefers-reduced-motion: reduce)').matches; paused = false; index = 0;
    A.touring = true; document.body.classList.add('touring'); A.dark = false;
    A.o = SO.sample('pots', A.ui); A.edits = {}; A.links = {}; A.touched = false; A.typedIn = null; A.focus = 'shop'; A.fillForm(); A.flag();
    var n = ++run, list = steps(); show(list);
    (function f(i) {
      if (i >= list.length) { end(false); return; }
      index = i; put(list, i);
      guard(list[i].go(n), n).then(function () { return still ? new Promise(function (ok) { nextUp = ok; var b = Q('[data-tour=next]'); if (b) b.focus({ preventScroll: true }); }) : rest(list[i].ms, n); }).then(function () { if (n === run) f(i + 1); }, function (e) { if (e !== 'stop' && window.console) console.error(e); });
    })(0);
  }
  function end(skipped) {
    if (!A.touring) return; run++; nextUp = null; paused = false; A.story.pause(false); Q('#tapdot').className = '';
    A.story.stop().then(function () {
      A.story.street().speed = 1; bar.hidden = true; document.body.classList.remove('touring'); A.close();
      A.o = kept.o; A.who = kept.who; A.edits = kept.edits; A.links = kept.links; A.touched = kept.touched; A.typedIn = kept.typedIn; A.focus = 'shop';
      A.touring = false; Q('#i-who').value = A.who; A.fillForm(); A.flag(); A.resetStory();
      try { history.replaceState(null, '', location.pathname + location.search + '#shop'); } catch (e) { /* opened from disk in an old browser */ }
      A.show('shop'); card(skipped);
    });
  }
  function around(on) { ['.top', '.steps', 'main', '.foot'].forEach(function (s) { Q(s).inert = on; }); }
  function closeCard() { var c = Q('.endcard'); if (c) { c.remove(); around(false); } }
  function card() {
    closeCard(); var c = document.createElement('section'); c.className = 'endcard'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-labelledby', 'end-h');
    c.innerHTML = '<div class="air"><div class="in"><h2 id="end-h" tabindex="-1">' + W('Your turn', 'À vous') + '</h2><p>' + W('Type your shop’s name and one product. The eight emails are ready before you’ve finished your tea.', 'Tapez le nom de votre boutique et un produit. Les huit emails sont prêts avant la fin de votre café.') + '</p><div class="go2"><button type="button" class="btn go" data-end="shop">' + W('Put my shop in', 'Mettre ma boutique') + '</button><button type="button" class="btn" data-end="follow">' + W('Follow a shopper myself', 'Suivre une cliente') + '</button></div><p>' + W('Or I write them with you, set them up and test them: US$600 for the first three shops.', 'Ou je les écris avec vous, je les installe et je les teste : 600 US$ pour les trois premières boutiques.') + '</p><p class="lk"><a href="' + (fr() ? 'fr.html' : 'index.html') + '">' + W('Read about it', 'En savoir plus') + '</a> <button type="button" class="plain" data-mail>' + W('Write to Gabriel', 'Écrire à Gabriel') + '</button> <button type="button" class="plain" data-copy>' + W('Copy address', 'Copier l’adresse') + '</button></p><p class="hint" data-copied role="status"></p></div></div>';
    document.body.appendChild(c); around(true); Q('#end-h').focus({ preventScroll: true });
    c.addEventListener('click', function (e) { var b = e.target.closest('[data-end]'); if (e.target !== c && !b) return; closeCard(); if (!b) return; var v = b.getAttribute('data-end'); if (v === 'follow') location.hash = '#follow'; else { Q('#i-shop').focus(); Q('#i-shop').select(); } });
    c.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCard(); });
  }
  SO.tour = { start: start, end: end, where: function () { return index; } };
})();
;