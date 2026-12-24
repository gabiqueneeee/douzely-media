/* check.js */
/* VisitorNotes: the safety check. A list of fixed rules that points at risky words, says why in English and proposes a safer wording.
   It is a help, not legal advice, and it cannot know every rule of the app. */
(function (VN) {
  'use strict';
  var ABS = 'Mainland advertising rules treat words that claim to be the best or the first as risky, because nobody can prove them.';
  var RULES = [
    // [pattern, safer wording, why, group]
    [/国家级|世界级|全球级|宇宙级/g, '认真做的', 'Mainland China’s Advertising Law names 国家级 (“national level”) as a word that advertisements may not use.', 'claim'],
    [/最佳|最高级/g, '不错', 'Mainland China’s Advertising Law names 最佳 (“best”) and 最高级 (“highest level”) as words that advertisements may not use.', 'claim'],
    [/最好(?!是|先|提前|在|别|不要)的?|最棒的?|最强的?|最牛的?/g, function (m) { return /的$/.test(m) ? '很好的' : '很好'; }, ABS, 'claim'],
    [/最好吃的?|最美味的?/g, function (m) { return /的$/.test(m) ? '很好吃的' : '很好吃'; }, ABS, 'claim'],
    [/最便宜的?|最低价|最低的?/g, function (m) { return /的$/.test(m) ? '价格合适的' : '价格合适'; }, 'A claim to be the cheapest is a comparison that you would have to prove. ' + ABS, 'claim'],
    [/最正宗的?|最地道的?/g, function (m) { return /的$/.test(m) ? '地道的' : '地道'; }, ABS, 'claim'],
    [/最(?!近|后|晚|早|多|少|初|终|好(?:是|先|提前|在|别|不要))([\u4e00-\u9fff]{1,2})/g, '很$1', ABS, 'claim'],
    [/(?:全港|全网|全国|全球|香港|销量|排名|业内|亚洲|世界)第一(?!次|步|天|站|眼|时间|城)/g, '', ABS, 'claim'],
    [/第一(?!次|步|天|站|眼|时间|口|杯|个|家|件|种|轮|层|排|城|章|页|人称|间|班|道|位|周|季|句)/g, '', ABS, 'claim'],
    [/全港首创|全国首创|首创/g, '', '“The first ever” has to be proved. ' + ABS, 'claim'],
    [/全网首发|全球首发/g, '新出的', ABS, 'claim'],
    [/唯一的?|独一无二的?|绝无仅有的?/g, function (m) { return /的$/.test(m) ? '特别的' : '特别'; }, '“The only one” has to be proved. ' + ABS, 'claim'],
    [/顶级|顶尖|极品|至尊|王牌|天花板/g, '用心做的', ABS, 'claim'],
    [/极致/g, '用心', ABS, 'claim'],
    [/全港最?|全网最?|史上/g, '', 'A claim about the whole city or the whole internet cannot be proved.', 'claim'],
    [/史无前例|前所未有|无与伦比/g, '少见', ABS, 'claim'],
    [/绝对|百分之?百|100%|１００％/g, '', 'An absolute promise can be read as a guarantee. Leave it out.', 'claim'],
    [/永久|终身/g, '长期', 'An absolute promise can be read as a guarantee.', 'claim'],
    [/NO\.?\s?1|TOP\s?1/gi, '', ABS, 'claim'],
    [/必吃|必去|必买|必打卡|不来后悔/g, '可以试试', 'Pushy words. Not forbidden as such, but they read like an advert. A calmer wording is safer.', 'tone'],
    [/亲测|自来水|无广告?|不是广告|非广|素人/g, '', 'These words say “a real customer wrote this” or “this is no advert”. When the place itself posts, that is not true. Leave them out.', 'voice'],
    [/治疗|疗效|根治|治愈|消炎|排毒|祛斑|祛痘|减肥|瘦身|抗衰老?|医用|药用/g, '', 'A medical or body claim. These are tightly controlled in mainland adverts. Take the sentence out.', 'medical'],
    [/互粉|互赞|点赞送|关注送|集赞|转发送|关注抽奖/g, '', 'Asking for likes, follows or shares in exchange for something can get a note limited by the app.', 'app'],
    [/原价/g, '平时价格', 'A crossed-out “original price” must be a price that you really charged. Use your normal price.', 'claim'],
    [/(\d[\d,.]*)\s*(?:元|块钱?|RMB|人民币)/gi, '$1港币', 'A mainland reader takes this as yuan. If the price is in Hong Kong dollars, say so.', 'price']
  ];
  var AFTER = { contact: 'Many apps limit notes that send readers elsewhere. Take it out of the text and answer questions inside the app.' };
  VN.CHECK_GROUPS = { claim: 'Claim', tone: 'Tone', voice: 'Whose voice', medical: 'Medical claim', app: 'Asking for likes', price: 'Price', contact: 'Contact detail', title: 'Title', label: 'Advert label', script: 'Traditional characters' };

  /* returns a list of findings, each with where it is, why it matters and what to write */
  VN.check = function (title, body, paid) {
    var out = [];
    function scan(text, where) {
      var taken = [];
      function free(a, b) { return taken.every(function (t) { return b <= t[0] || a >= t[1]; }); }
      VN.CONTACT_SHAPES.forEach(function (c) {
        var re = new RegExp(c.re.source, c.re.flags.indexOf('i') > -1 ? 'gi' : 'g'), m;
        while ((m = re.exec(text))) {
          if (!m[0]) { re.lastIndex++; continue; }
          if (!free(m.index, m.index + m[0].length)) continue;
          taken.push([m.index, m.index + m[0].length]);
          out.push({ where: where, at: m.index, word: m[0], safe: '', group: 'contact', why: c.what + '. ' + AFTER.contact });
        }
      });
      RULES.forEach(function (r) {
        var re = new RegExp(r[0].source, r[0].flags), m;
        while ((m = re.exec(text))) {
          if (!m[0]) { re.lastIndex++; continue; }
          if (!free(m.index, m.index + m[0].length)) continue;
          taken.push([m.index, m.index + m[0].length]);
          var safe = typeof r[1] === 'function' ? r[1](m[0]) : m[0].replace(new RegExp(r[0].source, r[0].flags.replace('g', '')), r[1]);
          // a lookahead at the end of the match has no text left to look at, so fall back to the plain wording
          if (safe === m[0]) safe = r[1].replace('$1', m[1] || '');
          out.push({ where: where, at: m.index, word: m[0], safe: safe, group: r[3], why: r[2] });
        }
      });
    }
    title = String(title || ''); body = String(body || '');
    scan(title, 'title'); scan(body, 'body');
    var n = VN.count(title.trim());
    if (n > VN.TITLE_MAX) out.push({ where: 'title', at: -1, word: n + ' characters', safe: null, group: 'title', why: 'The title has ' + n + ' characters. The app allows ' + VN.TITLE_MAX + '. Take out ' + (n - VN.TITLE_MAX) + '. We count every letter, digit and mark as one, which is the strict way.' });
    if (title && !title.trim() || (!title && body)) out.push({ where: 'title', at: -1, word: 'no title', safe: null, group: 'title', soft: true, why: 'There is no title to check. Type it in the title box if you have one.' });
    var trad = VN.traditionalIn(title + body);
    if (trad.length) out.push({ where: 'all', at: -1, word: trad.slice(0, 8).join(' ') + (trad.length > 8 ? ' and ' + (trad.length - 8) + ' more' : ''), safe: null, fix: 'simplify', group: 'script', why: 'Traditional characters. Mainland readers can usually read them, but they search in Simplified Chinese.' });
    if (paid && !/广告|合作|赞助/.test(title + body)) out.push({ where: 'all', at: -1, word: 'no advert label', safe: null, fix: 'label', group: 'label', why: 'You ticked that this post is paid for, or that the writer got something free. Mainland rules say that an advert must be easy to recognise as one. Put 广告 (“advert”) where readers see it at once, and use the app’s own label for paid posts.' });
    out.sort(function (a, b) { var w = { title: 0, body: 1, all: 2 }; return w[a.where] - w[b.where] || a.at - b.at; });
    return out;
  };

  /* put the safer wording in, and tidy the marks around a word that was taken out */
  VN.replaceAt = function (text, at, word, safe) {
    if (text.substr(at, word.length) !== word) return text;
    var s = text.slice(0, at) + safe + text.slice(at + word.length);
    if (!safe) {
      var a = s.slice(0, at), b = s.slice(at);
      if (/[，、：:\s]$/.test(a) && /^[，。、！!\s]/.test(b)) a = a.replace(/[，、：: ]+$/, '');
      if (!a.replace(/\s/g, '') || /[。！!\n]$/.test(a)) b = b.replace(/^[，、。！! ]+/, '');
      s = a + b;
    }
    return s.replace(/很很/g, '很').replace(/的的/g, '的');
  };
  VN.RULE_COUNT = RULES.length + VN.CONTACT_SHAPES.length;
})(window.VN = window.VN || {});
;
/* draw.js */
/* VisitorNotes: draws the covers on a canvas. Everything is our own drawing, in units of a 1080 by 1440 picture. */
(function (VN) {
  'use strict';
  var C = VN.COLORS = { tram: '#00573f', deep: '#003d2d', sky: '#c5e6f4', air: '#8ccbe6', paper: '#fdf3d6', ticket: '#f6e2a8', lamp: '#ffc02e', ink: '#0d2b23', white: '#ffffff', wall: '#a9d8ec', far: '#b7dff0' };
  var FONT = 'Outfit, "PingFang SC", "Noto Sans CJK SC", "Microsoft YaHei", "PingFang HK", sans-serif';
  var W = 1080, H = 1440;
  function font(c, w, s) { c.font = w + ' ' + s + 'px ' + FONT; }
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function box(c, x, y, w, h, r, fill) { rr(c, x, y, w, h, r); c.fillStyle = fill; c.fill(); }
  function dot(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }

  /* ---------- fitting Chinese text: never cut a place name, a time or an English word in two ---------- */
  var WORDS = '挑工作日 挑周末 半日路线 路线 出发 高铁站 口岸 机场 工作日 周末 怎么走 怎么 点什么 做什么 住哪间 选什么 咖啡店 餐厅 面包店 甜品店 理发店 美甲店 小酒店 手作工作室 户外体验 一个人 分钟就到 步行 出口 附近 半天 这样走 跟着 这条线 慢慢来 坐一会儿 好好 吃顿饭 写在这里 存下来 熟客 长这样'.split(' ');
  function split(text, keep) {
    var list = (keep || []).concat(WORDS).filter(Boolean).sort(function (a, b) { return b.length - a.length; }), out = [], i = 0;
    while (i < text.length) {
      var hit = '', m;
      for (var k = 0; k < list.length && !hit; k++) if (list[k].length > 1 && list[k].length <= 8 && text.substr(i, list[k].length) === list[k]) hit = list[k];
      if (!hit && (m = /^(?:上午|下午|晚上|中午|早上|凌晨)?\d+(?:点半|点\d*分?|分钟|小时)|^[A-Za-z0-9$.,'’&-]+/.exec(text.slice(i)))) hit = m[0];
      if (!hit) hit = Array.from(text.slice(i))[0];
      if (/^[，。、！？：；）」』”’!?,.:;)]/.test(hit) && out.length) out[out.length - 1] += hit; else out.push(hit);
      i += hit.length;
    }
    return out;
  }
  function wrap(c, toks, max) {
    // fewest lines first, then the most even ones
    var w = toks.map(function (t) { return c.measureText(t.replace(/[，、：]$/, '')).width; }), f = toks.map(function (t) { return c.measureText(t).width; }), n = toks.length, best = [[0, 0, 0]], i, j;
    if (Math.max.apply(null, w.concat(0)) > max) return null;
    for (i = 1; i <= n; i++) {
      best[i] = null; var sum = 0;
      for (j = i - 1; j >= 0; j--) {
        var line = sum + w[i - 1]; if (j < i - 1) line += f[j];
        if (j < i - 1) sum += f[j];
        if (line > max && j < i - 1) break;
        if (!best[j]) continue;
        var end = /[，：]$/.test(toks[i - 1]) ? 0 : 0.8, cost = best[j][0] + 1, rag = best[j][1] + Math.pow(1 - line / max, 2) + (i < n ? end : 0);
        if (!best[i] || cost < best[i][0] || (cost === best[i][0] && rag < best[i][1])) best[i] = [cost, rag, j];
      }
    }
    var out = []; i = n; while (i > 0) { out.unshift(toks.slice(best[i][2], i).join('').replace(/[，、：]$/, '')); i = best[i][2]; }
    return out;
  }
  function fit(c, text, o) {
    var toks = split(text, o.keep), s, lines;
    for (s = o.max; s >= o.min; s -= 4) {
      font(c, o.weight || 800, s); lines = wrap(c, toks, o.w);
      if (lines && lines.length <= o.lines && lines.length * s * o.lead <= o.h) return { size: s, lines: lines };
    }
    // very long text: smallest size, letter by letter, cut at the last line with dots
    font(c, o.weight || 800, o.min); lines = wrap(c, Array.from(text), o.w) || [text];
    if (lines.length > o.lines) { lines = lines.slice(0, o.lines); lines[o.lines - 1] = lines[o.lines - 1].slice(0, -1) + '…'; }
    return { size: o.min, lines: lines };
  }
  function text(c, t, x, y, o) {
    if (!t) return 0;
    var r = fit(c, t, o), lead = r.size * o.lead, top = o.mid ? y + (o.h - r.lines.length * lead) / 2 : y;
    c.fillStyle = o.color; c.textBaseline = 'middle'; c.textAlign = o.align || 'left';
    r.lines.forEach(function (l, i) { c.fillText(l, x, top + lead * (i + 0.5)); });
    c.textAlign = 'left'; return top + r.lines.length * lead - y;
  }
  function one(c, t, x, y, size, weight, color, maxW, align) {
    font(c, weight, size); var w = c.measureText(t).width;
    if (maxW && w > maxW) { size = Math.max(size * maxW / w, size * 0.5); font(c, weight, size); while (t.length > 2 && c.measureText(t).width > maxW) t = t.slice(0, -2) + '…'; }
    c.fillStyle = color; c.textAlign = align || 'left'; c.textBaseline = 'middle'; c.fillText(t, x, y); c.textAlign = 'left'; return c.measureText(t).width;
  }

  /* ---------- parts of the street ---------- */
  function plate(c, x, y, w, h) { // an enamel sign: white, green rim, two screws
    box(c, x, y + 12, w, h, 26, 'rgba(0,61,45,.22)'); box(c, x, y, w, h, 26, C.white);
    rr(c, x + 14, y + 14, w - 28, h - 28, 16); c.strokeStyle = C.tram; c.lineWidth = 9; c.stroke();
    [x + 44, x + w - 44].forEach(function (a) { dot(c, a, y + 44, 9, '#9fb8b0'); c.strokeStyle = C.ink; c.lineWidth = 2.5; c.beginPath(); c.moveTo(a - 5, y + 39); c.lineTo(a + 5, y + 49); c.stroke(); });
  }
  function houses(c, base, seed, color, win, tall) {
    var x = -30, i = seed;
    while (x < W + 40) {
      var w = 120 + (i * 53) % 90, h = tall * (0.55 + ((i * 37) % 45) / 100); c.fillStyle = color; c.fillRect(x, base - h, w, h);
      c.fillStyle = win; for (var wy = base - h + 34; wy < base - 40; wy += 58) for (var wx = x + 20; wx < x + w - 30; wx += 44) if ((wx * 7 + wy * 3 + i) % 5 > 1) c.fillRect(Math.round(wx), Math.round(wy), 22, 30);
      if (i % 3 === 0) { c.fillStyle = color; c.fillRect(x + w * 0.3, base - h - 40, 12, 44); c.fillRect(x + w * 0.3 + 26, base - h - 24, 30, 26); }
      x += w + 8; i++;
    }
  }
  function front(c, x, y, w, h, name) { // a small shop: awning, window, open door
    c.fillStyle = C.paper; c.fillRect(x, y, w, h); c.fillStyle = C.tram; c.fillRect(x, y, w, h * 0.2);
    if (name) one(c, name, x + w / 2, y + h * 0.105, h * 0.1, 700, C.white, w * 0.84, 'center');
    var n = 8, a = w / n, i; for (i = 0; i < n; i++) { c.fillStyle = i % 2 ? C.white : C.lamp; c.beginPath(); c.moveTo(x + a * i, y + h * 0.2); c.lineTo(x + a * (i + 1), y + h * 0.2); c.lineTo(x + a * (i + 1), y + h * 0.32); c.arc(x + a * (i + 0.5), y + h * 0.32, a / 2, 0, Math.PI); c.closePath(); c.fill(); }
    c.fillStyle = C.air; c.fillRect(x + w * 0.08, y + h * 0.46, w * 0.44, h * 0.36); c.fillStyle = C.sky; c.beginPath(); c.moveTo(x + w * 0.08, y + h * 0.7); c.lineTo(x + w * 0.36, y + h * 0.46); c.lineTo(x + w * 0.46, y + h * 0.46); c.lineTo(x + w * 0.08, y + h * 0.79); c.fill();
    c.fillStyle = C.ink; c.fillRect(x + w * 0.62, y + h * 0.46, w * 0.28, h * 0.54); c.fillStyle = C.lamp; c.fillRect(x + w * 0.65, y + h * 0.49, w * 0.22, h * 0.51);
    c.fillStyle = C.tram; c.fillRect(x + w * 0.62, y + h * 0.46, w * 0.08, h * 0.54); c.fillRect(x + w * 0.08, y + h * 0.82, w * 0.44, h * 0.035);
  }
  VN.nodesFor = function (f) { // at most four stops for a drawing: the first, the last changes, the last
    var r = f.route; if (!r) return [];
    var n = r.nodes.filter(function (x, i, a) { return !(x.role === 'change' && a[i + 1] && a[i + 1].link); }).map(function (x) { return x.st; });
    if (!r.from.at) n.unshift({ zh: r.start === 'wk' ? '高铁西九龙站' : r.from.zh, en: r.from.en });
    while (n.length > 4) n.splice(2, 1);
    return n;
  };
  VN.lineUnder = function (f) { return f.st.zh + '站' + (f.exit ? ' ' + f.exit + '出口' : '') + (f.mins ? '，' + f.last[0] + f.mins + '分钟' : f.last === VN.LAST.foot ? '' : '，' + f.last[0]); };

  /* ---------- the drawn covers ---------- */
  var STYLES = {
    way: function (c, o) {
      c.fillStyle = C.sky; c.fillRect(0, 0, W, H); houses(c, 1290, 3, C.far, '#d3ecf7', 760); houses(c, 1290, 8, C.wall, C.sky, 430);
      c.fillStyle = C.ticket; c.fillRect(0, 1290, W, 150); c.fillStyle = C.paper; c.fillRect(0, 1290, W, 14);
      var n = VN.nodesFor(o.f), k = n.length, X = 130, y0 = 786, step = k > 1 ? Math.min(150, 400 / (k - 1)) : 0;
      front(c, 610, 870, 410, 434, o.f.name);
      // the line comes in from the left, stops at each station and ends at the door
      c.lineJoin = c.lineCap = 'round'; c.strokeStyle = C.tram; c.lineWidth = 32; c.beginPath(); c.moveTo(-40, y0); c.lineTo(X, y0); c.lineTo(X, 1366); c.lineTo(920, 1366); c.lineTo(920, 1316); c.stroke();
      n.forEach(function (s, i) { var y = y0 + step * i; dot(c, X, y, 36, C.tram); dot(c, X, y, 22, C.white);
        font(c, 700, 50); var w = Math.min(410, c.measureText(s.zh).width + 56); box(c, X + 58, y - 44, w, 88, 14, C.white); rr(c, X + 64, y - 38, w - 12, 76, 9); c.strokeStyle = C.tram; c.lineWidth = 5; c.stroke(); one(c, s.zh, X + 86, y + 3, 50, 700, C.ink, w - 50); });
      dot(c, 920, 1322, 24, C.lamp); c.strokeStyle = C.ink; c.lineWidth = 8; c.beginPath(); c.arc(920, 1322, 24, 0, 7); c.stroke();
      plate(c, 70, 80, 940, 590);
      text(c, o.title, 540, 130, { w: 800, h: 370, max: 156, min: 64, lines: 3, lead: 1.2, color: C.ink, align: 'center', mid: true, keep: o.keep });
      c.fillStyle = C.tram; c.fillRect(150, 520, 780, 6); one(c, o.line, 540, 586, 46, 600, C.tram, 780, 'center');
    },
    quiet: function (c, o) {
      c.fillStyle = C.tram; c.fillRect(0, 0, W, H);
      text(c, o.title, 90, 100, { w: 900, h: 400, max: 160, min: 64, lines: 3, lead: 1.2, color: C.paper, keep: o.keep });
      // the window
      var x = 90, y = 560, w = o.f.t1 ? 620 : 900, h = 560; box(c, x - 26, y - 26, w + 52, h + 52, 10, C.deep); c.fillStyle = C.sky; c.fillRect(x, y, w, h);
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); dot(c, 560, 690, 66, C.lamp); houses(c, y + h, 5, C.wall, C.sky, 400); c.restore();
      c.fillStyle = C.deep; c.fillRect(x + w / 2 - 9, y, 18, h); c.fillRect(x, y + h * 0.36, w, 16);
      // the clock shows the hour the owner gave
      if (o.f.t1) { var t = o.f.t1, cx = 880, cy = 690, R = 124; dot(c, cx, cy, R, C.paper); c.strokeStyle = C.lamp; c.lineWidth = 16; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
      c.strokeStyle = C.ink; c.lineCap = 'round'; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; c.lineWidth = i % 3 ? 5 : 10; c.beginPath(); c.moveTo(cx + Math.sin(a) * 96, cy - Math.cos(a) * 96); c.lineTo(cx + Math.sin(a) * 82, cy - Math.cos(a) * 82); c.stroke(); }
      var ha = (t[0] % 12 + t[1] / 60) * Math.PI / 6, ma = t[1] * Math.PI / 30; c.lineWidth = 14; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(ha) * 50, cy - Math.cos(ha) * 50); c.stroke(); c.lineWidth = 9; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(ma) * 74, cy - Math.cos(ma) * 74); c.stroke(); dot(c, cx, cy, 12, C.lamp); }
      // the table, with light falling on it
      c.fillStyle = C.ticket; c.fillRect(0, 1190, W, 60); c.fillStyle = C.deep; c.fillRect(0, 1250, W, 190); c.fillStyle = C.paper; c.beginPath(); c.moveTo(150, 1190); c.lineTo(560, 1190); c.lineTo(690, 1250); c.lineTo(280, 1250); c.fill();
      VN.thing(c, o.f.T.shot, 840, 1192);
      one(c, o.line, 90, 1346, 48, 600, C.paper, 900);
    },
    half: function (c, o) {
      c.fillStyle = C.sky; c.fillRect(0, 0, W, H); dot(c, 850, 210, 92, C.lamp); houses(c, 1210, 2, C.far, '#d3ecf7', 1020); houses(c, 1210, 6, C.wall, C.sky, 620);
      c.fillStyle = C.ink; c.fillRect(0, 150, W, 5); c.strokeStyle = C.ink; c.lineWidth = 7; c.beginPath(); c.moveTo(500, 300); c.lineTo(420, 155); c.lineTo(580, 155); c.closePath(); c.stroke();
      c.fillStyle = C.ticket; c.fillRect(0, 1210, W, 230); c.fillStyle = C.ink; c.fillRect(0, 1262, W, 9); c.fillRect(0, 1312, W, 9);
      // a double-deck tram with the title along its side
      var x = 60, y = 300, w = 960; box(c, x, y, w, 850, 44, C.tram); box(c, x, y, w, 34, 17, C.deep);
      var i; for (i = 0; i < 6; i++) box(c, x + 40 + i * 149, y + 72, 126, 150, 12, C.sky); for (i = 0; i < 6; i++) { c.fillStyle = C.white; c.globalAlpha = 0.6; c.beginPath(); c.moveTo(x + 62 + i * 149, y + 222); c.lineTo(x + 112 + i * 149, y + 72); c.lineTo(x + 140 + i * 149, y + 72); c.lineTo(x + 90 + i * 149, y + 222); c.fill(); c.globalAlpha = 1; }
      c.fillStyle = C.paper; c.fillRect(x, y + 256, w, 350); c.fillStyle = C.lamp; c.fillRect(x, y + 256, w, 12); c.fillRect(x, y + 594, w, 12);
      text(c, o.title, 540, y + 276, { w: 870, h: 310, max: 142, min: 60, lines: 3, lead: 1.14, color: C.ink, align: 'center', mid: true, keep: o.keep });
      for (i = 0; i < 4; i++) box(c, x + 40 + i * 176, y + 640, 150, 130, 12, C.sky); box(c, x + 760, y + 636, 150, 214, 10, C.deep); c.fillStyle = C.lamp; c.fillRect(x + 772, y + 650, 126, 200);
      dot(c, x + 56, y + 806, 20, C.lamp); [250, 640].forEach(function (a) { dot(c, x + a, 1178, 56, C.ink); dot(c, x + a, 1178, 24, C.air); });
      box(c, 60, 1334, 960, 78, 12, C.white); one(c, o.line, 540, 1375, 44, 600, C.tram, 900, 'center');
    },
    ticket: function (c, o) {
      c.fillStyle = C.lamp; c.fillRect(0, 0, W, H); var x = 90, y = 120, w = 900, h = 1200, cut = 860;
      c.fillStyle = 'rgba(13,43,35,.18)'; rr(c, x, y + 16, w, h, 30); c.fill(); box(c, x, y, w, h, 30, C.paper);
      [[x, cut], [x + w, cut]].forEach(function (p) { dot(c, p[0], p[1], 44, C.lamp); });
      c.strokeStyle = C.tram; c.lineWidth = 7; c.setLineDash([22, 18]); c.beginPath(); c.moveTo(x + 64, cut); c.lineTo(x + w - 64, cut); c.stroke(); c.setLineDash([]);
      box(c, x, y, w, 150, 30, C.tram); c.fillStyle = C.tram; c.fillRect(x, y + 90, w, 60); one(c, o.f.name || o.f.d.zh, x + 60, y + 78, 60, 700, C.paper, w - 120);
      text(c, o.title, x + 60, y + 190, { w: w - 120, h: 500, max: 176, min: 64, lines: 4, lead: 1.18, color: C.ink, mid: true, keep: o.keep });
      var n = VN.nodesFor(o.f), s = n.length ? n[0].zh : '', big = o.f.exit || o.f.st.zh;
      one(c, s, x + 60, cut + 90, 44, 600, C.tram, 500); c.strokeStyle = C.tram; c.lineWidth = 12; c.beginPath(); c.moveTo(x + 76, cut + 136); c.lineTo(x + 76, cut + 220); c.stroke(); dot(c, x + 76, cut + 140, 15, C.tram); dot(c, x + 76, cut + 224, 15, C.tram); one(c, o.f.st.zh + '站', x + 116, cut + 228, 52, 700, C.ink, 420);
      one(c, o.f.mins ? o.f.last[0] + '约' + o.f.mins + '分钟' : o.f.last === VN.LAST.foot ? '' : o.f.last[0], x + 60, cut + 330, 48, 600, C.ink, 520); box(c, x + 590, cut + 80, 250, 300, 20, C.tram); one(c, big, x + 715, cut + (o.f.exit ? 200 : 230), 140, 800, C.lamp, 214, 'center'); if (o.f.exit) one(c, '出口', x + 715, cut + 320, 50, 600, C.paper, 214, 'center');
    }
  };

  /* what stands on the table: one drawing for each kind of place. (x, y) is where it stands. */
  VN.thing = function (c, kind, x, y) {
    c.save(); c.translate(x, y); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = C.paper;
    function p(fill, d) { c.fillStyle = fill; c.fill(new Path2D(d)); } function l(w, d, col) { c.lineWidth = w; c.strokeStyle = col || C.paper; c.stroke(new Path2D(d)); }
    if (kind === 'cup') { p(C.lamp, 'M -120 -6 h 240 l -30 22 h -180 z'); p(C.white, 'M -84 -150 h 168 l -22 120 q -6 24 -32 24 h -60 q -26 0 -32 -24 z'); l(18, 'M 80 -122 q 60 0 48 44 q -10 34 -58 34', C.white); p('#7a4a26', 'M -74 -144 h 148 l -4 22 h -140 z'); l(9, 'M -30 -190 q -18 -26 0 -50 q 18 -24 0 -50 M 24 -190 q -18 -26 0 -50 q 18 -24 0 -50'); }
    else if (kind === 'bowl') { p(C.white, 'M -140 -120 h 280 q -8 92 -84 112 v 14 h -112 v -14 q -76 -20 -84 -112 z'); p(C.lamp, 'M -122 -120 q 122 -62 244 0 z'); l(12, 'M 40 -150 L 130 -300 M 74 -146 L 168 -288', '#e9c98a'); l(9, 'M -60 -176 q -16 -22 0 -44 q 16 -22 0 -44'); }
    else if (kind === 'bread') { p('#e0a94b', 'M -140 0 q -26 -150 140 -150 q 166 0 140 150 z'); l(10, 'M -70 -110 l 30 60 M -10 -126 l 24 66 M 56 -118 l 24 56', '#fff1cf'); }
    else if (kind === 'scissors') { l(18, 'M -40 -60 L 56 -270 M 40 -60 L -56 -270', C.white); l(16, 'M -86 -32 a 32 32 0 1 0 64 0 a 32 32 0 1 0 -64 0 M 22 -32 a 32 32 0 1 0 64 0 a 32 32 0 1 0 -64 0', C.lamp); dot(c, 0, -148, 9, C.ink); }
    else if (kind === 'hand') { [[-90, -70, C.lamp], [-28, -110, C.air], [36, -90, C.paper], [96, -60, C.lamp]].forEach(function (b) { box(c, b[0] - 24, b[1], 48, -b[1], 8, C.white); box(c, b[0] - 15, b[1] - 64, 30, 66, 8, C.ink); c.fillStyle = b[2]; c.fillRect(b[0] - 24, b[1] + 22, 48, 26); }); }
    else if (kind === 'bed') { p(C.white, 'M -150 -90 h 300 v 70 h -300 z'); p(C.air, 'M -30 -90 h 180 v 70 h -180 z'); box(c, -138, -128, 96, 48, 18, C.paper); l(16, 'M -150 -170 V 0 M 150 -90 V 0', '#e9c98a'); }
    else if (kind === 'pot') { p('#d98d5b', 'M -46 -210 h 92 q 6 40 50 84 q 40 52 -14 126 h -164 q -54 -74 -14 -126 q 44 -44 50 -84 z'); l(8, 'M -88 -96 q 88 30 176 0', C.paper); p('#b96f41', 'M -56 -224 h 112 v 22 h -112 z'); }
    else { p('#c98a4b', 'M -90 -200 h 96 v 96 q 30 40 104 44 q 26 4 24 60 h -224 z'); p(C.ink, 'M -92 -18 h 228 v 20 h -228 z'); l(9, 'M -10 -170 h 40 M -6 -136 h 44 M 6 -104 h 44', C.paper); }
    c.restore();
  };

  /* the owner's own photo, with the title on an enamel sign */
  function photo(c, o) {
    var p = o.photo, iw = p.img.naturalWidth || p.img.width, ih = p.img.naturalHeight || p.img.height, k = Math.max(W / iw, H / ih) * (p.zoom || 1), w = iw * k, h = ih * k;
    c.fillStyle = C.ink; c.fillRect(0, 0, W, H); c.imageSmoothingQuality = 'high'; c.drawImage(p.img, -(w - W) * p.x, -(h - H) * p.y, w, h);
    var y = o.pos === 'top' ? 70 : o.pos === 'middle' ? 500 : 930; plate(c, 70, y, 940, 440);
    text(c, o.title, 540, y + 50, { w: 800, h: 260, max: 132, min: 56, lines: 2, lead: 1.18, color: C.ink, align: 'center', mid: true, keep: o.keep });
    c.fillStyle = C.tram; c.fillRect(150, y + 324, 780, 5); one(c, o.line, 540, y + 374, 42, 600, C.tram, 780, 'center');
  }

  VN.COVER_STYLES = [['way', 'The way'], ['quiet', 'By the window'], ['half', 'The tram'], ['ticket', 'The ticket']];
  VN.drawCover = function (canvas, o) {
    var c = canvas.getContext('2d'), f = o.f; canvas.width = o.width || 1080; canvas.height = Math.round(canvas.width * 4 / 3);
    var q = { title: String(o.title || '').trim(), f: f, line: o.line == null ? VN.lineUnder(f) : o.line, keep: ['这' + f.T.mw + f.T.zh, f.d.zh, f.st.zh + '站', f.name].concat(f.items.map(function (i) { return i.zh; }), f.near.map(function (n) { return n.zh; })), photo: o.photo, pos: o.pos };
    c.setTransform(canvas.width / W, 0, 0, canvas.width / W, 0, 0);
    if (o.photo && o.photo.img) photo(c, q); else (STYLES[o.style] || STYLES.way)(c, q);
    c.setTransform(1, 0, 0, 1, 0, 0);
    return canvas;
  };
})(window.VN = window.VN || {});
;
/* sketch.js */
/* VisitorNotes: the photo plan. Six pictures to take, each with a small storyboard sketch (240 by 320, drawn in SVG). */
(function (VN) {
  'use strict';
  var esc = VN.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var K = '#0d2b23', G = '#00573f', S = '#c5e6f4', A = '#8ccbe6', L = '#ffc02e', P = '#fdf3d6', T = '#f6e2a8', W = '#ffffff';
  function p(d, fill, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (w === 0 ? '' : ' stroke="' + K + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"') + '/>'; }
  function r(x, y, w, h, fill, rx, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '"' + (sw === 0 ? '' : ' stroke="' + K + '" stroke-width="' + (sw || 3) + '"') + '/>'; }
  function c(x, y, q, fill, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + (fill || 'none') + '"' + (sw === 0 ? '' : ' stroke="' + K + '" stroke-width="' + (sw || 3) + '"') + '/>'; }
  function t(s, x, y, size, fill, max, weight) { s = String(s); var n = Array.from(s).reduce(function (a, ch) { return a + (/[\u2e80-\u9fff]/.test(ch) ? 1 : 0.58); }, 0), z = Math.min(size, max ? max / Math.max(1, n) : size); return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + z.toFixed(1) + '" font-weight="' + (weight || 700) + '" fill="' + (fill || K) + '">' + esc(s) + '</text>'; }

  /* the thing people come for, standing on a baseline at y = 0, centred on x = 0 */
  var THING = {
    cup: p('M -62 -6 h 124 l -16 14 h -92 z', L) + p('M -46 -84 h 92 l -12 64 q -4 14 -18 14 h -32 q -14 0 -18 -14 z', W) + p('M 44 -70 q 34 0 27 26 q -6 20 -33 20') + p('M -44 -74 h 88', null) + p('M -14 -104 q -10 -14 0 -26 q 10 -12 0 -26 M 14 -104 q -10 -14 0 -26 q 10 -12 0 -26', null, 2.5),
    bowl: p('M -76 -66 h 152 q -4 50 -46 60 v 8 h -60 v -8 q -42 -10 -46 -60 z', W) + p('M -66 -66 q 66 -36 132 0 z', L) + p('M 20 -84 L 68 -168 M 40 -80 L 90 -160', null, 4) + p('M -32 -100 q -9 -12 0 -24 q 9 -12 0 -24', null, 2.5),
    bread: p('M -76 0 q -14 -82 76 -82 q 90 0 76 82 z', L) + p('M -38 -60 l 16 32 M -6 -68 l 13 36 M 30 -64 l 13 30'),
    scissors: p('M -22 -36 L 32 -150 M 22 -36 L -32 -150', null, 7) + c(-27, -20, 18, L) + c(27, -20, 18, L) + c(0, -82, 3, K),
    hand: p('M -70 0 v -46 q 0 -14 12 -14 q 12 0 12 14 v -30 q 0 -14 13 -14 q 13 0 13 14 v -8 q 0 -14 13 -14 q 13 0 13 14 v 10 q 0 -12 12 -12 q 12 0 12 12 v 20 l 22 -22 q 18 -10 22 4 l -40 72 z', P) + r(-66, -58, 16, 18, L, 7, 2.5) + r(-41, -88, 16, 18, A, 7, 2.5) + r(-15, -96, 16, 18, L, 7, 2.5) + r(10, -84, 16, 18, A, 7, 2.5),
    bed: p('M -90 -92 V 4 M 90 -46 V 4', null, 6) + r(-88, -50, 176, 40, W, 6) + r(-10, -50, 98, 40, A, 6) + r(-80, -72, 54, 26, P, 9),
    pot: p('M -24 -108 h 48 q 4 22 26 44 q 20 28 -8 64 h -84 q -28 -36 -8 -64 q 22 -22 26 -44 z', T) + r(-29, -118, 58, 12, L, 4) + p('M -46 -50 q 46 16 92 0', null, 2.5),
    boot: p('M -46 -104 h 48 v 50 q 16 20 54 22 q 12 2 12 32 h -114 z', T) + r(-49, -6, 119, 10, K, 3, 0) + p('M -8 -88 h 18 M -6 -70 h 22 M 0 -54 h 22', null, 2.5)
  };
  function thing(kind, x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + THING[kind] + '</g>'; }
  var hands = p('M 40 320 q 8 -60 52 -66 l 22 -4 q 12 0 10 10 q -2 8 -12 8 l -14 2 q 6 30 -10 50 z', P) + p('M 200 320 q -8 -60 -52 -66 l -22 -4 q -12 0 -10 10 q 2 8 12 8 l 14 2 q -6 30 10 50 z', P);

  function frame(inside, label) { return '<svg viewBox="0 0 240 320" role="img" aria-label="' + esc(label) + '" font-family="Outfit, PingFang SC, Noto Sans CJK SC, Microsoft YaHei, sans-serif">' + inside + '</svg>'; }
  function clockAt(x, y, q, tm) { var a = (tm[0] % 12 + tm[1] / 60) * Math.PI / 6, b = tm[1] * Math.PI / 30; return c(x, y, q, W) + p('M ' + x + ' ' + y + ' L ' + (x + Math.sin(a) * q * 0.5).toFixed(1) + ' ' + (y - Math.cos(a) * q * 0.5).toFixed(1) + ' M ' + x + ' ' + y + ' L ' + (x + Math.sin(b) * q * 0.75).toFixed(1) + ' ' + (y - Math.cos(b) * q * 0.75).toFixed(1), null, 3); }

  function early(o, min) { if (!o) return ''; var m = (o[0] * 60 + o[1] - min + 1440) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }

  VN.photoPlan = function (f) {
    var kind = f.T.shot, g = f.T.group, one = f.items[0], ex = f.exit || f.st.zh, name = f.name || f.T.zh, opens = early(f.open, 30), day = f.whenEn || '';
    var item = one ? one.en.charAt(0).toLowerCase() + one.en.slice(1) : { food: 'the thing people order', care: 'the finished work', stay: 'the room', go: 'the finished piece' }[g];
    var plan = [];
    plan.push({ what: 'The station exit' + (f.exit ? ', with ' + f.exit + ' in the picture' : ''), from: 'Stand on the pavement and look back at the exit, so that the sign is above the people.', when: 'In daylight, any day', use: 'Way, Half a day',
      art: r(0, 0, 240, 320, S, 0, 0) + r(18, 54, 204, 226, W) + r(18, 54, 204, 62, G) + t(f.st.zh + '站', 90, 92, 25, W, 120) + r(166, 64, 46, 42, L, 5) + t(ex, 189, 93, 24, K, 40, 800) + r(40, 134, 160, 146, K) + p('M 40 280 L 96 200 H 144 L 200 280 M 62 248 H 178 M 78 226 H 162', T) + c(120, 182, 11, P) + p('M 104 238 v -30 q 0 -14 16 -14 q 16 0 16 14 v 30 z', L) + r(0, 280, 240, 40, T, 0, 0) + p('M 0 280 H 240') });
    plan.push({ what: 'Your front door, with the sign easy to read', from: 'Cross the street. Hold the phone at chest height and keep the door in the middle.', when: opens ? 'Around ' + opens + ', before you open and the street fills up' : f.hours === '24小时' ? 'Early in the morning, when the street is empty' : 'Before you open, when the street is empty', use: 'Way, Half a day',
      art: r(0, 0, 240, 320, S, 0, 0) + r(28, 66, 184, 214, P) + r(28, 66, 184, 44, G) + t(name, 120, 96, 24, W, 160) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return p('M ' + (28 + i * 23) + ' 110 h 23 v 18 q 0 12 -11.5 12 q -11.5 0 -11.5 -12 z', i % 2 ? W : L, 2.5); }).join('') + r(42, 158, 80, 72, A) + p('M 42 206 L 92 158 M 42 226 L 112 158', null, 2) + r(144, 154, 52, 126, K) + r(150, 160, 40, 120, L) + c(183, 222, 3, K, 0) + r(0, 280, 240, 40, T, 0, 0) + p('M 0 280 H 240') });
    plan.push({ what: g === 'stay' ? 'The ' + item.replace(/^the /, '') + ', in one picture' : 'Close up: ' + item, from: g === 'stay' ? 'Stand in the doorway, phone at waist height, and get the window in.' : g === 'food' ? 'Sit down. Hold the phone at the height of a guest’s eyes, half an arm away.' : 'Move close, about half an arm away, with a plain background.', when: 'In daylight, next to a window, with the lamps off', use: 'Way, Half a day',
      art: r(0, 0, 240, 320, P, 0, 0) + r(20, 20, 124, 150, S) + p('M 82 20 V 170 M 20 82 H 144', null, 4) + r(0, 232, 240, 88, T, 0, 0) + p('M 0 232 H 240') + p('M 34 232 L 128 232 L 168 320 L 74 320 z', '#fffaf0', 0) + (kind === 'bed' ? thing(kind, 122, 272, 1.08) : thing(kind, 134, 262, 1.18)) });
    plan.push({ what: { food: 'Hands making it', care: 'Hands at work', stay: 'The key being handed over', go: 'A guest’s hands, busy' }[g], from: 'Stand to the side, so that the light comes over the shoulder. Hands only, no faces.', when: 'While you are working and not rushed', use: 'A quiet hour',
      art: r(0, 0, 240, 320, A, 0, 0) + r(0, 210, 240, 110, T, 0, 0) + p('M 0 210 H 240') + (g === 'stay' ? c(120, 196, 24, L) + c(120, 188, 7, A) + p('M 120 220 v 34 h 13 M 120 242 h 10', null, 6) : thing(kind, 120, 250, 0.95)) + hands });
    plan.push({ what: { food: 'An empty seat in the quiet hour', care: 'An empty chair in the quiet hour', stay: 'The view, or the quiet corner of the room', go: f.T.self === '集合点' ? 'The meeting point with nobody in it' : 'An empty table in the quiet hour' }[g], from: 'Stand in a corner and turn the phone upright. Leave some wall at the top for a title.', when: day ? day.charAt(0).toUpperCase() + day.slice(1) : 'When it is quiet', use: 'A quiet hour',
      art: r(0, 0, 240, 320, P, 0, 0) + r(24, 54, 128, 126, S) + p('M 88 54 V 180 M 24 110 H 152', null, 4) + (f.t1 ? clockAt(192, 78, 24, f.t1) : '') + (f.T.self === '集合点' ? r(0, 262, 240, 58, T, 0, 0) + p('M 0 262 H 240') + p('M 120 300 V 200', null, 7) + r(62, 196, 116, 46, G, 6) + t('集合', 120, 228, 26, W) : g === 'stay' ? thing('bed', 112, 306, 1) : p('M 40 272 L 30 320 M 164 272 L 174 320', null, 5) + r(22, 256, 160, 16, L, 4) + (g === 'care' ? c(74, 222, 26, S) + p('M 74 248 v 8', null, 5) : thing(kind, 72, 254, 0.42)) + p('M 190 232 V 320 M 190 276 H 226 V 320', null, 5)) });
    plan.push({ what: g === 'stay' ? 'The front desk: price list and ways to pay' : 'Your price list and the ways to pay', from: 'Straight from the front, so that every price can be read. No phone number and no QR code in the picture.', when: 'Any time, without flash', use: 'Half a day',
      art: r(0, 0, 240, 320, G, 0, 0) + r(34, 36, 172, 168, P, 6) + f.items.map(function (i, k) { return t(i.zh, 90, 78 + k * 42, 18, K, 92) + t(i.price ? String(i.price) : '', 178, 78 + k * 42, 19, G, 44, 800) + p('M 50 ' + (90 + k * 42) + ' H 190', null, 1.5); }).join('') + (f.items.length ? '' : p('M 54 74 H 186 M 54 104 H 160 M 54 134 H 176 M 54 164 H 140', null, 5)) + r(0, 246, 240, 74, T, 0, 0) + p('M 0 246 H 240') + (f.pay.length ? f.pay.slice(0, 3) : ['cash']).map(function (k, i, all) { var x = 120 + (i - (all.length - 1) / 2) * 70; return r(x - 31, 222, 62, 40, [W, L, A][i], 6) + t(VN.PAY[k][0].slice(0, 4), x, 248, 15, K, 52); }).join('') });
    plan.forEach(function (x, i) { x.n = i + 1; x.svg = frame(x.art, 'Sketch of photo ' + (i + 1) + ': ' + x.what); delete x.art; });
    return plan;
  };
})(window.VN = window.VN || {});
;
/* site.js */
/* VisitorNotes: contact, copy, downloads and small helpers used on both pages */
(function (VN) {
  'use strict';
  var parts = ['gleplingard' + 'quenette', 'gmail' + '.' + 'com'];
  VN.mail = function () { return parts.join(String.fromCharCode(64)); };
  VN.$ = function (s, r) { return (r || document).querySelector(s); };
  VN.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  VN.still = function () { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };
  var timer;
  VN.toast = function (msg) {
    var t = VN.$('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(timer); timer = setTimeout(function () { t.hidden = true; }, 2600);
  };
  VN.copy = function (text, done) {
    function ok() { VN.toast(done || 'Copied'); }
    function old() {
      var a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(a); a.select();
      var good = false; try { good = document.execCommand('copy'); } catch (e) { good = false; } a.remove(); if (good) ok(); else VN.toast('Copying is blocked here. Select the text and copy it by hand.');
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, old); else old();
  };
  VN.save = function (name, data, type) {
    var b = data instanceof Blob ? data : new Blob([data], { type: type || 'text/plain;charset=utf-8' }), u = URL.createObjectURL(b), a = document.createElement('a');
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  };
  VN.fileName = function (s) { return (String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40)) || 'my-place'; };
  document.addEventListener('click', function (e) {
    var m = e.target.closest && e.target.closest('[data-mail]'), c = e.target.closest && e.target.closest('[data-copy-mail]');
    if (m) { e.preventDefault(); location.href = 'mailto:' + VN.mail() + '?subject=' + encodeURIComponent(m.getAttribute('data-mail') || 'VisitorNotes for my place'); }
    if (c) VN.copy(VN.mail(), 'Address copied: ' + VN.mail());
  });
  document.addEventListener('DOMContentLoaded', function () { VN.$$('[data-show-mail]').forEach(function (x) { x.textContent = VN.mail(); }); });
})(window.VN = window.VN || {});
;
/* way.js */
/* VisitorNotes: the route line, from the train or the border to the door, as a list that is drawn stop by stop */
(function (VN) {
  'use strict';
  VN.wayHTML = function (f, o) {
    o = o || {}; var r = f.route, e = VN.esc, h = '', i = 0; if (!r) return '';
    function sign(zh, en) { return '<span class="sign"><b lang="zh-Hans">' + e(zh) + '</b><small>' + e(en) + '</small></span>'; }
    function stop(zh, en, cls) { h += '<li class="stop ' + (cls || '') + '" style="--i:' + (i++) + '"><span class="mark"></span>' + sign(zh, en) + '</li>'; }
    function seg(t, foot) { h += '<li class="seg' + (foot ? ' foot' : '') + '" style="--i:' + (i++) + '"><i></i><span>' + e(t) + '</span></li>'; }
    if (!r.from.at) stop(r.from.zh, r.from.en); else stop(r.start === 'air' ? '机场站' : r.legs.length ? r.legs[0].from.zh + '站' : f.st.zh + '站', r.from.en);
    r.legs.forEach(function (l) {
      if (l.t === 'ride') seg(l.en + ', ' + l.stops + (l.stops === 1 ? ' stop' : ' stops')); else seg('Walk', true);
      stop(l.to.zh, l.to.en);
    });
    seg((f.exit ? 'Exit ' + f.exit + (f.mins ? ', ' : '') : '') + (f.mins ? f.mins + ' min ' + f.last[1] : f.last !== VN.LAST.foot ? (f.exit ? ', ' + f.last[1] : 'Go on ' + f.last[1]) : f.exit ? '' : 'The last steps'), true);
    stop(f.name || '你的店', f.nameEn && f.nameEn !== f.name ? f.nameEn : 'Your door', 'door');
    return '<ol class="way ' + (o.cls || '') + (o.draw ? ' draw' : '') + (i > 10 ? ' many' : '') + '" aria-label="The way from ' + e(r.from.en) + ' to the door">' + h + '</ol>';
  };
})(window.VN = window.VN || {});
;
/* note-view.js */
/* VisitorNotes: shows one note the way a reader gets it, with the English under each line. Used on both pages. */
(function (VN) {
  'use strict';
  VN.mark = function (s) { return VN.esc(s).replace(/\u0001/g, '<u>').replace(/\u0002/g, '</u>'); };
  VN.noteHTML = function (n, o) {
    o = o || {}; var e = VN.esc, m = VN.mark, c = VN.count(n.title);
    function line(l) { return (l.h ? '<h4 lang="zh-Hans">' + m(l.zh) + '</h4>' : '<p lang="zh-Hans">' + m(l.zh) + '</p>') + '<p class="en' + (l.h ? ' enh' : '') + '">' + e(l.en) + '</p>'; }
    return '<header><h3 lang="zh-Hans">' + e(n.title) + '</h3><p class="en">' + e(n.titleEn) + '</p><p class="count"><b>' + c + '</b> of ' + VN.TITLE_MAX + ' characters</p></header>' + (o.tools || '') +
      '<div class="lines">' + n.body.map(function (p) { return '<div class="para">' + p.map(line).join('') + '</div>'; }).join('') + '</div>' +
      '<div class="block stub">' + n.block.map(function (l) { var k = VN.mark(l.zh).split('｜'); return '<div class="row"><p lang="zh-Hans"><b>' + k[0] + '</b><span>' + k.slice(1).join('｜') + '</span></p><p class="en">' + e(l.en) + '</p></div>'; }).join('') + '</div>' +
      '<p class="tags" lang="zh-Hans">' + n.tags.map(function (t) { return '<span>#' + e(t[0]) + '</span>'; }).join(' ') + '</p><p class="en">' + n.tags.map(function (t) { return '#' + e(t[1]); }).join(', ') + '</p>';
  };
  /* the wall: three covers side by side, one of them open */
  VN.wall = function (box, made, open, onPick) {
    if (box.children.length !== made.notes.length) {
      box.innerHTML = made.notes.map(function (n) { return '<button type="button" class="card" data-note="' + n.id + '"><canvas></canvas><span><b>' + VN.esc(n.kind) + '</b><small></small></span></button>'; }).join('');
      box.addEventListener('click', function (e) { var b = e.target.closest('.card'); if (b) onPick(b.getAttribute('data-note')); });
    }
    made.notes.forEach(function (n, i) {
      var b = box.children[i]; b.setAttribute('aria-pressed', n.id === open); b.setAttribute('aria-label', n.kind + ': ' + n.titleEn); b.querySelector('small').textContent = n.sub;
      VN.drawCover(b.querySelector('canvas'), { f: made.facts, title: n.title, style: n.style, width: 720 });
    });
  };
  VN.ready = function (go) { // draw on canvas only when the letters are there
    var t = setTimeout(once, 4000), done = false; function once() { if (!done) { done = true; clearTimeout(t); go(); } }
    if (document.fonts && document.fonts.load) document.fonts.load('700 20px Outfit').then(once, once); else once();
  };
})(window.VN = window.VN || {});
;