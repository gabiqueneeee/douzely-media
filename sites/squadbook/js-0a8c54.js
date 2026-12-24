/* parent.js */
/* parent.js: what a parent sees. The classes with places left, the sign-up form, the payment page.
   Every sentence is written twice: t('English', '中文'). */
(function () {
'use strict';
const C = window.CORE, K = window.CHALK, SB = window.SB, html = SB.html, raw = SB.raw, $ = SB.$, ui = SB.ui;
const zh = () => ui.lang === 'zh', t = (en, z) => zh() ? C.zh(z) : en, name = p => zh() && p.zh || p.name;
const when = p => p.kind === 'camp' ? C.dayMonth(p.start, ui.lang) + t(' to ', '至') + C.dayMonth(p.end, ui.lang) : p.days.map(d => t(C.DAYS[d] + 's', '逢' + C.dayName(d, 'zh'))).join(t(' and ', '、'));
const hours = p => C.time(p.from, ui.lang) + t(' to ', '至') + C.time(p.to, ui.lang);
const ages = p => p.ageMin === p.ageMax ? t('Age ' + p.ageMin, p.ageMin + '歲') : t('Ages ' + p.ageMin + ' to ' + p.ageMax, p.ageMin + '至' + p.ageMax + '歲');
const unit = (p, n) => p.kind === 'camp' ? t(n === 1 ? 'day' : 'days', '天') : t(n === 1 ? 'session' : 'sessions', '堂');
SB.when = (p, lang) => { const k = ui.lang; ui.lang = lang || 'en'; const o = when(p); ui.lang = k; return o; };

function head() {
  const a = SB.s.academy, ps = SB.s.programmes.filter(p => p.kind === 'class'), lo = ps.map(p => p.start).sort()[0], hi = ps.map(p => p.end).sort().pop();
  return html`<header class="club on-blue"><div class="club-in"><div><h2>${a.name || t('Your academy', '你的學院')}</h2>${zh() && a.zh ? html`<p lang="zh-Hant">${a.zh}</p>` : ''}${lo ? html`<p>${t('This term: ', '本學期:')}${C.dayMonth(lo, ui.lang)}${t(' to ', '至')}${C.dayMonth(hi, ui.lang)}</p>` : ''}</div>
    <button class="btn line small" data-do="lang" data-k="lang" lang="${zh() ? 'en' : 'zh-Hant'}">${zh() ? 'English' : '中文'}</button></div>${raw(K.ring('club-ring'))}</header>`;
}
SB.do.lang = () => { ui.lang = zh() ? 'en' : 'zh'; SB.render(); };

/* ---------- 1. classes and camps ---------- */
function row(p, now) {
  const s = SB.s, left = C.leftForNew(s, p), w = C.waiting(s, p.id).length, n = C.sessionsLeft(s, p, now).length, price = n * C.cents(p.price);
  if (!n) return '';
  return html`<li><button class="fix" data-do="pick" data-id="${p.id}" data-k="pick-${p.id}">${raw(K.court(p.sport))}
    <span class="fix-main"><span class="fix-time">${hours(p)}</span><span class="fix-name">${name(p)}</span><span>${ages(p)}${p.where ? t(', ', ',') + p.where : ''}</span><span>${t('HK$' + C.money(price).slice(3) + ' for ' + n + ' ' + unit(p, n), n + unit(p, n) + '共' + C.money(price))}</span></span>
    <span class="fix-side">${left ? html`${SB.score(left, ui.flip === p.id && 'flip')}<span class="hush">${left}</span><span>${t(left === 1 ? 'place left' : 'places left', '個名額')}</span>` : html`<span class="full">${t('Full', '額滿')}</span><span>${w ? t(w + ' waiting', w + '人輪候') : ''}</span>`}<span class="go">${left ? t('Sign up', '報名') : t('Waiting list', '輪候')}</span></span></button></li>`;
}
function list() {
  const s = SB.s, now = SB.now(), age = ui.age === '' ? null : +ui.age, day = ui.day === '' ? null : +ui.day;
  const ok = s.programmes.filter(p => (age === null || age >= p.ageMin && age <= p.ageMax) && (day === null || p.days.includes(day)) && C.sessionsLeft(s, p, now).length);
  const groups = [1, 2, 3, 4, 5, 6, 0].map(d => [C.dayName(d, ui.lang), ok.filter(p => p.kind !== 'camp' && p.days.includes(d))]).concat([[t('Holiday camps', '假期營'), ok.filter(p => p.kind === 'camp')]]).filter(g => g[1].length);
  const off = s.programmes.filter(p => C.cancelled(s, p, now.day)), lo = Math.min(...s.programmes.map(p => p.ageMin)), hi = Math.max(...s.programmes.map(p => p.ageMax)), span = []; for (let a = lo; a <= hi; a++) span.push(a);
  if (!s.programmes.length) return html`${head()}<div class="wrap"><div class="empty"><h3>No classes yet</h3><p>Add your first class or camp. Parents will see it here.</p><a class="btn" href="#office/settings">Go to settings</a></div></div>`;
  return html`${head()}<div class="wrap">
    ${off.length ? html`<div class="rain" role="status"><strong>${t('No session today', '今日停課')}</strong> ${off.map(p => { const x = C.cancelled(s, p, now.day); return html`<span>${name(p)}${x.makeup ? t(': make-up on ' + C.date(x.makeup), ':補課日期為' + C.date(x.makeup, 'zh')) : ''}</span>`; })}</div>` : ''}
    <div class="filters"><label>${t('Child\u2019s age', '子女年齡')}<select data-in="age" data-k="age"><option value="">${t('Any age', '所有年齡')}</option>${span.map(a => html`<option value="${a}" ${ui.age === String(a) ? raw('selected') : ''}>${a}</option>`)}</select></label>
      <fieldset class="week"><legend>${t('Day', '日子')}</legend>${[1, 2, 3, 4, 5, 6, 0].map(d => html`<button aria-pressed="${ui.day === String(d)}" data-do="day" data-d="${d}" data-k="day-${d}" aria-label="${C.dayName(d, ui.lang)}">${zh() ? C.dayName(d, 'zh').slice(2) : C.DAYS[d].slice(0, 2)}</button>`)}</fieldset></div>
    ${groups.length ? groups.map(g => html`<section class="day"><h3>${g[0]}</h3><ul>${g[1].map(p => row(p, now))}</ul></section>`) : html`<div class="empty"><p>${t('No class fits this age and day.', '沒有合適的班別。')}</p><button class="btn line" data-do="allclasses">${t('Show all classes', '顯示所有班別')}</button></div>`}
    <p class="note">${t('If you join during the term, you pay only for the sessions that are left. Public holidays are already taken out.', '學期中途加入,只需繳付餘下堂數的費用。公眾假期已扣除。')}</p></div>`;
}
SB.on.age = b => { ui.age = b.value; SB.render(); };
SB.do.day = b => { ui.day = ui.day === b.dataset.d ? '' : b.dataset.d; SB.render(); };
SB.do.allclasses = () => { ui.age = ui.day = ''; SB.render(); };

/* ---------- 2. the form ---------- */
let kn = 0; const kid = picks => ({ k: 'k' + ++kn + '_', name: '', dob: '', medical: '', picks: picks || [] });
const draft = () => ui.draft || (ui.draft = { kids: [kid()], parent: '', phone: '', email: '', emName: '', emPhone: '', photo: false, medicalOk: false, rulesOk: false, tried: false });
SB.do.pick = b => { const d = draft(), id = b.dataset.id, last = d.kids[d.kids.length - 1]; if (!d.kids.some(k => k.picks.includes(id))) (last.picks.length && !last.name ? (last.picks = [id]) : last.picks.push(id)); SB.go('parent/form'); };
const short = (k, i) => k.name.trim() ? SB.first(k.name.trim()) : t('Child ' + (i + 1), '第' + (i + 1) + '名子女');

/* All the checks in one place: a list of [field, sentence]. */
function faults(d) {
  const e = [], s = SB.s, today = SB.now().day, need = t('Please fill this in.', '請填寫此欄。');
  d.kids.forEach((k, i) => {
    if (!k.name.trim()) e.push([k.k + 'name', need]);
    if (!k.dob) e.push([k.k + 'dob', need]); else if (!C.isDay(k.dob) || k.dob > today || k.dob < '1930') e.push([k.k + 'dob', t('This date cannot be right. Please check it.', '日期不正確,請檢查。')]);
    if (!k.picks.length) e.push([k.k + 'add', t('Choose a class for ' + short(k, i) + '.', '請為' + short(k, i) + '選擇班別。')]);
    else if (C.isDay(k.dob)) k.picks.forEach(id => { const p = C.prog(s, id); if (p && !C.fits(p, k.dob).ok) e.push([k.k + 'add', t(short(k, i) + ' does not fit the age group of ' + p.name + '.', short(k, i) + '不符合' + name(p) + '的年齡組別。')]); });
    if (k.name.trim() && k.dob) k.picks.forEach(id => { if (s.places.some(x => x.prog === id && x.st !== 'out' && (c => c && c.dob === k.dob && c.name.toLowerCase() === k.name.trim().toLowerCase())(C.child(s, x.child)))) e.push([k.k + 'add', t('A child with this name and date of birth is already in ' + C.prog(s, id).name + '.', '此名稱及出生日期的學員已報讀' + name(C.prog(s, id)) + '。')]); });
  });
  ['parent', 'emName'].forEach(f => { if (!d[f].trim()) e.push([f, need]); });
  ['phone', 'emPhone'].forEach(f => { if (!C.phoneOk(d[f])) e.push([f, d[f].trim() ? t('This number looks too short or too long.', '電話號碼長度不正確。') : need]); });
  if (C.phoneOk(d.phone) && C.phone(d.phone) === C.phone(d.emPhone)) e.push(['emPhone', t('Please give the number of another person, in case we cannot reach you.', '請填寫另一位聯絡人的電話,以便在未能聯絡你時使用。')]);
  if (d.email.trim() && !/^\S+@\S+\.\S+$/.test(d.email.trim())) e.push(['email', t('This email address is not complete.', '電郵地址不完整。')]);
  if (!d.medicalOk) e.push(['medicalOk', t('We need your agreement to help your child in an emergency.', '我們需要你的同意,以便在緊急情況下協助你的子女。')]);
  if (!d.rulesOk) e.push(['rulesOk', t('Please read and accept the rules.', '請閱讀並同意守則。')]);
  return e;
}
const err = (d, f) => { const x = d.tried && faults(d).find(e => e[0] === f); return x ? x[1] : ''; };
const field = (d, f, label, value, attrs, hint) => html`<div class="field" data-f="${f}"><label for="${f}">${label}</label>${hint ? html`<span class="hint" id="${f}-h">${hint}</span>` : ''}<input id="${f}" data-in="form" data-k="${f}" data-field="${f}" value="${value}" ${raw(attrs || '')} aria-describedby="${f}-e${hint ? ' ' + f + '-h' : ''}"><span class="err" id="${f}-e">${err(d, f)}</span></div>`;

/* Does the child fit the group? Worked out from the age on the first day, with other groups that fit if not. */
function fit(k, i, p) {
  if (!C.isDay(k.dob) || k.dob > SB.now().day) return html`<p class="fit">${ages(p)}${t(' on ', ',以')}${C.dayMonth(p.start, ui.lang)}${t(', the first day.', '首日計算。')}</p>`;
  const r = C.fits(p, k.dob), who = short(k, i), day = C.dayMonth(p.start, ui.lang);
  if (r.ok) return html`<p class="fit ok"><span class="fit-tick">${raw(K.mark('here', i))}</span>${t(who + ' is ' + r.age + ' on ' + day + ', the first day. This group is for ' + ages(p).toLowerCase() + '.', who + '在首日(' + day + ')為' + r.age + '歲,符合' + ages(p) + '組別。')}</p>`;
  const now = SB.now(), other = SB.s.programmes.filter(q => q.id !== p.id && !k.picks.includes(q.id) && C.fits(q, k.dob).ok && C.sessionsLeft(SB.s, q, now).length).sort((a, b) => (b.sport === p.sport) - (a.sport === p.sport)).slice(0, 3);
  return html`<div class="fit no"><p>${t(who + ' is ' + r.age + ' on ' + day + ', the first day. This group is for ' + ages(p).toLowerCase() + '.', who + '在首日(' + day + ')為' + r.age + '歲,此組別只限' + ages(p) + '。')}</p>
    ${other.length ? html`<p>${t('These fit:', '合適的班別:')}</p><div class="row">${other.map(q => html`<button class="btn line small" type="button" data-do="swap" data-kid="${k.k}" data-id="${p.id}" data-to="${q.id}" data-k="swap-${k.k}-${q.id}">${name(q)}${t(', ', ',')}${q.kind === 'camp' ? C.dayMonth(q.start, ui.lang) : C.dayName(q.days[0], ui.lang)}</button>`)}</div>` : html`<p>${t('No other class fits this age right now.', '暫時沒有其他適合此年齡的班別。')}</p>`}</div>`;
}
function picks(k, i) {
  const s = SB.s, now = SB.now(), q = C.quote(s, draft().kids, now).lines.filter(l => l.kid === i), rest = s.programmes.filter(p => !k.picks.includes(p.id) && C.sessionsLeft(s, p, now).length);
  const opt = p => html`<option value="${p.id}">${name(p)}${t(', ', ',')}${when(p)} ${C.time(p.from, ui.lang)}${t(', ', ',')}${ages(p)}${C.leftForNew(s, p) ? '' : t(', full', ',額滿')}</option>`, good = C.isDay(k.dob) ? rest.filter(p => C.fits(p, k.dob).ok) : rest;
  return html`<ul class="picks">${q.map(l => html`<li><div class="pick-top"><div><strong>${name(l.prog)}</strong><br>${when(l.prog)}${t(', ', ',')}${hours(l.prog)}</div><button type="button" class="x" data-do="unpick" data-kid="${k.k}" data-id="${l.prog.id}" data-k="un-${k.k}-${l.prog.id}" aria-label="${t('Remove ', '移除')}${name(l.prog)}">${raw('<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>')}</button></div>
      ${l.st === 'wait' ? html`<p class="fit wait">${t('This class is full. ' + short(k, i) + ' gets number ' + l.number + ' on the waiting list, and you pay nothing for it now.', '此班已額滿,' + short(k, i) + '將排在輪候名單第' + l.number + '位,現時無須付款。')}</p>` : ''}${fit(k, i, l.prog)}</li>`)}</ul>
    ${good.length ? html`<div class="field"><label for="${k.k}add">${k.picks.length ? t('Add another class for ' + short(k, i), '為' + short(k, i) + '加選班別') : t('Class or camp', '班別或營')}</label><select id="${k.k}add" data-in="addpick" data-kid="${k.k}" data-k="${k.k}add" aria-describedby="${k.k}add-e"><option value="">${t('Choose', '請選擇')}</option>${good.map(opt)}</select></div>` : ''}<span class="err" id="${k.k}add-e">${err(draft(), k.k + 'add')}</span>`;
}
function bill() {
  const d = draft(), q = C.quote(SB.s, d.kids, SB.now()), pct = SB.s.academy.sibling;
  return html`${q.lines.length ? html`<ul class="bill">${q.lines.map(l => html`<li><span>${short(d.kids[l.kid], l.kid)}${t(', ', ',')}${name(l.prog)}${l.st === 'in' ? html`<br><small>${l.n} ${unit(l.prog, l.n)} × ${C.money(C.cents(l.prog.price))}</small>` : html`<br><small>${t('Waiting list, number ' + l.number, '輪候名單第' + l.number + '位')}</small>`}</span><b class="num">${l.st === 'in' ? C.money(l.gross) : C.money(0)}</b></li>${l.off ? html`<li class="less"><span>${t('Brother or sister, ' + pct + '% off', '兄弟姊妹' + (pct % 10 ? (100 - pct) / 10 : 10 - pct / 10) + '折')}</span><b class="num">${C.money(-l.off)}</b></li>` : ''}`)}</ul>` : html`<p>${t('Choose a class to see the price.', '選擇班別後顯示費用。')}</p>`}`;
}
const totalBar = () => { const d = draft(), q = C.quote(SB.s, d.kids, SB.now()); return html`<span>${t('Total', '總數')}</span><b class="num" data-k="total">${C.money(q.total)}</b>`; };
function form() {
  const d = draft(), s = SB.s, n = d.tried ? faults(d).length : 0, pct = s.academy.sibling;
  const box = (f, body, extra) => html`<div class="tick-field"><label><input type="checkbox" data-in="form" data-field="${f}" data-k="${f}" id="${f}" ${d[f] ? raw('checked') : ''} aria-describedby="${f}-e"><span class="tickbox">${raw(K.mark('here', f.length))}</span><span>${body}</span></label>${extra || ''}<span class="err" id="${f}-e">${err(d, f)}</span></div>`;
  return html`${head()}<form class="wrap form" data-submit="send" novalidate><a class="link" href="#parent">${t('Back to all classes', '返回所有班別')}</a><h2 class="big">${t('Sign up', '報名')}</h2>
    <div class="form-cols"><div>
    <section>${d.kids.map((k, i) => html`<fieldset class="kid"><legend>${t('Child ' + (i + 1), '第' + (i + 1) + '名子女')}</legend>${d.kids.length > 1 ? html`<button type="button" class="link kid-off" data-do="dropkid" data-kid="${k.k}">${t('Remove', '移除')}</button>` : ''}
      <div class="two">${field(d, k.k + 'name', t('Name', '姓名'), k.name, 'autocomplete="off" maxlength="80"')}${field(d, k.k + 'dob', t('Date of birth', '出生日期'), k.dob, 'type="date" min="1930-01-01" max="' + SB.now().day + '"')}</div>
      <div id="picks-${k.k}">${picks(k, i)}</div>
      <div class="field"><label for="${k.k}med">${t('Medical note', '健康備註')}</label><span class="hint" id="${k.k}med-h">${t('Allergies, asthma, medicine: only what the coach must know. Leave it empty if there is nothing.', '敏感、哮喘或藥物等教練必須知道的資料。如沒有,可留空。')}</span><textarea id="${k.k}med" rows="2" maxlength="400" data-in="form" data-field="${k.k}medical" data-k="${k.k}med" aria-describedby="${k.k}med-h">${k.medical}</textarea></div></fieldset>`)}
      <button type="button" class="btn line wide" data-do="addkid" data-k="addkid">${t('Add a brother or sister' + (pct ? ' (' + pct + '% off)' : ''), '加入兄弟姊妹' + (pct ? '(' + pct + '% 優惠)' : ''))}</button></section>
    <fieldset><legend>${t('You', '家長')}</legend>${field(d, 'parent', t('Your name', '你的姓名'), d.parent, 'autocomplete="name" maxlength="80"')}<div class="two">${field(d, 'phone', t('WhatsApp number', 'WhatsApp 號碼'), d.phone, 'type="tel" autocomplete="tel" maxlength="24"')}${field(d, 'email', t('Email (if you like)', '電郵(可選填)'), d.email, 'type="email" autocomplete="email" maxlength="120"')}</div></fieldset>
    <fieldset><legend>${t('Emergency contact', '緊急聯絡人')}</legend><p class="hint">${t('Someone else we can call if you do not answer.', '未能聯絡你時,我們可致電的另一位人士。')}</p><div class="two">${field(d, 'emName', t('Name', '姓名'), d.emName, 'autocomplete="off" maxlength="80"')}${field(d, 'emPhone', t('Phone', '電話'), d.emPhone, 'type="tel" autocomplete="off" maxlength="24"')}</div></fieldset>
    <fieldset><legend>${t('Your agreement', '你的同意')}</legend>
      ${box('medicalOk', t('The coach may give first aid and call an ambulance if my child needs it.', '如有需要,教練可為我的子女施行急救及召喚救護車。'))}
      ${box('rulesOk', t('I have read the rules.', '我已閱讀守則。'), html`<details><summary>${t('Read the rules', '閱讀守則')}</summary><ul class="dots">${s.academy.rules.map(r => html`<li>${r}</li>`)}</ul></details>`)}
      ${box('photo', t('The academy may use photos of my child on its page. This is your choice. You can say no.', '學院可在其網頁使用我子女的照片。此項為自願性質,可選擇不同意。'))}</fieldset></div>
    <aside class="ticket"><h3>${t('What you pay', '費用')}</h3><div id="bill">${bill()}</div><div class="send"><div id="total" class="total" aria-live="polite">${totalBar()}</div><button class="btn" data-k="send">${t('Send the sign-up', '遞交報名')}</button></div><p class="err" id="sum" role="alert">${n ? t(n === 1 ? 'One thing to correct above.' : n + ' things to correct above.', '尚有 ' + n + ' 項需要更正。') : ''}</p>
      <p class="note">${t('We ask only for what the coach and the office need. No address, no school, no ID number.', '我們只收集教練及辦公室所需的資料,不需要地址、學校或身份證號碼。')}</p></aside></div></form>`;
}
/* Typing changes only the lines it touches, so the field never loses the cursor. */
function live() {
  const d = draft(); $('#bill').innerHTML = String(bill()); $('#total').innerHTML = String(totalBar());
  if (d.tried) { const f = faults(d); document.querySelectorAll('.form .err[id$="-e"]').forEach(e => { const x = f.find(y => y[0] + '-e' === e.id); e.textContent = x ? x[1] : ''; }); $('#sum').textContent = f.length ? t(f.length === 1 ? 'One thing to correct above.' : f.length + ' things to correct above.', '尚有 ' + f.length + ' 項需要更正。') : ''; }
}
SB.on.form = b => {
  const d = draft(), f = b.dataset.field, k = d.kids.find(x => f.startsWith(x.k)), v = b.type === 'checkbox' ? b.checked : b.value;
  if (k) { k[f.slice(k.k.length)] = v; $('#picks-' + k.k).innerHTML = String(picks(k, d.kids.indexOf(k))); } else d[f] = v;
  live();
};
const redraw = () => { SB.render(); };
SB.on.addpick = (b, type) => { if (type !== 'change' || !b.value) return; draft().kids.find(k => k.k === b.dataset.kid).picks.push(b.value); redraw(); };
SB.do.unpick = b => { const k = draft().kids.find(x => x.k === b.dataset.kid); k.picks = k.picks.filter(x => x !== b.dataset.id); redraw(); };
SB.do.swap = b => { const k = draft().kids.find(x => x.k === b.dataset.kid); k.picks = k.picks.map(x => x === b.dataset.id ? b.dataset.to : x); redraw(); };
SB.do.addkid = () => { const k = kid(); draft().kids.push(k); redraw(); if (!SB.tour) $('#' + k.k + 'name').focus(); };
SB.do.dropkid = b => { const d = draft(); d.kids = d.kids.filter(k => k.k !== b.dataset.kid); redraw(); };
SB.do.send = () => {
  const d = draft(); d.tried = true; const f = faults(d);
  if (f.length) { live(); const e = $('#' + f[0][0]); if (e) { e.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); } return; }
  const tidy = x => x.trim().replace(/\s+/g, ' '), now = SB.now();
  const { family, quote } = C.signUp(SB.s, { kids: d.kids.map(k => ({ name: tidy(k.name), dob: k.dob, medical: k.medical.trim(), picks: k.picks })), parent: tidy(d.parent), phone: C.phoneShow(d.phone), email: d.email.trim(), emName: tidy(d.emName), emPhone: C.phoneShow(d.emPhone), photo: d.photo, medicalOk: true, rulesOk: true, lang: ui.lang }, now);
  SB.news('New sign-up: ' + family.parent + ', ' + family.ref + ', ' + C.money(quote.total), 'office'); ui.draft = null; ui.flip = quote.lines[0].prog.id; SB.changed(); SB.go('parent/' + family.ref);
};

/* ---------- 3. payment and confirmation ---------- */
function pay(ref) {
  const s = SB.s, f = s.families.find(x => x.ref === ref); if (!f) return html`${head()}<div class="wrap"><div class="empty"><h3>${t('We cannot find this sign-up', '找不到此報名紀錄')}</h3><a class="btn" href="#parent">${t('See all classes', '查看所有班別')}</a></div></div>`;
  const m = C.payState(s, f), a = s.academy, now = SB.now(), kids = C.kidsOf(s, f.id), rows = []; kids.forEach(c => s.places.filter(x => x.child === c.id && x.st !== 'out').forEach(x => rows.push([c, x, C.prog(s, x.prog)])));
  const inn = rows.filter(r => r[1].st === 'in'), done = m.rest <= 0 || f.says, names = SB.list([...new Set((inn.length ? inn : rows).map(r => SB.first(r[0].name)))], zh()), way = ui.way || 'fps', many = new Set((inn.length ? inn : rows).map(r => r[0].id)).size > 1;
  const line = (label, v, copy) => html`<div class="pay-line"><span>${label}</span><strong>${v}</strong>${copy ? html`<button class="btn small line" data-do="copy" data-text="${copy}" aria-label="${t('Copy ', '複製')}${label}">${t('Copy', '複製')}</button>` : ''}</div>`;
  const title = !rows.length ? t('This sign-up is closed', '此報名已結束') : !inn.length ? t(names + (many ? ' are' : ' is') + ' on the waiting list', names + '已加入輪候名單') : done ? t(names + (many ? ' are' : ' is') + ' on the team sheet', names + '已在學員名單上') : t('Pay to keep the place' + (inn.length > 1 ? 's' : ''), '付款以確認名額');
  return html`${head()}<div class="wrap pay"><h2 class="big">${title}</h2>
    ${rows.filter(r => r[1].st === 'offer').map(r => html`<div class="offer"><p><strong>${t('A place is free in ' + r[2].name + ' for ' + SB.first(r[0].name) + '.', SB.first(r[0].name) + '獲得' + name(r[2]) + '的名額。')}</strong> ${t('It is kept for you until ' + C.date(r[1].offer.by) + ', 18:00.', '名額保留至' + C.date(r[1].offer.by, 'zh') + '下午6:00。')}</p><div class="row"><button class="btn small" data-do="offeryes" data-id="${r[1].id}">${t('Take the place', '接受名額')}</button><button class="btn small line" data-do="offerno" data-id="${r[1].id}">${t('Let it go', '放棄名額')}</button></div></div>`)}
    ${inn.length ? html`<div class="pay-cols"><section class="spot">${raw(K.ring('spot-ring'))}<div><span>${t('Your reference', '你的參考編號')}</span><b class="num" data-k="ref">${f.ref}</b><button class="btn small line" data-do="copy" data-text="${f.ref}">${t('Copy', '複製')}</button></div></section>
    <section>${m.st === 'paid' ? html`<div class="done"><span class="done-mark">${raw(K.mark('here', 2, true))}</span><p><strong>${t('Paid. Thank you.', '已付款,謝謝。')}</strong> ${C.money(m.paid)}</p></div>` : f.says ? html`<div class="done"><span class="done-mark">${raw(K.mark('here', 1, true))}</span><p><strong>${t('Thank you. The office will check it against the bank.', '謝謝。辦公室將核對銀行紀錄。')}</strong> ${t(C.money(m.rest) + ', transfer ending ' + f.says.last4 + '.', C.money(m.rest) + ',交易編號尾 4 位:' + f.says.last4 + '。')}</p></div>` : html`
      <p class="lead">${t('Write ' + f.ref + ' in the message of your transfer. This is how the office finds your payment.', '轉帳時請在備註填上 ' + f.ref + ',方便辦公室核對付款。')}</p>
      <div class="tabs" role="group" aria-label="${t('How to pay', '付款方式')}"><button data-do="way" data-w="fps" data-k="way-fps" aria-pressed="${way === 'fps'}">${t('FPS', '轉數快')}</button><button data-do="way" data-w="bank" data-k="way-bank" aria-pressed="${way === 'bank'}">${t('Bank transfer', '銀行轉帳')}</button></div>
      ${way === 'fps' ? line(t('FPS ID', '轉數快識別碼'), a.fps || t('Ask the office', '請向辦公室查詢'), a.fps) : html`${line(t('Bank', '銀行'), a.bank || t('Ask the office', '請向辦公室查詢'))}${line(t('Account', '戶口號碼'), a.account || t('Ask the office', '請向辦公室查詢'), a.account)}`}
      ${line(t('Name', '收款人'), a.payee || a.name)}${line(t('Amount', '金額'), C.money(m.rest), String(m.rest / 100))}
      <form class="paid-form" data-submit="says" data-ref="${f.ref}" novalidate><h3>${t('I have paid', '我已付款')}</h3><label for="last4">${t('Last 4 digits of the transaction number in your bank app', '銀行程式內交易編號的最後 4 位數字')}</label><div class="row"><input id="last4" data-k="last4" inputmode="numeric" autocomplete="off" maxlength="4" size="6" aria-describedby="last4-e"><button class="btn" data-k="says">${t('Tell the office', '通知辦公室')}</button></div><span class="err" id="last4-e" role="alert"></span></form>`}</section></div>` : rows.length ? html`<p class="lead">${t('You pay nothing now. We write to you when a place is free.', '現時無須付款。如有名額,我們會通知你。')}</p>` : ''}
    <section class="mine"><h3>${t('Your sign-up', '報名詳情')}</h3><ul>${rows.map(([c, x, p]) => { const n = C.sessionsLeft(s, p, now); return html`<li>${raw(K.court(p.sport))}<div><strong>${c.name}${t(', ', ',')}${name(p)}</strong><br>${when(p)}${t(', ', ',')}${hours(p)}${p.where ? t(', ', ',') + p.where : ''}<br>${x.st === 'wait' ? t('Waiting list, number ' + (C.waiting(s, p.id).indexOf(x) + 1), '輪候名單第' + (C.waiting(s, p.id).indexOf(x) + 1) + '位') : x.st === 'offer' ? t('A place is offered to you', '已獲名額') : n.length ? html`${t('Next session: ' + C.date(n[0]), '下一堂:' + C.date(n[0], 'zh'))}<span class="dates">${t('All dates: ', '所有日期:')}${n.map(d => zh() ? C.dayMonth(d, 'zh') : C.dateShort(d).slice(4)).join(t(', ', '、'))}</span>` : ''}</div></li>`; })}</ul>
      <dl class="print-only"><dt>${t('Parent', '家長')}</dt><dd>${f.parent}, ${f.phone}</dd><dt>${t('Emergency contact', '緊急聯絡人')}</dt><dd>${f.emName}, ${f.emPhone}</dd><dt>${t('Price', '總額')}</dt><dd>${C.money(m.due)}</dd></dl>
      ${inn.length ? html`<div class="row no-print"><button class="btn line" data-do="ics" data-ref="${f.ref}">${t('Add all sessions to my calendar', '將所有課堂加入行事曆')}</button><button class="btn line" data-do="print">${t('Print or save as PDF', '列印或儲存為 PDF')}</button></div>` : ''}</section>
    <p class="no-print"><a class="link" href="#parent">${t('Back to all classes', '返回所有班別')}</a></p>
    ${SB.tour ? '' : html`<p class="hint no-print next">${t('This is a demo in your browser. Now open Office at the top: this sign-up is there. The child is on the Coach sheet too.', '這是瀏覽器內的示範。請按上方的 Office 查看此報名,學員亦已出現在 Coach 名單上。')}</p>`}</div>`;
}
SB.do.way = b => { ui.way = b.dataset.w; SB.render(); };
SB.do.print = () => window.print();
SB.do.says = el => {
  const v = $('#last4').value.normalize('NFKC').replace(/\D/g, ''), f = SB.s.families.find(x => x.ref === el.dataset.ref);
  if (v.length !== 4) { $('#last4-e').textContent = t('Type 4 digits, for example 8842.', '請輸入 4 位數字,例如 8842。'); $('#last4').focus(); return; }
  f.says = { last4: v, day: SB.now().day, time: SB.now().time }; SB.news(f.parent + ' says the money is sent, ' + f.ref + ', transfer ending ' + v, 'office'); SB.changed(); SB.render();
};
SB.do.ics = b => { const f = SB.s.families.find(x => x.ref === b.dataset.ref), e = C.familyEvents(SB.s, f, SB.now(), ui.lang); SB.file(SB.slug(SB.s.academy.name) + '-' + f.ref + '.ics', C.ics(e, SB.s.academy.name || 'SquadBook'), 'text/calendar;charset=utf-8'); SB.say(t(e.length + (e.length === 1 ? ' session' : ' sessions') + ' in the calendar file. Open it to add them.', '行事曆檔案包含 ' + e.length + ' 堂課,打開即可加入。')); };

SB.views.parent = p => p[0] === 'form' ? form() : p[0] ? pay(p[0]) : list();
})();
;
/* coach.js */
/* coach.js: the team sheet for a phone at the pitch. One tap for each child; saved on the phone at once, so it works with no signal. */
(function () {
'use strict';
const C = window.CORE, K = window.CHALK, W = window.WORDS, SB = window.SB, html = SB.html, raw = SB.raw, $ = SB.$, ui = SB.ui;
const MARKS = [['here', 'Here'], ['late', 'Late'], ['away', 'Away']];
let fresh = '';                                              // the one mark that has just been drawn
const online = () => navigator.onLine !== false;

/* Which session is on the screen: from the address, or the first one today that has no list sent yet. */
function where(path) {
  const s = SB.s, today = SB.now().day, day = C.isDay(path[1]) ? path[1] : today, all = C.onDay(s, day);
  const p = all.find(x => x.id === path[0]) || ui.on && ui.on.day === day && all.find(x => x.id === ui.on.id) || all.find(x => !s.sheets[C.key(x.id, day)] && !C.cancelled(s, x, day)) || all[0]; if (p) ui.on = { id: p.id, day }; return { day, all, p, today };
}
const kidsOn = (p, day) => C.roster(SB.s, p.id, day).concat(SB.s.trials.filter(t => t.key === C.key(p.id, day)).map(t => Object.assign({ trial: true }, t)));

function view(path) {
  const s = SB.s, { day, all, p, today } = where(path), now = SB.now();
  const days = [...new Set(s.programmes.reduce((a, x) => a.concat(C.sessions(s, x)), []))].sort(), before = days.filter(d => d < day).pop(), after = days.find(d => d > day);
  const step = (d, word, arrow) => d ? html`<a class="step" href="#coach/-/${d}" aria-label="${word}: ${C.date(d)}">${raw('<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="' + arrow + '"/></svg>')}</a>` : html`<span class="step"></span>`;
  const top = html`<div class="board-day">${step(before, 'Day before', 'M15 4l-8 8 8 8')}<h2>${day === today ? 'Today, ' : ''}${C.date(day)}</h2>${step(after, 'Next day', 'M9 4l8 8-8 8')}</div>`;
  if (!p) return html`<div class="board on-blue"><div class="pitch">${top}<div class="empty"><h3>No sessions on this day</h3>${after ? html`<a class="btn" href="#coach/-/${after}">Go to ${C.dateShort(after)}</a>` : s.programmes.length ? '' : html`<p>Add a class in Office, Settings.</p><a class="btn" href="#office/settings">Go to settings</a>`}</div></div></div>`;
  const k = C.key(p.id, day), m = s.marks[k] || {}, kids = kidsOn(p, day), n = w => kids.filter(c => m[c.id] === w).length, left = kids.length - n('here') - n('late') - n('away'), sent = s.sheets[k], off = C.cancelled(s, p, day), draw = fresh; fresh = '';
  return html`<div class="board on-blue"><div class="pitch">${top}
    <nav class="sessions" aria-label="Sessions of the day">${all.map(x => html`<a href="#coach/${x.id}/${day}" ${x === p ? raw('aria-current="true"') : ''}><b class="num">${x.from}</b><span>${x.name}</span></a>`)}</nav>
    <div class="board-top"><div><h3>${p.name}</h3><p>${[p.where, p.coach].filter(Boolean).join(', ')}</p></div><div class="tally" aria-live="polite">${MARKS.map(x => html`<span>${SB.score(n(x[0]))}<span class="hush">${n(x[0])}</span>${x[1]}</span>`)}</div></div>
    ${off ? html`<div class="rain"><strong>Cancelled</strong><span>${off.label}.${off.makeup ? ' Make-up on ' + C.date(off.makeup) + '.' : ''}</span></div>` : kids.length ? html`<div class="sheet">
      <div class="sheet-row sheet-head"><span></span><span></span>${MARKS.map(x => html`<span>${x[1]}</span>`)}</div>
      <ol>${kids.map((c, i) => html`<li class="sheet-row" role="group" aria-label="${c.name}"><span class="sheet-no" aria-hidden="true">${i + 1}</span>
        <button class="sheet-name" data-do="kid" data-id="${c.id}" data-k="n-${c.id}">${c.name}<small>${c.trial ? html`<b>Trial</b>` : ''}${c.dob ? html`<span>${C.ageOn(c.dob, day)} years</span>` : c.age ? html`<span>${c.age} years</span>` : ''}${c.medical ? html`<span class="note-tag"><i class="card"></i> Note</span>` : ''}</small></button>
        ${MARKS.map(x => html`<button class="cell" data-do="mark" data-id="${c.id}" data-m="${x[0]}" data-k="m-${c.id}-${x[0]}" aria-pressed="${m[c.id] === x[0]}" aria-label="${c.name}, ${x[1].toLowerCase()}">${m[c.id] === x[0] ? html`${raw(K.mark(x[0], i * 3 + c.name.length, draw === c.id))}${draw === c.id && x[0] === 'here' ? [-13, -5, 2, 9, 15].map(d => html`<i class="dust" style="--x:${d}px"></i>`) : ''}` : ''}</button>`)}</li>`)}</ol></div>
    <div class="board-tools">${left ? html`<button class="btn line" data-do="resthere" data-k="rest">${left === kids.length ? 'Everyone is here' : left === 1 ? 'The last one is here' : 'The other ' + left + ' are here'}</button>` : ''}<button class="btn line" data-do="trial" data-k="trial">Add a trial child</button></div>
    <div class="board-send">${sent && !sent.changed ? html`<p class="sent"><span>${raw(K.mark('here', 1))}</span>${sent.state === 'wait' ? 'Kept on this phone. It goes to the office when the signal is back.' : 'The office has this list since ' + (sent.day === today ? '' : C.dateShort(sent.day) + ', ') + sent.time + '.'}</p><button class="btn line" data-do="sheet" data-k="send">Show or send it again</button>` : html`<button class="btn wide" data-do="sheet" data-k="send">${sent ? 'Send the changed list to the office' : 'Send the list to the office'}</button>`}</div>` : html`<div class="empty"><p>No child is signed up for this class yet.</p><button class="btn line" data-do="trial">Add a trial child</button></div>`}
    <p class="signal ${online() ? '' : 'none'}" role="status">${online() ? 'Every tick is saved on this phone at once. Try it in flight mode.' : 'No signal. Keep going, every tick is saved on this phone.'}</p></div></div>`;
}
const here = () => { const w = where(SB.route ? SB.route.slice(1) : SB.path().slice(1)); w.k = C.key(w.p.id, w.day); return w; };
const touched = k => { const x = SB.s.sheets[k]; if (x) x.changed = true; };
SB.do.mark = (b, e) => {
  const w = here(), m = SB.s.marks[w.k] = SB.s.marks[w.k] || {}, id = b.dataset.id; if (m[id] === b.dataset.m) delete m[id]; else { m[id] = b.dataset.m; fresh = id; }
  if (e && e.isTrusted && navigator.vibrate) navigator.vibrate(12); touched(w.k); SB.changed(); SB.render();
};
SB.do.resthere = () => { const w = here(), m = SB.s.marks[w.k] = SB.s.marks[w.k] || {}; kidsOn(w.p, w.day).forEach(c => { if (!m[c.id]) m[c.id] = 'here'; }); touched(w.k); SB.changed(); SB.render(); };

/* The child's card: medical note and emergency contact, one tap away. No payments here, the coach does not need them. */
SB.do.kid = b => {
  const s = SB.s, w = here(), c = C.child(s, b.dataset.id), t = c ? null : s.trials.find(x => x.id === b.dataset.id); if (!c && !t) return;
  const call = (label, name, phone, soft) => html`<div class="contact"><div><span>${label}</span><strong>${name}</strong><span class="num">${phone}</span></div><div class="row"><a class="btn small ${soft ? 'line' : ''}" href="tel:${C.phone(phone)}">Call</a><a class="btn small line" href="${C.whatsapp(phone, '')}" target="_blank" rel="noopener">WhatsApp</a></div></div>`;
  if (t) { SB.open(t.name, html`<p>Trial child${t.age ? ', ' + t.age + ' years' : ''}.</p>${t.phone ? call('Parent', '', t.phone) : ''}<button class="btn line small" data-do="droptrial" data-id="${t.id}">Take off the sheet</button>`); return; }
  const f = C.family(s, c.family), n = C.tally(s, c.id, w.p.id);
  SB.open(c.name, html`<p>${c.dob ? C.ageOn(c.dob, w.day) + ' years old. ' : ''}This term in ${w.p.name}: ${n.here} times here, ${n.late} late, ${n.away} away.</p>
    ${c.medical ? html`<div class="medical"><i class="card"></i><div><strong>Medical note</strong><p>${c.medical}</p></div></div>` : html`<p>No medical note.</p>`}
    ${f.emPhone ? call('Emergency contact', f.emName, f.emPhone) : html`<p><strong>No emergency contact yet.</strong></p>`}${f.phone ? call('Parent', f.parent, f.phone, true) : ''}${f.photo ? '' : html`<p><strong>No photos.</strong> The parent did not agree to photos of this child.</p>`}`);
};
SB.do.trial = () => SB.open('Add a trial child', html`<form data-submit="addtrial" novalidate><div class="field"><label for="tr-name">Child\u2019s name</label><input id="tr-name" maxlength="80" autocomplete="off"><span class="err" id="tr-e" role="alert"></span></div>
  <div class="two"><div class="field"><label for="tr-age">Age (if you know it)</label><input id="tr-age" inputmode="numeric" maxlength="2" autocomplete="off"></div><div class="field"><label for="tr-phone">Parent\u2019s phone</label><input id="tr-phone" type="tel" maxlength="24" autocomplete="off"></div></div><button class="btn">Add to the sheet</button></form>`);
SB.do.addtrial = () => {
  const name = $('#tr-name').value.trim().replace(/\s+/g, ' '), w = here(); if (!name) { $('#tr-e').textContent = 'Type the name of the child.'; $('#tr-name').focus(); return; }
  const t = { id: C.nextId(SB.s, 't'), key: w.k, name, age: $('#tr-age').value.replace(/\D/g, ''), phone: $('#tr-phone').value.trim() ? C.phoneShow($('#tr-phone').value) : '' }; SB.s.trials.push(t);
  (SB.s.marks[w.k] = SB.s.marks[w.k] || {})[t.id] = 'here'; fresh = t.id; touched(w.k); SB.changed(); SB.close(); SB.render(); SB.say(name + ' is on the sheet and marked here.');
};
SB.do.droptrial = b => { const w = here(); SB.s.trials = SB.s.trials.filter(t => t.id !== b.dataset.id); delete (SB.s.marks[w.k] || {})[b.dataset.id]; SB.changed(); SB.close(); SB.render(); };
SB.do.sheet = () => {
  const w = here(), s = SB.s, m = s.marks[w.k] || {}, kids = kidsOn(w.p, w.day), n = x => kids.filter(c => m[c.id] === x).length, now = SB.now(), old = s.sheets[w.k];
  if (!old || old.changed) { s.sheets[w.k] = { day: now.day, time: now.time, state: online() ? 'sent' : 'wait' }; SB.news((w.p.coach || 'The coach') + ' sent the list of ' + w.p.name + ': ' + n('here') + ' here, ' + n('late') + ' late, ' + n('away') + ' away', 'office'); SB.changed(); SB.render(); }
  const left = kids.length - n('here') - n('late') - n('away');
  SB.open('The list of ' + w.p.name, html`${left ? html`<p class="warn">${left === 1 ? 'One child is' : left + ' children are'} not marked yet.</p>` : ''}<p>${online() ? 'The Office screen has it now.' : 'No signal: the list waits on this phone and goes to the office when you are back online.'} You can also send it as a message.</p>${SB.message('sheet-text', W.sheet(s, w.p, w.day), '', 'Message to the office')}`);
};
/* When the signal comes back, the lists that waited are marked as sent. */
addEventListener('online', () => { let n = 0; Object.values(SB.s.sheets).forEach(x => { if (x.state === 'wait') { x.state = 'sent'; n++; } }); if (n) { SB.save(); SB.say('The signal is back. The office has your list.'); } if (SB.path()[0] === 'coach') SB.render(); });
addEventListener('offline', () => { if (SB.path()[0] === 'coach') SB.render(); });
SB.views.coach = view;
})();
;