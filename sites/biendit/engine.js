/* BienDit, the marking engine. Fixed rules written by hand, no server, no guessing.
   BD.analyse(text)  -> notes, marks out of 20, teacher's comment
   BD.correct(text)  -> the same text with only the safe corrections made */
(function (root) {
  var BD = root.BD = root.BD || {}, L = BD.lex;
  var NB = BD.NB = '\u00A0';                       /* the space that never breaks a line */
  BD.MAX = 20000;                                  /* longest text marked in one go */
  BD.rules = [];

  /* The eight families, with the short word a French teacher writes in the margin */
  BD.families = [
    { id: 'ponct', m: 'ponct.', en: 'Punctuation and spaces', zh: '标点和空格', fr: 'Ponctuation et espaces' },
    { id: 'maj', m: 'maj.', en: 'Capital letters', zh: '大小写', fr: 'Majuscules' },
    { id: 'num', m: 'unités', en: 'Numbers, units and sizes', zh: '数字、单位和尺码', fr: 'Nombres, unités et tailles' },
    { id: 'gram', m: 'orth.', en: 'Spelling and agreement', zh: '拼写和性数配合', fr: 'Orthographe et accords' },
    { id: 'mot', m: 'mal dit', en: 'Word-for-word translation', zh: '逐字直译', fr: 'Mot à mot' },
    { id: 'voc', m: 'voc.', en: 'Wrong word', zh: '用错词', fr: 'Mot impropre' },
    { id: 'ton', m: 'ton', en: 'Tone and trust', zh: '语气和信任感', fr: 'Ton et confiance' },
    { id: 'rep', m: 'répét.', en: 'Title and repetition', zh: '标题和重复', fr: 'Titre et répétitions' }
  ];
  BD.family = {}; BD.families.forEach(function (f) { BD.family[f.id] = f; });

  /* Phrase rules are written as plain French with small patterns. A space also matches a non-breaking space,
     an apostrophe matches both kinds, and a phrase never matches inside a longer word. */
  BD.phrase = function (w) {
    return new RegExp('(^|[^\\p{L}\\p{N}])(' + w.replace(/ \?/g, '[\\u00A0\\u202F\\x20]{0,3}').replace(/ /g, '[\\u00A0\\u202F\\x20]{1,3}').replace(/'/g, "['\u2019]") + ')(?![\\p{L}\\p{N}])', 'giu');
  };
  var seen = {};
  BD.rule = function (id, fam, pts, pen, o) {
    if (seen[id]) throw new Error('two rules called ' + id); seen[id] = 1;
    o.id = id; o.fam = fam; o.pts = pts; o.pen = pen; o.m = o.m || BD.family[fam].m;
    o.en = o.en.replace(/"([^"]*)"/g, '“$1”'); o.zh = o.zh.replace(/"([^"]*)"/g, '“$1”');
    o.fr = BD.bind(o.fr);
    if (o.w) o.rx = BD.phrase(o.w);
    BD.rules.push(o);
  };

  BD.normalise = function (raw) {
    return String(raw == null ? '' : raw).replace(/\r\n?/g, '\n').replace(/\t/g, ' ').replace(/[\u200B\u2060\uFEFF\u00AD]/g, '').normalize('NFC');
  };

  /* Everything a rule may want to know about the text */
  function Ctx(text) {
    var c = this; c.text = text;
    /* web and email addresses are blanked out so that no rule touches them */
    c.s = text.replace(BD.address, function (m) { return m.replace(/[^\n]/g, '\uE000'); });
    c.words = []; var re = /\p{L}+/gu, m;
    while ((m = re.exec(c.s))) c.words.push({ t: m[0], low: m[0].toLowerCase(), a: m.index, b: m.index + m[0].length });
    c.lines = []; var p = 0;
    c.s.split('\n').forEach(function (l) { if (l.trim()) c.lines.push({ a: p + l.search(/\S/), b: p + l.replace(/\s+$/, '').length, t: l.trim() }); p += l.length + 1; });
    var one = c.lines[0];
    c.title = one && one.t.length <= 320 && (c.lines.length > 1 || (one.t.length <= 200 && !/[.!?]$/.test(one.t))) && !/[.;]\s+\p{L}/u.test(one.t.slice(0, 80)) ? one : null;
  }
  /* true when words i and i+1 are separated by spaces only */
  Ctx.prototype.next = function (i) { var w = this.words; return !!w[i + 1] && /^[ \u00A0\u202F]+$/.test(this.s.slice(w[i].b, w[i + 1].a)); };
  Ctx.prototype.has = function (re) { return re.test(this.s); };

  BD.analyse = function (raw, opt) {
    opt = opt || {}; var text = BD.normalise(raw).slice(0, BD.MAX), c = new Ctx(text), notes = [];
    BD.rules.forEach(function (r, order) {
      var hits = [], x;
      function hit(a, b, say, ed, at) { if (b > a) hits.push({ a: a, b: b, say: say == null ? null : say, ed: ed || null, at: at }); }
      if (r.run) r.run(c, hit);
      else {
        r.rx.lastIndex = 0;
        while ((x = r.rx.exec(c.s))) {
          var a = x.index + x[1].length, b = a + x[2].length, say = typeof r.say === 'function' ? r.say(x[2], c, a, b) : r.say;
          if (say !== false) hit(a, b, say, r.auto ? [a, b, say] : null);
          if (r.rx.lastIndex === x.index) r.rx.lastIndex++;
        }
      }
      if (hits.length >= (r.min || 1)) notes.push({ rule: r, order: order, hits: r.min && r.from ? hits.slice(r.from) : hits });
    });
    /* a phrase inside a longer marked phrase is marked once */
    var ph = []; notes.forEach(function (n) { if (n.rule.w) n.hits.forEach(function (h) { ph.push([h, n]); }); });
    ph.forEach(function (p) {
      p[0].gone = ph.some(function (q) { return q[1] !== p[1] && !q[0].gone && q[0].a <= p[0].a && q[0].b >= p[0].b && (q[0].b - q[0].a > p[0].b - p[0].a || q[1].order < p[1].order); });
    });
    notes.forEach(function (n) { n.hits = n.hits.filter(function (h) { return !h.gone; }).sort(function (a, b) { return a.a - b.a; }); });
    notes = notes.filter(function (n) { return n.hits.length; }).sort(function (a, b) { return a.hits[0].a - b.hits[0].a || a.order - b.order; });
    notes.forEach(function (n, i) { n.no = i + 1; });
    var res = { text: text, cut: BD.normalise(raw).length > BD.MAX, words: c.words.length, notes: notes, title: c.title, marks: 0, by: {} };
    BD.families.forEach(function (f) { res.by[f.id] = { marks: 0, loss: 0 }; });
    /* The mark: each kind of mistake costs its points, a little more when it is repeated.
       Long texts are forgiven a little, very short ones are not. */
    var loss = 0, k = Math.min(1.5, Math.max(0.45, Math.sqrt(150 / Math.max(c.words.length, 1))));
    notes.forEach(function (n) {
      var h = n.hits.length, cost = n.rule.pts * (h > 7 ? 2 : h > 3 ? 1.6 : h > 1 ? 1.25 : 1) * k;
      n.cost = cost; loss += cost; res.marks += h; res.by[n.rule.fam].marks += h; res.by[n.rule.fam].loss += cost;
    });
    /* the first mistakes cost the most, so a bad page and a very bad page still get different marks */
    res.loss = loss; res.mark = notes.length ? Math.max(1, Math.min(BD.TOP - 0.5, Math.round(BD.TOP * Math.exp(-loss / 22) * 2) / 2)) : BD.TOP;
    res.kind = kindOf(c); res.noFrench = /^(empty|rubbish|chinese|english|other)$/.test(res.kind);
    if (res.noFrench) { res.mark = null; res.comment = { fr: 'Hors sujet.', en: 'This is not a French product text, so there is no mark.', zh: '这不是法语商品文字，所以没有分数。' }; return res; }
    res.comment = comment(res);
    return res;
  };
  /* The rules can give 18 at most: the last two points are for style, and only a reader can give them. */
  BD.TOP = 18;

  /* Is this French at all? */
  function kindOf(c) {
    if (!c.text.trim()) return 'empty';
    var cjk = (c.text.match(/[\u3400-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/g) || []).length, latin = 0, fr = 0, en = 0;
    c.words.forEach(function (w) {
      if (/[a-zà-ÿœ]/i.test(w.t)) latin += w.t.length;
      if (new RegExp('^(le|la|les|un|une|des|du|de|et|est|pour|avec|dans|sur|vous|votre|vos|en|au|aux|que|qui|ne|' + 'pas|plus|sans|par|ce|cette|il|elle|sont|ou|à|très|d|l|qu)$').test(w.low)) fr++;
      else if (/[éèêàùçœ]/.test(w.low) || L.nouns[w.low]) fr += 0.5;
      if (/^(the|and|of|with|for|to|is|are|your|you|this|that|it|from|can|will|our|we|an|be|or|in)$/.test(w.low)) en++;
    });
    if (cjk > 10 && cjk > latin / 3) return 'chinese';
    if (!c.words.length) return 'rubbish';
    if (en > 2 && en > fr) return 'english';
    if (c.words.length > 5 && fr / c.words.length < 0.06) return 'other';
    if (c.words.length < 4) return 'short';
    return 'french';
  }

  /* What a teacher writes next to the mark. French in red ink, with the meaning in the visitor's language. */
  var BANDS = [
    [5, 'À reprendre entièrement.', 'This page needs a full rewrite.', '这一页需要整篇重写。'],
    [10, 'Insuffisant.', 'Below the pass mark.', '不及格。'],
    [12, 'Passable.', 'A pass, no more.', '刚刚及格。'],
    [14, 'Assez bien.', 'Fairly good.', '还不错。'],
    [16, 'Bien.', 'Good.', '良好。'],
    [21, 'Très bien.', 'Very good.', '很好。']
  ];
  var SAY = {
    ponct: ['La ponctuation n’est pas française.', 'The punctuation is not French.', '标点不是法语的用法。'],
    maj: ['Trop de majuscules\u202F!', 'Too many capital letters.', '大写字母太多了。'],
    num: ['Chiffres et unités à convertir.', 'Numbers and units need converting.', '数字和单位要改成法国写法。'],
    gram: ['Attention aux accents et aux accords.', 'Watch the accents and the agreements.', '注意重音符号和性数配合。'],
    mot: ['C’est du mot à mot.', 'This is word-for-word translation.', '这是逐字直译。'],
    voc: ['Des mots pris pour d’autres.', 'Some words mean something else.', '有些词用错了，意思变了。'],
    ton: ['Le ton n’inspire pas confiance.', 'The tone does not build trust.', '语气让人不放心。'],
    rep: ['Titre à raccourcir, mots à varier.', 'Shorten the title, vary the words.', '标题要缩短，用词要有变化。']
  };
  function comment(res) {
    var b = BANDS.filter(function (x) { return res.mark < x[0]; })[0], out = { fr: b[1], en: b[2], zh: b[3], band: b };
    var worst = BD.families.map(function (f) { return f.id; }).filter(function (id) { return res.by[id].loss >= 0.5; }).sort(function (x, y) { return res.by[y].loss - res.by[x].loss; }).slice(0, 2);
    worst.forEach(function (id) { out.fr += ' ' + SAY[id][0]; out.en += ' ' + SAY[id][1]; out.zh += SAY[id][2]; });
    /* and the one phrase to look at first */
    var top = res.notes.filter(function (n) { return n.rule.w && n.rule.pts >= 1.5; }).sort(function (x, y) { return y.rule.pts - x.rule.pts || (x.rule.fam === 'voc' ? -1 : 1); })[0];
    if (top && worst.length) {
      var h = top.hits[0], q = res.text.slice(h.a, h.b).toLowerCase(); worst.length = 1;
      out.fr = b[1] + ' ' + SAY[worst[0]][0] + ' Et «' + NB + q + NB + '»' + NB + '!'; out.en = b[2] + ' ' + SAY[worst[0]][1] + ' Look first at “' + q + '”.'; out.zh = b[3] + SAY[worst[0]][2] + '先看“' + q + '”。';
    }
    if (!res.notes.length) { out.fr = 'Rien à signaler.'; out.en = 'The rules found nothing to mark.'; out.zh = '规则没有找到问题。'; }
    return out;
  }

  /* Applies every safe edit once. Edits that touch each other wait for the next round. */
  function once(text, caps) {
    var r = BD.analyse(text), eds = [];
    r.notes.forEach(function (n) { if (n.rule.auto || (caps && n.rule.caps)) n.hits.forEach(function (h) { if (h.ed) eds.push({ e: h.ed, id: n.rule.id }); }); });
    eds.sort(function (x, y) { return x.e[0] - y.e[0] || x.e[1] - y.e[1]; });
    var out = '', p = 0, done = {}, n = 0, last = -1;
    eds.forEach(function (d) {
      if (d.e[0] < p || (d.e[0] === d.e[1] && d.e[0] === last)) return;
      if (r.text.slice(d.e[0], d.e[1]) === d.e[2]) return;
      out += r.text.slice(p, d.e[0]) + d.e[2]; p = d.e[1]; if (d.e[0] === d.e[1]) last = p;
      done[d.id] = (done[d.id] || 0) + 1; n++;
    });
    return { text: out + r.text.slice(p), done: done, n: n };
  }
  BD.correct = function (raw, caps) {
    var t = BD.normalise(raw).slice(0, BD.MAX), done = {}, i, o;
    for (i = 0; i < 6; i++) { o = once(t, caps); if (!o.n) break; t = o.text; Object.keys(o.done).forEach(function (k) { done[k] = (done[k] || 0) + o.done[k]; }); }
    return { text: BD.bind(t), done: done };
  };
  /* Turns ordinary spaces into non-breaking ones where French needs them, so that a colon never starts a line */
  BD.bind = function (t) {
    return t.replace(/ (?=[:;!?»%€])/g, NB).replace(/« /g, '«' + NB).replace(/(\d) (?=(?:mm|cm|km|m|g|kg|mg|ml|cl|l|L|W|V|mAh|Wh|Pa|dB|lm|lumens|°C|h|min|Go|×)(?![\p{L}]))/gu, '$1' + NB).replace(/× (?=\d)/g, '×' + NB).replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB);
  };

  /* Word by word comparison, to show what changed in the corrected text */
  BD.diff = function (a, b) {
    var cut = function (s) { return s.match(/\p{L}+|\p{N}+|\s+|./gu) || []; }, x = cut(a), y = cut(b), n = x.length, m = y.length, i, j;
    var norm = function (t) { return t.replace(/[\u00A0\u202F]/g, ' '); };
    if (n * m > 9e6) return [{ t: b, c: 0 }];
    var w = m + 1, T = new Uint16Array((n + 1) * w);
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) T[i * w + j] = norm(x[i]) === norm(y[j]) ? T[(i + 1) * w + j + 1] + 1 : Math.max(T[(i + 1) * w + j], T[i * w + j + 1]);
    var out = [], put = function (t, c) { var l = out[out.length - 1]; if (l && l.c === c) l.t += t; else out.push({ t: t, c: c }); };
    for (i = j = 0; j < m;) { if (i < n && norm(x[i]) === norm(y[j])) { put(y[j], 0); i++; j++; } else if (i < n && T[(i + 1) * w + j] >= T[i * w + j + 1]) i++; else put(y[j++], 1); }
    return out;
  };

  BD.csv = function (rows) { return '\uFEFF' + rows.map(function (r) { return r.map(function (v) { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n'); };
})(typeof window !== 'undefined' ? window : globalThis);
