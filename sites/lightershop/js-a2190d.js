/* common.js */
/* common.js: small helpers used on every page. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {};
  LS.esc = function (s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* The address is put together here so that robots do not collect it from the page. */
  function address() { return ['gleplingard' + 'quenette', ['gmail', 'com'].join('.')].join('@'); }
  LS.mailLink = function (subject, body) { return 'mailto:' + address() + '?subject=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body) : ''); };
  LS.copy = function (text, done) {
    function old() { var t = document.createElement('textarea'), ok = false; t.value = text; t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (e) { ok = false; } document.body.removeChild(t); done(ok); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, old); else old();
  };
  /* <div class="mail" data-subject="..."> gets one mail button and one copy button. LS.mailBody may add a text. */
  LS.contact = function (box) {
    box.innerHTML = '<a class="btn main" href="#contact">' + LS.esc(box.getAttribute('data-button') || 'Email Gabriel') + '</a><button class="btn" type="button">Copy address</button><output></output>';
    var a = box.querySelector('a'), out = box.querySelector('output');
    function set() { a.href = LS.mailLink(box.getAttribute('data-subject') || 'LighterShop', LS.mailBody && box.hasAttribute('data-list') ? LS.mailBody() : ''); }
    ['pointerdown', 'focus', 'click'].forEach(function (n) { a.addEventListener(n, set); });
    box.querySelector('button').addEventListener('click', function () { LS.copy(address(), function (ok) { out.textContent = (ok ? 'Copied: ' : 'Copy this address: ') + address(); }); });
  };
  LS.save = function (name, type, text) { /* a real file, made in the browser */
    var a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type: type }));
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  };
  document.addEventListener('DOMContentLoaded', function () { [].forEach.call(document.querySelectorAll('.mail'), LS.contact); });
})();
;
/* jobs.js */
/* jobs.js: the jobs apps do, and Shopify's own option where we are certain there is one.
   own: name of the Shopify option. ask: what to check before relying on it.
   short: the name on the box, where room is small. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {};
  LS.JOBS = [
    { id: 'reviews', name: 'Reviews' },
    { id: 'popups', name: 'Pop-ups' },
    { id: 'email', name: 'Email', own: 'Shopify Messaging', ask: 'the price for the number of emails you send' },
    { id: 'upsell', name: 'Upsell' },
    { id: 'builder', name: 'Page builder', short: 'Page builder' },
    { id: 'search', name: 'Search and filters', short: 'Search', own: 'Shopify Search & Discovery', ask: 'the filters your customers use' },
    { id: 'translate', name: 'Translation', own: 'Shopify Translate & Adapt', ask: 'the number of languages' },
    { id: 'currency', name: 'Currency' },
    { id: 'bundles', name: 'Bundles', own: 'Shopify Bundles', ask: 'the kinds of bundle you sell' },
    { id: 'chat', name: 'Chat', own: 'Shopify Inbox', ask: 'the way your team answers' },
    { id: 'forms', name: 'Forms', own: 'Shopify Forms', ask: 'the fields you ask for' },
    { id: 'stock', name: 'Back in stock', short: 'Restock' },
    { id: 'wishlist', name: 'Wishlist' },
    { id: 'loyalty', name: 'Loyalty' },
    { id: 'subs', name: 'Subscriptions', short: 'Subscribers', own: 'Shopify Subscriptions', ask: 'how your present subscribers would be moved' },
    { id: 'track', name: 'Tracking pages', short: 'Tracking' },
    { id: 'flow', name: 'Automation', own: 'Shopify Flow', ask: 'the steps you have set up now' },
    { id: 'record', name: 'Heat maps' },
    { id: 'cookies', name: 'Cookie banner', short: 'Cookies' },
    { id: 'social', name: 'Social feed' },
    { id: 'other', name: 'Something else', short: 'Other' }
  ];
  /* Kinds of code that are not on an app bill. They are listed, never called leftovers. */
  LS.KINDS = {
    measure: 'Counts visitors', ads: 'Advertising tag', pay: 'Way to pay', library: 'Code library', fonts: 'Fonts',
    video: 'Video', test: 'Page tests', unknown: 'Not known to this tool', shopify: 'Shopify itself', theme: 'Your theme', data: 'Block of data'
  };
  LS.jobName = function (id) {
    for (var i = 0; i < LS.JOBS.length; i++) if (LS.JOBS[i].id === id) return LS.JOBS[i].name;
    return LS.KINDS[id] || '';
  };
  LS.job = function (id) { return LS.JOBS.filter(function (j) { return j.id === id; })[0] || null; };
})();
;
/* hosts.js */
/* hosts.js: tools the finder knows by name.
   [ name, jobs, web addresses it loads from, words found in file names, words found in inline code ]
   An address also covers everything in front of it: "loox.io" covers "cdn.loox.io".
   The entries at the end are invented. They exist only for the sample page. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {};
  var T = [
    /* reviews */
    ['Judge.me', 'reviews', 'judge.me judgeme.com', 'judgeme judge-me', 'judgeme'],
    ['Loox', 'reviews', 'loox.io', 'loox', ''],
    ['Yotpo', 'reviews loyalty', 'yotpo.com', 'yotpo', ''],
    ['Stamped', 'reviews loyalty', 'stamped.io', 'stamped-io stampedio', 'stampedfn'],
    ['Okendo', 'reviews', 'okendo.io', 'okendo', ''],
    ['Junip', 'reviews', 'junip.co', 'junip', ''],
    ['Fera', 'reviews', 'fera.ai', '', ''],
    ['REVIEWS.io', 'reviews', 'reviews.io reviews.co.uk', 'reviewsio', ''],
    ['Trustpilot', 'reviews', 'trustpilot.com', 'trustpilot', ''],
    /* email and pop-ups */
    ['Klaviyo', 'email popups', 'klaviyo.com', 'klaviyo', '_learnq'],
    ['Omnisend', 'email popups', 'omnisend.com omnisnippet1.com', 'omnisend', ''],
    ['Mailchimp', 'email popups', 'chimpstatic.com list-manage.com mailchimp.com', 'mailchimp', 'mcjs'],
    ['Privy', 'popups email', 'privy.com', 'privy', ''],
    ['Justuno', 'popups', 'justuno.com', 'justuno', ''],
    ['OptinMonster', 'popups', 'optinmonster.com optmnstr.com omappapi.com', 'optinmonster', ''],
    ['Attentive', 'popups email', 'attn.tv attentivemobile.com', '', ''],
    ['Postscript', 'popups email', 'postscript.io', '', ''],
    ['Wisepops', 'popups', 'wisepops.com', 'wisepops', ''],
    ['Poptin', 'popups', 'popt.in poptin.com', 'poptin', ''],
    ['Fomo', 'popups', 'fomo.com', '', ''],
    /* page builders */
    ['PageFly', 'builder', 'pagefly.io', 'pagefly', ''],
    ['GemPages', 'builder', 'gempages.net gempages.com', 'gempages gem-page', ''],
    ['Shogun', 'builder', 'getshogun.com', 'shogun', ''],
    ['Replo', 'builder', 'replo.app', 'replo-', ''],
    ['EComposer', 'builder', 'ecomposer.io ecomposer.app', 'ecomposer', ''],
    /* upsell and bundles */
    ['Rebuy', 'upsell', 'rebuyengine.com', 'rebuy', ''],
    ['LimeSpot', 'upsell', 'limespot.com', 'limespot', ''],
    ['Zipify', 'upsell builder', 'zipify.com', 'zipify', ''],
    ['Bold', 'upsell subs bundles currency', 'boldapps.net boldcommerce.com', 'bold-common bold-upsell bold-currency', ''],
    ['Frequently Bought Together', 'upsell bundles', 'codeblackbelt.com', 'cbb-fbt', ''],
    /* search and filters */
    ['Searchanise', 'search', 'searchanise.com searchserverapi.com', 'searchanise', ''],
    ['Algolia', 'search', 'algolia.net algolianet.com algolia.com', 'algolia', 'algoliasearch'],
    ['Boost', 'search', 'boostcommerce.io boostcommerce.net', 'bc-sf-filter boost-pfs boost-sd', ''],
    ['Klevu', 'search', 'klevu.com ksearchnet.com', 'klevu', ''],
    ['Searchspring', 'search', 'searchspring.net searchspring.io', 'searchspring', ''],
    ['Findify', 'search', 'findify.io', 'findify', ''],
    /* translation and currency */
    ['Weglot', 'translate currency', 'weglot.com', 'weglot', ''],
    ['Langify', 'translate', 'langify-app.com', 'langify', ''],
    ['Transcy', 'translate currency', 'transcy.io', 'transcy', ''],
    ['LangShop', 'translate currency', 'langshop.app', 'langshop', ''],
    ['GTranslate', 'translate', 'gtranslate.net gtranslate.io', 'gtranslate', ''],
    /* chat */
    ['Tidio', 'chat', 'tidio.co tidiochat.com tidio.com', 'tidio', ''],
    ['tawk.to', 'chat', 'tawk.to', 'tawkto tawk-to', 'tawk_api'],
    ['Gorgias', 'chat', 'gorgias.chat gorgias.io gorgias.com', 'gorgias', ''],
    ['Zendesk', 'chat', 'zdassets.com zendesk.com zopim.com', 'zendesk', ''],
    ['Intercom', 'chat', 'intercom.io intercomcdn.com', '', 'intercomsettings'],
    ['Crisp', 'chat', 'crisp.chat', '', '$crisp'],
    ['LiveChat', 'chat', 'livechatinc.com', '', ''],
    ['Re:amaze', 'chat', 'reamaze.com', 'reamaze', ''],
    ['Olark', 'chat', 'olark.com', '', ''],
    ['HubSpot', 'email chat forms', 'hs-scripts.com hs-analytics.net hsforms.net hubspot.com', 'hubspot', '_hsq'],
    /* forms, wishlist, loyalty, stock, subscriptions, tracking pages */
    ['POWR', 'forms social', 'powr.io', 'powr-', ''],
    ['Typeform', 'forms', 'typeform.com', '', ''],
    ['Jotform', 'forms', 'jotform.com', '', ''],
    ['HulkApps', 'forms', 'hulkapps.com', 'hulkapps hulk-form', ''],
    ['Swym', 'wishlist', 'swymrelay.com', 'swym', ''],
    ['Growave', 'loyalty wishlist reviews', 'growave.io socialshopwave.com', 'growave socialshopwave ssw-', ''],
    ['Smile.io', 'loyalty', 'smile.io sweettooth.io', 'smile-io sweettooth', ''],
    ['LoyaltyLion', 'loyalty', 'loyaltylion.net loyaltylion.com', 'loyaltylion', ''],
    ['Back in Stock', 'stock', 'backinstock.org', 'back-in-stock backinstock', ''],
    ['Recharge', 'subs', 'rechargecdn.com rechargepayments.com rechargeapps.com', 'recharge-', ''],
    ['Seal Subscriptions', 'subs', 'sealsubscriptions.com', 'sealsubs', ''],
    ['Appstle', 'subs', 'appstle.com', 'appstle', ''],
    ['Skio', 'subs', 'skio.com', 'skio', ''],
    ['AfterShip', 'track', 'aftership.com', 'aftership', ''],
    ['17TRACK', 'track', '17track.net', '17track', ''],
    ['ParcelPanel', 'track', 'parcelpanel.com', 'parcelpanel', ''],
    /* heat maps, cookie banners, social feeds */
    ['Hotjar', 'record', 'hotjar.com hotjar.io', 'hotjar', '_hjsettings'],
    ['Microsoft Clarity', 'record', 'clarity.ms', '', ''],
    ['Lucky Orange', 'record', 'luckyorange.com luckyorange.net', 'luckyorange', '__lo_site_id'],
    ['Fullstory', 'record', 'fullstory.com', '', '_fs_org'],
    ['Mouseflow', 'record', 'mouseflow.com', '', '_mfq'],
    ['Crazy Egg', 'record', 'crazyegg.com', '', ''],
    ['Cookiebot', 'cookies', 'cookiebot.com', 'cookiebot', ''],
    ['OneTrust', 'cookies', 'cookielaw.org onetrust.com', 'onetrust', ''],
    ['Pandectes', 'cookies', 'pandectes.io', 'pandectes', ''],
    ['iubenda', 'cookies', 'iubenda.com', 'iubenda', ''],
    ['Elfsight', 'social', 'elfsight.com elfsightcdn.com', 'elfsight', ''],
    /* counting visitors, advertising, tests, ways to pay */
    ['Google Tag Manager', 'measure', '=googletagmanager.com/gtm.js =googletagmanager.com/ns.html', '', 'gtm.start'],
    ['Google tag', 'measure', 'googletagmanager.com', '', 'gtag('],
    ['Google Analytics, old version', 'measure', 'google-analytics.com', '', 'googleanalyticsobject _gaq'],
    ['Segment', 'measure', 'segment.com segment.io', '', ''],
    ['Triple Whale', 'measure', 'triplewhale.com config-security.com', 'triplewhale', ''],
    ['Elevar', 'measure', 'getelevar.com', 'elevar', ''],
    ['Meta pixel', 'ads', 'facebook.net', '', 'fbq('],
    ['TikTok pixel', 'ads', 'analytics.tiktok.com', '', 'ttq.load'],
    ['Pinterest tag', 'ads', 'pinimg.com ct.pinterest.com', '', 'pintrk('],
    ['Snap pixel', 'ads', 'sc-static.net', '', 'snaptr('],
    ['X pixel', 'ads', 'ads-twitter.com', '', 'twq('],
    ['Microsoft Advertising', 'ads', 'bat.bing.com', '', 'uetq'],
    ['LinkedIn tag', 'ads', 'licdn.com', '', '_linkedin_partner_id'],
    ['Google Ads', 'ads', 'googleadservices.com doubleclick.net googlesyndication.com', '', ''],
    ['Criteo', 'ads', 'criteo.com criteo.net', 'criteo', ''],
    ['Google Optimize', 'test', 'googleoptimize.com', '', ''],
    ['Optimizely', 'test', 'optimizely.com', '', ''],
    ['VWO', 'test', 'visualwebsiteoptimizer.com', '', '_vwo_code'],
    ['Klarna', 'pay', 'klarna.com klarnaservices.com klarnacdn.net', 'klarna', ''],
    ['Afterpay', 'pay', 'afterpay.com', 'afterpay', ''],
    ['Sezzle', 'pay', 'sezzle.com', 'sezzle', ''],
    ['Affirm', 'pay', 'affirm.com', '', ''],
    ['PayPal', 'pay', 'paypal.com paypalobjects.com', '', ''],
    /* libraries, fonts, video */
    ['jQuery', 'library', 'code.jquery.com', '', ''],
    ['Google Fonts', 'fonts', 'fonts.googleapis.com fonts.gstatic.com', '', ''],
    ['Adobe Fonts', 'fonts', 'typekit.net', '', ''],
    ['Font Awesome', 'fonts', 'fontawesome.com', 'font-awesome fontawesome', ''],
    ['Vimeo', 'video', 'vimeo.com vimeocdn.com', '', ''],
    ['YouTube', 'video', 'youtube.com youtube-nocookie.com ytimg.com', '', ''],
    /* invented, for the sample page only */
    ['Chat tool', 'chat', 'chat-app.example', '', '', 1],
    ['Pop-up tool', 'popups', 'popup-app.example', '', '', 1],
    ['Reviews tool', 'reviews', 'reviews-app.example', '', '', 1],
    ['Heat map', 'record', 'heatmap-app.example', '', '', 1],
    ['Counter', 'measure', 'counter-app.example', '', '', 1],
    ['Ad tag', 'ads', 'ad-tag.example', '', '', 1],
    ['Builder tool', 'builder', 'builder-app.example', '', '', 1]
  ];
  function words(s) { return s ? s.split(' ') : []; }
  LS.TOOLS = T.map(function (t) { return { name: t[0], jobs: words(t[1]), hosts: words(t[2]), files: words(t[3]), marks: words(t[4]), sample: !!t[5] }; });
  LS.knownTools = LS.TOOLS.filter(function (t) { return !t.sample; });

  /* web address (lower case, without https) to tool */
  LS.toolByAddress = function (host, path) {
    var full = host + path, i, k, h;
    for (i = 0; i < LS.TOOLS.length; i++) for (k = 0; k < LS.TOOLS[i].hosts.length; k++) {
      h = LS.TOOLS[i].hosts[k];
      if (h.charAt(0) === '=') { h = h.slice(1); if (full.indexOf(h) === 0 || full.indexOf('.' + h) > -1) return LS.TOOLS[i]; }
      else if (host === h || host.slice(-h.length - 1) === '.' + h) return LS.TOOLS[i];
    }
    return null;
  };
  /* file, snippet or app name to tool. The word must start a part of the name. */
  LS.toolByFile = function (name) {
    var n = '-' + name.toLowerCase().replace(/[_. ]/g, '-'), i, k;
    for (i = 0; i < LS.TOOLS.length; i++) for (k = 0; k < LS.TOOLS[i].files.length; k++) if (n.indexOf('-' + LS.TOOLS[i].files[k]) > -1) return LS.TOOLS[i];
    return null;
  };
  /* what the owner typed as the app name to tool */
  LS.toolByName = function (typed) {
    var n = LS.plain(typed), i, m;
    if (n.length < 3) return null;
    for (i = 0; i < LS.TOOLS.length; i++) { m = LS.plain(LS.TOOLS[i].name); if (n.indexOf(m) === 0 || (m.indexOf(n) === 0 && n.length > 4)) return LS.TOOLS[i]; }
    return null;
  };
  LS.plain = function (s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); };
})();
;
/* bill.js */
/* bill.js: money and the rules of the app bill. Nothing here touches the page.
   A row is { id, job, app, price (as typed), per: 'month' | 'year', unsure }. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {};
  LS.MONEY = { USD: 'US$', HKD: 'HK$', EUR: '€', GBP: '£', CAD: 'CA$', AUD: 'A$', SGD: 'S$' };
  LS.money = 'USD';

  /* "US$ 1,299.50", "29,90 €" and "1 299" all work. null = nothing typed, NaN = not a price. */
  LS.price = function (typed) {
    var s = String(typed === undefined || typed === null ? '' : typed).trim(), t, a, b, last;
    if (!s) return null;
    if (/-\s*\d/.test(s) || /\d\s*[a-z]*\s*[\/x*+]\s*\d/i.test(s)) return NaN;
    t = s.replace(/[\s\u00a0\u202f']/g, '').match(/\d[\d.,]*/g);
    if (!t || t.length > 1) return NaN;
    t = t[0].replace(/[.,]$/, ''); a = t.lastIndexOf('.'); b = t.lastIndexOf(','); last = Math.max(a, b);
    if (last > -1) {
      var sep = t.charAt(last), tail = t.length - last - 1, both = a > -1 && b > -1, once = t.indexOf(sep) === last;
      if (both ? once : once && tail !== 3) t = t.slice(0, last).replace(/[.,]/g, '') + '.' + t.slice(last + 1); else t = t.replace(/[.,]/g, '');
    }
    t = parseFloat(t);
    return t > 1000000 ? NaN : t;
  };
  LS.month = function (row) { var p = LS.price(row.price); return p > 0 ? (row.per === 'year' ? p / 12 : p) : 0; };
  LS.yearly = function (row) { var p = LS.price(row.price); return p > 0 ? (row.per === 'year' ? p : p * 12) : 0; };

  LS.cash = function (v) {
    var c = Math.round(v * 100), whole = c % 100 === 0, s = (c / 100).toFixed(whole ? 0 : 2).split('.');
    return LS.MONEY[LS.money] + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (s[1] ? '.' + s[1] : '');
  };
  LS.short = function (v) { /* for the dial */
    if (v >= 1e6) return Math.round(v / 1e5) / 10 + 'm'; if (v >= 10000) return Math.round(v / 1000) + 'k'; if (v >= 1000) return Math.round(v / 100) / 10 + 'k';
    return String(Math.round(v * 10) / 10);
  };
  /* 1 KB = 1,000 bytes */
  LS.kb = function (b) { return b === 0 ? '0 KB' : b < 1000 ? 'under 1 KB' : Math.round(b / 1000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' KB'; };

  /* Keep, merge or ask. Each row gets one answer, so no money is counted twice. */
  LS.verdicts = function (rows) {
    var V = { rows: {}, month: 0, year: 0, stake: 0, doubles: [], keep: [], merge: [], ask: [] }, by = {};
    rows.forEach(function (r) { V.month += LS.month(r); V.year += LS.yearly(r); if (r.job !== 'other') (by[r.job] = by[r.job] || []).push(r); });
    rows.forEach(function (r) {
      var job = LS.job(r.job) || {}, twins = by[r.job] || [], v = { kind: 'keep', why: '' }, top = twins.slice().sort(function (a, b) { return LS.month(b) - LS.month(a); })[0];
      if (twins.length > 1 && top !== r) { v.kind = 'merge'; v.why = twins.length + ' apps do this job. See whether one of them can do it all. The sum here is the cheaper one.'; }
      else if (r.unsure) { v.kind = 'ask'; v.why = 'You are not sure you still use it. Find out who does, and for what.' + (job.own ? ' Shopify also has its own option: ' + job.own + '.' : ''); }
      else if (job.own && LS.toolByName(r.app) === null && LS.plain(r.app).indexOf('shopify') === 0) { v.why = 'This is Shopify\u2019s own option.'; }
      else if (job.own) { v.kind = 'ask'; v.why = 'Shopify has its own option, ' + job.own + '. Check ' + job.ask + ', and check that it covers what you need on your plan.'; }
      else v.why = twins.length > 1 && LS.month(r) > 0 ? twins.length + ' apps do this job. This is the dearer one, so it is not counted in the sum to question.' : LS.month(r) > 0 ? 'One app, one job. Nothing here to question.' : LS.price(r.price) === 0 ? 'It is free, but it may still load code on your pages.' : 'Type what you pay for it.';
      V.rows[r.id] = v; V[v.kind].push(r);
      if (v.kind !== 'keep') V.stake += LS.yearly(r);
    });
    Object.keys(by).forEach(function (j) { if (by[j].length > 1) V.doubles.push(LS.jobName(j)); });
    return V;
  };
})();
;
/* reader.js */
/* reader.js: reads pasted page source or theme.liquid and lists what it finds.
   LS.read(text) walks through the code once, from top to bottom, tag by tag, and notes the line of
   everything. It never runs the code and never opens an address. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {};

  LS.bytes = function (s) { /* size in UTF-8, without building a copy */
    var n = 0, i, c;
    for (i = 0; i < s.length; i++) { c = s.charCodeAt(i); if (c < 128) n += 1; else if (c < 2048) n += 2; else if (c >= 0xd800 && c < 0xdc00 && i + 1 < s.length) { n += 4; i++; } else n += 3; }
    return n;
  };

  /* Attributes of one tag, starting after its name. Liquid inside quotes may hold quotes of its own. */
  function attributes(s, i) {
    var out = {}, n = s.length, name, v, q, e, a;
    while (i < n) {
      while (i < n && /[\s\/]/.test(s.charAt(i))) i++;
      if (i >= n || s.charAt(i) === '>') break;
      if (s.charAt(i) === '{' && /[{%]/.test(s.charAt(i + 1))) { e = s.indexOf(s.charAt(i + 1) === '{' ? '}}' : '%}', i); i = e < 0 ? n : e + 2; continue; }
      a = i; while (i < n && !/[\s=>\/]/.test(s.charAt(i))) i++;
      if (i === a) { i++; continue; }
      name = s.slice(a, i).toLowerCase(); v = '';
      while (i < n && /\s/.test(s.charAt(i))) i++;
      if (s.charAt(i) === '=') {
        i++; while (i < n && /\s/.test(s.charAt(i))) i++;
        q = s.charAt(i);
        if (q === '"' || q === "'") {
          a = ++i;
          while (i < n && s.charAt(i) !== q) {
            if (s.charAt(i) === '{' && /[{%]/.test(s.charAt(i + 1))) { e = s.indexOf(s.charAt(i + 1) === '{' ? '}}' : '%}', i); i = e < 0 ? n : e + 2; } else i++;
          }
          v = s.slice(a, i); i++;
        } else { a = i; while (i < n && !/[\s>]/.test(s.charAt(i))) i++; v = s.slice(a, i); }
      }
      if (!Object.prototype.hasOwnProperty.call(out, name)) out[name] = v;
    }
    out.end = Math.min(i + 1, n);
    return out;
  }

  function clean(u) { return u.replace(/&amp;/g, '&').replace(/\\\//g, '/').replace(/\\u0026/g, '&').trim(); }
  function split(u) { /* address to host and path; '' as host means the shop itself */
    var m = clean(u).match(/^(?:https?:)?\/\/([^\/?#:]+)[^\/?#]*([^?#]*)(\?[^#]*)?/i);
    if (m) return { host: m[1].toLowerCase(), path: m[2] || '/', query: m[3] || '', plain: /^http:/i.test(u.trim()) };
    m = clean(u).match(/^([^?#]*)(\?[^#]*)?/); return { host: '', path: m[1], query: m[2] || '', plain: false };
  }
  function base(host) { var p = host.split('.'), n = p.length; return n > 2 && /^(co|com|net|org|gov|edu)$/.test(p[n - 2]) && p[n - 1].length === 2 ? p.slice(-3).join('.') : p.slice(-2).join('.'); }
  function file(path) { return path.split('/').pop(); }
  function tidy(s, max) { s = s.replace(/\s+/g, ' ').trim(); return s.length > max ? s.slice(0, max - 1) + '\u2026' : s; }

  var DATA = /json|importmap|speculationrules|template|text\/x-|text\/html/i;

  LS.read = function (text) {
    text = String(text || '');
    var R = { size: LS.bytes(text), scripts: [], styles: [], images: [], preloads: [], comments: [], snippets: [], data: [], isLiquid: false, tags: 0, frames: [] };
    var starts = [0], i, n = text.length, m, k;
    for (i = text.indexOf('\n'); i > -1; i = text.indexOf('\n', i + 1)) starts.push(i + 1);
    R.lines = n ? starts.length : 0;
    function line(pos) { var a = 0, b = starts.length - 1, c; while (a < b) { c = (a + b + 1) >> 1; if (starts[c] <= pos) a = c; else b = c - 1; } return a + 1; }

    var own = '', app = null, head = false, sawHead = false;
    m = text.match(/Shopify\.shop\s*=\s*"([^"]+)"/); if (m) R.shop = m[1];
    m = text.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i); if (m) { m = m[0].match(/href=["']([^"']+)/i); if (m) own = split(m[1]).host.replace(/^www\./, ''); }

    /* Where does an address belong? */
    function place(u) {
      var named = /\{\{/.test(u) && u.match(/['"]([^'"]+)['"]/); /* {{ 'theme.js' | asset_url }} */
      var a = split(named ? named[1] : u), low = a.path.toLowerCase(), t, x, ext;
      if (app) { t = LS.toolByFile(app) || LS.toolByAddress(a.host, a.path); return { tool: t, name: t ? t.name : 'App: ' + app, app: true, a: a }; }
      if (/shopifysvc\.com$|(^|\.)shop\.app$|(^|\.)shopify\.com$/.test(a.host) || !a.host || a.host.replace(/^www\./, '') === own || /\.myshopify\.com$/.test(a.host)) {
        if (/\/extensions\//.test(low)) {
          ext = low.split('/extensions/')[1].split('/'); x = (/^[0-9a-f-]{20,}$/.test(ext[0]) ? ext[1] : ext[0]) || '';
          if (x === 'assets') x = file(low); x = x.replace(/-\d+$/, '').replace(/\.(js|css)$/, ''); t = LS.toolByFile(low.replace(/\//g, '-'));
          return { tool: t, name: t ? t.name : 'App: ' + (x || 'no name'), app: true, a: a };
        }
        if (/shopifycloud|trekkie|\/s\/javascripts|web-pixels|\/checkouts?\//.test(low) || /shopifysvc|shop\.app/.test(a.host)) return { shopify: true, name: 'Shopify itself', a: a };
        t = LS.toolByFile(file(low)); if (t) return { tool: t, name: t.name, a: a };
        if (/jquery/.test(file(low))) { t = LS.toolByAddress('code.jquery.com', '/'); return { tool: t, name: 'jQuery', a: a }; }
        return { theme: true, name: 'Your theme', a: a };
      }
      t = LS.toolByAddress(a.host, a.path);
      if (!t && /jquery/.test(low)) t = LS.toolByAddress('code.jquery.com', '/');
      if (!t) t = LS.toolByFile(file(low));
      return { tool: t, name: t ? t.name : base(a.host), unknown: !t, a: a };
    }
    /* Which tool does a piece of inline code talk about? The first one named wins. */
    function inside(code) {
      var low = code.toLowerCase().replace(/\\\//g, '/'), best = null, at = 1e12, re = /(?:https?:)?\/\/([a-z0-9.-]+\.[a-z0-9]+)(\/[^\s"'`<>)\\]*)?/g, f, t, p;
      while ((f = re.exec(low))) { t = LS.toolByAddress(f[1], f[2] || '/'); if (t) { best = t; at = f.index; break; } }
      LS.TOOLS.forEach(function (o) { o.marks.forEach(function (w) { p = low.indexOf(w); if (p > -1 && (p < at && !best)) { best = o; at = p; } }); });
      return best;
    }

    function addScript(pos, raw, o) { o.line = line(pos); o.raw = tidy(raw, 220); o.head = sawHead ? head : null; R.scripts.push(o); }

    var re = /<!--|<\/?[a-zA-Z][^\s>\/{]*|\{%-?\s*([a-z_]+)?|\{\{/g, tag, pos, end, at, body, close, low, p, s, t, low2;
    while ((m = re.exec(text))) {
      pos = m.index; s = m[0];
      if (s === '<!--') {
        end = text.indexOf('-->', pos + 4); if (end < 0) end = n;
        body = text.slice(pos + 4, end);
        k = body.match(/^\s*(BEGIN|END) app (block|snippet|embed)\b(?:[^:]*:\s*shopify:\/\/apps\/([^\/\s]+))?/);
        if (k) { if (k[1] === 'BEGIN' && k[3]) app = k[3]; else if (k[1] === 'END' && k[2] !== 'snippet') app = null; }
        else if (/<script\b|<link\b[^>]*stylesheet/i.test(body)) R.comments.push({ line: line(pos), raw: tidy('<!--' + body, 220), bytes: LS.bytes(body) });
        re.lastIndex = end + 3; continue;
      }
      if (s.charAt(0) === '{') {
        R.isLiquid = true;
        if (s === '{{') {
          end = text.indexOf('}}', pos); if (end < 0) end = n; body = text.slice(pos + 2, end);
          k = body.match(/['"]([^'"]+)['"]/);
          if (/\|\s*script_tag/.test(body)) { p = place(k ? k[1] : 'file.js'); addScript(pos, text.slice(pos, end + 2), { src: k ? k[1] : '', place: p, blocks: true }); }
          else if (/\|\s*stylesheet_tag/.test(body)) R.styles.push({ line: line(pos), raw: tidy(text.slice(pos, end + 2), 220), src: k ? k[1] : '', place: place(k ? k[1] : 'file.css') });
          re.lastIndex = end + 2; continue;
        }
        end = text.indexOf('%}', pos); if (end < 0) end = n;
        if (/^(comment|schema|doc)$/.test(m[1] || '')) {
          close = text.slice(end).search(new RegExp('\\{%-?\\s*end' + m[1])); close = close < 0 ? n : end + close; body = text.slice(end + 2, close);
          if (m[1] === 'comment' && /<script\b|script_tag/.test(body)) R.comments.push({ line: line(pos), raw: tidy(text.slice(pos, close), 220), bytes: LS.bytes(body) });
          re.lastIndex = close + 2; continue;
        }
        if (m[1] === 'render' || m[1] === 'include') { k = text.slice(pos, end).match(/['"]([^'"]+)['"]/); if (k) { t = LS.toolByFile(k[1]); if (t) R.snippets.push({ line: line(pos), raw: tidy(text.slice(pos, end + 2), 220), name: k[1], tool: t }); } }
        re.lastIndex = end + 2; continue;
      }
      tag = s.toLowerCase();
      if (tag === '<head') { head = true; sawHead = true; }
      if (tag === '</head' || tag === '<body') head = false;
      R.tags++;
      if (tag.charAt(1) === '/') continue;
      at = attributes(text, pos + s.length); end = at.end;
      if (tag === '<noscript' || tag === '<template' || tag === '<textarea' || tag === '<title') {
        close = text.slice(end).search(new RegExp('</' + tag.slice(1), 'i')); re.lastIndex = close < 0 ? end : end + close; continue;
      }
      if (tag === '<script' || tag === '<style') {
        low2 = tag === '<script' ? /<\/script/ig : /<\/style/ig; low2.lastIndex = end; k = low2.exec(text); close = k ? k.index : n;
        body = text.slice(end, close); re.lastIndex = close;
        if (tag === '<style') { R.styles.push({ line: line(pos), raw: tidy(text.slice(pos, end) + body, 220), bytes: LS.bytes(body), inline: true, place: /pagefly|gempage/i.test(text.slice(pos, end)) ? place('/' + (at.id || at['class'] || 'x')) : { theme: true, name: 'Your theme' } }); continue; }
        low = (at.type || '').toLowerCase();
        if (at.src !== undefined) {
          p = place(at.src);
          if (!DATA.test(low)) addScript(pos, text.slice(pos, end), { src: clean(at.src), place: p, module: low === 'module', later: at.async !== undefined || at.defer !== undefined || low === 'module' });
          continue;
        }
        if (!body.trim()) continue;
        k = LS.bytes(body);
        if (DATA.test(low)) { R.data.push({ line: line(pos), raw: tidy(text.slice(pos, end) + body, 220), bytes: k, place: app ? place('') : /^shopify-|web-pixels/.test(at.id || '') ? { shopify: true, name: 'Shopify itself' } : { theme: true, name: 'Your theme' } }); continue; }
        /* Shopify writes the files asked for by installed apps in one list, called urls */
        var list = /asyncLoad/.test(body) && body.match(/urls\s*=\s*(\[[^\]]*\])/);
        if (list) (list[1].match(/"((?:[^"\\]|\\.)*)"/g) || []).forEach(function (u) {
          u = clean(u.slice(1, -1)); var q = place(u); if (q.theme || q.shopify) return; q.app = true;
          addScript(pos + body.indexOf(list[0]) + end - pos, u, { src: u, place: q, later: true, list: true });
        });
        var shopify = list || /^shopify-|web-pixels|shop-js/.test(at.id || '') || /trekkie|monorail|ShopifyAnalytics/.test(body) || /Shopify\.(shop|locale|theme|routes|cdnHost)\s*=|PaymentButton|shopifycloud|window\.shopstore/.test(body);
        if (app) p = place(''); else if (shopify) p = { shopify: true, name: 'Shopify itself' };
        else { t = inside(body); p = t ? { tool: t, name: t.name } : { theme: true, name: 'Your theme' }; }
        addScript(pos, text.slice(pos, end) + body, { inline: true, bytes: k, place: p, code: body });
        continue;
      }
      re.lastIndex = end;
      if (tag === '<link') {
        low = ' ' + (at.rel || '').toLowerCase() + ' ';
        if (/ stylesheet /.test(low) && at.href) R.styles.push({ line: line(pos), raw: tidy(text.slice(pos, end), 220), src: clean(at.href), place: place(at.href), print: /print/.test(at.media || '') });
        else if (/ (preload|modulepreload) /.test(low)) R.preloads.push({ line: line(pos), raw: tidy(text.slice(pos, end), 220), href: clean(at.href || ''), as: (at.as || '').toLowerCase(), cross: at.crossorigin !== undefined, module: /modulepreload/.test(low), set: at.imagesrcset !== undefined, pos: pos, end: end });
      } else if (tag === '<img') {
        var css = at.style || '', src = at.src || at['data-src'] || '';
        var fixed = (at.width && at.height) || /aspect-ratio/.test(css) || (/(^|[;\s])width\s*:/.test(css) && /(^|[;\s])height\s*:\s*[\d.]/.test(css));
        var u2 = split(src), shopFile = /\/cdn\/shop\/|cdn\.shopify\.com\/s\/files\//.test(clean(src)) && /\.(jpe?g|png|webp|gif)$/i.test(u2.path);
        R.images.push({ line: line(pos), raw: tidy(text.slice(pos, end), 220), sized: !!fixed, dataBytes: /^data:/.test(src) ? src.length : 0,
          full: shopFile && at.srcset === undefined && at['data-srcset'] === undefined && !/[?&](width|height)=/.test(u2.query) && !/_(\d+x\d*|x\d+|pico|icon|thumb|small|compact|medium|large|grande)(_crop_\w+)?(@\dx)?\.\w+$/i.test(u2.path), src: clean(src) });
      } else if (tag === '<iframe' && at.src) { p = place(at.src); if (p.tool && p.tool.jobs[0] === 'video') R.frames.push({ line: line(pos), raw: tidy(text.slice(pos, end), 220), place: p }); }
    }
    R.text = text; R.sawHead = sawHead;
    R.empty = !(R.scripts.length || R.styles.length || R.images.length || R.data.length || R.snippets.length || R.preloads.length || R.comments.length) && R.tags < 3;
    R.address = /^\s*(view-source:)?https?:\/\/\S+\s*$/i.test(text);
    group(R);
    return R;
  };

  /* One group per tool. Blocks of data over 30 KB get a group of their own, because they weigh. */
  LS.BIG = 30000;
  function group(R) {
    var by = {}, list = [];
    function get(p, item) {
      var id = p.shopify ? 'shopify' : p.theme ? 'theme' : LS.plain(p.name), g = by[id];
      if (!g) { g = by[id] = { id: id, name: p.name, tool: p.tool || null, kind: p.shopify ? 'shopify' : p.theme ? 'theme' : p.tool ? p.tool.jobs[0] : p.app ? 'app' : 'unknown', scripts: 0, styles: 0, bytes: 0, items: [], app: false, written: false }; list.push(g); }
      if (p.app) g.app = true; else g.written = true;
      if (item) g.items.push(item);
      return g;
    }
    function heavy(o) { return o.bytes > LS.BIG && (!o.place.tool && !o.place.app && !o.place.shopify); }
    function block(o, script) { var g = { id: 'line' + o.line, name: 'Data block', line: o.line, tool: null, kind: 'data', scripts: script ? 1 : 0, styles: 0, bytes: o.bytes, items: [o], app: false, written: true }; list.push(g); }
    R.scripts.forEach(function (o) { if (heavy(o)) { block(o, true); return; } var g = get(o.place, o); g.scripts++; g.bytes += o.bytes || 0; });
    R.data.forEach(function (o) { if (heavy(o)) { block(o, false); return; } get(o.place, o).bytes += o.bytes; });
    R.styles.forEach(function (o) { var g = get(o.place, o); if (!o.inline) g.styles++; g.bytes += o.bytes || 0; });
    R.snippets.forEach(function (o) { get({ tool: o.tool, name: o.tool.name }, o); });
    R.frames.forEach(function (o) { get(o.place, o); });
    list.forEach(function (g) { g.items.sort(function (a, b) { return a.line - b.line; }); });
    R.groups = list.sort(function (a, b) { return (a.id === 'shopify' || a.id === 'theme' ? 1 : 0) - (b.id === 'shopify' || b.id === 'theme' ? 1 : 0) || b.scripts - a.scripts || b.bytes - a.bytes; });
    R.total = { scripts: 0, styles: 0, bytes: 0, images: R.images.length };
    list.forEach(function (g) { R.total.scripts += g.scripts; R.total.styles += g.styles; R.total.bytes += g.bytes; });
  }
  LS.splitAddress = split;
})();
;
/* findings.js */
/* findings.js: fixed rules that turn what was read into plain sentences.
   LS.findings(R, rows): R comes from LS.read, rows is the app bill.
   sure: 3 = it is written in the code, 2 = likely, 1 = worth asking. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {};
  LS.SURE = { 3: 'Sure: it is written in the code', 2: 'Likely: check it in your Shopify admin', 1: 'Worth asking' };
  function many(n, one, more) { return n + ' ' + (n === 1 ? one : more || one + 's'); }
  LS.many = many;
  function low(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  /* Which rows of the bill pay for which tool on the page? */
  LS.match = function (R, rows) {
    var free = rows.slice(), out = {}, groups = R.groups.filter(function (g) { return g.kind !== 'shopify' && g.kind !== 'theme' && g.kind !== 'data'; });
    function take(g, row) { out[g.id] = row.id; free = free.filter(function (r) { return r !== row; }); }
    /* first by the name typed, then by the job */
    groups.forEach(function (g) {
      free.some(function (r) { var t = LS.toolByName(r.app), a = LS.plain(r.app), b = LS.plain(g.name.replace(/^App: /, '')); if ((t && t === g.tool) || (a.length > 2 && b.length > 2 && (a.indexOf(b) === 0 || b.indexOf(a) === 0))) { take(g, r); return true; } return false; });
    });
    groups.forEach(function (g) {
      if (out[g.id] || !g.tool) return;
      free.some(function (r) { if (g.tool.jobs.indexOf(r.job) > -1 && !LS.toolByName(r.app)) { take(g, r); return true; } return false; });
    });
    return out;
  };

  LS.findings = function (R, rows) {
    var F = [], pays = LS.match(R, rows), billJobs = {}, OUT = { measure: 1, ads: 1, pay: 1, library: 1, fonts: 1, video: 1, test: 1 };
    rows.forEach(function (r) { billJobs[r.job] = true; });
    function add(kind, sure, title, text, lines, group) { F.push({ kind: kind, sure: sure, title: title, text: text, lines: lines, group: group || null }); }

    /* 1. on the page, not on the bill */
    if (rows.length) R.groups.forEach(function (g) {
      if (pays[g.id] || g.kind === 'shopify' || g.kind === 'theme' || g.kind === 'data' || g.kind === 'unknown' || OUT[g.kind]) return;
      var job = g.tool ? LS.jobName(g.tool.jobs[0]) : '', twice = g.tool && g.tool.jobs.some(function (j) { return billJobs[j]; }), what = g.tool ? (job ? ' (' + low(job) + ')' : '') : '';
      if (g.app && !g.written) add('left', 1, g.name + ' is on your page but not on your bill', 'An installed app puts this code here' + what + '. The app may be free, or it may be one you forgot. Look for it in your list of apps.', g.items, g.id);
      else if (twice) add('left', 1, g.name + ' does a job another app on your bill already does', 'Your page loads it' + what + ', and your bill has a different app for that job. One of the two may be left over.', g.items, g.id);
      else add('left', 2, g.name + ' is on your page but not on your bill', 'This code' + what + ' is written into the page itself. When an app is removed, code that was added to the theme can stay behind. If you no longer use this tool, the code can go.', g.items, g.id);
    });

    /* 2. the same file twice */
    var seen = {};
    R.scripts.concat(R.styles).forEach(function (o) {
      if (!o.src || o.inline) return;
      var a = LS.splitAddress(o.src), id = (a.query.match(/[?&](id|key|shop_id|sdkid|company_id|hsid)=([^&]+)/) || [])[2] || '', k = a.host + a.path + '|' + id;
      if (/^\{|\{\{/.test(o.src)) k = o.src.replace(/\s+/g, '');
      (seen[k] = seen[k] || []).push(o);
    });
    Object.keys(seen).forEach(function (k) { var l = seen[k]; if (l.length > 1) add('twice', 3, 'The same file is asked for ' + (l.length === 2 ? 'twice' : l.length + ' times'), (l[0].place.name === 'Your theme' ? 'A file of your theme' : l[0].place.name) + ' appears on ' + many(l.length, 'line') + ' of this page. Once should be enough.', l); });
    /* the same visitor counter started twice with one id */
    [[/fbq\(\s*['"]init['"]\s*,\s*['"](\d+)/g, 'Meta pixel'], [/gtag\(\s*['"]config['"]\s*,\s*['"]([\w-]+)/g, 'Google tag'], [/ttq\.load\(\s*['"](\w+)/g, 'TikTok pixel']].forEach(function (r) {
      var ids = {};
      R.scripts.forEach(function (o) { var m, x = new RegExp(r[0].source, 'g'); if (!o.code || o.place.shopify) return; while ((m = x.exec(o.code))) (ids[m[1]] = ids[m[1]] || []).push(o); });
      Object.keys(ids).forEach(function (id) { var l = ids[id].filter(function (o, i, a) { return a.indexOf(o) === i; }); if (l.length > 1) add('twice', 3, r[1] + ' starts ' + (l.length === 2 ? 'twice' : l.length + ' times') + ' with the same number', 'The number ' + id + ' is set up in ' + many(l.length, 'place') + '. Visits or sales may be counted more than once.', l); });
    });

    /* 3. scripts in the head that make the page wait */
    var wait = R.scripts.filter(function (o) { return !o.inline && !o.list && (o.head || (o.blocks && o.head !== false)) && !o.later && !o.place.shopify; });
    if (wait.length) add('wait', 3, many(wait.length, 'script') + (wait.length === 1 ? ' makes' : ' make') + ' the page wait', 'They sit at the top of the page without the words "async" or "defer". The browser stops and loads each one before it draws the shop. Some must stay like this, so test after each change.', wait);

    /* 4. pictures */
    var bare = R.images.filter(function (o) { return !o.sized; });
    if (bare.length) add('image', 3, many(bare.length, 'picture') + ' of ' + R.images.length + (bare.length === 1 ? ' has' : ' have') + ' no width and height', 'The browser cannot keep a space for them, so the page can jump while they load. Your theme may set the size in another file.', bare);
    var full = R.images.filter(function (o) { return o.full; });
    if (full.length) add('image', 2, many(full.length, 'picture') + (full.length === 1 ? ' is' : ' are') + ' loaded at full size', 'The address does not ask for a smaller copy, so a phone gets the picture as it was uploaded. If you uploaded large photos, these are heavy.', full);

    /* 5. big blocks */
    R.scripts.concat(R.data, R.styles).filter(function (o) { return o.bytes > LS.BIG; }).sort(function (a, b) { return b.bytes - a.bytes; }).forEach(function (o) {
      add('big', 3, LS.kb(o.bytes) + ' of code written straight into the page', 'It is downloaded again with every page that contains it' + (o.place.shopify ? '. Shopify writes this block, so leave it.' : o.place.tool ? '. It belongs to ' + o.place.name + '.' : '. Ask what it is for and whether every page needs it.'), [o], o.place.tool ? LS.plain(o.place.name) : o.place.theme ? 'line' + o.line : null);
    });
    var pics = R.images.filter(function (o) { return o.dataBytes > 10000; });
    if (pics.length) add('big', 3, many(pics.length, 'picture') + ' written into the code as text', 'A picture stored this way cannot be kept by the browser for the next page.', pics);

    /* 6. visitor counters and advertising tags */
    var tags = R.groups.filter(function (g) { return g.kind === 'measure' || g.kind === 'ads' || g.kind === 'record'; });
    if (tags.length > 2) add('count', 1, tags.length + ' tools count or record your visitors', tags.map(function (g) { return g.name; }).join(', ') + '. Ask who still reads each one.', tags.map(function (g) { return g.items[0]; }));
    var ua = R.scripts.filter(function (o) { return !o.place.shopify && (/google-analytics\.com\/(analytics|ga)\.js/.test((o.src || '') + (o.code || '')) || /['"]UA-\d{4,}-\d+['"]/.test(o.code || '') || /[?&]id=UA-/.test(o.src || '')); });
    if (ua.length) add('dead', 3, 'An old Google Analytics number is still here', 'Numbers that begin with "UA-" belong to a version that Google closed. It stopped taking in new visits in 2023.', ua);
    var opt = R.groups.filter(function (g) { return g.name === 'Google Optimize'; })[0];
    if (opt) add('dead', 3, 'Google Optimize is still loaded', 'Google closed this product in 2023, so this code no longer does its job.', opt.items, opt.id);

    /* 7. jQuery */
    var jq = [];
    R.scripts.forEach(function (o) {
      if (!o.src) return; var a = LS.splitAddress(o.src), f = a.path.split('/').pop().toLowerCase(), m = (a.path.match(/jquery[\/@-]v?(\d+(?:\.\d+)*)/i) || [])[1];
      if (/^jquery([.-]?v?\d[\d.]*)?(\.slim)?(\.min)?\.js$/.test(f) || (/^jquery/.test(f) && m && /^jquery-\d/.test(f))) { o.jq = m || ''; jq.push(o); }
    });
    if (jq.length > 1) add('jquery', 3, jq.length + ' copies of jQuery are loaded', 'jQuery is a code library. One copy can serve the whole page' + (jq.some(function (o) { return o.jq; }) ? '. Versions seen: ' + jq.map(function (o) { return o.jq || 'not written'; }).join(', ') : '') + '. Some apps need an older copy, so test before one goes.', jq, 'jquery');
    var old = jq.filter(function (o) { return o.jq && parseInt(o.jq, 10) < 3; });
    if (old.length && jq.length < 2) add('jquery', 3, 'An old jQuery is loaded: version ' + old[0].jq, 'Version 3 came out in 2016. Old parts of a theme may still need this one, so ask before it goes.', old, 'jquery');

    /* 8. preload */
    var noAs = R.preloads.filter(function (o) { return !o.as && !o.module; });
    if (noAs.length) add('preload', 3, many(noAs.length, 'preload line') + ' without "as"', '"Preload" asks the browser to fetch a file early. Without the word "as" the browser does not know what the file is and ignores the line.', noAs);
    var font = R.preloads.filter(function (o) { return o.as === 'font' && !o.cross; });
    if (font.length) add('preload', 3, many(font.length, 'font') + ' may be downloaded twice', 'A font that is preloaded needs the word "crossorigin". Without it the browser fetches the file early, then fetches it again.', font);
    var pre = {}, dup = [], lost = [];
    R.preloads.forEach(function (o) {
      if (!o.href || /\{[{%]/.test(o.href)) return;
      if (pre[o.href]) dup.push(o); pre[o.href] = true;
      if ((o.as === 'script' || o.as === 'style') && R.text) {
        var f = o.href.split(/[?#]/)[0].replace(/^(https?:)?\/\/[^\/]+/, ''), around = R.text.slice(0, o.pos) + R.text.slice(o.end); if (f.length > 3 && around.indexOf(f) < 0 && around.replace(/\\\//g, '/').indexOf(f) < 0) lost.push(o);
      }
    });
    if (dup.length) add('preload', 3, many(dup.length, 'preload line') + ' written twice', 'The same file is announced more than once.', dup);
    if (lost.length) add('preload', 1, many(lost.length, 'file') + ' fetched early, then not used here', 'The page asks for the file early, but we do not see it used in the code you pasted. Another script may still call it.', lost);

    /* 9. the rest */
    if (R.comments.length) add('note', 3, many(R.comments.length, 'piece') + ' of old code switched off but still in the page', 'Someone turned this code into a note instead of deleting it. It does nothing, but it is sent to every visitor or kept in your theme.', R.comments);
    var plain = R.scripts.filter(function (o) { return o.src && /^http:\/\//i.test(o.src); });
    if (plain.length) add('dead', 3, many(plain.length, 'script') + ' that browsers refuse to load', 'The address begins with "http" and your shop with "https", so the browser blocks it.', plain);
    var who = R.groups.filter(function (g) { return g.kind === 'unknown'; });
    if (who.length) add('who', 1, many(who.length, 'web address', 'web addresses') + ' this tool does not know', who.map(function (g) { return g.name; }).join(', ') + '. Ask the person who built your shop.', who.map(function (g) { return g.items[0]; }));

    var order = { left: 0, dead: 1, twice: 2, jquery: 3, wait: 4, big: 5, image: 6, preload: 7, count: 8, note: 9, who: 10 };
    F.forEach(function (f, i) { f.n = i; f.count = f.lines.length; });
    return F.sort(function (a, b) { return order[a.kind] - order[b.kind] || b.sure - a.sure || a.n - b.n; });
  };
})();
;
/* samples.js */
/* samples.js: two invented shops. Every address in them ends in .example or belongs to no one. */
(function () {
  'use strict';
  var LS = window.LS = window.LS || {};
  function two(n) { return n < 10 ? '0' + n : String(n); }
  function at(name) { return ['https:', '', 'cdn.' + name + '.example', ''].join('/'); } /* an invented address, shown as text and never opened */
  function shopify(list) {
    return ['<script id="shopify-features" type="application/json">{"betas":["rich-media-storefront-analytics"]}</' + 'script>',
      '<script>var Shopify = Shopify || {}; Shopify.shop = "sample-shop.myshopify.com"; Shopify.locale = "en"; Shopify.theme = {"name":"Sample theme","id":1};</' + 'script>',
      list ? '<script>(function() { function asyncLoad() { var urls = [' + list + ']; for (var i = 0; i < urls.length; i++) { var s = document.createElement("script"); s.async = true; s.src = urls[i]; } } window.addEventListener("load", asyncLoad); })();</' + 'script>' : ''].filter(Boolean);
  }
  function products() { /* a long list a removed quick-view feature left in the page */
    var a = [], i, names = ['mug', 'bowl', 'plate', 'vase', 'jug', 'tray'], glaze = ['sand', 'sea green', 'white', 'slate'];
    for (i = 1; i <= 230; i++) a.push('    { "id": ' + (1000 + i) + ', "title": "Sample ' + names[i % 6] + ' ' + two(i) + '", "glaze": "' + glaze[i % 4] + '", "price": ' + (1200 + i * 35) + ', "available": ' + (i % 7 !== 0) + ', "tags": [ "table", "gift", "' + names[(i + 2) % 6] + '" ], "note": "Sample data, not a real product" }');
    return a.join(',\n');
  }
  LS.samplePage = function () {
    var L = ['<!doctype html>', '<html lang="en">', '<head>', '  <meta charset="utf-8">', '  <title>Sample shop: pots and plates (invented)</title>',
      '  <link rel="canonical" href="' + 'https:' + '//sample-shop.example/">',
      '  <link rel="preload" href="/cdn/shop/t/4/assets/theme.css">',
      '  <link rel="preload" as="font" href="/cdn/shop/t/4/assets/heading.woff2">',
      '  <link rel="stylesheet" href="/cdn/shop/t/4/assets/theme.css">',
      '  <link rel="stylesheet" href="/cdn/shop/t/4/assets/quick-view.css">',
      '  <script src="/cdn/shop/t/4/assets/jquery-1.11.0.min.js"></' + 'script>',
      '  <script src="/cdn/shop/t/4/assets/jquery-3.6.0.min.js"></' + 'script>',
      '  <script src="/cdn/shop/t/4/assets/slider.js"></' + 'script>',
      '  <script src="' + at('popup-app') + 'start.js"></' + 'script>',
      '  <script src="' + at('counter-app') + 'count.js" async></' + 'script>',
      '  <script>window.counterApp = window.counterApp || []; counterApp.push({ shop: "sample" }); /* cdn: https://cdn.counter-app.example */</' + 'script>',
      '  <script src="' + at('ad-tag') + 'tag.js" async></' + 'script>'];
    L = L.concat(shopify('"https:\\/\\/cdn.reviews-app.example\\/widget.js?shop=sample-shop.myshopify.com"').map(function (s) { return '  ' + s; }));
    L.push('  <!-- old countdown, summer sale', '  <script src="/cdn/shop/t/4/assets/countdown.js"></' + 'script>', '  -->', '</head>', '<body>',
      '  <!-- chat, added by hand -->', '  <script src="' + at('chat-app') + 'bubble.js" async></' + 'script>',
      '  <header>', '    <img src="/cdn/shop/files/logo.png?v=1&width=240" width="120" height="40" alt="Sample shop">', '  </header>',
      '  <!-- BEGIN app block: shopify://apps/sample-page-builder/blocks/embed/0000 -->', '  <script src="' + at('builder-app') + 'page.js" defer></' + 'script>', '  <link rel="stylesheet" href="' + at('builder-app') + 'page.css">', '  <!-- END app block -->',
      '  <main>');
    ['front', 'table', 'kiln'].forEach(function (n) { L.push('    <img src="/cdn/shop/files/' + n + '.jpg?v=1" alt="Sample photo">'); });
    for (var i = 1; i <= 12; i++) L.push('    <a href="/products/sample-' + two(i) + '"><img src="/cdn/shop/files/sample-' + two(i) + '.jpg?v=1&width=600" ' + (i > 4 ? 'width="600" height="600" ' : '') + 'loading="lazy" alt="Sample product ' + i + '"></a>');
    L.push('  </main>', '  <script>', '  var quickViewProducts = [', products(), '  ];', '  </' + 'script>',
      '  <script src="' + at('heatmap-app') + 'record.js" async></' + 'script>',
      '  <script src="' + at('chat-app') + 'bubble.js" async></' + 'script>',
      '  <script src="/cdn/shop/t/4/assets/theme.js" defer></' + 'script>', '</body>', '</html>');
    return L.join('\n');
  };
  LS.cleanPage = function () {
    var L = ['<!doctype html>', '<html lang="en">', '<head>', '  <meta charset="utf-8">', '  <title>Tidy sample shop (invented)</title>', '  <link rel="canonical" href="' + 'https:' + '//tidy-shop.example/">',
      '  <link rel="preload" as="font" href="/cdn/shop/t/2/assets/heading.woff2" crossorigin>', '  <link rel="stylesheet" href="/cdn/shop/t/2/assets/theme.css">', '  <script src="/cdn/shop/t/2/assets/theme.js" defer></' + 'script>'];
    L = L.concat(shopify('"https:\\/\\/cdn.reviews-app.example\\/widget.js?shop=tidy-shop.myshopify.com"').map(function (s) { return '  ' + s; }), ['</head>', '<body>', '  <main>']);
    for (var i = 1; i <= 8; i++) L.push('    <img src="/cdn/shop/files/sample-' + two(i) + '.jpg?v=1&width=600" width="600" height="600" loading="lazy" alt="Sample product ' + i + '">');
    return L.concat(['  </main>', '</body>', '</html>']).join('\n');
  };
  LS.sampleBill = function () {
    return [['reviews', '15'], ['popups', '29'], ['popups', '19'], ['builder', '39'], ['search', '19'], ['translate', '24'], ['email', '45'], ['upsell', '20']]
      .map(function (r, i) { return { id: 's' + i, job: r[0], app: '', price: r[1], per: 'month', unsure: false }; });
  };
  LS.cleanBill = function () { return [['reviews', '15'], ['upsell', '20']].map(function (r, i) { return { id: 'c' + i, job: r[0], app: '', price: r[1], per: 'month', unsure: false }; }); };
})();
;