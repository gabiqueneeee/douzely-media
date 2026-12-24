/* vcard.js */
/* TriCard: the contact file (.vcf, vCard 3.0). The short form goes inside the QR code. */
(function (TC) {
'use strict';
function esc(s) { return String(s || '').trim().replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1'); }
/* lines longer than 75 bytes are folded, never in the middle of a character */
function fold(line) {
  var out = '', n = 0;
  Array.from(line).forEach(function (c) { var b = TC.utf8(c).length; if (n + b > 74) { out += '\r\n '; n = 1; } out += c; n += b; });
  return out;
}
TC.fullName = function (d) { return [d.given, d.family].map(function (x) { return String(x || '').trim(); }).filter(Boolean).join(' '); };
TC.vcard = function (d, small) {
  var en = TC.fullName(d), zh = (d.nameT || d.nameS || '').trim(), L = ['BEGIN:VCARD', 'VERSION:3.0'];
  var add = function (k, v) { if (String(v || '').trim()) L.push(k + ':' + esc(v)); };
  L.push('N:' + (en ? esc(d.family) + ';' + esc(d.given) : esc(zh)) + ';;;');
  L.push('FN:' + esc([en, zh].filter(Boolean).join(' ') || d.company || d.email || 'Contact'));
  if (!small && zh && en) add('NICKNAME', d.nameS && d.nameS !== d.nameT && d.nameT ? d.nameT + ' / ' + d.nameS : zh);
  add('ORG', small ? d.company || d.companyT : [d.company, d.companyT || d.companyS].filter(Boolean).join(' '));
  add('TITLE', small ? d.title || d.titleT : [d.title, d.titleT || d.titleS].filter(Boolean).join(' '));
  var p = TC.tel(d.phone), w = TC.tel(d.whatsapp);
  if (p) L.push('TEL;TYPE=CELL:' + p);
  if (w && w !== p) L.push('TEL;TYPE=CELL:' + w);
  if (String(d.email || '').trim()) L.push((small ? 'EMAIL:' : 'EMAIL;TYPE=INTERNET,WORK:') + d.email.trim());
  if (TC.webLink(d.web)) L.push('URL:' + TC.webLink(d.web));
  var note = [];
  if (String(d.wechat || '').trim()) note.push('WeChat ID: ' + d.wechat.trim());
  if (w && !small) note.push('WhatsApp: ' + d.whatsapp.trim());
  if (!small && String(d.langs || '').trim()) note.push('Speaks: ' + d.langs.trim());
  add('NOTE', note.join('\n'));
  L.push('END:VCARD');
  return small ? L.join('\n') : L.map(fold).join('\r\n') + '\r\n';
};
})(window.TC = window.TC || {});
;
/* qr.js */
/* TriCard: QR code encoder. Byte mode, UTF-8, error correction M, versions 1 to 25.
   TC.qr(text) returns {version, size, mask, bytes, at(x, y)} or null when the text is too long. */
(function (TC) {
'use strict';
/* error correction level M: check bytes per block, and number of blocks, for versions 1 to 25 */
var CHECK = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28];
var BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21];
var MAX = 25;

/* arithmetic in the field of 256 elements used by the error correction */
var EXP = [], LOG = [];
(function () { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } })();
function mul(a, b) { return a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0; }

function utf8(s) {
  var out = [], e = encodeURIComponent(String(s).replace(/[\ud800-\udbff](?![\udc00-\udfff])|(^|[^\ud800-\udbff])[\udc00-\udfff]/g, '$1?'));
  for (var i = 0; i < e.length; i++) {
    if (e[i] === '%') { out.push(parseInt(e.substr(i + 1, 2), 16)); i += 2; } else out.push(e.charCodeAt(i));
  }
  return out;
}
TC.utf8 = utf8;

/* how many bytes fit in one version, data and check bytes together */
function rawBytes(v) {
  var n = (16 * v + 128) * v + 64;
  if (v > 1) { var a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v > 6) n -= 36; }
  return n >> 3;
}
function dataBytes(v) { return rawBytes(v) - CHECK[v] * BLOCKS[v]; }

/* the divisor used to make n check bytes */
function divisor(n) {
  var g = [1];
  for (var i = 0; i < n; i++) {
    var next = new Array(g.length + 1).fill(0);
    for (var j = 0; j < g.length; j++) { next[j] ^= g[j]; next[j + 1] ^= mul(g[j], EXP[i]); }
    g = next;
  }
  return g;
}
function checkBytes(data, n) {
  var g = divisor(n), r = data.concat(new Array(n).fill(0));
  for (var i = 0; i < data.length; i++) {
    var k = r[i];
    if (k) for (var j = 0; j < g.length; j++) r[i + j] ^= mul(g[j], k);
  }
  return r.slice(data.length);
}

function alignment(v) {
  if (v === 1) return [];
  var n = Math.floor(v / 7) + 2, step = Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, out = [6];
  for (var p = v * 4 + 10; out.length < n; p -= step) out.splice(1, 0, p);
  return out;
}
var MASK = [
  function (x, y) { return (x + y) % 2 === 0; },
  function (x, y) { return y % 2 === 0; },
  function (x) { return x % 3 === 0; },
  function (x, y) { return (x + y) % 3 === 0; },
  function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; },
  function (x, y) { return x * y % 2 + x * y % 3 === 0; },
  function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; },
  function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }
];

/* the standard's four penalty rules: lower is easier to scan */
function penalty(m, n) {
  var p = 0, dark = 0, x, y, i;
  function runs(get) {
    for (var a = 0; a < n; a++) {
      var line = '', run = 1;
      for (var b = 0; b < n; b++) {
        line += get(a, b) ? '1' : '0';
        if (b && line[b] === line[b - 1]) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1;
      }
      for (i = 0; i + 11 <= n; i++) { var s = line.substr(i, 11); if (s === '10111010000' || s === '00001011101') p += 40; }
    }
  }
  runs(function (a, b) { return m[a][b]; });
  runs(function (a, b) { return m[b][a]; });
  for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
    if (m[y][x]) dark++;
    if (x && y && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) p += 3;
  }
  return p + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
}

TC.qr = function (text) {
  var bytes = utf8(text), v = 1, i, j, x, y;
  while (v <= MAX && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > dataBytes(v) * 8) v++;
  if (v > MAX) return null;

  /* 1. the data as bits, then as bytes, filled up to the size of the version */
  var bits = '0100' + ('0000000000000000' + bytes.length.toString(2)).slice(v < 10 ? -8 : -16);
  bytes.forEach(function (b) { bits += ('0000000' + b.toString(2)).slice(-8); });
  var room = dataBytes(v) * 8;
  bits += '0000'.slice(0, Math.min(4, room - bits.length));
  while (bits.length % 8) bits += '0';
  var data = [];
  for (i = 0; i < bits.length; i += 8) data.push(parseInt(bits.substr(i, 8), 2));
  for (i = 0; data.length < room / 8; i++) data.push(i % 2 ? 0x11 : 0xec);

  /* 2. split into blocks, add check bytes, weave the blocks together */
  var nb = BLOCKS[v], ec = CHECK[v], raw = rawBytes(v), shortLen = Math.floor(raw / nb) - ec, longs = raw % nb, blocks = [], at = 0;
  for (i = 0; i < nb; i++) {
    var len = shortLen + (i >= nb - longs ? 1 : 0), d = data.slice(at, at + len); at += len;
    blocks.push({ d: d, c: checkBytes(d, ec) });
  }
  var all = [];
  for (i = 0; i <= shortLen; i++) blocks.forEach(function (b) { if (i < b.d.length) all.push(b.d[i]); });
  for (i = 0; i < ec; i++) blocks.forEach(function (b) { all.push(b.c[i]); });

  /* 3. the fixed patterns */
  var n = v * 4 + 17, m = [], fixed = [];
  for (y = 0; y < n; y++) { m.push(new Array(n).fill(false)); fixed.push(new Array(n).fill(false)); }
  function set(px, py, on) { if (px >= 0 && py >= 0 && px < n && py < n) { m[py][px] = !!on; fixed[py][px] = true; } }
  for (i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) {
    for (y = -4; y <= 4; y++) for (x = -4; x <= 4; x++) { var r = Math.max(Math.abs(x), Math.abs(y)); set(c[0] + x, c[1] + y, r !== 2 && r !== 4); }
  });
  var al = alignment(v);
  al.forEach(function (cx, a) { al.forEach(function (cy, b) {
    if ((a === 0 && b === 0) || (a === 0 && b === al.length - 1) || (a === al.length - 1 && b === 0)) return;
    for (y = -2; y <= 2; y++) for (x = -2; x <= 2; x++) set(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  }); });
  function format(mask) {
    var r = mask; for (var k = 0; k < 10; k++) r = (r << 1) ^ ((r >> 9) * 0x537);
    var f = (mask << 10 | r) ^ 0x5412, bit = function (k) { return f >> k & 1; };
    for (k = 0; k <= 5; k++) set(8, k, bit(k));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (k = 9; k < 15; k++) set(14 - k, 8, bit(k));
    for (k = 0; k < 8; k++) set(n - 1 - k, 8, bit(k));
    for (k = 8; k < 15; k++) set(8, n - 15 + k, bit(k));
    set(8, n - 8, true);
  }
  format(0);
  if (v >= 7) {
    var r = v; for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >> 11) * 0x1f25);
    var info = v << 12 | r;
    for (i = 0; i < 18; i++) { var q = n - 11 + i % 3, w = Math.floor(i / 3); set(q, w, info >> i & 1); set(w, q, info >> i & 1); }
  }

  /* 4. the data runs up and down in columns two wide, from the right */
  i = 0;
  for (var right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (var k = 0; k < n; k++) for (j = 0; j < 2; j++) {
      x = right - j; y = (right + 1 & 2) === 0 ? n - 1 - k : k;
      if (!fixed[y][x] && i < all.length * 8) { m[y][x] = !!(all[i >> 3] >> (7 - (i & 7)) & 1); i++; }
    }
  }

  /* 5. try the eight masks and keep the one that is easiest to scan */
  function flip(k) { for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) if (!fixed[a][b] && MASK[k](b, a)) m[a][b] = !m[a][b]; }
  var best = 0, low = Infinity;
  for (k = 0; k < 8; k++) { flip(k); format(k); var pen = penalty(m, n); if (pen < low) { low = pen; best = k; } flip(k); }
  flip(best); format(best);
  return { version: v, size: n, mask: best, bytes: bytes.length, at: function (px, py) { return m[py][px]; } };
};

/* the dark squares as rectangles: [x, y, width], one per run */
TC.qrRuns = function (q) {
  var out = [];
  for (var y = 0; y < q.size; y++) for (var x = 0; x < q.size; x++) if (q.at(x, y)) { var s = x; while (x + 1 < q.size && q.at(x + 1, y)) x++; out.push([s, y, x - s + 1]); }
  return out;
};
})(window.TC = window.TC || {});
;
/* zip.js */
/* TriCard: a small zip writer (files are stored, not compressed), CSV and file helpers. */
(function (TC) {
'use strict';
var TABLE = [];
for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; TABLE[n] = c >>> 0; }
function crc(b) { var r = 0xffffffff; for (var i = 0; i < b.length; i++) r = TABLE[(r ^ b[i]) & 255] ^ (r >>> 8); return (r ^ 0xffffffff) >>> 0; }

/* files: [{name, data}] where data is text or a Uint8Array. Returns the bytes of the zip file. */
TC.zip = function (files, when) {
  var parts = [], dir = [], at = 0, d = when || new Date();
  var time = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, day = Math.max(0, d.getFullYear() - 1980) << 9 | d.getMonth() + 1 << 5 | d.getDate();
  function head(sig, more) {
    var out = [], put = function (v, size) { for (var i = 0; i < size; i++) out.push(v >>> 8 * i & 255); };
    put(sig, 4); more(put); return new Uint8Array(out);
  }
  files.forEach(function (f) {
    var name = new Uint8Array(TC.utf8(f.name)), body = typeof f.data === 'string' ? new Uint8Array(TC.utf8(f.data)) : f.data, sum = crc(body), start = at;
    function common(put) { put(20, 2); put(0x0800, 2); put(0, 2); put(time, 2); put(day, 2); put(sum, 4); put(body.length, 4); put(body.length, 4); put(name.length, 2); put(0, 2); }
    var h = head(0x04034b50, common);
    parts.push(h, name, body); at += h.length + name.length + body.length;
    dir.push(head(0x02014b50, function (put) { put(20, 2); common(put); put(0, 2); put(0, 2); put(0, 2); put(0, 4); put(start, 4); }), name);
  });
  var size = dir.reduce(function (s, p) { return s + p.length; }, 0);
  dir.push(head(0x06054b50, function (put) { put(0, 4); put(files.length, 2); put(files.length, 2); put(size, 4); put(at, 4); put(0, 2); }));
  var all = parts.concat(dir), out = new Uint8Array(at + size + 22), p = 0;
  all.forEach(function (x) { out.set(x, p); p += x.length; });
  return out;
};

/* a file name made of plain letters: "Tomás Arrieta" becomes "tomas-arrieta" */
TC.slug = function (s, spare) {
  var t = String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/ø/g, 'o').replace(/ß/g, 'ss').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/ł/g, 'l').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50).replace(/-+$/, '');
  return t || spare || 'card';
};
TC.save = function (name, data, type) {
  var url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type: type || 'application/octet-stream' }));
  var a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
};
/* CSV that Excel opens correctly: byte order mark, quotes where needed, formulas made harmless */
TC.csv = function (rows) {
  return '\ufeff' + rows.map(function (r) {
    return r.map(function (v) { v = String(v == null ? '' : v); if (/^[=@\t]|^[+-](?![\d\s()-]*$)/.test(v)) v = "'" + v; return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',');
  }).join('\r\n') + '\r\n';
};
/* a pasted table: tabs from Excel, or commas or semicolons, with quoted cells */
TC.readTable = function (text) {
  text = String(text || '').replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
  var first = text.split('\n')[0] || '', sep = first.indexOf('\t') >= 0 ? '\t' : (first.split(';').length > first.split(',').length ? ';' : ','), rows = [], row = [], cell = '', q = false;
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
    else if (ch === '"' && cell === '') q = true;
    else if (ch === sep) { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  row.push(cell); rows.push(row);
  return rows.map(function (r) { return r.map(function (x) { return x.replace(/\s+/g, ' ').trim(); }); }).filter(function (r) { return r.some(Boolean); });
};
})(window.TC = window.TC || {});
;
/* card.js */
/* TriCard: draws the card. Every face is first a list of texts, shapes and codes in tenths of a millimetre
   (900 x 540 = 90 x 54 mm). The same list becomes an SVG (screen and print) or a picture (PNG). */
(function (TC) {
'use strict';
var W = 900, H = 540, M = 54, PAPER = '#fdfdfc', SEAL = '#cf3620';
TC.INKS = { slate: ['Slate blue', '#27394b'], green: ['Dark green', '#1f4437'], plum: ['Plum', '#4b2745'], black: ['Black', '#1c1e20'] };
TC.LAYOUTS = [
  ['centre', 'Centred', 'Quiet and classic.'],
  ['margin', 'Left margin', 'Labels in a column. Easy to read out.'],
  ['column', 'Vertical', 'The Chinese runs from top to bottom.'],
  ['blind', 'Blind stamp', 'One huge letter pressed into the paper.'],
  ['code', 'Big code', 'The easiest one to scan.'],
  ['solid', 'Solid colour', 'Ink over the whole side.']
];
var FONT = {
  name: '"Cormorant Garamond"', wide: 'Palatino,"Palatino Linotype",Georgia,"Times New Roman"', ui: 'Karla,"Helvetica Neue",Arial',
  t: '"Songti TC","Noto Serif CJK TC","Noto Serif TC",PMingLiU,MingLiU,serif', s: '"Songti SC","Noto Serif CJK SC","Noto Serif SC",SimSun,serif'
};
/* letters the embedded typeface does not have (Polish, Turkish, Vietnamese...) are set in a system face, whole line at once */
var OUTSIDE = /[^\u0000-\u00ff\u0131\u0152\u0153\u02c6\u02dc\u2000-\u206f\u20ac\u2122\u3000-\u303f\u3400-\u9fff\uf900-\uffef]/;
function family(kind, lang, str) { return (kind === 'ui' ? FONT.ui : OUTSIDE.test(str) ? FONT.wide : FONT.name) + ',' + FONT[lang === 's' ? 's' : 't']; }

var pen = null;
function width(str, size, w, fam, ls) {
  pen = pen || document.createElement('canvas').getContext('2d');
  pen.font = w + ' 100px ' + fam;
  return pen.measureText(str).width * size / 100 + (ls || 0) * Array.from(str).length;
}
function pieces(s) { return s.match(/[\u3000-\u303f\u3400-\u9fff\uf900-\uffef]|[^\s\-\u3000-\u303f\u3400-\u9fff\uf900-\uffef]+-?|-|\s+/g) || []; }

/* ---------- the list ---------- */
function List(lang) { this.lang = lang; this.items = []; this.notes = []; }
List.prototype.fit = function (str, o) {
  /* o: k, w, size, min, max (width), lines. Shrinks first, then breaks lines, then cuts and says so. */
  str = String(str || '').trim(); if (!o.raw) str = str.replace(/\s+/g, ' ');
  var self = this, fam = family(o.k, this.lang, str), w = o.w || 400, max = o.max, n = o.lines || 1, min = o.min || o.size, size;
  var wid = function (s, z) { return width(s, z, w, fam, (o.ls || 0) * z); };
  function wrap(z) {
    var out = [], cur = '';
    pieces(str).forEach(function (p) {
      if (cur && wid((cur + p).trim(), z) > max) { out.push(cur.trim()); cur = p.trim() ? p : ''; } else cur += p;
      while (wid(cur.trim(), z) > max && Array.from(cur).length > 1) { var a = Array.from(cur), i = a.length; while (i > 1 && wid(a.slice(0, i).join(''), z) > max) i--; out.push(a.slice(0, i).join('')); cur = a.slice(i).join(''); }
    });
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  /* whole words only while shrinking: a word that is too long asks for a smaller size first */
  var okWords = function (z) { return pieces(str).every(function (p) { return wid(p.trim(), z) <= max; }); };
  for (size = o.size; size >= min; size -= Math.max(0.5, o.size / 60)) if (wid(str, size) <= max) return { lines: str ? [str] : [], size: size, fam: fam, w: w, ls: o.ls };
  if (n > 1) for (size = o.size * 0.9; size >= min * 0.8; size -= 1) { var l = wrap(size); if (l.length <= n && okWords(size)) return { lines: l, size: size, fam: fam, w: w, ls: o.ls }; }
  size = n > 1 ? min * 0.8 : min; var all = n > 1 ? wrap(size) : [str], keep = all.slice(0, n), last = Array.from(keep[n - 1] || '');
  if (all.length > n || wid(last.join(''), size) > max) { while (last.length > 1 && wid(last.join('') + '…', size) > max) last.pop(); keep[n - 1] = last.join('').trim() + '…'; self.notes.push(o.what || str.slice(0, 24)); }
  return { lines: keep, size: size, fam: fam, w: w, ls: o.ls };
};
List.prototype.put = function (f, x, y, fill, a, more) {
  /* y is the baseline of the first line. Returns the baseline of the last one. */
  var step = f.size * (more && more.lead || 1.12), self = this;
  f.lines.forEach(function (s, i) { self.items.push(Object.assign({ is: 'text', x: x, y: y + i * step, s: s, size: f.size, w: f.w, fam: f.fam, fill: fill, a: a || 'start', ls: (f.ls || 0) * f.size, lang: self.lang }, more)); });
  return y + Math.max(0, f.lines.length - 1) * step;
};
List.prototype.path = function (d, fill, more) { this.items.push(Object.assign({ is: 'path', d: d, fill: fill }, more)); };
List.prototype.rect = function (x, y, w, h, fill) { this.path('M ' + x + ' ' + y + ' h ' + w + ' v ' + h + ' h ' + (-w) + ' z', fill); };
List.prototype.code = function (q, x, y, side, fill, back) {
  /* the quiet border of 4 squares is part of the size */
  var u = side / (q.size + 8); if (back) this.rect(x, y, side, side, back);
  this.items.push({ is: 'qr', q: q, x: x + 4 * u, y: y + 4 * u, u: u, fill: fill });
  this.unit = u / 10;
};

/* ---------- the seal: cut from the initials, with slightly uneven edges ---------- */
function random(seed) { var a = 7; for (var i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) >>> 0; return function () { a = (a + 0x6d2b79f5) >>> 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
TC.initials = function (d) {
  var f = function (s) { var c = Array.from(String(s || '').trim())[0] || ''; return c.toUpperCase(); };
  return (f(d.given) + f(d.family)) || f(d.nameT) || f(d.nameS) || f(d.company) || '';
};
List.prototype.seal = function (ini, x, y, side, shape, color, letter) {
  if (!ini) return;
  var r = random(ini + shape), tall = shape === 'tall', w = tall ? side * 0.62 : side, h = side, pts = [], i, j = function () { return (r() - 0.5) * side * 0.022; };
  if (tall) x += (side - w) / 2;
  function outline(gap) {
    var out = [], a = w / 2 - gap, b = h / 2 - gap, cx = x + w / 2, cy = y + h / 2;
    if (shape === 'round') { for (i = 0; i < 36; i++) { var t = i / 36 * Math.PI * 2; out.push([cx + Math.cos(t) * a + j(), cy + Math.sin(t) * b + j()]); } return out; }
    var c = side * 0.05;
    [[-a + c, -b], [-a / 3, -b], [a / 3, -b], [a - c, -b], [a, -b + c], [a, -b / 3], [a, b / 3], [a, b - c], [a - c, b], [a / 3, b], [-a / 3, b], [-a + c, b], [-a, b - c], [-a, b / 3], [-a, -b / 3], [-a, -b + c]].forEach(function (p) { out.push([cx + p[0] + j(), cy + p[1] + j()]); });
    return out;
  }
  var d = function (p) { return 'M ' + p.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L ') + ' z'; };
  this.path(d(outline(0)), color);
  this.path(d(outline(side * 0.055)) + ' ' + d(outline(side * 0.082)), letter, { even: true });
  var a = Array.from(ini), n = a.length, size = n < 2 ? side * 0.86 : tall ? side * 0.5 : shape === 'round' ? side * 0.5 : side * 0.6, fam = family('name', this.lang, ini), self = this, han = TC.hasHan(ini), cap = han ? 0.37 : 0.315;
  if (n > 1 && !tall) { var ww = width(ini, size, 700, fam, 0), room = w * (shape === 'round' ? 0.62 : 0.7); if (ww > room) size *= room / ww; }
  var t = function (s, cy) { self.items.push({ is: 'text', x: x + w / 2, y: cy + size * cap, s: s, size: size, w: 700, fam: fam, fill: letter, a: 'middle', ls: 0, lang: self.lang, plain: true }); };
  if (tall && n > 1) { t(a[0], y + h * 0.3); t(a[1], y + h * 0.71); } else t(ini, y + h / 2);
};

/* ---------- what goes on one side ---------- */
var LABEL = {
  en: { phone: 'Phone', whatsapp: 'WhatsApp', email: 'Email', wechat: 'WeChat', web: 'Web' },
  t: { phone: '電話', whatsapp: 'WhatsApp', email: '電郵', wechat: '微信', web: '網址' },
  s: { phone: '电话', whatsapp: 'WhatsApp', email: '邮箱', wechat: '微信', web: '网址' }
};
TC.LABEL = LABEL;
TC.content = function (d, lang) {
  var K = lang === 'en' ? '' : lang.toUpperCase(), g = function (f) { return String(d[f + K] || '').trim(); }, en = TC.fullName(d), L = LABEL[lang];
  var c = { lang: lang, zh: lang !== 'en', en: en, title: g('title'), company: g('company'), degrees: g('degrees'), langs: g('langs'), help: g('help') };
  c.name = lang === 'en' ? en || (d.nameT || d.nameS || '').trim() : g('name') || en;
  c.other = c.zh && g('name') ? en : '';
  if (c.zh && !c.company) c.company = String(d.company || '').trim();
  if (c.zh && !c.title) c.title = String(d.title || '').trim();
  c.rows = [];
  var p = String(d.phone || '').trim(), w = String(d.whatsapp || '').trim(), same = p && w && TC.tel(p) === TC.tel(w);
  if (p) c.rows.push(['phone', same ? L.phone + (c.zh ? ' / ' : ', ') + 'WhatsApp' : L.phone, p, same]);
  if (w && !same) c.rows.push(['whatsapp', L.whatsapp, w]);
  if (String(d.email || '').trim()) c.rows.push(['email', L.email, d.email.trim()]);
  if (String(d.wechat || '').trim()) c.rows.push(['wechat', L.wechat, d.wechat.trim()]);
  if (TC.webShort(d.web)) c.rows.push(['web', L.web, TC.webShort(d.web)]);
  return c;
};
TC.OPTIONS = { layout: 'centre', ink: 'slate', seal: 'square', code: 'zh', degrees: true, langs: false, back: 't' };

/* the stack of texts under a name */
function stack(P, c, o, x, y, max, ink, soft, a, big) {
  var z = c.zh, f;
  f = P.fit(c.name, { k: 'name', w: z ? 600 : 600, size: big, min: big * 0.55, max: max, lines: 2, ls: z && TC.hasHan(c.name) ? 0.08 : 0, what: 'the name' });
  y = P.put(f, x, y, ink, a, { lead: 0.98 });
  if (c.other) { f = P.fit(c.other, { k: 'name', w: 500, size: 34, min: 24, max: max, what: 'the name' }); y = P.put(f, x, y + 44, ink, a); }
  if (c.title) { f = P.fit(c.title, { k: 'name', w: z ? 500 : 600, size: z ? 33 : 37, min: 25, max: max, lines: 2, ls: z ? 0.04 : 0, what: 'the job title' }); y = P.put(f, x, y + (z ? 50 : 48), ink, a); }
  if (c.company) { f = P.fit(c.company, { k: z ? 'name' : 'ui', w: z ? 500 : 500, size: z ? 28 : 27, min: 21, max: max, lines: 2, ls: z ? 0.04 : 0, what: 'the company' }); y = P.put(f, x, y + 40, soft, a, { lead: 1.2 }); }
  if (o.degrees && c.degrees) { f = P.fit(c.degrees, { k: z ? 'name' : 'ui', w: 400, size: 24, min: 20, max: max, lines: 1, what: 'the degrees' }); y = P.put(f, x, y + 35, soft, a); }
  if (o.langs && c.langs) { f = P.fit(c.langs, { k: z ? 'name' : 'ui', w: 400, size: 24, min: 20, max: max, lines: 2, what: 'the languages' }); y = P.put(f, x, y + 35, soft, a); }
  return y;
}
/* contact lines, set upwards from the bottom. label: true puts the labels in their own column */
function lines(P, c, x, bottom, top, max, ink, soft, a, label) {
  var n = c.rows.length; if (!n) return bottom;
  var step = Math.min(35, (bottom - top) / Math.max(1, n - 1 + 0.8)), size = Math.min(25, step / 1.22), col = 0;
  if (step < 25) P.tight = true;
  if (label) c.rows.forEach(function (r) { col = Math.max(col, width(r[1], size, 400, family('ui', c.lang, r[1]), 0) + 22); });
  c.rows.forEach(function (r, i) {
    var y = bottom - (n - 1 - i) * step, need = r[0] === 'wechat' || r[0] === 'whatsapp', s = !label && need ? r[1] + ' ' + r[2] : r[2];
    if (label) P.put(P.fit(r[1], { k: 'ui', size: size, max: 400 }), x, y, soft, 'start');
    P.put(P.fit(s, { k: 'ui', w: 500, size: size, min: 17, max: max - col, what: 'the ' + { phone: 'phone number', whatsapp: 'WhatsApp number', email: 'email', wechat: 'WeChat ID', web: 'web address' }[r[0]] }), x + col, y, ink, a);
  });
  return bottom - (n - 1) * step - size;
}

var DRAW = {
  centre: function (P, c, o) {
    var ink = o.color, soft = o.soft, y;
    if (o.q) {
      /* both names share the first line, so that the code has room */
      if (c.other) {
        var one = P.fit(c.name, { k: 'name', w: 600, size: 74, min: 40, max: 400, ls: 0.08, what: 'the name' }), two = P.fit(c.other, { k: 'name', w: 500, size: 38, min: 24, max: 360, what: 'the name' });
        var w1 = width(one.lines[0], one.size, 600, one.fam, one.ls * one.size), w2 = width(two.lines[0], two.size, 500, two.fam, 0), x0 = 450 - (w1 + 22 + w2) / 2;
        P.put(one, x0, 116, ink); P.put(two, x0 + w1 + 22, 112, ink);
        stack(P, Object.assign({}, c, { name: '', other: '' }), o, 450, 118, 780, ink, soft, 'middle', 40);
      } else stack(P, c, o, 450, 112, 780, ink, soft, 'middle', 76);
      P.code(o.q, 332, 256, 236, ink);
      var half = Math.ceil(c.rows.length / 2), L = Object.assign({}, c, { rows: c.rows.slice(0, half) }), R = Object.assign({}, c, { rows: c.rows.slice(half) });
      lines(P, L, 320, 440, 340, 268, ink, soft, 'end'); lines(P, R, 580, 440, 340, 268, ink, soft, 'start');
    } else {
      if (o.seal !== 'none') P.seal(o.ini, 412, 50, 76, o.seal, SEAL, PAPER);
      y = stack(P, c, o, 450, (o.seal !== 'none' ? 216 : 176), 780, ink, soft, 'middle', c.zh ? 88 : 92);
      /* contact lines in pairs */
      var rows = [], i; for (i = 0; i < c.rows.length; i += 2) rows.push(c.rows.slice(i, i + 2));
      if (c.rows.length > 1 && c.rows.length % 2) rows = [c.rows.slice(0, 1)].concat(c.rows.slice(1).reduce(function (m, r, k) { if (k % 2) m[m.length - 1].push(r); else m.push([r]); return m; }, []));
      if (y > 372) { o.bottom = 505; }
      rows.forEach(function (r, k) {
        var s = r.map(function (v) { return v[0] === 'wechat' || v[0] === 'whatsapp' ? v[1] + ' ' + v[2] : v[2]; }).join('\u2003\u2003'), f = P.fit(s, { k: 'ui', w: 500, raw: true, size: 25, min: 17, max: 800, what: 'the contact details' });
        P.put(f, 450, (o.bottom || 486) - (rows.length - 1 - k) * 36, ink, 'middle');
      });
      if (y > (o.bottom || 486) - (rows.length - 1) * 36 - 24) P.tight = true;
    }
  },
  margin: function (P, c, o) {
    if (o.seal !== 'none') P.seal(o.ini, M, M, 104, o.seal, SEAL, PAPER);
    if (o.q) P.code(o.q, M - 12, 256, 242, o.color);
    P.rect(312, M, 1.6, H - 2 * M, o.soft);
    var y = stack(P, c, o, 350, c.zh ? 122 : 112, 496, o.color, o.soft, 'start', c.zh ? 84 : 80);
    lines(P, c, 350, 484, y + 34, 496, o.color, o.soft, 'start', true);
  },
  column: function (P, c, o) {
    var upright = c.zh && /^[\u3400-\u9fff\uf900-\ufaff]{2,5}$/.test(c.name.replace(/\s/g, '')), y;
    if (o.q) P.code(o.q, M - 12, M - 12, 246, o.color);
    if (upright) {
      var a = Array.from(c.name.replace(/\s/g, '')), size = Math.min(104, 300 / a.length), fam = family('name', c.lang, c.name), x = 846 - size / 2;
      a.forEach(function (ch, i) { P.items.push({ is: 'text', x: x, y: M + size * 0.86 + i * size * 1.08, s: ch, size: size, w: 600, fam: fam, fill: o.color, a: 'middle', ls: 0, lang: c.lang }); });
      if (o.seal !== 'none') P.seal(o.ini, x - 41, H - M - 82, 82, o.seal, SEAL, PAPER);
      x -= size / 2 + 44;
      /* title and company as columns; text with Latin letters stays horizontal */
      [[c.title, 35, 500], [c.company, 29, 400], [o.degrees ? c.degrees : '', 25, 400]].forEach(function (t) {
        var s = Array.from(t[0].replace(/\s/g, '')); if (!s.length) return;
        if (!/^[\u3400-\u9fff\uf900-\ufaff]+$/.test(s.join(''))) { (o.flat = o.flat || []).push(t); return; }
        var z = t[1], step = z * 1.14, most = Math.floor((H - 2 * M) / step), cols = Math.ceil(s.length / most); if (cols > 2) { z = (H - 2 * M) / 1.14 / Math.ceil(s.length / 2); step = z * 1.14; most = Math.ceil(s.length / 2); cols = 2; }
        s.forEach(function (ch, i) { P.items.push({ is: 'text', x: x - Math.floor(i / most) * z * 1.3, y: M + z * 0.86 + (i % most) * step, s: ch, size: z, w: t[2], fam: fam, fill: t[1] > 30 ? o.color : o.soft, a: 'middle', ls: 0, lang: c.lang }); });
        x -= z * 1.3 * (cols - 1) + z / 2 + 32;
      });
      var right = x - 6, top = o.q ? 318 : 230;
      (o.flat || []).forEach(function (t) { top = P.put(P.fit(t[0], { k: 'name', w: 500, size: t[1], min: 20, max: right - M, lines: 2, what: 'the company' }), M, top + 12, o.color) + 30; });
      if (c.other) { P.put(P.fit(c.other, { k: 'name', w: 600, size: 38, min: 24, max: right - M - (o.q ? 250 : 0), lines: 2, what: 'the name' }), o.q ? 306 : M, 84, o.color); }
      lines(P, c, M, 484, top, right - M, o.color, o.soft, 'start', true);
      return;
    }
    /* English side: given name over family name, against the right edge */
    var parts = c.zh ? [c.name] : [String(o.d.given || '').trim(), String(o.d.family || '').trim()].filter(Boolean), room = o.q ? 520 : 792;
    y = 58; if (!parts.length) parts = [c.name];
    parts.forEach(function (s) { var f = P.fit(s, { k: 'name', w: 600, size: 104, min: 48, max: room, lines: parts.length > 1 ? 1 : 2, what: 'the name' }); y = P.put(f, 846, y + f.size * 0.76, o.color, 'end', { lead: 0.95 }) + 12; });
    y += 34;
    [[c.title, 37, 600, 'name'], [c.company, 27, 500, 'ui'], [o.degrees ? c.degrees : '', 24, 400, 'ui'], [o.langs ? c.langs : '', 24, 400, 'ui']].forEach(function (t, i) {
      if (t[0]) y = P.put(P.fit(t[0], { k: t[3], w: t[2], size: t[1], min: 18, max: y > 330 && c.rows.length > 4 ? 400 : room, lines: i ? 1 : 2, what: ['the job title', 'the company', 'the degrees', 'the languages'][i] }), 846, y, i ? o.soft : o.color, 'end') + 37;
    });
    if (o.seal !== 'none') P.seal(o.ini, 750, 390, 96, o.seal, SEAL, PAPER);
    lines(P, c, M, 484, o.langs && c.langs ? y - 8 : 330, 480, o.color, o.soft, 'start', true);
  },
  blind: function (P, c, o) {
    var s = c.zh && TC.hasHan(c.name) ? Array.from(c.name)[0] : Array.from(o.ini).pop() || '', han = TC.hasHan(s), size = han ? 600 : 760, fam = family('name', c.lang, s);
    if (s) P.items.push({ is: 'text', x: han ? 612 : 640, y: han ? 490 : 270 + size * 0.32, s: s, size: size, w: 600, fam: fam, fill: PAPER, a: 'middle', ls: 0, lang: c.lang, press: true });
    var y = stack(P, c, o, M, c.zh ? 116 : 108, o.seal !== 'none' ? 690 : 780, o.color, o.soft, 'start', c.zh ? 70 : 68);
    if (o.q) P.code(o.q, 616, 256, 242, o.color, PAPER);
    if (o.seal !== 'none') P.seal(o.ini, 774, 50, 72, o.seal, SEAL, PAPER);
    lines(P, c, M, 484, y + 34, o.q ? 540 : 780, o.color, o.soft, 'start', true);
  },
  code: function (P, c, o) {
    if (o.q) P.code(o.q, 34, 84, 372, o.color);
    else if (o.seal !== 'none') P.seal(o.ini, 70, 120, 300, o.seal, SEAL, PAPER);
    var x = o.q || o.seal !== 'none' ? 440 : M, y = stack(P, c, o, x, c.zh ? 130 : 122, 846 - x, o.color, o.soft, 'start', c.zh ? 76 : 70);
    lines(P, c, x, 470, y + 34, 846 - x, o.color, o.soft, 'start');
  },
  solid: function (P, c, o) {
    P.items.push({ is: 'fill', fill: o.color });
    var white = '#ffffff', pale = '#dde4ea', z = c.zh, right = o.q ? 560 : 792, y = 96, f;
    if (o.q) P.code(o.q, 600, M, 246, o.color, '#ffffff');
    else if (o.seal !== 'none') P.seal(o.ini, 750, M, 96, o.seal, white, o.color);
    if (!o.q && o.seal !== 'none') right = 660;
    lines(P, Object.assign({}, c), M, 82 + 34 * (c.rows.length - 1), 42, right - 20, white, pale, 'start', true);
    f = P.fit(c.name, { k: 'name', w: 600, size: z ? 112 : 124, min: 56, max: 792, lines: 2, ls: z && TC.hasHan(c.name) ? 0.08 : 0, what: 'the name' });
    y = 484 - (f.lines.length - 1) * f.size * 0.95; P.put(f, M, y, white, 'start', { lead: 0.95 });
    y -= f.size * (z && TC.hasHan(c.name) ? 1.02 : 0.76) + 22;
    var up = [];
    if (o.langs && c.langs) up.push([c.langs, 24, 400, z ? 'name' : 'ui', pale]);
    if (o.degrees && c.degrees) up.push([c.degrees, 24, 400, z ? 'name' : 'ui', pale]);
    if (c.company) up.push([c.company, 28, 500, z ? 'name' : 'ui', pale]);
    if (c.title) up.push([c.title, z ? 34 : 38, z ? 500 : 600, 'name', white]);
    up.forEach(function (t) { P.put(P.fit(t[0], { k: t[3], w: t[2], size: t[1], min: 19, max: y > 345 ? 792 : right, what: 'a line above the name' }), M, y, t[4]); y -= t[1] + 9; });
    if (y < 60 + 34 * (c.rows.length - 1)) P.tight = true;
  }
};

/* builds one side. Returns {items, notes, unit, tight, label} */
TC.face = function (d, lang, opt) {
  var o = Object.assign({}, TC.OPTIONS, opt), c = TC.content(d, lang), P = new List(lang);
  o.d = d; o.color = (TC.INKS[o.ink] || TC.INKS.slate)[1]; o.soft = '#55616c'; o.ini = TC.initials(d);
  o.q = o.code === 'both' || (o.code === 'en') === (lang === 'en') && o.code !== 'off' ? TC.contactCode(d) : null;
  (DRAW[o.layout] || DRAW.centre)(P, c, o);
  P.label = [c.name, c.other, c.title, c.company].filter(Boolean).join(', ') || 'Empty card';
  P.version = o.q && o.q.version;
  return P;
};
var memo = {};
TC.contactCode = function (d) {
  if (!TC.fullName(d) && !d.nameT && !d.nameS && !d.phone && !d.email) return null;
  var s = TC.vcard(d, true); if (memo.s !== s) memo = { s: s, q: TC.qr(s) }; return memo.q;
};

/* ---------- as SVG ---------- */
TC.esc = function (s) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); };
var num = function (n) { return +n.toFixed(2); }, LANGS = { en: 'en', t: 'zh-Hant-HK', s: 'zh-Hans' };
function textTag(t, dx, dy, fill) {
  return '<text x="' + num(t.x + dx) + '" y="' + num(t.y + dy) + '" style="font-family:' + TC.esc(t.fam) + '" font-size="' + num(t.size) + '" font-weight="' + t.w + '" fill="' + fill + '"' + (t.a !== 'start' ? ' text-anchor="' + t.a + '"' : '') + (t.ls ? ' letter-spacing="' + num(t.ls) + '"' : '') + ' lang="' + LANGS[t.lang] + '" xml:space="preserve">' + TC.esc(t.s) + '</text>';
}
TC.qrPath = function (q, x, y, u) { return TC.qrRuns(q).map(function (r) { return 'M ' + num(x + r[0] * u) + ' ' + num(y + r[1] * u) + ' h ' + num(r[2] * u) + ' v ' + num(u) + ' h ' + num(-r[2] * u) + ' z'; }).join(' '); };
/* how: 'screen' (with the look of pressed paper) or 'print'. frame: 'card', 'bleed' or 'marks' */
TC.svg = function (P, how, frame) {
  var edge = frame === 'marks' ? 100 : frame === 'bleed' ? 30 : 0, out = [];
  P.items.forEach(function (t) {
    if (t.is === 'fill') out.push('<rect x="-30" y="-30" width="960" height="600" fill="' + t.fill + '"/>');
    else if (t.is === 'path') out.push('<path d="' + t.d + '" fill="' + t.fill + '"' + (t.even ? ' fill-rule="evenodd"' : '') + '/>');
    else if (t.is === 'qr') out.push('<path d="' + TC.qrPath(t.q, t.x, t.y, t.u) + '" fill="' + t.fill + '" shape-rendering="crispEdges"/>');
    else if (t.press) out.push(how === 'screen' ? textTag(t, -3, -3.4, '#b9c3cb') + textTag(t, -1.6, -1.8, '#d5dce1') + textTag(t, 3, 3.4, '#ffffff') + textTag(t, 0, 0, '#f3f5f6') : textTag(t, 0, 0, '#e9eced'));
    else out.push(textTag(t, 0, 0, t.fill));
  });
  if (frame === 'marks') {
    var m = []; [[0, -1], [900, 1]].forEach(function (a) { [[0, -1], [540, 1]].forEach(function (b) { m.push('M ' + (a[0] + a[1] * 40) + ' ' + b[0] + ' h ' + a[1] * 50, 'M ' + a[0] + ' ' + (b[0] + b[1] * 40) + ' v ' + b[1] * 50); }); });
    out.push('<path d="' + m.join(' ') + '" stroke="#000" stroke-width="1" fill="none"/>');
  }
  var clip = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [-edge, -edge, W + 2 * edge, H + 2 * edge].join(' ') + '" role="img" aria-label="' + TC.esc(P.label) + '"' + (frame !== 'card' ? ' width="' + (W + 2 * edge) / 10 + 'mm" height="' + (H + 2 * edge) / 10 + 'mm"' : '') + '>';
  /* everything outside the bleed is hidden, so a huge pressed letter never runs over the crop marks */
  if (frame === 'marks') { var marks = out.pop(); return clip + '<svg x="-30" y="-30" width="960" height="600" viewBox="-30 -30 960 600">' + out.join('') + '</svg>' + marks + '</svg>'; }
  return clip + out.join('') + '</svg>';
};

/* the seal alone */
TC.sealSvg = function (d, shape, cls) {
  var P = new List('t'); P.seal(TC.initials(d), 3, 3, 94, shape, SEAL, PAPER);
  return '<svg class="' + (cls || '') + '" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">' + P.items.map(function (t) { return t.is === 'path' ? '<path d="' + t.d + '" fill="' + t.fill + '"' + (t.even ? ' fill-rule="evenodd"' : '') + '/>' : textTag(t, 0, 0, t.fill); }).join('') + '</svg>';
};

/* ---------- as a picture ---------- */
TC.paint = function (P, perMm, bleed) {
  var e = bleed ? 30 : 0, k = perMm / 10, cv = document.createElement('canvas'), g; cv.width = Math.round((W + 2 * e) * k); cv.height = Math.round((H + 2 * e) * k);
  g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.setTransform(k, 0, 0, k, e * k, e * k);
  P.items.forEach(function (t) {
    g.fillStyle = t.press ? '#e9eced' : t.fill;
    if (t.is === 'fill') g.fillRect(-30, -30, 960, 600);
    else if (t.is === 'path') g.fill(new Path2D(t.d), t.even ? 'evenodd' : 'nonzero');
    else if (t.is === 'qr') { g.setTransform(1, 0, 0, 1, 0, 0); var X = function (v) { return Math.round((v + e) * k); }; TC.qrRuns(t.q).forEach(function (r) { var x0 = X(t.x + r[0] * t.u), y0 = X(t.y + r[1] * t.u); g.fillRect(x0, y0, X(t.x + (r[0] + r[2]) * t.u) - x0, X(t.y + (r[1] + 1) * t.u) - y0); }); g.setTransform(k, 0, 0, k, e * k, e * k); }
    else {
      g.font = t.w + ' ' + t.size + 'px ' + t.fam; g.textBaseline = 'alphabetic';
      if (!t.ls) { g.textAlign = t.a === 'middle' ? 'center' : t.a; g.fillText(t.s, t.x, t.y); }
      else { g.textAlign = 'start'; var x = t.x, all = width(t.s, t.size, t.w, t.fam, t.ls); if (t.a === 'middle') x -= all / 2; if (t.a === 'end') x -= all; Array.from(t.s).forEach(function (c) { g.fillText(c, x, t.y); x += width(c, t.size, t.w, t.fam, t.ls); }); }
    }
  });
  return cv;
};
TC.png = function (P, perMm, bleed) { return new Promise(function (ok) { TC.paint(P, perMm, bleed).toBlob(ok, 'image/png'); }); };
/* the typefaces must be ready before anything is measured */
TC.fontsReady = function () {
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  return Promise.all(['600 40px "Cormorant Garamond"', '500 25px Karla'].map(function (f) { return document.fonts.load(f, 'Ag'); })).catch(function () {});
};
})(window.TC = window.TC || {});
;
/* page.js */
/* TriCard: the personal page, written as one HTML file that needs nothing else. */
(function (TC) {
'use strict';
var X = {
  en: { code: 'en', tab: 'English', call: 'Call', mail: 'Email', wa: 'WhatsApp', wx: 'Copy WeChat ID', done: 'Copied', web: 'Website', save: 'Save my contact', help: function (h) { return 'I help ' + h.replace(/^i help /i, '').replace(/[.\s]+$/, '') + '.'; }, langs: 'Languages', degrees: 'Qualifications', scan: 'Scan to save my contact. It works without internet.', at: 'Hong Kong' },
  t: { code: 'zh-Hant-HK', tab: '繁體', call: '致電', mail: '電郵', wa: 'WhatsApp', wx: '複製微信號', done: '已複製', web: '網站', save: '儲存聯絡資料', help: function (h) { return '我協助' + h.replace(/[。.\s]+$/, '') + '。'; }, langs: '語言', degrees: '學歷', scan: '掃描即可儲存聯絡資料，無需上網。', at: '香港' },
  s: { code: 'zh-Hans', tab: '简体', call: '致电', mail: '邮件', wa: 'WhatsApp', wx: '复制微信号', done: '已复制', web: '网站', save: '保存联系人', help: function (h) { return '我协助' + h.replace(/[。.\s]+$/, '') + '。'; }, langs: '语言', degrees: '学历', scan: '扫码即可保存联系人，无需上网。', at: '香港' }
};
TC.pageHtml = function (d, o) {
  o = Object.assign({}, TC.OPTIONS, o);
  var e = TC.esc, ink = (TC.INKS[o.ink] || TC.INKS.slate)[1], en = TC.fullName(d), zh = (d.nameT || d.nameS || '').trim(), langs = ['en'], q = TC.contactCode(d);
  ['T', 'S'].forEach(function (K) { if (['name', 'title', 'company', 'help'].some(function (f) { return String(d[f + K] || '').trim(); })) langs.push(K.toLowerCase()); });
  var seal = o.seal !== 'none' && TC.initials(d) ? TC.sealSvg(d, o.seal, 'seal') + '\n' : '';
  var body = langs.map(function (k, i) {
    var c = TC.content(d, k), L = X[k], a = [], tel = TC.tel(d.phone), wa = TC.tel(d.whatsapp).replace('+', ''), web = TC.webLink(d.web), mail = String(d.email || '').trim();
    if (tel) a.push('<a href="tel:' + e(tel) + '"><b>' + L.call + '</b><span>' + e(d.phone.trim()) + '</span></a>');
    if (wa) a.push('<a href="https://wa.me/' + e(wa) + '" rel="noopener"><b>' + L.wa + '</b><span>' + e(d.whatsapp.trim()) + '</span></a>');
    if (mail) a.push('<a href="mailto:' + e(encodeURIComponent(mail).replace(/%40/g, '@')) + '"><b>' + L.mail + '</b><span>' + e(mail) + '</span></a>');
    if (String(d.wechat || '').trim()) a.push('<button type="button" class="wx" data-id="' + e(d.wechat.trim()) + '" data-done="' + L.done + '"><b>' + L.wx + '</b><span>' + e(d.wechat.trim()) + '</span></button>');
    if (web) a.push('<a href="' + e(web) + '" rel="noopener"><b>' + L.web + '</b><span>' + e(TC.webShort(d.web)) + '</span></a>');
    var facts = '';
    if (c.langs) facts += '<dt>' + L.langs + '</dt><dd>' + e(c.langs) + '</dd>';
    if (c.degrees) facts += '<dt>' + L.degrees + '</dt><dd>' + e(c.degrees) + '</dd>';
    return '<article id="v-' + k + '" lang="' + L.code + '"' + (i ? ' hidden' : '') + '>\n<h1>' + e(c.name || '?') + '</h1>\n' + (c.zh ? (c.other ? '<p class="other" lang="en">' + e(c.other) + '</p>\n' : '') : (zh ? '<p class="other" lang="zh-Hant-HK">' + e(zh) + '</p>\n' : '')) +
      '<p class="job">' + e(c.title) + (c.company ? '<br><span>' + e(c.company) + '</span>' : '') + '</p>\n' + (c.help ? '<p class="help">' + e(L.help(c.help)) + '</p>\n' : '') +
      '<p><a class="save" download="' + TC.slug(en || zh) + '.vcf" href="data:text/vcard;charset=utf-8,' + encodeURIComponent(TC.vcard(d)).replace(/'/g, '%27') + '">' + L.save + '</a></p>\n<div class="ways">' + a.join('\n') + '</div>\n' + (facts ? '<dl>' + facts + '</dl>\n' : '') + (q ? '<p class="scan">' + L.scan + '</p>\n' : '') + '</article>';
  }).join('\n');
  var tabs = langs.length > 1 ? '<nav aria-label="Language">' + langs.map(function (k, i) { return '<button type="button" data-v="' + k + '" lang="' + X[k].code + '" aria-pressed="' + !i + '">' + X[k].tab + '</button>'; }).join('') + '</nav>' : '';
  var css = '*{box-sizing:border-box} html{-webkit-text-size-adjust:100%} body{margin:0; background:' + ink + '; color:' + ink + '; font:17px/1.55 Karla,"Avenir Next","Segoe UI","PingFang HK","PingFang SC","Noto Sans CJK HK","Microsoft JhengHei",sans-serif; padding:20px 14px 40px}' +
    'main{max-width:560px; margin:0 auto; background:#fdfdfc; padding:26px 24px 30px; box-shadow:0 1px 0 #dfe4e6,0 2px 0 #cfd6da,0 3px 0 #b9c3ca,0 4px 0 #a9b4bc,0 24px 40px rgba(0,0,0,.35)}' +
    'nav{max-width:560px; margin:0 auto 14px; display:flex; gap:8px} nav button{flex:1; min-height:44px; border:1px solid #fff8; background:none; color:#fff; font:inherit; cursor:pointer} nav button[aria-pressed=true]{background:#fdfdfc; color:' + ink + '; font-weight:700}' +
    '.seal{width:74px; display:block; margin:0 0 18px} h1{font:600 clamp(38px,11vw,58px)/1.05 "Cormorant Garamond","Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Songti TC","Noto Serif CJK TC",serif; margin:0; overflow-wrap:anywhere} [lang=zh-Hans] h1{font-family:"Songti SC","Noto Serif CJK SC",SimSun,serif} [lang=zh-Hant-HK] h1{font-family:"Songti TC","Noto Serif CJK TC",PMingLiU,serif} [lang^=zh] h1{letter-spacing:.06em}' +
    '.other{font-size:21px; margin:6px 0 0} .job{font-size:20px; font-weight:600; margin:14px 0 0; line-height:1.4} .job span{font-weight:400; color:#55616c} .help{font-size:19px; margin:20px 0 0}' +
    '.save{display:block; text-align:center; background:' + ink + '; color:#fff; text-decoration:none; font-weight:700; padding:15px; margin:24px 0 12px} .ways{border-top:1px solid #c5ced6} .ways a,.ways button{display:flex; flex-wrap:wrap; justify-content:space-between; gap:0 14px; width:100%; text-align:left; font:inherit; color:inherit; background:none; border:0; border-bottom:1px solid #c5ced6; padding:12px 2px; min-height:48px; text-decoration:none; cursor:pointer} .ways span{overflow-wrap:anywhere; color:#55616c}' +
    'dl{margin:22px 0 0} dt{font-weight:700} dd{margin:0 0 10px} .scan{margin:22px 0 10px} .qr{display:block; width:210px; height:210px} a:focus-visible,button:focus-visible{outline:3px solid #cf3620; outline-offset:3px} @media print{body{background:none; padding:0} nav{display:none} main{box-shadow:none}}';
  var js = "(function(){ var b=document.querySelectorAll('nav button'),n=(navigator.language||'').toLowerCase(); function go(k){ var a=document.getElementById('v-'+k); if(!a)return; document.querySelectorAll('article').forEach(function(x){ x.hidden=x!==a}); b.forEach(function(x){ x.setAttribute('aria-pressed',x.getAttribute('data-v')===k)}); document.documentElement.lang=a.lang} b.forEach(function(x){ x.onclick=function(){ go(x.getAttribute('data-v'))}}); var h=location.hash.slice(1); go(h==='t'||h==='s'||h==='en'?h:/^zh/.test(n)?(/hant|tw|hk|mo/.test(n)?'t':'s'):'en'); document.querySelectorAll('.wx').forEach(function(x){ x.onclick=function(){ var v=x.getAttribute('data-id'),s=x.querySelector('span'),ok=function(){ s.textContent=x.getAttribute('data-done')+': '+v}; function old(){ var t=document.createElement('textarea'); t.value=v; document.body.appendChild(t); t.select(); try{ if(document.execCommand('copy'))ok()} catch(e){} t.remove()} navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(v).then(ok,old):old()}})})();";
  var qr = q ? '<svg class="qr" viewBox="-4 -4 ' + (q.size + 8) + ' ' + (q.size + 8) + '" role="img" aria-label="QR code with the contact"><path fill="' + ink + '" shape-rendering="crispEdges" d="' + TC.qrPath(q, 0, 0, 1) + '"/></svg>' : '';
  return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + e([en, zh].filter(Boolean).join(' ') || 'Contact') + '</title>\n<meta name="description" content="' + e([d.title, d.company].filter(Boolean).join(', ')) + '">\n<meta name="theme-color" content="' + ink + '">\n<style>' + css + '</style>\n</head>\n<body>\n' + tabs + '\n<main>\n' + seal + body + qr + '\n</main>\n<scr' + 'ipt>' + js + '</scr' + 'ipt>\n</body>\n</html>\n';
};
})(window.TC = window.TC || {});
;
/* words.js */
/* TriCard: profile text for LinkedIn, put together from the answers by fixed rules. Three tones. */
(function (TC) {
'use strict';
var trim = function (s) { return String(s || '').replace(/\s+/g, ' ').trim().replace(/[.。]+$/, ''); };
function cut(s, n) { if (Array.from(s).length <= n) return s; s = Array.from(s).slice(0, n - 1).join(''); return s.replace(/\s+\S*$/, '') + '…'; }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function list(s) { var a = s.split(/\s*[,;]\s*/).filter(Boolean); return a.length < 2 ? s : / and /.test(a[a.length - 1]) ? a.join(', ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
var anA = function (s) { return (/^((hr|mba|msc|seo)\b|[aeio]|u(?!ni|x|k|s))/i.test(s) && !/^(one|eu)/i.test(s) ? 'an ' : 'a ') + s; };
TC.TONES = { plain: 'Plain', warm: 'Warm', formal: 'Formal' };
TC.HEAD_MAX = 220; TC.ABOUT_MAX = 2600;

TC.profile = function (d, tone) {
  var v = {}; ['given', 'title', 'company', 'help', 'before', 'about', 'langs', 'degrees'].forEach(function (k) { v[k] = trim(d[k]); });
  var name = TC.fullName(d), job = v.title, at = v.company ? ' at ' + v.company : '', p = [], head = [];
  var help = v.help.replace(/^i help /i, ''), langs = list(v.langs);
  if (job || v.company) head.push(job ? job + at : v.company);
  if (help) head.push(tone === 'formal' ? 'Helping ' + help : 'I help ' + help);
  head.push(tone === 'warm' ? 'New in Hong Kong' : 'Hong Kong');
  if (tone === 'formal' && v.degrees) head.splice(1, 0, v.degrees);
  if (tone === 'plain') {
    p.push((help ? 'I help ' + help + '. ' : '') + (job ? 'I am ' + anA(job) + at + ' in Hong Kong.' : v.company ? 'I work at ' + v.company + ' in Hong Kong.' : 'I work in Hong Kong.'));
    if (v.before) p.push('I moved here from ' + v.before + '.');
    if (v.about) p.push('Ask me about ' + v.about + '.');
    if (langs) p.push('Languages: ' + langs + '.');
    if (v.degrees) p.push('Qualifications: ' + v.degrees + '.');
    p.push('The quickest way to reach me is a message here' + (trim(d.wechat) ? ' or on WeChat' : '') + '.');
  } else if (tone === 'warm') {
    p.push('Hello' + (v.given ? ', I’m ' + v.given : '') + '.' + (v.before ? ' I’ve just moved to Hong Kong from ' + v.before : ' I’ve just moved to Hong Kong') + (job ? ' to work as ' + anA(job) + at : v.company ? ' to work at ' + v.company : '') + '.');
    if (help) p.push('In short, I help ' + help + '.');
    if (v.about) p.push('If you would like to talk about ' + v.about + ', I would be glad to have a coffee.');
    if (langs) p.push('I speak ' + langs + '.');
    p.push('I am still learning my way around the city, so advice is welcome too.');
  } else {
    p.push((name || 'The holder of this profile') + ' is ' + (job ? anA(job) + at : v.company ? 'with ' + v.company : 'based') + ', ' + (job || v.company ? 'based in Hong Kong.' : 'in Hong Kong.'));
    if (help) p.push('The work: helping ' + help + '.');
    if (v.about) p.push('Subjects: ' + v.about + '.');
    if (v.before) p.push('Previously in ' + v.before + '.');
    if (v.degrees) p.push('Qualifications: ' + v.degrees + '.');
    if (langs) p.push('Languages: ' + langs + '.');
    p.push('Enquiries are welcome by message' + (trim(d.email) ? ' or by email at ' + trim(d.email) : '') + '.');
  }
  return { head: cut(head.map(cap).join(' | '), TC.HEAD_MAX), about: cut(p.join('\n\n').replace(/based, in/, 'based in'), TC.ABOUT_MAX) };
};

/* the Chinese draft uses only what the visitor typed in Chinese */
TC.profileZh = function (d, k, tone) {
  var K = k === 't' ? 'T' : 'S', T = k === 't', g = function (f) { return trim(d[f + K]); };
  var name = g('name') || TC.fullName(d), job = g('company') + g('title'), help = g('help'), p = [], head = [];
  if (job) head.push(g('company') && g('title') ? g('company') + ' ' + g('title') : job);
  if (help) head.push((T ? '協助' : '协助') + help);
  head.push(T ? '香港' : '香港');
  if (tone === 'formal') {
    p.push(name + (job ? (T ? '，現任' : '，现任') + job : '') + (T ? '，常駐香港。' : '，常驻香港。'));
    if (help) p.push((T ? '主要工作：協助' : '主要工作：协助') + help + '。');
  } else {
    p.push((tone === 'warm' ? '你好，' : '') + '我是' + name + (job ? '，' + job : '') + (tone === 'warm' ? (T ? '，剛搬到香港。' : '，刚搬到香港。') : (T ? '，現居香港。' : '，现居香港。')));
    if (help) p.push((T ? '我協助' : '我协助') + help + '。');
  }
  if (g('degrees')) p.push((T ? '學歷：' : '学历：') + g('degrees') + '。');
  if (g('langs')) p.push((T ? '語言：' : '语言：') + g('langs') + '。');
  p.push(T ? '歡迎與我聯絡。' : '欢迎与我联系。');
  return { head: cut(head.join('｜'), TC.HEAD_MAX), about: cut(p.join('\n\n'), TC.ABOUT_MAX) };
};
})(window.TC = window.TC || {});
;
/* flip.js */
/* TriCard: one thick card that turns over, one face per script. Used on the public page and in the tool. */
(function (TC) {
'use strict';
TC.still = function () { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };
TC.Flip = function (box) {
  box.innerHTML = '<div class="shade"></div><div class="slab"><div class="side"></div><div class="side back"></div><i class="rim l"></i><i class="rim r"></i></div>';
  var slab = box.querySelector('.slab'), sides = box.querySelectorAll('.side'), shade = box.querySelector('.shade'), F = {}, me = this, half = 0, busy = null;
  me.key = 'en';
  /* faces: {en, t, s} as SVG text. Only the visible side is redrawn */
  me.set = function (faces) { F = faces; sides[half % 2].innerHTML = F[me.key] || ''; };
  me.turn = function (key) {
    if (busy) busy();
    if (key === me.key) return Promise.resolve();
    me.key = key; half++;
    sides[half % 2].innerHTML = F[key] || '';
    var from = (half - 1) * 180, to = half * 180, end = 'rotateY(' + to + 'deg)';
    if (TC.still() || !slab.animate) { slab.style.transform = end; return Promise.resolve(); }
    return new Promise(function (done) {
      var a = slab.animate([{ transform: 'rotateY(' + from + 'deg)', easing: 'cubic-bezier(.45,.05,.7,.6)' }, { transform: 'translateY(-14px) rotateY(' + (from + 90) + 'deg)', easing: 'cubic-bezier(.3,.4,.3,1)' }, { transform: end }], { duration: 900, fill: 'none' });
      var b = shade.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(16px) scaleX(.18)', opacity: 0.55 }, { transform: 'none', opacity: 1 }], { duration: 900 });
      slab.style.transform = end;
      busy = function () { busy = null; a.cancel(); b.cancel(); done(); };
      a.onfinish = function () { busy = null; done(); };
    });
  };
};
TC.FACES = [['en', 'English', 'en', ''], ['t', '繁體', 'zh-Hant-HK', 'Traditional'], ['s', '简体', 'zh-Hans', 'Simplified']];
/* the three buttons under the card */
TC.faceButtons = function (box, pick) {
  box.innerHTML = TC.FACES.map(function (f) { return '<button type="button" data-face="' + f[0] + '" aria-pressed="' + (f[0] === 'en') + '"><span lang="' + f[2] + '">' + f[1] + '</span>' + (f[3] ? '<small>' + f[3] + '</small>' : '') + '</button>'; }).join('');
  box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pick(b.dataset.face); });
  return function (key) { box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.face === key); }); };
};
TC.allFaces = function (d, o) { var out = {}; ['en', 't', 's'].forEach(function (k) { out[k] = TC.svg(TC.face(d, k, o), 'screen', 'card'); }); return out; };

/* contact: the address is put together here so that robots do not collect it */
var WHO = ['gleplingardquenette', 'gmail.com'];
TC.mail = function (subject, body) { return 'mailto:' + WHO.join('@') + '?subject=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body) : ''); };
TC.copy = function (text) {
  function old() { var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } t.remove(); return ok; }
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(function () { return true; }, old);
  return Promise.resolve(old());
};
/* a button that says for a moment that it worked */
TC.said = function (b, ok, word) { var was = b.dataset.was || (b.dataset.was = b.textContent); b.textContent = ok ? word || 'Copied' : 'Could not copy'; clearTimeout(b.t); b.t = setTimeout(function () { b.textContent = was; }, 1800); };
document.addEventListener('click', function (e) {
  var m = e.target.closest('[data-mail]'), c = e.target.closest('[data-address]');
  if (m) { e.preventDefault(); location.href = TC.mail(m.dataset.mail, m.dataset.body); }
  if (c) TC.copy(WHO.join('@')).then(function (ok) { TC.said(c, ok, 'Address copied'); });
});
})(window.TC = window.TC || {});
;