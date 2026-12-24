/* BienDit rules, part 1: punctuation, capitals, numbers, spelling and agreement, title.
   ex: [wrong, right]. The tests check that every wrong example is caught and every right one is clean. */
(function (root) {
  var BD = root.BD, L = BD.lex, R = BD.rule, NB = BD.NB;
  /* calls f(match, start) for every match of re in the text */
  function each(c, re, f) { var m; re.lastIndex = 0; while ((m = re.exec(c.s))) { f(m, m.index); if (re.lastIndex === m.index) re.lastIndex++; } }
  function round(n, d) { var p = Math.pow(10, d); return String(Math.round(n * p) / p).replace('.', ','); }
  function num(s) { return parseFloat(s.replace(/[\s\u00A0]/g, '').replace(',', '.')); }
  function thousands(s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, NB); }

  /* ---------- Punctuation and spaces ---------- */
  function before(re) {                      /* a space is missing just before the sign */
    return function (c, hit) { each(c, re, function (m, i) { var at = i + m[1].length; hit(at - 1, at + 1, null, [at, at, NB], at); }); };
  }
  R('colon', 'ponct', 0.75, 'caret', { auto: 1, ex: ['Couleur: noir', 'Couleur : noir'],
    run: before(/([\p{L}\d)»”"%²³°])(:)(?![\d/])/gu),
    en: 'French puts a space before a colon. Without it, the line looks translated.', zh: '法语的冒号前要空一格，不空格一看就是翻译的。', fr: 'En français, le deux-points est précédé d’une espace insécable.' });
  R('semicolon', 'ponct', 0.5, 'caret', { auto: 1, ex: ['Légère; solide', 'Légère ; solide'],
    run: before(/((?:^|[^&\p{L}#])[\p{L}\d]+|[)»%])(;)/gu),
    en: 'French puts a space before a semicolon.', zh: '法语的分号前要空一格。', fr: 'Le point-virgule est précédé d’une espace insécable.' });
  R('exclam', 'ponct', 0.5, 'caret', { auto: 1, ex: ['Pratique!', 'Pratique !'],
    run: before(/([\p{L}\d)»%€])(!)/gu),
    en: 'French puts a space before an exclamation mark.', zh: '法语的感叹号前要空一格。', fr: 'Le point d’exclamation est précédé d’une espace insécable.' });
  R('question', 'ponct', 0.5, 'caret', { auto: 1, ex: ['Une question?', 'Une question ?'],
    run: before(/([\p{L}\d)»%€])(\?)/gu),
    en: 'French puts a space before a question mark.', zh: '法语的问号前要空一格。', fr: 'Le point d’interrogation est précédé d’une espace insécable.' });
  R('percent', 'ponct', 0.25, 'caret', { auto: 1, ex: ['100% coton', '100 % coton'],
    run: before(/(\d)(%)/g),
    en: 'French writes 100 %, with a space before the sign.', zh: '法语写 100 %，百分号前空一格。', fr: 'Une espace sépare le nombre du signe %.' });
  R('after-sign', 'ponct', 0.5, 'caret', { auto: 1, ex: ['Couleur :noir', 'Couleur : noir'],
    run: function (c, hit) { each(c, /([:;!?])(?=[\p{L}«])/gu, function (m, i) { if (m[1] === ':' && /https?$/i.test(c.s.slice(Math.max(0, i - 5), i))) return; hit(i, i + 2, null, [i + 1, i + 1, ' '], i + 1); }); },
    en: 'The space after the sign is missing.', zh: '标点后面少了一个空格。', fr: 'Il manque une espace après le signe.' });
  R('quotes', 'ponct', 0.75, 'circle', { auto: 1, ex: ['Le mode "nuit"', 'Le mode « nuit »'],
    run: function (c, hit) {
      each(c, /"([^"\n]{1,160})"|“([^”"\n]{1,160})”/g, function (m, i) {
        var t = m[1] || m[2]; if (!/\p{L}/u.test(t) || /\d$/.test(c.s.slice(0, i))) return;
        var e = i + m[0].length, say = '«' + NB + t.trim() + NB + '»';
        hit(i, i + 1, say, [i, i + 1, '«' + NB]); hit(e - 1, e, say, [e - 1, e, NB + '»']);
      });
    },
    en: 'French quotation marks look like « this », with a space inside.', zh: '法语的引号是 « »，里面各空一格。', fr: 'Les guillemets français sont « », avec une espace à l’intérieur.' });
  R('guillemets', 'ponct', 0.25, 'caret', { auto: 1, ex: ['Le mode «nuit»', 'Le mode « nuit »'],
    run: function (c, hit) { each(c, /«(?=[^\s])|([^\s])(?=»)/g, function (m, i) { var at = i + 1; hit(i, i + 1 + (m[1] ? 1 : 0), null, [at, at, NB], at); }); },
    en: '« and » need a space on the inside.', zh: '« 和 » 的内侧要空一格。', fr: 'Une espace insécable suit « et précède ».' });
  R('apostrophe', 'ponct', 0.25, 'tick', { auto: 1, ex: ["L'écran", 'L’écran'],
    run: function (c, hit) { each(c, /(\p{L})'(?=[\p{L}«])/gu, function (m, i) { hit(i, i + 2, null, [i + 1, i + 2, '’']); }); },
    en: 'A detail: printed French uses the curved apostrophe ’. Many French sites let it pass.', zh: '小细节：正式排版用弯撇号 ’。很多法国网站也不讲究。', fr: 'Un détail : l’apostrophe typographique est courbe. Beaucoup de sites français laissent passer.' });
  R('no-apostrophe', 'ponct', 1, 'caret', { auto: 1, ex: ['Résistant à l eau', 'Résistant à l’eau'],
    run: function (c, hit) {
      each(c, /(^|[\s(])(l|d|n|s|c|j|m|qu|jusqu|lorsqu|aujourd) (?=([\p{L}]+))/gu, function (m, i) {
        var a = i + m[1].length, e = a + m[2].length, w = m[3].toLowerCase();
        if (m[2] !== 'aujourd' && !L.vowelStart(w)) return; if (m[2] === 'aujourd' && w !== 'hui') return;
        if (/\d\s*$/.test(c.s.slice(0, a)) || (w === 'et' || w === 'ou' || w === 'à')) return;
        hit(a, e + 1 + m[3].length, m[2] + '’' + m[3], [e, e + 1, '’'], e);
      });
    },
    en: 'The apostrophe has disappeared: "l eau" is not a word.', zh: '撇号丢了，"l eau" 不成词。', fr: 'L’apostrophe a disparu.' });
  R('space-before-comma', 'ponct', 0.5, 'circle', { auto: 1, ex: ['Léger , solide', 'Léger, solide'],
    run: function (c, hit) { each(c, /[\p{L}\d)]([ \u00A0]+)([,.])(?![\d.\p{L}])/gu, function (m, i) { hit(i + 1, i + m[0].length, m[2], [i + 1, i + 1 + m[1].length, '']); }); },
    en: 'No space before a comma or a full stop.', zh: '逗号和句号前不空格。', fr: 'Pas d’espace avant la virgule ni avant le point.' });
  R('space-after-comma', 'ponct', 0.5, 'caret', { auto: 1, ex: ['Noir,blanc et bleu', 'Noir, blanc et bleu'],
    run: function (c, hit) { each(c, /(\p{L}|\)|\p{N}(?=,\p{L})),(?=[\p{L}\d(«])/gu, function (m, i) { hit(i, i + 3, null, [i + 2, i + 2, ' '], i + 2); }); },
    en: 'A space is missing after the comma.', zh: '逗号后面少了一个空格。', fr: 'Il manque une espace après la virgule.' });
  R('space-after-stop', 'ponct', 0.5, 'caret', { auto: 1, ex: ['Il est léger.Il se plie.', 'Il est léger. Il se plie.'],
    run: function (c, hit) {
      each(c, /(\p{Ll}{2}|[)»])\.(?=\p{Lu}\p{Ll})/gu, function (m, i) { var at = i + m[0].length; hit(at - 1, at + 1, null, [at, at, ' '], at); });
      each(c, /(^|\n)( *\d{1,2}[.)])(?=\p{L})/gu, function (m, i) { var at = i + m[0].length; hit(at - m[2].trim().length, at + 1, null, [at, at, ' '], at); });
    },
    en: 'A space is missing after the full stop.', zh: '句号后面少了一个空格。', fr: 'Il manque une espace après le point.' });
  R('etc', 'ponct', 0.5, 'circle', { auto: 1, ex: ['Pour la tente, le jardin, etc...', 'Pour la tente, le jardin, etc.'],
    run: function (c, hit) { each(c, /(^|[^\p{L}])(etc) ?(?:\.{2,}|…)/giu, function (m, i) { var a = i + m[1].length; hit(a, i + m[0].length, 'etc.', [a + 3, i + m[0].length, '.']); }); },
    en: '"etc." takes one full stop, never three.', zh: 'etc. 后面只写一个点，不写省略号。', fr: '« etc. » se termine par un seul point.' });
  R('ellipsis', 'ponct', 0.25, 'circle', { auto: 1, ex: ['Et bien plus...', 'Et bien plus…'],
    run: function (c, hit) { each(c, /(^|[^.])(\.{2,})/g, function (m, i) { var a = i + m[1].length; if (/etc ?$/i.test(c.s.slice(0, a))) return; hit(a, a + m[2].length, '…', [a, a + m[2].length, '…']); }); },
    en: 'Use the single sign … instead of several dots.', zh: '用一个省略号 …，不要连打几个点。', fr: 'Les points de suspension forment un seul signe : …' });
  R('double-space', 'ponct', 0.25, 'under', { auto: 1, ex: ['Léger  et solide', 'Léger et solide'],
    run: function (c, hit) { each(c, /[^\s]([ \u00A0]{2,})(?=\S)/g, function (m, i) { hit(i + 1, i + m[0].length, null, [i + 1, i + m[0].length, /[:;!?»]/.test(c.s[i + m[0].length]) ? NB : ' ']); }); },
    en: 'Two spaces in a row.', zh: '多打了一个空格。', fr: 'Deux espaces de suite.' });
  R('paren-inside', 'ponct', 0.25, 'circle', { auto: 1, ex: ['Sac ( noir )', 'Sac (noir)'],
    run: function (c, hit) { each(c, /\(( +)|( +)\)/g, function (m, i) { m[1] ? hit(i, i + m[0].length, '(', [i + 1, i + m[0].length, '']) : hit(i, i + m[0].length, ')', [i, i + m[0].length - 1, '']); }); },
    en: 'No spaces just inside brackets.', zh: '括号内侧不空格。', fr: 'Pas d’espace à l’intérieur des parenthèses.' });
  R('paren-before', 'ponct', 0.5, 'caret', { auto: 1, ex: ['Noir(finition mate)', 'Noir (finition mate)'],
    run: function (c, hit) { each(c, /(\p{L}{3,}|\d)\((?=([^)\n]{4,}))/gu, function (m, i) { if (/^(es|rice|trice|rices|euse|euses|ère|ères|elle|elles|enne|ennes)\)?/.test(m[2]) && m[2].length < 7) return; var at = i + m[1].length; hit(at - 1, at + 1, null, [at, at, ' '], at); }); },
    en: 'A space is missing before the bracket.', zh: '括号前要空一格。', fr: 'Il manque une espace avant la parenthèse.' });
  var FULL = { '，': ', ', '。': '. ', '：': ' : ', '；': ' ; ', '！': ' !', '？': ' ?', '（': ' (', '）': ')', '、': ', ', '～': '~', '％': ' %', '＋': '+', '－': '-', '＝': ' = ', '　': ' ', '／': '/', '×': '×' };
  R('fullwidth', 'ponct', 1.5, 'circle', { auto: 1, ex: ['Couleur：noir，blanc', 'Couleur : noir, blanc'],
    run: function (c, hit) { each(c, /([ ]?)([，。：；！？（）、～％＋－＝　／０-９Ａ-Ｚａ-ｚ])([ ]?)/g, function (m, i) { var r = FULL[m[2]]; if (r == null) r = m[1] + String.fromCharCode(m[2].charCodeAt(0) - 0xFEE0) + m[3]; else if (/^[（]$/.test(m[2]) || !/ $/.test(r)) r += m[3]; hit(i + m[1].length, i + m[1].length + 1, r.trim(), [i, i + m[0].length, r]); }); },
    en: 'Chinese full-width punctuation left in the French text.', zh: '法语里混进了中文全角标点。', fr: 'Ponctuation chinoise pleine chasse restée dans le texte.' });
  R('chinese-brackets', 'ponct', 1.5, 'circle', { auto: 1, ex: ['【Autonomie】Dix heures', 'Autonomie : dix heures'],
    run: function (c, hit) {
      each(c, /[【『「《]([^】』」》\n]{1,120})[】』」》]([ :：]*)/g, function (m, i) {
        var e = i + m[1].length + 1, z = i + m[0].length, end = !c.s[z] || c.s[z] === '\n';
        hit(i, i + 1, null, [i, i + 1, '']); hit(e, e + 1, null, [e, z, end ? '' : NB + ': ']);
      });
    },
    en: 'These brackets do not exist in French. Use a short heading and a colon.', zh: '法语没有【】这种括号。用小标题加冒号。', fr: 'Ces crochets n’existent pas en français : un intertitre et un deux-points suffisent.' });
  var MOJI = { 'Ã©': 'é', 'Ã¨': 'è', 'Ãª': 'ê', 'Ã«': 'ë', 'Ã ': 'à', 'Ã\u00A0': 'à', 'Ã¢': 'â', 'Ã§': 'ç', 'Ã´': 'ô', 'Ã®': 'î', 'Ã¯': 'ï', 'Ã»': 'û', 'Ã¹': 'ù', 'Ã‰': 'É', 'Å“': 'œ', 'â€™': '’', 'Â«': '«', 'Â»': '»', 'Â°': '°', 'â‚¬': '€' };
  R('broken-letters', 'ponct', 2, 'circle', { auto: 1, ex: ['QualitÃ© garantie', 'Qualité garantie'],
    run: function (c, hit) { each(c, /Ã[©¨ª«¢§´®¯»¹‰\u00A0]|Ã (?=\p{Ll})|Å“|â€™|Â[«»°]|â‚¬|\uFFFD+/gu, function (m, i) { var r = MOJI[m[0]]; hit(i, i + m[0].length, r || null, r ? [i, i + m[0].length, r + (m[0] === 'Ã ' ? ' ' : '')] : null); }); },
    en: 'Broken letters: the file was saved in the wrong format.', zh: '乱码：文件编码保存错了。', fr: 'Lettres cassées : le fichier a été enregistré dans le mauvais format.' });
  var ENT = { nbsp: ' ', amp: '&', eacute: 'é', egrave: 'è', agrave: 'à', ccedil: 'ç', ecirc: 'ê', rsquo: '’', laquo: '«', raquo: '»', euro: '€', quot: '"', deg: '°', lt: '<', gt: '>', '#39': "'" };
  R('code-left', 'ponct', 1.5, 'strike', { auto: 1, ex: ['Coton&nbsp;bio <br> lavable', 'Coton bio, lavable'],
    run: function (c, hit) { each(c, new RegExp('&(#?\\w{2,8});|</?(?:br|p|b|i|u|a|div|span|strong|em|ul|ol|li|h\\d|table|tr|td|th|tbody|img|' + 'font|script|style|section|hr)\\b[^>\\n]{0,80}>', 'gi'), function (m, i) { var r = m[1] ? ENT[m[1].toLowerCase()] : ''; if (m[1] && r === undefined) return; hit(i, i + m[0].length, r, [i, i + m[0].length, r]); }); },
    en: 'Web code left in the text. Shoppers can see it.', zh: '网页代码留在了文字里，顾客看得见。', fr: 'Du code est resté dans le texte.' });

  /* ---------- Capital letters ---------- */
  function capRun(c) {                       /* needless capitals: words that are never names, written with a capital inside a line */
    if (c._caps) return c._caps; var out = [];
    var single = [], all = 0;
    c.lines.forEach(function (l) {
      var h = [], ws = c.words.filter(function (w) { return w.a >= l.a && w.b <= l.b; });
      ws.forEach(function (w, i) {
        if (!i || !/^\p{Lu}\p{Ll}*$/u.test(w.t) || (w.t.length === 1 && w.t !== 'À' && !(/[DL]/.test(w.t) && /['’]/.test(c.s[w.b] || '')))) return;
        var gap = c.s.slice(ws[i - 1].b, w.a), prev = ws[i - 1];
        if (/[.!?:…•★*"“«\n|()\[\]【】]|\d+[.)]\s|(^|\s)[-–]\s/.test(gap)) return;     /* start of a sentence, a label or a list item */
        if (/^['’]$/.test(gap) && /^(d|l|qu|n|s|c|j)$/.test(prev.low) === false) return;
        if (w.t.length > 1 && !L.commonish(w.low)) return;
        h.push(w);
      });
      var kinds = {}; h.forEach(function (w) { kinds[w.low] = 1; });          /* one capital alone may be a name: "Les Quais" */
      all += Object.keys(kinds).length;
      (Object.keys(kinds).length > 1 || (h.length === 1 && ws.length < 5 && L.adj[h[0].low]) ? out : single).push({ line: l, words: h });
    });
    if (all > 4) out = out.concat(single.filter(function (o) { return o.words.length; }));   /* the whole page is written that way */
    return (c._caps = out);
  }
  R('title-case', 'maj', 1.5, 'circle', { caps: 1, ex: ['Lampe De Camping Rechargeable', 'Lampe de camping rechargeable'],
    run: function (c, hit) {
      capRun(c).forEach(function (o) {
        var s = c.s.slice(o.line.a, o.line.b); o.words.forEach(function (w) { var i = w.a - o.line.a; s = s.slice(0, i) + w.t[0].toLowerCase() + s.slice(i + 1); });
        o.words.forEach(function (w) { hit(w.a, w.a + 1, s.length > 90 ? s.slice(0, 88).replace(/\s\S*$/, '') + '…' : s, [w.a, w.a + 1, w.t[0].toLowerCase()]); });
      });
    },
    en: 'French does Not Put a Capital on Every Word. Only the first word and names take one.', zh: '法语标题不是每个词都大写，只有第一个词和专有名词大写。', fr: 'Pas de majuscule à chaque mot : seuls le premier mot et les noms propres en prennent une.' });
  R('all-caps', 'maj', 1, 'under', { m: 'maj.', ex: ['OFFRE SPÉCIALE cette semaine', 'Offre spéciale cette semaine'],
    run: function (c, hit) {
      each(c, /\p{Lu}[\p{Lu}'’]+(?:[ \u00A0]+(?:\p{Lu}[\p{Lu}'’]+|À|&))+|\p{Lu}{5,}/gu, function (m, i) {
        var w = m[0].split(/[\s\u00A0'’]+/).filter(function (x) { return L.commonish(x.toLowerCase()) || L.accentOf(x); }); if (!w.length || (w.length < 2 && m[0].length < 6)) return;
        hit(i, i + m[0].length, m[0][0] + m[0].slice(1).toLowerCase());
      });
    },
    en: 'All capitals reads as shouting. Write it normally.', zh: '全部大写像在喊叫，请用正常写法。', fr: 'Tout en capitales, on a l’impression de crier.' });
  R('accent-capital', 'maj', 0.75, 'circle', { auto: 1, ex: ['A partir de 3 ans. Etanche.', 'À partir de 3 ans. Étanche.'],
    run: function (c, hit) {
      each(c, /(^|[.!?:•★\n»-]\s*)A (?=\p{Ll})(?!des |une? |été |eu |déjà |plus |tout |bien )/gu, function (m, i) { var a = i + m[1].length; if (/(vitamine|classe|type|catégorie) ?$/i.test(c.s.slice(0, a))) return; hit(a, a + 1, 'À', [a, a + 1, 'À']); });
      c.words.forEach(function (w) {
        if (!/^\p{Lu}/u.test(w.t) || w.t.length < 3) return; var g = L.accentOf(w.t); if (!g) return;
        var caps = w.t === w.t.toUpperCase(), good = caps ? g.toUpperCase() : g[0].toUpperCase() + g.slice(1);
        if (caps || w.t[0] !== good[0]) hit(w.a, w.b, good, [w.a, w.b, good]);
      });
    },
    en: 'Capitals keep their accents in French: À, É, È, Ç.', zh: '法语的大写字母也要带重音符号：À、É、È、Ç。', fr: 'Les majuscules prennent l’accent : À, É, È, Ç.' });
  R('days', 'maj', 0.5, 'circle', { auto: 1, ex: ['Livré le Lundi 3 Janvier', 'Livré le lundi 3 janvier'],
    run: function (c, hit) { each(c, new RegExp('([\\p{Ll}\\d,]\\s)(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche|Janvier|Février|Mars|' + 'Avril|Mai|Juin|Juillet|Août|Septembre|Octobre|Novembre|Décembre)(?!\\p{L})', 'gu'), function (m, i) { var a = i + m[1].length; hit(a, a + 1, m[2].toLowerCase(), [a, a + 1, m[2][0].toLowerCase()]); }); },
    en: 'Days and months take no capital in French.', zh: '法语的星期和月份不大写。', fr: 'Les jours et les mois s’écrivent sans majuscule.' });
  R('nationality', 'maj', 0.5, 'circle', { auto: 1, ex: ['Un design Français', 'Un design français'],
    run: function (c, hit) { each(c, new RegExp('((?:^|[^\\p{L}])(?:en|design|cuir|marque|qualité|style|prise|fabrication|norme|technologie|' + 'site|notice|manuel|marché|service|langue|version|cuisine|mode|savoir-faire|clients?)[ \\u00A0])(Français|' + 'Française|Françaises|Anglais|Anglaise|Allemand|Allemande|Italien|Italienne|Chinois|Chinoise|' + 'Japonais|Japonaise|Américain|Américaine|Européen|Européenne|Européennes|Suisse|Belge|Coréen|' + 'Coréenne)(?!\\p{L})', 'gu'), function (m, i) { var a = i + m[1].length; hit(a, a + 1, m[2].toLowerCase(), [a, a + 1, m[2][0].toLowerCase()]); }); },
    en: 'Languages and nationalities used as adjectives take no capital.', zh: '表示国籍、语言的形容词不大写。', fr: 'L’adjectif de nationalité et le nom de la langue ne prennent pas de majuscule.' });

  /* ---------- Numbers, units and sizes ---------- */
  var UNIT = '(?:mm|cm|dm|km|m[²³23]?|cm[²³23]|µm|mg|kg|g|ml|mL|cl|dl|L|l|mAh|Ah|kWh|Wh|mW|kW|W|mV|kV|V|mA|' + 'A|Hz|kHz|MHz|GHz|dB|kPa|Pa|bars?|lm|lumens?|lux|°C|Go|To|Mo|Nm)(?![\\p{L}\\d])';
  R('decimal', 'num', 0.75, 'circle', { auto: 1, ex: ['Poids : 2.5 kg', 'Poids : 2,5 kg'],
    run: function (c, hit) { each(c, new RegExp('(^|[^\\d.,])(\\d+)\\.(\\d+)(?=[ \\u00A0]?(?:' + UNIT + '|€|%|[x×*]|pouces|heures?|litres?|h(?!\\p{L})))', 'gu'), function (m, i) { var a = i + m[1].length, d = a + m[2].length; hit(a, d + 1 + m[3].length, m[2] + ',' + m[3], [d, d + 1, ',']); }); },
    en: 'The French decimal sign is a comma: 2,5 kg.', zh: '法语的小数点用逗号：2,5 kg。', fr: 'Le séparateur décimal est la virgule.' });
  R('thousands', 'num', 1, 'circle', { auto: 1, ex: ['4,000 Pa', '4 000 Pa'],
    run: function (c, hit) { each(c, /(^|[^\d.,])([1-9]\d{0,2})((?:,\d{3})+)(?=[ \u00A0]?(?:mAh|Pa|lm|lumens?|W|ml|g|mm|€|tours|fois|heures|cycles|utilisations|avis|lux|tr)(?!\p{L}))/gu, function (m, i) { var a = i + m[1].length, b = a + m[2].length + m[3].length, s = m[2] + m[3].replace(/,/g, NB); hit(a, b, s, [a, b, s]); }); },
    en: 'In French 4,000 means four point zero. Write 4 000, with a space.', zh: '在法语里 4,000 会读成 4.000。四千要写 4 000，中间空一格。', fr: 'La virgule marque les décimales : les milliers se séparent par une espace.' });
  R('unit-space', 'num', 0.5, 'caret', { auto: 1, ex: ['Hauteur : 30cm', 'Hauteur : 30 cm'],
    run: function (c, hit) { each(c, new RegExp('(^|[^\\p{L}\\d.,]|[x×*])(\\d+(?:[.,]\\d+)*)(?=(' + UNIT + '))', 'gu'), function (m, i) { if (m[3] === 'A' && !/V/.test(c.s.slice(Math.max(0, i - 6), i + 1)) && !/[.,]/.test(m[2])) return; var at = i + m[0].length; hit(at - 1, at + m[3].length, m[2] + NB + m[3], [at, at, NB], at); }); },
    en: 'A space goes between the number and the unit: 30 cm.', zh: '数字和单位之间要空一格：30 cm。', fr: 'Une espace sépare le nombre de l’unité.' });
  R('euro-first', 'num', 1.5, 'circle', { auto: 1, ex: ['Prix : €29.99', 'Prix : 29,99 €'],
    run: function (c, hit) {
      each(c, /(€|EUR) ?(\d[\d.,]*\d|\d)/g, function (m, i) { var s = m[2].replace(/\.(?=\d\d?$)/, ',') + NB + '€'; hit(i, i + m[0].length, s, [i, i + m[0].length, s]); });
      each(c, /(\d)€/g, function (m, i) { hit(i, i + 2, m[1] + NB + '€', [i + 1, i + 1, NB], i + 1); });
    },
    en: 'The euro sign comes after the price, with a space: 29,99 €.', zh: '欧元符号写在价格后面，中间空一格：29,99 €。', fr: 'Le symbole € se place après le prix, précédé d’une espace.' });
  R('cents', 'num', 0.5, 'under', { auto: 1, ex: ['19,9 €', '19,90 €'],
    run: function (c, hit) { each(c, /(^|[^\d,.])(\d+),(\d)(?=[ \u00A0]?€)/g, function (m, i) { var a = i + m[1].length, b = i + m[0].length; hit(a, b, m[2] + ',' + m[3] + '0', [b, b, '0']); }); },
    en: 'Prices show two decimals: 19,90 €.', zh: '价格要写两位小数：19,90 €。', fr: 'Un prix s’écrit avec deux décimales.' });
  R('foreign-money', 'num', 2, 'under', { ex: ['Seulement 19 $ aujourd’hui', 'Seulement 19 € aujourd’hui'], say: '… €',
    run: function (c, hit) { each(c, /(?:US)?\$ ?\d[\d.,]*|\d[\d.,]* ?(?:\$|USD|RMB|CNY|HKD|dollars)(?!\p{L})|¥ ?\d[\d.,]*/gu, function (m, i) { hit(i, i + m[0].length, 'prix en euros, TTC'); }); },
    en: 'French shoppers expect prices in euros with VAT included.', zh: '法国顾客要看到含税的欧元价格。', fr: 'Le client français attend un prix en euros, TVA comprise.' });
  R('am-pm', 'num', 1, 'under', { auto: 1, ex: ['Ouvert de 9:00 AM à 6:30 PM', 'Ouvert de 9 h à 18 h 30'],
    run: function (c, hit) { each(c, /(^|[^\d:])(\d{1,2})(?:[:.](\d{2}))? ?([ap])\.?m\.?(?!\p{L})/giu, function (m, i) { var h = +m[2] % 12 + (/p/i.test(m[4]) ? 12 : 0), a = i + m[1].length, s = h + NB + 'h' + (m[3] && m[3] !== '00' ? NB + m[3] : ''); if (+m[2] > 12) return; hit(a, i + m[0].length, s, [a, i + m[0].length, s]); }); },
    en: 'France uses the 24-hour clock: 6:30 PM is 18 h 30.', zh: '法国用 24 小时制：下午 6:30 写 18 h 30。', fr: 'La France utilise les heures de 0 à 24 : 18 h 30.' });
  R('clock-colon', 'num', 0.25, 'circle', { auto: 1, ex: ['Avant 15:30', 'Avant 15 h 30'],
    run: function (c, hit) { each(c, /(^|[^\d:.,/])([01]?\d|2[0-3]):([0-5]\d)(?![\d:]| ?[ap]\.?m)/gi, function (m, i) { if (/(échelle|ratio|format|rapport) (de )?$/i.test(c.s.slice(0, i + m[1].length))) return; var a = i + m[1].length, s = +m[2] + NB + 'h' + (m[3] === '00' ? '' : NB + m[3]); hit(a, i + m[0].length, s, [a, i + m[0].length, s]); }); },
    en: 'French writes the time with an h: 15 h 30.', zh: '法语写时间用 h：15 h 30。', fr: 'L’heure s’écrit avec un h : 15 h 30.' });
  R('24-7', 'num', 0.75, 'under', { ex: ['Service client 24/7', 'Service client 24 h/24, 7 j/7'],
    run: function (c, hit) { each(c, /(^|[^\d/])(24 ?\/ ?7|7 ?[/x*×] ?24)(?![\d/])/g, function (m, i) { var a = i + m[1].length; hit(a, a + m[2].length, '24' + NB + 'h/24, 7' + NB + 'j/7'); }); },
    en: 'French says 24 h/24, 7 j/7.', zh: '法语写 24 h/24, 7 j/7。', fr: 'On écrit : 24 h/24, 7 j/7.' });
  R('numero', 'num', 0.5, 'circle', { auto: 1, ex: ['Modèle No. 3', 'Modèle n° 3'],
    run: function (c, hit) { each(c, /(^|[\s(])(?:N[oO]\.? ?|no\. ?|#)(\d{1,4})(?![\d\p{L}])/gu, function (m, i) { var a = i + m[1].length, b = i + m[0].length, s = 'n°' + NB + m[2]; hit(a, b, s, [a, b, s]); }); },
    en: '"Number" is written n° in French.', zh: '法语的"第几号"写作 n°。', fr: '« Numéro » s’abrège en n°.' });
  R('english-ordinal', 'num', 1, 'under', { ex: ['La 3rd génération', 'La 3e génération'],
    run: function (c, hit) { each(c, /(^|[^\p{L}\d])(\d+)(st|rd|th)(?!\p{L})/gu, function (m, i) { var a = i + m[1].length; hit(a, i + m[0].length, m[2] === '1' ? '1er / 1re' : m[2] + 'e'); }); },
    en: 'English ordinal. In French: 1er, 2e, 3e.', zh: '这是英语序数词。法语写 1er、2e、3e。', fr: 'Ordinal anglais : on écrit 1er, 2e, 3e.' });
  R('ordinal', 'num', 0.25, 'circle', { auto: 1, ex: ['La 2ème génération', 'La 2e génération'],
    run: function (c, hit) { each(c, /(^|[^\p{L}\d])(\d+)(ière|ère|ere|ième|ieme|ème|eme)(?!\p{L})/gu, function (m, i) { var a = i + m[1].length + m[2].length, s = m[2] === '1' ? 're' : 'e'; hit(a - m[2].length, i + m[0].length, m[2] + s, [a, i + m[0].length, s]); }); },
    en: 'A detail: the correct short forms are 1re and 2e.', zh: '小细节：正确缩写是 1re、2e。', fr: 'Un détail : les abréviations correctes sont 1re et 2e.' });
  R('tilde', 'num', 1, 'circle', { auto: 1, ex: ['Livraison en 5~8 jours', 'Livraison en 5 à 8 jours'],
    run: function (c, hit) { each(c, /(\d) ?[~～] ?(?=\d)/g, function (m, i) { hit(i, i + m[0].length + 1, 'à', [i + 1, i + m[0].length, ' à ']); }); },
    en: 'The ~ sign for a range is Chinese usage. French writes "5 à 8".', zh: '用 ~ 表示范围是中文习惯，法语写 "5 à 8"。', fr: 'Le signe ~ ne marque pas un intervalle en français : « 5 à 8 ».' });
  R('star-size', 'num', 0.75, 'circle', { auto: 1, ex: ['Taille : 30*20*5 cm', 'Taille : 30 × 20 × 5 cm'],
    run: function (c, hit) { each(c, /(\d) ?\* ?(?=\d)/g, function (m, i) { hit(i, i + m[0].length + 1, '×', [i + 1, i + m[0].length, NB + '×' + NB]); }); },
    en: 'Dimensions use the × sign, not a star.', zh: '尺寸用 ×，不用星号。', fr: 'Les dimensions s’écrivent avec le signe ×.' });
  R('m2', 'num', 0.5, 'circle', { auto: 1, ex: ['Jusqu’à 150 m2', 'Jusqu’à 150 m²'],
    run: function (c, hit) { each(c, /(\d[ \u00A0]?)(mm|cm|dm|km|m)([23])(?![\p{L}\d])/gu, function (m, i) { var b = i + m[0].length, s = m[3] === '2' ? '²' : '³'; hit(i + m[1].length, b, m[2] + s, [b - 1, b, s]); }); },
    en: 'Write m² and cm³ with the raised figure.', zh: '平方米写 m²，立方厘米写 cm³。', fr: 'On écrit m² et cm³.' });
  function screen(c, i) { var a = c.s.slice(0, i), z = c.s.slice(i).search(/[\n.;!?]/); return new RegExp('(écran|smartphone|téléphone|tablette|télé|moniteur|ordinateur|affichage|TV|roues?|jantes?|pneus?)', 'i').test(a.slice(Math.max(a.lastIndexOf('\n'), a.search(/[.!?;:][^.!?;:]*$/), 0)) + c.s.slice(i, z < 0 ? undefined : i + z)); }
  R('inches', 'num', 1.5, 'under', { ex: ['Hauteur : 5 pouces', 'Hauteur : 12,7 cm'],
    run: function (c, hit) {
      each(c, /(\d+(?:[.,]\d+)?) ?(pouces?|inch(?:es)?|["”](?=[\s,.;)x×]|$))(?!\p{L})/gmu, function (m, i) {
        var fr = /^pouce/i.test(m[2]), sc = screen(c, i); if (fr && sc) return;
        if (/["”]/.test(m[2]) && (c.s.slice(c.s.lastIndexOf('\n', i) + 1, i).match(/["“]/g) || []).length % 2) return;
        hit(i, i + m[0].length, sc ? m[1].replace('.', ',') + NB + 'pouces' : round(num(m[1]) * 2.54, 1) + NB + 'cm');
      });
    },
    en: 'France measures in centimetres. Inches are kept only for screens.', zh: '法国用厘米。只有屏幕尺寸才用英寸。', fr: 'On mesure en centimètres. Le pouce ne sert que pour les écrans.' });
  R('imperial', 'num', 1.5, 'under', { ex: ['Poids : 9 oz', 'Poids : 255 g'],
    run: function (c, hit) {
      each(c, /(\d+(?:[.,]\d+)?) ?(lbs?|fl\.? ?oz|oz|ft|feet|gallons?|miles|yards?|pieds)(?!\p{L})/giu, function (m, i) {
        var n = num(m[1]), u = m[2].toLowerCase(); if (u === 'pieds' && !/(hauteur|longueur|distance|chutes?|gouttes?|jusqu['’]à|test)( maximale)? ?:? ?(de |d['’])?$/i.test(c.s.slice(Math.max(0, i - 26), i))) return;
        hit(i, i + m[0].length, /^lb/.test(u) ? round(n * 0.4536, n < 10 ? 2 : 1) + NB + 'kg' : /^fl/.test(u) ? round(n * 29.57, 0) + NB + 'ml' : u === 'oz' ? round(n * 28.35, 0) + NB + 'g' : /^(ft|feet|pieds)/.test(u) ? round(n * 0.3048, n < 30 ? 1 : 0) + NB + 'm' : /^gal/.test(u) ? round(n * 3.785, 1) + NB + 'l' : /^mil/.test(u) ? round(n * 1.609, 0) + NB + 'km' : round(n * 0.9144, 1) + NB + 'm');
      });
    },
    en: 'French shoppers do not know ounces, pounds or feet. Convert them.', zh: '法国人不懂盎司、磅和英尺，请换算成公制。', fr: 'Onces, livres et pieds ne parlent à personne : il faut convertir.' });
  R('fahrenheit', 'num', 1.5, 'under', { ex: ['À moins de 77 °F', 'À moins de 25 °C'],
    run: function (c, hit) { each(c, /(-?\d+(?:[.,]\d+)?) ?(?:° ?F|℉|degrés? Fahrenheit)(?!\p{L})/gu, function (m, i) { hit(i, i + m[0].length, round((num(m[1]) - 32) * 5 / 9, 0) + NB + '°C'); }); },
    en: 'France uses Celsius. The figure is converted here.', zh: '法国用摄氏度，这里已换算好。', fr: 'La France utilise les degrés Celsius.' });
  R('foreign-size', 'num', 2, 'under', { say: 'taille française (36, 38, 40…)', ex: ['Taille US 8', 'Taille 38'],
    w: '(?:tailles?|pointures?) ?:? ?(?:US|UK|CN|asiatiques?|chinoises?|américaines?)',
    en: 'Give French sizes. A US or Chinese size makes people guess, then return the item.', zh: '请标法国尺码。美码或中国码只能靠猜，猜错就退货。', fr: 'Donnez la taille française : une taille américaine ou chinoise oblige à deviner.' });
  R('size-up', 'num', 1, 'wave', { say: 'Taille petit : prenez une taille au-dessus.', m: 'mal dit', ex: ['Choisissez 1-2 tailles plus grandes', 'Taille petit : prenez une taille au-dessus'],
    w: '(?:\\d ?- ?\\d|une ou deux|1 ou 2|\\d à \\d) tailles? (?:plus grandes?|au-dessus|supérieures?)|tailles? plus grandes? que (?:d\'habitude|la normale|votre taille)',
    en: 'French shops say "Taille petit : prenez une taille au-dessus".', zh: '法国店铺的说法是 "Taille petit : prenez une taille au-dessus"（偏小，建议大一码）。', fr: 'La formule d’usage : « Taille petit : prenez une taille au-dessus. »' });
  R('plug', 'num', 1.5, 'under', { say: 'prise européenne (type E/F)', ex: ['Prise : US/EU', 'Prise européenne'],
    run: function (c, hit) { each(c, /(^|[^\p{L}])((?:prise|fiche|adaptateur|plug)s?(?: (?:américaine|chinoise|britannique|anglaise|australienne)| ?:? ?(?:US|UK|AU|CN|EU|UE)(?: ?[/,] ?(?:US|UK|AU|CN|EU|UE))*))(?!\p{L})/giu, function (m, i) { var a = i + m[1].length; hit(a, a + m[2].length, 'prise européenne (type E/F)'); }); },
    en: 'Say plainly that the plug fits a French socket. US, UK and Chinese plugs do not.', zh: '写清楚插头能用法国插座。美规、英规、国标插头都插不进去。', fr: 'Dites clairement que la prise convient en France : les fiches US, UK et chinoises n’y entrent pas.' });
  R('110-volt', 'num', 2, 'under', { say: '230 V', ex: ['Tension : 110 V', 'Tension : 230 V'],
    run: function (c, hit) { if (/2[0-4]0 ?V/.test(c.s)) return; each(c, /(^|\D)((?:100|110|115|120)(?: ?[-–~] ?(?:110|120|127|130) ?)?[ \u00A0]?V)(?!\p{L})/gu, function (m, i) { var a = i + m[1].length; hit(a, a + m[2].length, '230' + NB + 'V'); }); },
    en: 'French sockets deliver 230 V. A 110 V product cannot be used there as it is.', zh: '法国电压是 230 V，110 V 的产品不能直接用。', fr: 'Le réseau français est en 230 V.' });
  R('us-date', 'num', 1, 'under', { auto: 1, ex: ['Avant le 12/25/2026', 'Avant le 25/12/2026'],
    run: function (c, hit) { each(c, /(^|[^\d/])(0?[1-9]|1[0-2])\/(1[3-9]|2\d|3[01])\/(\d{4}|\d{2})(?![\d/])/g, function (m, i) { var a = i + m[1].length, s = m[3] + '/' + m[2] + '/' + m[4]; hit(a, i + m[0].length, s, [a, i + m[0].length, s]); }); },
    en: 'In France the day comes before the month.', zh: '法国的日期是"日/月/年"。', fr: 'Le jour s’écrit avant le mois.' });
  R('pcs', 'num', 1, 'strike', { auto: 1, ex: ['Contenu : 2 pcs brosses', 'Contenu : 2 brosses'],
    run: function (c, hit) { each(c, /(^|[^\p{L}\d])(\d+)( ?)pcs?\.?(?![\p{L}\d])( (?=\p{L}{3}))?/giu, function (m, i) { var a = i + m[1].length + m[2].length, b = i + m[0].length, s = m[4] ? ' ' : NB + (+m[2] > 1 ? 'pièces' : 'pièce'); hit(a - m[2].length, b - (m[4] ? 1 : 0), m[4] ? m[2] : m[2] + s, [a, b, s]); }); },
    en: '"pcs" is English. Just write the number.', zh: '"pcs" 是英语缩写，直接写数字就行。', fr: '« pcs » est anglais : le chiffre suffit.' });
  R('beijing-time', 'num', 1, 'under', { say: 'heure de Paris', ex: ['De 9 h à 18 h, heure de Pékin', 'De 9 h à 18 h, heure de Paris'],
    w: 'heures? de (?:Pékin|Beijing|Shenzhen|Shanghai|Chine)|heure chinoise|(?:GMT|UTC) ?\\+ ?8',
    en: 'Give the hours in French time. Shoppers will not do the sum.', zh: '请写法国时间，顾客不会自己换算。', fr: 'Donnez les horaires en heure française.' });

  /* ---------- Spelling and agreement ---------- */
  R('accent', 'gram', 1, 'double', { m: 'accent', auto: 1, ex: ['Très leger et etanche', 'Très léger et étanche'],
    run: function (c, hit) { c.words.forEach(function (w) { if (w.t.length < 3 || w.t === w.t.toUpperCase()) return; var g = L.accentOf(w.t); if (!g) return; var good = w.t[0] === w.t[0].toUpperCase() ? g[0].toUpperCase() + g.slice(1) : g; if (/^\p{Lu}/u.test(w.t) && good[0] !== w.t[0]) return; hit(w.a, w.b, good, [w.a, w.b, good]); }); },
    en: 'Accents are part of the spelling. Without them the word is wrong.', zh: '重音符号是拼写的一部分，缺了就是错别字。', fr: 'L’accent fait partie de l’orthographe.' });
  R('a-grave', 'gram', 1, 'circle', { m: 'accent', auto: 1, ex: ['Facile a nettoyer, grâce a sa taille', 'Facile à nettoyer, grâce à sa taille'],
    run: function (c, hit) { each(c, new RegExp('(^|[^\\p{L}])((?:gr[aâ]ce|quant|pr[êe]te?s?|faciles?|simples?|agréables?|adaptée?s?|destinée?s?|' + 'lavables?|réservée?s?|conforme|contrairement|cousue?s?)[ \\u00A0])a(?=[ \\u00A0]\\p{L})', 'giu'), function (m, i) { var a = i + m[0].length - 1; hit(a, a + 1, 'à', [a, a + 1, 'à']); }); each(c, /(^|[\s,(])a(?= (?:partir d|base d|la fois|domicile))/g, function (m, i) { var a = i + m[1].length; hit(a, a + 1, 'à', [a, a + 1, 'à']); }); },
    en: '"a" means "has". The preposition is "à", with an accent.', zh: '"a" 是"有"，表示"在、到"的介词要写 "à"。', fr: '« a » est le verbe avoir ; la préposition s’écrit « à ».' });
  var LIG = { coeur: 'cœur', coeurs: 'cœurs', oeil: 'œil', oeuf: 'œuf', oeufs: 'œufs', soeur: 'sœur', soeurs: 'sœurs', oeuvre: 'œuvre', oeuvres: 'œuvres', voeux: 'vœux', noeud: 'nœud', noeuds: 'nœuds', boeuf: 'bœuf', manoeuvre: 'manœuvre' };
  R('oe', 'gram', 0.5, 'circle', { auto: 1, ex: ['Forme de coeur', 'Forme de cœur'],
    run: function (c, hit) { c.words.forEach(function (w) { var g = LIG[w.low]; if (!g) return; if (w.t[0] !== w.low[0]) g = g[0].toUpperCase() + g.slice(1); hit(w.a, w.b, g, [w.a, w.b, g]); }); },
    en: 'French joins the two letters: cœur, œil.', zh: '法语要把 oe 连写成 œ：cœur、œil。', fr: 'Les deux lettres sont liées : cœur, œil.' });
  var STEM = { le: 'l', la: 'l', de: 'd', que: 'qu', je: 'j', ne: 'n', se: 's', me: 'm', te: 't', lorsque: 'lorsqu', puisque: 'puisqu', jusque: 'jusqu' };
  R('elision', 'gram', 1.5, 'double', { auto: 1, ex: ['Le écran et la autonomie', 'L’écran et l’autonomie'],
    run: function (c, hit) {
      c.words.forEach(function (w, i) {
        var n = c.words[i + 1]; if (!n || !c.next(i) || /[-\/]/.test(c.s[w.a - 1] || '')) return;
        var say = null;
        if (w.low === 'si' && /^ils?$/.test(n.low)) say = w.t[0] + '’' + n.t;
        else if (w.low === 'ce' && /^(est|était|étaient)$/.test(n.low)) say = w.t[0] + '’' + n.t;
        else if (STEM[w.low] && L.vowelStart(n.low) || (w.low === 'de' && /^une?$/.test(n.low) && !/^ à/.test(c.s.slice(n.b))) || (w.low === 'que' && /^une?$/.test(n.low))) {
          if (n.t.length === 1 && !(/^[ay]$/.test(n.low) && /^(ne|je|me|te|se|que)$/.test(w.low))) return;
          if (n.t.length > 1 && n.t === n.t.toUpperCase()) return; if (/^\p{Lu}/u.test(n.t) && !L.commonish(n.low)) return;
          if (c.s[n.b] === '-' && n.low === 'e') return;
          var s = STEM[w.low]; say = (w.t[0] !== w.low[0] ? s[0].toUpperCase() + s.slice(1) : s) + '’' + n.t;
        }
        if (say) hit(w.a, n.b, say, [w.a, n.b, say]);
      });
    },
    en: 'Before a vowel, "le", "la", "de" and "que" lose their last letter: l’écran.', zh: 'le、la、de、que 在元音前要省音：l’écran。', fr: 'Devant une voyelle, on élide : l’écran, qu’il, d’un.' });
  R('cet', 'gram', 1.5, 'double', { auto: 1, ex: ['Ce appareil et sa autonomie', 'Cet appareil et son autonomie'],
    run: function (c, hit) {
      c.words.forEach(function (w, i) {
        var n = c.words[i + 1]; if (!n || !c.next(i) || !L.vowelStart(n.low) || !L.nouns[n.low] || L.nouns[n.low].n !== 's') return;
        var g = L.nouns[n.low].g, s = w.low === 'ce' && g === 'm' && !/[-]/.test(c.s[w.a - 1] || '') ? 'cet' : /^(ma|ta|sa)$/.test(w.low) ? w.low[0] + 'on' : w.low === 'nouveau' && g === 'm' ? 'nouvel' : null;
        if (s) { if (w.t[0] !== w.low[0]) s = s[0].toUpperCase() + s.slice(1); hit(w.a, n.b, s + ' ' + n.t, [w.a, w.b, s]); }
      });
    },
    en: 'The little word changes before a vowel: cet appareil, son autonomie.', zh: '元音前要变形：cet appareil、son autonomie。', fr: 'Devant une voyelle : cet appareil, son autonomie.' });
  var DUO = { 'de le': 'du', 'de les': 'des', 'à le': 'au', 'à les': 'aux' };
  R('contraction', 'gram', 1.5, 'double', { ex: ['Le poids de le robot', 'Le poids du robot'],
    run: function (c, hit) { c.words.forEach(function (w, i) { var n = c.words[i + 1], z = c.words[i + 2]; if (!n || !z || !c.next(i) || !c.next(i + 1)) return; var d = DUO[w.low + ' ' + n.low]; if (d && L.nouns[z.low]) hit(w.a, z.b, d + ' ' + z.t); }); },
    en: '"de le" and "à le" merge into "du" and "au".', zh: '"de le" 要缩合成 "du"，"à le" 缩合成 "au"。', fr: '« de le » se contracte en « du », « à le » en « au ».' });
  R('tous-les', 'gram', 1, 'double', { auto: 1, ex: ['Pour tout les sols', 'Pour tous les sols'], w: 'tout les', say: function (m) { return m.replace(/out/i, 'ous'); },
    en: 'Plural: "tous les".', zh: '复数要写 "tous les"。', fr: 'Au pluriel : « tous les ».' });
  R('sans-fil', 'gram', 1, 'double', { auto: 1, ex: ['Un casque sans fils', 'Un casque sans fil'], w: '(?:sans fils)(?! (?:ni|apparents|visibles))', say: function (m) { return m.slice(0, -1); },
    en: 'Wireless is "sans fil". With an s it can be read "without sons".', zh: '"无线"是 sans fil。加了 s 会让人读成"没有儿子"。', fr: '« Sans fil » reste au singulier ; au pluriel on peut lire « sans enfants ».' });
  /* determiners: gender and number */
  var DET = { un: 'ms', une: 'fs', le: 'ms', la: 'fs', ce: 'ms', cette: 'fs', du: 'ms', au: 'ms', ma: 'fs', ta: 'fs', sa: 'fs', les: '*p', des: '*p', ces: '*p', vos: '*p', nos: '*p', ses: '*p', plusieurs: '*p', quelques: '*p', deux: '*p', trois: '*p', quatre: '*p', votre: '*s', notre: '*s', chaque: '*s' };
  var SWAP = { un: 'une', le: 'la', ce: 'cette', du: 'de la', au: 'à la', une: 'un', la: 'le', cette: 'ce', ma: 'mon', ta: 'ton', sa: 'son' };
  function cap(s, like) { return like[0] !== like[0].toLowerCase() ? s[0].toUpperCase() + s.slice(1) : s; }
  R('gender', 'gram', 1.5, 'double', { m: 'genre', ex: ['Une aspirateur puissant', 'Un aspirateur puissant'],
    run: function (c, hit) {
      c.words.forEach(function (w, i) {
        var d = DET[w.low], n = c.words[i + 1]; if (!d || d[0] === '*' || !n || (c.words[i - 1] || w).low === 'quelqu' || !c.next(i) || c.s[w.a - 1] === '-' || c.s[n.b] === '-') return;
        var o = L.nouns[n.low]; if (!o || o.n !== 's' || o.g === d[0]) return;
        if (/^(le|la)$/.test(w.low) && L.vowelStart(n.low)) return;
        if (L.VERBY[n.low] && /^(le|la|ce)$/.test(w.low)) return;
        var s = w.low === 'cette' && L.vowelStart(n.low) ? 'cet' : SWAP[w.low];
        hit(w.a, n.b, cap(s, w.t) + ' ' + n.t);
      });
    },
    en: 'Every French noun is masculine or feminine. The small word before it is the wrong one.', zh: '法语名词分阴阳性，这里的冠词用错了性别。', fr: 'Le déterminant n’a pas le bon genre.' });
  R('plural-noun', 'gram', 1.5, 'double', { m: 'accord', ex: ['Deux brosse et des coussin', 'Deux brosses et des coussins'],
    run: function (c, hit) {
      function test(a, n, i) { var o = L.nouns[n.low]; if (!o || o.n !== 's' || L.pluralOf(n.low) === n.low || c.s[n.b] === '-') return; hit(a, n.b, c.s.slice(a, n.a) + L.pluralOf(n.t)); }
      c.words.forEach(function (w, i) {
        var n = c.words[i + 1]; if (!n) return; var d = DET[w.low];
        if (d && d[1] === 'p' && c.next(i) && c.s[w.a - 1] !== '-' && !(w.low === 'les' && L.VERBY[n.low]) && !(w.low === 'des' && /^(voyage|usage)$/.test(n.low))) test(w.a, n);
      });
      each(c, /(^|[\s(+])(\d{1,5})(?:(?: ?x)?[ \u00A0])(?=(\p{L}+))/gu, function (m, i) {
        var a = i + m[1].length, w; if (+m[2] < 2 || /(n°|taille|version|modèle|type|USB|génération|[\d,.]) ?$/i.test(c.s.slice(0, a))) return;
        w = c.words.filter(function (x) { return x.a === i + m[0].length; })[0]; if (w) test(a, w);
      });
    },
    en: 'More than one, so the noun needs its plural s.', zh: '数量大于一，名词要加复数 s。', fr: 'Au pluriel, le nom prend la marque du pluriel.' });
  var ANT = /^(hydratant|nourrissant|apaisant|respirant|chauffant|résistant|brillant)s?$/;
  R('agreement', 'gram', 1.5, 'double', { m: 'accord', ex: ['Une batterie intégré et des brosses latérale', 'Une batterie intégrée et des brosses latérales'],
    run: function (c, hit) {
      c.words.forEach(function (w, i) {
        var d = DET[w.low], n = c.words[i + 1], a = c.words[i + 2], verb = null; if (!n || !a || !c.next(i) || !c.next(i + 1)) return;
        if (!d) { if (!/^\d+$/.test('') || !d) return; }
        var o = L.nouns[n.low], p = c.words[i - 1]; if (!o || (d[1] === 'p') !== (o.n === 'p')) return;
        if (p && /^(de|d|à|du|des|aux|au)$/.test(p.low) && /^[ '’\u00A0]$/.test(c.s.slice(p.b, w.a)) && !(c.words[i - 2] && /^(doté|équipé|muni|pourvu)e?s?$/.test(c.words[i - 2].low))) return;
        if (/^(est|sont|reste|restent|semble)$/.test(a.low)) { verb = a; a = c.words[i + 3]; if (!a || !c.next(i + 2)) return; }
        var j = L.adj[a.low]; if (!j || j.g === '*' && j.n === '*') return;
        var f = o.g + o.n, good = j.forms[(o.g === 'm' ? 'm' : 'f') + o.n];
        var g = j.g !== '*' && j.g !== o.g, q = j.n !== '*' && j.n !== o.n;
        if (!g && !q) return; if (o.n === 's' && q) return;                    /* "un étui et une lampe noirs" is correct */
        var after = c.s.slice(a.b, a.b + 6);
        if (ANT.test(a.low) && a.low !== 'brillant' && !/^\s*($|[.,;:!?)\n])/.test(after)) return;
        if (L.COLOUR[a.low] && !/^\s*($|[.,;:!?)\n]|avec|pour|en )/.test(after)) return;
        if (/^ (et|ou) /.test(after) && o.n === 'p' && !g) return;            /* "les langues française et anglaise" is correct */
        hit(n.a, a.b, n.t + ' ' + (verb ? verb.t + ' ' : '') + good);
      });
    },
    en: 'In French the adjective follows the noun: feminine noun, feminine adjective. Same for the plural.', zh: '法语形容词要跟名词的阴阳性、单复数保持一致。', fr: 'L’adjectif s’accorde en genre et en nombre avec le nom.' });
  R('participle', 'gram', 1.5, 'double', { ex: ['Il est équiper d’un filtre', 'Il est équipé d’un filtre'],
    run: function (c, hit) { each(c, new RegExp('(^|[^\\p{L}])((?:est|sont|été)[ \\u00A0])((?:équip|adapt|fabriqu|test|utilis|livr|emball|recharg|' + 'intégr|certifi|approuv|compos|mont|pli|nettoy|plac|fix|utilis|protég|détach|ajust)er)(?!\\p{L})', 'giu'), function (m, i) { var a = i + m[1].length + m[2].length; hit(a, a + m[3].length, m[3].slice(0, -2) + 'é'); }); },
    en: 'After "est" the verb ends in é, not er.', zh: '"est" 后面的动词词尾是 é，不是 er。', fr: 'Après « est », le participe passé se termine par é.' });
  R('twice', 'gram', 1, 'strike', { auto: 1, ex: ['La base de de charge', 'La base de charge'],
    run: function (c, hit) { c.words.forEach(function (w, i) { var n = c.words[i + 1]; if (n && c.next(i) && w.low === n.low && /^(le|la|les|de|des|du|un|une|et|est|pour|avec|sans|dans|sur|au|à|que|qui|ou)$/.test(w.low)) hit(w.a, n.b, w.t, [w.b, n.b, '']); }); },
    en: 'The same word is typed twice.', zh: '同一个词打了两遍。', fr: 'Mot répété par erreur.' });
  R('ne-pas', 'gram', 1, 'under', { ex: ['C’est pas lourd', 'Ce n’est pas lourd'], say: 'ne … pas',
    w: '(?:c\'est|ça fait|il faut|il est|elle est|vous avez|vous devez|il y a) pas(?! (?:à pas|moins de))',
    en: 'Spoken French. In writing the negative needs "ne … pas".', zh: '这是口语，书面语的否定要写 "ne … pas"。', fr: 'À l’écrit, la négation s’écrit « ne … pas ».' });

  /* ---------- Title and repetition ---------- */
  R('long-title', 'rep', 1.5, 'bar', { m: 'trop long', ex: ['Robot aspirateur pour la maison, parquet et tapis, poils de chien et de chat, avec base de charge et télécommande\nIl aspire.', 'Robot aspirateur pour parquet et tapis\nIl aspire.'],
    run: function (c, hit) { if (c.title && c.title.t.length > 90) hit(c.title.a, c.title.b, 'marque + produit + un seul atout'); },
    en: 'The title is too long. Brand, product and one fact are enough: about 60 characters.', zh: '标题太长。品牌 + 产品 + 一个卖点就够，约 60 个字符。', fr: 'Titre trop long : la marque, le produit et un atout suffisent, en 60 signes environ.' });
  function stem(w) { return L.strip(w).replace(/(es|s|x|e)$/, ''); }
  R('title-repeat', 'rep', 1.5, 'under', { ex: ['Lampe de camping, lampe LED, lampe de tente\nElle éclaire.', 'Lampe de camping LED\nElle éclaire.'],
    run: function (c, hit) {
      if (!c.title || (c.lines.length < 2 && c.title.t.length < 60)) return; var n = {}; c.words.forEach(function (w) { if (w.a < c.title.a || w.b > c.title.b || w.t.length < 4 || L.SMALL[w.low] || /^(vous|nous|votre|plus|tout|toute|tous|toutes|elle)$/.test(w.low)) return; (n[stem(w.low)] = n[stem(w.low)] || []).push(w); });
      Object.keys(n).forEach(function (k) { n[k].slice(1).forEach(function (w) { hit(w.a, w.b, ''); }); });
    },
    en: 'The title repeats a word to please a search engine. Shoppers see spam.', zh: '标题为了搜索排名重复关键词，顾客看着像垃圾广告。', fr: 'Le titre répète un mot pour les moteurs de recherche ; le client y voit du spam.' });
  R('stuffing', 'rep', 1, 'wave', { ex: ['Le robot est là. Le robot aspire. Ce robot lave. Votre robot se charge. Un robot discret. Le robot revient. Robot silencieux.', 'Le robot aspire, lave et retourne se charger. Il reste discret.'],
    run: function (c, hit) {
      var n = {}, t = c.title ? c.title.b : -1; c.words.forEach(function (w) { if (w.a < t || w.t.length < 5 || L.SMALL[w.low] || /^(vous|votre|pouvez|cette|cela|leurs?|toute?s?|entre)$/.test(w.low)) return; (n[stem(w.low)] = n[stem(w.low)] || []).push(w); });
      Object.keys(n).forEach(function (k) { var a = n[k], lim = Math.max(5, Math.ceil(c.words.length * 0.035)); if (a.length > lim) a.slice(2).forEach(function (w) { hit(w.a, w.b, 'il, elle, ou rien'); }); });
    },
    en: 'The same word comes back too often. French avoids that: use "il" or "elle", or cut.', zh: '同一个词重复太多。法语忌重复，用代词或直接删掉。', fr: 'Le même mot revient sans cesse : un pronom, un synonyme, ou rien.' });
  R('long-sentence', 'rep', 1, 'bar', { m: 'trop long', ex: ['Ce sac est fait pour tous les jours et il a une grande poche et il a une petite poche et vous y mettez votre ordinateur et vos clés et votre gourde et il se porte à la main ou sur le dos et il reste léger même quand il est plein de choses.', 'Ce sac est fait pour tous les jours. Il a une grande poche et une petite.'],
    run: function (c, hit) { each(c, /[^.!?\n;:]+/g, function (m, i) { if (c.title && i <= c.title.a) return; var n = (m[0].match(/\p{L}+/gu) || []).length; if (n > 45) { var a = i + m[0].search(/\S/); hit(a, i + m[0].replace(/\s+$/, '').length, null); } }); },
    en: 'More than 45 words in one sentence. Cut it in two.', zh: '一句话超过 45 个词，请拆成两句。', fr: 'Plus de 45 mots : coupez la phrase en deux.' });
})(typeof window !== 'undefined' ? window : globalThis);
