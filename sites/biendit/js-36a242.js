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
/* words-app.js */
/* BienDit, interface words of the tool in English, Simplified Chinese and French */
(function (root) {
  var BD = root.BD = root.BD || {};
  BD.app = {
    en: {
      title: 'The French shelf test | BienDit', home: 'Home', prices: 'Prices', contactNav: 'Contact', langs: 'Language',
      h1: 'The French shelf test', lead: 'Paste the French text of a product page. The red pen marks what a French shopper would notice, and explains it to you.',
      pick: 'Choose a text to mark', mine: 'My own text', sample: 'Sample data', sampleNote: 'Invented product.',
      tMark: 'Marked page', tFix: 'Safe fixes', tNative: 'Rewritten', tList: 'Checklist',
      label: 'Your French product text', ph: 'Paste here. Put the product title on the first line.', go: 'Mark my text', edit: 'Edit the text', clear: 'Clear my data', cleared: 'Your text and your ticks are gone from this browser.',
      privacy: 'Your text stays in your browser. Nothing is uploaded.',
      outof: 'In France 10 is a pass and 16 is very good. The rules stop at 18: the last 2 points are for style, and only a reader can give them.',
      notes: function (n, m) { return n + (n > 1 ? ' kinds of mistakes, ' : ' kind of mistake, ') + m + (m > 1 ? ' marks' : ' mark'); }, none: 'Nothing to mark', noneText: 'The rules found no mistake. They cannot hear whether a sentence sounds natural: for that, a French reader has to read it.',
      tap: 'Tap a red mark to see why.', write: 'Write', del: 'Delete it', all: function (n) { return 'Show all ' + n + ' notes'; }, prev: 'Previous', next: 'Next', close: 'Close', times: function (n) { return n + ' times'; },
      fam: 'Marks by family', famCol: 'Family', famN: 'Marks',
      pdf: 'Save the marked report (PDF)', csv: 'Download the notes (.csv)', copyT: 'Copy the text', copied: 'Copied', txt: 'Download the text (.txt)', copyFail: 'Copy did not work here. Select the text and copy it by hand.',
      fixH: 'Safe fixes, already made', fixP: 'Only what a rule can correct without risk: spaces, quotation marks, numbers, dates, accents. Changes are in pink.', caps: 'Also remove needless capitals (check your brand names)', fixNone: 'There was nothing to fix here.', fixDone: function (n) { return n + (n > 1 ? ' corrections made' : ' correction made'); }, left: function (n) { return n > 0 ? 'Still to rewrite by hand: ' + n + (n > 1 ? ' kinds of mistakes. A rule must not touch them, because the sentence has to change.' : ' kind of mistake. A rule must not touch it, because the sentence has to change.') : 'No rule finds anything else in this text.'; },
      natH: 'The same product, written by a native', natP: 'Same facts, same figures. Tap a red "bien dit" to see why it was written that way.', machine: 'Machine', native: 'Native', natMine: 'Your own text cannot be rewritten by rules. This is one of our samples, to show what a person does with the same facts.', bien: 'bien dit !', whys: 'Why it was written this way', natMark: function (a, b) { return 'Mark from the rules: ' + a + ' before, ' + b + ' after.'; },
      listH: 'What French shoppers expect to find', listP: 'Tick what your shop already has. Written for France. Belgium follows the same EU rules on most points, Switzerland has its own. This is not legal advice.', listN: function (a, b) { return a + ' of ' + b + ' found'; }, look: 'Look for', law: 'Required by law', habit: 'Expected by habit', listPdf: 'Print the checklist',
      askH: 'Want the page rewritten?', askP: 'French is my first language. I check and rewrite your 10 most important product pages for US$600. A copy desk of up to 6,000 words a month costs US$400 a month.', ask: 'Write to Gabriel', addr: 'Copy address', addrOk: 'Address copied', details: 'What you get for each price',
      subj: 'BienDit: my French product page', body: function (m, n) { return 'Hello Gabriel,\n\nI tested a French product page with BienDit.\nMark: ' + m + '/20, ' + n + ' kinds of mistakes.\n\nThe page: (paste the link here)\nWe sell in: (France, Belgium, Switzerland)\n\nCould you look at it?\n'; },
      foot: 'The test uses fixed rules written by hand. It does not send your text anywhere.', rulesAll: function (n) { return 'See all ' + n + ' rules'; }, rulesH: 'Every rule, with an example',
      empty: 'There is no text yet. Paste a French product text, or open a sample.', chinese: 'This looks like Chinese. The test marks French: paste the French version of the page.', english: 'This looks like English. The test marks French: paste the French version of the page.', other: 'This does not look like French, so the mark means little. Paste the French version of the page.', short: 'This is very short. Paste a title and a few lines to get a useful mark.', rubbish: 'There are no words to read here. Paste a French product text.', cut: 'The text is very long. Only the first 20,000 characters were marked.',
      rep: 'Marked report', repText: 'The text', repNotes: 'The notes', repFix: 'The text with safe fixes', repBy: 'Made with the BienDit French shelf test, a set of fixed rules. A person has not read this page.', found: 'Found', why: 'Why', no: 'No.',
      tour: 'Watch the 1-minute tour'
    },
    zh: {
      title: '法语上架小测 | BienDit', home: '首页', prices: '价格', contactNav: '联系', langs: '语言',
      h1: '法语上架小测', lead: '把商品页的法语文字贴进来。红笔会标出法国顾客一眼就能看出的问题，并用中文告诉您原因。',
      pick: '选择要批改的文字', mine: '我自己的文字', sample: '示例数据', sampleNote: '品牌和文字均为虚构。',
      tMark: '红笔批改', tFix: '安全修正', tNative: '母语改写', tList: '店铺清单',
      label: '您的法语商品文字', ph: '贴在这里，第一行放商品标题。', go: '开始批改', edit: '修改文字', clear: '清除我的数据', cleared: '您的文字和勾选已从本浏览器删除。',
      privacy: '文字只留在您的浏览器里，不会上传。',
      outof: '法国学校满分 20 分，10 分及格，16 分算很好。规则最多给 18 分：最后 2 分是文笔，只有真人读者才能给。',
      notes: function (n, m) { return n + ' 类问题，共 ' + m + ' 处'; }, none: '没有要改的地方', noneText: '规则没有找到错误。但规则听不出句子是否自然，这一点还需要法国读者来读。',
      tap: '点一下红色标记，看看为什么。', write: '改成', del: '删掉', all: function (n) { return '显示全部 ' + n + ' 条批注'; }, prev: '上一条', next: '下一条', close: '关闭', times: function (n) { return n + ' 处'; },
      fam: '各类问题数量', famCol: '类别', famN: '处数',
      pdf: '保存批改报告（PDF）', csv: '下载批注表格（.csv）', copyT: '复制文字', copied: '已复制', txt: '下载文字（.txt）', copyFail: '这里无法自动复制，请手动选中文字复制。',
      fixH: '可以放心改的，已经改好', fixP: '只改规则能准确判断的内容：空格、引号、数字、日期、重音符号。改动处标为粉色。', caps: '同时去掉多余的大写（请核对品牌名）', fixNone: '这里没有需要修正的地方。', fixDone: function (n) { return '已修正 ' + n + ' 处'; }, left: function (n) { return n > 0 ? '还有 ' + n + ' 类问题要人工改写。规则不该动它们，因为整句话都要换。' : '规则在这段文字里找不到其他问题了。'; },
      natH: '同一件商品，由母语者来写', natP: '事实和数字完全相同。点一下红色的 "bien dit"（说得好），看看为什么这样写。', machine: '机器翻译', native: '母语改写', natMine: '您自己的文字无法靠规则改写。这里是一份示例，让您看看同样的内容由人来写是什么样子。', bien: 'bien dit !', whys: '为什么这样写', natMark: function (a, b) { return '规则评分：改写前 ' + a + ' 分，改写后 ' + b + ' 分。'; },
      listH: '法国顾客希望在店里看到的内容', listP: '勾选您的店铺已经具备的项目。本清单针对法国。比利时大多适用同样的欧盟规定，瑞士有自己的规定。以下内容不是法律意见。', listN: function (a, b) { return b + ' 项中已有 ' + a + ' 项'; }, look: '页面上的法语写法', law: '法律要求', habit: '顾客习惯', listPdf: '打印清单',
      askH: '想把页面改写好？', askP: '法语是我的母语。检查并改写您最重要的 10 个商品页：600 美元。每月代写，最多 6,000 词：每月 400 美元。', ask: '写邮件给 Gabriel', addr: '复制邮箱地址', addrOk: '地址已复制', details: '每种价格包含什么',
      subj: 'BienDit：我的法语商品页', body: function (m, n) { return '您好，Gabriel：\n\n我用 BienDit 测了一个法语商品页。\n得分：' + m + '/20，' + n + ' 类问题。\n\n页面链接：\n我们的销售国家：（法国、比利时、瑞士）\n\n可以帮忙看一下吗？\n'; },
      foot: '小测使用人工编写的固定规则，不会把您的文字发送到任何地方。', rulesAll: function (n) { return '查看全部 ' + n + ' 条规则'; }, rulesH: '全部规则和例子',
      empty: '还没有文字。请贴入一段法语商品文字，或打开一个示例。', chinese: '这看起来是中文。小测只批改法语，请贴入页面的法语版本。', english: '这看起来是英语。小测只批改法语，请贴入页面的法语版本。', other: '这看起来不是法语，分数没有参考意义。请贴入页面的法语版本。', short: '文字太短。请贴入标题和几行介绍，分数才有参考价值。', rubbish: '这里没有可以读的词。请贴入法语商品文字。', cut: '文字太长，只批改了前 20,000 个字符。',
      rep: '批改报告', repText: '原文', repNotes: '批注', repFix: '安全修正后的文字', repBy: '由 BienDit 法语上架小测的固定规则生成，未经真人阅读。', found: '原文', why: '原因', no: '编号',
      tour: '观看 1 分钟演示'
    },
    fr: {
      title: 'Le test du rayon français | BienDit', home: 'Accueil', prices: 'Tarifs', contactNav: 'Contact', langs: 'Langue',
      h1: 'Le test du rayon français', lead: 'Collez le texte français d’une fiche produit. Le stylo rouge marque ce qu’un client français remarquerait, et explique pourquoi.',
      pick: 'Choisir un texte à corriger', mine: 'Mon texte', sample: 'Exemple', sampleNote: 'Produit inventé.',
      tMark: 'Copie', tFix: 'Corrections', tNative: 'Réécriture', tList: 'Liste',
      label: 'Votre texte produit en français', ph: 'Collez ici. Mettez le titre du produit sur la première ligne.', go: 'Corriger mon texte', edit: 'Modifier le texte', clear: 'Effacer mes données', cleared: 'Votre texte et vos coches sont effacés de ce navigateur.',
      privacy: 'Votre texte reste dans votre navigateur. Rien n’est envoyé.',
      outof: 'La moyenne est à 10, et 16 vaut « très bien ». Les règles s’arrêtent à 18 : les 2 derniers points sont pour le style, et seul un lecteur peut les donner.',
      notes: function (n, m) { return n + (n > 1 ? ' types d’erreurs, ' : ' type d’erreur, ') + m + (m > 1 ? ' marques' : ' marque'); }, none: 'Rien à corriger', noneText: 'Les règles n’ont trouvé aucune erreur. Elles n’entendent pas si une phrase sonne juste : pour cela, il faut un lecteur français.',
      tap: 'Touchez une marque rouge pour savoir pourquoi.', write: 'Écrire', del: 'À supprimer', all: function (n) { return 'Afficher les ' + n + ' remarques'; }, prev: 'Précédente', next: 'Suivante', close: 'Fermer', times: function (n) { return n + ' fois'; },
      fam: 'Marques par famille', famCol: 'Famille', famN: 'Marques',
      pdf: 'Enregistrer la copie corrigée (PDF)', csv: 'Télécharger les remarques (.csv)', copyT: 'Copier le texte', copied: 'Copié', txt: 'Télécharger le texte (.txt)', copyFail: 'La copie n’a pas fonctionné. Sélectionnez le texte et copiez-le à la main.',
      fixH: 'Corrections sûres, déjà faites', fixP: 'Seulement ce qu’une règle peut corriger sans risque : espaces, guillemets, nombres, dates, accents. Les changements sont en rose.', caps: 'Retirer aussi les majuscules inutiles (vérifiez vos noms de marque)', fixNone: 'Il n’y avait rien à corriger ici.', fixDone: function (n) { return n + (n > 1 ? ' corrections faites' : ' correction faite'); }, left: function (n) { return n > 0 ? 'Reste à réécrire à la main : ' + n + (n > 1 ? ' types d’erreurs. Une règle ne doit pas y toucher, car la phrase doit changer.' : ' type d’erreur. Une règle ne doit pas y toucher, car la phrase doit changer.') : 'Aucune règle ne trouve autre chose dans ce texte.'; },
      natH: 'Le même produit, écrit par un francophone', natP: 'Mêmes faits, mêmes chiffres. Touchez un « bien dit » rouge pour savoir pourquoi c’est écrit ainsi.', machine: 'Machine', native: 'Francophone', natMine: 'Des règles ne peuvent pas réécrire votre texte. Voici l’un de nos exemples, pour montrer ce qu’une personne fait des mêmes faits.', bien: 'bien dit !', whys: 'Pourquoi c’est écrit ainsi', natMark: function (a, b) { return 'Note des règles : ' + a + ' avant, ' + b + ' après.'; },
      listH: 'Ce qu’un client français s’attend à trouver', listP: 'Cochez ce que votre boutique a déjà. Liste écrite pour la France. La Belgique suit les mêmes règles européennes sur la plupart des points, la Suisse a les siennes. Ceci n’est pas un conseil juridique.', listN: function (a, b) { return a + ' sur ' + b; }, look: 'À chercher', law: 'Exigé par la loi', habit: 'Attendu par habitude', listPdf: 'Imprimer la liste',
      askH: 'Vous voulez faire réécrire la page ?', askP: 'Le français est ma langue maternelle. Je relis et réécris vos 10 fiches produits les plus importantes pour 600 USD. La rédaction au mois, jusqu’à 6 000 mots, coûte 400 USD par mois.', ask: 'Écrire à Gabriel', addr: 'Copier l’adresse', addrOk: 'Adresse copiée', details: 'Ce que comprend chaque tarif',
      subj: 'BienDit : ma fiche produit en français', body: function (m, n) { return 'Bonjour Gabriel,\n\nJ’ai testé une fiche produit avec BienDit.\nNote : ' + m + '/20, ' + n + ' types d’erreurs.\n\nLa page : (collez le lien ici)\nNous vendons en : (France, Belgique, Suisse)\n\nPouvez-vous la regarder ?\n'; },
      foot: 'Le test utilise des règles fixes écrites à la main. Il n’envoie votre texte nulle part.', rulesAll: function (n) { return 'Voir les ' + n + ' règles'; }, rulesH: 'Toutes les règles, avec un exemple',
      empty: 'Il n’y a pas encore de texte. Collez un texte produit en français, ou ouvrez un exemple.', chinese: 'On dirait du chinois. Le test corrige le français : collez la version française de la page.', english: 'On dirait de l’anglais. Le test corrige le français : collez la version française de la page.', other: 'Ce texte ne ressemble pas à du français, la note ne veut donc pas dire grand-chose.', short: 'C’est très court. Collez un titre et quelques lignes pour une note utile.', rubbish: 'Il n’y a pas de mots à lire ici. Collez un texte produit en français.', cut: 'Le texte est très long. Seuls les 20 000 premiers signes ont été corrigés.',
      rep: 'Copie corrigée', repText: 'Le texte', repNotes: 'Les remarques', repFix: 'Le texte avec les corrections sûres', repBy: 'Fait avec le test du rayon français de BienDit, un ensemble de règles fixes. Personne n’a lu cette page.', found: 'Trouvé', why: 'Pourquoi', no: 'N°',
      tour: 'Voir la visite d’une minute'
    }
  };

  /* The shop checklist. law: 1 = required by French or EU law, 0 = habit. Only points we are sure of. */
  BD.checklist = [
    { id: 'french', law: 1, look: 'Français', en: ['Everything in French', 'Description, instructions, guarantee and invoice must be in French.'], zh: ['全部内容用法语', '商品介绍、说明书、保修条款和发票都必须是法语。'], fr: ['Tout en français', 'Description, mode d’emploi, garantie et facture doivent être en français.'] },
    { id: 'legal', law: 1, look: 'Mentions légales', en: ['Legal notice page', 'Who you are: company name, address, registration number, a way to contact you. Usually in the footer.'], zh: ['法律声明页', '写明您是谁：公司名称、地址、注册号、联系方式。一般放在页脚。'], fr: ['Page de mentions légales', 'Qui vous êtes : raison sociale, adresse, immatriculation, moyen de vous joindre. En général en pied de page.'] },
    { id: 'terms', law: 1, look: 'Conditions générales de vente (CGV)', en: ['Terms of sale', 'In French, easy to open before paying.'], zh: ['销售条款', '用法语写，付款前就能方便地打开。'], fr: ['Conditions générales de vente', 'En français, faciles à ouvrir avant de payer.'] },
    { id: 'ttc', law: 1, look: '29,90 € TTC', en: ['Prices in euros, VAT included', 'The price people see is the price they pay.'], zh: ['欧元含税价', '顾客看到的价格就是付的价格。'], fr: ['Prix en euros, TVA comprise', 'Le prix affiché est le prix payé.'] },
    { id: 'shipping', law: 1, look: 'Livraison : 4,90 €', en: ['Delivery cost before payment', 'Shown before the last step, never as a surprise.'], zh: ['付款前显示运费', '在最后一步之前就写清楚，不能临时冒出来。'], fr: ['Frais de livraison avant le paiement', 'Affichés avant la dernière étape, jamais en surprise.'] },
    { id: 'delay', law: 1, look: 'Livré en 3 à 5 jours ouvrés', en: ['A delivery date or delay', 'Say it plainly, above all if the parcel leaves from Asia.'], zh: ['送达日期或时效', '写清楚，尤其是从亚洲发货的时候。'], fr: ['Une date ou un délai de livraison', 'Dites-le clairement, surtout si le colis part d’Asie.'] },
    { id: 'return', law: 1, look: 'Droit de rétractation : 14 jours', en: ['14 days to change your mind', 'Online buyers may withdraw within 14 days of delivery. A few products are excepted.'], zh: ['14 天无理由退货', '网购顾客收货后 14 天内可以反悔，少数商品例外。'], fr: ['14 jours pour changer d’avis', 'En ligne, le client peut se rétracter dans les 14 jours après la livraison. Quelques produits font exception.'] },
    { id: 'withdraw', law: 1, look: 'Renoncer au contrat ici', en: ['A withdrawal button', 'Since 19 June 2026 a shop must let people withdraw online, free, during the 14 days.'], zh: ['在线退货按钮', '自 2026 年 6 月 19 日起，店铺必须让顾客在 14 天内免费在线取消合同。'], fr: ['Un bouton de rétractation', 'Depuis le 19 juin 2026, le client doit pouvoir se rétracter en ligne, sans frais, pendant les 14 jours.'] },
    { id: 'warranty', law: 1, look: 'Garantie légale de conformité : 2 ans', en: ['The 2-year legal guarantee', 'It exists even if you do not mention it. "12 months" looks like less than the law.'], zh: ['2 年法定保修', '不写也有效。写"12 个月"反而像低于法律。'], fr: ['La garantie légale de 2 ans', 'Elle existe même si vous n’en parlez pas. « 12 mois » paraît en dessous de la loi.'] },
    { id: 'button', law: 1, look: 'Commander et payer', en: ['A clear last button', 'It must say that ordering means paying. "Valider" alone is not enough.'], zh: ['最后的按钮要明确', '必须写明"下单即付款"。只写 "Valider"（确认）不够。'], fr: ['Un dernier bouton clair', 'Il doit dire que commander oblige à payer. « Valider » ne suffit pas.'] },
    { id: 'mediator', law: 1, look: 'Médiateur de la consommation', en: ['Name of the consumer mediator', 'The person a customer can turn to if you do not agree. French sellers must name one.'], zh: ['消费调解员信息', '发生争议时顾客可以求助的人。法国卖家必须写明。'], fr: ['Le nom du médiateur', 'La personne à saisir en cas de désaccord. Un vendeur français doit l’indiquer.'] },
    { id: 'cookies', law: 1, look: 'Tout refuser', en: ['Cookies as easy to refuse as to accept', 'A "Tout refuser" button next to "Tout accepter".'], zh: ['拒绝 Cookie 要和接受一样容易', '在 "Tout accepter" 旁边放 "Tout refuser" 按钮。'], fr: ['Refuser les cookies aussi facilement qu’accepter', 'Un bouton « Tout refuser » à côté de « Tout accepter ».'] },
    { id: 'privacy', law: 1, look: 'Politique de confidentialité', en: ['Privacy page in French', 'What data you keep, why, and how to ask for it.'], zh: ['法语隐私政策', '收集哪些数据、为什么、顾客怎样查询。'], fr: ['Politique de confidentialité en français', 'Quelles données, pourquoi, et comment les demander.'] },
    { id: 'service', law: 0, look: 'Service client', en: ['Customer service that answers in French', 'An email address, opening hours in French time, and a real answer.'], zh: ['用法语回复的客服', '写明邮箱、按法国时间的服务时段，并且真的有人回复。'], fr: ['Un service client qui répond en français', 'Une adresse, des horaires en heure française, et une vraie réponse.'] },
    { id: 'pickup', law: 0, look: 'Livraison en point relais', en: ['Delivery to a pick-up point', 'Many people collect parcels at a shop near home.'], zh: ['自提点取件', '很多法国人习惯到家附近的小店取包裹。'], fr: ['La livraison en point relais', 'Beaucoup de gens retirent leurs colis dans un commerce près de chez eux.'] }
  ];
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
  var BD = root.BD = root.BD || {}, who = ['gleplingard', 'quenette'], at = ['gmail', 'com'];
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