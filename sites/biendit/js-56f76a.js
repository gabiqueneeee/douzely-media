/* samples.js */
/* BienDit, the four sample products. All brands, products and facts are invented.
   bad: a listing the way a machine writes it. good: the same facts, rewritten by hand.
   why: notes on the rewriting. at = words of the good version the note belongs to. */
(function (root) {
  var BD = root.BD = root.BD || {};
  /* fine French spacing for the rewritten versions: narrow space before ; ! ? and wide before : */
  function fr(s) { return s.replace(/ ([;!?])/g, '\u00A0$1').replace(/ :/g, '\u00A0:').replace(/« /g, '«\u00A0').replace(/ »/g, '\u00A0»').replace(/(\d) (?=\d{3}|[%€×°]|(?:mm|cm|m|g|ml|h|min|dB|Pa|mAh|lumens)\b)/g, '$1\u00A0').replace(/× /g, '×\u00A0'); }
  BD.samples = [
    {
      id: 'robot', name: { en: 'Robot vacuum', zh: '扫地机器人', fr: 'Robot aspirateur' },
      bad: 'Aspirateur Robot Intelligent Kivuno R8, Robot De Balayage Et Vadrouille 3 En 1, Aspirateur De Haute Qualité Pour Cheveux D\'animaux Et Étage En Bois\n\n' +
        '【Forte Aspiration】Il adopte un moteur sans balais, l\'aspiration est jusqu\'à 4,000Pa. Il peut efficacement nettoyer les cheveux d\'animaux, la poussière et les miettes.\n\n' +
        '【Navigation Intelligente】Vous pouvez contrôler le robot avec l\'APP. Vous pouvez choisir les pièces et tu peux aussi utiliser la voix. Vous pouvez installer le réservoir d\'eau pour la vadrouille.\n\n' +
        '【Longue Durée De Vie】Batterie 5200mAh, temps de travail: 2.5 heures. Quand la batterie est faible, le robot retourne à la base, puis continue le travail!\n\n' +
        'Spécification:\nTaille: 32*32*8.5cm\nBruit faible: 55dB\nPrise: US/EU\nLe paquet comprend: 1 pcs robot, 1 pcs base, 2 pcs brosse latérale, 1 pcs manuel\n\n' +
        'Veuillez noter que la couleur peut être différente à cause du moniteur. S\'il vous plaît contacter notre service, nous répondrons dans les 24 heures.',
      good: 'Robot aspirateur et laveur Kivuno R8\n\n' +
        'Il aspire, il lave, et il rentre se charger tout seul.\n\n' +
        'Poils de chat, miettes, poussière : avec 4 000 Pa d’aspiration, le R8 ramasse ce qui traîne, parquet compris. Clipsez le réservoir d’eau et il passe la serpillière dans la foulée.\n\n' +
        'Depuis l’application, choisissez les pièces à faire. Les mains prises ? Il obéit aussi à la voix.\n\n' +
        'La batterie tient 2 h 30. Quand elle faiblit, le R8 regagne sa base, puis reprend là où il s’était arrêté.\n\n' +
        'Caractéristiques\nDimensions : 32 × 32 × 8,5 cm\nNiveau sonore : 55 dB\nBatterie : 5 200 mAh\nAlimentation : prise européenne\n\n' +
        'Dans la boîte : le robot, sa base, deux brosses latérales et la notice.\n\n' +
        'Une question ? Nous répondons sous 24 heures.',
      why: [
        { at: 'Robot aspirateur et laveur Kivuno R8', en: 'The title went from 147 characters to 36. A shopper reads it at a glance.', zh: '标题从 147 个字符缩到 36 个，顾客一眼就看懂。', fr: 'Le titre passe de 147 à 36 signes : on le lit d’un coup d’œil.' },
        { at: 'Poils de chat', en: 'Not "cheveux", which grow on a person’s head. And "chat" is more vivid than "animals".', zh: '不用 "cheveux"（人的头发）。写"猫毛"比写"动物毛发"更生动。', fr: '« Poils », pas « cheveux » ; et « chat » se voit mieux qu’« animaux ».' },
        { at: 'passe la serpillière dans la foulée', en: '"Dans la foulée" means "while it is at it". A machine never finds this phrase.', zh: '"dans la foulée" 意思是"顺便就做了"，地道口语，机器想不到。', fr: '« Dans la foulée » : une tournure vivante, qu’une machine n’ose pas.' },
        { at: 'choisissez les pièces à faire', en: 'Three times "vous pouvez" became one direct verb.', zh: '反复的"您可以"换成了一个直接的动词。', fr: 'Trois « vous pouvez » deviennent un verbe à l’impératif.' },
        { at: 'reprend là où il s’était arrêté', en: 'Same fact as "continue le travail", in the words a French person would use.', zh: '意思与 "continue le travail" 相同，但这才是法国人的说法。', fr: 'Même information que « continue le travail », dite naturellement.' }
      ]
    },
    {
      id: 'creme', name: { en: 'Face cream', zh: '面霜', fr: 'Crème visage' },
      bad: 'Olmélie Crème Hydratante Pour Le Visage 50ml, Crème Blanchissante Anti-rides Jour Et Nuit, Convient Pour Tous Les Types De Peau\n\n' +
        'Cette crème de haute qualité est sans préservatifs et sans alcool, non toxique et insipide. Elle peut reconstituer l\'eau et verrouiller l\'humidité, vous donnant une peau brillante.\n\n' +
        '-Texture leger, facile à absorber, pas collant.\n-Convient pour les peaux sensibles.\n-Enlever les rides efficacement.\n\n' +
        'Comment utiliser:\n1.Nettoyez votre visage et votre cou.\n2.Prenez une quantité appropriée de crème dans votre main.\n3.Massez doucement jusqu\'à l\'absorption, matin et soir.\n\n' +
        'S\'il vous plaît tester sur votre peau avant d\'utiliser. Conserver en dessous de 77°F.\n\n' +
        'Un cadeau parfait pour votre mère ou tes amis. 100% tout neuf. Achetez maintenant!!!',
      good: 'Crème hydratante visage Olmélie, jour et nuit\n\n' +
        'Une crème légère qui pénètre vite et ne colle pas.\n\n' +
        'Elle hydrate la peau et limite la perte en eau. Le teint est plus lumineux, la peau reste souple. Sa formule sans conservateur ni alcool convient à tous les types de peau, même sensibles.\n\n' +
        'Mode d’emploi\nMatin et soir, sur le visage et le cou bien propres, massez une noisette de crème jusqu’à ce qu’elle pénètre.\n\n' +
        'Peau réactive ? Faites d’abord un essai au creux du coude.\n\n' +
        'Pot de 50 ml. À conserver à moins de 25 °C.\n\n' +
        'À offrir à sa mère, à une amie, ou à soi.',
      why: [
        { at: 'sans conservateur ni alcool', en: 'The old page said "without condoms". One wrong word, and the whole shop looks unsafe.', zh: '原文写成了"不含避孕套"。一个错词，整家店都显得不可信。', fr: 'L’ancienne page disait « sans préservatifs ». Un mot, et toute la boutique perd son sérieux.' },
        { at: 'Le teint est plus lumineux', en: '"Whitening" and "peau brillante" (oily skin) are gone. French beauty pages talk about light.', zh: '去掉了"美白"和 "peau brillante"（油光）。法国美妆讲的是"光彩"。', fr: 'Ni « blanchissante » ni « peau brillante » : en français, on parle de lumière.' },
        { at: 'une noisette de crème', en: 'A hazelnut: how every French beauty page says "a small amount".', zh: '"一颗榛子大小"：法国护肤品都这样说"适量"。', fr: '« Une noisette » : la mesure que tout le monde comprend.' },
        { at: 'au creux du coude', en: '"In the crook of the elbow". Precise, and it is what a pharmacist would tell you.', zh: '"手肘内侧"，具体明确，药剂师也这样建议。', fr: 'Précis, comme le dirait un pharmacien.' },
        { at: 'la peau reste souple', en: 'We dropped "removes wrinkles". A cream cannot, and in Europe a claim must be proven.', zh: '删掉了"去皱"。面霜做不到，在欧洲功效宣称还必须有证据。', fr: 'Adieu « enlever les rides » : une crème ne le peut pas, et toute allégation se prouve.' }
      ]
    },
    {
      id: 'lampe', name: { en: 'Camping lamp', zh: '露营灯', fr: 'Lampe de camping' },
      bad: '2026 Nouvelle Lumière De Camping Rechargeable Tibolu L3, Lanterne Portable Imperméable Pour Tente Randonnée Pêche, Lumière Super Lumineuse\n\n' +
        '★Haute luminosité: 1,000 lumens et 3 modes (fort, doux, veille), vous pouvez changer avec une seule clé de contrôle.\n' +
        '★Longue batterie: peut travailler 8~60 heures.\n' +
        '★Preuve de l\'eau IPX4: ne vous inquiétez pas de la pluie.\n' +
        '★Conception humanisée: avec le crochet et le aimant, vous pouvez la fixer partout. Vous pouvez l\'utiliser comme banque d\'alimentation pour votre téléphone.\n' +
        '★Léger et portable: seulement 9 oz, 5 pouces de hauteur.\n\n' +
        'Matériel: ABS\nCouleur: comme le montre l\'image\nTaper: lampe LED rechargeable USB\nScène applicable: camping, pêche, urgence, etc...\n\n' +
        'Vente chaude! Expédition gratuite, livraison en 5-8 jours de travail. 100% de remboursement, 12 mois de garantie. Service du Lundi au Vendredi, 9:00AM-6:00PM (heure de Pékin).',
      good: 'Lanterne de camping rechargeable Tibolu L3\n\n' +
        'De quoi éclairer toute la tente, et recharger le téléphone.\n\n' +
        '1 000 lumens pour monter le camp de nuit, une lumière plus douce pour dîner, une veilleuse pour dormir : un seul bouton passe de l’une à l’autre. Selon le réglage, la L3 tient de 8 à 60 heures.\n\n' +
        'Un crochet pour la suspendre, un aimant pour la coller au capot. Une averse ? Elle résiste aux éclaboussures (IPX4). Plus de batterie sur le téléphone ? Branchez-le dessus.\n\n' +
        'Avec ses 255 g et ses 12,7 cm, elle se fait oublier dans le sac.\n\n' +
        'Coque en ABS noir. Recharge par USB.\n\n' +
        'Livraison gratuite en 5 à 8 jours ouvrés. Satisfait ou remboursé. Garantie 2 ans. Service client du lundi au vendredi, de 9 h à 18 h.',
      why: [
        { at: 'pour monter le camp de nuit', en: '"1,000 lumens" means little to most people. Now they see when they need it.', zh: '"1000 流明"多数人没概念。现在顾客知道什么时候用得上。', fr: '« 1 000 lumens » ne dit rien ; monter la tente de nuit, si.' },
        { at: 'Elle résiste aux éclaboussures', en: 'IPX4 means splashes, not under water. "Étanche" would promise too much.', zh: 'IPX4 只防溅水，不能泡水。写 "étanche" 就夸大了。', fr: 'IPX4 : des éclaboussures, pas une immersion. « Étanche » en promettrait trop.' },
        { at: 'Avec ses 255 g et ses 12,7 cm', en: 'Ounces and inches converted to the exact gram and millimetre.', zh: '盎司和英寸都换算成了准确的克和厘米。', fr: 'Onces et pouces convertis, au gramme et au millimètre près.' },
        { at: 'elle se fait oublier dans le sac', en: '"You forget it is in your bag". The French way to say small and light.', zh: '"放在包里都忘了它的存在"：法语里形容小巧轻便的说法。', fr: 'Une façon bien française de dire « petite et légère ».' },
        { at: 'Garantie 2 ans', en: '"12 months" is below the legal guarantee, which is 2 years. To check with the seller, of course.', zh: '"12 个月"低于 2 年的法定保修。当然要先和卖家确认。', fr: '« 12 mois » est en dessous de la garantie légale de 2 ans. À valider avec le vendeur.' }
      ]
    },
    {
      id: 'coque', name: { en: 'Phone case', zh: '手机壳', fr: 'Coque de téléphone' },
      bad: 'Nuvako Cas De Téléphone Pour Tesmo 12, Étui Transparent Ultra Mince Anti-goutte, Couverture Arrière Pour Téléphone Compatible Charge Sans Fil\n\n' +
        'Matériel: TPU de haute qualité\nCouleur: transparent，noir，bleu\n\n' +
        '• Protection contre les gouttes: 4 coins avec airbag, résistant aux gouttes de 6 pieds.\n' +
        '• Trous précis: accès facile a tous les bouton, soutient la charge sans fil.\n' +
        '• Bonne sensation de la main, anti-rayures et anti-empreintes.\n' +
        '• Style simple et généreux, très design sensation. La coque est parfait pour les hommes et les femmes.\n\n' +
        'Note: En raison de la mesure manuelle, veuillez permettre 1-3mm d\'erreur.\n' +
        'Le forfait inclus: 1 pcs coque\n\n' +
        'Cher acheteur, avant de laisser un avis négatif, s\'il vous plaît contacter nous, nous donnerons une solution satisfaisante. Retour sous 7 jours. Merci pour votre soutien!',
      good: 'Coque transparente Nuvako pour Tesmo 12\n\n' +
        'Fine, antichoc, et votre téléphone reste joli à regarder.\n\n' +
        'Les quatre coins cachent un coussin d’air : ils amortissent une chute de 1,80 m. Les découpes tombent juste, chaque bouton répond comme sans coque. Et le téléphone se recharge sans fil, sans la retirer.\n\n' +
        'Agréable en main, elle ne garde ni rayures ni traces de doigts.\n\n' +
        'Matière : TPU souple\nColoris : transparent, noir ou bleu\nDans la boîte : une coque\n\n' +
        'Un souci avec votre commande ? Écrivez-nous, nous cherchons une solution avec vous. Vous avez 14 jours pour changer d’avis.',
      why: [
        { at: 'amortissent une chute de 1,80 m', en: 'The machine wrote "resists 6-foot droplets". Drop became a drop of water.', zh: '机器写成了"抗 6 英尺水滴"。drop（掉落）变成了水滴。', fr: 'La machine résistait à des « gouttes de 6 pieds ». Un téléphone fait une chute.' },
        { at: 'Les découpes tombent juste', en: '"Tomber juste" is what a tailor says when a cut fits.', zh: '"tomber juste" 是裁缝形容剪裁合身的话。', fr: '« Tomber juste » : le mot du tailleur quand la coupe est bonne.' },
        { at: 'Agréable en main', en: '手感好, said the way French says it.', zh: '"手感好"的地道法语说法。', fr: 'Ce que « sensation de la main » essayait de dire.' },
        { at: 'nous cherchons une solution avec vous', en: 'The old page begged for no bad reviews. This one offers help.', zh: '原文求顾客别留差评，现在是主动提供帮助。', fr: 'L’ancienne page suppliait d’éviter les mauvais avis. Celle-ci propose son aide.' },
        { at: '14 jours pour changer d’avis', en: '7 days is the habit in China. In the EU online buyers have 14.', zh: '7 天是中国的习惯。欧盟网购是 14 天。', fr: '7 jours, c’est l’usage chinois ; dans l’UE, c’est 14.' }
      ]
    }
  ];
  BD.samples.forEach(function (s) { s.good = fr(s.good); s.why.forEach(function (w) { w.at = fr(w.at); w.fr = fr(w.fr); }); });
  BD.fr = fr;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* pen.js */
/* BienDit, the red pen: strokes drawn by hand, as SVG paths.
   Every stroke is a little different, but always the same for the same place in the text. */
(function (root) {
  var BD = root.BD = root.BD || {}, P = BD.pen = {};
  function rnd(seed) { var s = (seed * 9301 + 49297) % 233280; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280 - 0.5; }; }
  function n(v) { return Math.round(v * 10) / 10; }
  function pt(x, y) { return n(x) + ' ' + n(y); }
  /* a smooth line through points */
  function through(p) {
    var d = 'M ' + pt(p[0][0], p[0][1]), i;
    for (i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += ' C ' + pt(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6) + ' ' + pt(c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6) + ' ' + pt(c[0], c[1]);
    }
    return d;
  }
  function line(x1, x2, y, r, amp) {
    var k = Math.max(2, Math.round((x2 - x1) / 46)), p = [], i, slope = r() * 3;
    for (i = 0; i <= k; i++) p.push([x1 + (x2 - x1) * i / k, y + slope * i / k + r() * amp]);
    return through(p);
  }
  /* box: {x, y (baseline), w, u (height of one small line)} -> list of paths */
  P.draw = function (type, b, seed) {
    var r = rnd(seed + 7), u = b.u, x1 = b.x - 1, x2 = b.x + b.w + 1, y = b.y + u * 0.62, p, i, k;
    if (type === 'under') return [line(x1, x2, y, r, 1.6)];
    if (type === 'double') return [line(x1, x2, y - 0.5, r, 1.4), line(x1 + 2 + r() * 4, x2 - 1 + r() * 5, y + u * 0.45, r, 1.4)];
    if (type === 'wave') { p = []; k = Math.max(3, Math.round(b.w / 7)); for (i = 0; i <= k; i++) p.push([x1 + (x2 - x1) * i / k, y + (i % 2 ? 2 : -1.6) + r() * 0.9]); return [through(p)]; }
    if (type === 'strike') return [line(x1 - 2, x2 + 2, b.y - u * 0.55, r, 2)];
    if (type === 'tick') return [through([[x1 + 3, b.y - u * 1.9], [x1 + 6 + r() * 2, b.y - u * 1.35]])];
    if (type === 'caret') { var c = b.at == null ? b.x + b.w / 2 : b.at; return [through([[c - 4.5, b.y + u * 0.95], [c - 1.2, b.y + u * 0.2], [c + r(), b.y - u * 0.15]]) + ' L ' + pt(c + 4.8 + r(), b.y + u * 0.95)]; }
    if (type === 'circle') {
      var cx = b.x + b.w / 2, cy = b.y - u * 0.62, rx = b.w / 2 + 4.5, ry = u * 1.25 + Math.min(3, b.w / 40), a0 = -2.2 + r() * 0.5; p = [];
      for (i = 0; i <= 10; i++) { var t = a0 + i / 9 * Math.PI * 2, g = 1 + (i - 5) * 0.012; p.push([cx + Math.cos(t) * rx * g + r(), cy + Math.sin(t) * ry * g + r() * 1.2]); }
      return [through(p)];
    }
    if (type === 'bar') { var h = b.h || u * 8; return [through([[b.x - 9 + r(), b.top], [b.x - 11 + r() * 2, b.top + h / 2], [b.x - 9 + r(), b.top + h]])]; }
    return [];
  };
  P.ellipse = function (cx, cy, rx, ry, seed) { var r = rnd(seed), p = [], i; for (i = 0; i <= 13; i++) { var t = -2.4 + i / 11 * Math.PI * 2, g = 0.97 + i * 0.006; p.push([cx + Math.cos(t) * rx * g + r() * 2, cy + Math.sin(t) * ry * g + r() * 2]); } return through(p); };
  P.line = function (x1, x2, y, seed) { return line(x1, x2, y, rnd(seed), 2.4); };
  P.check = function (x, y, s) { return through([[x, y], [x + s * 0.32, y + s * 0.42], [x + s * 0.42, y + s * 0.4], [x + s * 1.1, y - s * 0.75]]); };
  P.svg = function (tag, at) { var e = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); return e; };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* copy.js */
/* BienDit, the marked copy: a text on ruled paper with the red pen on top.
   var c = new BD.Copy(element, {pick: function (note) {}});  c.show(result);  c.select(3);  c.seek(0.5) */
(function (root) {
  var BD = root.BD, P = BD.pen;
  var still = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)');
  BD.still = function () { return !!(still && still.matches); };
  var ruler = document.createElement('canvas').getContext('2d');

  function Copy(el, opt) {
    var me = this; me.el = el; me.opt = opt || {}; me.items = []; me.no = 0; me.manual = !!me.opt.manual;
    el.classList.add('copy'); if (me.opt.single) el.classList.add('single');
    me.back = add(el, 'div', 'copy-back'); me.body = add(el, 'div', 'copy-text'); me.svg = P.svg('svg', { 'class': 'copy-pen', 'aria-hidden': 'true' }); el.appendChild(me.svg); me.hand = add(el, 'div', 'copy-hand');
    me.back.setAttribute('aria-hidden', 'true'); me.hand.setAttribute('aria-hidden', 'true');
    me.body.lang = 'fr'; me.body.translate = false; me.body.setAttribute('translate', 'no');
    if (me.opt.pick) {
      me.body.tabIndex = 0; me.body.setAttribute('role', 'group');
      me.body.addEventListener('click', function (e) { var n = me.near(e.clientX, e.clientY); if (n) me.opt.pick(n, e); });
      me.body.addEventListener('keydown', function (e) {
        var d = /^Arrow(Right|Down)$/.test(e.key) ? 1 : /^Arrow(Left|Up)$/.test(e.key) ? -1 : 0; if (!d || !me.res || !me.res.notes.length) return;
        e.preventDefault(); var k = me.res.notes.length; me.opt.pick(me.res.notes[((me.no || (d > 0 ? 0 : 1)) - 1 + d + k) % k], e);
      });
    }
    if (root.ResizeObserver) { var w = 0; new ResizeObserver(function () { var x = el.clientWidth; if (x !== w) { w = x; if (!el.closest('.turn')) me.layout(); } }).observe(el); }
    else root.addEventListener('resize', function () { me.layout(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { me.layout(); });
  }
  function add(p, t, c) { var e = document.createElement(t); if (c) e.className = c; p.appendChild(e); return e; }
  BD.add = add;

  Copy.prototype.show = function (res) {
    var me = this; me.res = res; me.no = 0; me.drawn = {}; me.body.textContent = ''; me.segs = [];
    var cut = [0, res.text.length]; res.notes.forEach(function (n) { n.hits.forEach(function (h) { cut.push(h.a, h.b); }); });
    cut = cut.sort(function (a, b) { return a - b; }).filter(function (v, i, a) { return !i || v !== a[i - 1]; });
    var cover = new Uint8Array(res.text.length + 1); res.notes.forEach(function (n) { n.hits.forEach(function (h) { for (var i = h.a; i < h.b; i++) cover[i] = 1; }); });
    /* one block per paragraph: an empty line becomes one empty square, not two */
    var block = add(me.body, 'p'), re = /\n+|[^\n]+/g, m;
    for (var i = 0; i < cut.length - 1; i++) {
      var part = res.text.slice(cut[i], cut[i + 1]); re.lastIndex = 0;
      while ((m = re.exec(part))) {
        var a = cut[i] + m.index, t; if (m[0][0] === '\n') { if (block.firstChild) block = add(me.body, 'p'); if (m[0].length > 1 && me.body.childNodes.length > 1) block.className = 'gap'; continue; }
        t = document.createTextNode(m[0]); if (cover[a]) add(block, 'span', 'm').appendChild(t); else block.appendChild(t);
        me.segs.push({ n: t, a: a, b: a + m[0].length });
      }
    }
    if (!me.segs.length) { var z = document.createTextNode(' '); block.appendChild(z); me.segs.push({ n: z, a: 0, b: 1 }); }
    me.layout();
  };
  Copy.prototype.rects = function (a, b) {
    var me = this, f = function (at, end) { var lo = 0, hi = me.segs.length - 1; while (lo < hi) { var m = (lo + hi) >> 1; if (end ? me.segs[m].b >= at : me.segs[m].b > at) hi = m; else lo = m + 1; } return me.segs[lo]; };
    var x = f(a), y = f(b, 1), r = document.createRange(); if (!x || !y) return [];
    r.setStart(x.n, Math.max(0, a - x.a)); r.setEnd(y.n, Math.min(y.n.length, b - y.a)); var o = me.el.getBoundingClientRect(), out = [];
    Array.prototype.forEach.call(r.getClientRects(), function (q) {
      if (q.width < 0.5) return; var k = { x: q.left - o.left, y: q.top - o.top, w: q.width, h: q.height }, l = out[out.length - 1];
      if (l && Math.abs(l.y - k.y) < 4 && k.x - (l.x + l.w) < 3) l.w = Math.max(l.w, k.x + k.w - l.x); else out.push(k);
    });
    return out;
  };
  /* Which corrections are worth writing above the words */
  function short(n, h) {
    var s = h.say; if (!s || !/[\p{L}\d]/u.test(s) || s.length > 24 || /…|\/ |: «/.test(s) || new RegExp('^(title-case|quotes|chinese-brackets|colon|semicolon|exclam|question|unit-space|percent|apostrophe|' + 'stuffing|your-your|english-left|chinese-left|exclaim-often|symbols|pcs|star-size|decimal|you-can|' + 'high-quality|perfect-for)$').test(n.rule.id)) return null;
    return s.replace(/ :$/, '');
  }
  Copy.prototype.layout = function () {
    var me = this, res = me.res; if (!res || !me.el.clientWidth) return;
    var cs = getComputedStyle(me.body), u = parseFloat(getComputedStyle(me.el).getPropertyValue('--u')) || 8, fs = parseFloat(cs.fontSize), left = parseFloat(cs.paddingLeft), W = me.el.clientWidth, margin = parseFloat(getComputedStyle(me.el).getPropertyValue('--m')) || 48;
    var pen = u * 2.35, code = Math.min(20, Math.max(14, margin / 3.4)); ruler.font = pen + 'px Kalam';
    while (me.svg.firstChild) me.svg.removeChild(me.svg.firstChild); me.hand.textContent = ''; me.items = []; me.hits = [];
    var H = me.body.offsetHeight + u * 4; me.svg.setAttribute('width', W); me.svg.setAttribute('height', H); me.svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var lines = {}, words = [];
    res.notes.forEach(function (n) {
      n.hits.forEach(function (h, hi) {
        var rs = me.rects(h.a, h.b); if (!rs.length) return;
        rs.forEach(function (q, i) {
          var base = q.y + q.h / 2 + 0.298 * fs, key = Math.round(base / 4) * 4, L = lines[key] = lines[key] || { y: base, codes: [], items: [] };
          me.hits.push({ n: n, x: q.x, y: q.y, w: q.w, h: q.h, base: base });
          if (n.rule.pen === 'bar') { if (i === 0) stroke(n, L, { x: left, y: base, u: u, w: 1, top: q.y + 2, h: (rs[rs.length - 1].y + rs[rs.length - 1].h) - q.y - 4 }, h.a); }
          else stroke(n, L, { x: q.x, y: base, w: q.w, u: u, at: h.at != null ? q.x + q.w * (n.rule.pen === 'caret' ? caretAt(h) : 0.5) : null }, h.a + i);
          if (i === 0) { L.codes.push({ m: n.rule.m, p: n.rule.pts, n: n }); var s = me.opt.single ? null : short(n, h); if (s && hi < 3) words.push({ s: s, q: q, L: L, n: n, p: n.rule.pts, base: base, a: h.a }); }
        });
        function caretAt() { var r = me.rects(h.a, h.at)[0], q = rs[0]; return r ? Math.min(1, (r.x + r.w - q.x) / q.w) : 0; }
      });
    });
    function stroke(n, L, b, seed) { P.draw(n.rule.pen, b, seed).forEach(function (d) { var e = P.svg('path', { d: d, pathLength: 1, 'class': n.rule.pen === 'circle' ? 'st thin' : 'st' }); me.svg.appendChild(e); L.items.push({ e: e, x: b.x, k: 'st', t: 60 + b.w * 1.1, n: n }); }); }
    /* corrections above the words: the most serious ones choose their place first */
    words.sort(function (a, b) { return b.p - a.p || a.a - b.a; }).forEach(function (w) {
      var wd = ruler.measureText(w.s).width + 4, x = Math.max(left - 2, Math.min(W - wd - 4, w.q.x + w.q.w / 2 - wd / 2)), busy = w.L.busy = w.L.busy || [];
      var free = function (x) { return x >= left - 6 && x + wd <= W - 2 && !busy.some(function (b) { return x < b[1] + 9 && x + wd + 9 > b[0]; }); };
      if (!free(x)) { var alt = [w.q.x, w.q.x + w.q.w - wd].concat(busy.map(function (b) { return b[1] + 10; }), busy.map(function (b) { return b[0] - wd - 10; })).filter(function (v) { return free(v) && Math.abs(v + wd / 2 - w.q.x - w.q.w / 2) < w.q.w / 2 + 40; }); if (!alt.length) return; x = alt[0]; }
      busy.push([x, x + wd]);
      var e = add(me.hand, 'span', 'hw'); e.textContent = w.s; e.lang = 'fr'; e.style.cssText = 'left:' + x.toFixed(1) + 'px;top:' + (w.base - u * 4 - pen * 0.92).toFixed(1) + 'px;font-size:' + pen.toFixed(1) + 'px;line-height:' + (pen * 1.3).toFixed(1) + 'px';
      w.L.items.push({ e: e, x: w.q.x + 1, k: 'hw', t: 70 + w.s.length * 16, n: w.n, px: x, pw: wd, py: w.base - u * 4 });
    });
    /* short words in the margin */
    var max = me.opt.single ? 1 : 3;
    me.lines = Object.keys(lines).map(function (k) { return lines[k]; }).sort(function (a, b) { return a.y - b.y; });
    if (margin > 30) me.lines.forEach(function (L, i) {
      var seen = {}, two = margin < 80, c = L.codes.sort(function (a, b) { return b.p - a.p; }).filter(function (x) { return seen[x.m] ? 0 : (seen[x.m] = 1); }).slice(0, max);
      var y = L.y; c.reverse().forEach(function (x, j) {                       /* stacked from the line upwards; a long word takes two rows on a phone */
        var sp = two && x.m.length > 7 ? x.m.replace(/ (?!.* \w)/, '\n') : x.m, rows = sp === x.m ? 1 : 2, e = add(me.hand, 'span', 'mg'); e.textContent = sp; e.lang = 'fr';
        var up = (rows - 1) * code * 1.1; e.style.cssText = 'width:' + (margin - 5) + 'px;top:' + (y - code * 0.95 - up).toFixed(1) + 'px;font-size:' + code.toFixed(1) + 'px;line-height:' + (code * (rows > 1 ? 1.1 : 1.3)).toFixed(1) + 'px';
        L.items.push({ e: e, x: W + j, k: 'mg', t: 110, n: x.n, px: 4, pw: margin - 12, py: y }); y -= code * 1.12 * rows;
      });
    });
    me.total = 0; me.lines.forEach(function (L) { L.items.sort(function (a, b) { return a.x - b.x; }); L.items.forEach(function (t) { t.t0 = me.total; me.total += t.t; me.items.push(t); t.L = L; }); });
    if (me.manual) me.seek(me.p == null ? 1 : me.p);
    else if (BD.still() || me.opt.instant) me.items.forEach(function (t) { t.e.classList.add('on'); });
    else me.watch();
    if (me.no) me.select(me.no, true);
  };
  /* the pen writes each line when it comes into view */
  Copy.prototype.watch = function () {
    var me = this; if (me.io) me.io.disconnect(); Array.prototype.forEach.call(me.el.querySelectorAll('.eye'), function (e) { e.remove(); });
    function on(L, now) { var d = 0; L.items.forEach(function (t) { if (!now) { t.e.style.transitionDelay = d + 'ms'; d += Math.min(90, t.t * 0.45); } t.e.classList.add('on'); }); }
    if (!root.IntersectionObserver) return me.lines.forEach(function (L) { on(L, 1); });
    me.io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { var i = +x.target.dataset.i; me.drawn[i] = 1; on(me.lines[i]); me.io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    me.lines.forEach(function (L, i) { if (me.drawn[i]) return on(L, 1); var e = add(me.el, 'i', 'eye'); e.dataset.i = i; e.style.top = L.y + 'px'; me.io.observe(e); });
  };
  /* manual drawing for the tour: p from 0 to 1. Returns where the pen is. */
  Copy.prototype.seek = function (p) {
    var me = this, at = p * me.total, tip = null; me.p = p;
    me.items.forEach(function (t) {
      var q = Math.max(0, Math.min(1, (at - t.t0) / t.t)), on = q > 0; t.e.style.transition = 'none'; t.e.style.opacity = on ? 1 : 0;
      if (t.k === 'st') { t.e.style.strokeDashoffset = 1 - q; if (on && q < 1) { var l = t.len || (t.len = t.e.getTotalLength()), v = t.e.getPointAtLength(l * q); tip = { x: v.x, y: v.y, L: t.L }; } }
      else { t.e.style.clipPath = 'inset(-30% ' + (100 - q * 105) + '% -30% -5%)'; if (on && q < 1) tip = { x: t.px + t.pw * q, y: t.py - Math.sin(q * 40) * 4, L: t.L }; }
    });
    return tip;
  };
  Copy.prototype.near = function (cx, cy) {
    var o = this.el.getBoundingClientRect(), x = cx - o.left, y = cy - o.top, best = null, bd = 26;
    this.hits.forEach(function (h) { var dx = Math.max(h.x - x, 0, x - h.x - h.w), dy = Math.max(h.y - y, 0, y - h.y - h.h), d = Math.sqrt(dx * dx + dy * dy) + h.w / 400 - h.n.rule.pts / 40; if (d < bd) { bd = d; best = h.n; } });
    return best;
  };
  Copy.prototype.select = function (no, quiet) {
    var me = this; me.no = no; me.back.textContent = ''; if (!me.hits) return null;
    var u = parseFloat(getComputedStyle(me.el).getPropertyValue('--u')) || 8, first = null;
    me.hits.forEach(function (h) { if (h.n.no !== no) return; var e = add(me.back, 'i', 'hl'); e.style.cssText = 'left:' + (h.x - 4) + 'px;width:' + (h.w + 8) + 'px;top:' + (h.base - u * 2.3) + 'px;height:' + u * 3.6 + 'px'; if (!first) first = h; });
    me.items.forEach(function (t) { t.e.classList.toggle('act', t.n.no === no); });
    return first ? { y: me.el.getBoundingClientRect().top + first.base, x: first.x } : null;
  };
  BD.Copy = Copy;

  /* makes a block on ruled paper a whole number of squares tall, so that what follows sits on the lines */
  BD.snap = function (el) {
    var go = function () { el.style.minHeight = ''; var sq = parseFloat(getComputedStyle(el).getPropertyValue('--u')) * 4 || 32, h = el.getBoundingClientRect().height; if (h) el.style.minHeight = Math.ceil(h / sq - 0.02) * sq + 'px'; };
    if (el._snap) return el._snap(); el._snap = go; go(); root.addEventListener('resize', go); if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
  };

  /* The mark in its circle, and the teacher's words */
  BD.markText = function (m) { return m == null ? '?' : String(m).replace('.', ','); };
  BD.drawMark = function (box, m) {
    box.textContent = ''; var s = P.svg('svg', { viewBox: '0 0 168 112', 'class': 'mark-ring', 'aria-hidden': 'true' });
    s.appendChild(P.svg('path', { d: P.ellipse(84, 56, 74, 46, 11), pathLength: 1, 'class': 'st' })); box.appendChild(s);
    var t = add(box, 'span', 'mark-n'); t.textContent = BD.markText(m); var d = add(box, 'span', 'mark-d'); d.textContent = '/20';
    return s;
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* contact.js */
/* BienDit, language memory and the one contact button. The address is put together here so that robots do not collect it. */
(function (root) {
  var BD = root.BD = root.BD || {}, who = ['hello'], at = ['douzely', 'com'];
  BD.address = function () { return who.join('') + '\u0040' + at.join('.'); };
  BD.mailto = function (subject, body) { return 'mailto:' + BD.address() + '?subject=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body) : ''); };
  BD.copyText = function (t, done) {
    function old() { var a = document.createElement('textarea'), ok = false; a.value = t; a.style.cssText = 'position:fixed;left:0;top:0;opacity:0'; document.body.appendChild(a); a.select(); try { ok = document.execCommand('copy'); } catch (e) { ok = false; } a.remove(); done(ok); }
    if (navigator.clipboard && root.isSecureContext) navigator.clipboard.writeText(t).then(function () { done(true); }, old); else old();
  };
  BD.load = function (k) { try { return JSON.parse(localStorage.getItem('biendit-' + k)); } catch (e) { return null; } };
  BD.save = function (k, v) { try { if (v == null) localStorage.removeItem('biendit-' + k); else localStorage.setItem('biendit-' + k, JSON.stringify(v)); } catch (e) { /* private mode: nothing is remembered */ } };
  BD.pickLang = function () {
    var q = /[?&]lang=(en|zh|fr)/.exec(location.search), s = BD.load('lang'), n = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    if (q) return q[1]; if (s === 'en' || s === 'zh' || s === 'fr') return s;
    return /^zh\b(?!.*(TW|HK|MO|Hant))/i.test(n) ? 'zh' : /^fr/i.test(n) ? 'fr' : 'en';
  };
  BD.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* words-home.js */
/* BienDit, the public page in Simplified Chinese and French. English is in index.html. */
(function (root) {
  var BD = root.BD = root.BD || {};
  BD.home = {
    zh: {
      title: 'BienDit | 地道的法语商品页，由母语者撰写', nTest: '上架小测', nPrices: '价格', nQ: '常见问题', nContact: '联系',
      h1: '地道法语商品页，\n由母语者撰写', lead: '适合在法国、比利时或瑞士销售的香港和内地品牌。商品页如果是机器翻译的，法国顾客一眼就看得出来。贴一页进来，看看他们看到了什么。',
      bTest: '测一测我的法语页面', bTour: '观看 1 分钟影片（英语）', free: '免费，无需注册。文字只留在您的浏览器里。', sample: '示例数据', tap: '点一下红色标记。',
      hWords: '机器写的是', hReads: '顾客读到的是', w1: '“不含避孕套”。机器想说的是“不含防腐剂”。', w2: '“cheveux” 是人的头发，宠物可没有。', w3: '一场温热的促销。机器想说的是“热卖”。', w4: '不会滴水的手机壳。机器想说的是“防摔”。', w5: '听起来像食物银行。机器想说的是“充电宝”。',
      hHow: '小测怎么用', s1: '贴入一个商品页的法语文字，或打开四个示例之一。', s2: '170 多条人工编写的规则，检查标点、大小写、数字、尺码、拼写和逐字直译。每个红色标记都有中文、英文和法文解释。', s3: '您会得到一个 20 分制的分数、一份改好小错误的文字、一份可存为 PDF 的报告，以及法国顾客对店铺的期望清单。', bOpen: '打开小测',
      hLimit: '它做不到什么', l1: '规则能找出错误，但听不出句子是否自然，所以最多只给 18 分。', l2: '最后两分，需要从小说法语的人。您付费请我们做的，就是这一部分。',
      hBad: '一款面霜，机器写的', hGood: '同一款面霜，母语者写的', bNative: '查看全部四件商品和改写理由',
      p1h: '检查并改写', p1s: '一次性', p1a: '适用于您最重要的 10 个商品页，满意后才付款。', p1b: '我们逐页阅读，标出法国顾客会注意到的问题。', p1c: '我们用自然的法语重写标题、正文和参数。', p1d: '文字归您所有，在哪里销售都可以使用。',
      p2h: '每月代写', p2s: '每月', p2a: '适合经常上新的店铺。', p2b: '每月最多 6,000 个法语词。', p2c: '撰写新的商品页，修改已有页面。', p2d: '每次都由同一位法语母语者来写。',
      hQ: '谨慎的买家会问', q1: '有客户案例吗？', a1: '还没有，BienDit 刚刚起步。请直接看作品：把四份改写示例拿给任何一位法国人看看。', q2: '机器翻译真有那么差吗？', a2: '用来看懂意思没有问题。但在要顾客付钱的页面上，奇怪的法语会让人怀疑这家店是不是真的。',
      q3: '法语由谁来写？', a3: '由我们自己来写。法语是我们的母语。', q4: '可以发中文资料吗？', a4: '请发英文版或现有的法语页面。我们的中文只有基础水平，会漏掉细节。', q5: '比利时和瑞士也适用吗？', a5: '适用。书面法语是一样的，只有小差别，例如瑞士用瑞士法郎标价。请告诉我们您在哪里销售。',
      q6: '销量会提高吗？', a6: '这一点我们不能保证。您得到的，是读起来像在法国写成的页面。', q7: '法律页面也写吗？', a7: '不写。小测里的清单列出了顾客希望看到的内容，销售条款请咨询律师。',
      hWho: '谁在做这件事', who1: '香港，中学最后一年', who2: '法语，我们的母语', who: 'BienDit 刚刚起步，您会是首批客户之一，所以首批价格较低。我们是香港一家很小的公司，由一名中学最后一年的学生经营。我们为您写的所有文字都归您所有。', name: '“Bien dit” 是法国老师夸奖好答案时说的话：说得好。',
      hAsk: '发一页给我们看看', ask: '把您拿不准的法语页面链接发给我们，并告诉我们您在哪里销售。请用英文或简单的中文。', bMail: '给我们写邮件', bAddr: '复制邮箱地址', fine: '小测使用固定规则，在您的浏览器里运行。示例中的品牌均为虚构。清单内容不是法律意见。',
      ok: '地址已复制', subj: 'BienDit：我的法语页面', write: '改成'
    },
    fr: {
      title: 'BienDit | Des fiches produits en vrai français', nTest: 'Le test', nPrices: 'Tarifs', nQ: 'Questions', nContact: 'Contact',
      h1: 'Des fiches produits en vrai français, écrites par un francophone', lead: 'Pour les marques de Hong Kong et de Chine qui vendent en France, en Belgique ou en Suisse. Quand une page a été traduite par une machine, le client le voit. Collez-en une, et voyez ce qu’il voit.',
      bTest: 'Tester ma page', bTour: 'Voir le film d’une minute (en anglais)', free: 'Gratuit, sans inscription. Votre texte reste dans votre navigateur.', sample: 'Exemple', tap: 'Touchez une marque rouge.',
      hWords: 'Ce que la machine a écrit', hReads: 'Ce que lit le client', w1: 'La machine voulait dire « sans agents conservateurs ». Le client pense à la pharmacie.', w2: 'Les cheveux poussent sur la tête des gens. Les animaux ont des poils.', w3: 'Une vente tiède, en somme. La machine voulait dire « hot sale ».', w4: 'Une coque qui ne goutte pas. La machine voulait parler de chutes.', w5: 'On dirait une banque alimentaire. La machine pensait « power bank ».',
      hHow: 'Comment marche le test', s1: 'Collez le texte français d’une fiche produit, ou ouvrez l’un des quatre exemples.', s2: 'Plus de 170 règles, écrites à la main, vérifient la ponctuation, les majuscules, les nombres, les tailles, l’orthographe et le mot à mot. Chaque marque rouge est expliquée en français, en anglais et en chinois.', s3: 'Vous obtenez une note sur 20, un texte où les corrections sûres sont faites, un rapport à enregistrer en PDF et la liste de ce qu’un client français attend d’une boutique.', bOpen: 'Ouvrir le test',
      hLimit: 'Ce qu’il ne sait pas faire', l1: 'Des règles trouvent les erreurs. Elles n’entendent pas si une phrase sonne juste, et ne donnent donc jamais plus de 18.', l2: 'Les deux derniers points demandent quelqu’un qui a grandi en français. C’est cette partie que vous nous confiez.',
      hBad: 'Une crème, par une machine', hGood: 'La même, par un francophone', bNative: 'Voir les quatre produits, avec les raisons',
      p1h: 'Relecture et réécriture', p1s: 'une fois', p1a: 'Pour vos 10 fiches produits les plus importantes. Vous ne payez qu’une fois satisfait du résultat.', p1b: 'Nous lisons chaque page et marquons ce qu’un client français remarquerait.', p1c: 'Nous la réécrivons dans un français naturel : titre, texte et caractéristiques.', p1d: 'Les textes sont à vous, pour toutes vos boutiques.',
      p2h: 'Rédaction au mois', p2s: 'par mois', p2a: 'Pour les boutiques qui ajoutent sans cesse des produits.', p2b: 'Jusqu’à 6 000 mots de français par mois.', p2c: 'De nouvelles fiches, et des changements dans les anciennes.', p2d: 'Toujours la même plume, de langue maternelle française.',
      hQ: 'Les questions d’un acheteur prudent', q1: 'Avez-vous des références ?', a1: 'Pas encore, BienDit débute. Jugez donc sur pièces : montrez les quatre réécritures à un Français.', q2: 'La traduction automatique est-elle si mauvaise ?', a2: 'Pour comprendre un texte, elle suffit. Sur une page qui demande de l’argent, un français bizarre fait douter que la boutique existe.',
      q3: 'Qui écrit ?', a3: 'Nous, en personne. Le français est notre langue maternelle.', q4: 'Puis-je envoyer des textes en chinois ?', a4: 'Envoyez plutôt la version anglaise ou la page française actuelle. Notre chinois est élémentaire et des détails nous échapperaient.', q5: 'Et pour la Belgique et la Suisse ?', a5: 'Oui. Le français écrit est le même, à quelques détails près, comme les prix en francs suisses. Dites-nous où vous vendez.',
      q6: 'Vais-je vendre plus ?', a6: 'Nous ne pouvons pas le promettre. Vous aurez des pages qui se lisent comme si elles avaient été écrites en France.', q7: 'Écrivez-vous les pages juridiques ?', a7: 'Non. La liste du test montre ce qu’un client s’attend à trouver. Pour les conditions de vente, voyez un juriste.',
      hWho: 'Qui fait BienDit', who1: 'terminale, à Hong Kong', who2: 'français, notre langue maternelle', who: 'BienDit est tout neuf : vous seriez parmi les premiers clients, d’où un premier tarif plus bas. Nous sommes une très petite entreprise de Hong Kong, tenue par un élève de terminale. Tout ce que nous écrivons pour vous vous appartient.', name: '« Bien dit », c’est ce que répond un professeur à une bonne réponse.',
      hAsk: 'Montrez-nous une page', ask: 'Envoyez-nous le lien d’une page française dont vous doutez, et dites-nous où vous vendez.', bMail: 'Nous écrire', bAddr: 'Copier l’adresse', fine: 'Le test utilise des règles fixes et tourne dans votre navigateur. Les marques des exemples sont inventées. La liste n’est pas un conseil juridique.',
      ok: 'Adresse copiée', subj: 'BienDit : ma page en français', write: 'Écrire'
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* home.js */
/* BienDit, the public page */
(function () {
  var BD = window.BD, P = BD.pen, $ = function (id) { return document.getElementById(id); }, lang = BD.pickLang(), EN = { ok: 'Address copied', subj: 'BienDit: my French page', write: 'Write', title: document.title };
  var all = Array.prototype.slice.call(document.querySelectorAll('[data-t]')); all.forEach(function (e) { EN[e.dataset.t] = e.textContent; });
  Object.keys(BD.home.fr).forEach(function (k) { BD.home.fr[k] = BD.bind(BD.home.fr[k]); });
  function T(k) { return (lang === 'en' ? EN : BD.home[lang])[k] || EN[k]; }

  /* the marked lines at the top: the real engine, on a short invented text */
  var DEMO = 'Aspirateur Haute Qualité Pour Cheveux D\'animaux\n\nVente chaude! 4,000Pa, bruit faible, temps de travail: 2.5 heures.\n\nVeuillez noter que la prise est US/EU. Un cadeau parfait pour vos amis, 12 mois de garantie.';
  var res = BD.analyse(DEMO), live = new BD.Copy($('live'), { pick: show }), cur = null;
  function show(n) {
    cur = n; live.select(n.no); var h = n.hits[0], a = h.a, b = h.b, say = h.say, c = $('card');
    if (b - a < 4) { while (a > 0 && /[\p{L}\d'’,.]/u.test(DEMO[a - 1])) a--; while (b < DEMO.length && /[\p{L}\d'’,.:!]/u.test(DEMO[b])) b++; }
    var from = DEMO.slice(a, b); if (say == null || n.rule.id === 'title-case') say = n.rule.id === 'title-case' ? say : BD.correct(from).text;
    c.innerHTML = '<span class="c-f" lang="fr" translate="no">' + BD.esc(from) + '</span><span class="c-w" lang="fr" translate="no">' + BD.esc(say) + '</span><p>' + BD.esc(n.rule[lang]) + '</p>';
  }

  /* before and after: the first lines of the face cream */
  var cream = BD.samples[1], bad = new BD.Copy($('bad'), { single: true }), good = new BD.Copy($('good'), { single: true });
  function cut(s, k) { return s.split('\n').slice(0, k).join('\n'); }
  var gt = cut(cream.good, 8), gr = { text: gt, notes: [], title: null };
  cream.why.forEach(function (w) { var a = gt.indexOf(w.at); if (a >= 0) gr.notes.push({ no: gr.notes.length + 1, rule: { id: 'bien', fam: 'ton', pts: 1, pen: 'under', m: 'bien dit !' }, hits: [{ a: a, b: a + w.at.length }] }); });

  /* red lines under the wrong words, the date and the list items */
  function under(e, two) { var s = P.svg('svg', { 'aria-hidden': 'true' }), w = e.offsetWidth, h = e.offsetHeight, y = e.className === 'date' ? 4 : h - 1; Array.prototype.forEach.call(e.querySelectorAll('svg'), function (x) { x.remove(); }); w = e.offsetWidth; s.setAttribute('viewBox', '0 0 ' + w + ' ' + (e.className === 'date' ? 8 : h)); s.appendChild(P.svg('path', { d: P.line(-2, w + 3, y, w), pathLength: 1, 'class': 'st' })); if (two) s.appendChild(P.svg('path', { d: P.line(2, w + 1, y + 4.5, w + 3), pathLength: 1, 'class': 'st' })); e.appendChild(s); watch(s); }
  var io = window.IntersectionObserver && !BD.still() ? new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { on(x.target); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -10% 0px' }) : null;
  function on(s) { Array.prototype.forEach.call(s.querySelectorAll('.st'), function (p, i) { p.style.transitionDelay = i * 260 + 'ms'; p.classList.add('on'); }); }
  function watch(s) { if (io) io.observe(s); else on(s); }
  function date() { var d = new Date(), s; try { s = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { s = ''; } $('date').textContent = s ? s[0].toUpperCase() + s.slice(1) : ''; if (s) under($('date')); }

  function paint() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang; document.title = T('title');
    all.forEach(function (e) { e.textContent = T(e.dataset.t); });
    Array.prototype.forEach.call(document.querySelectorAll('#langs button'), function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    Array.prototype.forEach.call(document.querySelectorAll('.price li'), function (e) { var s = P.svg('svg', { viewBox: '0 0 26 32', 'aria-hidden': 'true' }); s.appendChild(P.svg('path', { d: P.check(3, 15, 15), pathLength: 1, 'class': 'st' })); e.appendChild(s); watch(s); });
    $('mail').href = BD.mailto(T('subj')); if (cur) show(cur); BD.home.done = true; fit();
  }
  /* every page is a whole number of squares tall, so the ruling runs on without a break */
  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  function fit() {
    var sq = parseFloat(getComputedStyle(document.body).getPropertyValue('--u')) * 4 || 32; pages.forEach(function (e) { e.style.minHeight = ''; });
    pages.map(function (e) { return Math.ceil(e.getBoundingClientRect().height / sq - 0.03) * sq; }).forEach(function (h, i) { pages[i].style.minHeight = h + 'px'; });
  }
  window.addEventListener('resize', fit);
  $('langs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; lang = b.dataset.lang; BD.save('lang', lang); paint(); });
  $('addr').onclick = function () { BD.copyText(BD.address(), function (ok) { $('addr-s').textContent = ok ? T('ok') : BD.address(); }); };

  paint(); live.show(res); bad.show(BD.analyse(cut(cream.bad, 7))); good.show(gr); fit(); show(res.notes.filter(function (n) { return n.rule.id === 'pet-hair'; })[0]);
  watch(BD.drawMark($('m18'), 18));
  function lines() { date(); Array.prototype.forEach.call(document.querySelectorAll('.big'), function (e) { under(e, true); }); fit(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(lines); else lines();
})();
;