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
/* app.js */
/* TriCard: the card maker. Keeps what is typed (S), redraws the card, and hands out the files. */
(function (TC) {
'use strict';
var $ = function (id) { return document.getElementById(id); }, all = function (s, r) { return Array.from((r || document).querySelectorAll(s)); }, esc = TC.esc;
var KEY = 'tricard-1', S = null, quiet = false, timer = 0;
var blank = function () { var d = {}; TC.fields.forEach(function (f) { d[f] = ''; }); return d; };
var fresh = function () { return { d: Object.assign({}, TC.sample), o: Object.assign({}, TC.OPTIONS), tone: 'plain', script: 't', list: '', sample: true }; };
function load() {
  var s = fresh();
  try { var x = JSON.parse(localStorage.getItem(KEY)); if (x && x.d) { s.d = blank(); TC.fields.forEach(function (f) { if (typeof x.d[f] === 'string') s.d[f] = x.d[f].slice(0, 400); }); Object.keys(TC.OPTIONS).forEach(function (k) { if (x.o && typeof x.o[k] === typeof TC.OPTIONS[k]) s.o[k] = x.o[k]; }); s.tone = TC.TONES[x.tone] ? x.tone : 'plain'; s.script = x.script === 's' ? 's' : 't'; s.list = String(x.list || ''); s.sample = !!x.sample; } } catch (e) { /* storage is off: the tool works without it */ }
  return s;
}
function keep() { if (quiet) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* the same */ } }

/* ---------- the form ---------- */
var FIELDS = [
  ['given', 'Given name', '', 'given-name'], ['family', 'Family name', '', 'family-name'],
  ['title', 'Job title', '', 'organization-title'], ['company', 'Company', '', 'organization'],
  ['phone', 'Phone', '', 'tel', 'tel'], ['whatsapp', 'WhatsApp', 'If it is the same number, type it again.', 'tel', 'tel'],
  ['email', 'Email', '', 'email', 'email'], ['wechat', 'WeChat ID', 'In WeChat, look under your name.', 'off'],
  ['web', 'Website', '', 'url', 'url'], ['degrees', 'Licences or degrees', 'Only what you really hold.', 'off'],
  ['langs', 'Languages you speak', 'Example: English, some Mandarin', 'off'], ['before', 'Where you lived before', 'Used in the profile text.', 'off'],
  ['help', 'What you help people with', 'One sentence.', 'off', 'help'], ['about', 'What people can ask you about', 'Used in the profile text.', 'off']
];
var CHECKS = { phone: TC.phoneHint, whatsapp: TC.phoneHint, email: TC.emailHint, web: TC.webHint };
$('details').innerHTML = FIELDS.map(function (f) {
  var id = 'f-' + f[0], box = f[4] === 'help';
  var input = '<input id="' + id + '" data-f="' + f[0] + '" type="' + (f[4] === 'tel' ? 'tel' : f[4] === 'email' ? 'email' : 'text') + '"' + (f[4] === 'url' ? ' inputmode="url"' : '') + ' autocomplete="' + f[3] + '" maxlength="300"' + (f[2] ? ' aria-describedby="' + id + '-h"' : '') + (/email|wechat|web/.test(f[0]) ? ' autocapitalize="off" spellcheck="false"' : '') + '>';
  if (box) input = '<textarea id="' + id + '" data-f="help" rows="2" maxlength="300" aria-describedby="' + id + '-h"></textarea>';
  return '<div class="f' + (box || f[0] === 'about' ? ' full' : '') + '"><label for="' + id + '">' + f[1] + '</label>' + (f[2] ? '<div class="hint" id="' + id + '-h">' + f[2] + '</div>' : '') + (box ? '<div class="pre"><span aria-hidden="true">I help</span>' + input + '</div>' : input) + '<div class="say" id="say-' + f[0] + '"></div></div>';
}).join('');
var PAIRS = [['name', 'Name', 'Family name first.'], ['title', 'Job title', ''], ['company', 'Company', 'Use the registered Chinese name if the company has one.'], ['degrees', 'Licences or degrees', ''], ['langs', 'Languages', ''], ['help', 'What you help people with', 'Goes after “I help”: 我協助 / 我协助.']];
$('pairs').innerHTML = PAIRS.map(function (p) {
  return '<div class="pair"><p class="lab" id="lab-' + p[0] + '">' + p[1] + '</p>' + (p[2] ? '<p class="f"><span class="hint">' + p[2] + '</span></p>' : '') + '<div class="say" id="hint-' + p[0] + '"></div><div class="two">' +
    [['T', '繁', 'zh-Hant-HK', 'Traditional'], ['S', '简', 'zh-Hans', 'Simplified']].map(function (k) {
      var a = ' data-f="' + p[0] + k[0] + '" id="f-' + p[0] + k[0] + '" lang="' + k[2] + '" aria-label="' + p[1] + ', ' + k[3] + ' Chinese" autocomplete="off" maxlength="300">';
      return '<div class="f"><div class="pre"><span lang="' + k[2] + '" aria-hidden="true">' + k[1] + '</span>' + (p[0] === 'help' ? '<textarea rows="2"' + a + '</textarea>' : '<input' + a) + '</div><div class="say" id="say-' + p[0] + k[0] + '"></div></div>';
    }).join('') + '</div></div>';
}).join('');

/* remarks under one Chinese field */
function marks(f, want) {
  var v = S.d[f], isName = /^name/.test(f), r = TC.checkScript(v, want).filter(function (x) { return !(isName && x.kind === 'twice'); }), lang = want === 't' ? 'zh-Hant-HK' : 'zh-Hans', out = '';
  var z = function (c) { return '<b lang="' + lang + '">' + c + '</b>'; }, fix = r.filter(function (x) { return x.kind === 'fix'; }), wrong = want === 't' ? 'Simplified' : 'Traditional';
  if (fix.length) {
    out += '<div class="row"><span>' + fix.map(function (x) { return z(x.c); }).join(' ') + (fix.length > 1 ? ' are ' : ' is ') + wrong + '.</span><button type="button" class="mini" data-fix="' + f + '">Change to ' + fix.map(function (x) { return '<span lang="' + lang + '">' + x.to + '</span>'; }).join(' ') + '</button></div>';
  }
  r.forEach(function (x) {
    if (x.kind === 'choose') out += '<div class="row"><span>' + z(x.c) + ' is Simplified. Which one do you mean?</span>' + [0, 2].map(function (i) { return '<button type="button" class="mini" data-swap="' + f + '" data-a="' + x.c + '" data-b="' + x.to[i] + '">' + z(x.to[i]) + ' (' + x.to[i + 1] + ')</button>'; }).join('') + '</div>';
    if (x.kind === 'twice') out += '<div class="row look"><span>' + z(x.c) + ' can be right in Traditional. If you copied it from Simplified text, it should be ' + z(x.to) + '.</span><button type="button" class="mini" data-swap="' + f + '" data-a="' + x.c + '" data-b="' + x.to + '">Change it</button></div>';
  });
  return out;
}
function offer(f, t, s, why) {
  if (!t || (S.d[f + 'T'] === t && S.d[f + 'S'] === s)) return '';
  return '<div class="row look"><span><span lang="zh-Hant-HK">' + esc(t) + '</span>' + (t !== s ? ' / <span lang="zh-Hans">' + esc(s) + '</span>' : '') + (why ? '. ' + why : '') + '</span><button type="button" class="mini" data-use="' + f + '" data-a="' + esc(t) + '" data-b="' + esc(s) + '">Use this</button></div>';
}
function remarks() {
  var d = S.d, h = {};
  Object.keys(CHECKS).forEach(function (f) { var m = CHECKS[f](d[f]), n = m && (f === 'phone' || f === 'whatsapp') ? TC.fixPhone(d[f]) : ''; $('say-' + f).innerHTML = m ? '<div class="row"><span>' + m + '</span>' + (n ? '<button type="button" class="mini" data-set="' + f + '" data-a="' + n + '">Change to ' + n + '</button>' : '') + '</div>' : ''; });
  PAIRS.forEach(function (p) {
    var f = p[0], T = d[f + 'T'].trim(), s = d[f + 'S'].trim(), x = marks(f + 'S', 's');
    $('say-' + f + 'T').innerHTML = marks(f + 'T', 't');
    if (T && !s && TC.hasHan(T)) x += '<div class="row look"><button type="button" class="mini" data-write="' + f + '">Write it from the Traditional</button></div>';
    else if (T && s && (f === 'name' || f === 'company') && !TC.sameText(T, s) && !x) x = '<div class="row look"><span>This is not the same text as the Traditional.</span></div>';
    $('say-' + f + 'S').innerHTML = x;
  });
  var n = TC.splitName(d.nameT || d.nameS); if (n) h.name = '<div class="row look"><span>Family name <b lang="zh-Hant-HK">' + esc(n.family) + '</b>, given name <b lang="zh-Hant-HK">' + esc(n.given) + '</b></span></div>';
  if (d.title.trim()) {
    var t = TC.findTitle(d.title);
    if (!t) h.title = '<div class="row look"><span>“' + esc(d.title.trim()) + '” is not in the table. Ask a native reader, or look for a close one in the list below.</span></div>';
    else {
      h.title = offer('title', t.t, t.s, t.how === 'rules' ? 'Put together by rules, so have it checked.' : '') + (t.also || []).map(function (a) { return offer('title', a.t, a.s, a.note ? 'Only if you sit on the board.' : ''); }).join('');
      if (t.note) h.title += '<div class="row look"><span>' + esc(t.note) + '</span></div>';
    }
  } else h.title = '<div class="row look"><span>Type your job title in Details and the Chinese one is looked up here.</span></div>';
  var L = TC.langsTo(d.langs, 't'); if (L) h.langs = offer('langs', L, TC.langsTo(d.langs, 's'), '');
  var g = TC.degreeTo(d.degrees, 't'); if (g) h.degrees = offer('degrees', g, TC.degreeTo(d.degrees, 's'), '');
  PAIRS.forEach(function (p) { $('hint-' + p[0]).innerHTML = h[p[0]] || ''; });
}

/* ---------- the card ---------- */
var flip = new TC.Flip($('flip')), mark = TC.faceButtons($('faces'), function (k) { A.show(k); });
function drawCard() {
  var faces = TC.allFaces(S.d, S.o); flip.set(faces);
  var P = TC.face(S.d, flip.key, S.o), say = '';
  if (P.notes.length) say = 'Too long for this layout: ' + P.notes.filter(function (n, i, a) { return a.indexOf(n) === i; }).join(', ') + '. Shorten it or try another layout.';
  else if (P.tight) say = 'This side is very full. Another layout, or fewer lines, will be easier to read.';
  if ($('remark').textContent !== say) $('remark').textContent = say;
}
function codeSay() {
  var u = 0; ['en', 't'].forEach(function (k) { u = u || TC.face(S.d, k, S.o).unit; });
  if (S.o.code === 'off') return 'No code on the card. People will have to type your details.';
  if (!u) return TC.contactCode(S.d) ? '' : 'The code appears when there is a name, or it is left out because the details are too long.';
  var n = 'The code holds your contact, so it works without internet. Each small square prints ' + u.toFixed(2) + ' mm wide: ';
  return n + (u >= 0.33 ? 'fine for a phone camera.' : u >= 0.28 ? 'small. Scan one printed card before you print the rest.' : 'too small to be safe. Choose “Big code” or shorten the web address and the email.');
}

/* ---------- design ---------- */
function chips(name, list, value) { return '<div class="chips">' + list.map(function (c) { return '<label><input type="radio" name="' + name + '" value="' + c[0] + '"' + (value === c[0] ? ' checked' : '') + '><span>' + (c[2] || '') + c[1] + '</span></label>'; }).join('') + '</div>'; }
function drawLooks() {
  $('looks').innerHTML = TC.LAYOUTS.map(function (l) {
    return '<label><input type="radio" name="layout" value="' + l[0] + '"' + (S.o.layout === l[0] ? ' checked' : '') + '><span class="pic" aria-hidden="true">' + TC.svg(TC.face(S.d, S.o.back, Object.assign({}, S.o, { layout: l[0] })), 'screen', 'card') + '</span><b>' + l[1] + '</b><small>' + l[2] + '</small></label>';
  }).join('');
}
function drawOptions() {
  $('options').innerHTML = '<fieldset><legend>Chinese on the back</legend>' + chips('back', [['t', '<span lang="zh-Hant-HK">繁體</span> Traditional'], ['s', '<span lang="zh-Hans">简体</span> Simplified']], S.o.back) + '</fieldset>' +
    '<fieldset><legend>Ink</legend>' + chips('ink', Object.keys(TC.INKS).map(function (k) { return [k, TC.INKS[k][0], '<i style="background:' + TC.INKS[k][1] + '"></i>']; }), S.o.ink) + '</fieldset>' +
    '<fieldset><legend>Seal from your initials</legend>' + chips('seal', [['square', 'Square'], ['round', 'Round'], ['tall', 'Tall'], ['none', 'No seal']], S.o.seal) + '</fieldset>' +
    '<fieldset><legend>Contact code</legend>' + chips('code', [['zh', 'Chinese side'], ['en', 'English side'], ['both', 'Both'], ['off', 'No code']], S.o.code) + '<p class="say" id="codeSay"></p></fieldset>' +
    '<fieldset><legend>Also print</legend><div class="chips">' + [['degrees', 'Degrees'], ['langs', 'Languages']].map(function (c) { return '<label><input type="checkbox" name="' + c[0] + '"' + (S.o[c[0]] ? ' checked' : '') + '><span>' + c[1] + '</span></label>'; }).join('') + '</div></fieldset>';
}
function drawProof() { $('proof').innerHTML = ['en', S.o.back].map(function (k) { return '<div>' + TC.svg(TC.face(S.d, k, S.o), 'print', 'marks') + '</div>'; }).join(''); $('codeSay').textContent = codeSay(); }

/* ---------- page and profile ---------- */
function drawPage() { $('phone').srcdoc = TC.pageHtml(S.d, S.o); }
function drawProfile() {
  var p = TC.profile(S.d, S.tone), z = TC.profileZh(S.d, S.script, S.tone), n = function (s) { return Array.from(s).length; };
  $('enHead').textContent = p.head; $('enAbout').textContent = p.about; $('zhHead').textContent = z.head; $('zhAbout').textContent = z.about;
  $('zhHead').lang = $('zhAbout').lang = S.script === 't' ? 'zh-Hant-HK' : 'zh-Hans';
  $('enHeadN').textContent = n(p.head) + ' of ' + TC.HEAD_MAX + ' characters'; $('enAboutN').textContent = n(p.about) + ' of 2,600 characters';
}

/* ---------- team ---------- */
var team = [];
function drawTeam() {
  var r = TC.readTeam(S.list, S.d); team = r.people;
  $('teamSay').innerHTML = !S.list.trim() ? '' : '<div class="row"><span>' + (r.error ? esc(r.error) + ' ' : '') + (team.length ? team.length + (team.length === 1 ? ' person' : ' people') + ' found.' : '') + (r.skipped.length ? ' Not used: ' + esc(r.skipped.join(', ')) + '.' : '') + (S.list === sampleList() ? ' Sample data: these people are invented.' : '') + '</span></div>';
  $('teamTake').hidden = !team.length;
  $('people').innerHTML = team.slice(0, 24).map(function (p, i) { return '<article><button type="button" class="pic" data-person="' + i + '" aria-label="Turn the card of ' + esc(TC.fullName(p.d) || p.d.nameT) + '">' + TC.svg(TC.face(p.d, 'en', S.o), 'screen', 'card') + '</button><b>' + esc(TC.fullName(p.d) || p.d.nameT) + '</b>' + (p.notes.length ? '<ul>' + p.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '') + '</article>'; }).join('') + (team.length > 24 ? '<p>And ' + (team.length - 24) + ' more. They are all in the zip.</p>' : '');
}
function sampleList() { return TC.sampleTeam.map(function (r) { return r.join('\t'); }).join('\n'); }

/* ---------- drawing what is on screen ---------- */
var tab = 'details';
function draw(now) {
  clearTimeout(timer);
  var go = function () {
    drawCard();
    if (tab === 'design') { drawLooks(); drawProof(); }
    if (tab === 'page') drawPage();
    if (tab === 'profile') drawProfile();
    if (tab === 'team') drawTeam();
    keep();
  };
  if (now) go(); else timer = setTimeout(go, 60);
}
function fill() {
  all('[data-f]').forEach(function (i) { if (i.value !== S.d[i.dataset.f]) i.value = S.d[i.dataset.f]; });
  $('list').value = S.list; $('tones').innerHTML = chips('tone', Object.keys(TC.TONES).map(function (k) { return [k, TC.TONES[k]]; }), S.tone); $('zhScript').innerHTML = chips('script', [['t', 'Traditional'], ['s', 'Simplified']], S.script);
  $('bar').hidden = false; $('barText').innerHTML = S.sample ? '<b>Sample data.</b> Marianne Holt is invented.' : 'These are your details. They stay in this browser.';
  $('mine').textContent = S.sample ? 'Start with my details' : 'Show the sample again';
  drawOptions(); remarks(); draw(true);
}
var A = TC.app = {
  get S() { return S; }, set S(x) { S = x; }, fill: fill, draw: draw,
  hush: function (v) { quiet = v; },
  tab: function (t) {
    tab = t; all('[role=tab]').forEach(function (b) { var on = b.dataset.tab === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    all('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== t; }); $('sheet').setAttribute('aria-labelledby', 't-' + t); draw(true);
  },
  show: function (k) { mark(k); var p = flip.turn(k); drawCard(); return p; },
  put: function (f, v) { S.d[f] = v; var i = $('f-' + f); if (i) i.value = v; remarks(); draw(); }
};
/* after a change of step, bring the top of the sheet back into view */
function toSheet() { var y = $('tabs').getBoundingClientRect().top + scrollY - (innerWidth < 1000 ? all('.desk')[0].offsetHeight : 12); if (scrollY > y) scrollTo(0, y); }

$('tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b) { A.tab(b.dataset.tab); toSheet(); } });
$('tabs').addEventListener('keydown', function (e) {
  var L = all('[role=tab]'), i = L.indexOf(document.activeElement), n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: L.length - 1 }[e.key];
  if (n === undefined || i < 0) return; e.preventDefault(); n = (n + L.length) % L.length; A.tab(L[n].dataset.tab); L[n].focus();
});
document.addEventListener('input', function (e) {
  var t = e.target; if (t.dataset.f) { S.d[t.dataset.f] = t.value; if (S.sample) mineNow(); remarks(); draw(); }
  if (t.id === 'list') { S.list = t.value; clearTimeout(timer); timer = setTimeout(function () { drawTeam(); keep(); }, 200); }
  if (t.id === 'titleSearch') drawTitles();
});
function mineNow() { S.sample = false; $('barText').textContent = 'These are your details. They stay in this browser.'; $('mine').textContent = 'Show the sample again'; }
document.addEventListener('change', function (e) {
  var t = e.target; if (t.type !== 'radio' && t.type !== 'checkbox') return;
  if (t.name === 'tone') { S.tone = t.value; draw(true); }
  else if (t.name === 'script') { S.script = t.value; draw(true); }
  else if (t.name in S.o) {
    S.o[t.name] = t.type === 'checkbox' ? t.checked : t.value;
    if (t.name === 'layout') { drawCard(); drawProof(); keep(); } else draw(true);
    if (t.name === 'back') A.show(t.value);
  }
});
document.addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return; var x = b.dataset, f;
  if (x.go) { A.tab(x.go); toSheet(); $('sheet').focus({ preventScroll: true }); }
  if (x.fix) { f = x.fix; A.put(f, TC.fixAll(S.d[f], f.slice(-1) === 'T' ? 't' : 's')); $('f-' + f).focus({ preventScroll: true }); }
  if (x.swap) { A.put(x.swap, S.d[x.swap].split(x.a).join(x.b)); $('f-' + x.swap).focus({ preventScroll: true }); }
  if (x.write) A.put(x.write + 'S', TC.simplify(S.d[x.write + 'T']));
  if (x.use) { S.d[x.use + 'T'] = x.a; A.put(x.use + 'S', x.b); $('f-' + x.use + 'T').value = x.a; if (flip.key === 'en') A.show('t'); }
  if (x.set) A.put(x.set, x.a);
  if (x.copy) TC.copy($(x.copy).textContent).then(function (ok) { TC.said(b, ok); });
  if (x.person) { b.dataset.k = { en: 't', t: 's', s: 'en' }[b.dataset.k || 'en']; b.innerHTML = TC.svg(TC.face(team[+x.person].d, b.dataset.k, S.o), 'screen', 'card'); }
});
$('mine').onclick = function () { if (S.sample) { S.d = blank(); S.sample = false; A.tab('details'); } else { S.d = Object.assign({}, TC.sample); S.sample = true; } A.show('en'); fill(); if (!S.sample) $('f-given').focus(); };
$('clear').onclick = function () { var o = S.o; S = fresh(); S.d = blank(); S.sample = false; S.o = o; fill(); try { localStorage.removeItem(KEY); } catch (e) { /* nothing was kept */ } TC.said($('clear'), true, 'Cleared'); };
function drawTitles() {
  var L = TC.searchTitles($('titleSearch').value); $('titlesCount').textContent = TC.titles.length + ' titles. Tap one to use it.';
  $('titles').innerHTML = L.map(function (t) { return '<button type="button" data-use="title" data-a="' + t.t + '" data-b="' + t.s + '"><span>' + esc(t.en) + '</span><span><span lang="zh-Hant-HK">' + t.t + '</span><br><span lang="zh-Hans">' + t.s + '</span></span></button>'; }).join('') || '<p style="padding:14px 4px">No title with these letters. Try a shorter word.</p>';
}

/* ---------- files ---------- */
var nameOf = function () { return TC.slug(TC.fullName(S.d), 'my-card'); };
TC.print = function (html, size) {
  var st = $('pagesize') || document.head.appendChild(Object.assign(document.createElement('style'), { id: 'pagesize' }));
  st.textContent = '@page { size: ' + size + '; margin: 0; }'; $('print').innerHTML = html; document.body.classList.add('printing');
  var was = document.title; document.title = nameOf() + '-card'; window.print(); document.title = was;
};
window.addEventListener('afterprint', function () { document.body.classList.remove('printing'); });
TC.shopPages = function (list, o) { return list.map(function (d) { return ['en', o.back].map(function (k) { return '<div class="p">' + TC.svg(TC.face(d, k, o), 'print', 'marks') + '</div>'; }).join(''); }).join(''); };
TC.a4Pages = function (d, o) {
  return ['en', o.back].map(function (k) {
    var one = TC.svg(TC.face(d, k, o), 'print', 'card'), cut = ''; for (var i = 0; i < 3; i++) [4, 285.5].forEach(function (y) { cut += '<i style="left:' + (15 + i * 90) + 'mm;top:' + y + 'mm;width:.1mm;height:7mm"></i>'; });
    for (i = 0; i < 6; i++) [4, 197].forEach(function (x) { cut += '<i style="top:' + (13.25 + i * 54) + 'mm;left:' + x + 'mm;height:.1mm;width:9mm"></i>'; });
    return '<div class="p a4">' + new Array(10).fill(one).join('') + cut + '</div>';
  }).join('');
};
$('printShop').onclick = function () { TC.print(TC.shopPages([S.d], S.o), '110mm 74mm'); };
$('printA4').onclick = function () { TC.print(TC.a4Pages(S.d, S.o), 'A4 portrait'); };
$('teamPrint').onclick = function () { TC.print(TC.shopPages(team.map(function (p) { return p.d; }), S.o), '110mm 74mm'); };
$('getVcf').onclick = function () { TC.save(nameOf() + '.vcf', TC.vcard(S.d), 'text/vcard;charset=utf-8'); };
$('getPage').onclick = function () { TC.save(nameOf() + '-page.html', TC.pageHtml(S.d, S.o), 'text/html;charset=utf-8'); };
$('getCode').onclick = function () { var q = TC.contactCode(S.d); if (q) TC.save(nameOf() + '-code.svg', TC.codeSvg(q), 'image/svg+xml'); else TC.said($('getCode'), false, ''); };
function busy(b, job) { var was = b.textContent; b.disabled = true; job(function (i, n) { b.textContent = 'Working: ' + i + ' of ' + n; }).then(function () { b.textContent = was; b.disabled = false; }, function () { b.textContent = 'This did not work. Try again.'; b.disabled = false; }); }
$('getPng').onclick = function () { busy($('getPng'), async function () { var f = (await TC.filesFor(S.d, S.o, '')).filter(function (x) { return /png$/.test(x.name); }); TC.save(nameOf() + '-pictures.zip', TC.zip(f), 'application/zip'); }); };
$('teamZip').onclick = function () { busy($('teamZip'), async function (tell) { TC.save('tricard-team.zip', await TC.teamZip(team, S.o, tell), 'application/zip'); }); };
$('teamSample').onclick = function () { S.list = $('list').value = sampleList(); drawTeam(); keep(); };
$('teamEmpty').onclick = function () { TC.save('team-list.csv', TC.csv([TC.sampleTeam[0].concat(['Company', 'Website']), []]), 'text/csv;charset=utf-8'); };

/* ---------- start ---------- */
S = load();
/* the public page can hand over a name and a title */
var given = /^#start=(.*)$/.exec(location.hash);
if (given) { try { var g = JSON.parse(decodeURIComponent(given[1])), was = S.sample; if (was) S.d = blank(); S.sample = false; ['given', 'family', 'title', 'titleT', 'titleS'].forEach(function (f) { if (typeof g[f] === 'string') S.d[f] = g[f].slice(0, 300); }); } catch (e) { /* a broken link: open as usual */ } history.replaceState(null, '', location.pathname); }
drawTitles(); fill(); A.tab(/^#(chinese|design|page|profile|team)$/.test(location.hash) ? location.hash.slice(1) : 'details'); mark('en');
if (location.hash === '#team' && !S.list) $('teamSample').click();
TC.ready = TC.fontsReady().then(function () { draw(true); });
})(window.TC = window.TC || {});
;
/* tour.js */
/* TriCard: the tool shows itself in under a minute. It uses the real buttons and fields.
   With reduced motion the same steps are still screens with Back and Next. */
(function (TC) {
'use strict';
var A = TC.app, $ = function (id) { return document.getElementById(id); }, B = document.body, run = 0, paused = false, still = false, box = null, saved = null, at = 0;
var clock = 0, waits = [], last = 0;
function tick(t) { if (!box) return; if (!paused && last) { clock += Math.min(100, t - last); waits = waits.filter(function (w) { if (clock >= w.at) { w.go(); return false; } return true; }); line(); } last = t; requestAnimationFrame(tick); }
function wait(ms) { var me = run; return still ? Promise.resolve() : new Promise(function (go, no) { waits.push({ at: clock + ms, go: function () { if (me === run) go(); else no('stop'); } }); }); }
async function type(f, text, ms) {
  if (still) return A.put(f, text);
  var a = Array.from(text), i = $('f-' + f); i.classList.add('spot');
  for (var n = 1; n <= a.length; n++) { A.put(f, a.slice(0, n).join('')); await wait(ms || 55); }
  i.classList.remove('spot');
}
/* brings one thing into the free space between the card and the caption */
function see(el, gap) {
  var desk = document.querySelector('.desk'), small = innerWidth < 1000, top = small && !B.classList.contains('big') ? desk.offsetHeight : 0, y = el.getBoundingClientRect().top + scrollY - top - (gap || 14);
  scrollTo({ top: Math.max(0, y), behavior: still ? 'auto' : 'smooth' });
}
async function press(b) { if (!b) return; b.classList.add('spot'); await wait(750); b.classList.remove('spot'); b.click(); }
function big(on) { B.classList.toggle('big', on); if (on) see(document.querySelector('.desk'), 0); }
var M = TC.sample;
var STEPS = [
  [6800, 'Marianne has just moved to Hong Kong. She types her details once.', async function () {
    big(false); A.tab('details'); A.show('en'); see($('f-given').parentNode);
    TC.fields.forEach(function (f) { if (/^(company|phone|whatsapp|email|wechat|web|degrees|langs|help|before|about)$/.test(f)) A.S.d[f] = M[f]; }); A.fill(); $('bar').hidden = false;
    await wait(500); await type('given', M.given, 80); await wait(150); await type('family', M.family, 90); await wait(200); see($('f-family').parentNode); await type('title', M.title, 70);
  }],
  [7200, 'Her job title in Chinese comes from a table of ' + TC.titles.length + ' titles.', async function () {
    A.tab('chinese'); see($('lab-name')); await wait(500);
    await type('nameT', M.nameT, 260); await type('nameS', M.nameS, 220); see($('lab-title')); await wait(1300);
    await press(document.querySelector('#hint-title [data-use]')); see($('lab-title'));
  }],
  [7600, 'One Simplified character has slipped into the Traditional. It is marked. One tap changes it.', async function () {
    see($('lab-company')); A.show('t'); await wait(400); await type('companyT', '蕨谷贸易有限公司', 150); await wait(1900);
    if (still) return; await press(document.querySelector('[data-fix="companyT"]')); await wait(500); A.put('companyS', M.companyS);
    ['degrees', 'langs', 'help'].forEach(function (f) { A.put(f + 'T', M[f + 'T']); A.put(f + 'S', M[f + 'S']); });
  }],
  [7000, 'One card, three faces: English, Traditional and Simplified Chinese.', async function () {
    if (still) ['company', 'degrees', 'langs', 'help'].forEach(function (f) { A.put(f + 'T', M[f + 'T']); A.put(f + 'S', M[f + 'S']); });
    big(true); if (still) { A.show('t'); return; } await wait(500); A.show('en'); await wait(1900); A.show('t'); await wait(2000); A.show('s');
  }],
  [8400, 'Six layouts. The words stay, the card changes.', async function () {
    big(false); A.tab('design'); A.show('t'); see($('looks'));
    var L = ['margin', 'column', 'blind', 'solid']; if (still) L = ['column'];
    for (var i = 0; i < L.length; i++) { await wait(i ? 1750 : 700); var r = document.querySelector('[name=layout][value=' + L[i] + ']'); if (i > 1) see(r.parentNode); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  }],
  [6000, 'The code holds the contact itself, so it works without internet.', async function () {
    A.S.o.layout = 'code'; A.S.o.ink = 'slate'; A.draw(true); big(true); A.show('t');
  }],
  [6800, 'A personal page in one file, with a language switch.', async function () {
    big(false); A.tab('page'); see($('phone')); if (still) return;
    await wait(2300); view('t'); await wait(2100); view('s');
  }],
  [6200, 'New colleagues? Paste the list and take everybody’s files in one go.', async function () {
    A.tab('team'); see($('teamSample').parentNode); await wait(900); await press($('teamSample')); $('teamSample').click(); see($('teamTake')); await wait(1500); see($('people'));
  }]
];
function view(k) { try { $('phone').contentDocument.querySelector('[data-v=' + k + ']').click(); } catch (e) { /* the preview is not ready: the page stays in English */ } }
var ALL = STEPS.reduce(function (s, x) { return s + x[0]; }, 0), began = 0;
function line() { var done = STEPS.slice(0, at).reduce(function (s, x) { return s + x[0]; }, 0); box.querySelector('.line i').style.transform = 'scaleX(' + Math.min(1, still ? (at + 1) / STEPS.length : (done + Math.min(clock - began, STEPS[at] ? STEPS[at][0] : 0)) / ALL) + ')'; }
function controls(html) { box.querySelector('.ctl').innerHTML = html; }
function playing() { controls('<span>' + (at + 1) + ' of ' + STEPS.length + '</span>' + (still ? '<button type="button" data-t="back"' + (at ? '' : ' disabled') + '>Back</button><button type="button" class="on" data-t="next">Next</button>' : '<button type="button" data-t="pause">' + (paused ? 'Play' : 'Pause') + '</button>') + '<button type="button" data-t="skip">Skip</button>'); }
async function go(from) {
  var me = ++run; waits = []; at = from; paused = false;
  try {
    for (; at < STEPS.length; at++) {
      began = clock; box.querySelector('p').textContent = STEPS[at][1]; playing(); line();
      var until = wait(STEPS[at][0]); until.catch(function () {}); await STEPS[at][2](); if (me !== run) return;
      if (still) return; await until;
    }
    end();
  } catch (e) { if (e !== 'stop') throw e; }
}
function restore() { document.querySelectorAll('.spot').forEach(function (e) { e.classList.remove('spot'); }); A.S = saved; A.hush(false); B.classList.remove('big'); A.tab('details'); A.show('en'); A.fill(); }
function end() {
  run++; waits = []; at = STEPS.length; restore(); big(true); scrollTo(0, 0);
  box.querySelector('p').textContent = 'Your turn.'; box.querySelector('.line i').style.transform = 'none';
  controls('<button type="button" class="on" data-t="mine">' + (saved.sample ? 'Make my card' : 'Back to my card') + '</button><button type="button" data-t="again">Again</button><button type="button" data-t="close">Close</button>');
  box.querySelector('[data-t=mine]').focus({ preventScroll: true });
}
function close() { run++; waits = []; if (at < STEPS.length) restore(); B.classList.remove('big', 'touring'); box.remove(); box = null; A.draw(true); }
TC.tour = function () {
  if (box) return;
  still = TC.still(); saved = JSON.parse(JSON.stringify(A.S)); A.hush(true); start();
};
function start() {
  A.S = { d: TC.fields.reduce(function (d, f) { d[f] = ''; return d; }, {}), o: Object.assign({}, TC.OPTIONS), tone: 'plain', script: 't', list: '', sample: true };
  if (!box) {
    box = document.createElement('section'); box.className = 'tour'; box.setAttribute('aria-label', 'Tour'); box.innerHTML = '<div class="in"><div class="line"><i></i></div><p aria-live="polite"></p><div class="ctl"></div></div>'; B.appendChild(box); B.classList.add('touring');
    box.addEventListener('click', function (e) {
      var t = e.target.closest('[data-t]'); if (!t) return; t = t.dataset.t;
      if (t === 'pause') { paused = !paused; playing(); box.querySelector('[data-t=pause]').focus(); }
      if (t === 'next') { if (at + 1 < STEPS.length) go(at + 1); else end(); }
      if (t === 'back' && at) go(at - 1);
      if (t === 'skip') end();
      if (t === 'again') { A.hush(true); start(); }
      if (t === 'close') { close(); scrollTo(0, 0); }
      if (t === 'mine') { var s = A.S.sample; close(); if (s) $('mine').click(); else scrollTo(0, 0); }
    });
    last = 0; requestAnimationFrame(tick);
  }
  A.fill(); go(0);
}
/* touching the tool pauses the tour */
document.addEventListener('pointerdown', function (e) { if (box && !paused && !still && at < STEPS.length && !box.contains(e.target)) { paused = true; playing(); } });
document.addEventListener('keydown', function (e) { if (box && e.key === 'Escape') { if (at < STEPS.length) end(); else close(); } });
$('playTour').onclick = TC.tour;
function byHash() { if (location.hash === '#tour') { history.replaceState(null, '', location.pathname); TC.ready.then(TC.tour); } }
window.addEventListener('hashchange', byHash); byHash();
})(window.TC = window.TC || {});
;