/* data.js */
/* VisitorNotes: kinds of places, ready sentences regulars could say, well-known sights by district, and the invented samples. */
(function (VN) {
  'use strict';

  /* group: food, care, stay, go. self: how the place calls itself in a sentence. */
  VN.TYPES = {
    cafe:       { en: 'Café', zh: '咖啡店', mw: '家', group: 'food', self: '我们店', selfEn: 'our café', tag: '香港咖啡店', tagEn: 'Hong Kong cafés', dtag: '咖啡', dtagEn: 'coffee', act: '来坐一会儿', actEn: 'come and sit for a while',
                  solo: '一个人来香港，也想有个地方坐一会儿。', soloEn: 'Alone in Hong Kong, you may still want somewhere to sit for a while.', shot: 'cup' },
    restaurant: { en: 'Restaurant', zh: '餐厅', mw: '家', group: 'food', self: '我们店', selfEn: 'our restaurant', tag: '香港美食', tagEn: 'Hong Kong food', dtag: '美食', dtagEn: 'food', act: '好好吃顿饭', actEn: 'have a proper meal',
                  solo: '一个人来香港，也想好好吃一顿。', soloEn: 'Alone in Hong Kong, you still want a proper meal.', shot: 'bowl' },
    bakery:     { en: 'Bakery', zh: '面包店', mw: '家', group: 'food', self: '我们店', selfEn: 'our bakery', tag: '香港面包店', tagEn: 'Hong Kong bakeries', dtag: '面包', dtagEn: 'bread', act: '来买个面包', actEn: 'come and buy some bread',
                  solo: '一个人来香港，也想买点刚好够自己吃的。', soloEn: 'Alone in Hong Kong, you may want to buy just enough for one.', shot: 'bread' },
    dessert:    { en: 'Dessert shop', zh: '甜品店', mw: '家', group: 'food', self: '我们店', selfEn: 'our dessert shop', tag: '香港甜品', tagEn: 'Hong Kong desserts', dtag: '甜品', dtagEn: 'desserts', act: '来吃点甜的', actEn: 'come for something sweet',
                  solo: '一个人来香港，也想坐下来吃点甜的。', soloEn: 'Alone in Hong Kong, you may still want to sit down with something sweet.', shot: 'bowl' },
    hair:       { en: 'Hair salon', zh: '理发店', mw: '家', group: 'care', self: '我们店', selfEn: 'our salon', tag: '香港理发', tagEn: 'Hong Kong haircuts', dtag: '理发', dtagEn: 'haircuts', act: '来剪个头发', actEn: 'come for a haircut',
                  solo: '一个人来香港，也可以留一点时间给头发。', soloEn: 'Alone in Hong Kong, you can keep a little time for your hair.', shot: 'scissors' },
    nails:      { en: 'Nail salon', zh: '美甲店', mw: '家', group: 'care', self: '我们店', selfEn: 'our salon', tag: '香港美甲', tagEn: 'Hong Kong nails', dtag: '美甲', dtagEn: 'nails', act: '来做个美甲', actEn: 'come and have your nails done',
                  solo: '一个人来香港，也可以留一点时间给自己。', soloEn: 'Alone in Hong Kong, you can keep a little time for yourself.', shot: 'hand' },
    hotel:      { en: 'Small hotel', zh: '小酒店', mw: '家', group: 'stay', self: '我们酒店', selfEn: 'our hotel', tag: '香港住宿', tagEn: 'Hong Kong stays', dtag: '住宿', dtagEn: 'places to stay', act: '来住一晚', actEn: 'come for a night',
                  solo: '一个人来香港，也想住得自在一点。', soloEn: 'Alone in Hong Kong, you still want to feel at ease where you stay.', shot: 'bed' },
    workshop:   { en: 'Workshop or class', short: 'craft workshop', zh: '手作工作室', mw: '家', group: 'go', self: '我们工作室', selfEn: 'our studio', tag: '香港手作', tagEn: 'Hong Kong crafts', dtag: '手作', dtagEn: 'crafts', act: '来动手做点东西', actEn: 'come and make something',
                  solo: '一个人来香港，也可以坐下来动手做点东西。', soloEn: 'Alone in Hong Kong, you can still sit down and make something.', shot: 'pot' },
    tour:       { en: 'Tour or outdoor activity', short: 'outdoor activity', zh: '户外体验', mw: '个', group: 'go', self: '集合点', selfEn: 'the meeting point', tag: '香港户外', tagEn: 'Hong Kong outdoors', dtag: '户外', dtagEn: 'outdoors', act: '来户外走走', actEn: 'come and spend time outdoors',
                  solo: '一个人来香港，也想到户外走走。', soloEn: 'Alone in Hong Kong, you may still want some time outdoors.', shot: 'boot' }
  };
  VN.GROUPS = {
    food: { mw: '样', can: '可以试试', canEn: 'try', things: '客人常点的', thingsEn: 'What people usually order', ask: '点什么', askEn: 'what to order', pick: '一个人的话，可以点', pickEn: 'On your own you could order', q: 'What do people order?', spend: '人均', spendEn: 'Spend per person', spendQ: 'Average spend per person, HK$', hours: '营业', hoursEn: 'Open' },
    care: { mw: '项', can: '可以做', canEn: 'book', things: '客人常做的', thingsEn: 'What people usually book', ask: '做什么', askEn: 'what to book', pick: '一个人的话，可以做', pickEn: 'On your own you could book', q: 'What do people book?', spend: '人均', spendEn: 'Spend per person', spendQ: 'Average spend per person, HK$', hours: '营业', hoursEn: 'Open' },
    stay: { mw: '种', can: '可以住', canEn: 'take', things: '客人常住的', thingsEn: 'The rooms people usually take', ask: '住哪间', askEn: 'which room to take', pick: '一个人的话，可以住', pickEn: 'On your own you could take', q: 'Which rooms do people take?', spend: '房价', spendEn: 'Room per night', spendQ: 'Average price per room per night, HK$', hours: '前台', hoursEn: 'Reception' },
    go:   { mw: '种', can: '可以选', canEn: 'choose', things: '客人常选的', thingsEn: 'What people usually choose', ask: '选什么', askEn: 'what to choose', pick: '一个人的话，可以选', pickEn: 'On your own you could choose', q: 'What do people come to do?', spend: '人均', spendEn: 'Spend per person', spendQ: 'Average spend per person, HK$', hours: '开放', hoursEn: 'Open' }
  };

  /* things regulars know: id, groups or types, Chinese, English. The owner picks one that is true, or writes their own. */
  VN.TIPS = [
    ['upstairs', 'food', '楼上靠窗的位置比较安静。', 'The seats upstairs by the window are quieter.'],
    ['ask', 'food', '想换个位置，跟店员说一声就行。', 'If you would like another seat, just tell the staff.'],
    ['sellout', 'food', '有些东西卖完就没有了，想吃的话早点来。', 'Some things sell out, so come early if you want them.'],
    ['sugar', 'cafe dessert', '糖和冰都可以调，点单的时候说就行。', 'Sugar and ice can be adjusted. Say so when you order.'],
    ['spicy', 'restaurant', '不吃辣的话，点单的时候说一声。', 'If you do not eat spicy food, say so when you order.'],
    ['today', 'food', '菜单以外的，可以问问店员当天有什么。', 'Ask the staff what they have today besides the menu.'],
    ['picture', 'care', '带一张参考图来，沟通起来快很多。', 'Bring a reference picture. It makes things much easier to explain.'],
    ['leave', 'care', '赶时间的话，先告诉我们你几点要走。', 'If you are in a hurry, tell us first when you have to leave.'],
    ['luggage', 'stay', '入住前和退房后，行李可以先放在前台。', 'You can leave your luggage at reception before check-in and after check-out.'],
    ['high', 'stay', '高一点的楼层会安静一些。', 'The higher floors are a little quieter.'],
    ['collect', 'workshop', '作品要过一段时间才能拿，来之前可以先问我们怎么取。', 'Your piece takes some time to be ready. Ask us before you come how you will get it.'],
    ['clothes', 'workshop', '穿不怕弄脏的衣服来。', 'Wear clothes that you do not mind getting dirty.'],
    ['shoes', 'tour', '穿一双好走的鞋，带一瓶水。', 'Wear comfortable shoes and bring a bottle of water.'],
    ['rain', 'tour', '下雨的话，出发前先跟我们确认当天还走不走。', 'If it rains, check with us before you set off whether we are still going.']
  ].map(function (t) { return { id: t[0], on: t[1].split(' '), zh: t[2], en: t[3] }; });
  VN.tipsFor = function (type) { var g = VN.TYPES[type].group; return VN.TIPS.filter(function (t) { return t.on.indexOf(g) > -1 || t.on.indexOf(type) > -1; }); };

  /* well-known sights by district. Only used if the owner ticks them. */
  var N = {
    central: '大馆=Tai Kwun; 中环街市=Central Market', sheungwan: '文武庙=Man Mo Temple; 摩罗上街=Upper Lascar Row', syp: '中山纪念公园=Sun Yat Sen Memorial Park', ktown: '坚尼地城海边=the Kennedy Town waterfront',
    peak: '山顶缆车=the Peak Tram; 卢吉道=Lugard Road', admiralty: '香港公园=Hong Kong Park; 添马公园=Tamar Park', wanchai: '蓝屋=the Blue House; 利东街=Lee Tung Avenue', cwb: '维多利亚公园=Victoria Park; 跑马地=Happy Valley',
    taihang: '莲花宫=Lin Fa Temple; 维多利亚公园=Victoria Park', tinhau: '天后庙=Tin Hau Temple; 维多利亚公园=Victoria Park', northpoint: '春秧街=Chun Yeung Street; 油街实现=Oi!', quarrybay: '鲗鱼涌公园=Quarry Bay Park', taikoo: '鲗鱼涌公园=Quarry Bay Park',
    saiwanho: '香港电影资料馆=the Hong Kong Film Archive', skw: '香港海防博物馆=the Museum of Coastal Defence', chaiwan: '罗屋民俗馆=Law Uk Folk Museum', aberdeen: '香港仔避风塘=the Aberdeen typhoon shelter', wch: '香港仔避风塘=the Aberdeen typhoon shelter',
    stanley: '赤柱市集=Stanley Market; 美利楼=Murray House', sheko: '石澳泳滩=Shek O Beach; 龙脊=Dragon’s Back', tst: '星光大道=the Avenue of Stars; 天星码头=the Star Ferry pier', westkowloon: '西九文化区=the West Kowloon Cultural District', jordan: '庙街=Temple Street',
    ymt: '油麻地果栏=the Yau Ma Tei Fruit Market; 庙街=Temple Street', mongkok: '女人街=Ladies’ Market; 金鱼街=Goldfish Street', princeedward: '花墟=the Flower Market; 雀鸟花园=the Bird Garden', ssp: '鸭寮街=Apliu Street; 美荷楼=Mei Ho House', skm: '赛马会创意艺术中心=the Jockey Club Creative Arts Centre',
    csw: '李郑屋汉墓博物馆=the Lei Cheng Uk Han Tomb Museum', lck: '饶宗颐文化馆=the Jao Tsung-I Academy', meifoo: '荔枝角公园=Lai Chi Kok Park; 饶宗颐文化馆=the Jao Tsung-I Academy', kowlooncity: '九龙寨城公园=Kowloon Walled City Park', wts: '黄大仙祠=Wong Tai Sin Temple',
    diamondhill: '志莲净苑=Chi Lin Nunnery; 南莲园池=Nan Lian Garden', tkw: '牛棚艺术村=the Cattle Depot Artist Village', hunghom: '红磡海边=the Hung Hom waterfront', kwuntong: '观塘海滨花园=Kwun Tong Promenade', leiyuemun: '鲤鱼门村=Lei Yue Mun village',
    tsuenwan: '三栋屋博物馆=Sam Tung Uk Museum; 南丰纱厂=The Mills', shatin: '香港文化博物馆=the Hong Kong Heritage Museum; 城门河=the Shing Mun River', taiwai: '车公庙=Che Kung Temple', taipo: '大埔海滨公园=Tai Po Waterfront Park; 林村许愿树=the Lam Tsuen Wishing Trees',
    fanling: '龙跃头文物径=the Lung Yeuk Tau Heritage Trail', yuenlong: '屏山文物径=the Ping Shan Heritage Trail', tsw: '香港湿地公园=Hong Kong Wetland Park', tuenmun: '黄金泳滩=Golden Beach', saikung: '西贡海边=the Sai Kung waterfront; 桥咀洲=Sharp Island',
    tungchung: '昂坪360缆车=the Ngong Ping 360 cable car; 天坛大佛=the Big Buddha', taio: '大澳棚屋=the Tai O stilt houses', muiwo: '银矿湾=Silvermine Bay', cheungchau: '东湾泳滩=Tung Wan Beach; 张保仔洞=Cheung Po Tsai Cave', lamma: '洪圣爷湾=Hung Shing Yeh Beach; 索罟湾=Sok Kwu Wan', pengchau: '手指山=Finger Hill'
  };
  VN.nearFor = function (d) { return (N[d] || '').split('; ').filter(Boolean).map(function (p) { var k = p.split('='); return { zh: k[0], en: k[1] }; }); };

  VN.PAY = { octopus: ['八达通', 'Octopus'], alipay: ['支付宝', 'Alipay'], wechat: ['微信支付', 'WeChat Pay'], union: ['银联卡', 'UnionPay'], card: ['信用卡', 'credit cards'], cash: ['现金', 'cash'] };
  VN.LAST = { foot: ['步行', 'on foot', 'On foot'], bus: ['转巴士', 'by bus', 'Bus'], minibus: ['转小巴', 'by minibus', 'Minibus'], ferry: ['转渡轮', 'by ferry', 'Ferry'], taxi: ['打车', 'by taxi', 'Taxi'] };
  /* districts where the MTR does not reach: how people usually go on from the station */
  VN.FAR = { peak: 'bus', stanley: 'bus', sheko: 'bus', aberdeen: 'bus', saikung: 'minibus', taio: 'bus', db: 'bus', muiwo: 'ferry', cheungchau: 'ferry', lamma: 'ferry', pengchau: 'ferry' };
  VN.DAYS = { any: ['', 'any day', 'Any day'], weekday: ['工作日', 'on weekdays', 'Weekdays'], weekend: ['周末', 'at weekends', 'Weekends'] };
  VN.WEEK = [['周一', 'Monday', 'Mon'], ['周二', 'Tuesday', 'Tue'], ['周三', 'Wednesday', 'Wed'], ['周四', 'Thursday', 'Thu'], ['周五', 'Friday', 'Fri'], ['周六', 'Saturday', 'Sat'], ['周日', 'Sunday', 'Sun']];

  VN.empty = function () {
    return { sample: '', type: 'cafe', name: '', nameZh: '', district: '', station: '', exit: '', last: 'foot', mins: '', address: '', start: 'wk',
      items: [{ en: '', zh: '', price: '' }, { en: '', zh: '', price: '' }, { en: '', zh: '', price: '' }],
      day: 'any', t1: '', t2: '', open: '', close: '', all: false, closed: [], spend: '', booking: '', pay: [], mandarin: '', tip: '', tipText: '', near: [], symbols: false };
  };
  function S(o) { var e = VN.empty(); Object.keys(o).forEach(function (k) { e[k] = o[k]; }); while (e.items.length < 3) e.items.push({ en: '', zh: '', price: '' }); return e; }

  /* every place below is invented */
  VN.SAMPLES = {
    cafe: S({ sample: 'cafe', type: 'cafe', name: 'Lanternfish Coffee', nameZh: '灯笼鱼咖啡', district: 'ssp', station: 'SSP', exit: 'D2', mins: '4', address: '示例街000号地下', items: [{ en: 'Osmanthus latte', zh: '', price: '52' }, { en: 'Black sesame tart', zh: '', price: '38' }, { en: 'Pour-over coffee', zh: '', price: '68' }],
      day: 'weekday', t1: '15:00', t2: '17:00', open: '11:00', close: '19:00', closed: [0], spend: '95', booking: 'no', pay: ['octopus', 'alipay', 'wechat', 'cash'], mandarin: 'some', tip: 'upstairs', near: ['鸭寮街', '美荷楼'] }),
    restaurant: S({ sample: 'restaurant', type: 'restaurant', name: 'Paper Boat Noodles', nameZh: '纸船面家', district: 'sheungwan', station: 'SHW', exit: 'A2', mins: '6', address: '示例道000号', items: [{ en: 'Beef brisket noodles', zh: '', price: '78' }, { en: 'Shrimp dumplings', zh: '', price: '46' }, { en: 'Iced lemon tea', zh: '', price: '24' }],
      day: 'weekday', t1: '14:30', t2: '16:00', open: '11:30', close: '21:30', closed: [], spend: '110', booking: 'no', pay: ['octopus', 'alipay', 'cash'], mandarin: 'yes', tip: 'spicy', near: ['文武庙'] }),
    hair: S({ sample: 'hair', type: 'hair', name: 'Fern & Comb', nameZh: '蕨与梳', district: 'cwb', station: 'CAB', exit: 'F1', mins: '3', address: '示例大厦00楼', items: [{ en: 'Women’s haircut', zh: '', price: '480' }, { en: 'Hair treatment', zh: '', price: '360' }],
      day: 'weekday', t1: '11:00', t2: '14:00', open: '11:00', close: '20:00', closed: [1], spend: '550', booking: 'must', pay: ['card', 'alipay', 'wechat'], mandarin: 'yes', tip: 'picture', near: [] }),
    hotel: S({ sample: 'hotel', type: 'hotel', name: 'Blue Kettle Rooms', nameZh: '蓝壶小住', district: 'tst', station: 'TST', exit: 'B2', mins: '5', address: '示例里000号', items: [{ en: 'City view single room', zh: '', price: '780' }, { en: 'Harbour view double room', zh: '', price: '1380' }],
      day: 'weekday', t1: '', t2: '', all: true, spend: '1100', booking: 'must', pay: ['card', 'union', 'alipay', 'wechat'], mandarin: 'yes', tip: 'luggage', near: ['星光大道', '天星码头'], start: 'air' }),
    workshop: S({ sample: 'workshop', type: 'workshop', name: 'Slow Kiln', nameZh: '慢窑', district: 'skm', station: 'SKM', exit: 'C', mins: '7', address: '示例工厦0楼00室', items: [{ en: '2-hour pottery class', zh: '', price: '420' }, { en: 'Wheel throwing class', zh: '', price: '560' }],
      day: 'weekday', t1: '10:30', t2: '12:30', open: '10:00', close: '18:00', closed: [0, 1], spend: '480', booking: 'must', pay: ['alipay', 'cash'], mandarin: 'some', tip: 'clothes', near: ['赛马会创意艺术中心'], start: 'lw' })
  };
})(window.VN = window.VN || {});
;
/* notes.js */
/* VisitorNotes: writes the three notes.
   Every line is a fixed sentence with the owner's answers put in. If an answer is missing, the line is left out.
   \u0001 ... \u0002 marks the owner's own facts, so that the page can underline them. */
(function (VN) {
  'use strict';
  var F = function (s) { return '\u0001' + s + '\u0002'; };
  VN.plain = function (s) { return String(s).replace(/[\u0001\u0002]/g, ''); };
  // one character counts as one, also for Latin letters, digits and punctuation: the strict way
  VN.count = function (s) { return Array.from(VN.plain(s)).length; };

  /* ---------- small builders ---------- */
  function clean(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\ue000-\uf8ff]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 80); }
  VN.money = function (v) {
    var n = parseFloat(String(v == null ? '' : v).replace(/[^\d.]/g, ''));
    return isFinite(n) && n > 0 && n < 1e7 ? Math.round(n * 100) / 100 : 0;
  };
  VN.hk = function (n) { return 'HK$' + (n % 1 ? n.toFixed(2) : String(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  function hm(t) { var m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); return m && +m[1] < 24 && +m[2] < 60 ? [+m[1], +m[2]] : null; }
  function part(h) { return h < 6 ? '凌晨' : h < 9 ? '早上' : h < 12 ? '上午' : h < 13 ? '中午' : h < 18 ? '下午' : '晚上'; }
  function clock(t, noPart) { var h = t[0] % 12 || 12; return (noPart ? '' : part(t[0])) + h + '点' + (t[1] === 0 ? '' : t[1] === 30 ? '半' : t[1] < 10 ? '0' + t[1] + '分' : t[1] + '分'); }
  function clockEn(t) { return (t[0] % 12 || 12) + (t[1] ? ':' + ('0' + t[1]).slice(-2) : '') + (t[0] < 12 ? ' am' : ' pm'); }
  function join(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join('、') + '和' + a[a.length - 1]; }
  function joinEn(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  VN.normExit = function (s) { s = clean(s, 12); var m = /^(?:exit|出口)?\s*([a-z]\d{0,2})\s*(?:exit|出口)?$/i.exec(s); return m ? m[1].toUpperCase() : VN.toSimplified(s.replace(/^exit\s+/i, '').replace(/出口$/, '')); };

  /* ---------- turn the answers into facts, with both languages ---------- */
  VN.facts = function (a) {
    var T = VN.TYPES[a.type] || VN.TYPES.cafe, G = VN.GROUPS[T.group], d = VN.net.district(a.district) || VN.net.districts[0], st = VN.net.station(a.station) || VN.net.station(d.st);
    var name = clean(a.name, 60), nz = clean(a.nameZh, 40), f = { T: T, G: G, d: d, st: st, ask: [] };
    f.name = VN.toSimplified(nz || name); f.nameEn = name || nz;
    f.exit = VN.normExit(a.exit); f.mins = Math.min(600, Math.round(VN.money(a.mins))) || 0;
    f.last = VN.LAST[a.last] || VN.LAST.foot;
    f.route = VN.net.route(a.start, st.code);
    f.items = (a.items || []).map(function (i) {
      var en = clean(i.en, 60), man = clean(i.zh, 40), auto = VN.sayInChinese(en);
      if (!en && !man) return null;
      var o = { en: en || man, zh: man ? VN.toSimplified(man) : auto.zh, price: VN.money(i.price), known: !!man || auto.full };
      if (!o.known) f.ask.push('“' + en + '” has no Chinese name yet');
      return o;
    }).filter(Boolean).slice(0, 3);
    // the good, quiet time
    var day = VN.DAYS[a.day] || VN.DAYS.any, t1 = hm(a.t1), t2 = hm(a.t2);
    if (t1 || (day[0] && a.day !== 'any')) {
      f.when = day[0] + (t1 ? clock(t1) + (t2 ? '到' + clock(t2, part(t1[0]) === part(t2[0])) : '以后') : '');
      f.whenShort = day[0] + (t1 ? clock(t1) : '');
      f.whenEn = (day[0] ? day[1] : '') + (t1 ? (day[0] ? ', ' : '') + (t2 ? 'from ' + clockEn(t1) + ' to ' + clockEn(t2) : 'after ' + clockEn(t1)) : '');
      f.whenShortEn = ({ weekday: 'a weekday', weekend: 'a weekend day' }[a.day] || '') + (t1 ? (day[0] ? ' at ' : '') + clockEn(t1) : '');
    }
    f.t1 = t1;
    // opening hours
    var o = hm(a.open), c = hm(a.close), shut = (a.closed || []).filter(function (x) { return VN.WEEK[x]; }).sort();
    if (a.all) { f.hours = '24小时'; f.hoursEn = '24 hours'; }
    else if (o && c) { f.hours = a.open + '–' + (c[0] * 60 + c[1] <= o[0] * 60 + o[1] ? '次日' : '') + a.close; f.hoursEn = a.open + '–' + a.close; }
    if (f.hours && shut.length && shut.length < 7) { f.hours += '，' + join(shut.map(function (x) { return VN.WEEK[x][0]; })) + '休息'; f.hoursEn += ', closed ' + joinEn(shut.map(function (x) { return VN.WEEK[x][1]; })); }
    f.open = o;
    f.spend = VN.money(a.spend);
    f.pay = Object.keys(VN.PAY).filter(function (k) { return (a.pay || []).indexOf(k) > -1; });
    f.payZh = join(f.pay.map(function (k) { return VN.PAY[k][0]; })); f.payEn = joinEn(f.pay.map(function (k) { return VN.PAY[k][1]; }));
    f.booking = a.booking; f.mandarin = a.mandarin;
    // address: put the district in front if it is not there yet
    var ad = clean(a.address, 90); f.address = VN.toSimplified(ad);
    if (f.address && VN.hasChinese(f.address)) f.address = (f.address.indexOf(d.zh) > -1 ? (/^香港/.test(f.address) ? '' : '香港') : '香港' + d.zh) + f.address.replace(/^香港(?!仔|大)/, '');
    f.addressEn = ad;
    // the tip
    var tip = VN.TIPS.filter(function (t) { return t.id === a.tip; })[0], own = clean(a.tipText, 90);
    if (a.tip === 'own' && own) {
      if (VN.hasChinese(own)) f.tip = [VN.toSimplified(own).replace(/[。.!！]*$/, '。'), 'Your own words: ' + own];
      else { f.tip = ['【待译】' + own, 'To be translated: ' + own]; f.ask.push('Your own tip is in English and has to be translated'); }
    } else if (tip) f.tip = [tip.zh, tip.en];
    var near = VN.nearFor(d.id);
    f.near = (a.near || []).map(function (z) { var k = near.filter(function (n) { return n.zh === z; })[0]; if (k) return k; var c = clean(z, 30); return c ? { zh: VN.toSimplified(c), en: c } : null; }).filter(Boolean).slice(0, 3);
    if (!f.name) f.ask.push('The name of your place is missing');
    if (!f.address) f.ask.push('The address is missing');
    if (!f.hours) f.ask.push('The opening hours are missing');
    return f;
  };

  /* ---------- the way, step by step: used by the notes and by the drawing ---------- */
  VN.way = function (f, short) {
    var out = [], r = f.route, walked = false;
    if (!r) return out;
    r.legs.forEach(function (l, i) {
      var prev = r.legs[i - 1];
      if (l.t === 'startwalk') out.push(['高铁到' + r.from.zh + '，出站后走到' + l.to.zh + '站。', 'Take the high-speed train to ' + r.from.en + ', then walk to ' + l.to.en + ' station.']);
      else if (l.t === 'link') { out.push(['在' + l.from.zh + '站下车，跟着指示牌走到' + l.to.zh + '站。', 'Get off at ' + l.from.en + ' and follow the signs on foot to ' + l.to.en + ' station.']); walked = true; }
      else {
        var ride = l.zh + '（往' + l.dir.zh + '方向）', rideEn = l.en + ' (towards ' + l.dir.en + ')', n = l.stops + '站', nEn = l.stops + (l.stops === 1 ? ' stop' : ' stops');
        if (!prev && r.from.at) out.push(['从' + (r.start === 'air' ? '机场站' : r.from.zh + '过关，在' + l.from.zh + '站') + '坐' + ride + '，' + n + '到' + l.to.zh + '站。', (r.start === 'air' ? 'At Airport station' : 'Cross at ' + r.from.fromEn + '. At ' + l.from.en + ' station') + ', take the ' + rideEn + ', ' + nEn + ' to ' + l.to.en + '.']);
        else out.push([(prev && prev.t === 'ride' ? '换' : '坐') + ride + '，' + n + '到' + l.to.zh + '站。', (prev && prev.t === 'ride' ? 'Change to the ' : 'Take the ') + rideEn + ', ' + nEn + ' to ' + l.to.en + '.']);
      }
    });
    var foot = f.last === VN.LAST.foot;
    out.push(['从' + (f.exit ? F(f.exit + '出口') : f.st.zh + '站') + '出来' + (f.mins ? '，' + f.last[0] + '约' + F(f.mins + '分钟') + (foot ? '就到。' : '。') : foot ? '，就快到了。' : '，' + f.last[0] + '。'),
      'Come out ' + (f.exit ? 'of exit ' + f.exit : 'of ' + f.st.en + ' station') + (f.mins ? ', then about ' + f.mins + (f.mins === 1 ? ' minute ' : ' minutes ') + f.last[1] + '.' : foot ? '. You are nearly there.' : ', then go on ' + f.last[1] + '.')]);
    return out;
  };

  /* ---------- pieces shared by the notes ---------- */
  function pick(list, seed) { return list[((seed % list.length) + list.length) % list.length]; }
  function thing(i) { return ['· ' + F(i.zh) + (i.price ? ' ' + F(VN.hk(i.price)) : ''), i.en + (i.price ? ', ' + VN.hk(i.price) : '')]; }
  var BOOK = { no: ['不用预约，直接来就行。', 'No booking needed. Just come.'], good: ['想稳妥一点，可以先预约。', 'To be on the safe side, you can book first.'], must: ['来之前要先预约。', 'You need to book before you come.'] };
  var TALK = { yes: ['店员会说普通话。', 'The staff speak Mandarin.'], some: ['店员会说一点普通话。', 'The staff speak a little Mandarin.'], no: ['店员不太会说普通话，可以把想要的写在手机上给我们看。', 'The staff do not speak much Mandarin. You can write what you want on your phone and show us.'] };
  function talk(f, m) { var t = TALK[m]; return t && f.T.group !== 'food' && f.T.group !== 'care' ? [t[0].replace('店员', '我们'), t[1].replace('The staff', 'We')] : t; }

  function practical(f, sym) {
    var b = [], s = function (e, w) { return (sym ? e + ' ' : '') + w + '｜'; }, foot = f.last === VN.LAST.foot;
    if (f.address) b.push([s('📍', f.T.self === '集合点' ? '集合' : '地址') + F(f.address), 'Address: ' + f.addressEn]);
    b.push([s('🚇', '地铁') + '港铁' + F(f.st.zh + '站' + (f.exit ? f.exit + '出口' : '')) + (f.mins ? '，' + f.last[0] + '约' + F(f.mins + '分钟') : foot ? '' : '，' + f.last[0]), 'MTR: ' + f.st.en + (f.exit ? ' exit ' + f.exit : '') + (f.mins ? ', about ' + f.mins + ' min ' + f.last[1] : foot ? '' : ', then ' + f.last[1])]);
    if (f.hours) b.push([s('🕒', f.G.hours) + F(f.hours), f.G.hoursEn + ': ' + f.hoursEn]);
    if (f.spend) b.push([s('💰', f.G.spend) + (f.T.group === 'stay' ? '每晚约' : '约') + F(VN.hk(f.spend)), f.G.spendEn + ': about ' + VN.hk(f.spend)]);
    if (f.pay.length) b.push([s('💳', '付款') + (f.pay.length === 1 ? '只收' : '') + F(f.payZh), 'Payment: ' + f.payEn + (f.pay.length === 1 ? ' only' : '')]);
    if (f.booking) b.push([s('📅', '预约') + F({ no: '不用', good: '建议先预约', must: '需要提前预约' }[f.booking]), 'Booking: ' + { no: 'not needed', good: 'a good idea', must: 'needed' }[f.booking]]);
    return b;
  }

  /* titles: the first that fits in 20 characters; "another title" moves on to the next one that fits */
  VN.TITLE_MAX = 20;
  function title(list, seed) { var ok = list.filter(function (t) { return t && VN.count(t[0]) <= VN.TITLE_MAX; }); return pick(ok, seed || 0); }

  function tags(list) { var seen = {}; return list.filter(function (t) { if (!t || seen[t[0]]) return false; return (seen[t[0]] = true); }).slice(0, 8); }

  /* ---------- the three notes ---------- */
  VN.makeNotes = function (a, seeds) {
    var f = VN.facts(a), T = f.T, G = f.G, d = f.d, s = seeds || {}, self = T.self, r = f.route, from = VN.net.starts[a.start] || VN.net.starts.wk;
    var K = d.zh + '这' + T.mw + T.zh, kEn = T.short || T.en.toLowerCase(), block = practical(f, a.symbols);
    function H(zh, en) { return { h: true, zh: zh, en: en }; }
    function L(p) { return p ? { zh: p[0], en: p[1] } : null; }
    function make(id, kind, sub, titles, parts, tagList, style) {
      var S = s[id] || { t: 0, w: 0 }, t = title(titles, S.t), n = { id: id, kind: kind, sub: sub, title: VN.plain(t[0]), titleEn: t[1], titles: titles.filter(function (x) { return x && VN.count(x[0]) <= 20; }).length, body: [], block: block.map(L), tags: tags(tagList), style: style };
      parts.forEach(function (p) { p = p.filter(Boolean); if (p.length > (p[0] && p[0].h ? 1 : 0)) n.body.push(p); });
      n.text = n.body.map(function (p) { return p.map(function (l) { return l.h ? '【' + l.zh + '】' : l.zh; }).join('\n'); }).join('\n\n') + '\n\n' + n.block.map(function (l) { return l.zh; }).join('\n') + '\n\n' + n.tags.map(function (t) { return '#' + t[0]; }).join(' ');
      n.text = VN.plain(n.text); n.length = VN.count(n.text);
      n.textEn = n.body.map(function (p) { return p.map(function (l) { return l.h ? l.en.toUpperCase() : l.en; }).join('\n'); }).join('\n\n') + '\n\n' + n.block.map(function (l) { return l.en; }).join('\n') + '\n\n' + n.tags.map(function (t) { return '#' + t[1]; }).join(' ');
      return n;
    }
    function w(id) { return (s[id] || {}).w || 0; }

    var who = f.name ? [(T.mw === '家' ? '我们是' + d.zh + '的一家' + T.zh + '，' : '我们在' + d.zh + '带' + T.zh + '，') + '名字叫' + F(f.name) + '。', (T.mw === '家' ? 'We are a ' + kEn + ' in ' + d.en : 'We run outdoor activities in ' + d.en) + ' called ' + f.nameEn + '.'] : ['我们' + (T.mw === '家' ? '是' + d.zh + '的一家' + T.zh : '在' + d.zh + '带' + T.zh) + '。', 'We are in ' + d.en + '.'];
    var NUMS = ['', '一', '两', '三'], n = f.items.length;
    var steps = VN.way(f).map(function (p, i) { return L(['①②③④⑤⑥⑦⑧'[i] + ' ' + p[0], (i + 1) + '. ' + p[1]]); });
    var stopTag = [f.st.zh + '站', f.st.en + ' station'], common = [['香港旅行', 'Hong Kong travel'], [d.zh, d.en]];
    var exitTitle = f.exit && f.mins ? [f.st.zh + '站' + f.exit + '出口，' + f.last[0] + f.mins + '分钟就到', f.st.en + ' station exit ' + f.exit + ', ' + f.mins + (f.mins === 1 ? ' minute ' : ' minutes ') + f.last[1]] : null;

    var A = make('way', 'The way here', 'How to get to you and ' + G.askEn,
      [[K + '，怎么走、' + G.ask, 'This ' + kEn + ' in ' + d.en + ': how to get there, ' + G.askEn], exitTitle, f.name ? ['从' + from.fromZh + '到' + f.name + '，怎么走', 'From ' + from.fromEn + ' to ' + f.nameEn + ': the way'] : null, ['来' + d.zh + '，把这条路线存下来', 'Coming to ' + d.en + '? Save this route']],
      [[L(who), L(pick([
        ['从' + from.fromZh + '怎么过来、来了' + G.ask + '，这篇一次写清楚。', 'How to get here from ' + from.fromEn + ' and ' + G.askEn + ': it is all in this note.'],
        ['这篇只讲两件事：怎么过来，还有来了' + G.ask + '。', 'This note is about two things: how to get here, and ' + G.askEn + '.'],
        ['要是你从' + from.fromZh + '过来，照着下面走就行。', 'If you are coming from ' + from.fromEn + ', just follow the steps below.']], w('way')))],
       [H('怎么来', 'How to get here')].concat(steps),
       n ? [H(G.ask, G.askEn.charAt(0).toUpperCase() + G.askEn.slice(1)), L([G.things + (n > 1 ? '是这' + NUMS[n] + G.mw + '：' : '是：'), G.thingsEn + ':'])].concat(f.items.map(function (i) { return L(thing(i)); })) : [],
       f.tip ? [H('熟客才知道', 'What regulars know'), L([F(f.tip[0]), f.tip[1]])] : [],
       [L(BOOK[f.booking]), L(talk(f, f.mandarin))],
       [L(pick([['先收藏，出发那天跟着走。', 'Save this note and follow it on the day.'], ['路上找不到的话，就看这篇的第' + steps.length + '步。', 'If you cannot find us, look at step ' + steps.length + ' of this note.'], ['出发前看一眼营业时间，别白跑一趟。', 'Check the hours before you set off, so that you do not come for nothing.']], f.hours ? w('way') : w('way') % 2))]],
      common.concat([[T.tag, T.tagEn], [d.zh + T.dtag, d.en + ' ' + T.dtagEn], stopTag, ['香港自由行', 'Hong Kong on your own'], ['香港地铁', 'Hong Kong MTR']]), 'way');

    var two = f.items.slice(0, T.group === 'food' ? 2 : 1), sum = two.reduce(function (t, i) { return t + i.price; }, 0), all = two.every(function (i) { return i.price; });
    var solo = two.length ? [G.pick + two.map(function (i) { return F(i.zh); }).join('加') + (all ? '，' + (two.length > 1 ? '一共' : '') + F(VN.hk(sum)) : '') + '。', G.pickEn + ' ' + joinEn(two.map(function (i) { return 'the ' + i.en.charAt(0).toLowerCase() + i.en.slice(1); })) + (all ? (two.length > 1 ? ', HK$' + VN.hk(sum).slice(3) + ' in total' : ', ' + VN.hk(sum)) : '') + '.'] : null;
    var B = make('quiet', 'A quiet hour', 'For someone travelling alone',
      [f.whenShort ? ['一个人来' + d.zh + '，挑' + f.whenShort, 'Alone in ' + d.en + '? Choose ' + f.whenShortEn] : null, ['一个人逛' + d.zh + '，' + T.act, 'Walking around ' + d.en + ' alone? Then ' + T.actEn], ['一个人来' + K, 'Coming alone to this ' + kEn + ' in ' + d.en], ['一个人来' + d.zh + '，慢慢来', 'Alone in ' + d.en + ', no hurry']],
      [[L([T.solo, T.soloEn]), L(pick([['这篇写给一个人出门的你。', 'This note is for you if you travel alone.'], [f.name ? '我们是' + d.zh + '的' + F(f.name) + '，这篇写给一个人出门的你。' : '我们在' + d.zh + '，这篇写给一个人出门的你。', (f.name ? 'We are ' + f.nameEn + ' in ' + d.en : 'We are in ' + d.en) + ', and this note is for you if you travel alone.'], ['不用赶，也不用配合别人的时间。', 'No rush, and no need to fit in with anyone else.']], w('quiet')))],
       f.when ? [H('什么时候来', 'When to come'), L(f.t1 ? [F(f.when) + '，这个时段人比较少。', f.whenEn.charAt(0).toUpperCase() + f.whenEn.slice(1) + ': fewer people come at this time.'] : [F(f.when) + '来的人比较少。', 'Fewer people come ' + f.whenEn + '.'])] : [],
       solo ? [H('一个人' + G.ask, 'On your own: ' + G.askEn), L(solo)] : [],
       [H('来之前知道一下', 'Good to know before you come'), L(BOOK[f.booking]), L(talk(f, f.mandarin)), f.pay.length ? L(f.pay.length === 1 ? ['付款只收' + F(f.payZh) + '。', 'We only take ' + f.payEn + '.'] : ['付款可以用' + F(f.payZh) + '。', 'You can pay with ' + f.payEn + '.']) : null, f.tip ? L([F(f.tip[0]), f.tip[1]]) : null],
       [L(pick([['慢慢来，不着急。', 'Take your time.'], ['到了' + f.st.zh + '站，照着下面的出口走就行。', 'When you get to ' + f.st.en + ' station, just use the exit below.'], ['想来的话，先把这篇存下来。', 'If you would like to come, save this note first.']], w('quiet')))]],
      common.concat([[T.tag, T.tagEn], ['一个人旅行', 'Travelling alone'], [d.zh + T.dtag, d.en + ' ' + T.dtagEn], ['香港周末', 'Hong Kong weekend'], ['一个人的时间', 'Time for myself']].filter(function (t) { return !(t[0] === '香港周末' && a.day === 'weekday'); })), 'quiet');

    var rideZh = r && r.stops ? '从' + from.zh + '过来，一共' + r.stops + '站，' + (r.changes ? '换' + r.changes + '次车' : '不用换车') + '，到' + f.st.zh + '站。' : '从' + from.zh + '走过来就行，不用坐车。';
    var rideEn = r && r.stops ? 'From ' + (from.at ? from.fromEn : from.en) + ' it is ' + r.stops + (r.stops === 1 ? ' stop' : ' stops') + ' with ' + (r.changes ? r.changes + (r.changes === 1 ? ' change' : ' changes') : 'no change') + ', to ' + f.st.en + ' station.' : 'From ' + from.en + ' you can simply walk. No train needed.';
    var nz = f.near.map(function (x) { return F(x.zh); }), ne = joinEn(f.near.map(function (x) { return x.en; }));
    var stay = T.group === 'stay', no = stay ? { us: 2, walk: 3 } : { us: 3, walk: 2 };
    var WALK = [H('第' + no.walk + '站：' + (stay ? '出去逛' : '先逛'), 'Stop ' + no.walk + ': ' + (stay ? 'go for a walk' : 'walk first')), L(nz.length ? pick([[(stay ? '去' : '先去') + join(nz) + '走一走。', 'Start with a walk to ' + ne + '.'], ['附近可以看' + join(nz) + '。', 'Nearby you can see ' + ne + '.']], w('half')) : ['先在' + d.zh + '的街上随便走走。', 'Start by wandering the streets of ' + d.en + '.'])];
    var OURS = [H('第' + no.us + '站：' + (T.mw === '家' ? '来' : '到') + self, 'Stop ' + no.us + ': ' + T.selfEn), L(['从' + (f.exit ? F(f.st.zh + '站' + f.exit + '出口') : f.st.zh + '站') + '过来' + (f.mins ? '，' + f.last[0] + '约' + F(f.mins + '分钟') : f.last === VN.LAST.foot ? '' : '，' + f.last[0]) + '。', 'From ' + f.st.en + (f.exit ? ' exit ' + f.exit : ' station') + (f.mins ? ', about ' + f.mins + (f.mins === 1 ? ' minute ' : ' minutes ') + f.last[1] : f.last === VN.LAST.foot ? '' : ', then ' + f.last[1]) + '.']), f.items[0] ? L([G.can + F(f.items[0].zh) + (f.items[0].price ? '，' + F(VN.hk(f.items[0].price)) : '') + '。', 'You could ' + G.canEn + ' the ' + f.items[0].en.charAt(0).toLowerCase() + f.items[0].en.slice(1) + (f.items[0].price ? ', ' + VN.hk(f.items[0].price) : '') + '.']) : null, L(BOOK[f.booking])];
    var C = make('half', 'Half a day', 'A short walk through ' + d.en,
      [[d.zh + '半日路线，从' + from.fromZh + '出发', 'Half a day in ' + d.en + ', starting from ' + from.fromEn], ['半天逛' + d.zh + '，跟着这条线走', 'Half a day in ' + d.en + ': follow this line'], f.near.length ? [f.near[0].zh + '附近，半天这样走', 'Near ' + f.near[0].en + ': half a day, step by step'] : null, [d.zh + '半天怎么走，写在这里', 'How to spend half a day in ' + d.en]],
      [[L(pick([['只有半天的话，' + d.zh + '可以这样走。', 'If you only have half a day, you can do ' + d.en + ' like this.'], ['给' + d.zh + '留半天，照着这个顺序走就行。', 'Keep half a day for ' + d.en + ' and follow this order.'], ['半天时间，走一走' + d.zh + '，再' + T.act + '。', 'Half a day: walk around ' + d.en + ', then ' + T.actEn + '.']], w('half')))],
       [H('第1站：到' + d.zh, 'Stop 1: arrive in ' + d.en), L([rideZh, rideEn])],
       stay ? OURS : WALK,
       stay ? WALK : OURS,
       [H('预算', 'Budget'), f.spend ? L([(T.group === 'stay' ? '房价每晚约' : '在' + (self === '集合点' ? '我们这里' : self) + '人均约') + F(VN.hk(f.spend)) + '，交通费另算。', (T.group === 'stay' ? 'A room is about ' + VN.hk(f.spend) + ' a night' : 'About ' + VN.hk(f.spend) + ' per person with us') + ', plus transport.']) : null],
       [L(['回去的时候，从' + f.st.zh + '站上车就行。', 'To go back, take the train at ' + f.st.en + ' station.'])]],
      common.concat([['香港半日游', 'Half a day in Hong Kong'], ['香港路线', 'Hong Kong routes'], f.near[0] ? [f.near[0].zh, f.near[0].en] : null, [T.tag, T.tagEn], ['香港自由行', 'Hong Kong on your own']]), 'half');

    return { facts: f, notes: [A, B, C] };
  };

  /* ---------- the plan for four weeks: two notes a week ---------- */
  VN.weekPlan = function (made, a, startISO) {
    var f = made.facts, N = made.notes, from = VN.net.starts[a.start] || VN.net.starts.wk, m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(startISO || ''), d0 = m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : new Date(Date.UTC(2027, 0, 4));
    function idea(z, e, photos) { return { zh: z, en: e, photos: photos }; }
    var it = f.items, food = f.T.group === 'food', ideas = [];
    it.forEach(function (i, k) { ideas.push(idea(i.zh + (food || f.T.group === 'stay' ? '长这样' : '，做完是这样'), (food || f.T.group === 'stay' ? 'What it looks like: ' : 'What it looks like when it is done: ') + i.en.charAt(0).toLowerCase() + i.en.slice(1), k ? '3' : '3, 4')); });
    ideas.push(idea('从' + from.fromZh + '到' + f.T.self + '，看图走', 'From ' + from.fromEn + ' to ' + f.T.selfEn + ', in pictures', '1, 2'));
    if (f.when) ideas.push(idea((f.whenShort || '安静时') + '的' + (food || f.T.group === 'care' ? '店里' : f.T.self.replace('我们', '')), f.T.selfEn.charAt(0).toUpperCase() + f.T.selfEn.slice(1) + (a.day === 'any' ? ' at ' : ' on ') + f.whenShortEn, '5'));
    if (f.tip && f.tip[0].indexOf('【') < 0) ideas.push(idea('熟客才知道的一件小事', 'One small thing regulars know', '5, 6'));
    ideas.push(idea('来之前，先回答你五个问题', 'Five questions answered before you come', '6'));
    ideas.push(idea(f.d.zh + '附近还能去哪里', 'Where else to go near ' + f.d.en, '1'));
    ideas.push(idea('我们的门口长这样，别走错', 'This is what our door looks like, so you do not miss it', '2'));
    ideas.push(idea('开门之前，我们在准备什么', 'What we prepare before we open', '4'));
    ideas.push(idea('付款可以用什么，写在这里', 'How you can pay', '6'));
    ideas = ideas.filter(function (x) { return VN.count(x.zh) <= 20; });
    var row = [N[0], ideas.shift(), N[1], ideas.shift(), N[2]], out = [];
    while (row.length < 8) row.push(ideas.shift());
    row.forEach(function (x, i) {
      if (!x) return;
      var d = new Date(d0.getTime() + (Math.floor(i / 2) * 7 + (i % 2 ? 3 : 0)) * 864e5), drafted = !!x.id;
      out.push({ n: i + 1, week: Math.floor(i / 2) + 1, date: d.toISOString().slice(0, 10), day: VN.WEEK[(d.getUTCDay() + 6) % 7][1], drafted: drafted, zh: drafted ? x.title : x.zh, en: drafted ? x.titleEn : x.en, photos: drafted ? { way: '1, 2, 3', quiet: '5, 4', half: '1, 2, 3, 6' }[x.id] : x.photos, tags: drafted ? x.tags.map(function (t) { return '#' + t[0]; }).join(' ') : '#' + f.d.zh + ' #' + f.T.tag });
    });
    return out;
  };
})(window.VN = window.VN || {});
;