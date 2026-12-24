/* core.js */
/* core.js: small helpers used by every BestBits page. Classic script, nothing to build. */
(function (BB) {
'use strict';

/* Everything a visitor types goes through esc() before it is put in the page. */
BB.esc = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};
BB.clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
BB.ease = function (x) { x = BB.clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); };

/* Lower case, no accents, straight quotes: the form in which the rules read a sentence. */
BB.norm = function (s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u2019\u2018\u02bc`\u00b4]/g, "'").replace(/[\u201c\u201d\u00ab\u00bb]/g, '"')
    .replace(/[\s\u00a0\u202f]+/g, ' ').trim();
};
/* A steady number between 0 and 1 for any text: the same text always gives the same number. */
BB.hash = function (s) {
  var h = 2166136261; s = String(s);
  for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 1540483477); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
};
function two(n) { return (n < 10 ? '0' : '') + n; }
/* 252.4 -> 4:12 (or 1:04:12) */
BB.clock = function (t) {
  t = Math.max(0, Math.floor(t + 0.0001)); var h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60;
  return h ? h + ':' + two(m) + ':' + two(s) : m + ':' + two(s);
};
/* 252.4 -> 00:04:12,400 (SRT) or 00:04:12.400 (VTT) */
BB.stamp = function (t, dot) {
  var ms = Math.max(0, Math.round(t * 1000));
  return two(Math.floor(ms / 3600000)) + ':' + two(Math.floor(ms / 60000) % 60) + ':' + two(Math.floor(ms / 1000) % 60) +
    (dot || ',') + ('00' + ms % 1000).slice(-3);
};
/* A safe, short file name. Accents are removed; other scripts are kept. */
BB.slug = function (s, max) {
  var a = BB.norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (a.length < 3) a = String(s).replace(/[\\\/:*?"<>|\s.\u0000-\u001f]+/g, '-').replace(/^-+|-+$/g, '');
  a = a.slice(0, max || 40).replace(/-+$/, '');
  return a || 'clip';
};
BB.isCJK = function (s) { return /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\uac00-\ud7af]/.test(s); };

/* Browser memory. It can be blocked (private window, embedded page), so every access is guarded. */
BB.store = {
  get: function (k) { try { var v = window.localStorage.getItem('bestbits.' + k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set: function (k, v) { try { window.localStorage.setItem('bestbits.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  clear: function () { try { Object.keys(window.localStorage).forEach(function (k) { if (k.indexOf('bestbits.') === 0) window.localStorage.removeItem(k); }); } catch (e) { /* nothing was kept */ } }
};

/* English or French page. ?fr or #fr in the address wins, then the last choice, then the browser. */
BB.pickLang = function () {
  var a = location.search + location.hash;
  if (/\bfr\b/.test(a)) return 'fr';
  if (/\ben\b/.test(a)) return 'en';
  return BB.store.get('lang') || (/^fr\b/i.test(navigator.language || '') ? 'fr' : 'en');
};

/* Contact. The address is put together here so that robots do not collect it from the page. */
BB.address = function () { return ['gleplingardquenette', 'gmail.com'].join('@'); };
BB.mailto = function (subject, body) {
  return 'mailto:' + BB.address() + '?subject=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body.replace(/\r?\n/g, '\r\n')) : '');
};
/* Copies text; done(true) if it worked. Falls back to the old way on pages opened from disk. */
BB.copy = function (text, done) {
  function old() {
    var a = document.createElement('textarea'), ok = false; a.value = text; a.setAttribute('readonly', '');
    a.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;font-size:16px'; document.body.appendChild(a); a.select();
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    a.remove(); done(ok);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, old); else old();
};
})(window.BB = window.BB || {});
;
/* parse.js */
/* parse.js: turns a transcript into sentences with times.
   Reads .srt, .vtt (YouTube, Zoom, Riverside, Descript...), plain text with times such as 00:12:31,
   and the .json that some transcription programs write. Nothing leaves the browser. */
(function (BB) {
'use strict';
var T = '\\d{1,3}:\\d{2}(?::\\d{2})?(?:[.,:;]\\d{1,3})?';          // one time
var CJK_CHAR = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/;

/* 00:12:31, 12:31, 00:12:31,500, 01:02:03:12 (hours, minutes, seconds, frames) -> seconds */
BB.toSec = function (s) {
  var p = String(s).trim().replace(/;/g, ':').replace(',', '.').split(':').map(Number);
  if (p.some(isNaN)) return NaN;
  if (p.length === 4) return p[0] * 3600 + p[1] * 60 + p[2] + p[3] / 25;
  return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
};

function entities(s) {
  return s.replace(/&nbsp;/g, ' ').replace(/&#0?39;|&apos;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&lrm;|&rlm;/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}
function untag(s) { return entities(s.replace(/\{\\[^}]*\}/g, '').replace(/<\/?[a-zA-Z][^>]*>|<\d[\d:.]*>/g, '')); }

/* Notes such as [music] or (laughs) are not speech. [inaudible] is kept: it is a hole that somebody must check. */
var SOUND = /[\[(\uff08\u3010][^\])\uff09\u3011]{0,24}?(music|musique|laugh|\brires?\b|\brit\b|applau|silence|noise|\bbruits?\b|\bsighs?\b|soupir|\bcough|\btoux\b|jingle|g\u00e9n\u00e9rique|\bpause\b|clears throat|\u97f3\u4e50|\u97f3\u6a02|\u7b11|\u638c\u58f0|\u638c\u8072)[^\])\uff09\u3011]{0,24}[\])\uff09\u3011]/gi;
function speech(s) { return s.replace(SOUND, ' ').replace(/[\u266a\u266b\u266c]+/g, ' ').replace(/[\u200b-\u200f\u2028\u2029\ufeff]/g, '').replace(/\s+/g, ' ').trim(); }

/* ---------- 1. the four kinds of file ---------- */

function fromArrows(text) {                                     // SRT, VTT and anything else with "start --> end"
  var arrow = new RegExp('^\\s*\\[?\\s*(' + T + ')\\s*--?>\\s*(' + T + ')\\s*\\]?\\s*(.*)$'), cues = [], cur = null;
  text.split('\n').forEach(function (line) {
    var m = arrow.exec(line);
    if (m) {
      if (cur && cur.lines.length > 1 && /^\d+$/.test(cur.lines[cur.lines.length - 1].trim())) cur.lines.pop();   // the number of this cue
      cur = { s: BB.toSec(m[1]), e: BB.toSec(m[2]), lines: [] }; cues.push(cur);
      if (m[3] && !/^(align|position|line|size|vertical|region):/.test(m[3])) cur.lines.push(m[3]);
    } else if (!line.trim()) { if (cur && cur.lines.length) cur = null; }
    else if (cur) cur.lines.push(line);
  });
  // YouTube repeats the previous line at the top of the next cue: drop the repeats
  var rep = 0, last = '';
  cues.forEach(function (c) { var l = c.lines.map(untag); if (l.length && l[0].trim() && l[0].trim() === last) rep++; if (l.length) last = l[l.length - 1].trim(); });
  if (cues.length > 6 && rep / cues.length > 0.3) {
    last = '';
    cues.forEach(function (c) {
      var l = c.lines.filter(function (x) { return untag(x).trim(); });
      while (l.length && untag(l[0]).trim() === last) l.shift();
      if (l.length) last = untag(l[l.length - 1]).trim();
      c.lines = l;
    });
  }
  return cues.filter(function (c) { return c.lines.length && c.e >= c.s; });
}

function fromText(text) {                                       // plain text with times
  var lead = new RegExp('^\\s*[\\[(<]?\\s*(' + T + ')\\s*(?:(?:-|\u2013|\u2014|>|to)+\\s*(' + T + ')\\s*)?[\\])>]?\\s*[-\u2013\u2014|:]?\\s*(.*)$');
  var after = new RegExp('^\\s*([^\\d\\s\\[(][^\\[(:.!?]{0,40}?)\\s*(?:[\\[(]\\s*(' + T + ')\\s*[\\])]\\s*:?\\s*(.*)|\\s[-\u2013|]?\\s*(' + T + ')\\s*)$');
  var inline = new RegExp('[\\[(]\\s*(' + T + ')\\s*[\\])]'), cues = [], cur = null, prev = -1;
  function open(t, end, who, rest) {
    if (isNaN(t) || t < prev - 1) return false;                 // times only go forward: this was not a time mark
    prev = t; cur = { s: t, e: end > t ? end : null, who: who || null, lines: [] }; cues.push(cur); add(rest); return true;
  }
  function add(s) {
    var m; s = s || '';
    while ((m = inline.exec(s))) {
      var head = s.slice(0, m.index), t = BB.toSec(m[1]), rest = s.slice(m.index + m[0].length);
      if (t < prev - 1 || !cur) { s = head + rest; continue; }
      if (head.trim()) cur.lines.push(head);
      prev = t; cur = { s: t, e: null, who: null, lines: [] }; cues.push(cur); s = rest;
    }
    if (s.trim() && cur) cur.lines.push(s);
  }
  text.split('\n').forEach(function (line) {
    if (!line.trim()) return;
    var m = lead.exec(line);
    if (m && open(BB.toSec(m[1]), m[2] ? BB.toSec(m[2]) : 0, null, m[3])) return;
    m = after.exec(line);
    if (m && open(BB.toSec(m[2] || m[4]), 0, m[1].trim(), m[3])) return;
    add(line);
  });
  return cues.filter(function (c) { return c.lines.length; });
}

function fromJSON(text) {
  var j; try { j = JSON.parse(text); } catch (e) { return null; }
  var a = Array.isArray(j) ? j : j && (j.segments || j.cues || j.transcript || j.results);
  if (!Array.isArray(a)) return null;
  var num = function () { for (var i = 0; i < arguments.length; i++) { var v = arguments[i]; if (typeof v === 'number') return v; if (typeof v === 'string' && v) return /:/.test(v) ? BB.toSec(v) : parseFloat(v); } return NaN; };
  var cues = a.map(function (x) {
    if (!x || typeof x !== 'object') return null;
    var c = { s: num(x.start, x.startTime, x.start_time, x.from), e: num(x.end, x.endTime, x.end_time, x.to), who: x.speaker ? String(x.speaker) : null, lines: [String(x.text || x.body || x.content || '')] };
    if (Array.isArray(x.words) && x.words.length) {
      var w = x.words.map(function (y) { return { t: String(y.word || y.text || '').trim(), s: num(y.start), e: num(y.end) }; });
      if (w.every(function (y) { return y.t && y.e >= y.s; })) c.exact = w;
    }
    return c;
  }).filter(function (c) { return c && !isNaN(c.s) && c.lines[0].trim(); });
  return cues.length ? cues : null;
}

/* ---------- 2. who speaks ---------- */

var NOTNAME = /^(note|look|listen|remember|question|answer|example|result|warning|fact|step|part|chapter|ps|nb|exemple|attention|resultat|reponse|regardez|ecoutez|par exemple|conclusion|the (question|answer|result|problem|truth|point)|la (question|reponse|verite)|le (probleme|resultat))$/;
var GENERIC = /^(speaker|host|guest|interviewer|interviewee|intervenant|intervenante|animateur|animatrice|invitee?|journaliste|locuteur|locutrice|voix|q|a|r|主持人|嘉宾|嘉賓|受访者|主持)[\s#]*\d*$/;
var PREFIX = /^[-\u2013\u2022\s]*(?:>>+\s*)?(?:\[([^\]\d:]{2,30}(?:\s\d+)?)\]\s*:?\s+|([A-Z\u00c0-\u00d6\u00d8-\u00de\u3400-\u9fff][^:\uff1a.!?\u3002]{0,58}?)\s*(?::\s+|\uff1a\s*))(?=\S)/;
function prefix(line) {
  var m = PREFIX.exec(line); if (!m) return null;
  var name = (m[1] || m[2]).trim(), n = BB.norm(name);
  if (name.split(/\s+/).length > 6 || NOTNAME.test(n)) return null;
  return { name: name, len: m[0].length };
}
function speakers(cues) {
  var seen = {}, dash = 0;
  cues.forEach(function (c) {
    c.lines = c.lines.map(function (l) {
      var v = /<v(?:\.[\w.-]+)?\s+([^>]+)>/.exec(l);
      if (v) { c.who = entities(v[1]).trim(); }
      return l;
    });
    c.lines.forEach(function (l) { l = untag(l); var p = prefix(l); if (p) seen[p.name] = (seen[p.name] || 0) + 1; else if (/^\s*(-|\u2013|>>)\s*\S/.test(l)) dash++; });
  });
  var names = Object.keys(seen), small = names.length > 1 && cues.length <= 40, known = {};
  names.forEach(function (n) {
    if (seen[n] > 1 || (small && !/\s/.test(n)) || GENERIC.test(BB.norm(n)) || /^\S+(\s+(de|du|van|von|le|la|di|da|el|bin))?(\s+[A-Z\u00c0-\u00de][\w\u00c0-\u017f'\u2019.-]*)+$/.test(n)) known[n] = 1;
  });
  return { known: known, dash: dash };
}

/* ---------- 3. words with times ---------- */

/* Splits text into words. French punctuation stays with its word (hard space). Chinese is split into real words when the browser can. */
var seg = null; try { if (window.Intl && Intl.Segmenter) seg = new Intl.Segmenter('zh', { granularity: 'word' }); } catch (e) { seg = null; }
BB.tokens = function (text) {
  text = String(text).replace(/[\u00a0\u202f\s]+/g, ' ').trim();
  if (!text) return [];
  text = text.replace(/ ([?!:;\u00bb%\u20ac\u2026]+)(?=[\s.,]|$)/g, '\u00a0$1').replace(/\u00ab /g, '\u00ab\u00a0').replace(/ ([-\u2013\u2014/&+]) /g, '\u00a0$1 ');
  var out = [];
  text.split(' ').forEach(function (chunk) {
    if (!chunk) return;
    if (!CJK_CHAR.test(chunk)) { out.push({ t: chunk, sp: true }); return; }
    var parts = seg ? Array.from(seg.segment(chunk), function (x) { return x.segment; }) : (chunk.match(/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]|[^\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]+/g) || []);
    var first = true;
    parts.forEach(function (p) {
      if (!first && /^[\s\u3000-\u303f\uff00-\uff0f\uff1a-\uff20\uff3b-\uff40\uff5b-\uff65\u2014\u2026"'\u201d\u2019.,!?;:)\]]+$/.test(p) && !/^[\u201c\u2018\u300c\u300e\u300a\uff08]$/.test(p)) { out[out.length - 1].t += p; return; }
      if (!first && /^[\u201c\u2018\u300c\u300e\u300a\uff08]$/.test(out[out.length - 1].t)) { out[out.length - 1].t += p; return; }
      out.push({ t: p, sp: first }); first = false;
    });
  });
  if (out.length) out[0].sp = true;
  return out;
};
/* How long a word takes to say, in "letters". A comma and a full stop take time too. */
function weight(t) {
  var cjk = (t.match(/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/g) || []).length, dig = (t.match(/\d/g) || []).length, n = t.replace(/[^\p{L}\p{N}]/gu, '').length;
  return 2 + cjk * 3.4 + dig * 3 + Math.max(0, n - cjk - dig);
}
function rest(t) { return /[.!?\u2026\u3002\uff01\uff1f]["'\u201d\u2019\u00bb)]*$/.test(t) ? 7 : /[,;:\uff0c\uff1b\uff1a\u3001]$/.test(t) ? 3 : 0; }
var PER_SEC = 17;                                               // "letters" a second in ordinary speech, both languages
BB.sayTime = function (toks) { return toks.reduce(function (a, k) { return a + weight(k.t) + rest(k.t); }, 0) / PER_SEC; };
/* Gives every word of a piece of text its start and end, between two known times. */
BB.timeWords = function (toks, s, e) {
  var sum = toks.reduce(function (a, k, i) { return a + weight(k.t) + (i < toks.length - 1 ? rest(k.t) : 0); }, 0) || 1, u = (e - s) / sum, t = s;
  toks.forEach(function (k, i) { k.s = t; k.e = t + weight(k.t) * u; t = k.e + (i < toks.length - 1 ? rest(k.t) * u : 0); });
  if (toks.length) toks[toks.length - 1].e = e;
  return toks;
};

/* ---------- 4. sentences ---------- */

var ABBR = /^(mr|mrs|ms|dr|prof|st|sr|jr|vs|no|nos|vol|etc|approx|dept|est|fig|gen|gov|inc|ltd|co|corp|mt|e\.g|i\.e|m|mm|mme|mlle|mgr|me|cf|ex|p|pp|env|av|bd|art|u\.s|u\.k|a\.m|p\.m|[a-z])\.$/;
function endsSentence(t, next) {
  if (/[\u3002\uff01\uff1f]["'\u201d\u2019\u300d\u300f\u300b)]*$/.test(t)) return true;
  if (!/[.!?\u2026]["'\u201d\u2019\u00bb)\]]*$/.test(t)) return false;
  if (/[!?]/.test(t.slice(-3))) return !next || !/^[a-z\u00e0-\u00ff]/.test(next);
  if (/(\.\.\.|\u2026)["'\u201d\u2019\u00bb)]*$/.test(t)) return !next || !/^[a-z\u00e0-\u00ff]/.test(next);
  if (ABBR.test(BB.norm(t).replace(/^["'(]+/, '')) && next) return false;
  return true;
}

/* Reads any transcript. Returns { ok, why } or { ok, kind, cues, guessed, notes }. */
BB.parse = function (raw, opt) {
  opt = opt || {};
  var text = String(raw || '').replace(/^\ufeff/, '').replace(/\r\n?/g, '\n').replace(/\u0000/g, '');
  if (!text.trim()) return { ok: false, why: 'empty' };
  if (/^\s*\{\\rtf/.test(text)) return { ok: false, why: 'rtf' };
  if (/^(PK\u0003|%PDF|\u00d0\u00cf|ID3|RIFF|\ufffd{2})/.test(text) || (text.slice(0, 2000).match(/[\ufffd\u0001-\u0008\u000e-\u001f]/g) || []).length > 20) return { ok: false, why: 'binary' };
  text = text.replace(/^(\d{1,2}:\d\d:\d\d\.\d{3}),(\d{1,2}:\d\d:\d\d\.\d{3})\s*$/gm, '$1 --> $2');   // .sbv, another subtitle file
  var cues = null, kind = 'text', guessed = false;
  if (/^\s*[\[{]/.test(text) && !/^\s*\[\s*\d/.test(text)) { cues = fromJSON(text); if (cues) kind = 'json'; }
  if (!cues && new RegExp(T + '\\s*--?>\\s*' + T).test(text)) { cues = fromArrows(text); kind = /^\s*WEBVTT/.test(text) ? 'vtt' : 'srt'; }
  if (!cues || !cues.length) { cues = fromText(text); kind = 'text'; }
  if (cues.length < 2 && !(cues.length && cues[0].e)) {
    if (!opt.guess) return { ok: false, why: text.split(/\s+/).length < 12 ? 'short' : 'notimes' };
    // no times at all: guess them from the number of words, one line or paragraph at a time
    var t0 = 0; guessed = true; kind = 'guess';
    cues = text.split(/\n+/).filter(function (l) { return l.trim(); }).map(function (l) {
      var d = BB.sayTime(BB.tokens(l)) * 1.06 + 0.35, c = { s: t0, e: t0 + d - 0.35, lines: [l] }; t0 += d; return c;
    });
    if (opt.total > 5 && t0 > 0) cues.forEach(function (c) { c.s *= opt.total / t0; c.e *= opt.total / t0; });
  }
  cues.sort(function (a, b) { return a.s - b.s; });
  return { ok: true, kind: kind, cues: cues, guessed: guessed };
};

/* Builds the episode: people, sentences, words. */
BB.episode = function (p, meta) {
  var sp = speakers(p.cues), people = [], byName = {}, words = [], who = -1, turn = 0, notes = [];
  function person(n) { n = n.replace(/\s+/g, ' ').trim().slice(0, 60); if (byName[n] == null) { byName[n] = people.length; people.push({ name: n, words: 0, asks: 0 }); } return byName[n]; }
  p.cues.forEach(function (c, ci) {
    if (c.who) { var w0 = person(c.who); if (w0 !== who) { who = w0; turn++; } }
    // a cue can hold two speakers, one per line
    var parts = [];
    c.lines.forEach(function (l) {
      var exact = /<\d[\d:.]*>/.test(l) ? l : null; l = untag(l);
      var pre = prefix(l), chg = false, nw = null;
      if (pre && sp.known[pre.name]) { nw = person(pre.name); l = l.slice(pre.len); exact = null; }
      else if (sp.dash > 1 && /^\s*(-|\u2013|>>)\s*\S/.test(l)) { chg = true; l = l.replace(/^\s*(-|\u2013|>>)\s*/, ''); }
      l = speech(l); if (!l) { if (nw != null) parts.push({ who: nw, text: '' }); return; }
      var lastPart = parts[parts.length - 1];
      if (nw == null && !chg && lastPart && !exact && !lastPart.exact) lastPart.text += (/[\u3400-\u9fff]$/.test(lastPart.text) && /^[\u3400-\u9fff]/.test(l) ? '' : ' ') + l;
      else parts.push({ who: nw, chg: chg, text: l, exact: exact });
    });
    var next = p.cues[ci + 1], all = 0;
    parts.forEach(function (q) { q.toks = BB.tokens(q.text); q.len = BB.sayTime(q.toks); all += q.len; });
    var e = c.e;
    if (e == null || isNaN(e)) {                                // only a start is known
      var room = next ? next.s - c.s : Infinity;
      e = room <= all * 1.7 ? next.s - Math.min(0.12, room * 0.1) : c.s + all * 1.12;
    } else if (next && e > next.s && next.s > c.s) e = next.s;   // overlapping cues
    if (!(e > c.s)) e = c.s + Math.max(0.2, all);
    var t = c.s;
    parts.forEach(function (q) {
      if (q.who != null && q.who !== who) { who = q.who; turn++; } else if (q.chg) turn++;
      if (!q.toks.length) return;
      var end = t + (e - t) * (all ? q.len / all : 1), list;
      all -= q.len;
      if (c.exact && parts.length === 1) list = c.exact.map(function (x) { return { t: x.t, sp: true, s: x.s, e: x.e }; });
      else if (q.exact) list = exactWords(q.exact, t, end);
      else list = BB.timeWords(q.toks, t, end);
      list.forEach(function (w, i) { w.who = who; w.turn = turn; w.cue = i === list.length - 1; words.push(w); });
      t = end;
    });
  });
  if (!words.length) return null;

  // Is there any punctuation? Automatic captions often have none: then cut at the pauses.
  var stops = words.reduce(function (a, w, i) { return a + (endsSentence(w.t, words[i + 1] && words[i + 1].t) ? 1 : 0); }, 0);
  var bare = words.length > 60 && stops / words.length < 1 / 70;
  if (bare) notes.push('bare');
  if (p.guessed) notes.push('guessed');
  var sents = [], cur = null;
  words.forEach(function (w, i) {
    var n = words[i + 1];
    if (!cur) cur = { i: sents.length, who: w.who, turn: w.turn, words: [] };
    cur.words.push(w);
    var gap = n ? n.s - w.e : 99, len = cur.words.length;
    var stop = !n || n.turn !== w.turn || endsSentence(w.t, n.t) || gap > 2.5 ||
      (bare && ((gap >= 0.3 && len >= 6) || (w.cue && len >= 14) || len >= 26)) || len >= 90;
    if (stop) { sents.push(cur); cur = null; }
    delete w.cue;
  });
  sents.forEach(function (s, i) {
    s.s = s.words[0].s; s.e = s.words[s.words.length - 1].e;
    s.gap = i + 1 < sents.length ? Math.max(0, sents[i + 1].words[0].s - s.e) : 99;
    s.text = BB.join(s.words);
    if (s.who >= 0) { people[s.who].words += s.words.length; if (/[?\uff1f]/.test(s.text)) people[s.who].asks++; }
  });
  var ep = { sents: sents, people: people, dur: sents[sents.length - 1].e, kind: p.kind, notes: notes, guessed: !!p.guessed, words: words.length, bare: bare };
  Object.keys(meta || {}).forEach(function (k) { ep[k] = meta[k]; });
  ep.lang = language(sents);
  // the guest is the person who talks most
  ep.main = people.length ? people.reduce(function (b, x, i) { return x.words > people[b].words ? i : b; }, 0) : -1;
  return ep;
};
/* YouTube puts a time inside the line for each word. */
function exactWords(line, s, e) {
  var out = [], t = s;
  line.split(/<(\d[\d:.]*)>/).forEach(function (bit, i) {
    if (i % 2) { var x = BB.toSec(bit); if (!isNaN(x) && x >= t - 0.01) { out.forEach(function (w) { if (w.e == null) w.e = Math.max(w.s + 0.05, x); }); t = x; } return; }
    BB.tokens(speech(untag(bit))).forEach(function (k) { out.push({ t: k.t, sp: true, s: t, e: null }); });
  });
  out.forEach(function (w, i) { if (w.e == null) w.e = Math.max(w.s + 0.05, e); if (i && w.s < out[i - 1].s) w.s = out[i - 1].s; });
  return out;
}
BB.join = function (ws) { return ws.map(function (w, i) { return (i && w.sp ? ' ' : '') + w.t; }).join(''); };

function language(sents) {
  var en = 0, fr = 0, cjk = 0, n = 0;
  for (var i = 0; i < sents.length && n < 1500; i += Math.max(1, Math.floor(sents.length / 150))) {
    var s = sents[i]; n += s.words.length; if (BB.isCJK(s.text)) cjk++;
    en += (s.text.match(/\b(the|and|of|to|is|was|it|that|you|in)\b/gi) || []).length;
    fr += (BB.norm(s.text).match(/\b(le|la|les|des|est|et|que|qui|une|dans|pas|vous|je|c'est|du|un|de)\b/g) || []).length;
  }
  if (cjk > 3 && cjk > en / 8 && cjk > fr / 8) return 'zh';
  if (Math.max(en, fr) < n * 0.03) return 'other';
  return fr > en ? 'fr' : 'en';
}

/* The sample interview as a normal .srt file: it is read exactly like a visitor's own file. */
BB.sampleSRT = function (lang) {
  return BB.samples[lang].lines.trim().split('\n').map(function (l, i) {
    var m = /^(\S+) (\S+) (.*)$/.exec(l);
    return (i + 1) + '\r\n' + BB.stamp(+m[1]) + ' --> ' + BB.stamp(+m[2]) + '\r\n' + m[3] + '\r\n';
  }).join('\r\n');
};
})(window.BB = window.BB || {});
;
/* pick.js */
/* pick.js: finds the moments that can stand alone as a clip.
   There is no artificial intelligence here: these are fixed rules, written in advance, for English and French.
   They read the words and the times. They cannot hear a laugh or a silence, which is why a person decides in the end. */
(function (BB) {
'use strict';

/* All patterns are tested on BB.norm(text): lower case, no accents, straight quotes. */
var LEX = {
  en: {
    // starts in the middle of a thought
    hard: /^(and so|as (i|we|you) (said|say|was saying|were saying|mentioned)|like i (said|say|was saying|mentioned)|so (yeah|yes|anyway)|anyway|which (is|was|means|brings)|that's (why|because|the same)|and (then|that|this|it|they|he|she)|but (that|then|it|yeah|in)|because|exactly|absolutely|totally|definitely|yeah,? (and|so|but)|for example|for instance|going back|coming back|on that note|me too|same here|also)\b/,
    soft: /^(and|but|so|or|then|well|yeah|yes|no|nope|sure|of course|okay|ok|oh|ah|um|uh|hmm|mm|like|you know|i mean|plus|actually|right|thanks|thank you)\b/,
    // the first word points at something the new viewer has not heard
    pron: /^(it|it's|it'll|it'd|they|they're|they've|they'd|he|he's|she|she's|this|that|that's|these|those|his|her|its|their|them|him)\b/,
    tail: /\b(that|it|this|those|them|there)\s?\?$/,
    strong: /\b(never|nobody|no one|everyone|everybody|every|always|most (people|of us)|the (biggest|worst|best|only|first|last|hardest|smallest|truth|problem|secret|reason|mistake|difference|trick)|my (biggest|worst|best|first|whole)|wrong|mistake|myth|impossible|nothing|can't|cannot|stop|more [a-z]+ than|more than|less than|better than|the most|exists? because|thousands|millions|hate|love|afraid|scared|fail(ed|ure|s)?|died?|dead|lost|broke|quit|fired|bankrupt|beautiful|terrible|enemy|surprise)\b/g,
    contrast: [/\b(the opposite|on the contrary|instead of|rather than|not because|even though|although)\b/, /\bbut\b/, /\b(however|instead|yet)\b/, /\b(people|everyone|everybody|most of us|they all) (often |always )?(think|thinks|thought|imagine|say|says|expect|believe|assume)\b/, /\b(isn't|wasn't|aren't|weren't|it's not|is not|was not) (a|an|the|just|about|because|weak|true|enough)\b/, /\b(more|less) [a-z]+ .{0,24}than\b/],
    story: [/\b(in )?(january|february|march|april|may|june|july|august|september|october|november|december) (18|19|20)\d\d\b/, /\bin (18|19|20)\d\d\b/, /\bwhen i was [a-z]+\b/, /\bone (day|night|morning|evening|summer|winter|afternoon)\b/, /\b(\w+ (years|days|weeks|months|minutes|hours)|the next (day|morning|week)) (ago|later|after)\b/, /\bthat (day|night|morning|evening|afternoon|summer|winter|year)\b/, /\b(i remember|the first time|suddenly|back then|at the time|last (year|summer|winter|week|month|night)|once,)\b/],
    past: /\b([a-z]{2,}ed|was|were|had|went|said|told|got|came|took|saw|fell|felt|thought|found|knew|left|heard|made|gave|broke|ran|stood|hung|drove|began|met|lost|won|sold|bought|wrote|spoke|asked)\b/g,
    house: /\b(welcome (back )?to|subscribe|sponsor(s|ed)?|leave (us )?a (review|rating)|follow us|link in the|show notes|thanks for (listening|having|joining|watching)|thank you (so much|for (listening|having|joining|watching|coming))|see you next (week|time|month)|my guest today|our guest today|today's guest|patreon|newsletter|promo code|discount code|before we (start|begin)|let's take a (short )?break|if you enjoyed)\b/,
    back: /\b(as (i|we|you) (said|was saying|were saying|mentioned)|like (i|we|you) (said|mentioned)|you mentioned|we talked about|i mentioned|we've covered|we just said|earlier (in|we|you|i|today))\b/,
    filler: /\b(um+|uh+|erm*|you know|i mean|sort of|kind of|basically|literally)\b/g,
    numw: /^(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(-[a-z]+)?|hundreds?|thousands?|millions?|billions?|dozens?|half|twice|double|triple)$/,
    numq: /^(about|around|almost|nearly|over|under|only|just|more|than|at|least|some|roughly|approximately)$/,
    numa: /^(and|a|an|point|per|percent|cent)$/,
    small: /^(the|a|an|of|to|in|on|at|for|with|from|by|and|or|but|as|is|are|was|were|be|my|your|his|her|its|our|their|this|that|these|those|very|so|not|no|every|each|i|you|we|they|he|she|it|i'm|it's|don't|can't|than|if|when|because|who|which|has|have|had|will|would|can|could|do|did|does|just)$/,
    join: /^(and|but|or|because|that|which|who|when|where|while|if|so|than|as|to|of|in|on|at|for|with|from|by|under|over|into|like|before|after|between|across|without|until|about)$/,
    vocative: /^(so|and|but|well|okay|ok|now|then|yes|no|yeah|look|listen|right|oh|you know|i mean|actually|honestly|because|also|anyway|as i said)[,\s]+/i,
    openq: /^(is it true|can you tell (me|us)|could you tell (me|us)|tell (me|us)|would you say|do you know|did you know)( that)?[,\s]+/i
  },
  fr: {
    hard: /^(et donc|et puis|et (c'est|ca|la|ensuite|apres|du coup)|donc (oui|voila|du coup)|comme (je|on|tu|vous) (le |l'ai |l'a |l'avez |viens de |)?(dit|dis|disais|disait|dire)|comme je te disais|du coup|bref|voila|enfin bref|c'est (pour ca|pour cela|pourquoi)|ce qui (fait|est|veut)|parce que?|parce qu'|exactement|absolument|tout a fait|carrement|par exemple|d'ailleurs|sinon|pareil|moi aussi|aussi|et (il|elle|ils|elles|on)|mais (ca|la|il|elle))\b/,
    soft: /^(et|mais|donc|alors|ou|puis|ben|bah|bon|oui|ouais|non|si|euh|enfin|en fait|ok|okay|d'accord|ah|oh|hum|apres|merci|bien sur)\b/,
    pron: /^(il|elle|ils|elles|ca|cela|ce|c'est|c'etait|celui|celle|ceux|celles|leurs?|son|sa|ses|lui|eux)\b/,
    tail: /\b(ca|cela|il|elle|ils|elles|la)\s?\?$/,
    strong: /\b(jamais|personne|tout le monde|toujours|chaque|la plupart|le (plus|pire|seul|premier|dernier|vrai|secret|probleme)|la (seule|premiere|derniere|verite|vraie|pire|difference|raison)|l'erreur|erreur|mythe|impossible|rien|on ne peut pas|il ne faut pas|arretez?|plus [a-z]+ que|plus que|moins que|mieux que|existe (grace|a cause)|milliers|millions|deteste|adore|peur|echec|rate|mort[es]?|perdu|casse|faillite|beau|belle|terrible|ennemi|surprise)\b/g,
    contrast: [/\b(le contraire|au contraire|au lieu de|plutot que|pas parce que|alors que|meme si|contrairement)\b/, /\b(mais|pourtant|cependant|sauf que)\b/, /\b(on|les gens|tout le monde|beaucoup) (dit|disent|croit|croient|pense|pensent|imagine|imaginent) (souvent |toujours )?(que|qu')/, /\b(ce n'est|ce n'etait|c'est|c'etait) pas\b/, /\b(plus|moins) [a-z]+ .{0,24}\bqu(e|')\b/],
    story: [/\b(en )?(janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre) (18|19|20)\d\d\b/, /\ben (18|19|20)\d\d\b/, /\bquand j'(etais|avais) [a-z]+( ans)?\b/, /\bun (jour|soir|matin|ete|hiver|apres-midi)\b/, /\bil y a [a-z0-9-]+ (ans|jours|mois|semaines)\b/, /\b[a-z0-9-]+ (ans|jours|mois|semaines|minutes|heures) (plus tard|apres)\b/, /\bce (jour|soir|matin)-la\b/, /\bcette (nuit|annee|semaine)-la\b/, /\b(je me souviens|la premiere fois|soudain|tout a coup|a l'epoque|l'(annee|ete|hiver) dernier[e]?)\b/],
    past: /\b([a-z]{2,}(ait|aient|ais)|(a|ont|ai|as|est|sont|s'est) [a-z]+(e|es|i|is|it|u|us|ue|ert|int)|fut|furent)\b/g,
    house: /\b(bienvenue (dans|sur|a)|bon retour|abonnez-vous|abonne-toi|abonner|sponsor(ise)?|partenaire de|laissez (nous )?un (avis|commentaire)|(cinq|5) etoiles|merci (d'avoir ecoute|de (nous |m')?(avoir|ecouter|recevoir|suivre)|beaucoup)|merci d'etre|a la semaine prochaine|a tres vite|mon invitee?( du jour| aujourd'hui)?|notre invitee?|newsletter|code promo|avant de commencer|on se retrouve|si (cet episode|l'episode) vous a plu)\b/,
    back: /\b(comme (je|on|tu|vous) (le |l'ai |l'a |l'avez |viens de |)?(dit|dis|disais|disait|dire)|tu (disais|parlais)|vous (disiez|parliez)|on (en )?a (deja )?parle|tout a l'heure|je le disais|on vient de voir)\b/,
    filler: /\b(euh+|hein|du coup|en fait|genre|quoi,|tu vois|vous voyez|j'veux dire|je veux dire|voila)\b/g,
    numw: /^(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|dix-(sept|huit|neuf)|vingt|trente|quarante|cinquante|soixante|(vingt|trente|quarante|cinquante|soixante|quatre-vingts?)(-[a-z]+)+|quatre-vingts?|cents?|mille|milliers?|millions?|milliards?|dizaines?|douzaines?|centaines?|moitie|double|triple|demi|demie)$/,
    numq: /^(environ|presque|plus|moins|de|a|peine|quasiment|seulement|pres|d'environ|quelque)$/,
    numa: /^(et|pour|virgule)$/,
    small: /^(le|la|les|l'|un|une|des|du|de|d'|a|au|aux|en|dans|sur|sous|par|pour|avec|sans|et|ou|mais|que|qui|qu'|ce|cet|cette|ces|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|je|tu|il|elle|on|nous|vous|ils|elles|j'|c'est|ne|n'|se|s'|tres|plus|si|est|sont|a|ont|etait|avait|y|chaque|quand|comme)$/,
    join: /^(et|mais|ou|parce|que|qu'.*|qui|quand|ou|si|pour|dans|sur|sous|avec|sans|de|du|des|d'.*|a|au|aux|en|par|entre|vers|avant|apres|jusqu'.*|comme|dont|alors|puis|chez)$/,
    vocative: /^(alors|et|mais|donc|bon|ben|bah|ok|okay|d'accord|oui|non|écoute|écoutez|ecoute|ecoutez|en fait|du coup|enfin|puis|voilà|tu sais|vous savez|parce que|aussi|bref|ah|oh)[,\s]+/i,
    openq: /^(est-ce (que c'est )?vrai qu(e |')|c'est vrai qu(e |')|dis-(moi|nous)[,\s]+|dites-(moi|nous)[,\s]+|racontez?-(moi|nous)[,\s]+|est-ce que tu peux (me |nous )?dire )/i
  }
};
BB.lex = function (lang) { return lang === 'fr' ? LEX.fr : LEX.en; };

/* First words of a sentence, for the screen. */
function head(s, n) { var w = s.words.slice(0, n); var t = BB.join(w).replace(/[,;:.]+$/, ''); return t + (s.words.length > n && !/[?!]$/.test(t) ? '\u2026' : ''); }
BB.head = head;

/* ---------- 1. mark every sentence once ---------- */

/* Is word i the start of a number phrase? Returns the number of words in it, with the word it counts ("twelve centimetres"). */
function numberAt(ws, i, L) {
  var bare = function (w) { return BB.norm(w.t).replace(/^["'(]+|[.,;:!?"')\u00a0]+$/g, ''); };
  var a = bare(ws[i]); if (!(L.numw.test(a) || /^[$\u00a3\u20ac\u00a5]?(us\$|hk\$)?\d[\d.,:/]*(%|k|m|st|nd|rd|th|e|er|eme)?$/.test(a))) return 0;
  var n = 1;
  while (i + n < ws.length && !/[.,;:!?]$/.test(ws[i + n - 1].t)) {
    var b = bare(ws[i + n]);
    if (L.numw.test(b) || /^\d/.test(b)) { n++; continue; }
    if (L.numa.test(b) && i + n + 1 < ws.length) {
      var c = bare(ws[i + n + 1]), d = ws[i + n + 2] ? bare(ws[i + n + 2]) : '';
      if (L.numw.test(c)) { n += 2; continue; }
      if (/^(a|an)$/.test(c) && L.numw.test(d)) { n += 3; continue; }
      if (/^(per|pour)$/.test(b) && /^cent$/.test(c)) { n += 2; continue; }
    }
    break;
  }
  if (i + n < ws.length && !/[.,;:!?]$/.test(ws[i + n - 1].t) && !L.small.test(bare(ws[i + n])) && !L.join.test(bare(ws[i + n]))) n++;
  if (i + n + 1 < ws.length && bare(ws[i + n]) === 'et' && /^demie?$/.test(bare(ws[i + n + 1]))) n += 2;   // "deux millimètres et demi"
  return n;
}
BB.numberAt = numberAt;

BB.mark = function (ep) {
  var L = BB.lex(ep.lang), bareNo = /^(1[89]|20)\d\d$/;
  ep.sents.forEach(function (s) {
    var n = BB.norm(s.text), f = s.f = { n: n, len: s.words.length };
    f.q = /[?\uff1f]["')\s]*$/.test(n);
    f.hard = L.hard.test(n); f.soft = !f.hard && L.soft.test(n); f.pron = !f.q && L.pron.test(n);
    f.tail = f.q && L.tail.test(n);
    f.house = L.house.test(n); f.back = L.back.test(n);
    f.strong = (n.match(L.strong) || []).length;
    f.punch = f.len <= 9 && f.len >= 3 && !f.q;
    f.fill = (n.match(L.filler) || []).length;
    f.past = (n.match(L.past) || []).length;
    f.hole = /\[(inaudible|unclear|crosstalk|inintelligible|incomprehensible)|\(inaudible/.test(n);
    f.done = /[.!?\u2026\u3002\uff01\uff1f]["'\u201d\u2019\u00bb)\u300d]*$/.test(s.text) || ep.bare;
    f.con = null; L.contrast.some(function (r) { var m = r.exec(n); if (m) f.con = m[0]; return m; });
    f.sto = null; L.story.some(function (r) { var m = r.exec(n); if (m) f.sto = m[0]; return m; });
    // the most telling number of the sentence, not a year
    f.num = null;
    for (var i = 0; i < s.words.length; i++) {
      var k = numberAt(s.words, i, L); if (!k) continue;
      var t = BB.join(s.words.slice(i, i + k)), only = BB.norm(t).replace(/[^\w]/g, '');
      if (k === 1 && (bareNo.test(only) || (/^(double|half|demi|demie)$/.test(only)))) continue;
      if (/^\d+$/.test(only) && k === 1 && +only < 2) continue;
      if (!f.num || k >= f.num.k) f.num = { i: i, k: k, t: t.replace(/[.,;:!?\u00a0]+$/, '') };
      i += k - 1;
    }
  });
  return ep;
};

/* ---------- 2. judge one stretch of the episode, from sentence a to sentence b ---------- */

BB.RULES = { open: true, number: true, contrast: true, story: true, min: 20, max: 60, n: 6 };

/* The words around a marker, for the screen: "but it's closer to the opposite" */
function around(s, mark) {
  var ws = s.words, n = 0, m = mark.split(' ')[0], i;
  for (i = 0; i < ws.length; i++) if (BB.norm(ws[i].t).replace(/^["'(]+/, '').indexOf(m) === 0) { n = i; break; }
  var out = []; for (i = n; i < ws.length && out.length < 8; i++) { out.push(ws[i]); if (/[,.;:!?]$/.test(ws[i].t) && out.length > 2) break; }
  return BB.join(out).replace(/[,.;:]+$/, '');
}
BB.judge = function (ep, a, b, R) {
  var S = ep.sents, A = S[a], B = S[b], N = S[b + 1], d = B.e - A.s + 0.6, sc = 0, good = [], bad = [], i, s, f = A.f;
  R = R || BB.RULES;
  // --- how it opens
  var q = -1; for (i = a; i <= b && i < a + 3 && S[i].turn === A.turn; i++) if (S[i].f.q) { q = i; break; }
  if (q >= 0 && S[q].e - A.s > 11) q = -1;
  if (R.open) {
    if (q >= 0) { sc += q === a ? 3 : 2.4; if (S[q].f.len < 4) sc -= 1.5; good.push({ k: 'question', q: S[q].f.len < 17 ? S[q].text : head(S[q], 14) }); }
    else if (!f.hard && !f.soft && !f.pron && (f.strong || (f.punch && f.len < 8))) { sc += Math.min(2.4, 1.4 + 0.5 * f.strong); good.push({ k: 'strong', q: head(A, 14) }); }
  }
  if (f.hard) { sc -= 6; bad.push({ k: 'middle', q: head(A, 3) }); }
  else if (f.soft) { sc -= f.q ? 1 : 2.5; bad.push({ k: 'joined', q: A.words[0].t.replace(/[,.]$/, '') }); }
  else if (f.pron) { sc -= 1.6; bad.push({ k: 'pronoun', q: A.words[0].t.replace(/[,.]$/, '') }); }
  if (f.tail && q === a) { sc -= 1.6; bad.push({ k: 'pronoun', q: (/(\S+?)\s?\?["'\u201d]*$/.exec(A.text) || [0, A.words[A.words.length - 1].t])[1] }); }
  // --- what is inside
  var num = null, con = null, sto = null, past = 0, house = null, back = null, hole = false, fill = 0, words = 0, extraQ = null, talk = {}, turns = 1, oq = q >= 0 ? q : a;
  for (i = a; i <= b; i++) {
    s = S[i]; words += s.f.len; talk[s.who] = (talk[s.who] || 0) + s.e - s.s; past += s.f.past; fill += s.f.fill;
    if (i > a && s.turn !== S[i - 1].turn) turns++;
    if (s.f.num && (!num || s.f.num.k + s.f.strong > num.f.num.k + num.f.strong)) num = s;
    if (s.f.con && !con && i > oq) con = s;
    if (s.f.sto && (!sto || i <= a + 3) && !(sto && sto.f.sto.length >= s.f.sto.length)) sto = s;
    if (s.f.house) house = s; if (s.f.back && !back) back = s; if (s.f.hole) hole = true;
    if (s.f.q && i > oq && s.turn !== A.turn && s.f.len > 2 && !extraQ && s.who !== ep.main) extraQ = s;
  }
  if (R.number && num) { sc += 1.4; good.push({ k: 'number', q: num.f.num.t }); }
  if (R.contrast && con) { sc += 1.4; good.push({ k: 'contrast', q: around(con, con.f.con) }); }
  if (R.story && sto && past >= 3) { sc += 1.6; good.push({ k: 'story', q: around2(sto, sto.f.sto) }); }
  if (extraQ) { sc -= 3; bad.push({ k: 'second', q: head(extraQ, 9) }); }
  if (house) { sc -= 9; bad.push({ k: 'house', q: head(house, 6) }); }
  if (back) { sc -= 1; bad.push({ k: 'back', q: around(back, back.f.back ? (BB.lex(ep.lang).back.exec(back.f.n) || [''])[0] : '') }); }
  if (hole) { sc -= 2; bad.push({ k: 'hole' }); }
  if (words && fill / words > 0.04 && fill > 2) { sc -= 1; bad.push({ k: 'filler', n: fill }); }
  if (ep.people.length > 1) { var share = (talk[ep.main] || 0) / Math.max(0.1, d); if (share < 0.45) sc -= 1.5; else if (share > 0.7) sc += 0.4; }
  if (turns > 4) sc -= 0.4 * (turns - 4);
  // --- how it ends
  if (B.f.q && B.f.len > 2) { sc -= 3; bad.push({ k: 'asks', q: head(B, 9) }); }
  else if (!B.f.done) { sc -= 3; bad.push({ k: 'unfinished' }); }
  else if (N && N.turn === B.turn && N.gap !== 99 && (N.f.hard || N.f.soft || N.f.pron) && B.gap < 0.9) { sc -= 1.5; bad.push({ k: 'goeson', q: head(N, 4) }); }
  else if (ep.people.length > 1 && B.who !== ep.main && b > a) { sc -= 1.8; }   // the host has the last word: the clip ends flat
  else if (!N || N.turn !== B.turn) { sc += 2; good.push({ k: 'ends', who: N && N.who >= 0 && N.who !== B.who ? N.who : -1 }); }
  else if (B.gap >= 0.9) { sc += 1; good.push({ k: 'pause', n: B.gap }); }
  if (!B.f.q && (B.f.strong || B.f.punch) && !B.f.hard) sc += 0.6;
  // --- how long it lasts
  if (d < R.min - 0.05) { sc -= 3 + (R.min - d) / 4; bad.push({ k: 'short', n: d }); }
  else if (d > R.max + 0.5) { sc -= 3 + (d - R.max) / 6; bad.push({ k: 'long', n: d }); }
  else { if (d >= 24 && d <= 52) sc += 0.6; good.push({ k: 'length', n: d }); }
  return { score: sc, good: good, bad: bad, dur: d };
};
function around2(s, mark) {                                     // the date or time marker with its own words: "In December 1967"
  var ws = s.words.map(function (w) { return BB.norm(w.t).replace(/^["'(]+|[.,;:!?"')]+$/g, ''); }), m = mark.split(' ');
  for (var i = 0; i + m.length <= ws.length; i++) if (m.every(function (x, j) { return ws[i + j] === x; })) return BB.join(s.words.slice(i, i + m.length)).replace(/[.,;:!?]+$/, '');
  return mark;
}

/* ---------- 3. choose ---------- */

BB.choose = function (ep, R) {
  R = R || BB.RULES; var S = ep.sents, all = [], a, b;
  for (a = 0; a < S.length; a++) {
    if (S[a].f.house || !S[a].words.length) continue;
    var best = null;
    for (b = a; b < S.length; b++) {
      var d = S[b].e - S[a].s + 0.6; if (d > R.max + 0.5) break; if (d < R.min - 0.05) continue;
      var j = BB.judge(ep, a, b, R); if (!best || j.score > best.score + 1e-9) best = { a: a, b: b, score: j.score };
    }
    if (best) all.push(best);
  }
  all.sort(function (x, y) { return y.score - x.score || x.a - y.a; });
  var out = [], floor = 2.2;
  all.forEach(function (w) {
    if (out.length >= R.n || w.score < floor) return;
    if (out.every(function (o) { return w.b < o.a || w.a > o.b; })) out.push(w);
  });
  if (!out.length && all.length) out.push(all[0]);              // nothing convincing: still show the best one, with its faults
  if (!out.length && S.length) out.push({ a: 0, b: S.length - 1, score: 0 });
  out.forEach(function (w, i) { w.rank = i; });
  return out.sort(function (x, y) { return x.a - y.a; });
};

/* What was left out, and why. One line per question-and-answer that no clip uses. */
BB.leftOut = function (ep, clips, R, max) {
  R = R || BB.RULES; var S = ep.sents, blocks = [], cur = null;
  S.forEach(function (s, i) {
    var newBlock = !cur || (ep.main >= 0 && s.who !== ep.main && S[i - 1].who === ep.main) || (ep.people.length < 2 && s.e - S[cur.a].s > 45);
    if (newBlock) { cur = { a: i, b: i }; blocks.push(cur); } else cur.b = i;
  });
  return blocks.filter(function (k) { return clips.every(function (c) { return k.b < c.a || k.a > c.b; }); }).map(function (k) {
    var a = k.a; for (var i = k.a; i <= k.b; i++) if (S[i].f.q) { a = i; break; }
    if (S[k.a].f.house) a = k.a;
    var b = k.b; while (b > a && S[b].e - S[a].s > R.max) b--;
    var j = BB.judge(ep, a, b, R), order = ['house', 'middle', 'back', 'short', 'pronoun', 'joined', 'hole', 'asks', 'long', 'goeson'];
    var why = j.bad.slice().sort(function (x, y) { return (order.indexOf(x.k) + 99) % 99 - (order.indexOf(y.k) + 99) % 99; })[0] || { k: 'fewer' };
    return { a: a, b: b, why: why, score: j.score, text: head(S[a], 9) };
  }).sort(function (x, y) { return y.score - x.score; }).slice(0, max || 4).sort(function (x, y) { return x.a - y.a; });
};

/* ---------- 4. titles, description, search words ---------- */

function clean(t, L) {
  var p; t = t.replace(/^["\u201c\u201d\u00ab\s\u00a0]+/, '');
  do { p = t; t = t.replace(L.vocative, ''); } while (t !== p);
  return t.trim();
}
function finish(t, lang) {
  t = t.replace(/[\s\u00a0]*[.,;:\u2026\-\u2013]+$/, '').replace(/^["\u201c\u00ab\u00a0 ]+(?=[^"\u201d\u00bb]*$)/, '').replace(/["\u201d]$/, function (m, i, s) { return /["\u201c]/.test(s.slice(0, i)) ? m : ''; }).trim();
  return t.charAt(0).toLocaleUpperCase(lang) + t.slice(1);
}
var LONG = 74;
/* Three titles, each taken word for word from the clip. { t: text, k: where it comes from } */
BB.titles = function (ep, a, b) {
  var S = ep.sents, L = BB.lex(ep.lang), list = [], i;
  function add(t, k, sc) {
    var q = /[?\uff1f]\s*$/.test(t); t = finish(t, ep.lang); var n = t.length, cjk = BB.isCJK(t);
    if (n > LONG || n < (cjk ? 4 : 9) || (!cjk && t.split(/\s+/).length < 3)) return;
    var nn = BB.norm(t);
    if (!q && (L.hard.test(nn) || L.soft.test(nn))) return;
    if (!q && L.pron.test(nn)) sc -= 2.2;
    if (!q && /\b(it|that|them|him|this|ca|cela)$/.test(nn)) sc -= 1.2;
    if (n >= 18 && n <= 54) sc += 1;
    if (/["\u201c\u201d]/.test(t)) sc -= 0.6;
    if (/^d'/i.test(nn)) { t = finish(t.replace(/^d['\u2019]/i, ''), ep.lang); }
    list.push({ t: t, k: k, sc: sc, w: nn.split(/[^a-z0-9]+/).filter(function (x) { return x.length > 2; }) });
  }
  for (i = a; i <= b; i++) {
    var s = S[i], f = s.f, t = clean(s.text, L); if (!s.words.length || f.house) continue;
    var mine = ep.main < 0 || s.who === ep.main;
    if (f.q) {
      if (f.len < 4) continue;
      var u = t.replace(L.openq, ''); if (u !== t) add(u, 'question', 6 - (i - a) * 0.3 - (f.tail ? 2 : 0));
      else add(t, 'question', 6 - (i - a) * 0.3 - (f.tail ? 2 : 0));
      continue;
    }
    var base = (mine ? 1 : 0) + Math.min(2.4, f.strong * 1.1) + (f.con ? 0.5 : 0) + (i === b ? 0.8 : 0) + (/\b(my|i|mon|ma|je)\b/.test(f.n) ? 0.4 : 0);
    if (f.num) {
      add(t, 'number', base + 1.6);
      var from = f.num.i; while (from > 0 && L.numq.test(BB.norm(s.words[from - 1].t))) from--;
      var end = s.words.length; for (var j = f.num.i + 1; j < s.words.length; j++) if (/[,;:.]$/.test(s.words[j].t)) { end = j + 1; break; }
      if (from > 0 && !L.join.test(BB.norm((s.words[f.num.i + f.num.k] || { t: '' }).t))) add(BB.join(s.words.slice(from, end)), 'number', base + 0.9);
    }
    add(t, i === b ? 'last' : 'strong', base + 0.9);
    var parts = t.split(/[,;:]\s+/);
    if (parts.length > 1) parts.forEach(function (x, pi) { if (x.split(' ').length > 3 && !L.join.test(BB.norm(x.split(' ')[0]))) add(clean(x, L), 'strong', base + (pi ? 0 : 0.2)); });
  }
  list.sort(function (x, y) { return y.sc - x.sc; });
  var out = [];
  function take(test) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i]; if (test && !test(c)) continue;
      if (out.every(function (o) { var same = c.w.filter(function (x) { return o.w.indexOf(x) >= 0; }).length; return same / Math.max(1, Math.min(c.w.length, o.w.length)) < 0.6; })) { out.push(c); return; }
    }
  }
  take(function (c) { return c.k === 'question'; });
  take(function (c) { return c.k === 'strong' || c.k === 'last'; });
  take(function (c) { return c.k === 'number'; });
  while (out.length < 3) { var n0 = out.length; take(null); if (out.length === n0) break; }
  for (i = a; i <= b && out.length < 3; i++) {                  // last resort: the first words of a sentence
    var ws = S[i].words, x = '', y = 0; while (y < ws.length && (x + ws[y].t).length < 46) { x += (y && ws[y].sp ? ' ' : '') + ws[y].t; y++; }
    x = finish(clean(x, L), ep.lang) + (y < ws.length ? '\u2026' : '');
    if (x.length > 5 && out.every(function (o) { return o.t !== x; })) out.push({ t: x, k: 'first', w: [] });
  }
  return out.slice(0, 3).map(function (o) { return { t: o.t, k: o.k }; });
};

var STOP = {
  en: ' about after again also another around because been before being between both came come could does doing done down each even every ever first from gets getting give goes going gone good have having here into just know like little long look made make many maybe mean more most much must never next only other over people really right said same says should some something still such take than that their them then there these they thing things think this those through time told took under until upon very want wasn well went were what when where which while whole will with without would year years your didn doesn isn can don yes thank thanks mostly almost once upon yet '.trim(),
  fr: ' alors apres aussi autre avait avant avec avoir beaucoup bien cela celle celui cette chaque chose comme dans depuis dire disait dont elle elles encore entre etaient etait etre fait faire faut fois ils jamais juste leur leurs mais meme mieux moins nous parce parle pas pendant personne peut plus pour pourquoi presque puis quand quelque quelqu quoi rien sans sera sont sous sur tout toute toutes tous tres trop une vers voila voir votre vous vrai vraiment merci oui non c est etes ont ces ses mes les des aux que qui par peu gens truc trucs jour jours annee annees temps suis environ aucun aucune moi toi lui eux seulement ensemble aussi donc '.trim()
};
/* The words a viewer might search for: frequent in the clip and in the episode, and not ordinary words. */
BB.keywords = function (ep, a, b, n) {
  var stop = ' ' + STOP[ep.lang === 'fr' ? 'fr' : 'en'] + ' ';
  if (!ep.freq) {
    ep.freq = {}; ep.sents.forEach(function (s) { s.words.forEach(function (w) { var k = key(w.t); if (k) ep.freq[k] = (ep.freq[k] || 0) + 1; }); });
  }
  function key(t) { t = BB.norm(t).replace(/^(l|d|j|c|n|s|m|t|qu)'/, ''); if (stop.indexOf(' ' + t.replace(/[^a-z0-9-]/g, '') + ' ') >= 0 || /'|^est-ce/.test(t.replace(/'s\b/, ''))) return ''; t = t.replace(/'s$/, '').replace(/[^a-z0-9-]/g, ''); return t.length > 3 && !/^\d/.test(t) ? t.replace(/(?:ies)$/, 'y').replace(/([^s])s$/, '$1') : ''; }
  var c = {}, show = {}, L = BB.lex(ep.lang);
  for (var i = a; i <= b; i++) ep.sents[i].words.forEach(function (w) {
    var k = /n['\u2019]t$|['\u2019](re|ve|ll|d|m)$/i.test(w.t.replace(/[.,;:!?]+$/, '')) ? '' : key(w.t); if (!k || stop.indexOf(' ' + k + ' ') >= 0 || L.small.test(k) || L.numw.test(k)) return;
    c[k] = (c[k] || 0) + 1; var plain = w.t.replace(/^(l|d|j|c|n|s|m|t|qu)['\u2019]/i, '').replace(/['\u2019]s$/, '').replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
    if (!show[k] || (plain === plain.toLowerCase() && show[k] !== show[k].toLowerCase())) show[k] = plain;
  });
  return Object.keys(c).map(function (k) { return { k: k, v: c[k] * 2 + Math.min(ep.freq[k], 12) * 0.35 + (k.length > 6 ? 0.4 : 0) }; })
    .sort(function (x, y) { return y.v - x.v; }).slice(0, n || 6).map(function (x) { return show[x.k]; });
};
/* The person who talks most in the clip. */
BB.voice = function (ep, a, b) {
  var t = {}, best = -1; for (var i = a; i <= b; i++) { var s = ep.sents[i]; if (s.who >= 0) { t[s.who] = (t[s.who] || 0) + s.e - s.s; if (best < 0 || t[s.who] > t[best]) best = s.who; } }
  return best;
};
})(window.BB = window.BB || {});
;