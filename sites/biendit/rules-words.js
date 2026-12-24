/* BienDit rules, part 2: word-for-word translation, wrong words, tone and trust.
   w is the phrase to find, say is what a French shop would write, ex is [wrong, right] and is tested. */
(function (root) {
  var BD = root.BD, L = BD.lex, R = BD.rule, NB = BD.NB;
  function T(id, pts, pen, w, say, ex, en, zh, fr, more) { var o = { w: w, say: say, ex: ex, en: en, zh: zh, fr: fr }; if (pen === 'strike') o.m = 'inutile'; if (more) Object.keys(more).forEach(function (k) { o[k] = more[k]; }); R(id, T.fam, pts, pen, o); }

  /* ---------- Word-for-word translation ---------- */
  T.fam = 'mot';
  T('high-quality', 1, 'wave', '(?:d\'une |de |une )?(?:très |super )?haute qualité|(?:de )?qualité (?:supérieure|premium)', 'inox, coton peigné, verre trempé…', ['Un câble de haute qualité', 'Un câble gainé de nylon'],
    'Every machine-made page says this, so it says nothing. Name the material or the finish.', '每个机翻页面都写"高品质"，等于没说。请写具体材料或做工。', 'Formule vide : nommez plutôt la matière ou la finition.');
  T('perfect-for', 1, 'wave', '(?:est |sont )?parfaite?s? pour', 'pour / fait pour', ['Parfait pour le camping', 'Fait pour le camping'],
    '"Perfect for" translated word by word. French says who it is for, simply: "pour".', '"perfect for / 非常适合"的直译。法语直接用 "pour"。', 'Calque de « perfect for ». « Pour » suffit.');
  T('gift', 1, 'wave', '(?:un |le |les )?cadeaux? (?:parfaite?s?|idéal|idéaux|merveilleux|spécial)(?: pour)?', 'À offrir à…', ['C’est un cadeau idéal pour votre père', 'À offrir à votre père'],
    'The "ideal gift" line is on every imported page. French shops write "À offrir".', '"送礼佳品"式的句子每页都有。法国店铺写 "À offrir"。', 'Formule usée : une boutique écrit « À offrir ».');
  T('design-sense', 1.5, 'wave', '(?:très |plein de |un |une )?(?:design sensation|sensation (?:de|du) (?:design|conception)|sentiment (?:de|du) design|sens de (?:la )?conception)', 'une ligne épurée', ['Très design sensation', 'Une ligne épurée'],
    '设计感 word for word. It means nothing in French. Describe the line or the shape.', '"设计感"的直译，法语里不成话。请描述线条或外形。', 'Calque du chinois : décrivez la ligne ou la forme.');
  T('please-note', 1, 'strike', '(?:veuillez|s\'il vous plaît) noter (?:que|qu\')?|veuillez prêter attention à|remarque importante', 'À noter :', ['Veuillez noter que la couleur varie', 'La couleur varie un peu'],
    '"Please note that" adds nothing. Give the information.', '"请注意"可以删掉，直接写内容。', '« Veuillez noter que » n’apporte rien : donnez l’information.');
  T('brand-new', 1.5, 'strike', '100 ?% (?:tout |flambant )?(?:neufs?|neuves?|nouveau|nouvelle|originale?|authentique|de haute qualité)(?: et (?:de )?haute qualité)?|tout neuf et (?:de )?haute qualité|flambant neuf', '', ['100% tout neuf', 'Garanti 2 ans'],
    'A shop sells new things. Saying "100% brand new" makes people wonder why you say it.', '商店卖的本来就是新货。写"100%全新"反而让人起疑。', 'Une boutique vend du neuf : le préciser éveille le doute.');
  T('suits-for', 1, 'under', 'convien(?:t|nent) (?:parfaitement |très bien )?pour', function (m) { return /nent/i.test(m) ? 'conviennent à' : 'convient à'; }, ['Convient pour les peaux sèches', 'Convient aux peaux sèches'],
    'The verb is "convenir à", never "pour".', '动词搭配是 "convenir à"，不是 "pour"。', 'On dit « convenir à ».');
  T('you-can', 1.25, 'wave', 'vous pouvez(?: également| aussi| facilement)?', 'verbe direct : « Choisissez… »', ['Vous pouvez laver. Vous pouvez plier. Vous pouvez ranger.', 'Il se lave, se plie et se range.'],
    '"You can" again and again. French uses the verb directly: "Choisissez", "Pliez".', '反复用"您可以"。法语直接用动词："Choisissez"、"Pliez"。', '« Vous pouvez » à répétition : le verbe seul est plus vif.', { min: 3, from: 1, m: 'répét.' });
  T('can-be-used', 0.75, 'wave', 'peu(?:t|vent) (?:également |aussi )?être (?:utilisée?s?|appliquée?s?)', 'sert à, s’utilise', ['Il peut être utilisé dehors. Il peut être utilisé comme veilleuse.', 'Il sert dehors et comme veilleuse.'],
    'Heavy passive from English or Chinese. "Il sert à" is lighter.', '"可以被用作"太啰嗦，"Il sert à" 更自然。', 'Passif lourd : « sert à », « s’utilise ».', { min: 2 });
  T('dont-worry', 1, 'strike', 'ne vous inquiétez (?:pas|plus)(?: (?:de|du|des|pour|à propos de))?|(?:pas besoin|plus besoin) de (?:vous|s\') ?inquiéter', '', ['Ne vous inquiétez pas de la pluie', 'Il résiste à la pluie'],
    'When a shop says "don’t worry", people start to. Say what the product does.', '店家说"别担心"，顾客反而开始担心。直接写产品能做什么。', 'Dire « ne vous inquiétez pas » inquiète. Dites ce que fait le produit.');
  T('please-do', 1, 'strike', '(?:s\'il vous plaît|svp),? \\p{L}+(?:er|ir|re|ez|oir)|veuillez (?:s\'il vous plaît|gentiment) \\p{L}+', function (m) { return m.replace(/^(?:s['’]il vous plaît|svp),?\s+|^veuillez (?:s['’]il vous plaît|gentiment)\s+/i, '').replace(/er$/, 'ez').replace(/^./, function (x) { return x.toUpperCase(); }); }, ['S’il vous plaît vérifier la taille', 'Vérifiez la taille'],
    'A French page gives instructions without "please": "Vérifiez la taille".', '法语说明文字不说"请"，直接用命令式："Vérifiez la taille"。', 'Une notice donne ses consignes sans « s’il vous plaît ».');
  T('specification', 0.75, 'under', 'spécification(?: du produit)?(?= ?:)|détails? du produit(?= ?:)|paramètres? du produit', 'Caractéristiques', ['Spécification : 2 kg', 'Caractéristiques'],
    'The French heading is "Caractéristiques".', '法语的标题是 "Caractéristiques"。', 'L’intertitre d’usage est « Caractéristiques ».');
  T('package', 1.5, 'under', '(?:contenu|liste) (?:du|de|d\') ?(?:le )?(?:paquet|colis|emballage|package|paquetage)|(?:le )?(?:paquet|package|emballage) (?:inclus|inclut|comprend|comprenant|contient)|liste de colisage', 'Dans la boîte :', ['Le paquet comprend : un câble', 'Dans la boîte : un câble'],
    '"Package includes" word for word. French writes "Dans la boîte".', '"包装清单"的直译。法语写 "Dans la boîte"。', 'Calque de « package includes » : on écrit « Dans la boîte ».');
  T('as-picture', 1.5, 'under', '(?:comme|selon) (?:le montre(?:nt)? |indiqué sur |illustré sur |montré (?:sur|dans) |affiché sur |sur )?(?:l\'|les |la |des )?(?:image|photo|images|photos)(?: (?:montre|montré|montrée|indique|affichée|ci-dessus))?', 'noir, bleu nuit…', ['Couleur : comme le montre l’image', 'Couleur : bleu nuit'],
    '"As picture shown". Name the colour instead.', '"如图所示"。请直接写颜色名称。', '« Comme sur l’image » ne dit rien : nommez la couleur.');
  T('manual-measure', 1.5, 'wave', '(?:mesures?|mesurées?) (?:manuelles?|manuellement|à la main)|(?:autoriser|autorisez|permettre|permettez|admettre) (?:une |un )?(?:légère |petite )?(?:erreur|différence|déviation|écart)|(?:\\d ?- ?)?\\d+ ?(?:mm|cm) d\'(?:erreur|écart|une erreur)|erreurs? de mesure', 'Dimensions à 1 cm près', ['Veuillez permettre une erreur de mesure', 'Dimensions à 1 cm près'],
    '"Please allow 1-3 cm error". French says "à 1 cm près".', '"手工测量，误差 1-3 厘米"的直译。法语说 "à 1 cm près"。', 'La formule d’usage est « à 1 cm près ».');
  T('monitor', 1.5, 'wave', '(?:à cause|en raison) (?:du |des |de l\'|de la |de )(?:différents? |différentes? |réglages? (?:du |des |de l\'))?(?:moniteurs?|écrans?|lumière|éclairage|prises? de vue)|différents (?:moniteurs|écrans)|moniteurs? différents?', 'La couleur varie un peu d’un écran à l’autre.', ['La couleur change à cause du moniteur', 'La couleur varie un peu d’un écran à l’autre'],
    'The "different monitor" excuse. One short French sentence does it.', '"显示器不同会有色差"的直译。一句简短的法语就够了。', 'Une phrase courte suffit : « La couleur varie un peu d’un écran à l’autre. »');
  T('dear-customer', 1, 'strike', 'chers? (?:clients?|amis?|acheteurs?)|chères? (?:clientes?|amies?)', '', ['Cher acheteur, merci', 'Merci de votre commande'],
    'A product page does not greet people. Delete it.', '商品页不需要称呼"亲"，删掉即可。', 'Une fiche produit ne salue pas : à supprimer.');
  T('humanised', 1.5, 'wave', '(?:design|conception|structure) (?:plus )?humanis(?:é|ée|és|ées)', 'bien pensé', ['Conception humanisée', 'Bien pensé'],
    '人性化设计 word for word. French says "bien pensé".', '"人性化设计"的直译。法语说 "bien pensé"。', 'Calque du chinois : on dit « bien pensé ».');
  T('generous', 1.5, 'wave', '(?:simples?|élégante?s?|belle|beau|mode|classiques?|modernes?|noble) et généreu(?:x|se|ses)', 'sobre et élégant', ['Style simple et généreux', 'Style sobre et élégant'],
    '大方 is not "generous" when you describe an object. Say "sobre et élégant".', '形容物品的"大方"不是 généreux（慷慨）。写 "sobre et élégant"。', 'Un objet n’est pas « généreux » : dites « sobre et élégant ».');
  T('exquisite', 1, 'wave', '(?:artisanat|fabrication|travail|processus|conception|design|finition|emballage|apparence|motif|style|boîte) (?:très )?exquis(?:e|es)?', 'finition soignée', ['Finition exquise', 'Finition soignée'],
    '"Exquis" is for food and perfume. For work well done: "finition soignée".', '"exquis" 用来形容美食或香气。做工精细说 "finition soignée"。', '« Exquis » se dit d’un plat. Pour un objet : « finition soignée ».');
  T('adopts', 1, 'wave', 'adopt(?:e|ent|ant|er) (?:un |une |le |la |l\'|les |des |du |de la |de l\')?(?:tout )?(?:nouveau |' + 'nouvelle |dernier |dernière |double |haute )?(?:moteur|matériaux?|matière|technologie|design|' + 'conception|processus|structure|puce|batterie|système|silicone|acier|tissu|filtre|qualité)', 'équipé de…, en…', ['Il adopte un moteur puissant', 'Il a un moteur puissant'],
    '采用 is not "adopter" here. A product "is fitted with" or "is made of".', '这里的"采用"不是 adopter（领养、采纳）。说 "équipé de" 或 "en"。', 'Un produit n’« adopte » rien : il est équipé de, il est en…');
  T('effectively', 1, 'wave', 'peu(?:t|vent) efficacement', 'verbe seul', ['Il peut efficacement nettoyer', 'Il nettoie bien'],
    '可以有效 word for word. Use the verb alone.', '"可以有效地"的直译。直接用动词。', 'Calque du chinois : le verbe seul suffit.');
  T('experience', 0.75, 'wave', '(?:apport|offr|donn|procur)(?:e|ent|er|ir|era|ant)?(?: vous)? (?:\\p{L}+ ){0,3}expériences?(?: d(?:e|\'))?', 'dites ce que le client sent ou voit', ['Il vous apporte une expérience de nettoyage', 'Il nettoie sans bruit'],
    '"Brings you an experience" is an empty phrase. Say what the person sees or feels.', '"带来……体验"是空话。写顾客真正能看到、感受到的。', 'Formule creuse : dites ce que la personne voit ou ressent.');
  T('easier-life', 1, 'wave', '(?:rend|rendre|rendent|rendra|rendez) (?:votre|la) vie (?:plus )?\\p{L}+|améliorer? (?:votre|la) qualité de vie|profitez de (?:la|votre) vie', 'vous simplifie la vie', ['Il rend votre vie plus facile', 'Il vous simplifie la vie'],
    'The French idiom is "vous simplifie la vie".', '法语的习惯说法是 "vous simplifie la vie"。', 'La tournure naturelle : « vous simplifie la vie ».');
  T('applicable', 1.25, 'under', '(?:personnes?|modèles?|peaux?|scènes?|lieux?|pièces?|surfaces?|saisons?|occasions?|genre|sexe|' + 'âge|espaces?|appareils?|sols?) applicables?|(?:scènes?|scénarios?) (?:d\'utilisation|d\'application|' + 'd\'usage)', 'Pour…, Convient à…', ['Scène applicable : jardin', 'Pour le jardin'],
    '适用 word for word. French writes "Pour" or "Convient à".', '"适用场景 / 适用人群"的直译。法语写 "Pour" 或 "Convient à"。', 'Calque du chinois : « Pour », « Convient à ».');
  T('brand-name-label', 0.5, 'under', 'nom de (?:la )?marque(?= ?:)|nom (?:du produit|de l\'article|de produit)(?= ?:)|numéro (?:de l\'|d\')article(?= ?:)', 'Marque : / Modèle : / Référence :', ['Nom de marque : Kivuno', 'Marque : Kivuno'],
    'Short labels: "Marque", "Modèle", "Référence".', '标签要短："Marque"、"Modèle"、"Référence"。', 'Des étiquettes courtes : « Marque », « Modèle », « Référence ».');
  T('working-time', 1.5, 'under', '(?:temps|heures?|durée) de travail|peu(?:t|vent) travailler|travaille (?:pendant|jusqu\'à)|(?:tension|courant) de travail', function (m) { return /tension|courant/i.test(m) ? 'alimentation' : /travailler|travaille /i.test(m) ? 'tient, fonctionne' : 'autonomie'; }, ['Temps de travail : 8 h', 'Autonomie : 8 h'],
    '工作时间 of a device is "autonomie". "Temps de travail" is a person’s job.', '设备的"工作时间"是 autonomie。"temps de travail" 指人上班的时间。', 'Un appareil a une « autonomie » ; le « temps de travail » concerne un salarié.');
  T('one-key', 1, 'wave', '(?:démarrage|nettoyage|contrôle|commande|pliage|retour|charge|fonctionnement|nettoyer|démarrer|' + 'ouverture|verrouillage) (?:à|en|d\'|avec|par) ?une (?:seule )?(?:clé|clef|touche|bouton)|(?:une|' + 'un) (?:seule )?(?:clé|clef) (?:de|pour) (?:démarr|nettoy|contrôl|verrouill)\\p{L}+', 'd’une simple pression', ['Démarrage à une clé', 'Démarre d’une simple pression'],
    '一键 is not a key you turn. Say "d’une simple pression".', '"一键"不是钥匙（clé）。说 "d’une simple pression"。', '« D’une simple pression » : la « clé » ouvre une porte.');
  T('hand-feeling', 1.25, 'wave', '(?:bonne |meilleure |excellente )?(?:sensations?|sentiment) (?:de|à|dans|en) (?:la |votre |vos )?mains?|toucher de (?:la )?main', 'agréable en main', ['Bonne sensation de la main', 'Agréable en main'],
    '手感 word for word. French says "agréable en main".', '"手感好"的直译。法语说 "agréable en main"。', 'Calque du chinois : « agréable en main ».');
  T('made-of-material', 0.75, 'wave', '(?:fait|faite|faits|faites|fabriqué|fabriquée|fabriqués|fabriquées|composé|composée|réalisé|réalisée) (?:de|en|d\'un|à partir de|avec (?:un |des )?) ?(?:matériaux?|matières?|matériel)(?: (?:en|de|d\'))?', 'en silicone, en inox…', ['Fabriqué en matériau silicone', 'En silicone'],
    'Too long. French just says "en silicone".', '太长了，法语直接说 "en silicone"。', 'Trop long : « en silicone » suffit.');
  T('precise-holes', 1.25, 'under', '(?:position (?:de|des) )?trous? précis(?:e|es)?', 'découpes ajustées', ['Trous précis pour les boutons', 'Découpes ajustées pour les boutons'],
    '精准孔位. On a phone case French says "découpes ajustées".', '"精准孔位"。手机壳上法语说 "découpes ajustées"。', 'Pour une coque, on parle de « découpes ajustées ».');
  T('supports', 1.25, 'under', '(?:soutient|soutiennent|soutenir|soutien|supporte|supportent) (?:la |le |l\'|les )?(?:charge sans fil|charge rapide|recharge|chargement|contrôle|commande|cartes?|Bluetooth|Wi-?Fi|application|connexion|lecture)(?: (?:sans fil|rapide|vocale?))?', 'compatible avec…', ['Soutient la charge sans fil', 'Compatible avec la charge sans fil'],
    'To "support" a feature is not "soutenir" or "supporter". Say "compatible avec".', '"支持某功能"不是 soutenir 或 supporter。说 "compatible avec"。', 'Un appareil est « compatible avec » une fonction, il ne la « soutient » pas.');
  T('free-shipping', 1, 'under', '(?:expédition|livraison) (?:libre|gratuit)(?!\\p{L})|expédition gratuite|gratuit expédition', 'livraison gratuite', ['Expédition gratuite', 'Livraison gratuite'],
    'Shops say "livraison gratuite" or "livraison offerte".', '法国店铺说 "livraison gratuite" 或 "livraison offerte"。', 'On dit « livraison gratuite » ou « livraison offerte ».');
  T('money-back', 1.25, 'under', 'garantie de (?:remboursement|retour d\'argent|remise en argent)|(?:100 ?% (?:de |d\')?)(?:remboursement|satisfaction)(?: garantie)?|(?:remboursement|satisfaction) (?:garantie? )?à 100 ?%', 'Satisfait ou remboursé', ['100% de remboursement', 'Satisfait ou remboursé'],
    'Every French shopper knows one phrase for this: "Satisfait ou remboursé".', '法国人都认这一句："Satisfait ou remboursé"（不满意就退款）。', 'La formule que tout le monde connaît : « Satisfait ou remboursé ».');
  T('buy-now', 1, 'under', 'achetez(?:-l[ea]s?)? (?:dès )?maintenant|acheter maintenant|obtenez(?:-l[ea])? (?:le vôtre |la vôtre )?maintenant|obtenez le vôtre', 'Ajouter au panier', ['Achetez maintenant', 'Ajouter au panier'],
    'French buttons say "Ajouter au panier" or "Commander".', '法语按钮写 "Ajouter au panier" 或 "Commander"。', 'Un bouton français dit « Ajouter au panier » ou « Commander ».');
  T('cart', 1.5, 'double', 'ajouter? au (?:chariot|sac|caddie|carton)|ajouter? à la carte', 'Ajouter au panier', ['Ajouter au chariot', 'Ajouter au panier'],
    'The basket of a French shop is "le panier".', '法国网店的购物车叫 "le panier"。', 'Sur un site français, on remplit un « panier ».');
  T('new-arrival', 1, 'under', 'nouvel(?:le)?s? arriv(?:ée|ées|ant|ants)(?! d)', 'Nouveauté', ['Nouvelle arrivée', 'Nouveauté'],
    'New arrival is "Nouveauté".', '"新品"是 "Nouveauté"。', 'On dit « Nouveauté ».');
  T('hot-sale', 2, 'double', 'ventes? (?:à )?chaudes?|chaudes? ventes?|vente à chaud', 'Meilleures ventes', ['Vente chaude', 'Meilleures ventes'],
    '"Hot sale" became a sale that is warm. French says "Meilleures ventes".', '"热卖"被译成了"温热的销售"。法语说 "Meilleures ventes"。', '« Hot sale » devient ici une vente… tiède. On dit « Meilleures ventes ».');
  T('one-size', 1, 'under', '(?:une )?taille (?:unique )?(?:qui )?(?:convient|va|s\'adapte) à (?:tous|toutes|la plupart)|une taille pour tous', 'Taille unique', ['Une taille convient à tous', 'Taille unique'],
    'One size fits all is simply "Taille unique".', '"均码"就是 "Taille unique"。', 'On écrit simplement « Taille unique ».');
  T('highly', 0.75, 'wave', 'hautement (?:efficaces?|durables?|élastiques?|absorbante?s?|résistante?s?|portables?|recommandée?s?|réfléchissante?s?)', 'très efficace', ['Hautement efficace', 'Très efficace'],
    '"Highly" is "très" in everyday French.', '日常法语里 "highly" 就是 "très"。', 'Dans la langue courante, « très » suffit.');
  T('skin-friendly', 1.5, 'wave', '(?:amicale?s?|amicaux|convivia(?:l|le|les|ux)|ami) (?:pour|avec|à|de|envers) (?:la |votre |l\')?(?:peau|environnement)', 'doux pour la peau', ['Tissu convivial pour la peau', 'Tissu doux pour la peau'],
    '"Skin-friendly" is not a friend. French says "doux pour la peau".', '"亲肤"不是"朋友"。法语说 "doux pour la peau"。', 'On dit « doux pour la peau ».');
  T('absorb', 1, 'wave', 'faciles? à absorber|absorption facile', 'pénètre vite', ['Texture facile à absorber', 'Texture qui pénètre vite'],
    '易吸收 word for word. A cream "pénètre vite".', '"易吸收"的直译。护肤霜说 "pénètre vite"。', 'Une crème « pénètre vite ».');
  T('right-amount', 1.25, 'wave', '(?:une )?quantité (?:appropriée|adéquate|convenable)', 'une noisette', ['Prenez une quantité appropriée de crème', 'Prenez une noisette de crème'],
    '适量 word for word. For a cream French says "une noisette", the size of a hazelnut.', '"适量"的直译。护肤霜说 "une noisette"（一颗榛子大小）。', 'Pour une crème, on dit « une noisette ».');
  T('refill-water', 1.5, 'wave', '(?:reconstitu|réapprovisionn|complét|complèt|rempli|remplac)\\p{L}* (?:l\'|d\'|de l\'|en )?(?:eau|humidité|hydratation)(?: de la peau)?', 'hydrate la peau', ['La crème reconstitue l’eau', 'La crème hydrate la peau'],
    '补水 word for word. The French verb is "hydrater".', '"补水"的直译。法语动词是 "hydrater"。', 'Le verbe juste est « hydrater ».', { ctx: /(peau|visage|crème|sérum|masque)/i });
  T('lock-water', 1.5, 'wave', 'verrouill\\p{L}* (?:l\'|la |votre )?(?:eau|humidité|hydratation)', 'retient l’hydratation', ['Verrouille l’humidité', 'Retient l’hydratation'],
    '锁水 word for word. You lock a door, not water.', '"锁水"的直译。法语里锁的是门，不是水。', 'On verrouille une porte. La peau, elle, garde son eau.');
  T('widely-used', 0.75, 'wave', 'largement (?:utilisée?s?|appliquée?s?) (?:dans|pour|en|à|sur)', 's’utilise…', ['Largement utilisé dans la maison', 'S’utilise partout dans la maison'],
    '广泛用于 word for word. "S’utilise partout" is natural.', '"广泛用于"的直译。自然的说法是 "S’utilise partout"。', 'Plus naturel : « s’utilise partout ».');
  T('low-noise', 1, 'under', 'bruit (?:faible|bas)|(?:à )?(?:faible|bas) bruit', 'silencieux', ['Bruit faible', 'Silencieux'],
    '低噪音 word for word. French says "silencieux", or "niveau sonore" before the figure.', '"低噪音"的直译。法语说 "silencieux"，数字前用 "niveau sonore"。', 'On dit « silencieux », ou « niveau sonore » devant le chiffre.');
  T('convenience', 1.25, 'wave', '(?:apport\\p{L}*|offr\\p{L}*) (?:\\p{L}+ ){0,3}commodité|pour votre commodité|(?:grande|plus de) commodité', 'pratique', ['Il apporte une grande commodité', 'Il est pratique'],
    '方便 is "pratique". "Les commodités" can mean the toilets.', '"方便"是 "pratique"。"les commodités" 可以指厕所。', 'On dit « pratique » ; « les commodités » désignent aussi les toilettes.');
  T('limited-time', 0.75, 'under', '(?:offre |vente )?(?:à |en )?temps limité', 'offre à durée limitée', ['Offre à temps limité', 'Offre à durée limitée'],
    'French says "durée limitée".', '法语说 "durée limitée"。', 'On dit « durée limitée ».');
  T('working-days', 1, 'under', 'jours? de travail', 'jours ouvrés', ['Livré en 3 jours de travail', 'Livré en 3 jours ouvrés'],
    'Working days for a delivery are "jours ouvrés".', '物流里的"工作日"是 "jours ouvrés"。', 'Pour un délai, on parle de « jours ouvrés ».');
  T('app', 1, 'circle', 'APP|App', 'l’application, l’appli', ['Contrôle par APP', 'Contrôle par application'],
    'French says "l’application" or "l’appli", never APP.', '法语说 "l’application" 或 "l’appli"，不写 APP。', 'On écrit « l’application » ou « l’appli ».', { cs: 1 });
  T('thanks-support', 0.5, 'strike', 'merci (?:pour|de) votre (?:coopération|soutien|compréhension et (?:votre )?soutien)', '', ['Merci pour votre soutien', 'Merci'],
    '谢谢支持 has no place on a French product page.', '"谢谢支持"在法国商品页上没人写。', 'Formule absente des fiches produits françaises.');

  /* English and Chinese left on the page */
  R('english-left', 'mot', 1.5, 'under', { m: 'anglais', ex: ['Étui waterproof, free shipping', 'Étui étanche, livraison gratuite'],
    run: function (c, hit) {
      var i = 0, w = c.words, j, sure; while (i < w.length) {
        if (!L.EN[w[i].low]) { i++; continue; } j = i; sure = false;
        while (j < w.length && L.EN[w[j].low] && (j === i || c.next(j - 1) || c.s[w[j].a - 1] === '-')) { if (L.ENSURE[w[j].low]) sure = true; j++; }
        var t = c.s.slice(w[i].a, w[j - 1].b), prev = w[i - 1] ? w[i - 1].low : '', next = w[j] ? w[j].low : '';
        if (sure && !/^(made of|made)$/i.test(t) && !(/waterproof/i.test(t) && /^(mascara|crayon|liner|maquillage)$/.test(prev)) && !(/^black$/i.test(t) && next === 'friday') && !(/^the?$/i.test(t))) hit(w[i].a, w[j - 1].b, 'en français');
        i = j;
      }
    },
    en: 'English left in the middle of the French page.', zh: '法语页面里还留着英语。', fr: 'De l’anglais est resté dans la page.' });
  R('chinese-left', 'mot', 2, 'under', { m: 'chinois', ex: ['Couleur : 黑色', 'Couleur : noir'],
    run: function (c, hit) { var m, re = /[\u3400-\u9FFF]+(?:[ ，、]?[\u3400-\u9FFF]+)*/g; while ((m = re.exec(c.s))) hit(m.index, m.index + m[0].length, 'en français'); },
    en: 'Chinese characters left on the page.', zh: '页面上还留着汉字。', fr: 'Des caractères chinois sont restés dans la page.' });

  /* ---------- Wrong word ---------- */
  T.fam = 'voc';
  T('preservatif', 3, 'double', 'préservatifs?', function (m) { return /s$/i.test(m) ? 'conservateurs' : 'conservateur'; }, ['Sans préservatifs', 'Sans conservateurs'],
    '"Préservatif" means condom. A preservative is "un conservateur".', '"préservatif" 是避孕套！防腐剂是 "conservateur"。', 'Un « préservatif » n’est pas un « conservateur ».');
  T('pet-hair', 2.25, 'double', 'cheveux (?:d\'animal|d\'animaux(?: de compagnie| domestiques)?|(?:de|du|des) (?:chiens?|chats?|animaux|compagnie))', function (m) { return m.toLowerCase().replace(/^cheveux/, 'poils'); }, ['Aspire les cheveux d’animaux', 'Aspire les poils d’animaux'],
    '"Cheveux" grow on a person’s head. An animal has "poils".', '"cheveux" 是人的头发，动物的毛是 "poils"。', 'Les animaux ont des poils, pas des cheveux.');
  T('floor', 2, 'double', 'étages? (?:en |de )?(?:bois(?: dur)?|carrelage|carrelé|marbre|bambou|durs?)|(?:types? d\'|types? de |tous les |les )étages? (?:durs?|et|,)|(?:nettoy|essuy|balay|lav)\\p{L}+ (?:l\'étage|les étages)', function (m) { return /bois/i.test(m) ? 'parquet' : m.toLowerCase().replace(/étages/i, 'sols').replace(/l['’]étage/i, 'le sol').replace(/étage/i, 'sol'); }, ['Pour étage en bois', 'Pour parquet'],
    '"Étage" is a storey of a building. The floor you clean is "le sol".', '"étage" 是楼层。要清洁的地面是 "le sol"。', 'L’« étage » est un niveau ; on nettoie le « sol ».');
  T('vadrouille', 1.5, 'double', '(?!vadrouiller)vadrouilles?', function (m) { return /s$/i.test(m) ? 'serpillières' : 'serpillière'; }, ['Mode vadrouille', 'Mode serpillière'],
    'A mop is "vadrouille" in Québec. In France the word means a stroll.', '"vadrouille" 在魁北克是拖把，在法国是"闲逛"的意思。', 'Québécois pour « serpillière » ; en France, « vadrouille » veut dire balade.', { notbefore: /en $/i });
  T('drop', 2.25, 'double', '(?:anti|résistante?s? (?:aux|à la)|protection contre (?:les|la)|contre les|à l\'épreuve des|preuve de|test de)[-\\s]?gouttes?|gouttes? de \\d+(?:[.,]\\d+)? ?(?:m|mètres?|pieds?)', 'antichoc, résiste aux chutes', ['Coque de téléphone anti-goutte', 'Coque de téléphone antichoc'],
    'A "goutte" is a drop of liquid. When a phone falls it is "une chute".', '"goutte" 是水滴。手机掉落是 "une chute"。', 'Une « goutte » est liquide ; un téléphone qui tombe fait une « chute ».', { ctx: /(téléphone|coque|étui|smartphone|tablette|écouteurs|montre)/i, notctx: /(fer à|cafetière|théière|verseur|carafe)/i });
  T('phone-case', 2, 'double', 'cas (?:de|pour) (?:téléphones?|smartphones?|portables?|tablettes?|mobiles?)|couvertures? (?:arrières?|de téléphones?|du téléphone|de tablettes?)', 'coque', ['Cas de téléphone souple', 'Coque de téléphone souple'],
    '"Cas" is a situation and "couverture" a blanket. A phone case is "une coque".', '"cas" 是"情况"，"couverture" 是毯子。手机壳是 "une coque"。', 'Un téléphone se glisse dans une « coque ».');
  T('power-bank', 2.25, 'double', 'banques? (?:d\'alimentation|d\'énergie|de puissance|d\'électricité|de pouvoir)', 'batterie externe', ['Sert de banque d’alimentation', 'Sert de batterie externe'],
    'This reads like a food bank. A power bank is "une batterie externe".', '读起来像"食物银行"。充电宝是 "une batterie externe"。', 'On croirait une banque alimentaire : c’est une « batterie externe ».');
  T('materiel', 1.5, 'double', 'matériels?(?= ?:)|matériels? (?:de |en )?(?:haute qualité|ABS|PVC|TPU|PC|coton|silicone|cuir|plastique|métal)', 'Matière :', ['Matériel : coton', 'Matière : coton'],
    '"Matériel" is equipment. What it is made of is "matière".', '"matériel" 是设备。材质是 "matière"。', 'Le « matériel » est un équipement ; on indique la « matière ».');
  T('taper', 2, 'double', 'taper(?= ?:)', 'Type :', ['Taper : lampe', 'Type : lampe'],
    '"Type:" was translated as the verb "to type" or "to hit".', '"类型 Type" 被译成了动词"打字、敲打"。', '« Type » a été traduit par un verbe.');
  T('light', 1.25, 'double', 'lumières? (?:de|à) (?:camping|nuit|table|bureau|poche|chevet|lecture|tente|secours)|lumières? portables?', function (m) { return /nuit/i.test(m) ? 'veilleuse' : /portable/i.test(m) ? 'lampe nomade' : m.toLowerCase().replace(/lumière/i, 'lampe'); }, ['Lumière de camping', 'Lampe de camping'],
    '"Lumière" is what shines. The object you buy is "une lampe".', '"lumière" 是光。买的东西是 "une lampe"（灯）。', 'La « lumière » éclaire ; l’objet est une « lampe ».');
  T('waterproof', 1.25, 'under', '(?:lampes?|montres?|téléphones?|coques?|enceintes?|haut-parleurs?|lanternes?|lumières?|caméras?|' + 'écouteurs|boîtiers?|batteries?|niveau|indice)(?: \\p{L}+)? imperméables?|imperméables? (?:IP\\p{L}?\\d+|' + 'niveau)', 'étanche', ['Lampe imperméable', 'Lampe étanche'],
    '"Imperméable" is for raincoats and fabric. A device is "étanche".', '"imperméable" 用于雨衣、布料。电器说 "étanche"。', '« Imperméable » se dit d’un tissu ; un appareil est « étanche ».');
  T('water-proof-of', 1.5, 'double', '(?:à la )?preuve (?:de l\'|d\'|de |des )(?:eau|chocs?|poussière|pluie|humidité)|à l\'épreuve de l\'eau', function (m) { return /choc/i.test(m) ? 'antichoc' : /poussi/i.test(m) ? 'protégé de la poussière' : 'étanche'; }, ['Preuve de l’eau', 'Étanche'],
    '"Proof" became "evidence". Waterproof is "étanche".', '"防水"的 proof 被译成了"证据"。应该是 "étanche"。', '« Proof » a été pris pour une preuve : on dit « étanche ».');
  T('usb-charge', 0.5, 'under', 'USB rechargeables?|rechargeables? USB(?!-)', 'rechargeable par USB', ['Lampe USB rechargeable', 'Lampe rechargeable par USB'],
    'A small word is missing: "rechargeable par USB".', '少了一个小词："rechargeable par USB"。', 'Il manque la préposition : « rechargeable par USB ».');
  T('smart', 1, 'under', '(?:téléphones?|montres?|maisons?|prises?|ampoules?|bracelets?|serrures?|télévisions?|balances?|' + 'caméras?|aspirateurs?(?: robots?)?|robots?|sonnettes?) intelligente?s?', function (m) { return /téléphone/i.test(m) ? 'smartphone' : m.toLowerCase().replace(/intelligente?s?$/i, function () { return 'connecté…'; }); }, ['Montre intelligente', 'Montre connectée'],
    'A smart device is "connecté" in France. "Intelligent" is for people.', '智能设备在法国叫 "connecté"。"intelligent" 形容人。', 'En France, un objet « smart » est « connecté ».');
  T('jouir', 2.5, 'double', 'joui(?:ssez|r|ssent|ssons|t|ssant) (?:de|d\'|du|des)', 'profitez de', ['Jouissez de votre soirée', 'Profitez de votre soirée'],
    'In everyday French this verb is sexual. For "enjoy" say "profitez de".', '这个动词在日常法语里有性意味。"享受"说 "profitez de"。', 'Dans la langue courante, le verbe prête à sourire : « profitez de ».');
  T('breathable', 1.25, 'double', '(?:tissu|matière|matériau|maille|chaussures?|coton|mousse|mesh|semelles?|textile|design)(?: \\p{L}+)? respirables?|respirables? et \\p{L}+', 'respirant', ['Un tissu respirable', 'Un tissu respirant'],
    'Air is "respirable". A fabric is "respirant".', '空气是 "respirable"，透气的布料是 "respirant"。', 'L’air est « respirable », un tissu est « respirant ».');
  T('digital', 0.5, 'under', '(?:affichages?|écrans?|horloges?|thermomètres?|réveils?|minuteries?|compteurs?) digita(?:l|le|ux|les)', function (m) { return m.replace(/digitale(s?)$/i, 'numérique$1').replace(/digital$/i, 'numérique').replace(/digitaux$/i, 'numériques'); }, ['Affichage digital', 'Affichage numérique'],
    'The French word is "numérique". "Digital" is about fingers.', '法语是 "numérique"。"digital" 本义与手指有关。', 'Le mot français est « numérique ».');
  T('ultimate', 1, 'under', '(?:expérience|confort|cadeau|protection|solution|performance|qualité|puissance|outil|compagnon) ultimes?', 'maximal, inégalé', ['Confort ultime', 'Confort maximal'],
    '"Ultime" means the last one. Ultimate comfort is "confort maximal".', '"ultime" 是"最后的"。', '« Ultime » veut dire « dernier ».');
  T('whitening', 2, 'double', 'blanchi(?:r|t|ssante?s?|ment)(?: (?:la |votre )?(?:peau|teint|visage))?|peau blanche et', 'éclat du teint', ['Crème blanchissante', 'Crème éclat du teint'],
    'On a cream this reads as skin bleaching, which has a bad name in France. Say "éclat du teint".', '护肤品写"美白"会让法国人想到漂白皮肤，名声很差。写 "éclat du teint"（提亮）。', 'Sur une crème, on pense au blanchiment de la peau. Dites « éclat du teint ».', { ctx: /(peau|crème|sérum|visage|teint)/i, notctx: /(dents|dentaire|linge|lessive)/i });
  T('shiny-skin', 1.5, 'double', '(?:peau|teint|visage)(?: \\p{L}+ et)? brillante?', 'teint lumineux', ['Une peau brillante', 'Une peau lumineuse'],
    '"Peau brillante" is oily skin, what people want to avoid. Say "lumineuse".', '"peau brillante" 是油光满面。有光泽说 "lumineuse"。', 'Une peau « brillante » est grasse : dites « lumineuse ».');
  T('charging', 0.5, 'under', '(?:temps|câbles?|base|station|port|vitesse|boîtier|socle) de chargement', function (m) { return m.replace(/chargement$/i, 'recharge'); }, ['Câble de chargement USB', 'Câble de recharge USB'],
    '"Chargement" is loading a lorry or a web page. A battery takes a "recharge".', '"chargement" 是装货或网页加载。电池充电是 "recharge"。', 'Une batterie se « recharge » ; un camion a un « chargement ».', { ctx: /(batterie|USB|recharg|chargeur|robot|lampe|écouteur)/i });
  T('fan', 2, 'double', 'éventails? (?:USB|électriques?|portables?|rechargeables?|de bureau|à piles)', 'ventilateur', ['Éventail USB', 'Ventilateur USB'],
    '"Éventail" is a folding hand fan. The electric one is "un ventilateur".', '"éventail" 是折扇。电风扇是 "un ventilateur"。', 'L’« éventail » se tient à la main ; l’appareil est un « ventilateur ».');
  T('watch-strap', 1.5, 'double', '(?:bandes?|sangles?|courroies?) (?:de|pour) montres?', 'bracelet de montre', ['Sangle de montre', 'Bracelet de montre'],
    'A watch strap is "un bracelet".', '表带是 "un bracelet"。', 'On dit « bracelet de montre ».');
  T('speaker', 1, 'under', 'haut-parleurs? (?:Bluetooth|sans fil|portables?)', 'enceinte', ['Haut-parleur Bluetooth', 'Enceinte Bluetooth'],
    'The object people buy is "une enceinte". The "haut-parleur" is the part inside.', '买的音箱叫 "enceinte"。"haut-parleur" 是里面的喇叭。', 'On achète une « enceinte » ; le haut-parleur est dedans.');
  T('best-seller', 1.25, 'double', 'meilleurs? vendeurs?', 'meilleure vente', ['Meilleur vendeur', 'Meilleure vente'],
    'This is the best salesman. The product is "une meilleure vente".', '这是"最佳销售员"。畅销品是 "une meilleure vente"。', 'C’est la personne qui vend. Le produit est une « meilleure vente ».');
  T('forfait', 2, 'double', '(?:le |ce )?forfait (?:inclus|inclut|comprend|contient|comprenant)', 'Dans la boîte :', ['Forfait inclus : un câble', 'Dans la boîte : un câble'],
    '"Forfait" is a phone plan or a ski pass. A package is "la boîte".', '"forfait" 是手机套餐或滑雪票。包装内容写 "Dans la boîte"。', 'Un « forfait » est un abonnement ; on écrit « Dans la boîte ».');
  T('leather', 2, 'double', 'cuir (?:PU|synthétique|artificiel|vegan|végane?|végétalien|écologique|écolo)|(?:PU|faux) cuir', 'synthétique (polyuréthane)', ['Sac en cuir PU', 'Sac en synthétique'],
    'In France the word "cuir" is reserved by decree for animal hide. Write "synthétique".', '在法国，"cuir" 一词依法只能用于动物皮革。请写 "synthétique"。', 'Un décret réserve le mot « cuir » à la peau animale : écrivez « synthétique ».');
  T('ice-silk', 1.5, 'double', 'soie (?:de glace|glacée|de lait)|lait de soie', 'viscose, polyamide…', ['Drap en soie glacée', 'Drap en viscose'],
    '冰丝 is not a fibre. European labels need the real one: viscose, polyamide…', '"冰丝"不是纤维名称。欧洲要求写真实成分：viscose、polyamide 等。', 'Ce n’est pas une fibre : l’étiquette doit dire viscose, polyamide…');
  T('s925', 0.75, 'under', '(?:argent )?S925(?: argent)?|argent sterling', 'argent 925', ['Bague en S925', 'Bague en argent 925'],
    'French jewellers write "argent 925".', '法国珠宝店写 "argent 925"。', 'On écrit « argent 925 ».');
  T('robot-sweeper', 1.5, 'under', 'robots? (?:de balayage|balayeurs?|balayeuse)|aspirateurs? robotiques?', 'robot aspirateur', ['Robot de balayage', 'Robot aspirateur'],
    '扫地机器人 is "robot aspirateur". That is what people search for.', '"扫地机器人"是 "robot aspirateur"，法国人就这样搜索。', 'Le nom d’usage est « robot aspirateur ».');
  T('portable', 0.75, 'under', '(?:design|conception|taille) portable|lég(?:er|ère) et portable|portable et léger|(?:lanternes?|lampes?) portables?', 'facile à emporter', ['Léger et portable', 'Léger, facile à emporter'],
    'In France "un portable" is a mobile phone. Say "facile à emporter".', '在法国 "un portable" 是手机。便携说 "facile à emporter"。', '« Portable » évoque le téléphone : « facile à emporter », « nomade ».');
  T('magasiner', 1, 'under', 'magasine(?:r|z)|magasinage', 'acheter, voir la boutique', ['Magasinez nos sacs', 'Voir nos sacs'],
    'This is Québec French. In France say "acheter" or "voir la boutique".', '这是魁北克法语。法国说 "acheter"。', 'Usage québécois : en France, on dit « acheter ».');

  /* ---------- Tone and trust ---------- */
  T.fam = 'ton';
  R('tu-vous', 'ton', 2, 'double', { m: 'tu / vous', ex: ['Choisissez votre couleur, tu vas l’aimer', 'Choisissez votre couleur, vous allez l’aimer'],
    run: function (c, hit) {
      var tu = [], vous = []; c.words.forEach(function (w, i) {
        var p = c.words[i - 1] ? c.words[i - 1].low : '', n = c.words[i + 1] ? c.words[i + 1].low : '';
        if (/^(vous|votre|vos|vôtres?)$/.test(w.low)) vous.push(w);
        else if (/^(tu|toi|tes|ta|tienne?s?)$/.test(w.low) || (w.low === 'ton' && !/^(un|le|du|de|ce|sans|même|au|bon|son|sur|d)$/.test(p) && !/^(sur|neutre|chaud|froid|clair|foncé|naturel|mat|pastel)$/.test(n))) tu.push(w);
      });
      if (!tu.length || !vous.length) return; (tu.length <= vous.length ? tu : vous).forEach(function (w) { hit(w.a, w.b, tu.length <= vous.length ? (/^tu$|^toi$/.test(w.low) ? 'vous' : /^tes$/.test(w.low) ? 'vos' : 'votre') : (w.low === 'vous' ? 'tu' : 'ton, ta, tes')); });
    },
    en: 'The page mixes "tu" and "vous", two ways to say "you". Pick one, usually "vous".', zh: '页面里"你"(tu)和"您"(vous)混用。选一个，一般用 vous。', fr: 'Tutoiement et vouvoiement se mélangent : il faut choisir.' });
  R('many-signs', 'ton', 1, 'circle', { auto: 1, ex: ['Achetez !!!', 'Commandez !'],
    run: function (c, hit) { var m, re = /([!?])\1+/g; while ((m = re.exec(c.s))) hit(m.index, m.index + m[0].length, m[1], [m.index, m.index + m[0].length, m[1]]); },
    en: 'One sign is enough. Three look like spam.', zh: '一个感叹号就够，三个像垃圾广告。', fr: 'Un seul signe suffit.' });
  R('exclaim-often', 'ton', 0.75, 'circle', { ex: ['Pratique ! Léger ! Solide ! Commandez !', 'Pratique, léger, solide.'],
    run: function (c, hit) { var a = [], m, re = /!+/g; while ((m = re.exec(c.s))) a.push(m.index); if (a.length > 3 || (a.length > 2 && c.words.length < 60)) a.slice(1).forEach(function (i) { hit(i, i + 1, '.'); }); },
    en: 'Too many exclamation marks. French shops stay calm.', zh: '感叹号太多。法国店铺语气更平和。', fr: 'Trop de points d’exclamation : restez calme.' });
  R('symbols', 'ton', 0.75, 'circle', { ex: ['★ Léger\n★ Solide\n✅ Pratique', '- Léger\n- Solide\n- Pratique'],
    run: function (c, hit) { var a = [], m, re = /[★☆✔✅✓♥❤⭐🔥💯👍🎁✨⚡➤►◆●▶🌟💪👉]\uFE0F?/gu; while ((m = re.exec(c.s))) a.push(m); if (a.length > 2) a.forEach(function (x) { hit(x.index, x.index + x[0].length, '-'); }); },
    en: 'Stars and emoji as bullets look like a marketplace stall. Use plain dashes.', zh: '用星星和表情当项目符号像地摊广告。用普通短横线。', fr: 'Étoiles et émojis font braderie : un simple tiret suffit.' });
  R('your-your', 'ton', 0.75, 'wave', { ex: ['Votre sac, votre style, votre vie, votre jour, vos envies.', 'Un sac pour tous les jours.'],
    run: function (c, hit) { var a = c.words.filter(function (w) { return /^(votre|vos)$/.test(w.low); }); if (a.length > 4 && a.length / c.words.length > 0.045) a.slice(2).forEach(function (w) { hit(w.a, w.b, 'le, la, les'); }); },
    en: '"Your" on every line. French often says "the": "sur le visage", "dans la poche".', zh: '每行都是"您的"。法语常用定冠词："sur le visage"、"dans la poche"。', fr: '« Votre » à chaque ligne : le français préfère souvent « le », « la ».' });
  T('super', 0.5, 'under', 'super (?:doux|douce|absorbante?|légère?|puissante?|facile|pratique|silencieu(?:x|se)|mignonne?|' + 'lumineu(?:x|se)|résistante?|fine?|élastique|confortable|solide|mince)', function (m) { return m.replace(/^super/i, 'très'); }, ['Super doux', 'Très doux'],
    'Spoken French, like "mega soft". Write "très".', '口语，像"超级软"。书面写 "très"。', 'Langage parlé : écrivez « très ».');
  T('non-toxic', 1.5, 'strike', 'non[-\\s]?toxiques?(?: et | ?, ?)?(?:inodores?|insipides?|sans (?:goût|odeur))?|insipides?', '', ['Non toxique et insipide', 'Testé sous contrôle dermatologique'],
    '无毒无味. Saying a product is not toxic makes people wonder. Delete it.', '"无毒无味"。说明没有毒，反而让人担心。删掉。', 'Dire qu’un produit n’est pas toxique inquiète : à supprimer.');
  T('green-claim', 1, 'under', 'respectueu(?:x|se|ses) de l\'environnement|biodégradables?|(?:protection|protecteur) de l\'environnement|bon pour la planète', 'aluminium recyclé à 80 %…', ['Emballage respectueux de l’environnement', 'Emballage en carton recyclé'],
    'French law bans this vague claim on a product or its packaging. Give a fact: "carton recyclé".', '法国法律禁止在产品和包装上写这类笼统的环保字眼。请写事实，如 "carton recyclé"。', 'La loi interdit cette mention vague sur le produit et l’emballage. Donnez un fait précis.');
  T('soldes', 1, 'under', 'soldes?(?! (?:du|de|bancaire|restant|négatif))', 'promotion, offre', ['Soldes toute l’année', 'Promotion cette semaine'],
    'By law "soldes" may be used only in the official sale periods. Say "promotion".', '法律规定 "soldes" 只能在官方打折季使用。平时写 "promotion"。', 'Le mot « soldes » est réservé aux périodes légales : dites « promotion ».');
  T('fda', 0.75, 'under', '(?:approuvé|certifié|certifiée|approuvée|certification|normes?)?(?: par)?(?: la)? ?FDA', 'norme européenne', ['Certifié FDA', 'Conforme aux normes européennes'],
    'The FDA is an American agency. European buyers look for European rules.', 'FDA 是美国机构。欧洲顾客看的是欧洲标准。', 'La FDA est américaine : citez la règle européenne.', { cs: 1 });
  T('bad-review', 2, 'strike', 'avant de (?:laisser|donner|nous laisser|faire) (?:un |une |des )?(?:commentaires?|avis|évaluations?|feedback)(?: négatifs?| négatives?)?|(?:avis|commentaires?|évaluations?|feedback) (?:de )?(?:5|cinq) étoiles', '', ['Contactez-nous avant de laisser un avis négatif', 'Contactez-nous, nous répondons sous 24 heures'],
    'Asking people not to complain in public tells them others did.', '求顾客别留差评，等于告诉他们有人留过。', 'Craindre les mauvais avis, c’est avouer qu’il y en a.');
  T('satisfying-answer', 0.75, 'wave', '(?:solution|réponse|résultat)s? satisfaisante?s?|jusqu\'à ce que vous soyez satisfaite?s?', 'Nous répondons sous 24 heures.', ['Nous donnerons une solution satisfaisante', 'Nous répondons sous 24 heures'],
    '满意的答复 word for word. Give a delay instead: "sous 24 heures".', '"满意的答复"的直译。不如写明时限："sous 24 heures"。', 'Formule floue : donnez plutôt un délai.');
  T('cures', 2, 'under', 'guéri(?:r|t|ssent|son)|(?:traite|soigne|élimine|supprime)(?:r|nt)? (?:l\'acné|l\'eczéma|le psoriasis|les douleurs?|la douleur|l\'arthrose|la cellulite)', 'apaise, soulage : seulement si vous en avez la preuve', ['Guérit l’acné', 'Pour les peaux à imperfections'],
    'A shop product may not claim to cure. Those words are for medicines.', '普通商品不能宣称"治疗、治愈"，那是药品用语。', 'Seul un médicament peut prétendre soigner.');
  T('wrinkles', 1.5, 'under', '(?:élimine|éliminer|enlève|enlever|supprime|supprimer|efface|effacer)(?:nt)? (?:efficacement )?(?:les |vos |des )?(?:rides|ridules|cicatrices|vergetures)', 'lisse, hydrate', ['Enlever les rides', 'Hydrate et lisse la peau'],
    'A cream cannot remove wrinkles, and in Europe a cosmetic claim must be proven.', '面霜不能"去除"皱纹。在欧洲，化妆品功效必须有证据。', 'Une crème n’efface pas les rides, et toute allégation doit être prouvée.');
  T('best-in-world', 1, 'under', '(?:le |la )meilleure? (?:\\p{L}+ ){0,2}(?:du monde|au monde|du marché|de tous les temps)|(?:leader|numéro (?:un|1)) (?:mondial|du marché)', 'un fait vérifiable', ['Le meilleur robot du monde', 'Un robot de 8 cm de haut'],
    'A claim nobody can check. A figure is worth more.', '无法证实的说法。一个具体数字更有说服力。', 'Invérifiable : un chiffre vaut mieux.');
  T('hurry', 0.75, 'strike', 'dépêchez-vous|n\'attendez plus|ne manquez pas (?:cette|cette incroyable|votre) (?:occasion|chance)|agissez (?:vite|maintenant)', '', ['Dépêchez-vous !', 'Livré en 3 jours'],
    'Pushing people makes them leave. Delete it.', '催促只会赶走顾客，删掉。', 'Presser le client le fait fuir.');
  T('short-warranty', 1.5, 'under', 'garantie (?:de |d\')?(?:un an|1 an|12 mois|6 mois|six mois|3 mois|trois mois|90 jours|30 jours)|(?:un an|1 an|12 mois|6 mois|3 mois|90 jours) de garantie', 'Garantie légale de 2 ans', ['12 mois de garantie', 'Garantie 2 ans'],
    'In France and the EU the legal guarantee is 2 years. "12 months" looks like less than the law.', '法国和欧盟的法定保修是 2 年。写"12 个月"等于低于法律要求。', 'La garantie légale de conformité est de 2 ans : « 12 mois » paraît en dessous de la loi.');
  T('short-return', 1.5, 'under', '(?:retours?|remboursements?|rétractation|échange)(?: \\p{L}+)? (?:sous|dans les|de|pendant|en) (?:3|5|7|sept|10|dix) jours|(?:7|sept|10|dix) jours (?:pour (?:changer|retourner|renvoyer)|de (?:retour|rétractation))', '14 jours pour changer d’avis', ['Retour sous 7 jours', '14 jours pour changer d’avis'],
    'Online buyers in the EU have 14 days to change their mind.', '欧盟网购有 14 天无理由退货权，7 天不够。', 'En ligne, le client a 14 jours pour se rétracter.');
  T('extra-tax', 1.5, 'under', '(?:taxes?|TVA|(?:droits|frais) de douane)(?: \\p{L}+){0,5} (?:à la charge de l\'acheteur|à la charge du client|à votre charge|responsabilité de l\'acheteur|non (?:comprises?|inclus|incluses?)|pas (?:comprises?|incluses?))', 'prix TTC, sans frais à la livraison', ['Taxes non comprises', 'Prix TTC'],
    'Prices shown to French shoppers include VAT. A surprise at the door loses the customer.', '给法国消费者看的价格必须含税。收货时再补税，顾客就跑了。', 'Un prix affiché au consommateur s’entend TTC.');

  /* extra conditions: case-sensitive phrases, words that must or must not be nearby */
  BD.rules.forEach(function (r) {
    if (r.cs && r.rx) r.rx = new RegExp(r.rx.source, 'gu');
    if (!r.rx || !(r.ctx || r.notctx || r.notbefore)) return;
    var say = r.say; r.say = function (m, c, a, b) {
      if (r.ctx && !r.ctx.test(c.s) || r.notctx && r.notctx.test(c.s) || r.notbefore && r.notbefore.test(c.s.slice(0, a))) return false;
      return typeof say === 'function' ? say(m, c, a, b) : say;
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
