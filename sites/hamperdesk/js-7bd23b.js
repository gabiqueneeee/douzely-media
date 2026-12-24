/* data.js */
/* HamperDesk: fixed data.
   1. Hong Kong districts, 2. public holidays and festival dates, 3. the sample shop, 4. the sample list and orders.
   Everything in parts 3 and 4 is invented: shop, people, companies, buildings, streets and phone numbers. */
(function (root) {
  'use strict';
  var HD = root.HD = root.HD || {};

  /* ---------- 1. Districts: English, Chinese, delivery area, other spellings ----------
     hki = Hong Kong Island, kln = Kowloon, nt = New Territories, isl = Lantau and outlying islands */
  HD.ZONES = ['hki', 'kln', 'nt', 'isl'];
  HD.REGIONS = [
    ['Hong Kong Island', '香港島', 'hki', 'hkisland|港島'],
    ['Kowloon', '九龍', 'kln', 'kln|kl'],
    ['New Territories', '新界', 'nt', 'nt|nterritories'],
    ['Lantau and islands', '離島', 'isl', 'lantau|lantauisland|大嶼山|outlyingislands|islands']
  ];
  HD.DISTRICTS = [
    ['Central', '中環', 'hki', 'centraldistrict'], ['Admiralty', '金鐘', 'hki', ''], ['Sheung Wan', '上環', 'hki', ''],
    ['Sai Ying Pun', '西營盤', 'hki', 'syp'], ['Shek Tong Tsui', '石塘咀', 'hki', ''], ['Kennedy Town', '堅尼地城', 'hki', 'ktown'],
    ['Mid-Levels', '半山', 'hki', 'midlevel|半山區|西半山'], ['The Peak', '山頂', 'hki', 'peak|victoriapeak'],
    ['Wan Chai', '灣仔', 'hki', ''], ['Causeway Bay', '銅鑼灣', 'hki', 'cwb'], ['Happy Valley', '跑馬地', 'hki', ''],
    ['Tai Hang', '大坑', 'hki', ''], ['Tin Hau', '天后', 'hki', ''], ['Fortress Hill', '炮台山', 'hki', ''],
    ['North Point', '北角', 'hki', ''], ['Quarry Bay', '鰂魚涌', 'hki', '側魚涌'], ['Tai Koo', '太古', 'hki', 'taikooshing|太古城'],
    ['Sai Wan Ho', '西灣河', 'hki', ''], ['Shau Kei Wan', '筲箕灣', 'hki', 'shaukiwan'], ['Chai Wan', '柴灣', 'hki', ''],
    ['Heng Fa Chuen', '杏花邨', 'hki', '杏花村'], ['Siu Sai Wan', '小西灣', 'hki', ''], ['Pok Fu Lam', '薄扶林', 'hki', ''],
    ['Cyberport', '數碼港', 'hki', ''], ['Aberdeen', '香港仔', 'hki', ''], ['Ap Lei Chau', '鴨脷洲', 'hki', 'apleichau'],
    ['Wong Chuk Hang', '黃竹坑', 'hki', ''], ['Deep Water Bay', '深水灣', 'hki', ''], ['Repulse Bay', '淺水灣', 'hki', ''],
    ['Stanley', '赤柱', 'hki', ''], ['Shek O', '石澳', 'hki', ''],

    ['Tsim Sha Tsui', '尖沙咀', 'kln', 'tst|尖沙嘴|tsimshatsuieast|tsteast|尖東'], ['Jordan', '佐敦', 'kln', ''],
    ['Yau Ma Tei', '油麻地', 'kln', 'yaumati'], ['West Kowloon', '西九龍', 'kln', '西九'], ['Mong Kok', '旺角', 'kln', ''],
    ['Tai Kok Tsui', '大角咀', 'kln', '大角嘴'], ['Olympic', '奧運', 'kln', ''], ['Prince Edward', '太子', 'kln', ''],
    ['Sham Shui Po', '深水埗', 'kln', 'ssp|深水步'], ['Cheung Sha Wan', '長沙灣', 'kln', 'csw'], ['Lai Chi Kok', '荔枝角', 'kln', 'lck'],
    ['Mei Foo', '美孚', 'kln', ''], ['Shek Kip Mei', '石硤尾', 'kln', ''], ['Kowloon Tong', '九龍塘', 'kln', 'klntong'],
    ['Ho Man Tin', '何文田', 'kln', 'homantin'], ['Hung Hom', '紅磡', 'kln', ''], ['Whampoa', '黃埔', 'kln', ''],
    ['To Kwa Wan', '土瓜灣', 'kln', ''], ['Kowloon City', '九龍城', 'kln', ''], ['Kai Tak', '啟德', 'kln', '啓德'],
    ['San Po Kong', '新蒲崗', 'kln', ''], ['Wong Tai Sin', '黃大仙', 'kln', ''], ['Diamond Hill', '鑽石山', 'kln', ''],
    ['Choi Hung', '彩虹', 'kln', ''], ['Ngau Tau Kok', '牛頭角', 'kln', ''], ['Kowloon Bay', '九龍灣', 'kln', 'klnbay'],
    ['Kwun Tong', '觀塘', 'kln', ''], ['Lam Tin', '藍田', 'kln', ''], ['Yau Tong', '油塘', 'kln', ''],

    ['Kwai Chung', '葵涌', 'nt', ''], ['Kwai Fong', '葵芳', 'nt', ''], ['Tsuen Wan', '荃灣', 'nt', ''], ['Tsing Yi', '青衣', 'nt', ''],
    ['Ma Wan', '馬灣', 'nt', ''], ['Sham Tseng', '深井', 'nt', ''], ['Tuen Mun', '屯門', 'nt', ''], ['Yuen Long', '元朗', 'nt', ''],
    ['Tin Shui Wai', '天水圍', 'nt', ''], ['Kam Tin', '錦田', 'nt', ''], ['Fanling', '粉嶺', 'nt', ''], ['Sheung Shui', '上水', 'nt', ''],
    ['Tai Po', '大埔', 'nt', ''], ['Science Park', '科學園', 'nt', ''], ['Sha Tin', '沙田', 'nt', ''], ['Fo Tan', '火炭', 'nt', ''],
    ['Tai Wai', '大圍', 'nt', ''], ['Ma On Shan', '馬鞍山', 'nt', ''], ['Sai Kung', '西貢', 'nt', ''],
    ['Clear Water Bay', '清水灣', 'nt', ''], ['Tseung Kwan O', '將軍澳', 'nt', 'tko'], ['Hang Hau', '坑口', 'nt', ''],

    ['Tung Chung', '東涌', 'isl', ''], ['Chek Lap Kok', '赤鱲角', 'isl', 'airport|hkia|機場|香港機場'], ['Discovery Bay', '愉景灣', 'isl', 'db'],
    ['Mui Wo', '梅窩', 'isl', ''], ['Tai O', '大澳', 'isl', ''], ['Cheung Chau', '長洲', 'isl', ''],
    ['Lamma Island', '南丫島', 'isl', 'lamma'], ['Peng Chau', '坪洲', 'isl', '']
  ];

  /* ---------- 2. Public holidays (Hong Kong general holidays) and the three gift seasons ---------- */
  HD.HOLIDAYS = {
    '2026-12-25': ['Christmas Day', '聖誕節', 'Noël'],
    '2026-12-26': ['First weekday after Christmas Day', '聖誕節後第一個周日', 'Lendemain de Noël'],
    '2027-01-01': ['New Year\'s Day', '一月一日', 'Jour de l\'an'],
    '2027-02-06': ['Lunar New Year\'s Day', '農曆年初一', 'Nouvel an lunaire'],
    '2027-02-08': ['Third day of Lunar New Year', '農曆年初三', '3e jour du nouvel an lunaire'],
    '2027-02-09': ['Fourth day of Lunar New Year', '農曆年初四', '4e jour du nouvel an lunaire'],
    '2027-03-26': ['Good Friday', '耶穌受難節', 'Vendredi saint'],
    '2027-03-27': ['Day following Good Friday', '耶穌受難節翌日', 'Lendemain du Vendredi saint'],
    '2027-03-29': ['Easter Monday', '復活節星期一', 'Lundi de Pâques'],
    '2027-04-05': ['Ching Ming Festival', '清明節', 'Fête de Ching Ming'],
    '2027-05-01': ['Labour Day', '勞動節', 'Fête du travail'],
    '2027-05-13': ['Birthday of the Buddha', '佛誕', 'Anniversaire du Bouddha'],
    '2027-06-09': ['Tuen Ng Festival', '端午節', 'Fête des bateaux-dragons'],
    '2027-07-01': ['HKSAR Establishment Day', '香港特別行政區成立紀念日', 'Jour de la RAS de Hong Kong'],
    '2027-09-16': ['Day following Mid-Autumn Festival', '中秋節翌日', 'Lendemain de la mi-automne'],
    '2027-10-01': ['National Day', '國慶日', 'Fête nationale'],
    '2027-10-08': ['Chung Yeung Festival', '重陽節', 'Fête de Chung Yeung'],
    '2027-12-25': ['Christmas Day', '聖誕節', 'Noël'],
    '2027-12-27': ['First weekday after Christmas Day', '聖誕節後第一個周日', 'Lendemain de Noël']
  };
  HD.HOLIDAYS_UNTIL = '2027-12-31';
  HD.SEASONS = [
    { id: 'cny', date: '2027-02-06', name: ['Chinese New Year', '農曆新年', 'Nouvel an chinois'] },
    { id: 'maf', date: '2027-09-15', name: ['Mid-Autumn Festival', '中秋節', 'Fête de la mi-automne'] },
    { id: 'xmas', date: '2027-12-25', name: ['Christmas', '聖誕節', 'Noël'] }
  ];

  /* The notice that Hong Kong shops display when they sell wine and spirits. Do not edit the wording. */
  HD.NOTICE = {
    en: 'Under the law of Hong Kong, intoxicating liquor must not be sold or supplied to a minor in the course of business.',
    zh: '根據香港法律，不得在業務過程中，向未成年人售賣或供應令人醺醉的酒類。'
  };

  /* ---------- 3. The sample shop. Prices in cents, percentages in hundredths of a percent (300 = 3%) ---------- */
  HD.sampleShop = function () {
    return {
      name: 'Quince & Lantern', phone: '+852 0000 0000', email: 'gifts@example.com', address: 'Shop 3, Porcelain Tower, 8 Old Clock Street, Hong Kong',
      prefix: 'QL', valid: 14, deposit: 50,
      products: [
        { id: 'p1', art: 'crate', price: 68000, wine: false, cold: true, name: ['The Terrace', '露台禮盒', 'La Terrasse'],
          has: ['Comté cheese, 200 g', 'Dry-cured ham, 100 g', 'Fig jam, 120 g', 'Seed crackers, 1 box'] },
        { id: 'p2', art: 'pair', price: 118000, wine: true, cold: false, name: ['Cellar Pair', '雙瓶佳釀', 'Duo de cave'],
          has: ['Red Burgundy, 75 cl', 'White Loire, 75 cl', 'Corkscrew', 'Tasting notes'] },
        { id: 'p3', art: 'moon', price: 88000, wine: false, cold: false, name: ['Moon Table', '月下茶席', 'Table de lune'],
          has: ['Butter mooncakes, 4', 'Oolong tea, 50 g', 'Osmanthus honey, 110 g', 'Candied pomelo, 80 g'] },
        { id: 'p4', art: 'drawer', price: 42000, wine: false, cold: false, name: ['Sweet Drawer', '甜蜜抽屜', 'Le tiroir à douceurs'],
          has: ['Filled chocolates, 12', 'Salted caramels, 100 g', 'Fruit jellies, 9'] },
        { id: 'p5', art: 'case', price: 198000, wine: true, cold: true, name: ['The Long Lunch', '悠長午宴', 'Le long déjeuner'],
          has: ['Champagne, 75 cl', 'Truffle Brie, 250 g', 'Duck rillettes, 180 g', 'Olive oil, 25 cl', 'Oak board'] },
        { id: 'p6', art: 'share', price: 56000, wine: false, cold: false, name: ['Tea Break Box', '茶點分享盒', 'La boîte du goûter'],
          has: ['Madeleines, 24', 'Almond biscuits, 24', 'Black tea bags, 20'] }
      ],
      steps: [{ from: 10, bp: 300 }, { from: 25, bp: 500 }, { from: 50, bp: 800 }, { from: 100, bp: 1200 }],
      fees: { hki: 8000, kln: 10000, nt: 13000, isl: 22000 },
      oneFee: true,
      card: { price: 800, max: 120 },
      days: { lead: 3, cut: 14, sunday: false, holidays: false, closed: [], cap: 120 },
      season: { weeks: 8, before: 2, pack: 3 },
      extra: []
    };
  };

  /* ---------- 4. The sample list: 24 people in 25 rows, as an office would paste it from a spreadsheet ---------- */
  HD.SAMPLE_CLIENT = { company: 'Teapot Harbour Media', contact: 'Nora Cheng', phone: '+852 0000 0000', email: 'nora@example.com' };
  HD.SAMPLE_FROM = 'Everyone at Teapot Harbour Media';
  HD.SAMPLE_MESSAGE = 'Thank you for a good year together.';
  HD.SAMPLE_ITEMS = { p1: 18, p2: 6 };
  HD.SAMPLE_LIST = [
    ['Name', 'Company', 'Tel', 'Address', 'District', 'Message'],
    ['Elaine Kwok', 'Ninefold Marsh Solicitors', '0000 0001', '18/F, Kingfisher House, 210 Tidewater Road', 'Sheung Wan', ''],
    ['陳美玲', 'Umbra Kite Design', '+852 0000 0002', 'Room 1204, Porcelain Tower, 8 Old Clock Street', 'Wanchai', '多謝您一年來的支持，祝身體健康！'],
    ['Julien Marchetti', 'Brasswren Hotels', '0000-0003', '22/F, Ninefold Centre, 1 Ferrygate Street', 'Central', 'Merci pour cette belle année de travail ensemble !'],
    ['Priya Raman', 'Tramline Nine Ventures', '0000 0004', 'Unit 905, Blue Junk Building, 77 Cormorant Road', 'Quarry Bay', ''],
    ['Marcus Yip', 'Saltbox Freight', '0000 005', '9/F, Long Table Plaza, 340 Plumstone Street', 'Kwun Tong', ''],
    ['Hélène Dubreuil', 'Copperpot Events', '0000 0006', 'Magpie Court, 15 Paper Kite Lane', 'Kennedy Town', 'Hélène, à très vite pour le prochain projet.'],
    ['Samuel Adeyemi', 'Quillfeather Partners', '0000 0007', '31/F, Cinnabar Centre, 2 Teahouse Row', 'Admiralty', ''],
    ['Yuki Tanabe', 'Moonpeg Studio', '00000008', 'Room 602, Magpie Court, 15 Paper Kite Lane', 'Kennedy Town', ''],
    ['Oliver Grant-Whitlow', 'Lanternfish Brokers', '0000 0009', '12/F, Kingfisher House, 210 Tidewater Road', 'Sheung Wan', ''],
    ['李家豪', 'Thistlecrane Engineering', '0000 0010', '九龍灣海鷗道77號藍舟大廈15樓', '九龍灣', '祝生意興隆，合作愉快！'],
    ['Camille Fournier', 'Brasswren Hotels', '0000 0011', '22/F, Ninefold Centre, 1 Ferrygate Street', 'Central', ''],
    ['Desmond Tse', 'Oddly Bright Lighting', '0000 0012', 'Unit 3, 8/F, Long Table Plaza, 340 Plumstone Street', 'Causeway Bey', ''],
    ['Anjali Mehrotra', 'Paperweight Audit', '0000 0013', '27/F, Moonrake Tower, 60 Nine Lantern Street', 'TST', ''],
    ['Benedict Ong', 'Saltbox Freight', '0000 0014', '9/F, Long Table Plaza, 340 Plumstone Street', 'Kwun Tong', ''],
    ['Sofia Lindqvist', 'Umbra Kite Design', '0000 0015', 'Room 1204, Porcelain Tower, 8 Old Clock Street', 'Wan Chai', 'Dear Sofia, thank you for the late calls, the early drafts, the kind words on the difficult days and for never once missing a deadline this year.'],
    ['Winnie Fung', 'Quillfeather Partners', '0000 0016', '31/F, Cinnabar Centre, 2 Teahouse Row', 'Admiralty', ''],
    ['Tomás Ferreira', 'Copperpot Events', '852 0000 0017', 'Shop 4, G/F, Plum Arcade, 33 Teahouse Row', 'North Point', ''],
    ['黃詠詩', 'Paperweight Audit', '0000 0018', '27/F, Moonrake Tower, 60 Nine Lantern Street', '尖沙咀', '多謝幫忙！'],
    ['Kwok Elaine', 'Ninefold Marsh Solicitors', '0000 0001', '18/F, Kingfisher House, 210 Tidewater Road', 'Sheung Wan', ''],
    ['Rahul Bannerjee', 'Tramline Nine Ventures', '0000 0019', 'Flat B, 21/F, Heron Heights, 5 Saffron Path', 'Sha Tin', ''],
    ['Megan Prowse', 'Lanternfish Brokers', '', '12/F, Kingfisher House, 210 Tidewater Road', 'Sheung Wan', ''],
    ['Vincent Lau', 'Thistlecrane Engineering', '0000 0021', 'Workshop 12, 5/F, Blue Junk Building, 77 Cormorant Road', 'Chai Wan', ''],
    ['Isabelle Roche', 'Moonpeg Studio', '0000 0022', 'House 7, Heron Bay, 41 Saffron Path', 'Sai Kung', 'Merci Isabelle, et bonnes fêtes à toute la famille.'],
    ['Karim Haddad', 'Oddly Bright Lighting', '0000 0023', '3/F, Cooper Yard, 19 Old Clock Street', 'Tsuen Wan', ''],
    ['Fiona Macrae', 'Teapot Harbour Media', '0000 0024', '16/F, Lotus Works, 28 Ferrygate Street', 'Wong Chuk Hang', '']
  ];
  HD.sampleText = function () { return HD.SAMPLE_LIST.map(function (r) { return r.join('\t'); }).join('\n'); };

  /* The people inside the other sample orders are put together from these invented parts */
  HD.POOL = {
    given: ['Ada', 'Bruno', 'Carmen', 'Dorothy', 'Emile', 'Freya', 'Gordon', 'Harriet', 'Ivan', 'Joyce', 'Kelvin', 'Louise', 'Mandy', 'Nadia', 'Oscar', 'Peggy', 'Quentin', 'Rosa', 'Simon', 'Teresa', 'Ulrich', 'Vivian', 'Walter', 'Yolanda'],
    family: ['Chan', 'Dalloway', 'Szeto', 'Marchand', 'Ng', 'Okafor', 'Lam', 'Ferris', 'Iyer', 'Poon', 'Castellan', 'Mok', 'Brandt', 'Leung', 'Sorel', 'Hui', 'Watanabe', 'Tang', 'Quigley'],
    firm: ['Harrowgate Tiles', 'Pocketwatch Capital', 'Sixpence Learning', 'Driftwood Legal', 'Lemon Yard Foods', 'Northkite Travel', 'Velvet Stapler', 'Tin Whistle Media', 'Orchard Row Bank', 'Parasol Health', 'Bluebottle Cargo'],
    tower: ['Kingfisher House', 'Porcelain Tower', 'Ninefold Centre', 'Blue Junk Building', 'Long Table Plaza', 'Moonrake Tower', 'Cinnabar Centre', 'Lotus Works'],
    street: ['210 Tidewater Road', '8 Old Clock Street', '1 Ferrygate Street', '77 Cormorant Road', '340 Plumstone Street', '60 Nine Lantern Street', '2 Teahouse Row', '28 Ferrygate Street'],
    area: ['Sheung Wan', 'Wan Chai', 'Central', 'Quarry Bay', 'Kwun Tong', 'Tsim Sha Tsui', 'Admiralty', 'Wong Chuk Hang', 'Causeway Bay', 'Kowloon Bay', 'Tai Koo', 'Tsuen Wan', 'Sha Tin']
  };
  /* status, client firm, contact, gifts, delivery day counted in working days from today */
  /* what is inside the sample gifts, in Chinese and French. A shop's own lines are shown as typed */
  HD.INSIDE = {
    'Comté cheese, 200 g': ['康堤芝士 200 克', 'Comté, 200 g'], 'Dry-cured ham, 100 g': ['風乾火腿 100 克', 'Jambon cru, 100 g'], 'Fig jam, 120 g': ['無花果醬 120 克', 'Confiture de figues, 120 g'], 'Seed crackers, 1 box': ['種籽脆餅 1 盒', 'Crackers aux graines, 1 boîte'],
    'Red Burgundy, 75 cl': ['布根地紅酒 750 毫升', 'Bourgogne rouge, 75 cl'], 'White Loire, 75 cl': ['羅亞爾河白酒 750 毫升', 'Loire blanc, 75 cl'], 'Corkscrew': ['開瓶器', 'Tire-bouchon'], 'Tasting notes': ['品酒筆記', 'Notes de dégustation'],
    'Butter mooncakes, 4': ['牛油月餅 4 個', 'Gâteaux de lune au beurre, 4'], 'Oolong tea, 50 g': ['烏龍茶 50 克', 'Thé oolong, 50 g'], 'Osmanthus honey, 110 g': ['桂花蜜 110 克', 'Miel d\'osmanthe, 110 g'], 'Candied pomelo, 80 g': ['糖漬柚皮 80 克', 'Pomelo confit, 80 g'],
    'Filled chocolates, 12': ['夾心朱古力 12 粒', 'Chocolats fourrés, 12'], 'Salted caramels, 100 g': ['海鹽焦糖 100 克', 'Caramels au sel, 100 g'], 'Fruit jellies, 9': ['水果軟糖 9 粒', 'Pâtes de fruits, 9'],
    'Champagne, 75 cl': ['香檳 750 毫升', 'Champagne, 75 cl'], 'Truffle Brie, 250 g': ['松露布利芝士 250 克', 'Brie à la truffe, 250 g'], 'Duck rillettes, 180 g': ['鴨肉醬 180 克', 'Rillettes de canard, 180 g'], 'Olive oil, 25 cl': ['橄欖油 250 毫升', 'Huile d\'olive, 25 cl'], 'Oak board': ['橡木砧板', 'Planche en chêne'],
    'Madeleines, 24': ['瑪德蓮蛋糕 24 個', 'Madeleines, 24'], 'Almond biscuits, 24': ['杏仁餅乾 24 塊', 'Biscuits aux amandes, 24'], 'Black tea bags, 20': ['紅茶包 20 個', 'Sachets de thé noir, 20']
  };
  HD.inside = function (x) { var t = HD.INSIDE[x]; return !t || HD.lang === 'en' ? x : t[HD.lang === 'zh' ? 0 : 1]; };
  HD.SAMPLE_ORDERS = [
    { ref: 101, st: 'delivered', co: 'Oddly Bright Lighting', who: 'Karim Haddad', items: { p4: 8 }, day: -4 },
    { ref: 102, st: 'packed', co: 'Paperweight Audit', who: 'Anjali Mehrotra', items: { p1: 10, p5: 2 }, day: 1 },
    { ref: 103, st: 'confirmed', co: 'Brasswren Hotels', who: 'Camille Fournier', items: { p3: 22, p5: 6 }, day: 3 },
    { ref: 104, st: 'confirmed', co: 'Moonpeg Studio', who: 'Yuki Tanabe', items: { p4: 9, p1: 3 }, day: 3 },
    { ref: 105, st: 'quoted', co: 'Lanternfish Brokers', who: 'Oliver Grant-Whitlow', items: { p2: 30 }, day: 9 },
    { ref: 106, st: 'new', co: 'Thistlecrane Engineering', who: 'Vincent Lau', items: { p6: 6, p1: 9 }, day: 8, gaps: true }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
;
/* logic.js */
/* HamperDesk: the rules for dates, money and seasons. No screen code here.
   Money is always a whole number of cents. Dates are text (YYYY-MM-DD) and are counted in UTC,
   so no time zone or summer time can shift a day. */
(function (root) {
  'use strict';
  var HD = root.HD = root.HD || {};

  /* ---------- dates ---------- */
  HD.now = function () { // Hong Kong is UTC+8 all year
    var d = new Date(Date.now() + 8 * 3600e3);
    return { date: d.toISOString().slice(0, 10), hour: d.getUTCHours(), min: d.getUTCMinutes() };
  };
  function utc(s) { return Date.parse(s + 'T00:00:00Z'); }
  HD.isDate = function (s) { return /^\d{4}-\d\d-\d\d$/.test(s || '') && !isNaN(utc(s)) && new Date(utc(s)).toISOString().slice(0, 10) === s; };
  HD.add = function (s, n) { return new Date(utc(s) + n * 864e5).toISOString().slice(0, 10); };
  HD.dow = function (s) { return new Date(utc(s)).getUTCDay(); };
  HD.diff = function (a, b) { return Math.round((utc(b) - utc(a)) / 864e5); };

  /* why the shop does not work on a given day: 'closed', 'holiday', 'sunday' or '' */
  HD.offReason = function (d, s) {
    if (s.days.closed.indexOf(d) >= 0) return 'closed';
    if (HD.HOLIDAYS[d] && !s.days.holidays) return 'holiday';
    if (HD.dow(d) === 0 && !s.days.sunday) return 'sunday';
    return '';
  };
  /* n working days after (or before, if n is negative) a day. 0 gives the day itself, or the next working day */
  HD.workdays = function (d, n, s) {
    var step = n < 0 ? -1 : 1, left = Math.abs(n), guard = 0;
    while (HD.offReason(d, s) && guard++ < 400) d = HD.add(d, step);
    while (left > 0 && guard++ < 1500) { d = HD.add(d, step); if (!HD.offReason(d, s)) left--; }
    return d;
  };
  /* the first day the shop can deliver an order that is confirmed at this moment */
  HD.earliest = function (now, s) {
    var start = now.date;
    if (HD.offReason(start, s)) start = HD.workdays(start, 0, s);
    else if (now.hour >= s.days.cut) start = HD.workdays(start, 1, s);
    return HD.workdays(start, s.days.lead, s);
  };
  /* the last day on which an order for day d can be confirmed (before the cut-off hour) */
  HD.lastOrder = function (d, s) { return s.days.lead > 0 ? HD.workdays(d, -s.days.lead, s) : HD.workdays(d, 0, s); };

  HD.bookedOn = function (d, orders, exceptId) {
    var n = 0;
    (orders || []).forEach(function (o) {
      if (o.day === d && o.id !== exceptId && (o.status === 'confirmed' || o.status === 'packed')) n += HD.boxes(o);
    });
    return n;
  };
  /* everything the calendar needs to know about one day */
  HD.dayState = function (d, now, s, orders, order) {
    var off = HD.offReason(d, s), booked = HD.bookedOn(d, orders, order && order.id), need = order ? HD.boxes(order) : 0;
    var why = d < now.date ? 'past' : off ? off : d < HD.earliest(now, s) ? 'late' : (s.days.cap > 0 && booked + need > s.days.cap) ? 'full' : '';
    return { date: d, why: why, open: !why, holiday: HD.HOLIDAYS[d] || null, sunday: HD.dow(d) === 0, booked: booked, need: need };
  };
  /* working back from a festival: last delivery day, packing days, last order day, catalogue day */
  HD.seasonPlan = function (iso, s) {
    var last = HD.workdays(HD.add(iso, -Math.max(0, s.season.before)), 0, s), guard = 0;
    while (HD.diff(last, iso) < s.season.before && guard++ < 60) last = HD.workdays(last, -1, s);
    var pack = [], d = last, i;
    for (i = 0; i < s.season.pack; i++) { d = HD.workdays(d, -1, s); pack.unshift(d); }
    var cat = HD.add(iso, -7 * s.season.weeks); guard = 0;
    while (HD.offReason(cat, s) && guard++ < 60) cat = HD.add(cat, -1);
    return { festival: iso, last: last, pack: pack, order: HD.lastOrder(last, s), catalogue: cat };
  };

  /* ---------- money ---------- */
  HD.money = function (cents, bare) {
    var neg = cents < 0, n = Math.abs(cents), whole = Math.floor(n / 100), c = n % 100;
    var t = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + (c < 10 ? '0' : '') + c;
    return (neg ? '−' : '') + (bare ? '' : 'HK$') + t;
  };
  /* reads "1,180", "HK$ 1180.5" or "980.00" as cents; gives null when it is not an amount */
  HD.cents = function (text) {
    var t = String(text == null ? '' : text).replace(/hk\$|\$|,|\s|元/gi, '');
    if (!/^\d{1,7}(\.\d{0,2})?$/.test(t)) return null;
    var p = t.split('.');
    return parseInt(p[0], 10) * 100 + parseInt(((p[1] || '') + '00').slice(0, 2), 10);
  };
  /* bp hundredths of a percent of an amount, rounded half up to the cent, without leaving exact whole numbers */
  HD.percent = function (cents, bp) {
    var q = Math.floor(cents / 10000), r = cents % 10000;
    return q * bp + Math.floor((r * bp + 5000) / 10000);
  };
  HD.pct = function (bp) { return String(bp / 100) + '%'; };
  HD.boxes = function (o) { var n = 0, k; for (k in o.items) n += o.items[k] || 0; return n; };
  HD.product = function (s, id) { for (var i = 0; i < s.products.length; i++) if (s.products[i].id === id) return s.products[i]; return null; };
  HD.sortedSteps = function (s) { return s.steps.filter(function (x) { return x.from > 0 && x.bp > 0; }).sort(function (a, b) { return a.from - b.from; }); };
  HD.stepFor = function (n, s) { var hit = null; HD.sortedSteps(s).forEach(function (x) { if (n >= x.from) hit = x; }); return hit; };

  /* one stop for the courier: same address and same district. People without an address each count as one stop */
  HD.stopKey = function (p) {
    var a = HD.norm(p.address), d = HD.district(p.district);
    return a ? a + '|' + (d ? HD.norm(d.en) : '') : 'person ' + p.id;
  };
  /* The whole price of an order. s is the shop, or the copy of its prices kept with a quoted order */
  HD.price = function (o, s) {
    var r = { lines: [], goods: 0, boxes: 0, step: null, off: 0, cards: 0, cardCount: 0, stops: [], delivery: 0, waiting: 0, total: 0, deposit: 0, wine: false, cold: false };
    s.products.forEach(function (p) {
      var q = o.items[p.id] || 0; if (!q) return;
      r.lines.push({ id: p.id, name: p.name, q: q, unit: p.price, amount: q * p.price });
      r.goods += q * p.price; r.boxes += q; if (p.wine) r.wine = true; if (p.cold) r.cold = true;
    });
    r.step = HD.stepFor(r.boxes, s);
    r.off = r.step ? HD.percent(r.goods, r.step.bp) : 0;
    r.cardCount = o.cards ? r.boxes : 0;
    r.cards = r.cardCount * s.card.price;
    var seen = {}, count = {};
    o.people.forEach(function (p) {
      var d = HD.district(p.district, s), z = d && d.zone;
      if (!z) { r.waiting++; return; }
      var k = s.oneFee ? HD.stopKey(p) : p.id; if (seen[k]) return; seen[k] = 1;
      count[z] = (count[z] || 0) + 1;
    });
    HD.ZONES.forEach(function (z) { if (count[z]) { var a = count[z] * s.fees[z]; r.stops.push({ zone: z, n: count[z], fee: s.fees[z], amount: a }); r.delivery += a; } });
    r.total = r.goods - r.off + r.cards + r.delivery;
    r.deposit = HD.percent(r.total, Math.round(s.deposit * 100));
    r.each = r.boxes ? Math.floor((r.total * 2 + r.boxes) / (2 * r.boxes)) : 0;
    return r;
  };
  /* how far the next volume price is, and what those extra boxes would really add */
  HD.nextStep = function (o, s) {
    var n = HD.boxes(o), next = null, best = null;
    if (!n) return null;
    HD.sortedSteps(s).forEach(function (x) { if (!next && x.from > n) next = x; });
    if (!next) return null;
    s.products.forEach(function (p) { if ((o.items[p.id] || 0) > (best ? o.items[best.id] : 0)) best = p; });
    if (!best) return null;
    var add = next.from - n, a = HD.price(o, s), items = {}, k;
    for (k in o.items) items[k] = o.items[k];
    items[best.id] = (items[best.id] || 0) + add;
    var b = HD.price({ items: items, cards: false, people: [] }, s);
    return { add: add, from: next.from, bp: next.bp, id: best.id, name: best.name, extra: (b.goods - b.off) - (a.goods - a.off) };
  };

  /* ---------- who gets which gift ---------- */
  /* Gives every person without a chosen gift the next one that is still free, in the order of the shelf.
     Rows that may be the same person twice (from the checks, if given) come last */
  HD.assign = function (o, s, bad) {
    function twice(p) { return !!(bad && bad[p.id] && bad[p.id].some(function (x) { return x.k === 'twin'; })); }
    var left = {}, order = s.products.map(function (p) { left[p.id] = o.items[p.id] || 0; return p.id; });
    o.people.forEach(function (p) { if (p.set && left[p.gift] != null) left[p.gift] -= p.qty; else { p.set = false; p.gift = ''; } });
    o.people.filter(function (p) { return !twice(p); }).concat(o.people.filter(twice)).forEach(function (p) {
      if (p.set) return;
      for (var i = 0; i < order.length; i++) if (left[order[i]] >= p.qty) { p.gift = order[i]; left[order[i]] -= p.qty; return; }
    });
    var spare = 0, short = 0;
    order.forEach(function (id) { if (left[id] > 0) spare += left[id]; if (left[id] < 0) short -= left[id]; });
    o.people.forEach(function (p) { if (!p.gift) short += p.qty; });
    return { spare: spare, short: short, left: left };
  };
  HD.peopleBoxes = function (o) { return o.people.reduce(function (n, p) { return n + p.qty; }, 0); };

  /* ---------- packing: what to take from the shelf for a set of orders ---------- */
  HD.shelf = function (orders, s) {
    var sum = {}, list = [];
    orders.forEach(function (o) {
      (o.snap || s).products.forEach(function (p) {
        var q = o.items[p.id] || 0; if (!q) return;
        p.has.forEach(function (line) {
          line = String(line).trim(); if (!line) return;
          if (!sum[line]) { sum[line] = { what: line, n: 0 }; list.push(sum[line]); }
          sum[line].n += q;
        });
      });
    });
    return list.sort(function (a, b) { return b.n - a.n || (a.what < b.what ? -1 : 1); });
  };

  /* ---------- files ---------- */
  HD.csv = function (rows) { // UTF-8 with a mark at the start so that Excel shows Chinese and accents
    return '\ufeff' + rows.map(function (r) {
      return r.map(function (v) {
        v = String(v == null ? '' : v).replace(/\r\n?|\n/g, ' ');
        if (/^[=+\-@\t]/.test(v) && !/^\+?[\d ]+$/.test(v)) v = "'" + v; // a cell must never run as a formula
        return /[",;]|^\s|\s$/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
      }).join(',');
    }).join('\r\n') + '\r\n';
  };
  HD.ics = function (events, stamp) { // events: {id, date, title, text, hour (optional)}
    function esc(t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
    function fold(line) { // no line longer than 75 bytes
      var out = '', n = 0, ch, w, i, a = Array.from(line);
      for (i = 0; i < a.length; i++) {
        ch = a[i]; w = unescape(encodeURIComponent(ch)).length;
        if (n + w > 73) { out += '\r\n '; n = 1; }
        out += ch; n += w;
      }
      return out;
    }
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//HamperDesk//Season dates//EN', 'CALSCALE:GREGORIAN'];
    events.forEach(function (e) {
      L.push('BEGIN:VEVENT', 'UID:' + e.id + '@hamperdesk', 'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + e.date.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + HD.add(e.date, 1).replace(/-/g, ''),
        'SUMMARY:' + esc(e.title));
      if (e.text) L.push('DESCRIPTION:' + esc(e.text));
      L.push('TRANSP:TRANSPARENT', 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.map(fold).join('\r\n') + '\r\n';
  };

  /* ---------- sample orders for the board, always dated around today ---------- */
  HD.sampleOrders = function (s, now) {
    var P = HD.POOL, n = 0;
    return HD.SAMPLE_ORDERS.map(function (x) {
      var o = HD.newOrder(s), count = 0, k; for (k in x.items) count += x.items[k];
      o.id = 's' + x.ref; o.ref = s.prefix + '-0' + x.ref; o.status = x.st; o.sample = true;
      o.client = { company: x.co, contact: x.who, phone: '+852 0000 0000', email: 'orders@example.com' };
      o.from = x.co; o.message = 'With our thanks.'; o.items = Object.assign({}, x.items);
      var base = HD.workdays(now.date, 0, s); o.day = HD.workdays(base, x.day, s); o.created = HD.add(now.date, x.day > 5 ? -1 : -6);
      for (var i = 0; i < count; i++, n++) {
        var t = (n * 5 + x.ref) % P.tower.length, f = (n * 7 + x.ref) % P.firm.length;
        o.people.push(HD.person({
          name: P.given[(n * 11 + 3) % P.given.length] + ' ' + P.family[(n * 7 + 2) % P.family.length], company: P.firm[f],
          phone: '0000 0' + (100 + n), address: (3 + (n * 13) % 34) + '/F, ' + P.tower[t] + ', ' + P.street[t], district: P.area[(n * 3 + x.ref) % P.area.length]
        }, i + 1));
      }
      if (x.gaps) { o.people[2].phone = '0000 09'; o.people[6].address = P.tower[2] + ', ' + P.street[2]; }
      if (x.st !== 'new') o.snap = HD.snapshot(s);
      HD.assign(o, s);
      return o;
    });
  };
  /* a quoted order keeps the prices it was quoted at, even if the shop changes them later */
  HD.snapshot = function (s) {
    return JSON.parse(JSON.stringify({ products: s.products, steps: s.steps, fees: s.fees, oneFee: s.oneFee, card: s.card, deposit: s.deposit, extra: s.extra }));
  };
  var uid = 0;
  HD.newId = function (letter) { return letter + Date.now().toString(36) + (uid++).toString(36); };
  HD.newOrder = function () {
    return { id: HD.newId('o'), ref: '', status: 'draft', created: HD.now().date, client: { company: '', contact: '', phone: '', email: '' },
      from: '', message: '', items: {}, people: [], day: '', cards: true, adult: false, sample: false };
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* list.js */
/* HamperDesk: reading a pasted list and checking every row.
   These are fixed rules, written out below. They check the shape of an address, not whether it exists. */
(function (root) {
  'use strict';
  var HD = root.HD = root.HD || {};
  HD.MAX_PEOPLE = 1000;

  /* ---------- small helpers ---------- */
  function half(s) { // full-width digits and letters, as typed on some Chinese keyboards
    return s.replace(/[\uff01-\uff5e]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); }).replace(/\u3000/g, ' ');
  }
  function clean(s) { return String(s == null ? '' : s).replace(/[\u200b-\u200d\u2060\ufeff]/g, '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').trim(); }
  HD.clean = clean;
  var SIMPLE = { '环': '環', '钟': '鐘', '营': '營', '盘': '盤', '坚': '堅', '湾': '灣', '铜': '銅', '锣': '鑼', '马': '馬', '鱼': '魚', '鲗': '鰂', '鸭': '鴨', '龙': '龍', '红': '紅', '启': '啟', '岗': '崗', '钻': '鑽', '观': '觀', '蓝': '藍', '东': '東', '门': '門', '围': '圍', '头': '頭', '岭': '嶺', '将': '將', '军': '軍', '长': '長', '岛': '島', '黄': '黃', '泻': '瀉', '机': '機', '场': '場', '坟': '墳', '涌': '涌', '愉': '愉', '发': '發', '数': '數', '码': '碼', '清': '清', '荃': '荃', '贡': '貢', '锦': '錦', '台': '台', '炮': '炮', '杏': '杏' };
  /* for comparing: lower case, no accents, no spaces or signs, traditional characters */
  HD.norm = function (s) {
    return half(String(s == null ? '' : s)).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\u3400-\u9fff]/g, '').replace(/[\u4e00-\u9fff]/g, function (c) { return SIMPLE[c] || c; });
  };
  function distance(a, b) { // how many letters differ
    if (Math.abs(a.length - b.length) > 3) return 9;
    var prev = [], i, j, cur; for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) { cur = [i]; for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[b.length];
  }
  HD.letters = function (s) { // a Chinese character takes the room of two letters on the card
    var n = 0; Array.from(String(s || '')).forEach(function (c) { n += /[\u2e80-\u9fff\uac00-\ud7ff\uff00-\uffef]/.test(c) || c.length > 1 ? 2 : 1; }); return n;
  };

  /* ---------- districts ---------- */
  var index = null;
  function build() {
    index = {};
    HD.DISTRICTS.forEach(function (d) {
      var hit = { en: d[0], zh: d[1], zone: d[2] };
      [d[0], d[1]].concat(d[3] ? d[3].split('|') : []).forEach(function (k) { index[HD.norm(k)] = hit; });
    });
    HD.REGIONS.forEach(function (d) {
      var hit = { en: d[0], zh: d[1], zone: d[2], region: true };
      [d[0], d[1]].concat(d[3].split('|')).forEach(function (k) { if (!index[HD.norm(k)]) index[HD.norm(k)] = hit; });
    });
  }
  HD.extraDistricts = []; // names the shop adds in its settings
  HD.district = function (text) {
    if (!index) build();
    var k = HD.norm(text); if (!k) return null;
    if (index[k]) return index[k];
    for (var i = 0; i < HD.extraDistricts.length; i++) { var x = HD.extraDistricts[i]; if (HD.norm(x.en) === k || (x.zh && HD.norm(x.zh) === k)) return { en: x.en, zh: x.zh || '', zone: x.zone }; }
    k = k.replace(/(district|hongkong|hk|area|區)$/, '').replace(/^(hongkong|香港)/, '');
    return index[k] || null;
  };
  HD.guessDistrict = function (text) { // the nearest known name, for "Causeway Bey"
    if (!index) build();
    var k = HD.norm(text), best = null, score = 99;
    if (k.length < 3) return null;
    for (var key in index) { if (index[key].region || key.length < 3) continue; var d = distance(k, key); if (d < score) { score = d; best = index[key]; } }
    return best && score <= Math.max(1, Math.floor(k.length / 4)) ? best : null;
  };
  /* finds the district at the end of an address, or at the start of a Chinese one */
  HD.districtIn = function (address) {
    var parts = String(address || '').split(/[,，\n;]/).map(clean).filter(Boolean), i, d, m;
    for (i = parts.length - 1; i >= 1; i--) { d = HD.district(parts[i]); if (d && !d.region) return d; }
    var last = HD.norm(parts[parts.length - 1]).replace(/(hongkong|hk|kowloon|newterritories|nt)$/, '');
    if (!index) build();
    for (var key in index) if (/^[a-z]/.test(key) && key.length > 4 && !index[key].region && last.length > key.length && last.slice(-key.length) === key) return index[key];
    m = HD.norm(address).replace(/^香港(島)?/, '').replace(/^(九龍(?!灣|塘|城)|新界)/, '');
    for (var n = 4; n >= 2; n--) { d = index[m.slice(0, n)]; if (d && /[\u4e00-\u9fff]/.test(m.slice(0, n)) && !d.region) return d; }
    return null;
  };

  /* ---------- phone numbers ---------- */
  HD.phone = function (raw) {
    var s = clean(half(String(raw == null ? '' : raw))); if (!s) return { v: '', bad: 'none', n: 0 };
    if (/^\d([.,]\d+)?e\+?\d+$/i.test(s.replace(/\s/g, ''))) return { v: s, bad: 'sci', n: 0 };
    var ext = '', m = s.match(/\s*(?:ext\.?|x|內線|轉)\s*(\d{1,6})\s*$/i); if (m) { ext = ' ext. ' + m[1]; s = s.slice(0, m.index); }
    if (/[/|;]| or |或/i.test(s)) { var list = s.split(/[/|;]| or |或/i).map(HD.phone).filter(function (x) { return !x.bad; }); if (list.length) return { v: list[0].v + ext, bad: '', n: list[0].n, abroad: list[0].abroad }; }
    var plus = /^\+/.test(s), d = s.replace(/\D/g, '');
    if (/[a-z\u4e00-\u9fff]/i.test(s.replace(/\b(tel|phone|mobile|mob|hk)\b\.?:?/gi, ''))) return { v: s, bad: 'text', n: d.length };
    if (/^00[1-9]/.test(d) && d.length >= 11) { plus = true; d = d.slice(2); }
    if (d.slice(0, 3) === '852' && (plus || (d.length >= 10 && d.length <= 12))) { d = d.slice(3); plus = false; }
    if (plus) return d.length >= 8 && d.length <= 15 ? { v: s.replace(/^00/, '+').replace(/[^\d+ ]+/g, ' ').replace(/ +/g, ' ') + ext, bad: '', n: d.length, abroad: true } : { v: s, bad: d.length < 8 ? 'short' : 'long', n: d.length };
    if (d.length === 8) return { v: d.slice(0, 4) + ' ' + d.slice(4) + ext, bad: '', n: 8 };
    return { v: clean(s), bad: d.length ? (d.length < 8 ? 'short' : 'long') : 'text', n: d.length };
  };

  /* ---------- addresses ---------- */
  var UNIT = new RegExp([
    '\\b\\d+[a-z]?\\s*\\/?\\s*f\\b', '\\b[lu]?[gb]\\d?\\s*\\/\\s*f\\b',                          // 18/F, 18F, G/F, UG/F
    '\\b(?:\\d+(?:st|nd|rd|th)?|ground|first|second|third|top)\\s+(?:floor|flr|fl)\\b', '\\bfloor\\s*\\d+',
    '\\b(?:flat|flt)\\s*[a-z0-9]+', '\\b(?:room|rm|unit|suite|ste|shop|level|lvl|office|workshop|counter|apt|apartment)\\.?\\s*(?:no\\.?\\s*)?[a-z]?\\d+', '\\b(?:shop|unit|room|apartment)\\s+[a-z]\\b',
    '(?:^|[,\\n])\\s*(?:house|villa)\\s*(?:no\\.?\\s*)?[a-z]?\\d+', '\\b(?:reception|lobby|concierge)\\b',
    '\\b\\d+\\s*(?:er|e|eme|ème)?\\s*(?:étage|etage)\\b', '\\brez-de-chauss', '\\b(?:appartement|appt|bureau)\\s*[a-z]?\\d+'
  ].join('|'), 'i');
  var UNIT_ZH = /[0-9a-z一二三四五六七八九十百零]+\s*(樓|楼|室|號舖|号铺|舖|铺)|地下|地舖|閣樓|接待處/i;
  HD.hasUnit = function (a) { a = half(String(a || '')); return UNIT.test(a) || UNIT_ZH.test(a); };
  var POBOX = /\b(?:g\.?\s*)?p\.?\s*o\.?\s*box\b|\bpost office box\b|郵政信箱/i;
  var ROAD = /\b(road|rd|street|st|lane|avenue|ave|terrace|path|drive|row|steps|square|building|bldg|centre|center|tower|house|plaza|court|mansion|block|estate|garden|gardens|heights|yard|arcade|works|rue|immeuble)\b|[道路街巷里徑]|大廈|大厦|中心|廣場|花園|苑|邨|號/i;
  function addressy(t) { t = String(t); return HD.hasUnit(t) || (/\d/.test(t) && ROAD.test(t)) || (ROAD.test(t) && t.split(' ').length <= 6 && !/[!！。?]/.test(t)); }
  var GREET = /\b(happy|merry|thank|thanks|best wishes|wish|congratulations|dear|season|greetings|festival|merci|joyeu|bonne|bonnes|meilleurs|félicitations)\b|祝|感謝|多謝|謝謝|恭喜|快樂|中秋|新年/i;
  var FIRM = /\b(ltd|limited|co\.?|inc|llp|llc|sa|sarl|gmbh|group|holdings?|bank|partners|studio|studios|solicitors|capital|media|design|hotels?|events|insurance|brokers|trading|international|consult\w*|engineering|ventures|foundation|school|clinic|legal|freight|logistics|audit|lighting|travel|health|foods|learning)\b|有限公司|公司|集團|銀行|酒店|事務所|學校|基金/i;
  function phoneLike(t) { t = half(String(t)); var d = t.replace(/\D/g, ''); return (d.length >= 6 && d.length <= 15 && !/[a-z\u4e00-\u9fff]/i.test(t.replace(/\b(tel|ext|phone|mobile|mob)\b\.?:?/gi, ''))) || /^\d([.,]\d+)?e\+\d+$/i.test(t.trim()); }
  var TITLE = /^(mr|mrs|ms|miss|dr|prof|sir|mme|mlle|m|monsieur|madame)\.?$|^(先生|小姐|女士|太太|博士)$/i;

  /* ---------- table reading ---------- */
  function cells(text, sep) { // understands the quotes that Excel puts around cells with line breaks
    var out = [], row = [], cur = '', i = 0, c, j, k;
    while (i < text.length) {
      c = text[i];
      if (c === '"' && !cur.trim()) {
        j = i + 1; k = '';
        while (j < text.length) { if (text[j] === '"') { if (text[j + 1] === '"') { k += '"'; j += 2; continue; } break; } k += text[j++]; }
        if (j < text.length && (j + 1 === text.length || text[j + 1] === sep || text[j + 1] === '\n')) { cur = k; i = j + 1; continue; }
      }
      if (c === sep) { row.push(cur); cur = ''; } else if (c === '\n') { row.push(cur); out.push(row); row = []; cur = ''; } else cur += c;
      i++;
    }
    if (cur || row.length) { row.push(cur); out.push(row); }
    return out.filter(function (r) { return r.some(function (v) { return v.trim(); }); });
  }
  HD.FIELDS = ['name', 'company', 'phone', 'address', 'district', 'message', 'gift', 'qty', 'title', 'first', 'last', 'skip'];
  function headerField(h) {
    var t = clean(h).toLowerCase(); if (!t || t.length > 40) return '';
    if (/e-?mail|courriel|電郵|電子郵件|country|pays|國家|postcode|post code|zip/.test(t)) return 'skip';
    if (/^(no\.?|n°|#|id|ref\.?|s\/n|編號|序號|項)$/.test(t)) return 'skip';
    if (/message|greeting|wishes|wording|賀詞|祝福|留言|訊息|心意卡|^mot\b|^card$|^carte$|^note/.test(t)) return 'message';
    if (/phone|\btel\b|^tel|mobile|contact n|whatsapp|電話|手機|手提|portable|téléphone|numéro/.test(t)) return 'phone';
    if (/qty|quantity|boxes|pieces|pcs|數量|件數|盒數|份數|quantité|qté|nombre/.test(t)) return 'qty';
    if (/company|organi[sz]ation|firm|employer|business|公司|機構|société|entreprise|raison/.test(t)) return 'company';
    if (/district|\barea\b|region|neighbou?rhood|\bcity\b|quartier|ville|地區|區域|分區|^區$/.test(t)) return 'district';
    if (/address|adresse|地址|street|\brue\b|building|immeuble|bâtiment|\bfloor\b|\bflat\b|\bunit\b|\broom\b|étage|大廈|街道|樓層|^樓|^室/.test(t)) return 'address';
    if (/gift|hamper|product|\bitem\b|\bset\b|cadeau|coffret|panier|produit|禮/.test(t)) return 'gift';
    if (/^(title|salutation|civilité|稱謂|稱呼|mr\/ms)/.test(t)) return 'title';
    if (/first|given|forename|prénom|^名$/.test(t) && !/nom et|name and/.test(t)) return /last|family|nom et/.test(t) ? 'name' : 'first';
    if (/last|surname|family|nom de famille|^姓$|^姓氏$/.test(t)) return 'last';
    if (/name|\bnom\b|recipient|destinataire|contact|attn|attention|person|姓名|名字|收件人|聯絡人|受贈人/.test(t)) return 'name';
    return '';
  }
  function share(col, test) { var n = 0, y = 0; col.forEach(function (v) { if (v) { n++; if (test(v)) y++; } }); return n ? y / n : 0; }
  function guessColumns(rows, width, shop) { // used when the list has no titles on top
    var as = [], c, col, score = [];
    for (c = 0; c < width; c++) {
      col = rows.slice(0, 80).map(function (r) { return clean(r[c]); });
      score[c] = {
        empty: !col.some(Boolean), phone: share(col, phoneLike), district: share(col, function (v) { return HD.district(v) || (v.length < 24 && !/\d/.test(v) && HD.guessDistrict(v)); }),
        address: share(col, addressy), message: share(col, function (v) { return GREET.test(v) || (HD.letters(v) > 34 && !addressy(v)); }),
        qty: share(col, function (v) { return /^\d{1,3}$/.test(v); }), firm: share(col, function (v) { return FIRM.test(v); }),
        title: share(col, function (v) { return TITLE.test(v); }), gift: share(col, function (v) { return HD.giftByName(v, shop); }), mail: share(col, function (v) { return /@/.test(v); })
      };
    }
    function best(key, min) { var b = -1; score.forEach(function (s, i) { if (!as[i] && s[key] >= min && (b < 0 || s[key] > score[b][key])) b = i; }); if (b >= 0) as[b] = key; return b; }
    score.forEach(function (s, i) { if (s.empty || s.mail > .5) as[i] = 'skip'; });
    best('phone', .5); best('district', .5); best('title', .6); best('gift', .6);
    score.forEach(function (s, i) { if (!as[i] && s.address >= .5) as[i] = 'address'; });
    best('message', .4); best('qty', .8);
    var rest = []; score.forEach(function (s, i) { if (!as[i]) rest.push(i); });
    if (rest.length > 1 && score[rest[0]].firm > .5 && score[rest[0]].firm > score[rest[1]].firm) rest.splice(0, 2, rest[1], rest[0]);
    rest.forEach(function (c, i) { as[c] = i === 0 ? 'name' : i === 1 ? 'company' : 'skip'; });
    return as;
  }
  HD.giftByName = function (text, shop) {
    var k = HD.norm(text), hit = ''; if (!k || !shop) return '';
    shop.products.forEach(function (p) { p.name.forEach(function (n) { n = HD.norm(n); if (n && !hit && (n === k || n === 'the' + k || (k.length > 4 && (n.indexOf(k) >= 0 || k.indexOf(n) >= 0)))) hit = p.id; }); });
    return hit;
  };
  /* lines without columns: "Ann Lee, Blue Kite Ltd, 0000 0001, 9/F, Heron House, 5 Reed Street, Jordan" */
  function freeLine(tokens) {
    var r = { name: '', company: '', phone: '', address: [], district: '', message: [], title: '', qty: '', gift: '' };
    tokens.forEach(function (t, i) {
      t = clean(t); if (!t) return;
      if (!r.phone && phoneLike(t)) { r.phone = t.replace(/^(tel|phone|mobile|電話)\.?\s*:?\s*/i, ''); return; }
      if (!r.name && !addressy(t) && !HD.district(t)) { r.name = t; return; }
      if (HD.district(t) && !(r.district && HD.district(t).region)) { if (!HD.district(t).region || !r.district) { r.district = t; return; } }
      if (HD.district(t) || /^(hong kong|hk|h\.k\.|香港)$/i.test(t)) return;
      if (GREET.test(t) || (r.district && r.address.length && !addressy(t))) { r.message.push(t); return; }
      if (addressy(t) || r.address.length || (r.company && !FIRM.test(t))) { r.address.push(t); return; }
      if (!r.company) { r.company = t; return; }
      r.address.push(t);
    });
    r.address = r.address.join(', '); r.message = r.message.join(', ');
    return r;
  }

  HD.person = function (v, row) {
    return { id: HD.newId('r'), row: row, name: v.name || '', company: v.company || '', phone: v.phone || '', address: v.address || '', district: v.district || '',
      message: v.message || '', gift: v.gift || '', set: !!v.gift, qty: v.qty || 1, ok: {} };
  };
  /* cuts "Sheung Wan, Hong Kong" off the end of an address when the district is already known */
  function trimAddress(a, d) {
    var p = a.split(/,\s*/), k = d ? HD.norm(d.en) : '';
    while (p.length > 1) { var last = HD.norm(p[p.length - 1]); if (last === 'hongkong' || last === 'hk' || last === 'hksar' || last === '香港' || (HD.district(last) && (HD.district(last).region || HD.norm(HD.district(last).en) === k))) p.pop(); else break; }
    return p.join(', ');
  }
  /* turns raw values into one tidy person; counts what was tidied */
  function tidy(v, row, shop, did) {
    var name = clean([v.title, v.name || clean([v.first, v.last].filter(Boolean).join(' '))].filter(Boolean).join(' ')).replace(/\n/g, ' ');
    var ph = HD.phone(v.phone), addr = clean(String(v.address || '').replace(/\s*\n\s*/g, ', ')).replace(/(,\s*){2,}/g, ', ').replace(/^[,\s]+|[,\s]+$/g, ''), typed = clean(v.district), d = typed ? HD.district(typed) : null, zone = '';
    if (!ph.bad && ph.v !== clean(v.phone)) did.phone++;
    if (!typed && addr) { d = HD.districtIn(addr); if (d) did.found++; }
    else if (d && d.region && addr && HD.districtIn(addr)) { d = HD.districtIn(addr); did.found++; }
    zone = d ? (/[\u4e00-\u9fff]/.test(typed) ? d.zh : d.en) : typed;
    if (typed && d && zone !== typed) did.district++;
    var q = parseInt(half(String(v.qty || '')).replace(/\D/g, ''), 10); q = q > 0 ? Math.min(q, 999) : 1;
    return HD.person({ name: name.slice(0, 120), company: clean(v.company).replace(/\n/g, ' ').slice(0, 120), phone: (ph.bad ? clean(v.phone) : ph.v).slice(0, 40), address: trimAddress(addr, d).slice(0, 300), district: zone.slice(0, 60),
      message: clean(String(v.message || '').replace(/\s*\n\s*/g, ' ')).slice(0, 1000), gift: HD.giftByName(v.gift, shop), qty: q }, row);
  }

  /* Reads any pasted text. "forced" is the list of column meanings when the person corrects them by hand */
  HD.readList = function (text, shop, forced) {
    text = String(text || '').replace(/\r\n?/g, '\n').replace(/\ufeff/g, '').slice(0, 400000);
    var out = { people: [], columns: null, header: false, cut: false, did: { phone: 0, district: 0, found: 0 } };
    if (!text.trim()) return out;
    var lines = text.split('\n').filter(function (l) { return l.trim(); }), has = function (ch) { return lines.filter(function (l) { return l.indexOf(ch) >= 0; }).length; };
    var sep = has('\t') >= lines.length * .5 ? '\t' : has(';') >= lines.length * .7 && has(';') >= has(',') ? ';' : has('|') >= lines.length * .7 ? '|' : has(',') ? ',' : '';
    var rows = sep ? cells(text, sep) : [], width = rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0), table = false, as = null, first = 0;
    if (rows.length && width > 1) {
      var h = rows[0].map(headerField), hits = h.filter(Boolean).length;
      if (hits >= 2 && !rows[0].some(phoneLike) && rows[0].every(function (c) { return clean(c).length < 40; })) { out.header = true; as = h; first = 1; }
      var typical = rows[Math.min(first, rows.length - 1)].length, same = rows.filter(function (r) { return r.length === typical; }).length;
      table = sep === '\t' || sep === '|' || out.header || (sep === ';' && width > 2) || (typical > 2 && same >= rows.length * .8 && rows.length > 2);
      if (table) {
        var body = rows.slice(first), i, c;
        if (as) { // titles we did not recognise: look at what is in the column
          var g = guessColumns(body, width, shop), used = {}; as.forEach(function (f) { if (f) used[f] = 1; });
          for (c = 0; c < width; c++) if (!as[c]) as[c] = g[c] !== 'skip' && !used[g[c]] && g[c] !== 'name' && g[c] !== 'company' ? (used[g[c]] = 1, g[c]) : 'skip';
          if (as.indexOf('last') >= 0 && as.indexOf('first') < 0) as[as.indexOf('last')] = as.indexOf('name') < 0 ? 'name' : 'last';
          if (as.indexOf('first') >= 0 && as.indexOf('last') < 0 && as.indexOf('name') >= 0) as[as.indexOf('name')] = 'last';
        } else as = guessColumns(body, width, shop);
        if (forced && forced.length === width) as = forced.slice();
        out.columns = as.map(function (f, c) { return { title: out.header ? clean(rows[0][c]) : '', sample: clean((body.filter(function (r) { return clean(r[c]); })[0] || [])[c]).slice(0, 60), as: f }; });
        for (i = 0; i < body.length; i++) {
          if (out.people.length >= HD.MAX_PEOPLE) { out.cut = true; break; }
          var v = {}; as.forEach(function (f, c) { var t = clean(body[i][c]).trim(); if (f === 'skip' || !t) return; v[f] = v[f] ? v[f] + (f === 'address' ? ', ' : ' ') + t : t; });
          if (Object.keys(v).length) out.people.push(tidy(v, out.people.length + 1, shop, out.did));
        }
        out.raw = rows.slice(0, 60).map(function (r) { return r.map(clean); });
        return out;
      }
    }
    /* no columns: address blocks with an empty line between them, or one person per line */
    var blocks = text.split(/\n\s*\n/).map(function (b) { return b.trim(); }).filter(Boolean), groups;
    if (blocks.length > 1 && blocks.filter(function (b) { return b.indexOf('\n') > 0; }).length >= blocks.length * .6) groups = blocks.map(function (b) { return b.split(/\n|[,，]\s*/); });
    else if (lines.length > 2 && lines.length < 9 && lines.filter(phoneLike).length === 1 && !lines.some(function (l) { return (l.match(/,/g) || []).length > 3; })) groups = [text.split(/\n|[,，]\s*/)];
    else groups = lines.map(function (l) { return l.split(/\t|\||;|[,，]\s*|\s{3,}/); });
    groups.forEach(function (g) { if (out.people.length >= HD.MAX_PEOPLE) { out.cut = true; return; } out.people.push(tidy(freeLine(g), out.people.length + 1, shop, out.did)); });
    out.raw = lines.slice(0, 60).map(function (l) { return [clean(l)]; });
    return out;
  };

  /* ---------- the checks, row by row ---------- */
  HD.nameKey = function (n) {
    return half(String(n || '')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9\u3400-\u9fff]+/).filter(function (w) { return w && !TITLE.test(w); }).sort().join(' ').replace(/(先生|小姐|女士|太太|博士)$/, '');
  };
  /* gives {id: [{k: code, ...details}]} for every person who still needs a look */
  HD.check = function (o, shop) {
    var bad = {}, byKey = {}, byPhone = {};
    function add(p, k, more) { if (p.ok[k]) return; (bad[p.id] = bad[p.id] || []).push(Object.assign({ k: k }, more || {})); }
    o.people.forEach(function (p, i) {
      var ph = HD.phone(p.phone), a = clean(p.address), d = HD.district(p.district), n = HD.letters(p.message), key = HD.nameKey(p.name), twin = null;
      if (!clean(p.name)) add(p, 'name');
      if (ph.bad === 'none') add(p, 'nophone'); else if (ph.bad) add(p, 'phone', { why: ph.bad, n: ph.n });
      if (!a) add(p, 'address'); else if (POBOX.test(a)) add(p, 'pobox'); else if (a.length < 8 && !/[\u4e00-\u9fff]/.test(a)) add(p, 'shortaddress'); else if (!HD.hasUnit(a)) add(p, 'unit');
      if (!clean(p.district)) add(p, 'nodistrict'); else if (!d) { var g = HD.guessDistrict(p.district); add(p, 'district', { typed: clean(p.district), guess: g ? g.en : '' }); }
      if (n > shop.card.max) add(p, 'message', { n: n, max: shop.card.max });
      if (key) {
        var where = [ph.bad ? '' : 'p' + ph.v, a ? 'a' + HD.norm(a) : '', p.company ? 'c' + HD.norm(p.company) : ''];
        where.forEach(function (w) { if (w && !twin && byKey[key + '|' + w]) twin = byKey[key + '|' + w]; });
        if (!twin && !ph.bad && key.length > 6) (byPhone[ph.v] || []).forEach(function (q) { if (!twin && distance(q.key, key) === 1) twin = q.p; });
        if (twin) add(p, 'twin', { row: twin.row, name: twin.name });
        where.forEach(function (w) { if (w && !byKey[key + '|' + w]) byKey[key + '|' + w] = p; });
        if (!ph.bad) (byPhone[ph.v] = byPhone[ph.v] || []).push({ key: key, p: p });
      }
    });
    return bad;
  };
})(typeof window !== 'undefined' ? window : globalThis);
;