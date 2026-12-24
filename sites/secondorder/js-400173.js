/* letters.js */
/* letters.js: turns the owner's answers and the texts in copy-*.js into finished emails:
   first as a list of parts, then as a real HTML email or as plain text. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  // one line, no strange control characters, no endless input
  function clean(s, max) {
    var t = String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim();
    var a = Array.from(t);
    return a.length > (max || 200) ? a.slice(0, max || 200).join('').trim() + '…' : t;
  }

  /* ---------- money ---------- */
  function number(s) {
    var t = String(s == null ? '' : s).replace(/[^\d.,-]/g, '');
    if (!/\d/.test(t) || t.charAt(0) === '-') return null;
    t = t.replace(/-/g, '');
    var c = t.lastIndexOf(','), d = t.lastIndexOf('.');
    var dec = Math.max(c, d);
    if (c >= 0 && d >= 0) t = t.slice(0, dec).replace(/[.,]/g, '') + '.' + t.slice(dec + 1);
    else if (dec >= 0) {
      var many = t.split(/[.,]/).length > 2, tail = t.length - dec - 1;
      t = many || tail === 3 || tail === 0 ? t.replace(/[.,]/g, '') : t.slice(0, dec) + '.' + t.slice(dec + 1);
    }
    var n = parseFloat(t);
    return isFinite(n) && n > 0 && n < 1e9 ? n : null;
  }
  function money(n, cur, lang) {
    if (n === null) return '';
    var whole = cur === 'JP¥' || cur === 'NT$';
    var cents = Math.round(n * 100 + 1e-6);
    if (whole) cents = Math.round(cents / 100) * 100;
    var i = Math.floor(cents / 100), r = cents % 100;
    var th = lang === 'fr' ? '\u00A0' : ',', dp = lang === 'fr' ? ',' : '.';
    var s = String(i).replace(/\B(?=(\d{3})+(?!\d))/g, th) + (r ? dp + (r < 10 ? '0' : '') + r : '');
    return lang === 'fr' ? s + '\u00A0' + cur : cur + s;
  }

  /* ---------- "about two months" ---------- */
  var N = {
    en: ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'],
    fr: ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'],
    zh: ['', '一', '兩', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二']
  };
  function since(d, lang) {
    var w = Math.round(d / 7), m = Math.max(2, Math.min(12, Math.round(d / 30.4)));
    if (d < 14) return lang === 'fr' ? d + ' jours' : lang === 'zh' ? d + ' 天' : d + ' days';
    if (d < 53) return lang === 'fr' ? 'environ ' + N.fr[w] + ' semaines' : lang === 'zh' ? '大約' + N.zh[w] + '個星期' : 'about ' + N.en[w] + ' weeks';
    return lang === 'fr' ? 'environ ' + N.fr[m] + ' mois' : lang === 'zh' ? '大約' + N.zh[m] + '個月' : 'about ' + N.en[m] + ' months';
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- the owner's words, made ready for the sentences ---------- */
  var NEED = { en: { shop: '[your shop]', product: '[your product]' }, fr: { shop: '[votre boutique]', product: '[votre produit]' }, zh: { shop: '[店名]', product: '[產品]' } };
  function values(o) {
    var L = o.lang, v = {}, pct = Math.round(number(o.pct) || 0), p = number(o.price);
    v.shop = clean(o.shop, 60) || NEED[L].shop;
    v.product = clean(o.product, 70);
    if (L === 'en') v.product = v.product.replace(/^(the|a|an)\s+/i, '');
    if (L === 'zh') v.product = v.product.replace(/^「|」$/g, '');
    if (L === 'fr' && v.product && !/^(l[’'e]|la|les|un|une|des|du|de la|de l[’']|nos|notre|mon|ma|mes|ce|cette|ces)(\s|(?<=[’']))/i.test(v.product)) v.product = '« ' + v.product.replace(/^«\s*|\s*»$/g, '') + ' »';
    else if (L === 'fr') v.product = v.product.replace(/^(L[’'eE]|LA|La|Les|LES|Un|Une|Des|Du)(?=\s|[^\s])/, function (m) { return m.toLowerCase(); });
    v.product = v.product || NEED[L].product;
    v.Product = L === 'fr' ? cap(v.product) : v.product;
    v.itemName = L === 'fr' ? cap(v.product.replace(/^« | »$/g, '').replace(/^(la|le|les|un|une|des|du)\s+|^l[’']/i, '')) : v.product;
    v.sell = clean(o.sell, 120).replace(/[.。\s]+$/, '');
    v.detail = space(clean(o.detail, 220), L);
    v.delivery = space(clean(o.delivery, 200), L);
    v.sign = clean(o.sign, 40);
    v.price = money(p, o.cur, L);
    v.pct = pct; v.code = clean(o.code, 24).replace(/\s+/g, '').toUpperCase();
    v.discount = !!o.discount && pct > 0 && pct < 100 && !!v.code;
    v.newprice = v.discount && p !== null ? money(p * (100 - pct) / 100, o.cur, L) : '';
    var lasts = Math.round(number(o.lasts) || 30); v.lasts = Math.min(365, lasts);
    var back = SO.engine.daysBack({ type: o.type, lasts: v.lasts });
    v.back = back;
    v.since = since(back, L); v.Since = cap(v.since);
    return v;
  }

  // Fills one sentence. Returns '' when nothing is left of it.
  function fill(t, v, lang) {
    t = t.replace(/<<(!?)(\w+)\|([\s\S]*?)>>/g, function (_, not, k, inner) { return (!!v[k]) !== (not === '!') ? inner : ''; });
    // French shortens "de" and "que" before a vowel. The fixed text is already right, the owner's words are not.
    if (lang === 'fr') t = t.replace(/\b(de|que) \{(shop|product)\}/gi, function (m, w, k) { return /^[aeiouâàéèêëîïôöùûœæ]/i.test(v[k]) ? w.slice(0, -1) + '’{' + k + '}' : m; });
    t = t.replace(/\{(\w+)\}/g, function (m, k) { return k in v ? String(v[k]) : m; });
    return space(t.trim(), lang);
  }
  // French puts a space that does not break before ? ! : ; %
  function space(t, lang) {
    if (lang !== 'fr') return t;
    return t.replace(/ ([?!:;»%€])/g, '\u00A0$1').replace(/« /g, '«\u00A0');
  }
  // picks by voice, by kind of product, and the short form when the long one is too long
  function choose(x, o, v, max) {
    if (x && typeof x === 'object' && !Array.isArray(x)) x = o.tone in x ? x[o.tone] : x[o.type];
    if (x && typeof x === 'object' && !Array.isArray(x)) x = o.type in x ? x[o.type] : x[o.tone];
    if (Array.isArray(x)) { var a = fill(x[0], v, o.lang); return Array.from(a).length <= max ? a : fill(x[1], v, o.lang); }
    return fill(x || '', v, o.lang);
  }

  var LINK = { w1: 'shop', w2: 'product', w3: 'product', b1: 'basket', b2: 'basket', c1: 'shop', c2: 'shop', c3: 'stay' };
  function linkOf(key, o) { return (key === 'c1' || key === 'c2') && o.type === 'runs' ? 'product' : LINK[key]; }

  /* One finished email as a list of parts. "edits" holds the owner's own changes. */
  function compose(key, o, who, edits) {
    var L = o.lang, C = SO.copy[L], E = C[key], v = values(o);
    var out = { key: key, lang: L, shop: v.shop, link: linkOf(key, o) };
    out.subject = choose(E.s, o, v, 46);
    out.preview = choose(E.p, o, v, 200);
    out.button = choose(E.button, o, v, L === 'zh' ? 16 : 30);
    var body = E.body[o.tone]; if (!Array.isArray(body)) body = body[o.type];
    var parts = [];
    body.forEach(function (b) {
      if (typeof b !== 'string') { parts.push({ t: 'list', x: b.list.map(function (s) { return fill(s, v, L); }) }); return; }
      if (b === '@kind') { parts.push({ t: 'p', x: fill(E.kind[o.tone][o.type], v, L) }); return; }
      if (b === '@item') { parts.push({ t: 'item', x: v.itemName, price: v.price }); return; }
      if (b === '@detail') { if (v.detail) parts.push({ t: 'detail', x: v.detail }); return; }
      if (b === '@delivery') { if (v.delivery) parts.push({ t: 'delivery', label: { en: 'Delivery', fr: 'Livraison', zh: '送貨' }[L], x: v.delivery }); return; }
      if (b === '@code') { if (v.discount) parts.push({ t: 'code', x: fill(E.code[o.tone], v, L), code: v.code, label: C.codeLabel }); return; }
      if (b === '@button') { parts.push({ t: 'button' }); return; }
      var s = fill(b, v, L); if (s) parts.push({ t: 'p', x: s });
    });
    out.parts = parts;
    var name = clean(who, 40);
    out.hello = name ? fill(C.hello[o.tone], { name: name }, L) : C.helloAll[o.tone];
    out.helloName = C.hello[o.tone]; out.helloAll = C.helloAll[o.tone];
    out.bye = C.bye[o.tone]; out.sign = v.sign && v.sign !== v.shop ? v.sign : '';
    out.foot = fill(C.foot, v, L); out.unsub = C.unsub;
    out.original = { subject: out.subject, preview: out.preview, button: out.button, text: toEdit(out) };
    var ed = edits && edits[L + key];
    if (ed) {
      out.subject = clean(ed.subject, 150) || out.subject; out.preview = clean(ed.preview, 200); out.button = clean(ed.button, 60) || out.button;
      out.parts = fromEdit(ed.text, parts); out.edited = true;
    }
    return out;
  }

  /* ---------- changing the words by hand ----------
     The body as plain text. Parts that are more than a sentence show as [product], [button] ... */
  var MARK = { item: '[product]', detail: '[detail]', delivery: '[delivery]', code: '[code]', button: '[button]' };
  function toEdit(m) {
    return m.parts.map(function (p) { return p.t === 'p' ? p.x : p.t === 'list' ? p.x.map(function (s) { return '- ' + s; }).join('\n') : MARK[p.t]; }).join('\n\n');
  }
  function fromEdit(text, parts) {
    var by = {}, out = [], hasButton = false;
    parts.forEach(function (p) { if (MARK[p.t]) by[MARK[p.t]] = p; });
    String(text || '').slice(0, 6000).split(/\n\s*\n/).forEach(function (chunk) {
      var lines = chunk.split('\n').map(function (s) { return s.trim(); }).filter(Boolean), para = [], list = [];
      function flush() {
        if (list.length) out.push({ t: 'list', x: list }); if (para.length) out.push({ t: 'p', x: para.join('\n') });
        list = []; para = [];
      }
      lines.forEach(function (s) {
        var mark = s.toLowerCase();
        if (by[mark]) { flush(); out.push(by[mark]); if (mark === MARK.button) hasButton = true; }
        else if (/^[-•]\s+/.test(s)) { if (para.length) flush(); list.push(s.replace(/^[-•]\s+/, '')); }
        else { if (list.length) flush(); para.push(s); }
      });
      flush();
    });
    if (!hasButton) out.push({ t: 'button' });
    return out;
  }

  /* ---------- colours ---------- */
  function rgb(h) { var m = /^#?([0-9a-f]{6})$/i.exec(String(h || '').trim()); if (!m) { m = /^#?([0-9a-f]{3})$/i.exec(String(h || '').trim()); if (m) m = [0, m[1].replace(/./g, '$&$&')]; } var n = m ? parseInt(m[1], 16) : null; return n === null ? null : [n >> 16, n >> 8 & 255, n & 255]; }
  function hex(c) { return '#' + c.map(function (x) { x = Math.max(0, Math.min(255, Math.round(x))); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
  function lum(c) { var a = c.map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function contrast(a, b) { var x = lum(rgb(a)), y = lum(rgb(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function toward(c, target, need, bg) {
    var a = rgb(c), t = rgb(target), k, m;
    for (k = 0; k <= 1.0001; k += 0.04) { m = hex(a.map(function (x, i) { return x + (t[i] - x) * k; })); if (contrast(m, bg) >= need) return m; }
    return target;
  }
  function colours(c) {
    var brand = rgb(c) ? hex(rgb(c)) : '#1e6b52';
    return { brand: brand, on: contrast('#ffffff', brand) >= 4.5 ? '#ffffff' : '#16184d', ink: toward(brand, '#111122', 4.6, '#ffffff'), night: toward(brand, '#ffffff', 5, '#232330') };
  }

  /* ---------- the HTML email ----------
     Tables and inline styles, because many email programs ignore everything else.
     f.mode: 'file' follows the reader's own light or dark setting; 'light' and 'dark' force one (preview on this site). */
  function tagsFor(f) {
    f = f || {};
    var T = { shop: f.shopLink || '[[SHOP_LINK]]', product: f.productLink || f.shopLink || '[[PRODUCT_LINK]]', basket: '[[BASKET_LINK]]', stay: '[[STAY_ON_LIST_LINK]]', address: f.address || '[[SHOP_POSTAL_ADDRESS]]' };
    if (f.tool === 'mailchimp') { T.unsub = '*|UNSUB|*'; T.address = f.address || '*|LIST:ADDRESS|*'; T.hello = function (a, b) { return '*|IF:FNAME|*' + a.replace('{name}', '*|FNAME|*') + '*|ELSE:|*' + b + '*|END:IF|*'; }; }
    else if (f.tool === 'klaviyo') { T.unsubTag = function (w) { return "{% unsubscribe '" + w + "' %}"; }; T.address = f.address || '{{ organization.full_address }}'; T.hello = function (a, b) { return '{% if first_name %}' + a.replace('{name}', '{{ first_name }}') + '{% else %}' + b + '{% endif %}'; }; }
    else { T.unsub = '[[UNSUBSCRIBE_LINK]]'; T.hello = function (a) { return a.replace('{name}', '[[FIRST_NAME]]'); }; }
    return T;
  }

  function toHTML(m, o, f) {
    f = f || {};
    var file = !f.mode || f.mode === 'file', dark = f.mode === 'dark', K = colours(o.colour), T = tagsFor(f), en = m.lang === 'zh';
    var font = en ? "'PingFang HK','PingFang TC','Microsoft JhengHei','Noto Sans CJK HK',Arial,sans-serif" : "-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
    var c = dark ? { bg: '#16161d', card: '#232330', tx: '#f1f0f6', mut: '#bab8c8', line: '#44434f', soft: '#2d2d3b', ink: K.night } : { bg: '#f1f0f4', card: '#ffffff', tx: '#22222c', mut: '#5f5e6b', line: '#dcdbe3', soft: '#f6f5f9', ink: K.ink };
    var html = [], P = 'margin:0;font-family:' + font + ';font-size:17px;line-height:' + (en ? '1.75' : '1.6') + ';color:' + c.tx + ';';
    function row(inner, top) { html.push('            <tr><td class="so-pad" style="padding:' + (top || 0) + 'px 40px 0 40px;">' + inner + '</td></tr>'); }
    function br(s) { return esc(s).replace(/\n/g, '<br>'); }
    var hello = file ? esc(m.name ? m.hello : '') || T.hello(esc(m.helloName), esc(m.helloAll)) : esc(m.hello);
    row('<p class="so-ink" style="margin:0;font-family:' + font + ';font-size:20px;line-height:1.3;font-weight:bold;color:' + c.ink + ';">' + esc(m.shop) + '</p>', 30);
    row('<p class="so-tx" style="' + P + '">' + hello + '</p>', 24);
    m.parts.forEach(function (p) {
      if (p.t === 'p') row('<p class="so-tx" style="' + P + '">' + br(p.x) + '</p>', 16);
      if (p.t === 'list') row('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">' + p.x.map(function (s) { return '<tr><td class="so-ink" width="22" valign="top" style="' + P + 'color:' + c.ink + ';font-weight:bold;padding:4px 0;">&bull;</td><td class="so-tx" style="' + P + 'padding:4px 0;">' + esc(s) + '</td></tr>'; }).join('') + '</table>', 12);
      if (p.t === 'detail') row('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td width="4" bgcolor="' + K.brand + '" style="background-color:' + K.brand + ';font-size:0;line-height:0;">&nbsp;</td><td class="so-tx" style="' + P + 'font-size:20px;line-height:1.45;padding:4px 0 4px 16px;">' + esc(p.x) + '</td></tr></table>', 18);
      if (p.t === 'item') row('<table role="presentation" class="so-soft" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + c.soft + '" style="background-color:' + c.soft + ';border:1px solid ' + c.line + ';border-radius:8px;"><tr><td class="so-tx" style="' + P + 'font-weight:bold;padding:14px 16px;">' + esc(p.x) + '</td>' + (p.price ? '<td class="so-tx" align="right" style="' + P + 'white-space:nowrap;padding:14px 16px;">' + esc(p.price) + '</td>' : '') + '</tr></table>', 18);
      if (p.t === 'delivery') row('<p class="so-tx" style="' + P + '"><strong>' + esc(p.label) + (en ? '：' : m.lang === 'fr' ? '&nbsp;: ' : ': ') + '</strong>' + esc(p.x) + '</p>', 16);
      if (p.t === 'code') row('<p class="so-tx" style="' + P + '">' + esc(p.x) + '</p><table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;"><tr><td class="so-tx" style="' + P + 'font-weight:bold;font-size:19px;padding:10px 18px;border:2px dashed ' + K.brand + ';">' + esc(p.code) + '</td></tr></table>', 18);
      if (p.t === 'button') {
        var href = file ? esc(T[m.link]) : '#' + m.link;
        row('<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="' + K.brand + '" style="background-color:' + K.brand + ';border-radius:8px;"><a href="' + href + '" target="_blank" style="display:inline-block;padding:14px 26px;font-family:' + font + ';font-size:17px;line-height:1.3;font-weight:bold;color:' + K.on + ';text-decoration:none;border-radius:8px;">' + esc(m.button) + '</a></td></tr></table>', 24);
      }
    });
    row('<p class="so-tx" style="' + P + '">' + (m.bye ? esc(m.bye) + '<br>' : '') + (m.sign ? '<strong>' + esc(m.sign) + '</strong><br>' : '') + esc(m.shop) + '</p>', 24);
    html.push('            <tr><td style="font-size:0;line-height:0;height:34px;" height="34">&nbsp;</td></tr>');
    var small = 'margin:0;font-family:' + font + ';font-size:13px;line-height:1.6;color:' + c.mut + ';';
    var un = file ? (T.unsubTag ? T.unsubTag(esc(m.unsub)) : '<a class="so-mut" href="' + esc(T.unsub) + '" target="_blank" style="color:' + c.mut + ';text-decoration:underline;">' + esc(m.unsub) + '</a>') : '<a class="so-mut" href="#unsub" style="color:' + c.mut + ';text-decoration:underline;">' + esc(m.unsub) + '</a>';
    var css = '';
    if (file) css = '\n    @media (prefers-color-scheme: dark) {\n      .so-bg { background-color: #16161d !important; }\n      .so-card { background-color: #232330 !important; }\n      .so-soft { background-color: #2d2d3b !important; border-color: #44434f !important; }\n      .so-tx { color: #f1f0f6 !important; }\n      .so-mut { color: #bab8c8 !important; }\n      .so-ink { color: ' + K.night + ' !important; }\n    }\n    [data-ogsc] .so-tx { color: #f1f0f6 !important; }\n    [data-ogsc] .so-mut { color: #bab8c8 !important; }\n    [data-ogsc] .so-ink { color: ' + K.night + ' !important; }';
    var scheme = file ? 'light dark' : dark ? 'dark' : 'light';
    return '<!DOCTYPE html>\n<html lang="' + ({ en: 'en', fr: 'fr', zh: 'zh-Hant-HK' })[m.lang] + '" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <meta name="x-apple-disable-message-reformatting">\n  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">\n  <meta name="color-scheme" content="' + scheme + '">\n  <meta name="supported-color-schemes" content="' + scheme + '">\n  <title>' + esc(m.subject) + '</title>\n  <!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->\n  <style>\n    :root { color-scheme: ' + scheme + '; supported-color-schemes: ' + scheme + '; }\n    body { margin: 0; padding: 0; width: 100% !important; -webkit-text-size-adjust: 100%; }\n    table { border-collapse: separate; }\n    td, p { word-break: normal; overflow-wrap: anywhere; }\n    @media (max-width: 620px) { .so-pad { padding-left: 22px !important; padding-right: 22px !important; } .so-out { padding: 0 !important; } .so-card { border-radius: 0 !important; } }' + css + '\n  </style>\n</head>\n' +
      '<body class="so-bg" bgcolor="' + c.bg + '" style="margin:0;padding:0;background-color:' + c.bg + ';">\n' +
      '  <div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:' + c.bg + ';">' + esc(m.preview) + new Array(file ? 40 : 1).join('&nbsp;&zwnj;') + '</div>\n' +
      '  <table role="presentation" class="so-bg" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + c.bg + '" style="background-color:' + c.bg + ';">\n    <tr>\n      <td class="so-out" align="center" style="padding:28px 12px;">\n        <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->\n' +
      '          <table role="presentation" class="so-card" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + c.card + '" style="max-width:600px;background-color:' + c.card + ';border-radius:10px;">\n            <tr><td bgcolor="' + K.brand + '" height="8" style="background-color:' + K.brand + ';height:8px;font-size:0;line-height:0;">&nbsp;</td></tr>\n' +
      html.join('\n') + '\n          </table>\n' +
      '          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">\n            <tr><td class="so-pad" style="padding:20px 40px 30px 40px;"><p class="so-mut" style="' + small + '">' + esc(m.foot) + '<br>' + un + '</p><p class="so-mut" style="' + small + 'padding-top:8px;">' + esc(m.shop) + (file ? ', ' + (f.address ? esc(f.address) : T.address) : f.address ? ', ' + esc(f.address) : '') + '</p></td></tr>\n          </table>\n' +
      '        <!--[if mso]></td></tr></table><![endif]-->\n      </td>\n    </tr>\n  </table>\n</body>\n</html>\n';
  }

  function toText(m, o, f) {
    var colon = m.lang === 'zh' ? '：' : m.lang === 'fr' ? '\u00A0: ' : ': ';
    var T = tagsFor(f), out = [m.hello.indexOf('{') < 0 && m.name ? m.hello : T.hello(m.helloName, m.helloAll)];
    m.parts.forEach(function (p) {
      if (p.t === 'p' || p.t === 'detail') out.push(p.x);
      if (p.t === 'list') out.push(p.x.map(function (s) { return '- ' + s; }).join('\n'));
      if (p.t === 'item') out.push(p.x + (p.price ? ', ' + p.price : ''));
      if (p.t === 'delivery') out.push(p.label + colon + p.x);
      if (p.t === 'code') out.push(p.x + '\n' + p.code);
      if (p.t === 'button') out.push(m.button + colon + T[m.link]);
    });
    out.push([m.bye, m.sign, m.shop].filter(Boolean).join('\n'));
    out.push(m.foot + '\n' + m.unsub + colon + (T.unsub || T.unsubTag(m.unsub)) + '\n' + m.shop + ', ' + T.address);
    return out.join('\n\n') + '\n';
  }

  SO.esc = esc; SO.clean = clean;
  SO.letters = { number: number, money: money, since: since, values: values, compose: compose, toEdit: toEdit, fromEdit: fromEdit, toHTML: toHTML, toText: toText, colours: colours, contrast: contrast, tagsFor: tagsFor };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* files.js */
/* files.js: the things you can take away. Eight HTML emails, the plain-text versions,
   the flow map as a CSV and the set-up checklist, alone or together in one zip. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};
  var E = SO.engine;

  /* ---------- names and words used in the files ---------- */
  var W = {
    en: {
      flow: { welcome: 'Welcome', basket: 'Forgotten basket', comeback: 'Come back' },
      slug: { w1: 'welcome-1', w2: 'welcome-2', w3: 'welcome-3', b1: 'basket-1', b2: 'basket-2', c1: 'come-back-1', c2: 'come-back-2', c3: 'come-back-3' },
      starts: {
        welcome: 'Someone joins the list',
        basket: 'Someone on the list leaves the shop with a product in the basket',
        comeback: 'Someone on the list places an order'
      },
      stops: {
        welcome: 'An order (emails 2 and 3 only), or an unsubscribe',
        basket: 'An order, or an unsubscribe',
        comeback: 'A new order (the count starts again), or an unsubscribe'
      },
      wait: function (m) { return m === 0 ? 'At once' : m === 60 ? '1 hour' : m === E.DAY ? '1 day' : (m / E.DAY) + ' days'; },
      after: { first: 'after the start', next: 'after the email before it' },
      goes: { shop: 'The shop', product: 'The product page', basket: 'The saved basket', stay: 'A “stay on the list” link' },
      head: ['Flow', 'Email', 'File', 'Flow starts when', 'Wait', 'Counted from', 'Flow stops at', 'Subject', 'Preview line', 'Button', 'Button goes to'],
      csv: 'flow-map.csv', list: 'checklist.txt', zip: 'emails'
    },
    fr: {
      flow: { welcome: 'Bienvenue', basket: 'Panier oublié', comeback: 'Retour' },
      slug: { w1: 'bienvenue-1', w2: 'bienvenue-2', w3: 'bienvenue-3', b1: 'panier-1', b2: 'panier-2', c1: 'retour-1', c2: 'retour-2', c3: 'retour-3' },
      starts: {
        welcome: 'Une personne s’inscrit à la liste',
        basket: 'Une personne de la liste quitte la boutique avec un produit dans son panier',
        comeback: 'Une personne de la liste passe commande'
      },
      stops: {
        welcome: 'Une commande (emails 2 et 3 seulement) ou une désinscription',
        basket: 'Une commande ou une désinscription',
        comeback: 'Une nouvelle commande (le compte repart de zéro) ou une désinscription'
      },
      wait: function (m) { return m === 0 ? 'Tout de suite' : m === 60 ? '1 heure' : m === E.DAY ? '1 jour' : (m / E.DAY) + ' jours'; },
      after: { first: 'après le départ', next: 'après l’email précédent' },
      goes: { shop: 'La boutique', product: 'La page du produit', basket: 'Le panier enregistré', stay: 'Un lien « rester sur la liste »' },
      head: ['Parcours', 'Email', 'Fichier', 'Le parcours démarre quand', 'Attente', 'Comptée', 'Le parcours s’arrête à', 'Objet', 'Ligne d’aperçu', 'Bouton', 'Le bouton mène à'],
      csv: 'plan-des-emails.csv', list: 'liste-de-controle.txt', zip: 'emails'
    }
  };

  function fileName(key, ui) { return W[ui].slug[key] + '.html'; }

  /* ---------- the flow map ---------- */
  function rows(o, ui, edits) {
    var w = W[ui], back = SO.letters.values(o).back, T = E.waits(back);
    return E.ALL.map(function (k) {
      var f = E.FLOW_OF[k], m = SO.letters.compose(k, o, '', edits);
      return [w.flow[f], E.STEP[k] + 1, fileName(k, ui), w.starts[f], w.wait(T[k]), E.STEP[k] ? w.after.next : w.after.first, w.stops[f], m.subject, m.preview, m.button, w.goes[m.link]];
    });
  }
  // A cell that starts with = + - @ would run as a formula in a spreadsheet, so it gets a quote mark first.
  function cell(x, sep) {
    var s = String(x);
    if (/^[=+\-@\t]/.test(s)) s = "'" + s;
    return new RegExp('["\\n\\r' + sep + ']').test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  // French spreadsheets expect semicolons.
  function csv(o, ui, edits) {
    var sep = ui === 'fr' ? ';' : ',';
    return '\ufeff' + [W[ui].head].concat(rows(o, ui, edits)).map(function (r) { return r.map(function (x) { return cell(x, sep); }).join(sep); }).join('\r\n') + '\r\n';
  }

  /* ---------- the checklist, as data so that it can be shown, printed and saved ---------- */
  function checklist(o, ui, edits, f) {
    var w = W[ui], T = E.waits(SO.letters.values(o).back), fr = ui === 'fr', shop = SO.letters.values(o).shop;
    function flow(name) {
      var out = E.FLOWS[name].map(function (k) {
        var m = SO.letters.compose(k, o, '', edits), first = E.STEP[k] === 0;
        var wait = w.wait(T[k]);
        return (T[k] === 0 ? wait : fr ? (first ? 'Attendre ' : 'Attendre encore ') + wait : 'Wait ' + (first ? wait : wait.replace(' ', ' more '))) + (fr ? ' : envoyer ' : ': send ') + fileName(k, ui) + (fr ? ', objet « ' + m.subject + ' »' : ', subject “' + m.subject + '”');
      });
      return out;
    }
    var links = SO.letters.tagsFor(f), left = [];
    if (fr) {
      if (!f || !f.shopLink) left.push('[[SHOP_LINK]] : l’adresse de votre boutique');
      if (!f || (!f.productLink && !f.shopLink)) left.push('[[PRODUCT_LINK]] : l’adresse de la page du produit');
      if (links.hello('{name}', '').indexOf('[[') === 0) left.push('[[FIRST_NAME]] : la balise « prénom » de votre outil. Prévoyez le cas où le prénom manque', '[[UNSUBSCRIBE_LINK]] : la balise de désinscription de votre outil');
      left.push('[[BASKET_LINK]] : la balise « retour au panier » de votre outil', '[[STAY_ON_LIST_LINK]] : une page simple de votre boutique, par exemple « Merci, vous restez sur la liste »');
      if (links.address.indexOf('[[') === 0) left.push('[[SHOP_POSTAL_ADDRESS]] : votre adresse postale');
      return { title: 'Mettre en place les emails de ' + shop, intro: 'Valable pour tout outil capable d’envoyer des emails automatiques. Cochez au fur et à mesure.', groups: [
        { h: 'Avant de commencer', x: ['L’outil d’emails est relié à la boutique : il voit les inscriptions, les paniers et les commandes.', 'Vous écrivez depuis une adresse que vous lisez. Ces emails invitent à répondre.', 'Le formulaire d’inscription dit ce que les gens vont recevoir, et aucune case n’est cochée d’avance.'] },
        { h: 'Remplacer dans les fichiers', x: left },
        { h: 'Parcours 1 : Bienvenue', p: 'Démarre quand une personne s’inscrit à la liste.', x: flow('welcome').concat(['Arrêter les emails 2 et 3 dès qu’une commande arrive.']) },
        { h: 'Parcours 2 : Panier oublié', p: 'Démarre quand une personne de la liste quitte la boutique avec un produit dans son panier.', x: flow('basket').concat(['Arrêter dès qu’une commande arrive.', 'Au plus deux rappels par panier.']) },
        { h: 'Parcours 3 : Retour', p: 'Démarre à chaque commande.', x: flow('comeback').concat(['Une nouvelle commande arrête ce parcours et remet le compte à zéro.', 'Si personne n’appuie sur le bouton dans les 14 jours après l’email 3, retirer la personne de la liste.']) },
        { h: 'Règles pour les trois parcours', x: ['Écrire seulement aux personnes qui ont dit oui.', 'Rien entre 21 h et 8 h, à l’heure du client. Ce qui était prévu la nuit part à 8 h.', 'Au plus un de ces emails par 24 heures. Le rappel de panier passe avant les emails 2 et 3 de bienvenue.', 'Une désinscription arrête tout, tout de suite.'] },
        { h: 'Tester avant d’allumer', x: ['Envoyez-vous les huit emails et lisez-les sur votre téléphone, en mode clair et en mode sombre.', 'Appuyez sur chaque bouton et sur chaque lien de désinscription.', 'Inscrivez-vous avec une autre adresse : le premier email arrive-t-il ?', 'Laissez un produit dans le panier et partez : le rappel arrive-t-il une heure après ?', 'Passez une commande test : le deuxième rappel est-il annulé ?', 'Désinscrivez-vous : tout est-il silencieux ?'] },
        { h: 'Un mois plus tard', x: ['Regardez pour chaque parcours : les commandes, les désinscriptions, les réponses reçues.', 'Changez une seule chose à la fois.'] }
      ] };
    }
    if (!f || !f.shopLink) left.push('[[SHOP_LINK]]: the address of your shop');
    if (!f || (!f.productLink && !f.shopLink)) left.push('[[PRODUCT_LINK]]: the address of the product page');
    if (links.hello('{name}', '').indexOf('[[') === 0) left.push('[[FIRST_NAME]]: your tool’s first-name tag. Set what it says when the name is missing', '[[UNSUBSCRIBE_LINK]]: your tool’s unsubscribe tag');
    left.push('[[BASKET_LINK]]: your tool’s “return to basket” tag', '[[STAY_ON_LIST_LINK]]: a simple page on your shop, for example “Thank you, you’re staying on the list”');
    if (links.address.indexOf('[[') === 0) left.push('[[SHOP_POSTAL_ADDRESS]]: your postal address');
    return { title: 'Setting up the emails for ' + shop, intro: 'Works with any tool that can send automatic emails. Tick as you go.', groups: [
      { h: 'Before you start', x: ['Your email tool is connected to your shop: it sees sign-ups, baskets and orders.', 'You send from an address you read. These emails invite people to reply.', 'Your sign-up form says what people will get, and no box is ticked in advance.'] },
      { h: 'Replace in the files', x: left },
      { h: 'Flow 1: Welcome', p: 'Starts when someone joins the list.', x: flow('welcome').concat(['Stop emails 2 and 3 as soon as an order comes in.']) },
      { h: 'Flow 2: Forgotten basket', p: 'Starts when someone on the list leaves the shop with a product in the basket.', x: flow('basket').concat(['Stop as soon as an order comes in.', 'Two reminders for one basket at most.']) },
      { h: 'Flow 3: Come back', p: 'Starts at every order.', x: flow('comeback').concat(['A new order stops this flow and starts the count again.', 'If nobody presses the button within 14 days of email 3, take the person off the list.']) },
      { h: 'Rules for all three flows', x: ['Write only to people who said yes.', 'Nothing between 21:00 and 8:00 on the shopper’s clock. What was due at night leaves at 8:00.', 'At most one of these emails in 24 hours. The basket reminder goes before welcome emails 2 and 3.', 'An unsubscribe stops everything at once.'] },
      { h: 'Test before you switch it on', x: ['Send all eight emails to yourself and read them on your phone, in light and in dark mode.', 'Press every button and every unsubscribe link.', 'Join the list with a second address: does the first email arrive?', 'Leave a product in the basket and go: does the reminder come an hour later?', 'Place a test order: is the second reminder cancelled?', 'Unsubscribe: does everything go quiet?'] },
      { h: 'A month later', x: ['Look at each flow: the orders, the unsubscribes, the replies.', 'Change one thing at a time.'] }
    ] };
  }
  function checklistText(c) {
    return c.title + '\r\n' + c.intro + '\r\n' + c.groups.map(function (g) { return '\r\n' + g.h + '\r\n' + (g.p ? g.p + '\r\n' : '') + g.x.map(function (s) { return '[ ] ' + s; }).join('\r\n') + '\r\n'; }).join('');
  }

  /* ---------- zip, without compression: small, and every computer can open it ---------- */
  var table = null;
  function crc(b) {
    var i, j, c;
    if (!table) { table = []; for (i = 0; i < 256; i++) { c = i; for (j = 0; j < 8; j++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; table[i] = c >>> 0; } }
    c = 0xFFFFFFFF; for (i = 0; i < b.length; i++) c = table[(c ^ b[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function zip(files, when) {
    var enc = new TextEncoder(), parts = [], dir = [], at = 0, d = when || new Date();
    var time = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, date = Math.max(0, d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate();
    function head(sig, len) { var v = new DataView(new ArrayBuffer(len)); v.setUint32(0, sig, true); return v; }
    files.forEach(function (f) {
      var name = enc.encode(f.name), data = enc.encode(f.text), c = crc(data);
      function common(v, o) { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x0800, true); v.setUint16(o + 4, 0, true); v.setUint16(o + 6, time, true); v.setUint16(o + 8, date, true); v.setUint32(o + 10, c, true); v.setUint32(o + 14, data.length, true); v.setUint32(o + 18, data.length, true); v.setUint16(o + 22, name.length, true); }
      var h = head(0x04034b50, 30); common(h, 4);
      var e = head(0x02014b50, 46); e.setUint16(4, 20, true); common(e, 6); e.setUint32(42, at, true);
      parts.push(new Uint8Array(h.buffer), name, data); dir.push(new Uint8Array(e.buffer), name);
      at += 30 + name.length + data.length;
    });
    var size = dir.reduce(function (n, x) { return n + x.length; }, 0), end = head(0x06054b50, 22);
    end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, at, true);
    return new Blob(parts.concat(dir, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
  }
  function save(name, data, type) {
    var b = data instanceof Blob ? data : new Blob([data], { type: type || 'text/plain;charset=utf-8' });
    var u = URL.createObjectURL(b), a = document.createElement('a');
    a.href = u; a.download = name; a.style.display = 'none'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }
  function everything(o, ui, edits, f) {
    var w = W[ui], out = [];
    E.ALL.forEach(function (k) {
      var m = SO.letters.compose(k, o, '', edits);
      out.push({ name: fileName(k, ui), text: SO.letters.toHTML(m, o, f) });
      out.push({ name: 'text/' + w.slug[k] + '.txt', text: '\ufeff' + SO.letters.toText(m, o, f).replace(/\n/g, '\r\n') });
    });
    out.push({ name: w.csv, text: csv(o, ui, edits) });
    out.push({ name: w.list, text: '\ufeff' + checklistText(checklist(o, ui, edits, f)) });
    return out;
  }
  SO.files = { W: W, fileName: fileName, rows: rows, csv: csv, checklist: checklist, checklistText: checklistText, zip: zip, save: save, everything: everything };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* words.js */
/* words.js: the words of the tool itself. English stands in app.html, French here.
   Below: the sentences that explain what the rules decided. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {}, E = SO.engine;
  // French for every data-t in app.html
  SO.fr = {
    title: 'SecondOrder : écrivez les emails automatiques de votre boutique',
    skip: 'Aller au contenu', sample: 'Données d’exemple', mine: 'Votre boutique', lang: 'English',
    s1: 'Boutique', s2: 'Emails', s3: 'Cliente', s4: 'Fichiers',
    h1: 'Écrivez les emails qui font revenir vos clients',
    in1: 'La boutique ci-dessous est inventée. Changez une ligne et les emails changent aussi. Ce que vous tapez reste dans ce navigateur.',
    from: 'Partir de', pots: 'une poterie', tea: 'un magasin de thé', gifts: 'une boutique de cadeaux', blank: 'une page blanche',
    g1: 'La boutique', g2: 'Un produit', g3: 'La voix',
    f_shop: 'Nom de la boutique', f_sell: 'Chez vous, on trouve…', h_sell: 'Finissez la phrase, avec l’article : « des tasses en grès ».',
    f_product: 'Un vrai produit', h_product: 'Avec son article : « la tasse du matin ».', f_price: 'Prix', f_cur: 'Monnaie',
    f_type: 'Quel genre d’achat ?', t_one: 'On le garde des années', t_runs: 'Ça se termine', t_gift: 'Souvent pour offrir',
    f_lasts: 'Combien de jours dure-t-il ?', h_lasts: 'L’email de retour part quelques jours avant la fin.',
    f_detail: 'La chose que vous en dites toujours', h_detail: 'Facultatif, mais c’est ce qui fait sonner le deuxième email juste.',
    f_delivery: 'Votre promesse de livraison', f_sign: 'Signé par', f_tone: 'Votre ton',
    n_warm: 'Chaleureux', n_plain: 'Direct', n_playful: 'Joueur',
    e_warm: 'Rien ne presse. La nuit porte conseil.', e_plain: 'Rien n’a été débité. Le bouton vous ramène là où vous en étiez.', e_playful: 'Allez voir dans le placard. Je patiente.',
    f_lang: 'Langue des emails', h_lang: 'Vos propres mots restent tels que vous les avez tapés. Réécrivez-les dans la nouvelle langue.',
    f_colour: 'La couleur de votre marque', f_disc: 'Offrez-vous une remise ?', d_no: 'Non', d_yes: 'Oui',
    h_disc: '« Non » est une bonne réponse. Si c’est oui, elle n’apparaît que dans le deuxième rappel de panier et le deuxième email de retour.',
    f_pct: 'Pour cent', f_code: 'Code',
    go2: 'Voir les huit emails', clear: 'Effacer mes données', cleared: 'Effacé. Voici de nouveau la boutique d’exemple.',
    h2: 'Vos huit emails', in2: 'Le timbre indique combien de temps l’email attend avant de partir. Touchez-en un pour le lire.',
    go3: 'Suivre une cliente',
    h3: 'Suivez', restart: 'Recommencer', whoLabel: 'Prénom de la cliente',
    a_join: 'S’inscrit à la liste', a_leave: 'S’en va', a_buy: 'Achète', a_away: 'Revient après 60 jours', a_unsub: 'Se désinscrit',
    wait: 'Ou laissez passer le temps', w_hour: '1 heure', w_eve: 'jusqu’à 22:15', w_day: '1 jour',
    inbox: 'Emails reçus', why: 'Ce qui s’est passé, et pourquoi', go4: 'Récupérer les fichiers',
    h4: 'Tout est à vous', in4: 'De vrais fichiers, faits avec les mots que vous avez saisis. À utiliser dans n’importe quel outil d’envoi.',
    zip: 'Tout télécharger (.zip)', zipnote: 'Huit emails HTML, leurs versions texte, le plan et la liste de contrôle.',
    linksH: 'Mettre vos liens dans les fichiers', linksP: 'Facultatif. Ce que vous laissez vide devient un repère comme [[SHOP_LINK]], facile à trouver et à remplacer.',
    l_shop: 'Adresse de la boutique', l_product: 'Page du produit', l_address: 'Adresse postale, en bas de chaque email', l_tool: 'Repères écrits pour', l_any: 'n’importe quel outil',
    csvB: 'Plan des emails (.csv)', listB: 'Liste de contrôle (.txt)', printB: 'Imprimer la liste',
    doneH: 'Ou nous nous occupons de tout', doneP: 'Nous écrivons les huit emails avec vous, nous les installons dans votre outil d’envoi et nous les testons. 600 US$ pour les trois premières boutiques, puis 900 US$. Tout vous appartient, comptes compris.',
    write: 'Nous écrire', copy: 'Copier l’adresse', copied: 'Adresse copiée', copyNo: 'Copie impossible ici. L’adresse est',
    foot: 'Les textes et les règles tournent dans cette page. Rien de ce que vous tapez n’est envoyé. Sans lien avec Mailchimp ni Klaviyo.',
    home: 'Page d’accueil', tourB: 'Voir la visite d’une minute',
    r_light: 'Clair', r_dark: 'Sombre', r_save: 'Télécharger', r_edit: 'Changer les mots', r_close: 'Fermer', r_done: 'Terminé', r_reset: 'Revenir au texte d’origine',
    r_subject: 'Objet', r_preview: 'Ligne d’aperçu', r_text: 'Texte', r_button: 'Bouton', r_marks: 'Gardez les repères comme [button] sur leur propre ligne : ils disent où vont ces éléments. Une ligne vide commence un paragraphe.',
    street: 'La rue. Faites défiler sur le côté pour regarder devant ou derrière.'
  };
  var NAME = { en: { w: 'Welcome ', b: 'Basket ', c: 'Come back ' }, fr: { w: 'Bienvenue ', b: 'Panier ', c: 'Retour ' } };
  function nb(s, ui) { return ui === 'fr' ? s.replace(/ ([?!:;»%€])/g, '\u00A0$1').replace(/« /g, '«\u00A0') : s; }
  function name(k, ui) { return NAME[ui][k.charAt(0)] + k.charAt(1); }
  function day(t) { return Math.floor(t / E.DAY) + 1; }
  function when(t, now, ui) { var h = SO.hm(t); return day(t) === day(now) ? (ui === 'fr' ? 'à ' : 'at ') + h : ui === 'fr' ? 'le jour ' + day(t) + ' à ' + h : 'on day ' + day(t) + ' at ' + h; }
  function join(a, ui) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (ui === 'fr' ? ' et ' : ' and ') + a[a.length - 1]; }
  function reason(r, n, ui) {
    var w = 'day ' + day(r.t) + ' at ' + SO.hm(r.t), f = 'le jour ' + day(r.t) + ' à ' + SO.hm(r.t);
    if (r.why === 'bought') return ui === 'fr' ? n + ' a acheté ' + f : n + ' bought on ' + w;
    return ui === 'fr' ? n + ' a quitté la liste ' + f : n + ' unsubscribed on ' + w;
  }
  /* Turns one line of the engine's log into a sentence, plus smaller sentences for what follows from it. */
  function tell(e, n, p, ui, subject) {
    var fr = ui === 'fr', main = '', subs = [], k = e.kind;
    if (k === 'join') main = fr ? n + ' s’inscrit à la liste. C’est un oui, alors le parcours de bienvenue commence.' : n + ' joins the list. That’s a yes to emails, so the welcome flow starts.';
    if (k === 'rejoin') main = fr ? n + ' s’inscrit de nouveau. C’est un nouveau oui, alors le parcours de bienvenue recommence.' : n + ' joins again. That’s a new yes, so the welcome flow starts again.';
    if (k === 'basket') main = fr ? n + ' met ' + p + ' dans le panier.' : n + ' puts ' + p + ' in the basket.';
    if (k === 'leave') main = e.what === 'bought' ? (fr ? n + ' s’en va, le sac à la main.' : n + ' leaves, bag in hand.') : e.what === 'empty' ? (fr ? n + ' s’en va, le panier vide. Il n’y a rien à rappeler.' : n + ' leaves with an empty basket. There’s nothing to remind anyone about.') : (fr ? n + ' s’en va et laisse ' + p + ' dans le panier.' : n + ' leaves ' + p + ' in the basket and goes.');
    if (k === 'buy') main = fr ? n + ' achète ' + p + '. Le reçu habituel de la boutique part comme toujours.' : n + ' buys ' + p + '. Your shop’s own receipt goes out as usual.';
    if (k === 'visit') main = e.how === 'email' ? (fr ? n + ' a appuyé sur le bouton de l’email et revient dans la boutique.' : n + ' pressed the button in the email and is back in the shop.') : e.how === 'long' ? (fr ? n + ' revient dans la boutique après 60 jours.' : n + ' comes back to the shop after 60 days.') : (fr ? n + ' est de retour dans la boutique.' : n + ' is back in the shop.');
    if (k === 'unsub') main = fr ? n + ' se désinscrit. Cette règle passe avant toutes les autres.' : n + ' unsubscribes. That beats every other rule.';
    if (k === 'stay') main = fr ? n + ' appuie sur le bouton et reste sur la liste.' : n + ' presses the button and stays on the list.';
    if (k === 'sent') {
      main = fr ? name(e.key, ui) + ' part à ' + SO.hm(e.t) + '.' : name(e.key, ui) + ' leaves at ' + SO.hm(e.t) + '.';
      subs.push(fr ? '« ' + subject(e.key) + ' »' : '“' + subject(e.key) + '”');
      if (e.waited.indexOf('quiet') >= 0) subs.push(fr ? 'Il a attendu la fin des heures calmes, de 21:00 à 8:00.' : 'It waited for the quiet hours to end, 21:00 to 8:00.');
      else if (e.waited.indexOf('gap') >= 0) subs.push(fr ? 'Il a attendu 24 heures après l’email précédent.' : 'It waited until 24 hours after the email before.');
    }
    if (k === 'shut') main = (fr ? name(e.key, ui) + ' ne part pas : ' : name(e.key, ui) + ' stays shut: ') + reason(e.reason, n, ui) + '.';
    var plans = [], moved = [];
    e.effects.forEach(function (f) {
      if (f.type === 'cancel') subs.push((fr ? (f.list.length > 1 ? 'Annulés : ' : 'Annulé : ') : 'Cancelled: ') + join(f.list.map(function (x) { return name(x.key, ui); }), ui) + '.');
      if (f.type === 'plan') { if (E.STEP[f.key] === 0) first(f); else plans.push(f); }
      if (f.type === 'move' && f.behind && f.behind.charAt(0) === 'b') moved.push(f);
      if (f.type === 'none') subs.push({ noconsent: fr ? n + ' n’est pas sur la liste, donc aucun email ne peut partir.' : n + ' isn’t on the list, so no email may go out.', unsub: fr ? n + ' a quitté la liste, donc aucun email ne peut partir.' : n + ' unsubscribed, so no email may go out.', done: fr ? 'Les deux rappels pour ce panier sont partis. Il n’y en aura pas de troisième.' : 'Both reminders for this basket have gone out. There won’t be a third.' }[f.why]);
    });
    function first(f) {
      var a = name(f.key, ui), q = f.why.indexOf('quiet') >= 0, g = f.why.indexOf('gap') >= 0;
      if (g) subs.push(fr ? a + ' attend et part ' + when(f.due, e.t, ui) + ' : un seul email par 24 heures.' : a + ' has to wait until ' + when(f.due, e.t, ui).replace(/^(at|on) /, '') + ': at most one email in 24 hours.');
      else if (q) subs.push(fr ? a + ' devait partir à ' + SO.hm(f.wanted) + ', en pleine nuit. Il attend 8:00.' : a + ' was due at ' + SO.hm(f.wanted) + ', in the quiet hours. It waits until 8:00.');
      else if (f.due <= e.t) { if (k !== 'join' && k !== 'rejoin') subs.push(''); }
      else subs.push(fr ? a + ' partira ' + when(f.due, e.t, ui) + '.' : a + ' will leave ' + when(f.due, e.t, ui) + '.');
    }
    if (plans.length && (k === 'join' || k === 'rejoin')) { var w = plans.filter(function (x) { return x.key.charAt(0) === 'w'; }); subs.push(fr ? 'Deux autres emails sont prévus, jour ' + join(w.map(function (x) { return day(x.due); }), ui) + '.' : 'Two more are planned, on day ' + join(w.map(function (x) { return day(x.due); }), ui) + '.'); }
    if (moved.length) subs.push(fr ? 'Le rappel de panier passe avant : ' + name(moved[0].key, ui) + ' attend le jour ' + day(moved[0].due) + '.' : 'The basket reminder goes first, so ' + name(moved[0].key, ui) + ' waits until day ' + day(moved[0].due) + '.');
    return { main: nb(main, ui), subs: subs.filter(Boolean).map(function (s) { return nb(s, ui); }) };
  }
  SO.say = { tell: tell, name: name, day: day, when: when, reason: reason, nb: nb };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* art.js */
/* art.js: the eight stamps, one per email, and the mark. Red: welcome. Navy: forgotten basket. Violet: come back.
   The value printed on a stamp is how long the email waits before it leaves. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};
  var N = '#16184d', T = '#dc321e', V = '#6a54bf', W = '#fff', L = '#d3c5f3', P = '#f0eafc', Y = '#ffd25e';
  var BG = { w: T, b: N, c: V };
  function lines(c) { var s = '', i; for (i = 0; i < 13; i++) s += '<path d="M0 ' + (3 + i * i * .3 + i * 2) + 'H64" stroke="' + c + '" stroke-width="' + Math.max(.4, 1.3 - i * .08) + '" opacity=".3"/>'; return s; }
  var draw = {
    // a door left open
    w1: '<path d="M14 66V20a18 14 0 0 1 36 0v46z" fill="' + W + '"/><path d="M19 66V22a13 10 0 0 1 26 0v44z" fill="' + Y + '"/><path d="M19 66V22q0-6 6-9v59z" fill="' + N + '"/><circle cx="22.7" cy="46" r="1.3" fill="' + W + '"/><path d="M6 66h52" stroke="' + W + '" stroke-width="2.4"/><path d="M25 66h20l7 7H18z" fill="' + Y + '" opacity=".75"/>',
    // a magnifying glass over a cup
    w2: '<path d="M14 40h26v17q0 8-8 8H22q-8 0-8-8z" fill="' + W + '"/><path d="M40 44q9 0 9 7t-9 7" fill="none" stroke="' + W + '" stroke-width="3.4"/><path d="M14 49h26" stroke="' + L + '" stroke-width="2"/><circle cx="36" cy="28" r="14" fill="' + P + '" stroke="' + N + '" stroke-width="3.6"/><path d="M46 38l10 11" stroke="' + N + '" stroke-width="5.4" stroke-linecap="round"/><path d="M29 24q3-6 9-5" fill="none" stroke="' + N + '" stroke-width="1.8" stroke-linecap="round"/><path d="M30 33h12M32 37.5h8" stroke="' + V + '" stroke-width="1.8" stroke-linecap="round"/>',
    // a signpost
    w3: '<path d="M30 14h4v56h-4z" fill="' + N + '"/><path d="M10 20h34l9 7.5-9 7.5H10z" fill="' + W + '"/><path d="M54 40H26l-7 6 7 6h28z" fill="' + L + '"/><path d="M16 27.5h22" stroke="' + N + '" stroke-width="3" stroke-linecap="round"/><path d="M30 46h18" stroke="' + N + '" stroke-width="2.2" stroke-linecap="round" opacity=".5"/><path d="M4 70q28-7 56 0" fill="none" stroke="' + W + '" stroke-width="2.4"/>',
    // a basket
    b1: '<path d="M18 38q0-24 14-24t14 24" fill="none" stroke="' + W + '" stroke-width="3"/><path d="M24 38V26h13v12z" fill="' + T + '"/><path d="M37 29q6 0 6 4t-6 4" fill="none" stroke="' + T + '" stroke-width="2.4"/><path d="M9 37h46l-5 30H14z" fill="' + W + '"/><path d="M12.5 45h39M13.8 53h36.4M15 61h34M20 37l3 30M32 37v30M44 37l-3 30" stroke="' + N + '" stroke-width="1.5"/><path d="M7 35h50v5H7z" fill="' + L + '"/>',
    // a van
    b2: '<path d="M6 30h33v29H6z" fill="' + W + '"/><path d="M39 37h10l9 11v11H39z" fill="' + T + '"/><path d="M43 41h5l5 7H43z" fill="' + L + '"/><circle cx="17" cy="60" r="6" fill="' + N + '" stroke="' + L + '" stroke-width="3"/><circle cx="46" cy="60" r="6" fill="' + N + '" stroke="' + L + '" stroke-width="3"/><path d="M12 37h17v11H12zM12 37l8.5 6.5L29 37" fill="none" stroke="' + N + '" stroke-width="1.6"/><path d="M2 68h60" stroke="' + W + '" stroke-width="1.8"/><path d="M1 38h-4M3 45h-6" stroke="' + W + '"/>',
    // a calendar with its pages turning
    c1: '<path d="M12 22h40v42H12z" fill="' + L + '"/><path d="M12 20h40v40q-14 0-20 6H12z" fill="' + W + '"/><path d="M52 60q-14 0-20 6 14 2 20-6z" fill="' + L + '"/><path d="M12 20h40v10H12z" fill="' + T + '"/><path d="M21 15v9M43 15v9" stroke="' + N + '" stroke-width="3" stroke-linecap="round"/><g fill="' + N + '"><path d="M18 35h5v5h-5zM26 35h5v5h-5zM34 35h5v5h-5zM42 35h5v5h-5zM18 43h5v5h-5zM26 43h5v5h-5zM34 43h5v5h-5zM18 51h5v5h-5z" opacity=".25"/><path d="M26 51h5v5h-5z"/></g>',
    // a question and a pencil
    c2: '<path d="M8 17h44q4 0 4 4v26q0 4-4 4H28L17 62V51H8q-4 0-4-4V21q0-4 4-4z" fill="' + W + '"/><path d="M24 29q0-7 7-7t7 6.5q0 4.5-7 7v3" fill="none" stroke="' + N + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="31" cy="44.5" r="2.6" fill="' + N + '"/><g transform="rotate(38 48 58)"><path d="M44 38h8v26h-8z" fill="' + T + '"/><path d="M44 64h8l-4 8z" fill="' + P + '"/><path d="M46.6 69.2h2.8L48 72z" fill="' + N + '"/><path d="M44 36h8v4h-8z" fill="' + N + '"/></g>',
    // a hand waving goodbye
    c3: '<path d="M24 73V60q-10-9-13-15-1-4 2.5-4 3 0 8.5 7V24q0-3.5 3-3.5t3 3.5v13V18q0-3.5 3.2-3.5T34.5 18v19-15q0-3.5 3-3.5t3 3.5v16-10q0-3.3 3-3.3t3 3.3v21q0 8-4 13v11z" fill="' + W + '"/><path d="M28 37v7M34.5 37v7M40.5 38v6" stroke="' + V + '" stroke-width="1.6" stroke-linecap="round"/><path d="M22 66h23v7H22z" fill="' + T + '"/><path d="M8 24q3-7 8-9M52 15q5 3 6 9M12 30q1-3 3-5M50 22q2 2 2 5" fill="none" stroke="' + L + '" stroke-width="2.2" stroke-linecap="round"/>'
  };
  var VAL = { en: { w1: '0 h', w2: '2 d', w3: '3 d', b1: '1 h', b2: '1 d', c2: '10 d', c3: '20 d', d: ' d' }, fr: { w1: '0 h', w2: '2 j', w3: '3 j', b1: '1 h', b2: '1 j', c2: '10 j', c3: '20 j', d: ' j' } };
  function art(k, ui, back) {
    var v = k === 'c1' ? (back || 60) + VAL[ui || 'en'].d : VAL[ui || 'en'][k];
    return '<svg viewBox="0 0 64 88" aria-hidden="true" focusable="false"><path d="M0 0h64v88H0z" fill="' + BG[k.charAt(0)] + '"/>' + lines(k.charAt(0) === 'b' ? '#b7a6ee' : N) + '<g transform="translate(0 -4)">' + draw[k] + '</g><text x="5" y="83.5" font-family="Bricolage Big,Arial Narrow,sans-serif" font-weight="800" font-size="15.5" fill="#fff">' + v + '</text></svg>';
  }
  // the stamp with its perforated edge
  SO.stamp = function (k, ui, back) { return '<span class="stampwrap"><span class="stamp perf">' + art(k, ui, back) + '</span></span>'; };
  function little(x, y, f, r) { var d = '', i; for (i = 0; i < 4; i++) d += '<circle cx="' + (3.6 + i * 4.6) + '" cy="0" r="1.35"/><circle cx="' + (3.6 + i * 4.6) + '" cy="23" r="1.35"/>'; for (i = 0; i < 5; i++) d += '<circle cx="0" cy="' + (2.3 + i * 4.6) + '" r="1.35"/><circle cx="21" cy="' + (2.3 + i * 4.6) + '" r="1.35"/>'; return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ' 10 11)"><path d="M0 0h21v23H0z" fill="' + f + '"/><g fill="#e4dbf7">' + d + '</g></g>'; }
  SO.mark = '<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false">' + little(1, 2.5, N, -9) + little(12, 9, T, 7) + '<g transform="rotate(7 22 20)"><path d="M16.5 23.5v-6.5h12v6.5zM16.5 17l6 4 6-4" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/></g></svg>';
})(typeof window !== 'undefined' ? window : globalThis);
;