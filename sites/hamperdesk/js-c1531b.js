/* art.js */
/* HamperDesk: drawings. All SVG, all made for this tool, in the six colours of the site. */
(function (root) {
  'use strict';
  var HD = root.HD = root.HD || {};
  var B = '#123a2b', G = '#2f5f4c', C = '#c6d8ca', D = '#a3bdab', W = '#fbfdfa', R = '#a51c2c', K = '#7a1220', M = '#eccb7b', N = '#d0a748', L = '#f6e3ae';
  function svg(w, h, body, cls) { return '<svg class="' + (cls || 'art') + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" focusable="false">' + body + '</svg>'; }
  function p(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>'; }
  function r(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function c(x, y, q, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '"/>'; }
  function l(d, s, w, x) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; }

  /* ---------- the six kinds of gift ---------- */
  HD.ART = {
    crate: function () { // cheese, jam, ham and crackers in a slatted crate
      return p('M20 50 L52 20 L64 50Z', L) + p('M20 50H64V58H20Z', M) + c(44, 42, 3.4, N) + c(35, 47.5, 2.2, N) + c(53, 36, 2, N)
        + r(68, 26, 21, 34, R, 3) + r(66.5, 20, 24, 8, B, 2) + r(68, 36, 21, 13, W) + l('M73 40.5H84M73 44.5H81', R, 1.6)
        + p('M92 58V33c0-5 5-9 10-9s8 4 8 9v25Z', '#c9707a') + l('M97 56V36M103 56V32', '#eab7bc', 2.4)
        + r(12, 56, 98, 11, N, 1.5) + r(12, 70, 98, 11, N, 1.5) + r(12, 84, 98, 8, N, 1.5) + r(16, 54, 7, 38, M) + r(99, 54, 7, 38, M)
        + c(19.5, 61, 1.3, B) + c(19.5, 75, 1.3, B) + c(102.5, 61, 1.3, B) + c(102.5, 75, 1.3, B);
    },
    pair: function () { // two bottles in a carrier with a handle
      function bottle(x, f, cap) { return p('M' + (x - 4.5) + ' 20h9v13c0 5 7 8 7 16v38h-23V49c0-8 7-11 7-16Z', f) + r(x - 5.5, 6, 11, 19, cap, 2) + r(x - 11.5, 53, 23, 18, W) + l('M' + (x - 6) + ' 59h12M' + (x - 4) + ' 64.5h8', cap, 1.8); }
      return r(56.5, 12, 7, 52, N) + bottle(37, B, R) + bottle(83, '#8fae7a', B) + p('M16 66H104V92H16Z', M) + p('M16 66H104V70H16Z', N) + r(52, 0, 16, 18, N, 8) + r(56, 5, 8, 6, W, 3) + r(50, 77, 20, 9, W) + l('M54 81.5h12', R, 1.8);
    },
    moon: function () { // round box, lid leaning behind, four moulded cakes, a tin of tea
      function cake(x, y) { return '<ellipse cx="' + x + '" cy="' + (y + 3.6) + '" rx="12" ry="6.6" fill="' + N + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="6.6" fill="' + L + '"/>' + l('M' + (x - 6.5) + ' ' + y + 'c3-3.4 10-3.4 13 0c-3 3.4-10 3.4-13 0M' + x + ' ' + (y - 2.6) + 'v5.2', N, 1.4); }
      return c(76, 36, 33, R) + c(76, 36, 27.5, K) + c(76, 36, 24.5, R) + l('M64 36c4-9 20-9 24 0c-4 9-20 9-24 0M76 28v16M66 31l20 10M86 31L66 41', M, 1.8)
        + r(10, 20, 23, 34, G, 2) + r(8.5, 15, 26, 8, B, 2) + r(13, 30, 17, 13, W) + l('M17 36.5h9', G, 1.8)
        + p('M8 62v16c0 8 23 14 52 14s52-6 52-14V62Z', R) + '<ellipse cx="60" cy="62" rx="52" ry="15" fill="' + K + '"/>' + cake(35, 59) + cake(63, 55) + cake(58, 67) + cake(87, 61);
    },
    drawer: function () { // an open drawer of chocolates
      var s = '', shapes = [[R, 0], [B, 1], [M, 0], [W, 1], [B, 0], [W, 0], [R, 1], [B, 1], [M, 1], [R, 0], [B, 0], [W, 1]], i, x, y;
      for (i = 0; i < 12; i++) { x = 27 + (i % 4) * 22 + (i < 4 ? 0 : 0); y = 24 + Math.floor(i / 4) * 14.5; s += shapes[i][1] ? r(x - 7, y - 4.6, 14, 9.2, shapes[i][0], 2) : '<ellipse cx="' + x + '" cy="' + y + '" rx="7.4" ry="5" fill="' + shapes[i][0] + '"/>'; if (i % 3 === 0) s += l('M' + (x - 3.5) + ' ' + (y + 1) + 'l7-2.4', shapes[i][0] === W || shapes[i][0] === M ? R : W, 1.4); }
      return p('M16 12H104L112 64H8Z', G) + p('M20 15.5H100L106.5 61H13.5Z', C) + s + r(5, 62, 110, 30, B, 2) + r(9, 66, 102, 22, G, 1.5) + r(43, 71, 34, 12, W, 1.5) + l('M50 77h20', R, 1.8) + c(26, 77, 3.4, M) + c(94, 77, 3.4, M);
    },
    'case': function () { // a small trunk with straps; a gold-topped bottle looks out
      return p('M12 44L22 12H98L108 44Z', K) + p('M18 42L26 16H94L102 42Z', R)
        + p('M74 46V34c0-4 5-6 5-12V8h8v14c0 6 5 8 5 12v12Z', B) + p('M78 20c0-7 .5-14 1-16h8c.5 2 1 9 1 16Z', M) + r(77.5, 18, 11, 3, N)
        + p('M22 46c0-12 11-19 23-19s22 7 22 19Z', W) + p('M45 46V27c12 0 22 7 22 19Z', L) + l('M45 46V27', D, 1.6)
        + r(6, 44, 108, 48, B, 4) + r(6, 44, 108, 8, G, 2) + r(24, 44, 10, 48, N) + r(86, 44, 10, 48, N) + r(22, 60, 14, 11, W, 2) + r(84, 60, 14, 11, W, 2) + r(26, 63, 6, 5, B) + r(88, 63, 6, 5, B) + l('M49 66c0-9 22-9 22 0', M, 4.6) + r(46, 64, 6, 7, N) + r(68, 64, 6, 7, N);
    },
    share: function () { // a flat box of madeleines
      function shell(x, y) { return p('M' + x + ' ' + (y + 9) + 'c-7-1-10-7-8.6-12.5S-4 -11 ' + x + ' ' + (y - 11) + 's9.400 3 8.600 7.500S' + (x + 7) + ' ' + (y + 8) + ' ' + x + ' ' + (y + 9) + 'Z', M).replace(/c-7-1-10-7-8.6-12.5S-4 -11 [\d.]+ [\d.-]+/, 'C' + (x - 7) + ' ' + (y + 8) + ' ' + (x - 11) + ' ' + (y + 1) + ' ' + (x - 9) + ' ' + (y - 5) + 'S' + (x - 4) + ' ' + (y - 11) + ' ' + x + ' ' + (y - 11)) + l('M' + x + ' ' + (y + 6) + 'V' + (y - 7) + 'M' + (x - 3) + ' ' + (y + 5) + 'L' + (x - 5.5) + ' ' + (y - 5) + 'M' + (x + 3) + ' ' + (y + 5) + 'L' + (x + 5.5) + ' ' + (y - 5), N, 1.5); }
      return p('M10 10H110V28H10Z', D) + p('M14 13H106V28H14Z', C) + l('M38 20.5H82', B, 2) + p('M6 28H114V80H6Z', W) + r(6, 28, 108, 52, C) + r(10, 32, 100, 46, W) + shell(24, 45) + shell(48, 45) + shell(72, 45) + shell(96, 45) + shell(24, 67) + shell(48, 67) + shell(72, 67) + shell(96, 67) + p('M6 78H114V92H6Z', G) + r(46, 82, 28, 6, W, 1);
    }
  };
  HD.art = function (kind) { return svg(120, 96, (HD.ART[kind] || HD.ART.crate)(), 'art'); };

  /* ---------- bakers' twine: white string with a red twist ---------- */
  HD.twine = function (d) { return '<path d="' + d + '" class="tw-o"/><path d="' + d + '" class="tw-w"/><path d="' + d + '" class="tw-r"/>'; };
  /* the little loop that ties a tag through its hole */
  HD.loop = function () { return svg(27, 44, HD.twine('M13.500 40C4 30 2 12 9 5C14 0 23 4 22 14C21 24 17 32 13.500 40'), 'loop'); };
  /* the bow. Parts are separate so that it can tie itself */
  HD.bow = function (cls) {
    return svg(128, 84, '<path class="bw-t1" d="M60 42C56 56 44 66 32 78L45 76L49 83C58 72 65 58 67 46Z" fill="' + R + '"/><path class="bw-t2" d="M68 42C72 56 84 66 96 78L83 76L79 83C70 72 63 58 61 46Z" fill="' + K + '"/>'
      + '<path class="bw-l1" d="M64 40C48 16 14 8 12 28S46 54 64 40" fill="none" stroke="' + R + '" stroke-width="11" pathLength="100"/><path class="bw-l2" d="M64 40C80 16 114 8 116 28S82 54 64 40" fill="none" stroke="' + R + '" stroke-width="11" pathLength="100"/>'
      + '<path class="bw-s" d="M56 36C46 25 32 19 24 20M72 36C82 25 96 19 104 20" fill="none" stroke="' + K + '" stroke-width="2.400" stroke-linecap="round"/>'
      + '<rect class="bw-k" x="54" y="31" width="20" height="19" rx="5" fill="' + K + '"/>', 'bow ' + (cls || ''));
  };
  HD.ribbon = function (tie) { return '<div class="ribbon' + (tie ? ' tie' : '') + '" aria-hidden="true"><i></i>' + HD.bow() + '</div>'; };
  HD.mark = function () { return svg(34, 34, p('M11 5H31V29H11L3 21V13Z', B) + c(11, 17, 3.4, '#dfeae1') + l('M17 13H27M17 21H24', '#dfeae1', 2.6), 'mark'); };
  HD.icon = {
    check: svg(20, 20, l('M4 10.5L8.500 15L16 5.500', 'currentColor', 2.6), 'ic'), plus: svg(20, 20, l('M10 3.500V16.500M3.500 10H16.500', 'currentColor', 2.4), 'ic'), minus: svg(20, 20, l('M3.500 10H16.500', 'currentColor', 2.4), 'ic'),
    left: svg(20, 20, l('M12.500 4L6.500 10L12.500 16', 'currentColor', 2.4), 'ic'), right: svg(20, 20, l('M7.500 4L13.500 10L7.500 16', 'currentColor', 2.4), 'ic'), up: svg(20, 20, l('M4 12.500L10 6.500L16 12.500', 'currentColor', 2.4), 'ic')
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* site-words.js */
/* HamperDesk: the public page in Traditional Chinese and French. English is in index.html itself. */
HD.SITE = {
  en: { demoNone: 'Type a name to see its tag.' },
  zh: {
    demoNone: '輸入姓名，即可看到禮品牌。', n1: '運作方式', n2: '收費', n3: '常見問題',
    h1: '為香港食品及酒類商店而設：公司送禮訂單，由第一個查詢到最後一張標籤',
    lead: '客戶選好禮籃，從 Excel 貼上名單。你便得到中英對照報價單、心意卡、地址標籤和包裝清單。', cta1: '觀看一分鐘影片（英語）', cta2: '試用工具',
    demoLab: '客戶傳來的名單。你可以更改，或貼上自己的名單。', demoGo: '在工具中開啟這份名單', demoHint: '示範資料：人物和地址均屬虛構。你輸入的內容只留在你的瀏覽器。',
    howH: '一張訂單，兩方各做甚麼', lane1: '你的客戶', lane2: '你的店舖',
    s1h: '選擇禮品', s1p: '你的產品，你的價錢。批量優惠和按地區計的送貨費會即時計算。', s2h: '貼上名單', s2p: '從 Excel 直接貼上，欄位次序不限。每一行會分成姓名、公司、電話、地址、地區和賀詞。',
    s3h: '補回欠缺的資料', s3p: '電話只有 7 個位、沒有樓層或室號、地區不存在、同一人出現兩次、賀詞太長。每個問題都標示在該張禮品牌上，即場修改。', s4h: '選擇日期', s4p: '按你的截單規則，太早的日子不能選。星期日是否送貨由你決定，公眾假期會標明。', s5h: '收到報價單', s5p: '逐項列明，中英對照，可列印、儲存為 PDF 或用 WhatsApp 傳送。',
    s6h: '確認訂單', s6p: '所有訂單都在同一個訂單板上：新訂單、已報價、已確認、已包裝、已送達。如有資料欠缺，按一下便寫好查詢訊息。', s7h: '包裝', s7p: '每個送貨日一份清單：從貨架取出甚麼、每款禮品多少盒，以及每位收件人一行，包好便剔。', s8h: '列印標籤和心意卡', s8p: '配合常見 A4 標籤紙的地址標籤、可剪下的心意卡，以及速遞公司可用 Excel 開啟的名單。', seeShop: '查看店舖頁面',
    seaH: '三個節日，倒數日期已算好', seaP: '以下日期使用示範設定：準備訂單需三個工作天，最後送貨日為節日前兩天。你可以在工具內改成自己的規則。', planH: '春天較清閒，最適合準備',
    p1h: '三月底前', p1p: '我們談 20 分鐘，由你決定。', p2h: '四月至五月', p2p: '我們輸入你的禮品、價錢、送貨費和截單日數。', p3h: '六月', p3p: '你用去年的兩張訂單測試。', p4h: '七月', p4p: '在你的中秋目錄推出之前正式啟用。',
    priceH: '收費', pr1: '首兩間店舖：設定及一個完整節日', pr1p: '開始時付 HK$4,900，啟用時付 HK$4,900。節日可選農曆新年、中秋或聖誕。', pr2: '其後每個節日', pr3: '節日之間的維護（自由選擇）', month: '每月',
    getH: '已包括', g1: '輸入並核對你的禮品、價錢、送貨費和日期。', g2: '客戶頁面使用你的店名和顏色，備有中文、英文和法文。', g3: '標籤和卡按你現用的紙張設定。', g4: '客戶使用之前，先用你的兩張舊訂單測試。', g5: '節日期間更改產品、價錢和日期。', g6: '程式碼和帳戶均歸你所有。',
    askH: '細心的買家會問', q1: '這是已完成的工具，還是概念圖？', a1: '你試用的是真正的工具：價錢、檢查、報價單、標籤和檔案全部可用。示範中雙方在同一部裝置上，訂單以檔案或 WhatsApp 訊息傳送。在你的版本，客戶開啟連結，訂單經你名下的網上帳戶送到你的訂單板。這部分由我們在設定期間製作。',
    q2: '我需要更改網站嗎？', a2: '不需要。只要在你的公司送禮頁面加一條連結，或用 WhatsApp、電郵傳給客戶。', q3: '客戶的名單存放在哪裡？', a3: '名單有姓名、電話和地址，需要小心處理。在示範中，資料只留在你的瀏覽器。在你的版本，資料存放在屬於你店舖的帳戶，節日過後可以刪除。',
    q4: '工具會核實地址是否存在嗎？', a4: '不會。工具按固定規則檢查地址：有沒有樓層或室號、地區是否已知、電話位數是否正確。它不能知道收件人是否仍在該公司工作。', q5: '可以收款嗎？', a5: '不可以。報價單會列出你要求的訂金，收款方式和現在一樣。', q6: '適用於哪間速遞公司？', a6: '任何接受試算表名單的速遞公司。我們會在設定期間按你的速遞公司的表格調整欄位。',
    q7: '我們售賣酒類，也適用嗎？', a7: '含酒類的訂單會以中英文顯示香港店舖所用的告示，客戶須先確認已年滿 18 歲才可傳送。這並非法律意見。', q8: '你需要我們提供甚麼？', a8: '價目表、送貨費、截單日數，以及兩張舊訂單作測試。', q9: '你畢業後怎麼辦？', a9: '我們約於 2027 年 9 月離開香港。HamperDesk 在網上運作，使用你自己的帳戶，我們可以遙距維護。設定工作會在那之前早早完成。',
    whoH: '製作人', whoP: 'HamperDesk 是新產品，你會是首批客戶之一，所以首個價錢較低。我們是香港一間很小的公司，由一名中學最後一年的學生營運。我們為你製作的一切，包括帳戶，都歸你所有。', conH: '想像一下換成你的禮品', conP: '我們可以用 20 分鐘示範給你看，親身或通話均可。如果對你沒有用，我們會直說。', mail: '寫信給我們', copy: '複製電郵地址', foot: '與 WhatsApp 及 Microsoft Excel 並無關連。'
  },
  fr: {
    demoNone: 'Tapez un nom pour voir son étiquette.', n1: 'Fonctionnement', n2: 'Prix', n3: 'Questions',
    h1: 'Les commandes de cadeaux d\'entreprise des épiceries fines et cavistes de Hong Kong, du premier message à la dernière étiquette',
    lead: 'Votre client choisit les coffrets et colle sa liste de noms depuis Excel. Vous recevez le devis en anglais et en chinois, les cartes, les étiquettes d\'adresse et la liste de préparation.', cta1: 'Voir le film d\'une minute (en anglais)', cta2: 'Essayer l\'outil',
    demoLab: 'La liste d\'un client, telle qu\'elle arrive. Modifiez-la, ou collez la vôtre.', demoGo: 'Ouvrir cette liste dans l\'outil', demoHint: 'Exemple : ces personnes et ces adresses sont inventées. Ce que vous tapez reste dans votre navigateur.',
    howH: 'Une commande, vue des deux côtés', lane1: 'Ce que fait votre client', lane2: 'Ce que vous faites',
    s1h: 'Il choisit les coffrets', s1p: 'Vos produits, vos prix. Votre remise de volume et la livraison par quartier se calculent au fur et à mesure.', s2h: 'Il colle sa liste', s2p: 'Directement depuis Excel, colonnes dans n\'importe quel ordre. Chaque ligne est répartie en nom, société, téléphone, adresse, quartier et message.',
    s3h: 'Il corrige ce qui manque', s3p: 'Un téléphone à 7 chiffres, pas d\'étage, un quartier qui n\'existe pas, deux fois la même personne, un message trop long pour la carte. Chaque oubli se voit sur son étiquette et se corrige au même endroit.', s4h: 'Il choisit le jour', s4p: 'Votre propre délai bloque les jours trop proches. Le dimanche, c\'est vous qui décidez. Les jours fériés sont marqués.', s5h: 'Il reçoit le devis', s5p: 'Ligne par ligne, en anglais et en chinois traditionnel, à imprimer, à enregistrer en PDF ou à envoyer par WhatsApp.',
    s6h: 'Vous confirmez', s6p: 'Toutes les commandes sont sur un seul tableau : nouvelle, devis envoyé, confirmée, emballée, livrée. S\'il manque un détail, une touche écrit le message qui le demande.', s7h: 'Vous emballez', s7p: 'Une liste par jour de livraison : quoi prendre en rayon, combien de coffrets de chaque, et une case à cocher par personne.', s8h: 'Vous imprimez étiquettes et cartes', s8p: 'Des étiquettes pour les planches A4 courantes, des cartes à découper, et une liste que votre coursier ouvre dans Excel.', seeShop: 'Voir le côté boutique',
    seaH: 'Trois saisons, avec les dates calculées à rebours', seaP: 'Ces dates suivent les réglages de l\'exemple : trois jours ouvrés pour préparer une commande et une dernière livraison deux jours avant la fête. Dans l\'outil, vous mettez les vôtres.', planH: 'Le printemps est calme : c\'est le moment de s\'y préparer',
    p1h: 'D\'ici fin mars', p1p: 'Nous en parlons 20 minutes, et vous décidez.', p2h: 'Avril et mai', p2p: 'J\'installe vos coffrets, vos prix, vos frais de livraison et vos délais.', p3h: 'Juin', p3p: 'Vous l\'essayez avec deux commandes de l\'an dernier.', p4h: 'Juillet', p4p: 'Tout est en ligne avant l\'envoi de votre catalogue de la mi-automne.',
    priceH: 'Prix', pr1: 'Les deux premières boutiques : installation et une saison complète', pr1p: 'HK$4,900 au départ, HK$4,900 à la mise en ligne. Une saison, c\'est le Nouvel an chinois, la mi-automne ou Noël.', pr2: 'Ensuite, par saison', pr3: 'Suivi entre les saisons, si vous le souhaitez', month: 'par mois',
    getH: 'Ce qui est compris', g1: 'Vos coffrets, prix, frais de livraison et dates, installés et vérifiés.', g2: 'Le nom et les couleurs de votre boutique sur la page de vos clients, en anglais, en chinois et en français.', g3: 'Des étiquettes et des cartes réglées sur les planches que vous achetez déjà.', g4: 'Un essai avec deux de vos anciennes commandes, avant qu\'un client ne la voie.', g5: 'Les changements de produits, de prix et de dates pendant la saison.', g6: 'Le code et les comptes, à votre nom.',
    askH: 'Les questions d\'un acheteur prudent', q1: 'Est-ce terminé, ou est-ce une maquette ?', a1: 'L’outil que vous essayez est réel : les prix, les vérifications, le devis, les étiquettes et les fichiers fonctionnent. Dans la démonstration, les deux côtés sont sur un seul appareil et la commande voyage en fichier ou par message WhatsApp. Dans votre version, votre client ouvre un lien et la commande arrive sur votre tableau par un compte en ligne à votre nom. Nous construisons cette partie pendant l’installation.',
    q2: 'Dois-je changer mon site ?', a2: 'Non. Vous placez un lien sur votre page de cadeaux d\'entreprise, ou vous l\'envoyez par WhatsApp ou par e-mail.', q3: 'Où sont gardées les listes de mes clients ?', a3: 'Elles contiennent des noms, des téléphones et des adresses : il faut en prendre soin. Dans la démonstration, elles restent dans votre navigateur. Dans votre version, elles sont dans un compte qui appartient à votre boutique, et vous pouvez les supprimer après la saison.',
    q4: 'L\'outil vérifie-t-il que l\'adresse existe ?', a4: 'Non. Il contrôle chaque adresse avec des règles fixes : un étage ou un appartement, un quartier connu, un téléphone avec le bon nombre de chiffres. Il ne peut pas savoir si la personne travaille encore là.', q5: 'Peut-on payer en ligne ?', a5: 'Non. Le devis indique l\'acompte que vous demandez. Vous êtes payé comme aujourd\'hui.', q6: 'Avec quel coursier fonctionne-t-il ?', a6: 'Avec tout coursier qui accepte une liste dans un tableur. Pendant l’installation, nous réglons les colonnes sur son formulaire.',
    q7: 'Nous vendons du vin. Est-ce prévu ?', a7: 'Une commande avec du vin affiche l\'avis que les commerces de Hong Kong présentent, dans les deux langues, et le client confirme qu\'il a 18 ans ou plus avant de l\'envoyer. Ceci n\'est pas un conseil juridique.', q8: 'De quoi avez-vous besoin ?', a8: 'De votre liste de prix, de vos frais de livraison, de vos délais et de deux anciennes commandes pour l\'essai.', q9: 'Que se passe-t-il à la fin de votre année scolaire ?', a9: 'Nous quittons Hong Kong vers septembre 2027. HamperDesk fonctionne en ligne, dans vos propres comptes, et nous pouvons nous en occuper à distance. L’installation est terminée bien avant.',
    whoH: 'Qui est derrière', whoP: 'HamperDesk est nouveau : vous seriez l’un des premiers clients, et c’est pour cela que le premier prix est plus bas. Nous sommes une très petite entreprise de Hong Kong, tenue par un élève de terminale. Tout ce que nous construisons pour vous vous appartient, comptes compris.', conH: 'Imaginez-le avec vos coffrets', conP: 'Nous pouvons vous le montrer en 20 minutes, sur place ou par appel. S’il ne vous est pas utile, nous vous le dirons.', mail: 'Nous écrire', copy: 'Copier l\'adresse', foot: 'Sans lien avec WhatsApp ni Microsoft Excel.'
  }
};
;
/* site.js */
/* HamperDesk: the public page. The list at the top is read by the same rules as the tool. */
(function (root) {
  'use strict';
  var HD = root.HD, D = document, SHOP = HD.sampleShop(), W = HD.SITE, english = {};
  function $(s) { return D.querySelector(s); }
  function h(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function w(k) { return (W[HD.lang] && W[HD.lang][k]) || W.en[k] || english[k]; }
  var calm = root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LIST = [HD.SAMPLE_LIST[1], HD.SAMPLE_LIST[5], HD.SAMPLE_LIST[2], HD.SAMPLE_LIST[12]].map(function (r) { return r.slice(0, 5).join('\t'); }).join('\n');

  /* ---------- the list at the top turning into tags ---------- */
  function read(text) { var o = HD.newOrder(), r = HD.readList(text, SHOP); o.people = r.people; return { people: r.people, bad: HD.check(o, SHOP) }; }
  function tag(p, bad) {
    var d = HD.district(p.district);
    return '<li class="tag dt' + (bad ? ' todo' : '') + '"><span class="hole"></span>' + (bad ? '' : HD.loop()) + '<p class="n serif">' + (h(p.name) || HD.t('noName')) + '</p><p class="c">' + h(p.company) + '</p><p class="d">' + h(d ? (HD.lang === 'zh' ? d.zh : d.en) : p.district) + '</p>' + (bad ? '<p class="x">' + HD.t('s_' + bad[0].k, { row: bad[0].row }) + '</p>' : '') + '</li>';
  }
  function drawTags() {
    var x = read($('#list').value), n = x.people.length, b = Object.keys(x.bad).length;
    $('#dtags').innerHTML = x.people.slice(0, 6).map(function (p) { return tag(p, x.bad[p.id]); }).join('');
    $('#dsay').textContent = n ? HD.t('persons', { n: n }) + ', ' + (b ? HD.t('toFix', { n: b }) : HD.t('ready', { n: n })) : w('demoNone');
    $('#dgo').href = n && n <= 60 && $('#list').value !== LIST ? 'app.html#list=' + encodeURIComponent($('#list').value.slice(0, 12000)) : 'app.html#people';
  }
  function fly() { // once, on arrival: each row leaves the sheet and becomes a tag
    var box = $('#demo').getBoundingClientRect(), from = $('#list').getBoundingClientRect(), rows = LIST.split('\n');
    Array.prototype.forEach.call(D.querySelectorAll('#dtags .tag'), function (el, i) {
      var r = el.getBoundingClientRect(), g = D.createElement('div'), cut = 'polygon(X 0,calc(100% - X) 0,100% X,100% 100%,0 100%,0 X)', wait = 900 + i * 260;
      g.className = 'gh' + (el.classList.contains('todo') ? ' todo' : ''); g.textContent = rows[i].replace(/\t/g, '   '); $('#demo').appendChild(g); g.setAttribute('aria-hidden', 'true');
      g.animate([{ left: '1px', top: from.top - box.top + 9 + i * 30 + 'px', width: from.width - 2 + 'px', height: '28px', clipPath: cut.replace(/X/g, '0px'), opacity: 0, offset: 0 }, { left: '1px', top: from.top - box.top + 9 + i * 30 + 'px', width: from.width - 2 + 'px', height: '28px', clipPath: cut.replace(/X/g, '0px'), opacity: 1, offset: .12, easing: 'cubic-bezier(.45,.05,.2,1)' },
        { left: r.left - box.left + 'px', top: r.top - box.top + 'px', width: r.width + 'px', height: r.height + 'px', clipPath: cut.replace(/X/g, '18px'), opacity: 1, color: 'transparent', offset: 1 }], { duration: 950, delay: wait, fill: 'both' });
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: wait + 900, fill: 'backwards' }).onfinish = function () { g.remove(); };
      var lp = el.querySelector('.loop'); if (lp) lp.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { duration: 350, delay: wait + 1050, fill: 'backwards' });
    });
  }

  /* ---------- small true pictures of the tool, drawn from the same sample ---------- */
  function leaf(d) { var f = HD.lang === 'fr' ? 'fr' : 'en', red = HD.HOLIDAYS[d] || HD.dow(d) === 0; return '<div class="leaf' + (red ? ' red' : '') + '"><span>' + HD.monthOnly(d, f) + ' <span lang="zh-Hant">' + HD.monthOnly(d, 'zh') + '</span></span><b>' + (+d.slice(8)) + '</b><span>' + HD.dayName(HD.dow(d), f) + ' <span lang="zh-Hant">' + HD.dayName(HD.dow(d), 'zh') + '</span></span></div>'; }
  function figures() {
    var t = HD.t, o = HD.newOrder(), p, x, i, L = HD.SAMPLE_LIST, days = '', nm = function (n) { return h(HD.nm(SHOP.products[n].name)); };
    o.items = { p1: 18, p2: 6 }; o.people = HD.readList(HD.sampleText(), SHOP).people.filter(function (q) { return q.row !== 19; }); o.people[11].district = 'Causeway Bay'; p = HD.price(o, SHOP);
    $('#fig1').innerHTML = '<div class="fig-shelf"><div>' + HD.art('crate') + '<b>18</b></div><div>' + HD.art('pair') + '<b>6</b></div><div>' + HD.art('moon') + '</div></div><p class="fig-sum"><span>' + t('volume', { from: 10, pct: '3%' }) + '</span><span class="num">' + HD.money(-p.off, true) + '</span></p>';
    $('#fig2').innerHTML = '<table class="cells"><tbody><tr class="hd"><td></td><td>Name</td><td>Tel</td><td>District</td></tr>' + [2, 3, 4].map(function (n) { return '<tr><td>' + n + '</td><td>' + h(L[n][0]) + '</td><td>' + L[n][2] + '</td><td>' + L[n][4] + '</td></tr>'; }).join('') + '</tbody></table>';
    x = read(LIST); $('#fig3').innerHTML = '<ul class="pair-t">' + tag(x.people[1], x.bad[x.people[1].id]) + tag(Object.assign({}, x.people[1], { phone: '0000 0005' }), null) + '</ul>';
    for (i = 0; i < 7; i++) days += '<small>' + HD.dayName(i, HD.lang, true) + '</small>';
    for (i = 5; i < 12; i++) days += '<span class="' + (i === 5 ? 'red' : i < 8 ? 'no' : i === 9 ? 'ok' : '') + '">' + i + '</span>'; // week of 5 to 11 September 2027
    $('#fig4').innerHTML = '<div class="week">' + days + '</div>';
    $('#fig5').innerHTML = '<div class="mini-q" lang="en"><p><span>Quotation <span lang="zh-Hant">報價單</span></span><span>QL-0107</span></p>' + p.lines.map(function (l) { return '<p><span>' + l.q + ' × ' + h(l.name[0]) + ' <span lang="zh-Hant">' + l.name[1] + '</span></span><span class="num">' + HD.money(l.amount, true) + '</span></p>'; }).join('') + '<p><span>Volume price <span lang="zh-Hant">批量優惠</span></span><span class="num">' + HD.money(-p.off, true) + '</span></p><p><span>Cards and delivery <span lang="zh-Hant">心意卡及送貨</span></span><span class="num">' + HD.money(p.cards + p.delivery, true) + '</span></p><p><span>Total <span lang="zh-Hant">總額</span></span><span class="num">' + HD.money(p.total) + '</span></p></div>';
    $('#fig6').innerHTML = '<div class="tag fig-o" id="fig-o"><span class="hole"></span>' + HD.loop() + '<p class="r">QL-0107</p><p class="n serif">Teapot Harbour Media</p>' + HD.ribbon(false) + '<p class="s"><span>' + t('boxes', { n: 24 }) + '</span><span class="num">' + HD.money(p.total) + '</span></p></div>';
    $('#fig7').innerHTML = '<ul class="docket fig-pull">' + [[18, 0, 0], [18, 0, 2], [6, 1, 0], [6, 1, 1]].map(function (y) { return '<li><b>' + y[0] + '</b> ' + h(HD.inside(SHOP.products[y[1]].has[y[2]])) + '</li>'; }).join('') + '</ul>';
    $('#fig8').innerHTML = '<div class="fig-pr"><div class="lab"><i>QL-0107, 1</i><b>Elaine Kwok</b>Ninefold Marsh Solicitors<br>18/F, Kingfisher House, 210 Tidewater Road<br><strong>Sheung Wan <span lang="zh-Hant">上環</span></strong><br>0000 0001</div><div class="tag gc"><span class="hole"></span>' + t('cardTo', { name: 'Elaine Kwok' }) + '<b>' + h(HD.SAMPLE_MESSAGE) + '</b>' + h(HD.SAMPLE_FROM) + '</div></div>';
    $('#fests').innerHTML = HD.SEASONS.map(function (s) { var q = HD.seasonPlan(s.date, SHOP); return '<li>' + leaf(s.date) + '<div><h3>' + h(HD.nm(s.name)) + '</h3><dl><div><dt>' + t('d_cat') + ' </dt><dd>' + HD.date(q.catalogue, 'plain') + '</dd></div><div><dt>' + t('d_order') + ' </dt><dd>' + HD.date(q.order, 'plain') + '</dd></div><div><dt>' + t('d_last') + ' </dt><dd>' + HD.date(q.last, 'plain') + '</dd></div></dl></div></li>'; }).join('');
    $('#bow').innerHTML = '<i></i>' + HD.bow();
  }

  /* ---------- language ---------- */
  Array.prototype.forEach.call(D.querySelectorAll('[data-w]'), function (e) { english[e.getAttribute('data-w')] = e.textContent; });
  function setLang(l, keep) {
    HD.lang = l; D.documentElement.lang = HD.LANGS[l]; if (keep) try { localStorage.setItem('hamperdesk.lang', l); } catch (e) { /* private window: not remembered */ }
    Array.prototype.forEach.call(D.querySelectorAll('[data-w]'), function (e) { var k = e.getAttribute('data-w'); e.textContent = w(k.replace(/^(cta\d)b$/, '$1')); });
    Array.prototype.forEach.call(D.querySelectorAll('.langs button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l)); });
    figures(); drawTags();
  }
  var q = (location.search.match(/[?&]lang=(en|zh|fr)/) || [])[1], kept = null, nav = (navigator.language || 'en').toLowerCase(); try { kept = localStorage.getItem('hamperdesk.lang'); } catch (e) { kept = null; }
  $('#list').value = LIST; setLang(q || (HD.W[kept] ? kept : '') || (nav.indexOf('fr') === 0 ? 'fr' : nav.indexOf('zh') === 0 ? 'zh' : 'en'));
  D.querySelector('.langs').addEventListener('click', function (e) { var l = e.target.getAttribute('data-lang'); if (l) setLang(l, true); });
  $('#list').addEventListener('input', drawTags);
  if (!calm && $('#list').animate) D.fonts && D.fonts.ready ? D.fonts.ready.then(fly) : fly();

  /* the ribbon ties itself when it comes into view */
  if (!calm && root.IntersectionObserver) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); var r = e.target.querySelector('.ribbon') || e.target; r.classList.add('tie'); } }); }, { threshold: .6 }); io.observe($('#fig-o')); io.observe($('#bow')); }

  /* ---------- contact: the address is put together here so that robots do not collect it ---------- */
  function address() { return ['gleplingardquenette', 'gmail.com'].join('@'); }
  $('#mail').addEventListener('click', function () { location.href = 'mailto:' + address() + '?subject=' + encodeURIComponent(HD.t('mailSubject')) + '&body=' + encodeURIComponent(HD.t('mailBody')); });
  $('#copy').addEventListener('click', function () {
    function done(ok) { $('#copied').textContent = (ok ? HD.t('copied') + ': ' : '') + address(); }
    if (navigator.clipboard && root.isSecureContext) navigator.clipboard.writeText(address()).then(function () { done(true); }, function () { done(false); }); else done(false);
  });
})(window);
;