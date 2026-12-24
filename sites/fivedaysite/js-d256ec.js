/* colour.js */
/* FiveDaySite: colour.
   One job: whatever colour a visitor picks, every word stays readable.
   Contrast follows the WCAG formula. Lighter and darker versions are made in the OKLCH
   colour space, so a yellow turns into a dark yellow and not into a muddy grey. */
window.FDS = window.FDS || {};

FDS.colour = (function () {

  /* "#abc", "abc", "#AABBCC" or "rgb(1, 2, 3)" become "#aabbcc". Anything else gives null. */
  function clean(text) {
    var t = String(text == null ? '' : text).trim().toLowerCase(), m;
    if ((m = t.match(/^#?([0-9a-f]{3})$/))) return '#' + m[1].replace(/./g, '$&$&');
    if ((m = t.match(/^#?([0-9a-f]{6})$/))) return '#' + m[1];
    if ((m = t.match(/^rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})/))) return toHex([+m[1], +m[2], +m[3]]);
    return null;
  }
  function rgb(hex) {
    return [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); });
  }
  function toHex(c) {
    return '#' + c.map(function (v) {
      v = Math.max(0, Math.min(255, Math.round(v)));
      return (v < 16 ? '0' : '') + v.toString(16);
    }).join('');
  }

  /* WCAG relative luminance and contrast */
  function linear(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function luminance(hex) {
    var c = rgb(hex).map(linear);
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  /* Black or white: the one that reads better on this background. One of the two always reaches 4.5. */
  function textOn(bg) { return contrast('#ffffff', bg) >= contrast('#000000', bg) ? '#ffffff' : '#000000'; }

  /* sRGB <-> OKLCH (Björn Ottosson's formulas) */
  function toLCH(hex) {
    var c = rgb(hex).map(linear),
      l = Math.cbrt(0.4122214708 * c[0] + 0.5363325363 * c[1] + 0.0514459929 * c[2]),
      m = Math.cbrt(0.2119034982 * c[0] + 0.6806995451 * c[1] + 0.1073969566 * c[2]),
      s = Math.cbrt(0.0883024619 * c[0] + 0.2817188376 * c[1] + 0.6299787005 * c[2]),
      a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
      b = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
    return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, Math.sqrt(a * a + b * b), Math.atan2(b, a)];
  }
  function linearRGB(L, C, h) {
    var a = C * Math.cos(h), b = C * Math.sin(h),
      l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3),
      m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3),
      s = Math.pow(L - 0.0894841775 * a - 1.2914855480 * b, 3);
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
  }
  /* If a colour does not exist on a screen, make it less vivid until it does. */
  function fromLCH(L, C, h) {
    L = Math.max(0, Math.min(1, L));
    for (var i = 0; i < 40; i++) {
      var c = linearRGB(L, C, h);
      if (c.every(function (v) { return v > -0.0005 && v < 1.0005; })) break;
      C *= 0.93;
    }
    return toHex(linearRGB(L, C, h).map(function (v) {
      v = Math.max(0, Math.min(1, v));
      return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
    }));
  }

  /* The same colour, moved lighter or darker only as far as needed to be read on this background. */
  function readable(hex, bg, min) {
    min = min || 4.5;
    if (contrast(hex, bg) >= min) return hex;
    var c = toLCH(hex), step = luminance(bg) > 0.18 ? -0.01 : 0.01;
    for (var L = c[0]; L >= 0 && L <= 1; L += step) {
      var t = fromLCH(L, c[1], c[2]);
      if (contrast(t, bg) >= min) return t;
    }
    return textOn(bg);
  }

  /* A version of the colour with a chosen lightness (0 to 1) and at most this much vividness. */
  function shade(hex, L, maxC) {
    var c = toLCH(hex);
    return fromLCH(L, Math.min(c[1], maxC == null ? 1 : maxC), c[2]);
  }

  /* Everything a design needs to know about one brand colour. */
  function palette(hex) {
    var brand = clean(hex) || '#1f43a8', L = toLCH(brand)[0], tint2 = shade(brand, 0.925, 0.035);
    return {
      brand: brand,
      onBrand: textOn(brand),
      ink: readable(brand, tint2, 4.6),         // the brand colour as text on white, tint or tint2
      tint: shade(brand, 0.972, 0.014),         // almost white
      tint2: tint2,                             // pale
      deep: shade(brand, 0.24, 0.06),           // almost black
      soft: shade(brand, L > 0.6 ? L - 0.2 : Math.max(0.52, L + 0.24), 0.15), // a neighbour for patterns
      ratio: Math.floor(contrast(textOn(brand), brand) * 10) / 10
    };
  }

  return { clean: clean, contrast: contrast, textOn: textOn, readable: readable, shade: shade, palette: palette, lch: toLCH };
})();
;
/* checks.js */
/* FiveDaySite: the writing helper.
   Fixed rules, no guessing: each rule looks for one thing that makes a website vague, long or
   untrue, says so in one or two sentences, and offers a one-click repair only when the repair
   is safe. English and French words are recognised. */
window.FDS = window.FDS || {};

(function () {

  /* ---------- small text tools, also used by the draft ---------- */

  /* Remove invisible characters and stray spaces. Keeps every letter in every language. */
  FDS.tidy = function (t) {
    return String(t == null ? '' : t)
      .replace(/[\u0000-\u0008\u000B-\u001F\u007F\u00AD\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '')
      .replace(/[\s\u00A0]+/g, ' ').trim();
  };
  FDS.cap = function (t) { return t ? t.charAt(0).toLocaleUpperCase() + t.slice(1) : t; };

  var CJK = /[\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/g;
  FDS.words = function (t) {
    t = FDS.tidy(t);
    var c = (t.match(CJK) || []).length;
    var w = (t.replace(CJK, ' ').match(/[\p{L}\p{N}$€£][\p{L}\p{N}$€£.,'’\-]*/gu) || []).length;
    return w + Math.round(c / 2);
  };

  /* Cut a text into sentences without tripping over "HK$2,400", "3.5", "e.g." or "Dr." */
  var SHORT = new RegExp('(^|[\\s(])(e\\.g|i\\.e|etc|mr|mrs|ms|dr|prof|st|no|nos|ltd|co|inc|approx|vs|min|max|tel|dept|est|' +
    'fig|vol|p|pp|a\\.m|p\\.m|p\\.ex|env|cf|m|mme|mlle|\\p{Lu})\\.$', 'iu');
  FDS.sentences = function (t) {
    t = FDS.tidy(t);
    var out = [], from = 0, re = /([.!?…]+["'”’»)\]]*)(\s+|$)|([。！？]+["」』”]*)\s*/g, m;
    while ((m = re.exec(t))) {
      var end = m.index + (m[1] || m[3]).length, next = t.slice(m.index + m[0].length);
      if (m[1] && next && SHORT.test(t.slice(from, m.index + 1))) continue;
      if (m[1] && next && /^[\p{Ll}]/u.test(next)) continue;
      out.push(t.slice(from, end).trim());
      from = m.index + m[0].length;
      if (!m[0]) break;
    }
    if (t.slice(from).trim()) out.push(t.slice(from).trim());
    return out;
  };

  /* ---------- word lists ---------- */

  var B = '(^|[^\\p{L}\\p{N}\\-])', E = '(?![\\p{L}\\p{N}\\-])';
  function find(text, word) { return new RegExp(B + '(' + word + ')' + E, 'iu').exec(text); }

  /* Adjectives that everyone uses. They can usually simply go. */
  var EMPTY = [
    ['innovative|innovating|innovant|innovante|innovants|innovantes', 'Everybody says it. What is new about it? Say that, or cut the word.'],
    ['cutting-edge|cutting edge|state-of-the-art|next-generation|next-gen|à la pointe', 'Readers skip it. Name the one thing that is newer, or cut it.'],
    ['revolutionary|disruptive|groundbreaking|game-changing|révolutionnaire|disruptif|disruptive', 'Let the reader decide that. Say what changes for them.'],
    ['seamless|seamlessly|frictionless|hassle-free|effortless|effortlessly', 'Say which step disappears instead, or cut the word.'],
    ['holistic|holistique', 'Few people use this word at work. Say what is included, or cut it.'],
    ['bespoke|tailor-made|tailored|sur mesure|sur-mesure', 'Say what the client can choose. That is clearer.'],
    ['turnkey|one-stop|end-to-end|clé en main|clés en main|à 360°', 'List the two or three things you really take care of.'],
    ['high-quality|top-quality|premium|haut de gamme|de qualité', 'Everybody claims it. What makes it good: the material, the time, the check at the end?'],
    ['robust|scalable|dynamic|synergistic|impactful|data-driven|results-driven|customer-centric|client-centric|agile', 'This is office language. A shop owner would not say it.'],
    ['passionate|passionné|passionnée|passionnés|passionnées', 'Passion is hard to check. How long have you done this, and how often?']
  ];

  /* Verbs and phrases with a plain twin: one click swaps them. */
  var SWAP = {
    'leverage': 'use', 'leverages': 'uses', 'leveraging': 'using', 'leveraged': 'used',
    'utilise': 'use', 'utilises': 'uses', 'utilising': 'using', 'utilised': 'used',
    'utilize': 'use', 'utilizes': 'uses', 'utilizing': 'using', 'utilized': 'used',
    'streamline': 'simplify', 'streamlines': 'simplifies', 'streamlining': 'simplifying',
    'elevate': 'improve', 'elevates': 'improves', 'elevating': 'improving',
    'optimise': 'improve', 'optimises': 'improves', 'optimising': 'improving',
    'optimize': 'improve', 'optimizes': 'improves', 'optimizing': 'improving',
    'supercharge': 'speed up', 'supercharges': 'speeds up', 'supercharging': 'speeding up',
    'curate': 'choose', 'curates': 'chooses', 'curated': 'chosen', 'curating': 'choosing',
    'in order to': 'to', 'a wide range of': 'many', 'a broad range of': 'many', 'a variety of': 'several',
    'prior to': 'before', 'as well as': 'and', 'with regard to': 'about', 'commence': 'start',
    'optimiser': 'améliorer', 'optimise la': 'améliore la', 'dans le but de': 'pour', 'afin de': 'pour',
    'au sein de': 'dans', 'une large gamme de': 'beaucoup de', 'valoriser': 'montrer'
  };

  /* Nouns that hide the real thing. Only the owner knows the right word, so no button. */
  var NOUNS = [
    ['solution|solutions', 'could be anything. Name the thing people get: a report, a visit, a machine, a class.'],
    ['ecosystem|écosystème|paradigm|synergy|synergies|synergie', 'means nothing to a busy reader. What is it, in the words you use with friends?'],
    ['value proposition|added value|value-add|valeur ajoutée', 'is a word for investors. Tell clients what they get.'],
    ['pain points|touchpoints|stakeholders|deliverables|key players', 'is meeting-room language. Say who or what you mean.'],
    ['platform|plateforme', 'can be a website, an app or a stage. Say which, and what people do on it.'],
    ['accompagnement|accompagner|accompagnons', 'hides the work. Say what you do with the client: visit, write, repair, teach?'],
    ['peace of mind|tranquillité d’esprit|tranquillité d\'esprit', 'is a feeling. Which worry goes away, exactly?'],
    ['next level|niveau supérieur|at the heart of|au cœur de|au coeur de|in today\'s world|fast-paced', 'fills space. The sentence is stronger without it.']
  ];

  /* Claims that need proof. */
  var CLAIMS = 'the best|best-in-class|world-class|leading|leader|leaders|number one|no\\. ?1|nº ?1|n° ?1|#1|trusted by|guaranteed|guarantee|100 ?%|world\'s first|award-winning|unrivalled|unrivaled|unmatched|unique|le meilleur|la meilleure|les meilleurs|garanti|garantie|numéro un|leader|incontournable';
  var VIRTUES = 'experienced|professional|reliable|trusted|trustworthy|dedicated|committed|expert|experts|expertise|excellence|highly skilled|friendly|serious|quality|expérimenté|expérimentée|fiable|professionnel|professionnelle|qualité|sérieux';

  /* Words that do not say who the reader is */
  var VAGUE = 'business businesses company companies firm firms everyone anyone everybody anybody people person persons client clients customer customers consumer consumers individual individuals user users sme smes organisation organisations organization organizations brand brands startup startups start-up start-ups professionals entreprise entreprises société sociétés gens particuliers professionnels pme tpe marques monde personnes'.split(' ');
  var FILLER = 'for to all any every each many other others our your the a an of in kind kinds type types size sizes small smaller medium medium-sized big large local new modern busy today today\'s that who which with want wants need needs like likes love loves value values good great quality better nice best and or & hong kong asia world worldwide everywhere globally around global international pour tous toutes tout les des le la l de du d en au aux qui veulent veut cherchent aiment besoin petites petits petite moyennes grandes et ou bons bonnes'.split(' ');

  /* ---------- repairs ---------- */

  function sameCase(from, to) { return /^\p{Lu}/u.test(from) ? FDS.cap(to) : to; }

  /* Take one adjective out and leave a correct sentence, or return null when that is not certain. */
  function drop(text, m) {
    var start = m.index + m[1].length, before = text.slice(0, start), after = text.slice(start + m[2].length);
    before = before.replace(/(^|\s)(very|truly|highly|really|most|more|totally|très|vraiment)\s$/i, '$1');
    if (/^\s*([.,;:!?)]|$)/.test(after)) {
      // "fast and innovative." can lose its last part; "We are innovative." cannot
      var b = before.replace(/(,| and| et| &)\s$/, '');
      return b !== before && /\p{L}$/u.test(b) ? FDS.tidy(b + after) : null;
    }
    var j = /^(,| and| et| &)\s+(\S+)/i.exec(after);
    if (j) {
      if (/^(i|we|you|they|it|he|she|our|my|the|a|an|je|nous|vous|ils|elles|on|notre|nos|le|la|les|un|une)$/i.test(j[2])) return null;
      after = ' ' + after.slice(j[1].length).trim();
    }
    before = before.replace(/,\s$/, ' ');   // "seamless, tailored boxes" keeps no stray comma
    var a = /(^|\s)(an?)\s$/i.exec(before);
    if (a) {
      var right = /^\s*[aeiou]/i.test(after) ? 'an' : 'a';
      before = before.slice(0, a.index) + a[1] + sameCase(a[2], right) + ' ';
    }
    if (/\b(is|are|was|be|am|est|sont|suis|sommes)\s$/i.test(before) && !a) return null;
    var out = FDS.tidy(before + after);
    return /^\p{Lu}/u.test(text) ? FDS.cap(out) : out;
  }

  /* Find a safe place to cut one long sentence in two. */
  var CUTS = [
    [/,? and (?=(?:I|we|they|you|it|he|she|this|there|if|when|every|each)\b)/gi, '. '],
    [/,? et (?=(?:je|nous|vous|ils|elles|on|il|elle|si|quand|chaque)(?![\p{L}]))/giu, '. '],
    [/; ?/g, '. '], [/,? but (?=\S)/gi, '. But '], [/,? mais (?=\S)/gi, '. Mais '],
    [/, which (?=(?:means|is|makes|saves|gives|lets|keeps)\b)/gi, '. This '],
    [/, ce qui (?=\S)/gi, '. Cela '], [/, so (?=(?:I|we|they|you|it)\b)/gi, '. So ']
  ];
  function cut(sentence) {
    var best = null, total = FDS.words(sentence);
    CUTS.forEach(function (c) {
      var m; c[0].lastIndex = 0;
      while ((m = c[0].exec(sentence))) {
        var left = sentence.slice(0, m.index), right = sentence.slice(m.index + m[0].length), l = FDS.words(left), r = FDS.words(right);
        if (l < 5 || r < 4) continue;
        var off = Math.abs(l - total / 2);
        if (!best || off < best.off) best = { off: off, after: left.split(' ').slice(-2).join(' '), to: left + c[1] + (/\. $/.test(c[1]) ? FDS.cap(right) : right) };
      }
    });
    return best;
  }

  /* "We are a company that makes bowls" becomes "We make bowls" */
  function baseVerb(v) {
    var odd = { is: null, has: 'have', does: 'do', goes: 'go', was: null, can: 'can', will: 'will' }, w = v.toLowerCase();
    if (w in odd) return odd[w];
    if (/(ss|sh|ch|x|zz)es$/.test(w)) return w.slice(0, -2);
    if (/[^aeiou]ies$/.test(w)) return w.slice(0, -3) + 'y';
    return /[^s]s$/.test(w) ? w.slice(0, -1) : null;
  }

  /* ---------- the rules ---------- */

  var LIMIT = { what: 20, who: 20, problem: 22, s1: 14, s2: 14, s3: 14, f1: 18, f2: 18, f3: 18, price: 20 };
  var ONE = { s1: 1, s2: 1, s3: 1 };

  function q(w) { return '“' + w + '”'; }

  /* Returns { state: 'empty' | 'push' | 'ok', notes: [{ id, title, text, fix: { label, to } }] } */
  FDS.check = function (field, raw, a, kept) {
    var text = FDS.tidy(raw), notes = [], n = FDS.words(text), low = text.toLowerCase(), m;
    a = a || {}; kept = kept || {};
    function add(id, title, words, fix) {
      if (!kept[field + ':' + id]) notes.push({ id: id, title: title, text: words, fix: fix && fix.to && fix.to !== text ? fix : null });
    }
    if (field === 'colour') return { state: FDS.colour.clean(raw) ? 'ok' : 'empty', notes: [] };
    if (!text) return { state: 'empty', notes: [] };

    /* contact details have their own simple rules */
    if (field === 'email') {
      if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@.,;<>"]{2,}$/.test(text)) add('email', 'Check the address', text.indexOf('@') < 0 ? 'An email address needs an @.' : 'Something is missing or extra. It should look like name@company.com.');
      return { state: notes.length ? 'push' : 'ok', notes: notes };
    }
    if (field === 'phone') {
      var digits = text.replace(/\D/g, '');
      if (digits.length < 7) add('phone', 'Check the number', 'This number looks too short.');
      else if (digits.length > 15 || /\p{L}/u.test(text)) add('phone', 'Check the number', 'A phone number has at most 15 digits and no letters.');
      else if (!/^(\+|00)/.test(text)) add('code', 'Add the country code', 'Visitors abroad need it, and so does WhatsApp. For Hong Kong it is +852.', digits.length === 8 ? { label: 'Add +852', to: '+852 ' + text } : null);
      return { state: notes.length ? 'push' : 'ok', notes: notes };
    }
    if (field === 'place' || field === 'hours') return { state: 'ok', notes: [] };
    if (field === 'name') {
      if (text.length > 34) add('name', 'Long name', 'It will take two lines on a phone. Is there a shorter form that people really use?');
      return { state: notes.length ? 'push' : 'ok', notes: notes };
    }

    var about = field.charAt(0) === 'f' && field.length === 2, step = ONE[field];

    /* 1. true today */
    if ((m = find(text, CLAIMS)) && !(field === 'who')) {
      var claim = m[2];
      add('claim', 'Only what is true today', 'Can you show ' + q(claim) + ' to a stranger who asks? If not, leave it out. A plain fact convinces more.');
    }
    if (about) {
      if (/^["“«'‘].+["”»'’]/.test(text) || /\b(said|says|told us|dit|a dit)\b/i.test(text)) add('quote', 'Is this a real person?', 'Print someone’s words only if they said them and agreed, with their name. Otherwise leave this out.');
      if (/\b(will|soon|plan to|planning to|going to|we aim|coming)\b/i.test(text) || /(^|\s)(bientôt|allons|prochainement|futur)(\s|$|[.,])/i.test(text)) add('future', 'Not true yet', 'Keep this for the day it happens. What can you already say today?');
      if ((m = find(text, VIRTUES)) && !/\d/.test(text) && n < 12) add('virtue', 'Turn it into a fact', q(FDS.cap(m[2])) + ' is an opinion. How many years, where, which diploma or licence?');
      if (/\b\d[\d,.]*\+?\s*(happy |satisfied )?(clients|customers|users|companies)\b/i.test(text)) add('count', 'Only what is true today', 'Good, if you can name them when someone asks. If not, leave the number out.');
    }

    /* 2. say it exactly */
    if (field === 'what') {
      if (n < 3) add('short', 'A little more', 'Say the action and the thing, as in “I repair bicycles at your office”.');
      if ((m = /^(we are|we're|we’re|i am|i'm|i’m) (?:an?|the) (?:[\p{L}\-]+ ){0,3}?(?:company|studio|team|startup|start-up|agency|firm|business|brand|consultant|consultancy) (?:that|which|who) (\p{L}+)\s+(.+)$/iu.exec(text))) {
        var v = baseVerb(m[2]), who1 = /^i/i.test(m[1]) ? 'I' : 'We';
        add('weare', 'Start with what you do', 'The first words are the ones people read. Put the action there.', v ? { label: 'Say “' + who1 + ' ' + v + ' …”', to: who1 + ' ' + v + ' ' + m[3] } : null);
      } else if (/^(we are|we're|we’re|nous sommes) (an?|the|une?|la|le)\s/i.test(text)) add('weare', 'Start with what you do', 'The first words are the ones people read. Try “We make…”, “We repair…”, “We teach…”.');
      if (/\b(help|helps|helping|enable|enables|empower|empowers|empowering|support|supports)\b/i.test(text) && /\b(grow|succeed|success|thrive|achieve|reach|scale|transform|potential|goals|better)\b/i.test(text)) add('help', 'Show the work', '“Help” hides what you do. What do you hand over at the end: a report, a repaired thing, a finished room?');
    }
    if (field === 'who') {
      var left = low.replace(/[.,;:!?()]/g, ' ').split(/[\s\/]+/).filter(Boolean), vague = left.filter(function (w) { return VAGUE.indexOf(w) >= 0; }),
        rest = left.filter(function (w) { return VAGUE.indexOf(w) < 0 && FILLER.indexOf(w) < 0; });
      if (vague.length && !rest.length) {
        var w0 = vague[0], seen = (find(text, w0.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) || [])[2] || w0, firms = /^(bus|comp|firm|sme|org|entr|soc|pme|tpe|prof)/.test(w0);
        add('vague', 'Who exactly?', 'A job title or a kind of company works better than ' + q(seen) + '. For example: ' + (firms ? '“dental clinics with one or two dentists”.' : /^(brand|start|marq)/.test(w0) ? '“food brands sold in three shops or fewer”.' : '“parents of children under six”.'));
      } else if (/^(we|our|i|my|nous|notre|nos|je|mon|mes)\b/i.test(text)) add('self', 'This line is about them', 'Name the reader: their job, their kind of company, their situation.');
      if ((text.match(/,/g) || []).length >= 3) add('many', 'Many readers at once', 'Start with the one who would call you first. You can add the others later.');
    }
    if (field === 'problem') {
      if (n < 5) add('short', 'Describe one moment', 'What happens on a bad day? For example: “The invoice is late and nobody knows who has the file.”');
      if ((m = find(text, 'inefficiency|inefficiencies|efficiency|efficient|challenge|challenges|issues|complexity|lack of|difficulties|struggle|struggles|problems|défis|manque de|difficultés|problèmes|complexité'))) add('abstract', 'Make it visible', q(FDS.cap(m[2])) + ' could be anything. What does it cost them: hours, money, a lost client?');
      if (/(^|\s)(we|our|us|i|my|nous|notre|nos)(\s|[.,'’]|$)/i.test(text)) add('self', 'Stay with them', 'This part is about their day, without you. What you do comes in the next question.');
    }
    if (step) {
      if (/^(the|an?|our|your|my|le|la|les|un|une|notre|votre)\s/i.test(text)) add('verb', 'Start with a verb', '“Send”, “Choose”, “We collect”, “You get”: a step is something that somebody does.');
      if (field === 's1' && !FDS.tidy(a.s2) && !FDS.tidy(a.s3) && kept.left) add('one', 'What happens next?', 'Two or three steps are easier to trust than one.');
    }
    if (field === 'price') {
      var number = /\d/.test(text), act = new RegExp('\\b(' + 'call|visit|book|write|send|free|test|trial|try|start|meet|' +
        'order|ask|come|appel|appelez|écrivez|réservez|gratuit|essai|commandez|venez)', 'i').test(text);
      if ((m = find(text, 'affordable|competitive|reasonable|on request|upon request|depends|contact us for|get a quote|tailored quote|sur devis|sur demande|abordable|compétitif|compétitifs|raisonnable'))) add('price', 'Give one number', q(FDS.cap(m[2])) + ' means something else to everybody. A starting price is enough: “From HK$3,000”.');
      else if (!number && !act) add('price', 'A number or a first step', 'For example “From HK$3,000 a month”, or “Start with a free 20-minute call”.');
    }

    /* 3. plain words */
    EMPTY.forEach(function (r) {
      if ((m = find(text, r[0]))) {
        var to = drop(text, m);
        add('j-' + m[2].toLowerCase(), q(FDS.cap(m[2])), r[1], to ? { label: 'Cut the word', to: to } : null);
      }
    });
    Object.keys(SWAP).forEach(function (w) {
      if ((m = find(text, w))) {
        var s = m.index + m[1].length, plain = sameCase(m[2], SWAP[w]);
        add('j-' + w, 'Shorter word', q(FDS.cap(m[2])) + ' can simply be ' + q(SWAP[w]) + '.', { label: 'Use “' + SWAP[w] + '”', to: text.slice(0, s) + plain + text.slice(s + m[2].length) });
      }
    });
    NOUNS.forEach(function (r) {
      if ((m = find(text, r[0]))) add('j-' + m[2].toLowerCase(), 'Say it plainly', q(FDS.cap(m[2])) + ' ' + r[1]);
    });

    /* 4. short */
    var letters = text.replace(/[^\p{L}]/gu, ''), upper = letters.replace(/[^\p{Lu}]/gu, '');
    if (letters.length > 14 && upper.length / letters.length > 0.7) add('caps', 'Capitals are hard to read', 'Normal letters are quicker. The design will make it big.', { label: 'Use normal letters', to: FDS.sentences(text.toLowerCase()).map(FDS.cap).join(' ') });
    var all = FDS.sentences(text), lim = LIMIT[field] || 20;
    for (var i = 0; i < all.length; i++) {
      var k = FDS.words(all[i]);
      if (k <= lim) continue;
      if (step) { add('long', 'Keep it to one line', 'This step has ' + k + ' words. Up to ' + lim + ' fits on one line of a phone or two.'); break; }
      var c = cut(all[i]), copy = all.slice();
      if (c) copy[i] = c.to;
      add('long', 'Long sentence', k + ' words. People read faster below ' + lim + '.' + (c ? ' You could stop after ' + q(c.after) + '.' : ' Can it be two sentences?'), c ? { label: 'Split it there', to: copy.join(' ') } : null);
      break;
    }
    if (all.length > (field === 'problem' ? 3 : field === 'what' ? 3 : 4) && !step) add('much', 'That is a lot of text', all.length + ' sentences. Keep the two that matter most.');

    return { state: notes.length ? 'push' : 'ok', notes: notes };
  };

  /* All the fields of one question, joined: used for the little progress marks. */
  FDS.QUESTIONS = [
    { id: 'what', fields: ['what'] }, { id: 'who', fields: ['who'] }, { id: 'problem', fields: ['problem'] },
    { id: 'steps', fields: ['s1', 's2', 's3'] }, { id: 'facts', fields: ['f1', 'f2', 'f3'] }, { id: 'price', fields: ['price'] },
    { id: 'contact', fields: ['email', 'phone', 'place', 'hours'] }, { id: 'name', fields: ['name', 'colour'] }
  ];
  FDS.stateOf = function (question, a, kept) {
    var s = question.fields.filter(function (f) { return f !== 'colour'; }).map(function (f) { return FDS.check(f, a[f], a, kept).state; });
    if (s.every(function (x) { return x === 'empty'; })) return 'empty';
    return s.indexOf('push') >= 0 ? 'push' : 'ok';
  };
})();
;
/* samples.js */
/* FiveDaySite: three complete samples. Every company, person and number here is invented. */
window.FDS = window.FDS || {};
FDS.SAMPLES = {
  clay: {
    label: 'Ceramics brand', design: 'catalogue',
    a: {
      what: 'We make stoneware plates and bowls for restaurants, in small sets.',
      who: 'Restaurants that want plates nobody else has',
      problem: 'Catalogue plates look the same in every dining room. When one breaks, the pattern is already gone.',
      s1: 'Choose a shape and a glaze from six samples',
      s2: 'Try one place setting for a week of real service',
      s3: 'Receive the full set, with spares from the same firing',
      f1: 'Every piece is thrown by hand in one workshop',
      f2: 'Each glaze recipe is written down, so a broken plate can be made again',
      f3: 'Safe in the dishwasher, and the glazes are lead-free',
      price: 'From HK$180 a plate, in sets of twelve. Samples are lent free for one week.',
      email: 'hello@example.com', phone: '+852 0000 0000', place: 'Workshop visits by appointment, Hong Kong', hours: 'Tuesday to Saturday, 10 am to 6 pm',
      name: 'Ninefold Clay', colour: '#1f43a8'
    }
  },
  books: {
    label: 'Independent accountant', design: 'letter',
    a: {
      what: 'I keep the books and file the tax returns of small restaurants.',
      who: 'Owners who run one to five restaurants in Hong Kong',
      problem: 'Receipts pile up in a drawer until the tax letter arrives. Then a whole weekend goes into sorting them.',
      s1: 'Send photos of your receipts, once a week',
      s2: 'I sort them and write to you if one is missing',
      s3: 'You get two pages each month: what came in, what went out',
      f1: 'Nine years in an audit firm before going independent',
      f2: 'You always talk to me, never to a call centre',
      f3: 'The monthly fee is agreed before we start',
      price: 'From HK$2,400 a month. The first call is free and takes 20 minutes.',
      email: 'orla@example.com', phone: '+852 0000 0000', place: 'Hong Kong, at your restaurant or by phone', hours: 'Monday to Friday, 9 am to 5 pm',
      name: 'Orla Fenwick Accounts', colour: '#7a1f3d'
    }
  },
  cells: {
    label: 'Battery recycling start-up', design: 'poster',
    a: {
      what: 'We collect used batteries from offices and shops.',
      who: 'Office managers and shop owners with a box of old batteries under the desk',
      problem: 'Old batteries end up in a drawer or in the bin. Nobody knows who should take them, or when.',
      s1: 'Ask for a box and put it next to the printer',
      s2: 'We pick it up when it is full',
      s3: 'You get a note that says how many kilos went where',
      f1: 'Two founders, both chemists by training',
      f2: 'We collect on Hong Kong Island and in Kowloon',
      f3: 'Small batteries only for now, from AA cells to laptop packs',
      price: 'HK$450 per pick-up. The box is free.',
      email: 'box@example.com', phone: '+852 0000 0000', place: 'Hong Kong', hours: 'Pick-ups on Tuesdays and Thursdays',
      name: 'Spentwell', colour: '#ffd400'
    }
  }
};
;
/* site.js */
/* FiveDaySite: answers in, website out.
   FDS.build(state, { edit }) returns { css, body, title, description }.
   With edit: true every sentence carries data-k, so the tool knows which answer to change.
   FDS.file(state, fontCSS) returns the finished one-file website that a visitor downloads.
   Nothing is ever added to what the visitor says, except short headings such as "How it works". */
window.FDS = window.FDS || {};

(function () {
  var tidy = FDS.tidy;
  FDS.esc = function (t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  var esc = FDS.esc;

  /* Headings the visitor did not write. They can be changed in the preview too. */
  FDS.HEADINGS = {
    en: { how: 'How it works', facts: 'Good to know', price: 'Price', start: 'How to start', contact: 'Contact', me: 'Write to us', us: 'Write to us', pre: 'For ', first: ['First', 'Then', 'Finally'], skip: 'Skip to the text', parts: 'Parts of this page', call: 'Phone', where: 'Where', when: 'When' },
    fr: { how: 'Comment ça se passe', facts: 'Bon à savoir', price: 'Prix', start: 'Pour commencer', contact: 'Contact', me: 'M’écrire', us: 'Nous écrire', pre: 'Pour ', first: ['D’abord', 'Ensuite', 'Enfin'], skip: 'Aller au texte', parts: 'Parties de la page', call: 'Téléphone', where: 'Où', when: 'Quand' }
  };

  function dot(t) { return !t || /[.!?…。！？:;]["'”’»)\]]*$/.test(t) ? t : /[\u3040-\u9FFF]$/.test(t) ? t + '。' : t + '.'; }

  /* "Owners who..." reads "For owners who...", but "Kowloon cafes" keeps its capital. */
  function whoLine(t, pre) {
    if (!t || /[\u3040-\u9FFF]/.test(t)) return t;
    if (/^(for|pour|aux?)\s/i.test(t)) return dot(FDS.cap(t));
    var w = t.split(/\s/)[0];
    if (/^[A-ZÀ-Ý][a-zà-ÿ’'-]+$/.test(w) && (/s$/.test(w) || /^(small|people|anyone|new|young|independent|office|shop|busy|family|first|any|every|the|le|la|une?|toute?)$/i.test(w)) && !/^(paris|french|english|chinese|les?)$/i.test(w)) t = t.charAt(0).toLowerCase() + t.slice(1);
    return dot(pre + (pre === 'Pour ' && /^Les?\s/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t));
  }

  /* Every piece of text of the page, by key. "what.0" is the first sentence, "what.1" the rest. */
  FDS.texts = function (st) {
    var a = {}, h = FDS.HEADINGS[st.lang] || FDS.HEADINGS.en, own = st.t || {}, o = {};
    Object.keys(st.a).forEach(function (k) { a[k] = tidy(st.a[k]); });
    ['what', 'problem', 'price'].forEach(function (k) {
      var s = FDS.sentences(a[k]);
      o[k + '.0'] = dot(s[0] || ''); o[k + '.1'] = dot(s.slice(1).join(' '));
    });
    o.who = whoLine(a.who, h.pre);
    ['s1', 's2', 's3', 'f1', 'f2', 'f3', 'email', 'phone', 'place', 'hours', 'name'].forEach(function (k) { o[k] = a[k] || ''; });
    o['t.how'] = own.how || h.how; o['t.facts'] = own.facts || h.facts; o['t.contact'] = own.contact || h.contact;
    o['t.price'] = own.price || (/\d/.test(a.price || '') ? h.price : h.start);
    o['t.cta'] = own.cta || (/^(i|i'm|i’m|je|j['’]\S*)(\s|$)/i.test(a.what || '') ? h.me : h.us);
    o.h = h;
    return o;
  };

  /* The way back: a sentence changed in the preview goes into the answer it came from. */
  /* "other" is the neighbour sentence as it was when the change began: it must survive half-typed text. */
  FDS.other = function (st, key) { var m = /^(what|problem|price)\.([01])$/.exec(key); return m ? FDS.texts(st)[m[1] + (m[2] === '0' ? '.1' : '.0')] : ''; };
  FDS.put = function (st, key, value, other) {
    value = tidy(value);
    var m = /^(what|problem|price)\.([01])$/.exec(key);
    if (m && other == null) other = FDS.other(st, key);
    if (m) st.a[m[1]] = tidy(m[2] === '0' ? (other ? dot(value) + ' ' + other : value) : other + ' ' + value);
    else if (key.slice(0, 2) === 't.') st.t[key.slice(2)] = value;
    else if (key === 'who') st.a.who = FDS.cap(value.replace(/^(for|pour)\s+/i, '').replace(/\.$/, ''));
    else st.a[key] = value;
    return m ? m[1] : key;
  };

  /* A pattern drawn from the letters of the name. Same name, same pattern. */
  FDS.pattern = function (name, p, cols, rows, from) {
    var h = 2166136261, i, s = (name || 'a') + (from || '');
    for (i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
    function next(n) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h = (h + 0x6D2B79F5) >>> 0; return ((h ^ (h >>> 13)) >>> 0) % n; }
    var S = 40, inks = [p.brand, p.soft, p.deep, p.tint2], out = '', last = -1;
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var g = [p.tint2, p.brand, p.tint2, p.deep][next(4)], ink = inks[next(4)], k = next(6), X = x * S, Y = y * S;
      if (k === last) k = (k + 1) % 6; last = k;
      if (ink === g) ink = g === p.brand ? p.tint2 : p.brand;
      out += '<path fill="' + g + '" d="M ' + X + ' ' + Y + ' h 40.6 v 40.6 h -40.6 z"/>';
      var R = X + S, D = Y + S, c = X + S / 2, m = Y + S / 2;
      out += '<path fill="' + ink + '" d="' + [
        'M ' + X + ' ' + Y + ' h 40 a 40 40 0 0 1 -40 40 z',
        'M ' + R + ' ' + D + ' h -40 a 40 40 0 0 1 40 -40 z',
        'M ' + X + ' ' + m + ' a 20 20 0 0 1 40 0 z',
        'M ' + X + ' ' + m + ' a 20 20 0 0 0 40 0 z',
        'M ' + c + ' ' + (Y + 7) + ' a 13 13 0 0 1 0 26 a 13 13 0 0 1 0 -26 z',
        'M ' + X + ' ' + D + ' L ' + R + ' ' + Y + ' V ' + D + ' z'
      ][k] + '"/>';
    }
    return '<svg viewBox="0 0 ' + cols * S + ' ' + rows * S + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + out + '</svg>';
  };

  FDS.validEmail = function (t) { return /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@.,;<>"]{2,}$/.test(t || ''); };

  FDS.build = function (st, opt) {
    var edit = opt && opt.edit, x = FDS.texts(st), p = FDS.colour.palette(st.a.colour), tools = {
      x: x, p: p, esc: esc,
      /* one piece of text in one tag; nothing at all when it is empty */
      el: function (tag, key, cls) {
        return x[key] ? '<' + tag + (cls ? ' class="' + cls + '"' : '') + (edit ? ' data-k="' + key + '"' : '') + '>' + esc(x[key]) + '</' + tag + '>' : '';
      },
      span: function (key) { return edit ? '<span data-k="' + key + '">' + esc(x[key]) + '</span>' : esc(x[key]); },
      mail: function (cls, key) {
        if (!x.email) return '';
        var inner = tools.span(key || 'email');
        return FDS.validEmail(x.email) ? '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="mailto:' + esc(encodeURIComponent(x.email).replace('%40', '@')) + '">' + inner + '</a>' : key ? '' : '<span>' + inner + '</span>';
      },
      tel: function () {
        var n = x.phone.replace(/[^\d+]/g, '');
        return !x.phone ? '' : n.length > 6 ? '<a href="tel:' + n + '">' + tools.span('phone') + '</a>' : tools.span('phone');
      },
      steps: ['s1', 's2', 's3'].filter(function (k) { return x[k]; }),
      facts: ['f1', 'f2', 'f3'].filter(function (k) { return x[k]; }),
      hasContact: !!(x.email || x.phone || x.place || x.hours)
    };
    var d = FDS.DESIGNS[st.design] || FDS.DESIGNS.letter, start = x['what.0'] || x.name;
    var desc = tidy([x['what.0'], x.who].join(' '));
    return {
      css: FDS.CSSBASE + d.css(p, tools), body: d.body(tools), fonts: d.fonts, palette: p,
      title: cutTo(x.name && x['what.0'] ? x.name + ': ' + x['what.0'].replace(/\.$/, '') : start || 'Draft', 65),
      description: cutTo(desc, 158)
    };
  };
  function cutTo(t, n) { return t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…'; }

  FDS.CSSBASE =
    '*,*::before,*::after{box-sizing:border-box}\n' +
    'html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}\n' +
    'body,h1,h2,h3,p,ol,ul,dl,dd,figure{margin:0;padding:0}\n' +
    'ol,ul{list-style:none}\n' +
    'body{overflow-wrap:anywhere;-webkit-font-smoothing:antialiased}\n' +
    'svg{display:block;width:100%;height:100%}\n' +
    'a{color:inherit;text-underline-offset:.18em;text-decoration-thickness:max(1px,.06em)}\n' +
    'a:focus-visible{outline:3px solid currentColor;outline-offset:3px}\n' +
    '.skip{position:absolute;left:-999px;top:8px;z-index:9;background:#fff;color:#000;padding:12px 16px}\n.skip:focus{left:8px}\n' +
    '@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}\n';

  /* The website as one file. Readable on purpose: the owner or any developer can continue from it. */
  FDS.file = function (st, fontCSS) {
    var b = FDS.build(st), x = FDS.texts(st), first = esc(Array.from(x.name || x['what.0'] || 'A')[0] || 'A'),
      icon = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="' + b.palette.brand + '"/><text x="16" y="23" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="20" fill="' + b.palette.onBrand + '">' + first + '</text></svg>');
    return '<!doctype html>\n<html lang="' + (st.lang === 'fr' ? 'fr' : 'en') + '">\n<head>\n<meta charset="utf-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + esc(b.title) + '</title>\n' +
      (b.description ? '<meta name="description" content="' + esc(b.description) + '">\n<meta property="og:description" content="' + esc(b.description) + '">\n' : '') +
      '<meta property="og:title" content="' + esc(b.title) + '">\n<meta property="og:type" content="website">\n<meta name="theme-color" content="' + b.palette.brand + '">\n' +
      '<link rel="icon" href="' + icon.replace(/'/g, '%27') + '">\n<style>\n' + (fontCSS ? fontCSS + '\n' : '') + b.css + '</style>\n</head>\n<body>\n' + b.body + '\n</body>\n</html>\n';
  };
})();
;
/* designs.js */
/* FiveDaySite: the three designs.
   They differ in typeface, order, structure and use of colour, not only in colour:
   Letter     one column of serif text, read from top to bottom like a letter
   Poster     full-width bands, very large capitals, the brand colour everywhere
   Catalogue  a grid with a fixed side column and a pattern drawn from the name */
window.FDS = window.FDS || {};
FDS.SANS = '"Instrument Sans","PingFang HK","PingFang SC","Noto Sans CJK HK","Microsoft JhengHei",system-ui,sans-serif';

FDS.DESIGNS = {

  /* ------------------------------------------------------------------ */
  letter: {
    name: 'Letter', about: 'Calm. Reads like a letter from you.', fonts: ['Newsreader'],
    body: function (o) {
      var x = o.x, h = x.h, el = o.el;
      function row(side, main, cls, id) { return main ? '<section class="row' + (cls ? ' ' + cls : '') + '"' + (id ? ' id="' + id + '"' : '') + '>\n<div class="side">' + side + '</div>\n<div class="main">' + main + '</div>\n</section>\n' : ''; }
      return '<a class="skip" href="#text">' + h.skip + '</a>\n<header class="row top">\n<div class="side"></div>\n<div class="main">' + el('p', 'name', 'name') + o.mail('', 't.cta') + '</div>\n</header>\n<main id="text">\n' +
        row('', el('h1', x['what.0'] ? 'what.0' : 'name') + el('p', 'what.1', 'lead') + el('p', 'who', 'lead'), 'open') +
        row('', el('h2', 'problem.0', 'say') + el('p', 'problem.1')) +
        row(o.steps.length ? el('h2', 't.how', 'label') : '', o.steps.length ? '<ol class="steps">' + o.steps.map(function (k, i) {
          var w = h.first[o.steps.length > 1 && i === o.steps.length - 1 ? 2 : i];
          return '\n<li>' + (o.steps.length > 1 ? '<span class="when">' + w + '</span>' : '') + el('p', k) + '</li>';
        }).join('') + '\n</ol>' : '', '', 'how') +
        row(o.facts.length ? el('h2', 't.facts', 'label') : '', o.facts.length ? '<ul class="facts">' + o.facts.map(function (k) { return '\n<li>' + el('p', k) + '</li>'; }).join('') + '\n</ul>' : '') +
        row(x['price.0'] ? el('h2', 't.price', 'label') : '', el('p', 'price.0', 'big') + el('p', 'price.1')) +
        '</main>\n' + (o.hasContact || x.name ? '<footer class="row end" id="contact">\n<div class="side">' + (o.hasContact ? el('h2', 't.contact', 'label') : '') + '</div>\n<div class="main">' +
        (x.email ? '<p class="big">' + o.mail() + '</p>' : '') + (x.phone ? '<p>' + o.tel() + '</p>' : '') + el('p', 'place') + el('p', 'hours') + el('p', 'name', 'sign') + '</div>\n</footer>' : '');
    },
    css: function (p, o) {
      var n = o.x['what.0'].length;
      return 'body{ font:400 19px/1.55 Newsreader,"Iowan Old Style",Georgia,"Songti TC","Noto Serif CJK HK",serif; color:#1b1b1b; background:#fff; border-left:12px solid ' + p.brand + '; min-height:100vh}\n' +
        '.row{ padding:0 22px; margin:0 0 64px}\n.main{ max-width:640px}\n' +
        '.top{ margin:0 0 72px; padding-top:26px}\n.top .main{ display:flex; flex-wrap:wrap; gap:6px 24px; justify-content:space-between; align-items:baseline}\n.top a{ color:' + p.ink + '; padding:8px 0}\n.name{ font-size:21px}\n' +
        'h1{ font-weight:400; font-size:' + (n > 110 ? 32 : n > 70 ? 37 : 43) + 'px; line-height:1.1; letter-spacing:-.015em; text-wrap:balance}\n' +
        '.lead{ font-size:21px; line-height:1.45; margin-top:22px}\n.say{ font-weight:400; font-size:27px; line-height:1.28; margin-bottom:12px; text-wrap:pretty}\n' +
        '.label{ font-weight:400; font-size:19px; line-height:1.4; color:' + p.ink + '; margin-bottom:14px}\n' +
        '.steps li,.facts li{ padding:14px 0; border-top:1px solid #cfcfcf}\n.steps li:last-child,.facts li:last-child{ border-bottom:1px solid #cfcfcf}\n.when{ display:block; color:' + p.ink + '}\n.steps p{ font-size:22px; line-height:1.35}\n' +
        '.big{ font-size:27px; line-height:1.28; margin-bottom:10px}\n.end{ margin-bottom:0; padding-bottom:72px}\n.end a{ color:' + p.ink + '}\n.sign{ font-size:34px; line-height:1.15; margin-top:40px; letter-spacing:-.01em}\n' +
        '@media (min-width:820px){\nbody{ font-size:21px; border-left-width:28px}\n.row{ display:grid; grid-template-columns:minmax(150px,230px) minmax(0,680px); gap:40px; padding:0 56px; margin-bottom:104px}\n.main{ max-width:none}\n.top{ margin:0 0 120px; padding-top:44px}\n' +
        'h1{ font-size:' + (n > 110 ? 44 : n > 70 ? 54 : 66) + 'px; line-height:1.05}\n.lead{ font-size:25px; margin-top:30px}\n.say,.big{ font-size:35px; line-height:1.24}\n.label{ font-size:21px; padding-top:12px; margin:0}\n.steps li{ display:grid; grid-template-columns:110px 1fr; align-items:baseline}\n.steps li p:only-child{ grid-column:1/-1}\n.steps p{ font-size:25px}\n.sign{ font-size:46px; margin-top:64px}\n.end .label{ padding-top:10px}\n}\n';
    }
  },

  /* ------------------------------------------------------------------ */
  poster: {
    name: 'Poster', about: 'Loud. Very big words on your colour.', fonts: ['Big Shoulders Display', 'Instrument Sans'],
    body: function (o) {
      var x = o.x, h = x.h, el = o.el;
      return '<a class="skip" href="#text">' + h.skip + '</a>\n<header class="hero">\n<div class="top">' + el('p', 'name', 'name') + o.mail('btn', 't.cta') + '</div>\n' + el('h1', x['what.0'] ? 'what.0' : 'name') + '\n<div class="sub">' + el('p', 'what.1') + el('p', 'who') + '</div>\n</header>\n<main id="text">\n' +
        (x['problem.0'] ? '<section class="band dark">' + el('h2', 'problem.0', 'shout') + el('p', 'problem.1', 'body') + '</section>\n' : '') +
        (o.steps.length ? '<section class="band" id="how">' + el('h2', 't.how', 'head') + '<ol class="steps">' + o.steps.map(function (k, i) { return '\n<li>' + (o.steps.length > 1 ? '<span class="no" aria-hidden="true">' + (i + 1) + '</span>' : '') + el('p', k) + '</li>'; }).join('') + '\n</ol></section>\n' : '') +
        (o.facts.length ? '<section class="band pale">' + el('h2', 't.facts', 'head') + '<ul class="facts">' + o.facts.map(function (k) { return '\n<li>' + el('p', k) + '</li>'; }).join('') + '\n</ul></section>\n' : '') +
        (x['price.0'] ? '<section class="band brand">' + el('h2', 't.price', 'head') + el('p', 'price.0', 'shout') + el('p', 'price.1', 'body') + '</section>\n' : '') +
        '</main>\n' + (o.hasContact || x.name ? '<footer class="band dark" id="contact">' + (o.hasContact ? el('h2', 't.contact', 'head') : '') + (x.email ? '<p class="mail">' + o.mail() + '</p>' : '') + '<div class="lines">' + (x.phone ? '<p>' + o.tel() + '</p>' : '') + el('p', 'place') + el('p', 'hours') + el('p', 'name') + '</div></footer>' : '');
    },
    /* The headline fills the first screen whatever its length: size from the number of letters. */
    fit: function (t, W, H, max) {
      function em(s) { var n = 0; for (var i = 0; i < s.length; i++) n += /[\u3000-\u9FFF\uAC00-\uD7AF\uFF00-\uFFEF]/.test(s[i]) ? 1 : s[i] === ' ' ? 0.24 : /[MW@]/i.test(s[i]) ? 0.68 : /[IJ1.,'’:;]/i.test(s[i]) ? 0.28 : 0.5; return n || 1; }
      var word = t.split(/\s+/).reduce(function (m, w) { return /[\u3000-\u9FFF]/.test(w) ? m : Math.max(m, em(w)); }, 1);
      return Math.round(Math.max(30, Math.min(max, Math.sqrt(H * W / (em(t) * 0.9)) * 0.94, Math.max(W / word * 0.97, 30))));
    },
    css: function (p, o) {
      var t = o.x['what.0'] || o.x.name || 'A', m = o.x.email || 'a', d = this,
        ph = d.fit(t, 346, 470, 128), pd = d.fit(t, 1184, 520, 230), mh = Math.min(64, d.fit(m, 346, 70, 64)), md = d.fit(m, 1184, 150, 150);
      return 'body{ font:400 18px/1.5 ' + FDS.SANS + '; color:#000; background:#fff}\n' +
        'h1,.shout,.head,.steps p,.no,.facts p,.mail,.name{ font-family:"Big Shoulders Display","Arial Narrow","PingFang HK","Noto Sans CJK HK","Microsoft JhengHei",Impact,sans-serif; font-weight:800; text-transform:uppercase; line-height:.93}\n' +
        '.hero{ background:' + p.brand + '; color:' + p.onBrand + '; min-height:min(100vh,760px); padding:20px 22px 30px; display:flex; flex-direction:column}\n' +
        '.top{ display:flex; flex-wrap:wrap; gap:10px 20px; justify-content:space-between; align-items:center}\n.name{ font-size:26px}\n.btn{ background:' + p.onBrand + '; color:' + (p.onBrand === '#000000' ? '#fff' : '#000') + '; padding:11px 16px; text-decoration:none; font-weight:600}\n' +
        'h1{ font-size:' + (ph / 3.9).toFixed(2) + 'vw; margin:40px 0 28px; letter-spacing:-.005em; line-height:.9}\n.sub{ margin-top:auto; font-size:20px; line-height:1.4; font-weight:500; max-width:34em}\n.sub p+p{ margin-top:8px}\n' +
        '.band{ padding:52px 22px 56px}\n.dark{ background:' + p.deep + '; color:#fff}\n.pale{ background:' + p.tint2 + '}\n.brand{ background:' + p.brand + '; color:' + p.onBrand + '}\n' +
        '.shout{ font-size:52px; text-wrap:balance}\n.head{ font-size:30px; margin-bottom:26px}\n.body{ margin-top:18px; font-size:20px; max-width:32em}\n' +
        '.steps li{ display:grid; grid-template-columns:84px 1fr; gap:6px; align-items:center; border-top:6px solid #000; padding:14px 0 20px}\n.steps li p:only-child{ grid-column:1/-1}\n.no{ font-size:128px; line-height:.8}\n.steps p{ font-size:33px; line-height:1}\n' +
        '.facts p{ font-size:30px; line-height:1.02; padding:16px 0}\n.facts li+li{ border-top:2px solid #000}\n' +
        '.mail{ font-size:' + (mh / 3.9).toFixed(2) + 'vw; line-height:1.05; margin-bottom:26px; overflow-wrap:anywhere}\n.lines p+p{ margin-top:4px}\n.lines .name{ margin-top:28px}\n' +
        '@media (min-width:820px){\nbody{ font-size:20px}\n.hero{ padding:30px 48px 44px}\n.name{ font-size:34px}\nh1{ font-size:min(' + (pd / 12.8).toFixed(2) + 'vw,' + Math.round(pd * 1.2) + 'px); margin:44px 0 36px}\n.sub{ font-size:24px}\n.band{ padding:88px 48px 96px}\n.shout{ font-size:min(9vw,118px); max-width:11em}\n.head{ font-size:44px; margin-bottom:40px}\n.body{ font-size:26px; line-height:1.4}\n' +
        '.steps{ display:grid; grid-template-columns:repeat(' + Math.max(1, o.steps.length) + ',1fr); gap:32px}\n.steps li{ display:block; border-top-width:10px; padding-top:22px}\n.no{ display:block; font-size:270px; margin-bottom:24px}\n.steps p{ font-size:46px}\n.facts{ display:grid; grid-template-columns:repeat(' + Math.max(1, o.facts.length) + ',1fr); gap:32px}\n.facts li,.facts li+li{ border-top:4px solid #000}\n.facts p{ font-size:40px; padding-top:20px}\n.mail{ font-size:min(' + (md / 12.8).toFixed(2) + 'vw,' + Math.round(md * 1.2) + 'px); line-height:1}\n}\n';
    }
  },

  /* ------------------------------------------------------------------ */
  catalogue: {
    name: 'Catalogue', about: 'Orderly. A grid, and a pattern drawn from your name.', fonts: ['Instrument Sans'],
    body: function (o) {
      var x = o.x, h = x.h, el = o.el, p = o.p, nav = '';
      function link(id, key) { nav += '<li><a href="#' + id + '">' + o.esc(x[key]) + '</a></li>'; }
      if (o.steps.length) link('how', 't.how');
      if (o.facts.length) link('facts', 't.facts');
      if (x['price.0']) link('price', 't.price');
      return '<a class="skip" href="#text">' + h.skip + '</a>\n<header class="side">\n' + (x.name ? '<p class="name"><span class="mark">' + FDS.pattern(x.name, p, 2, 2) + '</span>' + o.span('name') + '</p>' : '') +
        (nav ? '\n<nav aria-label="' + h.parts + '"><ul>' + nav + '</ul></nav>' : '') + (o.mail('btn', 't.cta') || '') + '\n</header>\n<div class="page">\n<main id="text">\n<div class="art">' + FDS.pattern(x.name, p, 12, 4) + '</div>\n' +
        '<section class="open">' + el('h1', x['what.0'] ? 'what.0' : 'name') + el('p', 'what.1') + el('p', 'who', 'who') + '</section>\n' +
        (x['problem.0'] ? '<section class="cell why">' + el('h2', 'problem.0') + el('p', 'problem.1') + '</section>\n' : '') +
        (o.steps.length ? '<section id="how">' + el('h2', 't.how', 'bar') + '<ol class="steps">' + o.steps.map(function (k, i) { return '\n<li><span class="tile">' + FDS.pattern(x.name, p, 3, 1, 'step' + i) + '</span>' + (o.steps.length > 1 ? '<span class="no">' + (i + 1) + '</span>' : '') + el('p', k) + '</li>'; }).join('') + '\n</ol></section>\n' : '') +
        (o.facts.length ? '<section id="facts">' + el('h2', 't.facts', 'bar') + '<ul class="facts">' + o.facts.map(function (k) { return '\n<li>' + el('p', k) + '</li>'; }).join('') + '\n</ul></section>\n' : '') +
        (x['price.0'] ? '<section id="price">' + el('h2', 't.price', 'bar') + '<div class="cell cost">' + el('p', 'price.0', 'big') + el('p', 'price.1') + '</div></section>\n' : '') +
        '</main>\n' + (o.hasContact ? '<footer id="contact">' + el('h2', 't.contact', 'bar') + '<dl>' +
          [['email', 'Email', o.mail()], ['phone', h.call, o.tel()], ['place', h.where, o.span('place')], ['hours', h.when, o.span('hours')]].map(function (r) { return x[r[0]] ? '\n<div><dt>' + r[1] + '</dt><dd>' + r[2] + '</dd></div>' : ''; }).join('') + '\n</dl></footer>\n' : '') + '</div>';
    },
    css: function (p, o) {
      var n = o.x['what.0'].length, line = '1px solid ' + p.deep;
      return 'body{ font:400 17px/1.5 ' + FDS.SANS + '; color:' + p.deep + '; background:#fff}\n' +
        'h1,h2{ font-weight:600; letter-spacing:-.02em; text-wrap:balance}\n' +
        '.side{ padding:14px 18px; display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between; border-bottom:' + line + '}\n.name{ display:flex; align-items:center; gap:12px; font-weight:600; font-size:19px; line-height:1.2; flex:1 1 150px}\n.mark{ width:36px; height:36px; flex:none}\nnav{ display:none}\n' +
        '.btn{ background:' + p.brand + '; color:' + p.onBrand + '; padding:10px 15px; font-weight:600; text-decoration:none}\n' +
        '.art{ height:150px; border-bottom:' + line + '}\n.open{ padding:28px 18px 34px; border-bottom:' + line + '}\nh1{ font-size:' + (n > 110 ? 27 : n > 70 ? 31 : 36) + 'px; line-height:1.08; letter-spacing:-.03em}\n.open p{ margin-top:16px; font-size:19px; line-height:1.42}\n' +
        '.cell{ padding:28px 18px 32px; border-bottom:' + line + '}\n.why{ background:' + p.tint + '}\n.why h2,.big{ font-size:24px; line-height:1.2; font-weight:600; letter-spacing:-.02em}\n.why p,.cost p+p{ margin-top:12px; font-size:18px}\n' +
        '.bar{ font-size:17px; letter-spacing:0; line-height:1.3; padding:12px 18px; border-bottom:' + line + '}\n' +
        '.steps li{ display:grid; grid-template-columns:76px 22px 1fr; align-items:center; border-bottom:' + line + '}\n.tile{ min-height:76px; align-self:stretch; position:relative}\n.tile svg{ position:absolute; inset:0}\n.no{ padding-left:14px; font-weight:600}\n.steps p{ padding:12px 18px; font-size:18px; line-height:1.35}\n.steps li p:nth-child(2){ grid-column:2/-1}\n' +
        '.facts li{ padding:15px 18px; border-bottom:' + line + '; font-size:18px; line-height:1.35}\n.cost{ background:' + p.tint2 + '}\n' +
        'dl>div{ display:grid; grid-template-columns:76px 1fr; gap:14px; padding:14px 18px; border-bottom:' + line + '}\ndt{ font-weight:600}\ndd a{ color:' + p.ink + '}\n' +
        '@media (min-width:820px){\nbody{ font-size:18px; display:grid; grid-template-columns:260px 1fr; min-height:100vh}\n.side{ position:sticky; top:0; height:100vh; flex-direction:column; align-items:flex-start; justify-content:flex-start; flex-wrap:nowrap; gap:30px; padding:26px 24px; border-bottom:0; border-right:' + line + '}\n.name{ flex:none; flex-direction:column; align-items:flex-start; gap:18px; font-size:24px}\n.mark{ width:88px; height:88px}\nnav{ display:block}\nnav li{ margin-bottom:8px}\n.btn{ margin-top:auto; padding:13px 18px}\n' +
        '.art{ height:min(34vw,330px)}\n.open{ padding:46px 48px 56px}\nh1{ font-size:' + (n > 110 ? 40 : n > 70 ? 50 : 60) + 'px; line-height:1.02}\n.open p{ font-size:23px; margin-top:22px; max-width:32em}\n.cell{ padding:48px}\n.why{ display:grid; grid-template-columns:1.3fr 1fr; gap:40px}\n.why h2:only-child{ grid-column:1/-1}\n.why h2,.big{ font-size:36px; line-height:1.12}\n.why p{ margin:4px 0 0; font-size:21px}\n.cost p+p{ font-size:21px}\n.bar{ padding:14px 48px; font-size:18px}\n' +
        '.steps{ display:grid; grid-template-columns:repeat(' + Math.max(1, o.steps.length) + ',1fr); border-bottom:' + line + '}\n.steps li{ display:block; border-bottom:0; position:relative}\n.steps li+li{ border-left:' + line + '}\n.tile{ display:block; aspect-ratio:3/1; border-bottom:' + line + '}\n.no{ display:block; padding:20px 24px 0; font-size:21px}\n.steps p{ padding:6px 24px 30px; font-size:21px}\n.steps li:first-child .no,.steps li:first-child p{ padding-left:48px}\n' +
        '.facts{ display:grid; grid-template-columns:repeat(' + Math.max(1, o.facts.length) + ',1fr); border-bottom:' + line + '}\n.facts li{ padding:26px 24px 34px; border-bottom:0; font-size:20px}\n.facts li:first-child{ padding-left:48px}\n.facts li+li{ border-left:' + line + '}\ndl>div{ grid-template-columns:140px 1fr; padding:16px 48px; font-size:20px}\n}\n';
    }
  }
};
;
/* common.js */
/* FiveDaySite: small things that both pages need. */
window.FDS = window.FDS || {};
(function () {
  /* The address is put together here, so that robots reading the page do not collect it. */
  function address() { return ['gleplingard' + 'quenette', 'gmail.com'].join('@'); }
  FDS.mailto = function (subject, body) {
    return 'mailto:' + address() + '?subject=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body) : '');
  };
  FDS.copy = function (text, done) {
    function old() {
      var t = document.createElement('textarea'), ok = false, was = document.activeElement;
      t.value = text; t.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      t.remove(); if (was && was.focus) was.focus({ preventScroll: true });
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, old); else old();
  };
  document.querySelectorAll('a[data-mail]').forEach(function (a) { a.href = FDS.mailto(a.dataset.mail, a.dataset.body); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-copy-address]');
    if (!b) return;
    FDS.copy(address(), function (ok) {
      var was = b.textContent;
      if (b.dataset.busy) return;
      b.dataset.busy = 1; b.textContent = ok ? 'Copied' : address();
      if (ok) setTimeout(function () { b.textContent = was; delete b.dataset.busy; }, 1800);
    });
  });
})();
;