/* core.js */
/* core.js: the rules of SquadBook.
   Days, sessions, ages, places, prices, references, bank lines and files.
   There is no screen code in here, so the same file can be tested on its own. */
(function (root) {
'use strict';
const C = {};

/* ---------- days ----------
   A day is kept as text, "2027-01-06". Sums are done in UTC so that no clock change can move a day. */
const DAY = 864e5;
const two = n => String(n).padStart(2, '0');
const ms = d => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
C.fromMs = m => new Date(m).toISOString().slice(0, 10);
C.addDays = (d, n) => C.fromMs(ms(d) + n * DAY);
C.weekday = d => new Date(ms(d)).getUTCDay();                    // 0 is Sunday
C.isDay = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(ms(s)) && C.fromMs(ms(s)) === s;
C.daysBetween = (a, b) => Math.round((ms(b) - ms(a)) / DAY);
C.clock = () => { const n = new Date(); return { day: n.getFullYear() + '-' + two(n.getMonth() + 1) + '-' + two(n.getDate()), time: two(n.getHours()) + ':' + two(n.getMinutes()) }; };

C.DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
C.MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ZHD = '日一二三四五六';
const num = (d, a, b) => +d.slice(a, b);
C.date = (d, lang) => lang === 'zh' ? num(d, 5, 7) + '月' + num(d, 8, 10) + '日\uff08星期' + ZHD[C.weekday(d)] + '\uff09'
  : C.DAYS[C.weekday(d)] + ' ' + num(d, 8, 10) + ' ' + C.MONTHS[num(d, 5, 7) - 1];
C.dateShort = (d, lang) => lang === 'zh' ? num(d, 5, 7) + '月' + num(d, 8, 10) + '日'
  : C.DAYS[C.weekday(d)].slice(0, 3) + ' ' + num(d, 8, 10) + ' ' + C.MONTHS[num(d, 5, 7) - 1].slice(0, 3);
C.dayMonth = (d, lang) => lang === 'zh' ? num(d, 5, 7) + '月' + num(d, 8, 10) + '日' : num(d, 8, 10) + ' ' + C.MONTHS[num(d, 5, 7) - 1];
C.dayName = (w, lang) => lang === 'zh' ? '星期' + ZHD[w] : C.DAYS[w];
C.time = (t, lang) => {
  if (lang !== 'zh') return t;
  const h = +t.slice(0, 2); return (h < 12 ? '上午' : h === 12 ? '中午' : '下午') + (h > 12 ? h - 12 : h) + t.slice(2);
};

/* Chinese text needs wide punctuation; figures such as 4:00 and HK$1,620 keep the narrow one. */
const CJK = /[\u2e80-\u9fff\uff00-\uffef\u3000-\u303f]/, WIDE = { ',': '\uff0c', ':': '\uff1a', '(': '\uff08', ')': '\uff09', '!': '\uff01', '?': '\uff1f', ';': '\uff1b' };
C.zh = t => { const all = !/[A-Za-z0-9]/.test(t), open = []; return t.replace(/[,:()!?;]/g, (c, i) => { let w = all || CJK.test(t[i - 1] || '') || CJK.test(t[i + 1] || ''); if (c === '(') open.push(w); if (c === ')') { const o = open.pop(); w = o === undefined ? w : o; } return w ? WIDE[c] : c; }); };
/* The name to use in a message: all given names, without the family name at the end. */
C.first = n => { const a = n.trim().split(/\s+/); return CJK.test(n) || a.length < 2 ? n.trim() : a.slice(0, a.length > 2 ? -1 : 1).join(' '); };

/* Hong Kong public holidays. Only the years already announced are here; every date can be changed in Settings. */
C.HOLIDAYS = [
  ['2026-12-25', 'Christmas Day', '聖誕節'], ['2026-12-26', 'First weekday after Christmas', '聖誕節後第一個周日'],
  ['2027-01-01', 'New Year\u2019s Day', '元旦'], ['2027-02-06', 'Lunar New Year\u2019s Day', '農曆年初一'], ['2027-02-07', 'Second day of Lunar New Year', '農曆年初二'],
  ['2027-02-08', 'Third day of Lunar New Year', '農曆年初三'], ['2027-02-09', 'Fourth day of Lunar New Year', '農曆年初四'],
  ['2027-03-26', 'Good Friday', '耶穌受難節'], ['2027-03-27', 'Day after Good Friday', '耶穌受難節翌日'], ['2027-03-29', 'Easter Monday', '復活節星期一'],
  ['2027-04-05', 'Ching Ming Festival', '清明節'], ['2027-05-01', 'Labour Day', '勞動節'], ['2027-05-13', 'Birthday of the Buddha', '佛誕'],
  ['2027-06-09', 'Tuen Ng Festival', '端午節'], ['2027-07-01', 'HKSAR Establishment Day', '香港特別行政區成立紀念日'], ['2027-09-16', 'Day after Mid-Autumn Festival', '中秋節翌日'],
  ['2027-10-01', 'National Day', '國慶日'], ['2027-10-08', 'Chung Yeung Festival', '重陽節'], ['2027-12-25', 'Christmas Day', '聖誕節'], ['2027-12-27', 'First weekday after Christmas', '聖誕節後第一個周日']
];
C.holidays = () => C.HOLIDAYS.map(h => ({ date: h[0], label: h[1], zh: h[2], on: true }));

/* ---------- classes and their sessions ---------- */
C.prog = (s, id) => s.programmes.find(p => p.id === id);
C.key = (pid, day) => pid + '|' + day;
const closedOn = s => new Map(s.closed.filter(c => c.on !== false).map(c => [c.date, c]));
function walk(s, p, skip) {
  const shut = closedOn(s), out = [];
  if (!C.isDay(p.start) || !C.isDay(p.end) || !p.days.length) return out;
  for (let d = p.start, i = 0; d <= p.end && i < 740; d = C.addDays(d, 1), i++)
    if (p.days.includes(C.weekday(d)) && shut.has(d) === skip) out.push(skip ? shut.get(d) : d);
  return out;
}
/* Every day the class runs: its weekday between the two dates, without closed days, plus make-up days. */
C.sessions = (s, p) => { const a = walk(s, p, false); (p.extra || []).forEach(d => { if (!a.includes(d)) a.push(d); }); return a.sort(); };
C.skipped = (s, p) => walk(s, p, true);
C.cancelled = (s, p, d) => s.cancelled[C.key(p.id, d)];
C.running = (s, p) => C.sessions(s, p).filter(d => !C.cancelled(s, p, d));
/* Sessions a child who joins now can still attend. Today counts only while the class has not started. */
C.sessionsLeft = (s, p, now) => C.running(s, p).filter(d => d > now.day || (d === now.day && now.time < p.from));
C.onDay = (s, d) => s.programmes.filter(p => C.sessions(s, p).includes(d)).sort((a, b) => a.from < b.from ? -1 : a.from > b.from ? 1 : 0);
/* The first free class day after the last session: where a cancelled session goes. */
C.makeUpDay = (s, p) => {
  const all = C.sessions(s, p), last = all.length ? all[all.length - 1] : p.end, shut = closedOn(s);
  for (let i = 1; i < 120; i++) { const d = C.addDays(last > p.end ? last : p.end, i); if (p.days.includes(C.weekday(d)) && !shut.has(d)) return d; }
  return null;
};
C.minutes = p => (+p.to.slice(0, 2) * 60 + +p.to.slice(3)) - (+p.from.slice(0, 2) * 60 + +p.from.slice(3));

/* ---------- ages ---------- */
C.ageOn = (dob, day) => { let a = +day.slice(0, 4) - +dob.slice(0, 4); if (day.slice(5) < dob.slice(5)) a--; return a; };
/* The age that counts is the age on the first day of the term or camp. */
C.fits = (p, dob) => { const age = C.ageOn(dob, p.start); return { age, ok: age >= p.ageMin && age <= p.ageMax, why: age < p.ageMin ? 'young' : age > p.ageMax ? 'old' : '' }; };

/* ---------- places and waiting lists ----------
   A place is one child in one class: st is in, wait, offer or out. An offered place is kept free for that family. */
C.placesOf = (s, pid, ...st) => s.places.filter(x => x.prog === pid && st.includes(x.st));
C.waiting = (s, pid) => C.placesOf(s, pid, 'wait').sort((a, b) => a.seq - b.seq);
C.open = (s, p) => Math.max(0, p.places - C.placesOf(s, p.id, 'in', 'offer').length);
C.leftForNew = (s, p) => Math.max(0, C.open(s, p) - C.waiting(s, p.id).length);    // families already waiting go first
C.roster = (s, pid, day) => s.places.filter(x => x.prog === pid && (x.st === 'in' || x.st === 'out' && x.until) && x.from <= day && (!x.until || x.until > day))
  .map(x => C.child(s, x.child)).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name));
C.child = (s, id) => s.children.find(c => c.id === id);
C.family = (s, id) => s.families.find(f => f.id === id);
C.kidsOf = (s, fid) => s.children.filter(c => c.family === fid);

/* ---------- money ---------- counted in cents, so nothing is lost to rounding */
C.cents = hk => Math.round((Number(hk) || 0) * 100);
C.group = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
C.money = c => (c < 0 ? '\u2212' : '') + 'HK$' + C.group(Math.floor(Math.abs(c) / 100)) + (c % 100 ? '.' + two(Math.abs(c) % 100) : '');
C.discount = (gross, pct) => Math.round(gross * pct / 1e4) * 100;                   // to the nearest dollar
/* What a sign-up costs. kids: [{name, dob, picks: [class ids]}]. The first child with a place pays the full price,
   each brother or sister gets the discount. A waiting-list place costs nothing until it is offered and taken. */
C.quote = (s, kids, now) => {
  const used = {}, wait = {}, lines = []; let paying = 0;
  kids.forEach((k, ki) => {
    let mine = false;
    k.picks.forEach(pid => {
      const p = C.prog(s, pid); if (!p) return;
      const free = C.leftForNew(s, p) - (used[pid] || 0) > 0, n = C.sessionsLeft(s, p, now).length, gross = n * C.cents(p.price);
      if (free) { used[pid] = (used[pid] || 0) + 1; mine = true; } else wait[pid] = (wait[pid] || 0) + 1;
      const off = free && paying > 0 ? C.discount(gross, s.academy.sibling) : 0;
      lines.push({ kid: ki, prog: p, st: free ? 'in' : 'wait', number: free ? 0 : C.waiting(s, pid).length + wait[pid], n, gross, off, net: free ? gross - off : 0 });
    });
    if (mine) paying++;
  });
  return { lines, total: lines.reduce((t, l) => t + l.net, 0) };
};
C.due = (s, fid) => { const ids = C.kidsOf(s, fid).map(c => c.id); return s.places.filter(x => ids.includes(x.child)).reduce((t, x) => t + (x.net || 0), 0); };
C.paid = f => f.paid.reduce((t, p) => t + p.amount, 0);
C.payState = (s, f) => {
  const due = C.due(s, f.id), paid = C.paid(f);
  const st = !due && !paid ? 'none' : paid === due ? 'paid' : paid > due ? 'over' : paid > 0 ? 'short' : f.says ? 'says' : 'unpaid';
  return { st, due, paid, rest: due - paid };
};

C.ref = (s, n) => s.academy.prefix + '-' + String(n).padStart(4, '0');

/* ---------- a new sign-up ---------- */
C.nextId = (s, letter) => letter + (s.next = (s.next || 1) + 1);
C.signUp = (s, form, now) => {
  const q = C.quote(s, form.kids, now), fam = {
    id: C.nextId(s, 'f'), ref: C.ref(s, s.nextRef++), parent: form.parent, phone: form.phone, email: form.email, emName: form.emName, emPhone: form.emPhone,
    photo: !!form.photo, medicalOk: !!form.medicalOk, rulesOk: !!form.rulesOk, lang: form.lang || 'en', created: now.day, at: now.time, paid: [], says: null, reminded: null, isNew: true
  };
  s.families.push(fam);
  form.kids.forEach((k, ki) => {
    const c = { id: C.nextId(s, 'c'), family: fam.id, name: k.name, dob: k.dob, medical: k.medical || '' }; s.children.push(c);
    q.lines.filter(l => l.kid === ki).forEach(l => s.places.push({ id: C.nextId(s, 'p'), child: c.id, prog: l.prog.id, st: l.st, from: now.day, until: null, n: l.n, gross: l.st === 'in' ? l.gross : 0, off: l.off, net: l.net, seq: s.seq = (s.seq || 0) + 1 }));
  });
  return { family: fam, quote: q };
};
/* A family on the waiting list takes the place it was offered. */
C.accept = (s, x, now) => {
  const p = C.prog(s, x.prog), fam = C.child(s, x.child).family, n = C.sessionsLeft(s, p, now).length, gross = n * C.cents(p.price);
  const other = s.places.some(y => y !== x && y.st === 'in' && y.child !== x.child && C.child(s, y.child) && C.child(s, y.child).family === fam);
  const off = other ? C.discount(gross, s.academy.sibling) : 0;
  Object.assign(x, { st: 'in', from: now.day, n, gross, off, net: gross - off, offer: null });
};

/* ---------- bank lines ----------
   Reads lines pasted from a bank statement. For each line: is there one of our references, how much came in,
   and is it the right amount for that family? Fixed rules, no guessing without saying so. */
const MON = 'JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC';
const DATES = [/\b20\d\d[-\/.]\d{1,2}[-\/.]\d{1,2}\b/g, /\b\d{1,2}[-\/.]\d{1,2}[-\/.](?:20)?\d\d\b/g, new RegExp('\\b\\d{1,2}[- ]?(?:' + MON + ')[A-Z]*(?:[- ,]*20\\d\\d)?(?![\\d,.])', 'g'),
  new RegExp('\\b(?:' + MON + ')[A-Z]*[- ]\\d{1,2}(?:,? 20\\d\\d)?(?![\\d,.])', 'g'), /20\d\d年\d{1,2}月\d{1,2}日|\d{1,2}月\d{1,2}日/g, /\b\d{1,2}:\d\d(?::\d\d)?\b/g];
const wide = t => t.normalize ? t.normalize('NFKC') : t;
const rx = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function findRef(t, s) {
  const known = new Set(s.families.map(f => f.ref)), pre = rx(s.academy.prefix.toUpperCase()), hits = [];
  // people type TIG0427, tig 0427, TIG-O427 (letter O) or TIG#427, so all of these are read
  const re = new RegExp(pre + '[\\s\\-_.:#\\/\\u2010-\\u2015\\u2212]*([0-9OIL]{1,6})', 'g'); let m;
  while ((m = re.exec(t))) {
    const strict = /^\d+/.exec(m[1]), as = [];
    if (strict) { as.push(strict[0]); if (strict[0].length > 4) as.push(strict[0].slice(0, 4)); }
    as.push(m[1].slice(0, 4).replace(/O/g, '0').replace(/[IL]/g, '1'));
    if (!as.some(a => /\d/.test(a))) continue;
    const refs = as.map(a => C.ref(s, +a)), good = refs.find(r => known.has(r));
    const used = good ? as[refs.indexOf(good)].length : m[1].length;
    hits.push({ ref: good || refs[0], known: !!good, digits: strict ? strict[0].length : 0, from: m.index, to: m.index + m[0].length - m[1].length + used });
  }
  return hits.find(h => h.known) || hits.find(h => h.digits >= 3) || null;
}
/* Every sum of money in the line, in order. A minus sign, brackets or DR mean money going out.
   (Written without look-behind, which older iPhones cannot read.) */
const CUR = '(?:HK\\$|HKD|\\$|港幣)';
function findAmounts(t) {
  let u = t; DATES.forEach(r => { u = u.replace(r, m => ' '.repeat(m.length)); });
  const out = [];
  const take = (re, sure) => { let m; while ((m = re.exec(u))) {
    const digits = m[2], at = m.index + m[0].length - digits.length, n = Math.round(parseFloat(digits.replace(/,/g, '')) * 100); re.lastIndex = at + digits.length;
    if (!isFinite(n) || n === 0 || n > 1e13 || out.some(o => o.at === at)) continue;
    const before = u.slice(0, at), naked = before.replace(new RegExp(CUR + '\\s*$'), ''), after = u.slice(at + digits.length, at + digits.length + 9);
    const minus = x => /(^|[^A-Z0-9])[-\u2212]\s*$|\(\s*$/.test(x);
    out.push({ n, at, sure, out: minus(before) || minus(naked) || /^\s*(?:DR\b|DEBIT\b)|^-(?!\d)/.test(after) });
  } };
  take(new RegExp('(' + CUR + '\\s*-?\\s*)(\\d[\\d,]*(?:\\.\\d{1,2})?)', 'g'), 3);
  take(/(^|[^\d.A-Z])(\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|\d+\.\d{2})(?![\d.])/g, 2);
  if (!out.length) take(/(^|[^\dA-Z.\-])(\d{2,6})(?![\dA-Z.\-])/g, 1);
  return out.sort((a, b) => a.at - b.at);
}
const lineKey = t => wide(t).toUpperCase().replace(/[\s,;|"']+/g, ' ').trim();
C.readBank = (s, text) => {
  const fams = s.families.map(f => Object.assign({ f }, C.payState(s, f))), byRef = new Map(fams.map(x => [x.f.ref, x])), got = {}, seenHere = new Set(), rows = [];
  text.split(/\r?\n/).map(t => t.trim()).filter(Boolean).slice(0, 2000).forEach((raw, i) => {
    const t = wide(raw).toUpperCase(), key = lineKey(raw), row = { i, raw, key, st: 'skip', amount: 0 }; rows.push(row);
    const hit = findRef(t, s), rest = hit ? t.slice(0, hit.from) + ' '.repeat(hit.to - hit.from) + t.slice(hit.to) : t, sums = findAmounts(rest);
    if (!sums.length) { row.ref = hit && hit.ref; return; }
    const x = hit && byRef.get(hit.ref), open = x ? x.rest - (got[x.f.id] || 0) : 0;
    const near = sums[0].sure === 1 && x ? sums.slice().sort((a, b) => Math.abs(a.n - open) - Math.abs(b.n - open))[0] : null;   // bare numbers: the nearest one
    const best = x && sums.find(a => a.n === open) || sums.find(a => a.sure === 3) || near || sums[0];
    row.amount = best.n;
    if (best.out || /\b(WITHDRAWAL|DEBIT)\b/.test(rest)) { row.st = 'out'; return; }
    if (s.seen.includes(key) || seenHere.has(key)) { row.st = 'seen'; row.ref = hit && hit.ref; return; }
    seenHere.add(key);
    if (hit) {
      row.ref = hit.ref;
      if (!x) { row.st = 'stranger'; return; }
      row.family = x.f.id; got[x.f.id] = (got[x.f.id] || 0) + best.n;
      row.st = open <= 0 ? 'twice' : best.n === open ? 'match' : best.n < open ? 'short' : 'over'; row.diff = Math.abs(open - best.n); return;
    }
    // no reference: the same last 4 digits, or the same amount and the same name, or simply the only family with that amount
    const wait = fams.filter(y => y.rest > 0 && !got[y.f.id]), same = wait.filter(y => y.rest === best.n), words = new Set(rest.split(/[^A-Z\u00C0-\u024F\u3400-\u9FFF]+/).filter(w => w.length > 1));
    const named = y => [y.f.parent].concat(C.kidsOf(s, y.f.id).map(c => c.name)).some(n => { const last = wide(n).toUpperCase().split(/\s+/).pop(); return last.length > 1 && words.has(last); });
    const plain = rest.replace(/\d[\d,]*\.\d{1,2}/g, ' '), digits = y => !!y.f.says && new RegExp(y.f.says.last4 + '(?!\\d)').test(plain);
    const bare = sums[0].sure === 1, pick = same.find(digits) || (bare ? null : wait.find(digits)) || same.filter(named)[0] || (same.length === 1 && !bare ? same[0] : null);
    if (!pick && bare) { row.amount = 0; return; }                    // page numbers and account numbers are not money
    if (pick) { row.st = 'guess'; row.family = pick.f.id; row.ref = pick.f.ref; row.diff = pick.rest - best.n; row.why = { digits: digits(pick), amount: pick.rest === best.n, name: named(pick) }; got[pick.f.id] = best.n; }
    else row.st = 'none';
  });
  // a payment sent in two parts is right if the parts add up
  rows.filter(r => r.st === 'match').forEach(r => rows.filter(q => q.family === r.family && q.st === 'short').forEach(q => { q.st = r.st = 'part'; }));
  return rows;
};
C.recordPayment = (s, row, day) => {
  const f = C.family(s, row.family); if (!f) return;
  f.paid.push({ amount: row.amount, day, how: 'bank' }); if (row.key) s.seen.push(row.key);
  if (C.payState(s, f).rest <= 0) f.says = null;
};

/* ---------- phones ---------- */
C.phone = t => { const d = wide(t || '').replace(/[^\d+]/g, '').replace(/(?!^)\+/g, ''); return !d ? '' : d[0] === '+' ? d : d.length === 8 ? '+852' + d : d.slice(0, 3) === '852' && d.length === 11 ? '+' + d : d.slice(0, 2) === '00' ? '+' + d.slice(2) : d; };
C.phoneOk = t => { const n = C.phone(t).replace('+', '').length; return n >= 8 && n <= 15; };
C.phoneShow = t => { const p = C.phone(t); return /^\+852\d{8}$/.test(p) ? '+852 ' + p.slice(4, 8) + ' ' + p.slice(8) : t.trim(); };
C.fakePhone = t => /^\+852 ?0000/.test(C.phoneShow(t));
C.whatsapp = (phone, text) => 'https://wa.me/' + (phone && !C.fakePhone(phone) && C.phoneOk(phone) ? C.phone(phone).replace('+', '') : '') + '?text=' + encodeURIComponent(text);

/* ---------- files ---------- */
/* CSV: quotes doubled, a mark at the start so that spreadsheets read accents and Chinese, and no cell can start a formula. */
C.csvCell = v => { let t = v == null ? '' : String(v); if (/^[=@\t\r]/.test(t) || /^[+\-](?![\d ().-]*$)/.test(t)) t = "'" + t; return /[",\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
C.csv = rows => '\uFEFF' + rows.map(r => r.map(C.csvCell).join(',')).join('\r\n') + '\r\n';
const STATE = { none: 'Nothing to pay', paid: 'Paid', over: 'Paid too much', short: 'Paid too little', says: 'Says paid, not checked', unpaid: 'Not paid' }, PL = { in: 'Has a place', wait: 'Waiting', offer: 'Place offered', out: 'Left' };
C.STATE = STATE;
const dollars = c => (c / 100).toFixed(c % 100 ? 2 : 0);
C.tally = (s, childId, pid) => { const n = { here: 0, late: 0, away: 0 }; Object.keys(s.marks).forEach(k => { if (k.split('|')[0] === pid && s.marks[k][childId]) n[s.marks[k][childId]]++; }); return n; };
C.exportChildren = s => {
  const rows = [['Reference', 'Child', 'Date of birth', 'Age on first day', 'Class', 'Days', 'Time', 'Place', 'Waiting number', 'Sessions', 'Full price HK$', 'Discount HK$', 'To pay HK$', 'Family total HK$', 'Family paid HK$', 'Payment', 'Last 4 digits', 'Parent', 'Phone', 'Email', 'Emergency contact', 'Emergency phone', 'Medical note', 'Photos allowed', 'Signed up on', 'Here', 'Late', 'Away']];
  s.families.forEach(f => { const m = C.payState(s, f); C.kidsOf(s, f.id).forEach(c => s.places.filter(x => x.child === c.id).forEach(x => {
    const p = C.prog(s, x.prog), t = C.tally(s, c.id, x.prog); if (!p) return;
    rows.push([f.ref, c.name, c.dob, c.dob ? C.ageOn(c.dob, p.start) : '', p.name, p.days.map(d => C.DAYS[d].slice(0, 3)).join(' '), p.from + '-' + p.to, PL[x.st], x.st === 'wait' ? C.waiting(s, p.id).indexOf(x) + 1 : '', x.n, dollars(x.gross), dollars(x.off), dollars(x.net), dollars(m.due), dollars(m.paid), STATE[m.st], f.says ? f.says.last4 : '', f.parent, C.phoneShow(f.phone), f.email, f.emName, C.phoneShow(f.emPhone), c.medical, f.photo ? 'Yes' : 'No', f.created, t.here, t.late, t.away]);
  })); });
  return C.csv(rows);
};
C.exportAttendance = s => {
  const rows = [['Class', 'Date', 'Time', 'Child', 'Mark', 'Trial child', 'List sent to office', 'Cancelled']], W = { here: 'Here', late: 'Late', away: 'Away' };
  s.programmes.forEach(p => C.sessions(s, p).forEach(d => {
    const k = C.key(p.id, d), m = s.marks[k] || {}, sent = s.sheets[k], off = s.cancelled[k];
    if (off) { rows.push([p.name, d, p.from, '', '', '', '', off.label || 'Yes']); return; }
    C.roster(s, p.id, d).forEach(c => { if (m[c.id]) rows.push([p.name, d, p.from, c.name, W[m[c.id]], '', sent ? sent.day + ' ' + sent.time : '', '']); });
    s.trials.filter(t => t.key === k).forEach(t => rows.push([p.name, d, p.from, t.name, W[m[t.id]] || '', 'Yes', sent ? sent.day + ' ' + sent.time : '', '']));
  }));
  return C.csv(rows);
};
/* Calendar file. Hong Kong has no summer time, so 16:00 there is always 08:00 UTC. */
const utc = (d, t) => new Date(ms(d) + (+t.slice(0, 2) * 60 + +t.slice(3) - 480) * 6e4).toISOString().replace(/[-:]|\.\d{3}/g, '');
const icsText = t => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const bytes = ch => { const c = ch.codePointAt(0); return c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4; };
const fold = l => { let out = '', n = 0; for (const ch of l) { const b = bytes(ch); if (n + b > 73) { out += '\r\n '; n = 1; } out += ch; n += b; } return out; };
C.ics = (events, name) => {
  const now = new Date().toISOString().replace(/[-:]|\.\d{3}/g, ''), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SquadBook//Sessions//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + icsText(name)];
  events.forEach(e => L.push('BEGIN:VEVENT', 'UID:' + e.uid + '@squadbook', 'DTSTAMP:' + now, 'DTSTART:' + utc(e.day, e.from), 'DTEND:' + utc(e.day, e.to), 'SUMMARY:' + icsText(e.title), 'LOCATION:' + icsText(e.where || ''), 'DESCRIPTION:' + icsText(e.note || ''), 'END:VEVENT'));
  return L.concat('END:VCALENDAR').map(fold).join('\r\n') + '\r\n';
};
/* Every coming session of a family, one event for each child and day. */
C.familyEvents = (s, f, now, lang) => {
  const out = []; C.kidsOf(s, f.id).forEach(c => s.places.filter(x => x.child === c.id && x.st === 'in').forEach(x => { const p = C.prog(s, x.prog); if (p) C.sessionsLeft(s, p, now).forEach(d =>
    out.push({ uid: f.ref.toLowerCase() + '-' + c.id + '-' + p.id + '-' + d, day: d, from: p.from, to: p.to, title: (lang === 'zh' && p.zh || p.name) + ': ' + c.name, where: p.where, note: s.academy.name + (p.coach ? ', ' + p.coach : '') + '. ' + f.ref })); }));
  return out.sort((a, b) => a.day + a.from < b.day + b.from ? -1 : 1);
};

root.CORE = C;
if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* data.js */
/* data.js: the sample season.
   "Tin Tiger Sports Academy" and every child, parent, phone number and payment below are invented.
   The dates are worked out from today, so the sample always has sessions today, some weeks behind it and some ahead. */
(function (root) {
'use strict';
const C = root.CORE, D = {};

// id, sport, name, Chinese name, ages, days after today, start on weekdays, start at weekends, minutes, places, HK$ a session, where, coach
const CLASSES = [
  ['fu8', 'football', 'Football U8', '足球 U8 班', 6, 7, 0, '16:00', '09:00', 60, 12, 180, 'Pitch 2', 'Coach Wren'],
  ['sw1', 'swimming', 'Learn to swim 1', '游泳初班', 4, 6, 0, '16:30', '09:30', 45, 8, 200, 'Training pool', 'Coach Skye'],
  ['fu10', 'football', 'Football U10', '足球 U10 班', 8, 9, 0, '17:00', '10:00', 90, 12, 220, 'Pitch 2', 'Coach Wren'],
  ['cl', 'climbing', 'First climbs', '兒童攀石班', 7, 11, 1, '16:15', '10:30', 75, 10, 240, 'Climbing wall', 'Coach Rowan'],
  ['te', 'tennis', 'Mini tennis', '幼兒網球班', 5, 7, 2, '15:45', '09:15', 45, 8, 190, 'Court 3', 'Coach Marlow'],
  ['sw2', 'swimming', 'Stroke school', '游泳進階班', 7, 10, 3, '17:15', '11:00', 60, 8, 210, 'Training pool', 'Coach Skye'],
  ['gy', 'gymnastics', 'Gym and tumble', '幼兒體操班', 4, 6, 4, '15:30', '10:15', 45, 10, 160, 'Main hall', 'Coach Tully']
];

const NOTES = {
  asthma: 'Asthma. Blue inhaler in the front pocket of her bag. She may stop and rest when she wants.',
  nuts: 'Allergic to peanuts. Adrenaline pen in the side pocket of his bag.',
  plugs: 'Must wear ear plugs in the water.',
  hearing: 'Hearing aid on the left side. Stand on his right when you talk to him.',
  wrist: 'Left wrist was broken last autumn. No hanging on one arm.'
};

// family, parent, emergency contact, how it stands with the money, days ago, children: name, age, classes (* is a waiting list), note
const FAMILIES = [
  'Otter|Rosa|Aunt Mabel|paid|38|Ada,7,fu8 camp|Leo,9,fu10 camp',
  'Cedar|Lena|Uncle Piet|paid|37|Noah,9,fu10 camp|Luna,5,sw1 camp,plugs',
  'Banyan|Samir|Grandma Odile|paid|36|Theo,6,fu8 gy|Maya,8,fu10',
  'Kapok|Wai|Aunt June|paid|36|Mei,7,fu8 camp,asthma',
  'Coral|Mina|Uncle Bram|paid|35|Aya,10,cl',
  'Skylark|Aiko|Grandpa Ned|paid|35|Yuna,8,fu10 sw2',
  'Heron|Dana|Aunt Fay|unpaid|34|Kai,7,fu8 sw2|Pip,4,sw1 gy',
  'Marsh|Greta|Uncle Olaf|paid|34|Otto,5,sw1 te',
  'Pangolin|Vera|Grandma Bo|paid|33|Zoë,8,fu10 sw2',
  'Driftwood|Joss|Aunt Hope|paid|33|Max,11,cl camp',
  'Plover|Marc|Uncle Sid|paid|32|Jonah,7,fu8 cl',
  'Seahorse|Ian|Grandma Pearl|paid|31|Finn,9,sw2',
  'Reef|Nina|Uncle Jules|paid|31|Arjun,9,fu10 camp',
  'Magpie|Ellen|Aunt Tilda|paid|30|Tess,9,fu10 cl',
  'Egret|Kit|Grandpa Lok|short|30|Lok Yan,7,fu8',
  'Clover|Ana|Aunt Rae|paid|29|Nell,5,gy camp',
  'Tamarind|Ho|Uncle Fred|paid|29|Hei,9,fu10,hearing',
  'Camphor|Ren|Grandma Suki|paid|28|Hana,6,fu8',
  'Pebble|Kei|Aunt Dot|paid|28|Jun,10,sw2 camp',
  'Longan|Bea|Uncle Gil|paid|27|Oscar,7,fu8 camp,nuts',
  'Dune|Omar|Aunt Leila|unpaid|27|Kira,9,cl,wrist',
  'Cicada|Rita|Grandpa Abe|paid|26|Lucas,8,fu10',
  'Peony|Lin|Aunt Cora|paid|26|Gwen,6,te camp',
  'Civet|Petra|Uncle Ray|paid|25|Ivo,8,fu10',
  'Maple|Dev|Grandma Asha|paid|25|Ravi,10,cl',
  'Kingfisher|Louis|Aunt Nel|paid|24|Bea,6,sw1',
  'Thistle|Sofia|Uncle Hal|paid|24|Nia,7,cl',
  'Acorn|Miles|Grandpa Joe|paid|23|Milo,4,gy',
  'Fernleaf|Anita|Aunt Kavi|paid|23|Priya,7,fu8',
  'Sandpiper|Paul|Uncle Benno|unpaid|22|Chloé,8,fu10',
  'Goldfinch|Hanna|Grandma Tove|paid|22|Elsa,7,sw2',
  'Dragonfly|Erik|Aunt Sanne|paid|21|Ida,5,gy',
  'Lantern|Iris|Uncle Pau|paid|20|Sol,8,cl',
  'Juniper|Alex|Aunt Win|wait|16|Remy,8,fu10*',
  'Gecko|Tom|Uncle Ash|unpaid|15|Felix,6,fu8 te',
  'Bramble|Dan|Grandma Ivy|wait|14|Lily,8,cl*',
  'Basil|Marta|Uncle Enzo|unpaid|13|Dario,7,te',
  'Willow|Farah|Aunt Noor|wait|12|Sana,9,fu10*',
  'Poppy|Shan|Grandpa Win|unpaid|11|Wen,6,gy',
  'Bluebell|Moira|Uncle Rob|wait|9|Hugo,10,cl*',
  'Pomelo|Claire|Grandma Lise|says:2296|6|Inès,6,fu8',
  'Kite|Jan|Aunt Tess|says:7310|5|Emil,9,fu10 cl',
  'Harbour|Yan|Uncle Chi|says:5548|4|Tao,5,sw1',
  'Lagoon|Naomi|Aunt Zuri|says:9013|3|Amara,8,sw2',
  'Mangrove|Olga|Uncle Leif|paid|3|Vera,11,camp'
];

/* The next holiday camp after a given day: before Easter, in July, in October or before Christmas. */
function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = (h + l - 7 * m + 114) % 31 + 1;
  return y + '-' + String(mo).padStart(2, '0') + '-' + String(da).padStart(2, '0');
}
const mondayOn = d => C.addDays(d, -((C.weekday(d) + 6) % 7));
function nextCamp(day) {
  const list = [], y = +day.slice(0, 4);
  [y, y + 1].forEach(x => list.push(
    [C.addDays(easter(x), -6), 4, 'Easter sports camp', '復活節綜合運動營'], [mondayOn(x + '-07-14'), 5, 'Summer sports camp', '暑期綜合運動營'],
    [mondayOn(x + '-10-21'), 5, 'October sports camp', '秋季綜合運動營'], [mondayOn(x + '-12-20'), 4, 'Christmas sports camp', '聖誕綜合運動營']));
  return list.filter(c => c[0] >= C.addDays(day, 12)).sort((a, b) => a[0] < b[0] ? -1 : 1)[0];
}
D.nextCamp = nextCamp;

/* A small repeatable dice, so that the sample is the same for everyone on the same day. */
function dice(seed) { let a = seed; return () => { a = (a * 1664525 + 1013904223) % 4294967296; return a / 4294967296; }; }

const addMin = (t, n) => { const m = +t.slice(0, 2) * 60 + +t.slice(3) + n; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };

D.blank = () => ({
  v: 1, sample: false, made: C.clock().day, next: 1, seq: 0, nextRef: 1,
  academy: { name: '', zh: '', prefix: 'SQB', fps: '', bank: '', account: '', payee: '', phone: '', sibling: 10, rules: D.RULES.slice() },
  programmes: [], closed: C.holidays(), families: [], children: [], places: [], marks: {}, trials: [], sheets: {}, cancelled: {}, seen: [], news: []
});
D.RULES = [
  'Arrive 10 minutes early, with water and the right shoes.',
  'A child who is ill stays at home. Tell us before the session.',
  'Only the parent or a person named by the parent may collect the child.',
  'If we cancel a session, we give a make-up date.'
];

D.sample = day => {
  const s = D.blank(), T = day || C.clock().day, w0 = C.weekday(T), r = dice(20270104), start = mondayOn(C.addDays(T, -21)), end = C.addDays(start, 12 * 7 - 1);
  s.sample = true; s.made = T; s.nextRef = 383;
  s.academy = { name: 'Tin Tiger Sports Academy', zh: '鐵皮虎體育學院', prefix: 'TIG', fps: '000 0000', bank: 'Sample Bank', account: '000-000000-000', payee: 'Tin Tiger Sports Academy', phone: '+852 0000 0000', sibling: 10, rules: D.RULES.slice() };
  s.closed.forEach(c => { if (c.date === T) c.on = false; });                 // the sample must have sessions today, even on a holiday
  CLASSES.forEach(c => {
    const w = (w0 + c[6]) % 7, from = w === 0 || w === 6 ? c[8] : c[7];
    s.programmes.push({ id: c[0], kind: 'class', sport: c[1], name: c[2], zh: c[3], ageMin: c[4], ageMax: c[5], days: [w], start, end, from, to: addMin(from, c[9]), places: c[10], price: c[11], where: c[12], coach: c[13], extra: [] });
  });
  const camp = nextCamp(T);
  s.programmes.push({ id: 'camp', kind: 'camp', sport: 'mixed', name: camp[2], zh: camp[3], ageMin: 5, ageMax: 11, days: [1, 2, 3, 4, 5], start: camp[0], end: C.addDays(camp[0], camp[1] - 1), from: '09:00', to: '15:00', places: 24, price: 480, where: 'Pitch 2 and pool', coach: 'Coach Marlow', extra: [] });

  FAMILIES.forEach((line, i) => {
    const [name, parent, em, money, ago, ...kids] = line.split('|'), made = C.addDays(T, -ago), no = String(i + 11).padStart(4, '0');
    const f = { id: 'f' + (i + 1), ref: C.ref(s, s.nextRef++), parent: parent + ' ' + name, phone: '+852 0000 ' + no, email: parent.toLowerCase() + '@example.com', emName: em, emPhone: '+852 0000 9' + no.slice(1), photo: i % 4 !== 1, medicalOk: true, rulesOk: true, lang: 'en', created: made, at: '19:' + String(10 + i).padStart(2, '0'), paid: [], says: null, reminded: null };
    s.families.push(f);
    let paying = 0;
    kids.forEach((k, ki) => {
      const [first, age, picks, note] = k.split(','), c = { id: 'c' + (i + 1) + (ki ? 'b' : 'a'), family: f.id, name: first + ' ' + name, dob: '', medical: note ? NOTES[note] : '' };
      const firstDay = picks === 'camp' ? camp[0] : start, born = C.addDays((+firstDay.slice(0, 4) - +age) + firstDay.slice(4).replace('02-29', '02-28'), -(25 + Math.floor(r() * 300))); c.dob = born;
      // a child must fit all of its groups, also on the first day of the camp some months later
      s.children.push(c); let mine = false;
      picks.split(' ').forEach(x => {
        const wait = x.endsWith('*'), p = C.prog(s, x.replace('*', '')), from = made > start ? made : start, n = C.sessions(s, p).filter(d => d >= from).length;
        const gross = wait ? 0 : n * C.cents(p.price), off = paying ? C.discount(gross, s.academy.sibling) : 0; if (!wait) mine = true;
        s.places.push({ id: 'p' + (s.places.length + 1), child: c.id, prog: p.id, st: wait ? 'wait' : 'in', from, until: null, n, gross, off, net: gross - off, seq: ++s.seq });
      });
      if (mine) paying++;
    });
    const due = C.due(s, f.id);
    if (money === 'paid') f.paid.push({ amount: due, day: C.addDays(made, 2 > ago ? 0 : 1), how: 'bank' });
    if (money === 'short') f.paid.push({ amount: due - 20000, day: C.addDays(made, 2), how: 'bank' });
    if (money.startsWith('says')) f.says = { last4: money.slice(5), day: C.addDays(T, -1), time: '18:' + (20 + i) };
  });
  s.next = 500;

  // the team sheets of the weeks before today
  s.programmes.forEach(p => C.sessions(s, p).filter(d => d < T).forEach(d => {
    const k = C.key(p.id, d), m = s.marks[k] = {}, kids = C.roster(s, p.id, d); if (!kids.length) { delete s.marks[k]; return; }
    kids.forEach(c => { const x = r(); m[c.id] = x < .85 ? 'here' : x < .92 ? 'late' : 'away'; });
    s.sheets[k] = { day: d, time: addMin(p.to, 4), state: 'sent' };
  }));
  return s;
};

/* Lines as they look when you copy them from a bank statement. One is short, one has no reference, one has a typing mistake,
   one is money going out and one has nothing to do with the academy. Families who pressed "I have paid" are in it too. */
D.bankLines = s => {
  const T = C.clock().day, day = n => { const d = C.addDays(T, -n); return d.slice(8) + ' ' + C.MONTHS[+d.slice(5, 7) - 1].slice(0, 3); }, out = [];
  const amount = c => C.group(Math.floor(c / 100)) + '.' + String(c % 100).padStart(2, '0'), up = t => t.toUpperCase();
  const by = n => s.families.find(f => f.parent.endsWith(' ' + n)), rest = f => C.payState(s, f).rest, put = (n, what, c) => out.push(day(n) + '  ' + what + '  ' + c);
  let f;
  if ((f = by('Pomelo')) && rest(f) > 0) put(2, 'FPS IN  ' + f.ref + '  C POMELO', amount(rest(f)));
  if ((f = by('Kite')) && rest(f) > 20000) put(2, 'FPS IN  ' + f.ref.replace('-', ' ').toLowerCase() + '  J KITE', amount(rest(f) - 20000));
  put(2, 'CARD  FLOODLIGHT REPAIRS', '-1,250.00');
  if ((f = by('Harbour')) && rest(f) > 0) put(1, 'TRANSFER  Y HARBOUR  N00' + '70005548', amount(rest(f)));
  if ((f = by('Dune')) && rest(f) > 0) put(1, 'FPS IN  ' + f.ref.replace('-0', 'O') + '  O DUNE', amount(rest(f)));
  if ((f = by('Lagoon')) && rest(f) > 0) put(1, 'FPS IN  ' + f.ref + '  N LAGOON', amount(rest(f)));
  put(0, 'CASH DEPOSIT  MACHINE 12', '500.00');
  s.families.filter(x => x.isNew && x.says && rest(x) > 0).forEach(x => put(0, 'FPS IN  ' + x.ref + '  ' + up(x.parent).slice(0, 18), amount(rest(x))));
  return out.join('\n');
};

root.DATA = D;
if (typeof module !== 'undefined') module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* words.js */
/* words.js: the messages SquadBook writes for you, in English and in Traditional Chinese. */
window.WORDS = (function () {
'use strict';
const C = window.CORE, W = {};
const nm = (p, zh) => zh && p.zh || p.name, first = C.first;
const and = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const who = s => s.academy.name || 'your academy';
const how = (s, zh) => { const a = s.academy, bank = [a.bank, a.account].filter(Boolean).join(' '); return zh ? [a.fps && '轉數快(識別碼 ' + a.fps + ')', bank && '銀行轉帳(' + bank + ')'].filter(Boolean).join('或') : [a.fps && 'FPS to ' + a.fps, bank && 'bank transfer to ' + bank].filter(Boolean).join(' or '); };

/* A friendly reminder. What it says depends on where the payment stands. */
W.remind = (s, f, zh) => {
  const m = C.payState(s, f), hi = first(f.parent), sum = C.money(m.rest), way = how(s, zh);
  const items = C.kidsOf(s, f.id).map(c => [c, s.places.filter(x => x.child === c.id && x.net > 0).map(x => C.prog(s, x.prog)).filter(Boolean)]).filter(x => x[1].length);
  const what = zh ? items.map(([c, ps]) => first(c.name) + '(' + ps.map(p => nm(p, 1)).join('、') + ')').join('及') : and(items.map(([c, ps]) => first(c.name) + ' (' + and(ps.map(p => p.name)) + ')'));
  if (m.st === 'short') return zh ? hi + ' 您好:多謝付款。我們已收到 ' + C.money(m.paid) + ',而 ' + f.ref + ' 的總額為 ' + C.money(m.due) + ',尚欠 ' + sum + '。煩請補回差額,並在備註填上 ' + f.ref + '。謝謝!\n' + who(s)
    : 'Hello ' + hi + ', thank you for your payment. We received ' + C.money(m.paid) + ' for ' + f.ref + '. The total is ' + C.money(m.due) + ', so ' + sum + ' is still missing. Could you send the rest with the same reference? Thank you!\n' + who(s);
  if (m.st === 'says') return zh ? hi + ' 您好:多謝通知已繳付 ' + sum + '(交易編號尾 4 位:' + f.says.last4 + ')。我們暫時未能在銀行戶口找到此筆款項,可否傳來轉帳截圖?參考編號:' + f.ref + '。謝謝!\n' + who(s)
    : 'Hello ' + hi + ', thank you for telling us you sent ' + sum + ' (transfer ending ' + f.says.last4 + '). We cannot find it in the bank yet. Could you send us a picture of the transfer? Your reference is ' + f.ref + '. Thank you!\n' + who(s);
  return zh ? hi + ' 您好:溫馨提示,我們尚未收到 ' + what + ' 的費用,共 ' + sum + '。' + (way ? '請以' + way + '付款,' : '付款時請') + (way ? '並在備註填上參考編號 ' : '在備註填上參考編號 ') + f.ref + '。如已付款,請回覆交易編號的最後 4 位數字。謝謝!\n' + who(s)
    : 'Hello ' + hi + ', a friendly reminder: we have not received the payment for ' + what + ' yet. It is ' + sum + '. ' + (way ? 'You can pay by ' + way + '. ' : '') + 'Please write ' + f.ref + ' in the message. If you have already paid, just send us the last 4 digits of the transfer. Thank you!\n' + who(s);
};
W.offer = (s, x, now, zh) => {
  const p = C.prog(s, x.prog), c = C.child(s, x.child), f = C.family(s, c.family), n = C.sessionsLeft(s, p, now).length, price = C.money(n * C.cents(p.price)), day = p.kind === 'camp' ? '' : zh ? '逢' + p.days.map(d => C.dayName(d, 'zh')).join('、') : p.days.map(d => C.DAYS[d] + 's').join(' and ') + ', ';
  return zh ? first(f.parent) + ' 您好:' + nm(p, 1) + '(' + day + C.time(p.from, 'zh') + '至' + C.time(p.to, 'zh') + ')現有名額,可讓 ' + first(c.name) + ' 加入!名額保留至' + C.date(x.offer.by, 'zh') + '下午6:00。餘下 ' + n + ' 堂,費用 ' + price + '。請回覆「要」或「不要」。參考編號:' + f.ref + '。謝謝!\n' + who(s)
    : 'Good news, ' + first(f.parent) + '! A place is free in ' + p.name + ' (' + day + p.from + ' to ' + p.to + ') for ' + first(c.name) + '. We keep it for you until ' + C.date(x.offer.by) + ', 18:00. The price for the ' + n + ' sessions left is ' + price + '. Please answer YES or NO. Your reference is ' + f.ref + '. Thank you!\n' + who(s);
};
W.REASONS = [
  ['red', 'Red rainstorm signal', 'The Red Rainstorm Warning Signal is in force.', '紅色暴雨警告信號現正生效'],
  ['black', 'Black rainstorm signal', 'The Black Rainstorm Warning Signal is in force.', '黑色暴雨警告信號現正生效'],
  ['t8', 'Typhoon signal No. 8', 'Tropical Cyclone Warning Signal No. 8 is in force.', '八號熱帶氣旋警告信號現正生效'],
  ['storm', 'Thunderstorm', 'The Thunderstorm Warning is in force.', '雷暴警告現正生效'],
  ['shut', 'Venue closed', 'The venue is closed today.', '場地今日關閉']
];
/* list: [{p, makeup}] */
W.rain = (s, day, list, reason, zh) => {
  const r = W.REASONS.find(x => x[0] === reason) || W.REASONS[0], up = list.filter(l => l.makeup);
  return zh ? who(s) + (s.academy.zh ? ' ' + s.academy.zh : '') + '\n\n各位家長:' + r[3] + ',今日' + C.date(day, 'zh') + '以下課堂取消:\n' + list.map(l => '・' + nm(l.p, 1) + ' ' + C.time(l.p.from, 'zh')).join('\n') +
      (up.length ? '\n\n補課日期(時間及地點不變):\n' + up.map(l => '・' + nm(l.p, 1) + ' ' + C.date(l.makeup, 'zh')).join('\n') : '\n\n補課安排將另行通知。') + '\n\n請通知負責接送的家人。不便之處,敬請見諒。'
    : who(s) + '\n\nDear parents,\n' + r[2] + ' These sessions are cancelled today, ' + C.date(day) + ':\n' + list.map(l => '- ' + l.p.name + ', ' + l.p.from).join('\n') +
      (up.length ? '\n\nMake-up sessions, same time and place:\n' + up.map(l => '- ' + l.p.name + ', ' + C.date(l.makeup)).join('\n') : '\n\nWe will write to you about a make-up date.') + '\n\nPlease tell the person who brings your child. We are sorry for the change.';
};
W.sheet = (s, p, day) => {
  const m = s.marks[C.key(p.id, day)] || {}, all = C.roster(s, p.id, day).concat(s.trials.filter(t => t.key === C.key(p.id, day)).map(t => ({ id: t.id, name: t.name + ' (trial)' }))), by = k => all.filter(c => m[c.id] === k).map(c => c.name), none = all.filter(c => !m[c.id]).map(c => c.name);
  return p.name + ', ' + C.date(day) + ', ' + p.from + (p.coach ? ', ' + p.coach : '') + '\nHere (' + by('here').length + '): ' + (by('here').join(', ') || 'nobody') + '\nLate (' + by('late').length + '): ' + (by('late').join(', ') || 'nobody') + '\nAway (' + by('away').length + '): ' + (by('away').join(', ') || 'nobody') + (none.length ? '\nNot marked (' + none.length + '): ' + none.join(', ') : '');
};
W.trial = (s, t, zh) => { const p = C.prog(s, t.key.split('|')[0]); return zh ? '您好!多謝 ' + first(t.name) + ' 今日參加 ' + nm(p, 1) + ' 的試堂。如希望繼續上課,請回覆此訊息,我們會傳上報名連結。謝謝!\n' + who(s) : 'Hello! Thank you for bringing ' + first(t.name) + ' to the trial session of ' + p.name + '. If you would like to continue, answer this message and we will send you the sign-up page. Thank you!\n' + who(s); };
/* Every Chinese message gets wide punctuation. */
[['remind', 2], ['offer', 3], ['rain', 4], ['trial', 2]].forEach(([k, at]) => { const f = W[k]; W[k] = (...a) => a[at] ? C.zh(f(...a)) : f(...a); });
return W;
})();
;
/* ui.js */
/* ui.js: the small tools every screen uses. Safe HTML, saving in this browser, moving between screens, panels, copying and downloads. */
window.SB = (function () {
'use strict';
const C = window.CORE, D = window.DATA, KEY = 'squadbook.1', SB = { views: {}, do: {}, on: {}, ui: { lang: 'en', age: '', day: '', filter: 'all' }, s: null, tour: null };

/* html`...` makes every value safe by itself. Only text that was made by html`...` or raw() goes in as HTML. */
class Safe { constructor(t) { this.t = t; } toString() { return this.t; } }
const esc = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const put = v => v instanceof Safe ? v.t : Array.isArray(v) ? v.map(put).join('') : v == null || v === false || v === true ? '' : esc(v);
SB.html = (p, ...v) => new Safe(p.reduce((o, x, i) => o + (typeof v[i - 1] === 'boolean' && o.endsWith('="') ? v[i - 1] : put(v[i - 1])) + x));   // aria-pressed="${true}" keeps its word
SB.raw = t => new Safe(t);
const html = SB.html, $ = SB.$ = (q, r) => (r || document).querySelector(q);

/* ---------- saving ---------- everything stays in this browser */
SB.now = () => C.clock();
SB.save = () => { if (SB.tour) return; try { localStorage.setItem(KEY, JSON.stringify(SB.s)); } catch (e) { SB.noSave = true; } };
SB.load = () => {
  let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
  const good = s && s.v === 1 && Array.isArray(s.programmes) && Array.isArray(s.families) && s.academy;
  // an untouched sample from another day is made again, so that it always has sessions today
  if (!good || (s.sample && s.made !== C.clock().day && !s.touched)) s = D.sample();
  SB.s = s;
};
SB.forget = () => { try { localStorage.removeItem(KEY); } catch (e) { /* nothing was kept */ } SB.s = D.sample(); SB.ui.draft = null; };
SB.changed = () => { SB.s.touched = true; SB.save(); };
SB.news = (text, to) => { SB.s.news.unshift({ time: SB.now().time, text, to }); SB.s.news.length = Math.min(SB.s.news.length, 6); };

/* ---------- moving between screens ---------- */
SB.path = () => (location.hash.slice(1) || 'parent').split('/').map(decodeURIComponent);
SB.go = h => { if (SB.tour) { SB.route = h.split('/'); SB.render(true); return; } if (location.hash === '#' + h) SB.render(true); else location.hash = h; };
SB.render = fresh => {
  const path = SB.route || SB.path(), name = SB.views[path[0]] ? path[0] : 'parent', main = $('#view'), was = document.activeElement, k = was && was.dataset ? was.dataset.k : '', y = scrollY;
  document.body.className = 'v-' + name; main.innerHTML = String(SB.views[name](path.slice(1)));
  document.querySelectorAll('.switch a').forEach(a => a.getAttribute('href') === '#' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const n = SB.s.families.filter(f => f.isNew).length + SB.s.news.filter(x => x.to === 'office' && !x.seen).length, dot = $('#dot'); dot.hidden = !n || name === 'office';
  $('#tag').textContent = SB.s.sample ? 'Sample data' : 'My classes';
  document.title = { parent: 'Sign up', coach: 'Team sheet', office: 'Office' }[name] + ' | SquadBook';
  SB.grow(main); if (name === 'parent' && SB.ui.lang === 'zh') main.lang = 'zh-Hant-HK'; else main.removeAttribute('lang');
  if (fresh) { scrollTo(0, 0); if (!SB.tour) main.focus({ preventScroll: true }); }
  else { const e = k && main.querySelector('[data-k="' + CSS.escape(k) + '"]'); if (e) e.focus({ preventScroll: true }); if (Math.abs(scrollY - y) > 1) scrollTo(0, y); }
};
addEventListener('hashchange', () => { if (SB.path()[0] === 'tour') { if (SB.startTour) SB.startTour(); return; } if (SB.tour) return; SB.route = null; SB.close(); SB.render(true); });

/* One listener for every button, field and form. data-do is the action, data-in is the field that changed. */
document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (!b || b.disabled) return; if (b.tagName === 'A') e.preventDefault(); const f = SB.do[b.dataset.do]; if (f) f(b, e); });
['input', 'change'].forEach(t => document.addEventListener(t, e => { const b = e.target.closest('[data-in]'); if (b && SB.on[b.dataset.in]) SB.on[b.dataset.in](b, t); }));
document.addEventListener('submit', e => { e.preventDefault(); const f = SB.do[e.target.dataset.submit]; if (f) f(e.target, e); });

/* ---------- the panel that opens over a screen ---------- */
const box = () => $('#panel');
SB.open = (title, body) => {
  const d = box(), was = d.open; $('#panel-in').innerHTML = String(html`<div class="panel-top"><h2 tabindex="-1">${title}</h2><button class="x" data-do="close" aria-label="Close">${SB.raw('<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>')}</button></div>${body}`);
  if (!was) { if (d.showModal && !SB.tour) d.showModal(); else d.setAttribute('open', ''); }
  SB.grow(d); d.scrollTop = 0; if (!SB.tour) $('h2', d).focus({ preventScroll: true });
};
/* A message box is as tall as its text. */
SB.grow = r => r.querySelectorAll('.msg textarea').forEach(t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 6 + 'px'; });
SB.close = () => { const d = box(); if (d.open) { if (d.close) d.close(); else d.removeAttribute('open'); } };
SB.do.close = SB.close;
document.addEventListener('click', e => { if (e.target === box()) SB.close(); });

/* ---------- short messages, copying, files ---------- */
let gone; SB.say = t => { const b = $('#say'); b.textContent = t; b.classList.add('on'); clearTimeout(gone); gone = setTimeout(() => b.classList.remove('on'), 3800); };
SB.copy = async (text, el) => {
  let ok = false; try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
    const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0'; (box().open ? box() : document.body).appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (x) { ok = false; } t.remove(); if (el) el.focus();
  }
  if (el) { const was = el.dataset.was || (el.dataset.was = el.textContent); el.textContent = ok ? (SB.ui.lang === 'zh' && document.body.className === 'v-parent' ? '已複製' : 'Copied') : 'Select and copy by hand'; setTimeout(() => { el.textContent = was; }, 1800); }
};
SB.do.copy = b => { const from = b.dataset.from && $(b.dataset.from); SB.copy(from ? from.value || from.textContent : b.dataset.text, b); };
SB.file = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
SB.slug = t => (t || 'squadbook').normalize('NFKD').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 40) || 'squadbook';

/* ---------- pieces of screen used in several places ---------- */
SB.score = (n, cls) => html`<span class="score ${cls || ''}" aria-hidden="true">${String(n).padStart(2, '0').split('').map(d => html`<i>${d}</i>`)}</span>`;
SB.list = (a, zh) => zh ? a.join('、') : a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
SB.first = C.first;
/* A message that is ready to send: read it, change it, then copy it or open WhatsApp. */
SB.message = (id, text, phone, label, lang) => html`<div class="msg"><label for="${id}">${label}</label><textarea id="${id}" rows="${Math.min(15, text.split('\n').length + Math.ceil(text.length / 48))}"${lang === 'zh' ? SB.raw(' lang="zh-Hant"') : ''}>${text}</textarea>
  <div class="row"><a class="btn small line" data-do="wa" data-from="#${id}" data-phone="${phone || ''}" href="https://wa.me/">Open WhatsApp</a><button class="btn small line" data-do="copy" data-from="#${id}">Copy the text</button></div></div>`;
SB.do.wa = b => { if (b.dataset.fam) { const f = C.family(SB.s, b.dataset.fam); if (f) f.reminded = SB.now().day; } if (!SB.tour) window.open(C.whatsapp(b.dataset.phone, $(b.dataset.from).value), '_blank', 'noopener'); };
return SB;
})();
;