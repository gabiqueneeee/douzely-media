/* office.js */
/* office.js: payments, bank lines, waiting lists, attendance and the rain button. */
(function () {
'use strict';
const C = window.CORE, D = window.DATA, K = window.CHALK, W = window.WORDS, SB = window.SB, html = SB.html, raw = SB.raw, $ = SB.$, ui = SB.ui;
const TABS = [['', 'Payments'], ['waiting', 'Waiting lists'], ['attendance', 'Attendance'], ['settings', 'Settings']];
const names = f => SB.list(C.kidsOf(SB.s, f.id).map(c => SB.first(c.name))), family = f => f.parent.split(' ').pop();
const frame = (tab, body) => html`<header class="desk on-blue"><div class="desk-in"><h2>${SB.s.academy.name || 'Your academy'}</h2><a class="btn small rain-btn" href="#office/rain" data-k="rain">${raw('<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M7 3L5 9M13 3l-2 6M19 3l-2 6M9 14l-2 6M15 14l-2 6"/></svg>')}<span class="rain-long">Rain: cancel today</span><span class="rain-short">Rain day</span></a></div>
  <nav class="desk-tabs" aria-label="Office">${TABS.map(t => html`<a href="#office${t[0] ? '/' + t[0] : ''}" ${t[0] === tab ? raw('aria-current="page"') : ''}>${t[1]}</a>`)}</nav></header><div class="wrap">${body}</div>`;
SB.officeFrame = frame;

/* ---------- payments ---------- */
const ORDER = { short: 0, over: 0, says: 1, unpaid: 2, paid: 3, none: 4 };
const GROUP = { all: ['All', () => true], check: ['To check', m => ['says', 'short', 'over'].includes(m.st)], owe: ['Not paid', m => m.rest > 0], paid: ['Paid', m => m.st === 'paid'] };
function status(m, f) {
  return m.st === 'paid' ? 'Paid' : m.st === 'none' ? 'Waiting list, nothing to pay' : m.st === 'short' ? C.money(m.rest) + ' missing' : m.st === 'over' ? C.money(-m.rest) + ' too much' : m.st === 'says' ? 'Says paid, transfer ending ' + f.says.last4 : 'Not paid, ' + (d => d ? d + (d === 1 ? ' day' : ' days') : 'signed up today')(C.daysBetween(f.created, SB.now().day));
}
function payments() {
  const s = SB.s, top = ui.justPaid || [], all = s.families.map(f => [f, C.payState(s, f)]).sort((a, b) => top.includes(b[0].id) - top.includes(a[0].id) || (b[0].isNew ? 1 : 0) - (a[0].isNew ? 1 : 0) || ORDER[a[1].st] - ORDER[b[1].st] || (a[0].created < b[0].created ? -1 : 1));
  const inn = all.reduce((t, x) => t + x[1].paid, 0), come = all.reduce((t, x) => t + Math.max(0, x[1].rest), 0), n = g => all.filter(x => GROUP[g][1](x[1])).length, q = (ui.find || '').toLowerCase();
  const shown = all.filter(x => GROUP[ui.filter][1](x[1]) && (!q || (x[0].ref + ' ' + x[0].parent + ' ' + C.kidsOf(s, x[0].id).map(c => c.name).join(' ')).toLowerCase().includes(q))), drawn = ui.justPaid || []; ui.justPaid = null;
  if (!all.length) return frame('', html`<div class="empty"><h3>No sign-ups yet</h3><p>When a parent signs up, the family and its payment appear here.</p><a class="btn" href="#parent">Open the parent page</a></div>`);
  return frame('', html`${s.news.length ? html`<ul class="news" aria-label="Latest">${s.news.slice(0, 3).map(x => html`<li><b class="num">${x.time}</b> ${x.text}</li>`)}</ul>` : ''}
    <section class="match"><div class="match-score" role="img" aria-label="${n('paid')} families have paid, ${n('owe')} have not"><div>${SB.score(n('paid'), 'big')}<span>families paid<br><b>${C.money(inn)}</b> in</span></div><b class="colon" aria-hidden="true">:</b><div>${SB.score(n('owe'), 'big')}<span>still to pay<br><b>${C.money(come)}</b> to come</span></div></div>
      <a class="btn" href="#office/bank" data-k="bank">Match bank lines</a></section>
    <div class="bar"><div class="chips" role="group" aria-label="Show">${Object.keys(GROUP).map(g => html`<button data-do="filter" data-g="${g}" data-k="g-${g}" aria-pressed="${ui.filter === g}">${GROUP[g][0]} <b class="num">${n(g)}</b></button>`)}</div><label class="find"><span class="hush">Find a child, a parent or a reference</span><input type="search" data-in="find" data-k="find" value="${ui.find || ''}" placeholder="Find a name or reference"></label></div>
    <ul class="ledger">${shown.map(([f, m], i) => html`<li class="${m.st}"><span class="ledger-tick">${m.st === 'paid' ? raw(K.mark('here', i * 2 + f.ref.length, drawn.includes(f.id))) : ''}</span>
      <button class="ledger-name" data-do="family" data-id="${f.id}" data-k="f-${f.id}"><strong>${names(f)} <span>${family(f)}</span></strong><span>${f.ref}${f.isNew ? html` <em>New</em>` : ''}</span></button>
      <span class="ledger-money"><b class="num">${C.money(m.due)}</b></span><span class="ledger-status">${status(m, f)}</span>
      ${m.rest > 0 ? html`<button class="btn small line" data-do="remind" data-id="${f.id}" data-k="r-${f.id}">${f.reminded ? 'Remind again' : 'Remind'}<span class="hush"> ${f.parent}</span></button>` : html`<span></span>`}</li>`)}</ul>${shown.length ? '' : html`<p class="empty">Nobody in this list${q ? ' with that name' : ''}.</p>`}
    <p><button class="link" data-do="csv1">Download children and payments (CSV)</button></p>`);
}
SB.do.filter = b => { ui.filter = b.dataset.g; SB.render(); };
SB.on.find = (b, type) => { if (type !== 'input') return; ui.find = b.value; const at = b.selectionStart; SB.render(); const e = $('[data-k=find]'); e.focus({ preventScroll: true }); try { e.setSelectionRange(at, at); } catch (x) { /* some browsers do not allow it for search fields */ } };
SB.do.remind = b => {
  const s = SB.s, f = C.family(s, b.dataset.id); if (!f) return; const zh = b.dataset.lang ? b.dataset.lang === 'zh' : f.lang === 'zh';
  SB.open('Reminder for ' + f.parent, html`<p>${status(C.payState(s, f), f)}.${C.fakePhone(f.phone) ? ' This is a sample number, so WhatsApp will ask you who to send it to.' : ''}</p><div class="tabs" role="group" aria-label="Language"><button data-do="remind" data-id="${f.id}" data-lang="en" aria-pressed="${!zh}">English</button><button data-do="remind" data-id="${f.id}" data-lang="zh" aria-pressed="${zh}" lang="zh-Hant">中文</button></div>${raw(String(SB.message('remind-text', W.remind(s, f, zh), f.phone, 'Message, ready to send', zh ? 'zh' : '')).replace('data-do="wa"', 'data-do="wa" data-fam="' + f.id + '"'))}`);
};
/* One family: children, payments, and everything the office may need to correct by hand. */
SB.do.family = b => {
  const s = SB.s, f = C.family(s, b.dataset.id); if (!f) return; const m = C.payState(s, f); f.isNew = false; SB.save();
  SB.open(names(f) + ' ' + family(f), html`<p>${f.ref}, signed up on ${C.dayMonth(f.created)}. ${status(m, f)}.</p><ul class="mini">${C.kidsOf(s, f.id).map(c => html`<li><strong>${c.name}</strong>${c.dob ? ', born ' + C.dayMonth(c.dob) + ' ' + c.dob.slice(0, 4) : ''}${c.medical ? html`<br><i class="card"></i> ${c.medical}` : ''}<ul>${s.places.filter(x => x.child === c.id && x.st !== 'out').map(x => { const p = C.prog(s, x.prog); return html`<li><span>${p.name}${x.st === 'wait' ? ', waiting list' : x.st === 'offer' ? ', place offered' : ', ' + C.money(x.net)}</span><button class="link" data-do="leave" data-id="${x.id}">Take off</button></li>`; })}</ul></li>`)}</ul>
    <h3>Payments</h3><ul class="mini">${f.paid.map(p => html`<li>${C.dayMonth(p.day)}: ${C.money(p.amount)}${p.how === 'hand' ? ', added by hand' : ''}</li>`)}${f.paid.length ? '' : html`<li>Nothing received yet.</li>`}</ul>
    ${m.rest > 0 ? html`<form data-submit="hand" data-id="${f.id}" class="row end" novalidate><div class="field"><label for="hand">Amount received, HK$</label><input id="hand" inputmode="decimal" size="9" value="${m.rest / 100}"></div><button class="btn small">Record payment</button></form><span class="err" id="hand-e" role="alert"></span>` : ''}
    <h3>Contact</h3><p>${f.parent}, ${f.phone}${f.email ? ', ' + f.email : ''}<br>Emergency: ${[f.emName, f.emPhone].filter(Boolean).join(', ') || 'not given yet'}<br>Photos: ${f.photo ? 'allowed' : 'not allowed'}</p>`);
};
SB.do.hand = el => { const f = C.family(SB.s, el.dataset.id), v = C.cents($('#hand').value.replace(/[^\d.]/g, '')); if (!(v > 0) || v > 1e9) { $('#hand-e').textContent = 'Type an amount, for example 1620.'; return; } f.paid.push({ amount: v, day: SB.now().day, how: 'hand' }); if (C.payState(SB.s, f).rest <= 0) f.says = null; ui.justPaid = [f.id]; SB.changed(); SB.close(); SB.render(); SB.say(C.money(v) + ' recorded for ' + f.ref + '.'); };
SB.do.leave = b => {
  const s = SB.s, x = s.places.find(y => y.id === b.dataset.id), c = C.child(s, x.child), p = C.prog(s, x.prog), w = C.waiting(s, p.id).length;
  SB.open('Take ' + SB.first(c.name) + ' off ' + p.name + '?', html`<p>${x.st === 'in' ? 'The place becomes free' + (w ? ' and you can offer it to the next of ' + w + ' waiting.' : '.') : 'The child leaves the waiting list.'}</p><div class="stack">${x.net ? html`<button class="btn" data-do="leaveyes" data-id="${x.id}" data-cost="0">Take off and remove the ${C.money(x.net)}</button><button class="btn line" data-do="leaveyes" data-id="${x.id}" data-cost="1">Take off, the family still pays</button>` : html`<button class="btn" data-do="leaveyes" data-id="${x.id}" data-cost="0">Take off</button>`}<button class="btn line" data-do="close">Keep the place</button></div>`);
};
SB.do.leaveyes = b => { const x = SB.s.places.find(y => y.id === b.dataset.id); Object.assign(x, { st: 'out', until: x.st === 'in' ? SB.now().day : null, offer: null }); if (b.dataset.cost === '0') Object.assign(x, { net: 0, off: 0, gross: 0 }); SB.changed(); SB.close(); SB.render(); SB.say(C.child(SB.s, x.child).name + ' is off the list.'); };

/* ---------- bank lines ---------- */
const VERDICT = {
  match: r => 'Right amount.', part: () => 'One of two parts that add up.', short: r => C.money(r.diff) + ' is missing.', over: r => C.money(r.diff) + ' too much.', twice: () => 'This family had already paid. Paid twice?', stranger: r => 'No sign-up has the reference ' + r.ref + '.', none: () => 'No reference and no family with this amount.',
  guess: r => 'No reference in the line. ' + (r.why.digits ? 'Same last 4 digits' + (r.why.amount ? ' and same amount' : '') : r.why.name ? 'Same name and same amount' : 'The only family that owes this amount') + '. Tick it if you agree.', seen: () => 'Already counted.', out: () => 'Money going out. Skipped.', skip: () => 'No amount in this line. Skipped.'
};
const COUNT = ['match', 'part', 'short', 'over', 'twice', 'guess'];
function results() {
  const rows = C.readBank(SB.s, ui.bank || ''), un = ui.untick || {}, on = r => un[r.i] === undefined ? !['guess', 'twice'].includes(r.st) : !un[r.i]; ui.rows = rows.filter(r => COUNT.includes(r.st) && on(r));
  if (!rows.length) return html`<p class="note">The result appears here, line by line.</p>`;
  const sum = ui.rows.reduce((t, r) => t + r.amount, 0);
  return html`<ul class="lines">${rows.map((r, i) => { const f = r.family && C.family(SB.s, r.family), can = COUNT.includes(r.st), t = on(r); return html`<li class="l-${r.st}">${can ? html`<button class="tickbox-btn" data-do="untick" data-i="${r.i}" data-k="l-${r.i}" aria-pressed="${t}" aria-label="Record ${C.money(r.amount)}${f ? ' for ' + f.parent : ''}">${t ? raw(K.mark('here', i, ui.last === r.key)) : ''}</button>` : html`<span></span>`}
      <div><p class="raw">${r.raw.slice(0, 160)}</p><p>${f ? html`<strong>${f.parent}, ${f.ref}.</strong> ` : ''}${VERDICT[r.st](r)}</p></div><b class="num">${r.amount ? C.money(r.amount) : ''}</b></li>`; })}</ul>
    <div class="send sticky"><div class="total"><span>${ui.rows.length} ${ui.rows.length === 1 ? 'payment' : 'payments'}</span><b class="num">${C.money(sum)}</b></div><button class="btn" data-do="record" data-k="record" ${ui.rows.length ? '' : raw('disabled')}>Record ${ui.rows.length === 1 ? 'it' : 'them'}</button></div>`;
}
function bank() {
  return frame('', html`<a class="link" href="#office">Back to payments</a><h2 class="big">Match bank lines</h2><p class="lead">Copy the lines from your bank statement or your bank\u2019s export file and paste them here. SquadBook looks for the reference and checks the amount.</p>
    <div class="bank"><div><label for="bank">Bank lines</label><textarea id="bank" rows="8" data-in="bank" data-k="bank-in" spellcheck="false" wrap="off">${ui.bank || ''}</textarea><div class="row">${SB.s.sample ? html`<button class="btn line small" data-do="banksample" data-k="banksample">Use sample lines</button>` : ''}<button class="btn line small" data-do="bankclear">Clear</button></div><p class="note">The lines stay in this browser. Nothing is sent to a bank and no money is moved.</p></div><div id="lines" aria-live="polite">${results()}</div></div>`);
}
let wait; const showLines = () => { const e = $('#lines'); if (e) e.innerHTML = String(results()); };
SB.on.bank = b => { ui.bank = b.value; ui.untick = {}; clearTimeout(wait); wait = setTimeout(showLines, 120); };
SB.setBank = t => { ui.bank = t; ui.untick = {}; const e = $('#bank'); if (e) e.value = t; showLines(); };
SB.do.banksample = () => SB.setBank(D.bankLines(SB.s));
SB.do.bankclear = () => SB.setBank('');
SB.do.untick = b => { const i = b.dataset.i, now = b.getAttribute('aria-pressed') === 'true'; ui.untick = Object.assign({}, ui.untick, { [i]: now }); ui.last = now ? '' : C.readBank(SB.s, ui.bank)[i].key; showLines(); const e = $('[data-k="l-' + i + '"]'); if (e && !SB.tour) e.focus({ preventScroll: true }); ui.last = ''; };
SB.do.record = () => { const n = ui.rows.length, day = SB.now().day; ui.rows.forEach(r => C.recordPayment(SB.s, r, day)); ui.justPaid = ui.rows.map(r => r.family); ui.rows.forEach(r => { const f = C.family(SB.s, r.family); if (f) f.isNew = false; }); ui.bank = ''; ui.untick = {}; ui.filter = 'all'; SB.changed(); SB.go('office'); SB.say(n + (n === 1 ? ' payment recorded.' : ' payments recorded.')); };

/* ---------- waiting lists ---------- */
function waiting() {
  const s = SB.s, ps = s.programmes.filter(p => C.placesOf(s, p.id, 'wait', 'offer').length), full = s.programmes.filter(p => !ps.includes(p) && !C.open(s, p));
  return frame('waiting', html`<h2 class="big">Waiting lists</h2>${ps.length ? '' : html`<div class="empty"><p>Nobody is waiting. When a class is full, new sign-ups get a number here.</p></div>`}
    ${ps.map(p => { const free = C.open(s, p), q = C.waiting(s, p.id), off = C.placesOf(s, p.id, 'offer'); return html`<section class="queue"><div class="queue-top">${raw(K.court(p.sport))}<div><h3>${p.name}</h3><p>${SB.when(p)}, ${p.from} to ${p.to}</p></div><div class="queue-free">${SB.score(free)}<span><span class="hush">${free} </span>${free === 1 ? 'free place' : 'free places'}</span></div></div>
      <ol>${off.map(x => { const c = C.child(s, x.child), f = C.family(s, c.family); return html`<li class="offered"><b class="num">?</b><div><strong>${c.name}</strong><br>Offered to ${f.parent}. Answer by ${C.dateShort(x.offer.by)}, 18:00.</div><div class="row"><button class="btn small" data-do="offeryes" data-id="${x.id}" data-k="y-${x.id}">They said yes</button><button class="btn small line" data-do="offerno" data-id="${x.id}">They said no</button><button class="btn small line" data-do="offermsg" data-id="${x.id}">Message</button></div></li>`; })}
      ${q.map((x, i) => { const c = C.child(s, x.child), f = C.family(s, c.family); return html`<li><b class="num">${i + 1}</b><div><strong>${c.name}</strong>${c.dob ? ', ' + C.ageOn(c.dob, p.start) + ' years' : ''}<br>${f.parent}, waiting for ${(d => d ? d + (d === 1 ? ' day' : ' days') : 'less than a day')(C.daysBetween(f.created, SB.now().day))}</div>${i < free ? html`<button class="btn small" data-do="offer" data-id="${x.id}" data-k="o-${x.id}">Offer the place</button>` : html`<span></span>`}</li>`; })}</ol>
      ${free ? '' : html`<p class="note">No free place now. When a child leaves (open the family in Payments and press \u201cTake off\u201d), the first one here gets the button.</p>`}</section>`; })}
    ${full.length ? html`<p class="note">Also full, with nobody waiting: ${SB.list(full.map(p => p.name))}.</p>` : ''}`);
}
const showOffer = (x, lang) => { const s = SB.s, f = C.family(s, C.child(s, x.child).family), zh = lang ? lang === 'zh' : f.lang === 'zh'; SB.open('Offer to ' + f.parent, html`<p>The place is kept until ${C.date(x.offer.by)}, 18:00.${C.fakePhone(f.phone) ? ' This is a sample number, so WhatsApp will ask you who to send it to.' : ''}</p><div class="tabs" role="group" aria-label="Language"><button data-do="offermsg" data-id="${x.id}" data-lang="en" aria-pressed="${!zh}">English</button><button data-do="offermsg" data-id="${x.id}" data-lang="zh" aria-pressed="${zh}" lang="zh-Hant">中文</button></div>${SB.message('offer-text', W.offer(s, x, SB.now(), zh), f.phone, 'Message, ready to send', zh ? 'zh' : '')}`); };
const place = b => SB.s.places.find(x => x.id === b.dataset.id);
SB.do.offer = b => { const x = place(b); x.st = 'offer'; x.offer = { at: SB.now().day, by: C.addDays(SB.now().day, 2) }; SB.changed(); SB.render(); showOffer(x); };
SB.do.offermsg = b => showOffer(place(b), b.dataset.lang);
SB.do.offeryes = b => { const x = place(b); C.accept(SB.s, x, SB.now()); SB.changed(); SB.render(); SB.say(C.child(SB.s, x.child).name + ' has the place. ' + C.money(x.net) + ' to pay.'); };
SB.do.offerno = b => { const x = place(b); Object.assign(x, { st: 'out', until: null, offer: null }); SB.changed(); SB.render(); SB.say(C.child(SB.s, x.child).name + ' is off the list.'); };

/* ---------- attendance ---------- */
function attendance(id) {
  const s = SB.s, today = SB.now().day, p = C.prog(s, id || ui.att) || s.programmes.find(x => C.sessions(s, x).some(d => d < today)) || s.programmes[0]; if (!p) return frame('attendance', html`<div class="empty"><p>Add a class first.</p><a class="btn" href="#office/settings">Go to settings</a></div>`); ui.att = p.id;
  const days = C.sessions(s, p).filter(d => d <= today || s.marks[C.key(p.id, d)]).slice(-14), kids = [...new Set(s.places.filter(x => x.prog === p.id && (x.st === 'in' || x.until)).map(x => x.child))].map(c => C.child(s, c)).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name)), trials = s.trials.filter(t => t.key.split('|')[0] === p.id);
  const W3 = { here: 'here', late: 'late', away: 'away' };
  return frame('attendance', html`<h2 class="big">Attendance</h2><label class="pickclass">Class<select data-in="att" data-k="att">${s.programmes.map(x => html`<option value="${x.id}" ${x === p ? raw('selected') : ''}>${x.name}, ${SB.when(x)}</option>`)}</select></label>
    ${!days.length ? html`<div class="empty"><p>No session of ${p.name} yet. The first one is on ${C.sessions(s, p)[0] ? C.date(C.sessions(s, p)[0]) : 'a day you still have to set'}.</p></div>` : html`<div class="grid-scroll" tabindex="0" role="region" aria-label="Attendance of ${p.name}"><table class="att"><thead><tr><th scope="col">Child</th>${days.map(d => html`<th scope="col">${C.dayMonth(d).split(' ')[0]}<br>${C.dayMonth(d).split(' ')[1].slice(0, 3)}</th>`)}<th scope="col">Came</th></tr></thead><tbody>${kids.map((c, i) => { const t = C.tally(s, c.id, p.id), all = t.here + t.late + t.away; return html`<tr><th scope="row">${c.name}</th>${days.map((d, j) => { const m = (s.marks[C.key(p.id, d)] || {})[c.id], off = C.cancelled(s, p, d); return html`<td class="${m || ''}">${off ? html`<span class="off">off</span>` : m ? html`${raw(K.mark(m, i + j * 2))}<span class="hush">${W3[m]}</span>` : ''}</td>`; })}<td><b class="num">${t.here + t.late}</b> of ${all}</td></tr>`; })}
      <tr class="sentrow"><th scope="row">List from the coach</th>${days.map(d => { const x = s.sheets[C.key(p.id, d)]; return html`<td>${x ? x.state === 'wait' ? 'no signal' : x.time : ''}</td>`; })}<td></td></tr></tbody></table></div>
      <p class="legend"><span>${raw(K.mark('here', 0))} here</span><span>${raw(K.mark('late', 0))} late</span><span>${raw(K.mark('away', 0))} away</span></p>`}
    ${trials.length ? html`<h3>Trial children</h3><ul class="ledger trials">${trials.map(t => html`<li><div><strong>${t.name}</strong><br>${C.dateShort(t.key.split('|')[1])}${t.phone ? ', ' + t.phone : ''}</div><button class="btn small line" data-do="trialmsg" data-id="${t.id}">Write to the parent</button></li>`)}</ul>` : ''}
    <p><button class="link" data-do="csv2">Download all attendance (CSV)</button></p>`);
}
SB.on.att = (b, type) => { if (type !== 'change') return; ui.att = b.value; SB.route = null; SB.go('office/attendance/' + b.value); };
SB.do.trialmsg = b => { const t = SB.s.trials.find(x => x.id === b.dataset.id); SB.open('Message to the parent of ' + SB.first(t.name), html`${SB.message('tr-en', W.trial(SB.s, t), t.phone, 'English')}${SB.message('tr-zh', W.trial(SB.s, t, true), t.phone, 'Chinese', 'zh')}`); };

/* ---------- rain ---------- */
function rain() {
  const s = SB.s, day = SB.now().day, all = C.onDay(s, day), gone = all.filter(p => C.cancelled(s, p, day)), r = ui.rainy || (ui.rainy = { off: {}, why: 'red', up: true }), open = all.filter(p => !gone.includes(p)), chosen = open.filter(p => !r.off[p.id]);
  const list = gone.length ? gone.map(p => ({ p, makeup: C.cancelled(s, p, day).makeup })) : chosen.map(p => ({ p, makeup: r.up ? C.makeUpDay(s, p) : null })), why = gone.length ? C.cancelled(s, gone[0], day).why : r.why;
  const msgs = list.length ? html`${SB.message('rain-en', W.rain(s, day, list, why), '', 'Message in English')}${SB.message('rain-zh', W.rain(s, day, list, why, true), '', 'Message in Chinese', 'zh')}` : html`<p class="note">Tick at least one session.</p>`;
  return frame('rain', html`<h2 class="big">${gone.length ? 'Cancelled today' : 'Cancel today\u2019s sessions'}</h2>${!all.length ? html`<div class="empty"><p>There is no session today, ${C.date(day)}.</p></div>` : html`<div class="rain-cols"><section>
      ${gone.length ? html`<div class="done"><span class="done-mark">${raw(K.mark('here', 1, ui.justRain))}</span><p><strong>${SB.list(gone.map(p => p.name))} ${gone.length === 1 ? 'is' : 'are'} cancelled</strong> Parents see it on their page and coaches on their sheet. Now send the message to your WhatsApp groups.</p></div><ul class="mini">${gone.map(p => { const x = C.cancelled(s, p, day); return html`<li>${p.name}${x.makeup ? ': make-up on ' + C.date(x.makeup) : ''}</li>`; })}</ul>${open.length ? html`<p>Still on today: ${SB.list(open.map(p => p.name))}. <button class="link" data-do="rainrest">Cancel ${open.length === 1 ? 'it' : 'them'} too</button></p>` : ''}<button class="btn line" data-do="rainundo">Undo, the sessions go ahead</button>`
      : html`<fieldset><legend>Which sessions</legend><ul class="raintick">${open.map(p => html`<li><button data-do="raintick" data-id="${p.id}" data-k="rt-${p.id}" aria-pressed="${!r.off[p.id]}"><span class="tickbox">${r.off[p.id] ? '' : raw(K.mark('here', p.name.length))}</span><b class="num">${p.from}</b><span>${p.name}</span><small>${C.roster(s, p.id, day).length} children</small></button></li>`)}</ul></fieldset>
      <fieldset><legend>Why</legend><div class="chips">${W.REASONS.map(x => html`<button data-do="rainwhy" data-w="${x[0]}" data-k="w-${x[0]}" aria-pressed="${r.why === x[0]}">${x[1]}</button>`)}</div></fieldset>
      <fieldset><legend>Make-up session</legend><div class="chips"><button data-do="rainup" data-u="1" data-k="u1" aria-pressed="${r.up}">After the last session</button><button data-do="rainup" data-u="" data-k="u0" aria-pressed="${!r.up}">Tell parents later</button></div></fieldset>
      <button class="btn wide" data-do="rainyes" data-k="rainyes" ${chosen.length ? '' : raw('disabled')}>Cancel ${chosen.length === 1 ? 'this session' : 'these ' + chosen.length + ' sessions'}</button>`}</section><section id="rain-msgs">${msgs}</section></div>`}`);
}
SB.do.raintick = b => { const r = ui.rainy; r.off[b.dataset.id] = !r.off[b.dataset.id]; SB.render(); };
SB.do.rainwhy = b => { ui.rainy.why = b.dataset.w; SB.render(); };
SB.do.rainup = b => { ui.rainy.up = !!b.dataset.u; SB.render(); };
SB.do.rainyes = () => {
  const s = SB.s, day = SB.now().day, r = ui.rainy, label = W.REASONS.find(x => x[0] === r.why)[1];
  C.onDay(s, day).filter(p => !C.cancelled(s, p, day) && !r.off[p.id]).forEach(p => { const makeup = r.up ? C.makeUpDay(s, p) : null; s.cancelled[C.key(p.id, day)] = { why: r.why, label, makeup }; if (makeup) (p.extra = p.extra || []).push(makeup); });
  ui.justRain = true; SB.changed(); SB.render(); ui.justRain = false; scrollTo(0, 0);
};
SB.do.rainrest = () => { ui.rainy.off = {}; SB.do.rainyes(); };
SB.do.rainundo = () => { const s = SB.s, day = SB.now().day; s.programmes.forEach(p => { const x = C.cancelled(s, p, day); if (!x) return; if (x.makeup) p.extra = p.extra.filter(d => d !== x.makeup); delete s.cancelled[C.key(p.id, day)]; }); ui.rainy = null; SB.changed(); SB.render(); SB.say('Today\u2019s sessions go ahead.'); };

SB.do.csv1 = () => SB.file(SB.slug(SB.s.academy.name) + '-children-and-payments.csv', C.exportChildren(SB.s), 'text/csv;charset=utf-8');
SB.do.csv2 = () => SB.file(SB.slug(SB.s.academy.name) + '-attendance.csv', C.exportAttendance(SB.s), 'text/csv;charset=utf-8');
SB.views.office = p => { SB.s.news.forEach(x => { x.seen = true; }); return p[0] === 'bank' ? bank() : p[0] === 'waiting' ? waiting() : p[0] === 'attendance' ? attendance(p[1]) : p[0] === 'rain' ? rain() : p[0] === 'settings' ? SB.settings() : payments(); };
})();
;
/* settings.js */
/* settings.js: your academy, your classes and camps, days without class, your own list of children, and your data. */
(function () {
'use strict';
const C = window.CORE, K = window.CHALK, SB = window.SB, html = SB.html, raw = SB.raw, $ = SB.$, ui = SB.ui;
const SPORT = { football: 'Football', swimming: 'Swimming', tennis: 'Tennis', climbing: 'Climbing', gymnastics: 'Gymnastics', dance: 'Dance', martial: 'Martial arts', basketball: 'Basketball', running: 'Running', mixed: 'Several sports', other: 'Other' };
const inp = (id, label, v, attrs, hint) => html`<div class="field"><label for="${id}">${label}</label>${hint ? html`<span class="hint" id="${id}-h">${hint}</span>` : ''}<input id="${id}" value="${v}" ${raw(attrs || '')} ${hint ? raw('aria-describedby="' + id + '-h"') : ''}><span class="err" id="${id}-e"></span></div>`;
const sel = (id, label, list, v, more) => html`<div class="field"><label for="${id}">${label}</label><select id="${id}" ${raw(more || '')}>${list.map(x => html`<option value="${x[0]}" ${String(x[0]) === String(v) ? raw('selected') : ''}>${x[1]}</option>`)}</select><span class="err" id="${id}-e"></span></div>`;

SB.settings = () => {
  const s = SB.s, a = s.academy, today = SB.now().day, auto = (f, label, attrs, hint) => html`<div class="field"><label for="a-${f}">${label}</label>${hint ? html`<span class="hint" id="a-${f}-h">${hint}</span>` : ''}<input id="a-${f}" data-in="academy" data-field="${f}" value="${a[f]}" ${raw(attrs || '')} ${hint ? raw('aria-describedby="a-' + f + '-h"') : ''}></div>`;
  const shut = s.closed.slice().sort((x, y) => x.date < y.date ? -1 : 1).filter(c => c.date >= C.addDays(today, -7)), kids = s.children.length;
  return SB.officeFrame('settings', html`<h2 class="big">Settings</h2><p class="lead">Changes are saved as you type, in this browser only.</p>
    <section class="set"><h3>Classes and camps</h3><ul class="ledger progs">${s.programmes.map(p => { const all = C.sessions(s, p), sk = C.skipped(s, p); return html`<li>${raw(K.court(p.sport))}<div><strong>${p.name}</strong><br>${SB.when(p)}, ${p.from} to ${p.to}. Ages ${p.ageMin} to ${p.ageMax}, ${p.places} places, ${C.money(C.cents(p.price))} a ${p.kind === 'camp' ? 'day' : 'session'}.<br>${all.length} ${p.kind === 'camp' ? 'days' : 'sessions'}${sk.length ? ', skips ' + SB.list(sk.map(c => C.dayMonth(c.date) + (c.label ? ' (' + c.label + ')' : ''))) : ''}</div><button class="btn small line" data-do="edit" data-id="${p.id}" data-k="e-${p.id}">Change<span class="hush"> ${p.name}</span></button></li>`; })}</ul><button class="btn ${s.programmes.length ? 'line' : ''}" data-do="edit" data-k="newclass">Add a class or camp</button></section>
    <section class="set"><h3>Your academy</h3><div class="two">${auto('name', 'Name', 'maxlength="80"')}${auto('zh', 'Chinese name (if you have one)', 'lang="zh-Hant" maxlength="40"')}</div><div class="two">${auto('prefix', 'Letters of the payment reference', 'maxlength="5" autocapitalize="characters"', 'Example: ' + C.ref(s, s.nextRef) + '. New sign-ups use it.')}${auto('sibling', 'Brother or sister discount, %', 'inputmode="numeric" maxlength="3"', 'For the second child and the next ones.')}</div>
      <div class="two">${auto('fps', 'FPS ID', 'maxlength="60"')}${auto('payee', 'Name on the account', 'maxlength="80"')}</div><div class="two">${auto('bank', 'Bank', 'maxlength="60"')}${auto('account', 'Account number', 'maxlength="40"')}</div>
      <div class="field"><label for="a-rules">Rules for parents</label><span class="hint" id="a-rules-h">One rule on each line.</span><textarea id="a-rules" rows="5" data-in="rules" aria-describedby="a-rules-h">${a.rules.join('\n')}</textarea></div></section>
    <section class="set"><h3>Days without class</h3><p>Hong Kong public holidays are filled in until the end of 2027. Please compare them with the official list. A day that is ticked is skipped for every class, and nobody pays for it.</p>
      <ul class="shut">${shut.map(c => html`<li><button data-do="shut" data-d="${c.date}" data-k="s-${c.date}" aria-pressed="${c.on !== false}"><span class="tickbox">${c.on !== false ? raw(K.mark('here', +c.date.slice(8), ui.shutNow === c.date)) : ''}</span><b class="num">${C.dateShort(c.date)}</b><span>${c.label || 'No class'}${c.date.slice(0, 4) !== today.slice(0, 4) ? ', ' + c.date.slice(0, 4) : ''}</span></button></li>`)}</ul>
      <form class="row end" data-submit="addshut" novalidate><div class="field"><label for="shut-d">Another day</label><input id="shut-d" type="date"></div><div class="field"><label for="shut-t">Why</label><input id="shut-t" maxlength="40" placeholder="Pitch closed"></div><button class="btn line">Add</button></form></section>
    <section class="set"><h3>Your own list of children</h3><p>Have a spreadsheet already? Copy the rows and paste them. You get team sheets and payment references at once.</p><button class="btn line" data-do="paste" data-k="paste">Paste a list</button></section>
    <section class="set"><h3>Your data</h3><p>What is kept: each child\u2019s name, date of birth, classes, medical note and attendance, the parent\u2019s name, phone and email, one emergency contact, the photo choice and the payments. No address, no school, no ID number. Coaches do not see payments.</p>
      <p>Hong Kong\u2019s privacy law asks you to tell parents why you collect data, to collect only what you need, and not to keep it longer than you need. This is a plain summary, not legal advice.</p>
      <div class="row"><button class="btn line" data-do="csv1">Children and payments (CSV)</button><button class="btn line" data-do="csv2">Attendance (CSV)</button></div>
      <div class="row"><button class="btn line danger" data-do="wipe" data-k="wipe" ${kids ? '' : raw('disabled')}>Delete this season\u2019s data</button></div></section>
    <section class="set"><h3>This demo</h3><div class="row"><button class="btn line" data-do="blank">Start empty with my own classes</button><button class="btn line" data-do="reset">Clear my data and show the sample</button></div></section>`);
};
SB.on.academy = b => { const f = b.dataset.field, a = SB.s.academy; let v = b.value; if (f === 'prefix') { v = v.toUpperCase().replace(/[^A-Z]/g, ''); if (b.value !== v) b.value = v; v = v || 'SQB'; const h = $('#a-prefix-h'); if (h) h.textContent = 'Example: ' + v + '-' + String(SB.s.nextRef).padStart(4, '0') + '. New sign-ups use it.'; } if (f === 'sibling') v = Math.min(100, Math.max(0, parseInt(v, 10) || 0)); a[f] = v; if (f === 'name') $('.desk h2').textContent = v || 'Your academy'; SB.changed(); };
SB.on.rules = b => { SB.s.academy.rules = b.value.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 20); SB.changed(); };
SB.do.shut = b => { const c = SB.s.closed.find(x => x.date === b.dataset.d); c.on = c.on === false; ui.shutNow = c.on ? c.date : ''; SB.changed(); SB.render(); ui.shutNow = ''; };
SB.do.addshut = () => { const d = $('#shut-d').value; if (!C.isDay(d)) { $('#shut-d').focus(); SB.say('Choose a date first.'); return; } const old = SB.s.closed.find(x => x.date === d); if (old) old.on = true; else SB.s.closed.push({ date: d, label: $('#shut-t').value.trim(), zh: '', on: true }); SB.changed(); SB.render(); SB.say('No class on ' + C.date(d) + '.'); };

/* ---------- one class ---------- */
SB.do.edit = b => {
  const s = SB.s, now = SB.now().day, old = C.prog(s, b.dataset.id), last = s.programmes.filter(x => x.kind === 'class').pop(), p = old || { kind: 'class', sport: last ? last.sport : 'football', name: '', zh: '', ageMin: 6, ageMax: 7, days: [6], start: last ? last.start : now, end: last ? last.end : C.addDays(now, 83), from: '09:00', to: '10:00', places: 12, price: 180, where: '', coach: '' };
  ui.edit = { id: old ? old.id : '', days: p.days.slice() };
  SB.open(old ? 'Change ' + old.name : 'Add a class or camp', html`<form data-submit="saveclass" data-in="sum" novalidate>
    <div class="two">${inp('c-name', 'Name', p.name, 'maxlength="60" placeholder="Football U8"')}${inp('c-zh', 'Chinese name (if you like)', p.zh, 'lang="zh-Hant" maxlength="30"')}</div><div class="two">${sel('c-kind', 'Kind', [['class', 'Every week'], ['camp', 'Holiday camp']], p.kind)}${sel('c-sport', 'Sport', Object.entries(SPORT), p.sport)}</div>
    <fieldset class="week"><legend>Days</legend>${[1, 2, 3, 4, 5, 6, 0].map(d => html`<button type="button" data-do="cday" data-d="${d}" aria-pressed="${ui.edit.days.includes(d)}" aria-label="${C.DAYS[d]}">${C.DAYS[d].slice(0, 2)}</button>`)}<span class="err" id="c-days-e"></span></fieldset>
    <div class="two">${inp('c-start', 'First day', p.start, 'type="date"')}${inp('c-end', 'Last day', p.end, 'type="date"')}</div><div class="two">${inp('c-from', 'Starts at', p.from, 'type="time"')}${inp('c-to', 'Ends at', p.to, 'type="time"')}</div>
    <div class="two">${inp('c-min', 'Youngest age', p.ageMin, 'inputmode="numeric" maxlength="2"', 'On the first day.')}${inp('c-max', 'Oldest age', p.ageMax, 'inputmode="numeric" maxlength="2"', 'On the first day.')}</div><div class="two">${inp('c-places', 'Places', p.places, 'inputmode="numeric" maxlength="4"')}${inp('c-price', 'Price for one session, HK$', p.price, 'inputmode="decimal" maxlength="8"')}</div>
    <div class="two">${inp('c-where', 'Where', p.where, 'maxlength="60"')}${inp('c-coach', 'Coach', p.coach, 'maxlength="60"')}</div><p class="sum" id="c-sum" aria-live="polite"></p>
    <div class="row"><button class="btn">${old ? 'Save the class' : 'Add the class'}</button>${old ? html`<button type="button" class="btn line danger" data-do="dropclass" data-id="${old.id}">Remove</button>` : ''}</div></form>`); summary();
};
const read = () => { const v = id => $('#c-' + id).value.trim(), n = id => +v(id).replace(/[^\d.]/g, ''); return { name: v('name').replace(/\s+/g, ' '), zh: v('zh'), kind: v('kind'), sport: v('sport'), days: ui.edit.days.slice().sort(), start: v('start'), end: v('end'), from: v('from'), to: v('to'), ageMin: n('min'), ageMax: n('max'), places: Math.floor(n('places')), price: n('price'), where: v('where'), coach: v('coach'), blank: { ageMin: v('min') === '', ageMax: v('max') === '', places: v('places') === '', price: v('price') === '' } }; };
function wrong(p) {
  const e = {}; if (!p.name) e.name = 'Give the class a name.'; if (!p.days.length) e.days = 'Choose at least one day.'; if (!C.isDay(p.start)) e.start = 'Choose the first day.'; if (!C.isDay(p.end)) e.end = 'Choose the last day.'; else if (p.end < p.start) e.end = 'The last day is before the first day.'; else if (C.isDay(p.start) && C.daysBetween(p.start, p.end) > 730) e.end = 'Keep it within two years.';
  if (!p.from) e.from = 'Choose a time.'; if (!p.to || p.to <= p.from) e.to = 'It must end after it starts.'; if (p.blank.ageMin) e.min = 'Type an age.'; if (p.blank.ageMax || p.ageMax < p.ageMin) e.max = 'This must be the same or higher.'; if (!(p.places >= 1)) e.places = 'At least one place.'; if (p.blank.price || !(p.price >= 0) || p.price > 1e6) e.price = 'Type a price, or 0.'; return e;
}
function summary() {
  const p = read(), e = wrong(p); if (e.days || e.start || e.end || e.price) { $('#c-sum').textContent = ''; return; }
  const all = C.sessions(SB.s, p), sk = C.skipped(SB.s, p); $('#c-sum').textContent = all.length ? all.length + (p.kind === 'camp' ? ' days' : ' sessions') + ', ' + C.money(all.length * C.cents(p.price)) + ' in all.' + (sk.length ? ' Skips ' + SB.list(sk.map(c => C.dayMonth(c.date))) + '.' : '') : 'No session falls between these two days.';
}
SB.on.sum = summary;
SB.do.cday = b => { const d = +b.dataset.d, a = ui.edit.days; ui.edit.days = a.includes(d) ? a.filter(x => x !== d) : a.concat(d); b.setAttribute('aria-pressed', String(ui.edit.days.includes(d))); summary(); };
SB.do.saveclass = () => {
  const p = read(), e = wrong(p), s = SB.s; delete p.blank; ['name', 'days', 'start', 'end', 'from', 'to', 'min', 'max', 'places', 'price'].forEach(f => { $('#c-' + f + '-e').textContent = e[f] || ''; });
  const bad = Object.keys(e)[0]; if (bad) { const x = $('#c-' + bad); if (x) x.focus(); return; }
  const old = C.prog(s, ui.edit.id); if (old) Object.assign(old, p); else s.programmes.push(Object.assign({ id: C.nextId(s, 'g'), extra: [] }, p)); SB.changed(); SB.close(); SB.render(); SB.say(p.name + (old ? ' is saved.' : ' is on the parent page.'));
};
SB.do.dropclass = b => { const s = SB.s, p = C.prog(s, b.dataset.id), n = C.placesOf(s, p.id, 'in', 'wait', 'offer').length; if (n) { SB.open('Remove ' + p.name + '?', html`<p>${n} ${n === 1 ? 'child is' : 'children are'} in this class or on its waiting list. Their places, attendance and what they owe for it go too.</p><div class="stack"><button class="btn red" data-do="dropyes" data-id="${p.id}">Remove the class</button><button class="btn line" data-do="close">Keep it</button></div>`); } else SB.do.dropyes(b); };
SB.do.dropyes = b => { const s = SB.s, id = b.dataset.id, p = C.prog(s, id); s.programmes = s.programmes.filter(x => x.id !== id); s.places = s.places.filter(x => x.prog !== id); ['marks', 'sheets', 'cancelled'].forEach(o => Object.keys(s[o]).forEach(k => { if (k.split('|')[0] === id) delete s[o][k]; })); s.trials = s.trials.filter(t => t.key.split('|')[0] !== id); ui.draft = null; SB.changed(); SB.close(); SB.render(); SB.say(p.name + ' is removed.'); };

/* ---------- a list pasted from a spreadsheet ---------- */
const split = t => { const tab = t.includes('\t'); return t.split(/\r?\n/).filter(l => l.trim()).slice(0, 500).map(l => { if (tab) return l.split('\t').map(x => x.trim().replace(/^"|"$/g, '')); const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if ((ch === ',' || ch === ';') && !q) { o.push(c.trim()); c = ''; } else c += ch; } return o.concat(c.trim()); }); };
const asDay = t => { let m = /^(\d{4})[-\/.年](\d{1,2})[-\/.月](\d{1,2})日?$/.exec(t); const two = x => String(x).padStart(2, '0'); if (m) t = m[1] + '-' + two(m[2]) + '-' + two(m[3]); else if ((m = /^(\d{1,2})[-\/. ](\d{1,2})[-\/. ](\d{4})$/.exec(t))) t = m[3] + '-' + two(m[2]) + '-' + two(m[1]); else if ((m = /^(\d{1,2})[- ]([A-Za-z]{3})[a-z]*[- ,]+(\d{4})$/.exec(t))) t = m[3] + '-' + two(C.MONTHS.findIndex(x => x.slice(0, 3).toLowerCase() === m[2].toLowerCase()) + 1) + '-' + two(m[1]); return C.isDay(t) ? t : ''; };
/* The columns are found by what is in them: a date is the birthday, a long number is a phone, an @ is an email, the first two names are child and parent. */
C.readList = text => split(text).map(cells => { const r = { name: '', dob: '', parent: '', phone: '', email: '', medical: '' }; cells.forEach(x => { if (!x) return; const d = asDay(x); if (d && !r.dob) r.dob = d; else if (/@/.test(x) && !r.email) r.email = x; else if (/^[+\d][\d ()\-]{7,}$/.test(x) && C.phoneOk(x)) { if (!r.phone) r.phone = C.phoneShow(x); } else if (/^\d+$/.test(x)) return; else if (!r.name) r.name = x.slice(0, 80); else if (!r.parent) r.parent = x.slice(0, 80); else if (!r.medical) r.medical = x.slice(0, 400); }); return r; }).filter(r => r.name && !/^(name|child|child.?s name|student|學員|姓名|學生姓名)$/i.test(r.name));
SB.do.paste = () => { const s = SB.s; if (!s.programmes.length) { SB.say('Add a class first, then paste your list into it.'); return; } SB.open('Paste a list of children', html`<form data-submit="addlist" novalidate>${sel('p-class', 'Put them all in this class', s.programmes.map(p => [p.id, p.name + ', ' + SB.when(p)]), s.programmes[0].id, 'data-in="plist"')}
  <div class="field"><label for="p-text">Rows from your spreadsheet</label><span class="hint" id="p-h">In each row: child\u2019s name, then if you have them date of birth (day/month/year), parent\u2019s name, phone, email, medical note.</span><textarea id="p-text" rows="6" data-in="plist" spellcheck="false" aria-describedby="p-h" placeholder="Ada Otter, 14/05/2019, Rosa Otter, 0000 0011"></textarea></div><div id="p-out" aria-live="polite"></div><button class="btn">Add them</button></form>`); };
SB.on.plist = () => { const a = C.readList($('#p-text').value), p = C.prog(SB.s, $('#p-class').value), n = (x => a.filter(x).length); $('#p-out').innerHTML = String(a.length ? html`<p><strong>${a.length} ${a.length === 1 ? 'child' : 'children'} read.</strong> ${n(r => r.dob)} with a date of birth${(k => k ? ', ' + k + ' outside ages ' + p.ageMin + ' to ' + p.ageMax : '')(n(r => r.dob && !C.fits(p, r.dob).ok))}, ${n(r => r.phone)} with a phone.</p><ul class="mini">${a.slice(0, 4).map(r => html`<li>${r.name}${r.dob ? ', born ' + r.dob : ''}${r.parent ? ', parent ' + r.parent : ''}${r.phone ? ', ' + r.phone : ''}</li>`)}</ul>` : ''); };
SB.do.addlist = () => {
  const a = C.readList($('#p-text').value), s = SB.s, p = C.prog(s, $('#p-class').value), now = SB.now(); if (!a.length) { $('#p-out').innerHTML = '<p class="err">Paste at least one row with a name.</p>'; $('#p-text').focus(); return; }
  const n = C.sessionsLeft(s, p, now).length, gross = n * C.cents(p.price); let wait = 0;
  a.forEach(r => { const f = { id: C.nextId(s, 'f'), ref: C.ref(s, s.nextRef++), parent: r.parent || 'Parent of ' + r.name, phone: r.phone, email: r.email, emName: '', emPhone: '', photo: false, medicalOk: false, rulesOk: false, lang: 'en', created: now.day, at: now.time, paid: [], says: null, reminded: null, isNew: true }, c = { id: C.nextId(s, 'c'), family: f.id, name: r.name, dob: r.dob, medical: r.medical }, free = C.leftForNew(s, p) > 0; if (!free) wait++; s.families.push(f); s.children.push(c); s.places.push({ id: C.nextId(s, 'p'), child: c.id, prog: p.id, st: free ? 'in' : 'wait', from: now.day, until: null, n, gross: free ? gross : 0, off: 0, net: free ? gross : 0, seq: s.seq = (s.seq || 0) + 1 }); });
  SB.changed(); SB.close(); SB.go('office'); SB.say(a.length + (a.length === 1 ? ' child' : ' children') + ' added to ' + p.name + (wait ? ', ' + wait + ' on the waiting list because the class is full.' : '.'));
};

/* ---------- deleting ---------- */
SB.do.wipe = () => { const s = SB.s; SB.open('Delete this season\u2019s data?', html`<p>This deletes ${s.children.length} children, ${s.families.length} families, all payments and all attendance. Your classes, prices and dates stay. It cannot be undone.</p><div class="stack"><button class="btn line" data-do="csv1">First download children and payments</button><button class="btn line" data-do="csv2">First download attendance</button><button class="btn red" data-do="wipeyes" data-k="wipeyes">Delete everything about the children</button><button class="btn line" data-do="close">Keep it</button></div>`); };
SB.do.wipeyes = () => { const s = SB.s; Object.assign(s, { families: [], children: [], places: [], marks: {}, trials: [], sheets: {}, cancelled: {}, seen: [], news: [] }); s.programmes.forEach(p => { p.extra = []; }); ui.bank = ''; ui.draft = null; SB.changed(); SB.close(); SB.render(true); SB.say('The season\u2019s data is deleted.'); };
SB.do.blank = () => { SB.s = window.DATA.blank(); ui.draft = null; ui.bank = ''; ui.age = ui.day = ''; SB.changed(); SB.close(); SB.go('office/settings'); SB.say('Empty. Add your first class.'); };
SB.do.reset = () => { SB.forget(); ui.bank = ''; ui.age = ui.day = ''; ui.rainy = null; SB.close(); SB.go('parent'); SB.say('Your data is cleared. This is the sample again.'); };
SB.do.about = () => { const sample = SB.s.sample; SB.open(sample ? 'This is sample data' : 'These are your classes', html`<p>${sample ? 'Tin Tiger Sports Academy and every child, parent, phone number and payment here are invented. Change anything you like.' : 'You are working with your own classes.'}</p><p>What you type stays in this browser. Parent, Coach and Office share it here, so that you can see how one step reaches the next. In a real SquadBook each person uses their own phone or computer, with a login for coaches and office.</p>${SB.noSave ? html`<p class="warn">This browser does not allow saving, so your changes are lost when you close the page.</p>` : ''}
  <div class="stack"><a class="btn" href="#tour" data-do="tour">Watch the 1-minute tour</a><button class="btn line" data-do="blank">Start empty with my own classes</button><button class="btn line" data-do="reset">Clear my data${sample ? ' and start the sample again' : ' and show the sample'}</button><a class="btn line" href="index.html">What SquadBook is and what it costs</a></div>`); };
})();
;
/* tour.js */
/* tour.js: the tool shows itself in about 50 seconds. It presses the real buttons and fills the real fields, on its own copy
   of the sample, so nothing the visitor typed is touched. With "reduced motion" it becomes seven still screens with Next and Back. */
(function () {
'use strict';
const C = window.CORE, D = window.DATA, K = window.CHALK, SB = window.SB, html = SB.html, raw = SB.raw, $ = SB.$, bar = () => $('#tour'), STOP = {};
let T = null, keep = null, finger = null;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* A clock that stands still while the tour is paused or the page is hidden. */
const wait = n => new Promise((ok, no) => {
  const me = T; if (me.still) return ok(); let left = n, was = performance.now();
  const go = now => { if (me.stop) return no(STOP); const d = Math.min(now - was, 60); was = now; if (!me.paused) { left -= d; me.time += d; progress(); } if (left <= 0) ok(); else requestAnimationFrame(go); }; requestAnimationFrame(go);
});
function progress() { const i = T.i, p = Math.min(1, (T.time - T.from) / STEPS[i].ms); bar().querySelectorAll('.tour-steps i').forEach((e, j) => e.style.setProperty('--p', T.still ? (j <= i ? 1 : 0) : j < i ? 1 : j === i ? p : 0)); }
const free = () => innerHeight - bar().offsetHeight;
/* Bring something into the free part of the screen, above the caption. */
async function look(sel, at) {
  const e = typeof sel === 'string' ? $(sel) : sel; if (!e) return; const box = $('#panel').open ? $('#panel') : null; if (box) return;
  const r = e.getBoundingClientRect(), top = $('.top').getBoundingClientRect().bottom, room = free() - top, want = r.height > room * .9 ? top + 10 : top + (room - r.height) * (at === undefined ? .45 : at), to = Math.max(0, Math.min(scrollY + r.top - want, document.documentElement.scrollHeight - innerHeight)), from = scrollY;
  if (T.still || Math.abs(to - from) < 6) { scrollTo(0, to); return; }
  const len = Math.min(650, 260 + Math.abs(to - from) * .5); for (let t = 0; t < len;) { const a = T.time; await wait(1); t += Math.max(8, T.time - a); const u = Math.min(1, t / len); scrollTo(0, from + (to - from) * (1 - Math.pow(1 - u, 3))); }
}
let fx = 0, fy = 0, fade = 0;                              // the finger leaves the screen when it has nothing to press
async function tap(sel, quick) {
  const e = typeof sel === 'string' ? $(sel) : sel; if (!e) return;
  if (!T.still) {
    await look(e); const r = e.getBoundingClientRect(), x = r.left + Math.min(r.width / 2, 170), y = r.top + r.height / 2, len = quick || 420, x0 = fx, y0 = fy; clearTimeout(fade); finger.style.opacity = 1;
    for (let t = 0; t < len;) { const a = T.time; await wait(1); t += Math.max(8, T.time - a); const u = Math.min(1, t / len), k = u * u * (3 - 2 * u); fx = x0 + (x - x0) * k; fy = y0 + (y - y0) * k; finger.style.transform = 'translate(' + fx + 'px,' + fy + 'px)'; }
    finger.style.setProperty('--at', 'translate(' + fx + 'px,' + fy + 'px)'); finger.classList.remove('press'); void finger.offsetWidth; finger.classList.add('press'); await wait(130); fade = setTimeout(() => { finger.style.opacity = 0; }, 700);
  }
  if (e.isConnected) e.click(); await wait(quick ? 90 : 220);
}
const set = (e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); };
async function type(sel, text, whole) { const e = $(sel); if (!e) return; await look(e); if (!T.still && !whole) for (let i = 1; i < text.length; i++) { set(e, text.slice(0, i)); await wait(48); } set(e, text); await wait(180); }
const born = (years, more) => { const s = C.prog(SB.s, 'fu8').start; return C.addDays((+s.slice(0, 4) - years) + s.slice(4).replace('02-29', '02-28'), -more); };
const kidId = n => SB.ui.draft.kids[n].k;

const STEPS = [
  { ms: 5200, text: 'This is your sign-up page. The academy is invented. Parents see each class and the places left.', run: async () => { SB.go('parent'); await wait(900); await look('[data-k=pick-fu8]', .4); await wait(2600); } },
  { ms: 11800, text: 'A mother signs up Mia and her brother Ben. The age is checked for the group, and the brother discount comes off.', run: async () => {
    await tap('[data-k=pick-fu8]'); await wait(300); await type('#' + kidId(0) + 'name', 'Mia Starling'); await type('#' + kidId(0) + 'dob', born(7, 120), true); await wait(900);
    await tap('[data-k=addkid]'); const b = kidId(1); await type('#' + b + 'name', 'Ben Starling'); await type('#' + b + 'dob', born(5, 60), true); const e = $('#' + b + 'add'); if (e) { await look(e); e.value = 'sw1'; e.dispatchEvent(new Event('change', { bubbles: true })); } await wait(500); await look('#bill', .5); await wait(1500); } },
  { ms: 9000, text: 'She pays by FPS and writes her reference in the message. Then she types the last 4 digits of the transfer.', run: async () => {
    Object.entries({ parent: 'Nora Starling', phone: '+852 0000 0099', email: 'nora@example.com', emName: 'Uncle Bo', emPhone: '+852 0000 9099' }).forEach(x => set($('#' + x[0]), x[1])); ['medicalOk', 'rulesOk', 'photo'].forEach(f => { SB.ui.draft[f] = true; $('#' + f).checked = true; });
    await tap('[data-k=send]'); await look('.spot', .5); await wait(2300); await type('#last4', '8842'); await tap('[data-k=says]'); await look('.pay-cols', .3); await wait(1300); } },
  { ms: 11500, text: 'The office pastes its bank lines. Each payment finds its family. One is short, and SquadBook says so.', run: async () => {
    SB.go('office/bank'); await wait(500); await tap('[data-k=banksample]'); await look('#lines', .05); await wait(1300); const l = document.querySelectorAll('.lines li'); if (l[3]) { await look(l[1], .3); await wait(1300); await look(l[l.length - 1], .6); } await wait(1100); if (!T.still) { await tap('[data-k=record]'); await wait(500); const paid = $('.ledger .mark.draw'); if (paid) await look(paid.closest('li'), .3); await wait(1500); } } },
  { ms: 10800, text: 'The coach ticks the team sheet, even with no signal. Mia is already on it. Medical notes are one tap away.', run: async () => {
    SB.go('coach/fu8'); await wait(500); const c = n => { const k = SB.s.children.find(x => x.name.startsWith(n)); return k && k.id; }, m = (n, w) => '[data-k="m-' + c(n) + '-' + w + '"]';
    await look('.sheet', .1); await tap(m('Ada', 'here'), 260); await tap(m('Felix', 'here'), 220); await tap(m('Hana', 'late'), 220); await tap(m('Inès', 'here'), 220); await tap(m('Jonah', 'away'), 220); await tap(m('Kai', 'here'), 220); await tap(m('Mei', 'here'), 220); if (T.still) return; await wait(350);
    await tap('[data-k="n-' + c('Mei') + '"]'); await wait(2300); SB.close(); await tap('[data-k=rest]'); await wait(700); } },
  { ms: 8600, text: 'Red rain signal? One button cancels today and writes to the parents, in English and Chinese.', run: async () => { SB.go('office/rain'); await wait(1500); await tap('[data-k=rainyes]'); await wait(1000); await look('#rain-en', .3); await wait(1800); await look('#rain-zh', .4); await wait(1900); } }
];

function paint() {
  bar().hidden = false; bar().className = ''; bar().innerHTML = String(html`<div class="tour-in"><p class="tour-text" role="status"></p><div class="tour-bar"><div class="tour-steps" aria-hidden="true">${STEPS.map(() => html`<i></i>`)}</div>
    ${T.still ? html`<button data-do="tourback">Back</button><button data-do="tournext" id="tour-main">Next</button>` : html`<button data-do="tourpause" id="tour-main">Pause</button><button data-do="tourskip">Skip</button>`}</div></div>`);
}
const caption = () => { $('.tour-text').textContent = STEPS[T.i].text; progress(); };
const lock = on => { ['.top', '#view', '.foot'].forEach(x => { $(x).inert = on; }); document.body.classList.toggle('touring', on); };

SB.startTour = async from => {
  if (T) T.stop = true; const me = T = { i: 0, time: 0, from: 0, paused: false, stop: false, still: calm() }; SB.tour = me;
  if (!keep) keep = { s: SB.s, ui: Object.assign({}, SB.ui) };
  SB.s = D.sample(); Object.assign(SB.ui, { lang: 'en', age: '', day: '', filter: 'all', find: '', draft: null, bank: '', untick: {}, rainy: null, on: null, way: 'fps', justPaid: null, flip: '' }); SB.close(); SB.route = ['parent']; SB.render(true); paint(); lock(true);
  if (!finger) { finger = document.createElement('div'); finger.className = 'finger'; finger.setAttribute('aria-hidden', 'true'); document.body.appendChild(finger); } finger.style.opacity = 0; fx = innerWidth / 2; fy = free() * .8;
  const main = $('#tour-main'); if (main) main.focus({ preventScroll: true });
  try {
    for (let i = 0; i < STEPS.length; i++) {
      me.i = i; me.from = me.time; caption(); await STEPS[i].run(); lock(true); if (me.stop) return;
      if (me.still && i >= (from || 0)) await new Promise((ok, no) => { me.next = ok; me.leave = no; });
    }
    finish();
  } catch (e) { if (e !== STOP) { console.error(e); if (T === me) finish(); } }
};
function finish() {
  if (T) { T.stop = true; T = null; } SB.tour = null; if (finger) finger.style.opacity = 0; lock(false); SB.close();
  if (keep) { SB.s = keep.s; Object.assign(SB.ui, keep.ui); keep = null; } SB.route = ['parent']; SB.render(true); ['.top', '#view', '.foot'].forEach(x => { $(x).inert = true; });
  bar().className = 'end'; bar().innerHTML = String(html`<div class="your-turn on-blue">${raw(K.ring('yt-ring'))}<div class="yt-in"><h2 tabindex="-1">Your turn</h2><p>Try it with the sample, or with your own classes.</p><button class="btn" data-do="yt" data-to="parent">Sign up a child</button><button class="btn line small" data-do="yt" data-to="coach">Tick the team sheet</button><button class="btn line small" data-do="tour">See the tour again</button><a class="link" href="index.html#price">Prices and questions</a></div></div>`);
  bar().querySelector('h2').focus({ preventScroll: true });
}
const leave = to => { bar().hidden = true; bar().className = ''; bar().innerHTML = ''; ['.top', '#view', '.foot'].forEach(x => { $(x).inert = false; }); SB.route = null; SB.go(to); };
SB.do.yt = b => leave(b.dataset.to);
SB.do.tour = () => { SB.close(); history.replaceState(null, '', '#tour'); ['.top', '#view', '.foot'].forEach(x => { $(x).inert = false; }); SB.startTour(); };
SB.do.tourskip = finish;
SB.do.tourpause = b => { T.paused = !T.paused; b.textContent = T.paused ? 'Play' : 'Pause'; };
SB.do.tournext = () => { if (T.i === STEPS.length - 1) finish(); else if (T.next) { const f = T.next; T.next = null; f(); $('#tour-main').textContent = T.i >= STEPS.length - 2 ? 'Finish' : 'Next'; } };
SB.do.tourback = () => { if (T.i > 0) SB.startTour(T.i - 1); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && T) finish(); });
/* Leaving the tour with the Back button of the browser. */
addEventListener('hashchange', () => { if (SB.path()[0] !== 'tour' && (T || bar().className === 'end') && !bar().hidden) { if (T) finish(); leave(SB.path().join('/')); } });
SB.tourLength = () => STEPS.reduce((t, s) => t + s.ms, 0);
})();
;
/* app.js */
/* app.js: starts the tool. */
(function () {
'use strict';
const SB = window.SB;
document.getElementById('logo').innerHTML = window.CHALK.logo();
SB.load();
if (SB.path()[0] === 'tour') SB.startTour(); else SB.render();
/* On the web, keep a copy of the page on the phone, so that it opens at the pitch with no signal. From a file on disk this is not needed. */
if (location.protocol === 'https:' || location.hostname === 'localhost') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* old browser: the page still works, only not without signal */ } }
})();
;