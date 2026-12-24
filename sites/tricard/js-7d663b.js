/* team.js */
/* TriCard: reads a pasted list of people and packs everybody's files into one zip. */
(function (TC) {
'use strict';
/* column names people really use. The first match wins */
var COLS = [
  ['nameT', /(chinese|traditional).*name|name.*(chinese|trad)|中文(姓)?名|繁/i], ['nameS', /name.*simpl|simpl.*name|简体?(姓)?名|简/i],
  ['titleT', /(title|position|職|职).*(trad|chinese|繁|中文)|(trad|chinese|中文).*(title|position)|職[位銜]/i], ['titleS', /(title|position).*simpl|simpl.*(title|position)|职[位衔]/i],
  ['given', /^(given|first|fore)[ -]?names?$|^名$/i], ['family', /^(family|last|sur)[ -]?names?$|^surname$|^姓$/i], ['full', /^(full |english )?name$|^姓名$|^person$|^employee$/i],
  ['title', /^(job )?title$|^(job|role|position)$/i], ['companyT', /company.*(trad|chinese)|公司/i], ['companyS', /company.*simpl/i], ['company', /^(company|firm|employer|organi[sz]ation)( name)?$/i],
  ['whatsapp', /whats ?app/i], ['phone', /phone|mobile|^tel|電話|电话/i], ['email', /e-?mail|電郵|邮/i], ['wechat', /we ?chat|微信/i], ['web', /web|site|url|網|网/i],
  ['degrees', /degree|licen[cs]e|qualif/i], ['langs', /language/i], ['help', /^(help|what)/i]
];
function column(h) {
  h = h.trim(); if (/simpl|简/i.test(h)) { if (/name|名/i.test(h) && !/company/i.test(h)) return 'nameS'; if (/title|position|职/i.test(h)) return 'titleS'; if (/company|公司/i.test(h)) return 'companyS'; }
  if (/title|position|company/i.test(h) && /trad|chinese|繁|中文/i.test(h)) return /company/i.test(h) ? 'companyT' : 'titleT';
  for (var i = 0; i < COLS.length; i++) if (COLS[i][1].test(h)) return COLS[i][0];
  return '';
}
var SHARED = ['company', 'companyT', 'companyS', 'web'];
TC.TEAM_MAX = 200;
/* returns {people: [{d, notes}], skipped: [column names], error} */
TC.readTeam = function (text, base) {
  var rows = TC.readTable(text), out = { people: [], skipped: [], error: '' };
  if (!rows.length) return out;
  var cols = rows[0].map(column), known = cols.filter(Boolean).length;
  if (known < 2 || !cols.some(function (c) { return c === 'given' || c === 'family' || c === 'full' || c === 'nameT' || c === 'nameS'; })) { out.error = 'The first line must hold the column names, for example: Given name, Family name, Title, Phone, Email.'; return out; }
  out.skipped = rows[0].filter(function (h, i) { return h && !cols[i]; });
  rows.slice(1, TC.TEAM_MAX + 1).forEach(function (r) {
    var d = {}, notes = []; TC.fields.forEach(function (f) { d[f] = ''; });
    cols.forEach(function (c, i) { if (c && r[i]) d[c] = r[i]; });
    if (d.full && !d.given && !d.family) { var p = d.full.split(' '); if (p.length > 1) { d.family = p.pop(); d.given = p.join(' '); } else d.given = d.full; }
    delete d.full;
    if (!d.company && base) SHARED.forEach(function (f) { if (!d[f]) d[f] = base[f] || ''; });
    if (d.nameT && !d.nameS) { d.nameS = TC.simplify(d.nameT); if (d.nameS !== d.nameT) notes.push('Simplified name written from the Traditional one: ' + d.nameS); }
    if (d.companyT && !d.companyS) d.companyS = TC.simplify(d.companyT);
    if (d.title && (!d.titleT || !d.titleS)) {
      var t = TC.findTitle(d.title);
      if (t) { d.titleT = d.titleT || t.t; d.titleS = d.titleS || t.s; notes.push((t.how === 'table' ? 'Chinese title from the table: ' : 'Chinese title put together by rules, please check: ') + d.titleT); }
      else if (!d.titleT && !d.titleS) notes.push('No Chinese title found for “' + d.title + '”. The card shows the English one.');
    }
    [['nameT', 't'], ['titleT', 't'], ['companyT', 't'], ['nameS', 's'], ['titleS', 's'], ['companyS', 's']].forEach(function (f) {
      TC.checkScript(d[f[0]], f[1]).filter(function (x) { return x.kind !== 'twice'; }).forEach(function (x) { notes.push(x.c + ' in ' + d[f[0]] + ' is ' + (f[1] === 't' ? 'Simplified' : 'Traditional') + '. ' + (x.kind === 'fix' ? 'It should be ' + x.to + '.' : 'It should be ' + x.to[0] + ' or ' + x.to[2] + '.')); });
    });
    [TC.phoneHint(d.phone), TC.emailHint(d.email), TC.webHint(d.web)].forEach(function (n) { if (n) notes.push(n); });
    if (TC.fullName(d) || d.nameT || d.nameS) out.people.push({ d: d, notes: notes });
  });
  if (rows.length - 1 > TC.TEAM_MAX) out.error = 'Only the first ' + TC.TEAM_MAX + ' people are used.';
  if (!out.people.length) out.error = 'There is no person under the column names yet.';
  return out;
};
TC.profileText = function (d) {
  var out = ['Profile text for LinkedIn, made with TriCard', ''];
  Object.keys(TC.TONES).forEach(function (t) { var p = TC.profile(d, t); out.push('=== English, ' + TC.TONES[t].toLowerCase() + ' ===', p.head, '', p.about, ''); });
  [['t', 'Traditional Chinese'], ['s', 'Simplified Chinese']].forEach(function (k) { if (d['name' + k[0].toUpperCase()] || d['title' + k[0].toUpperCase()]) { var p = TC.profileZh(d, k[0], 'plain'); out.push('=== ' + k[1] + ', draft to be checked by a native reader ===', p.head, '', p.about, ''); } });
  return '\ufeff' + out.join('\r\n').replace(/\r?\n/g, '\r\n');
};
/* everything for one person, as a list of files */
TC.filesFor = async function (d, o, dir) {
  var out = [], names = { en: 'card-english.png', t: 'card-traditional.png', s: 'card-simplified.png' };
  for (var k in names) { var b = await TC.png(TC.face(d, k, o), 23.622, true); out.push({ name: dir + names[k], data: new Uint8Array(await b.arrayBuffer()) }); }
  out.push({ name: dir + 'contact.vcf', data: TC.vcard(d) }, { name: dir + 'page.html', data: TC.pageHtml(d, o) }, { name: dir + 'linkedin.txt', data: TC.profileText(d) });
  var q = TC.contactCode(d); if (q) out.push({ name: dir + 'contact-code.svg', data: TC.codeSvg(q) });
  return out;
};
TC.codeSvg = function (q) { var n = q.size + 8; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ' + n + ' ' + n + '" width="40mm" height="40mm"><rect x="-4" y="-4" width="' + n + '" height="' + n + '" fill="#fff"/><path d="' + TC.qrPath(q, 0, 0, 1) + '" shape-rendering="crispEdges"/></svg>\n'; };
TC.teamZip = async function (people, o, tell) {
  var files = [], used = {};
  for (var i = 0; i < people.length; i++) {
    var d = people[i].d, dir = ('0' + (i + 1)).slice(-2) + '-' + TC.slug(TC.fullName(d), 'person') + '/'; if (used[dir]) dir = dir.replace('/', '-b/'); used[dir] = true;
    tell(i + 1, people.length); files = files.concat(await TC.filesFor(d, o, dir));
    await new Promise(function (r) { setTimeout(r, 0); });
  }
  files.push({ name: 'team-list.csv', data: TC.csv([['Given name', 'Family name', 'Chinese name (Traditional)', 'Chinese name (Simplified)', 'Title', 'Title (Traditional)', 'Title (Simplified)', 'Company', 'Phone', 'Email', 'WeChat', 'To check']].concat(people.map(function (p) { var d = p.d; return [d.given, d.family, d.nameT, d.nameS, d.title, d.titleT, d.titleS, d.company, d.phone, d.email, d.wechat, p.notes.join(' ')]; }))) });
  return TC.zip(files);
};
})(window.TC = window.TC || {});
;
/* home.js */
/* TriCard: the public page. The same drawing code as the tool, so what is shown is what comes out. */
(function (TC) {
'use strict';
var $ = function (id) { return document.getElementById(id); }, esc = TC.esc, typed = false, touched = false, timer = 0;
function ticks(n, down) { var d = ''; for (var i = 0; i <= n; i++) { var L = i % 10 === 0 ? 24 : i % 5 === 0 ? 16 : 9, p = Math.min(n * 10 - 1, Math.max(1, i * 10)); d += down ? 'M ' + (26 - L) + ' ' + p + ' h ' + L + ' ' : 'M ' + p + ' ' + (26 - L) + ' v ' + L + ' '; } return d; }
$('ruleA').setAttribute('d', ticks(90)); $('ruleB').setAttribute('d', ticks(54, true));

var flip = new TC.Flip($('flip')), mark = TC.faceButtons($('faces'), function (k) { touched = true; show(k); });
function show(k) { mark(k); return flip.turn(k); }
function person() {
  var n = $('name').value.replace(/\s+/g, ' ').trim(), j = $('job').value.replace(/\s+/g, ' ').trim(); typed = !!(n || j);
  if (!typed) return TC.sample;
  var d = {}, p = n.split(' '), t = TC.findTitle(j); TC.fields.forEach(function (f) { d[f] = ''; });
  if (TC.hasHan(n)) { d.nameT = d.nameS = n; } else { d.family = p.length > 1 ? p.pop() : ''; d.given = p.join(' '); }
  d.title = j; if (t) { d.titleT = t.t; d.titleS = t.s; }
  d.phone = '+852 0000 0000'; d.email = 'you@example.com';
  return d;
}
function draw() {
  var d = person(); flip.set(TC.allFaces(d, {}));
  $('whose').textContent = typed ? 'Your card so far' : 'Sample data';
  var j = $('job').value.trim(), t = j && TC.findTitle(j);
  $('found').innerHTML = !j ? '' : t ? 'In Hong Kong: <b lang="zh-Hant-HK">' + esc(t.t) + '</b>. On the mainland: <b lang="zh-Hans">' + esc(t.s) + '</b>.' : 'This title is not in the table yet. You can type the Chinese in the card maker.';
}
$('try').addEventListener('input', function (e) { touched = true; draw(); clearTimeout(timer); if (e.target.id === 'job') timer = setTimeout(function () { if (TC.findTitle($('job').value) && flip.key === 'en') show('t'); }, 1100); });
$('try').addEventListener('submit', function (e) {
  e.preventDefault(); var d = person();
  location.href = 'app.html' + (typed ? '#start=' + encodeURIComponent(JSON.stringify({ given: d.given, family: d.family, title: d.title, titleT: d.titleT, titleS: d.titleS })) : '');
});

/* the things on the desk */
function rest() {
  draw(); var d = TC.sample;
  $('proof').innerHTML = ['en', 't'].map(function (k) { return TC.svg(TC.face(d, k, {}), 'print', 'marks'); }).join('');
  $('code').innerHTML = TC.codeSvg(TC.contactCode(d)).replace('<svg ', '<svg role="img" aria-label="Code with the contact of Marianne Holt, an invented person" ');
  var p = TC.profile(d, 'plain'); $('typed').innerHTML = '<b>' + esc(p.head) + '</b>' + esc(p.about.split('\n\n').slice(0, 3).join(' '));
  var T = TC.sampleTeam; $('excel').innerHTML = T.map(function (r) { return '<div><span>' + esc(r[0] === 'Given name' ? 'Name' : r[0] + ' ' + r[1]) + '</span><span>' + esc(r[4]) + '</span></div>'; }).join('');
  var L = ['centre', 'margin', 'code', 'solid', 'column', 'blind'], team = TC.readTeam(T.map(function (r) { return r.join('\t'); }).join('\n'), TC.sample).people;
  $('pile').innerHTML = team.map(function (q, i) { return '<div>' + TC.svg(TC.face(q.d, i % 3 === 1 || i === 4 ? 't' : 'en', { layout: L[i], code: 'off' }), 'screen', 'card') + '</div>'; }).join('');
}
$('jobs').innerHTML = ['Chief Executive Officer (CEO)', 'IT Manager', 'Auditor', 'Digital Marketing Manager', 'Estate Agent'].map(function (n) { var t = TC.titles.filter(function (x) { return x.en === n; })[0]; return '<tr><th scope="row">' + n.replace(/ \(.*/, '') + '</th><td lang="zh-Hant-HK">' + t.t + '</td><td lang="zh-Hans">' + t.s + '</td></tr>'; }).join('');
$('count').textContent = TC.titles.length;

/* prices: HK$2,400 each, HK$1,600 each from five people */
var n = 3, money = function (v) { return 'HK$' + String(v).replace(/\B(?=(\d{3})+$)/g, ','); };
function sum() {
  var one = n >= 5 ? 1600 : 2400; $('n').textContent = n; $('less').disabled = n < 2; $('more').disabled = n > 99;
  $('total').innerHTML = n + ' x ' + money(one) + ' = <b>' + money(n * one) + '</b>' + (n === 4 ? '<br>Five people cost ' + money(8000) + ', so wait for the fifth if one is coming.' : '');
}
$('less').onclick = function () { if (n > 1) n--; sum(); }; $('more').onclick = function () { if (n < 100) n++; sum(); }; sum();

/* the card turns over three times, once, unless the visitor is already using it or prefers no motion */
var pause = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
rest();
TC.fontsReady().then(async function () {
  rest(); $('phone').srcdoc = TC.pageHtml(TC.sample, {});
  if (TC.still()) return;
  await pause(1500);
  for (var k of ['t', 's', 'en']) { if (touched || document.hidden) return; await show(k); await pause(1700); }
});
})(window.TC = window.TC || {});
;