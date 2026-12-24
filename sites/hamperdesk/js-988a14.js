/* words.js */
/* HamperDesk: every word on the screen, in English, plus the way dates and numbers are written.
   words-zh.js (Traditional Chinese) and words-fr.js (French) hold the same keys.
   "a|b" gives the form for one and the form for several. {n} is replaced by a value. */
(function (root) {
  'use strict';
  var HD = root.HD = root.HD || {};
  HD.W = HD.W || {};
  HD.lang = 'en';
  HD.LANGS = { en: 'en', zh: 'zh-Hant-HK', fr: 'fr' };
  HD.li = function (lang) { return { en: 0, zh: 1, fr: 2 }[lang || HD.lang]; };
  HD.t = function (key, v, lang) {
    lang = lang || HD.lang;
    var s = (HD.W[lang] && HD.W[lang][key]) || HD.W.en[key];
    if (s == null) return key;
    if (s.indexOf('|') >= 0) { var f = s.split('|'), n = v && v.n; s = (lang === 'fr' ? n < 2 : n === 1) ? f[0] : f[f.length - 1]; }
    return v ? s.replace(/\{(\w+)\}/g, function (m, k) { return v[k] == null ? m : v[k]; }) : s;
  };
  HD.nm = function (a, lang) { return (a && (a[HD.li(lang)] || a[0])) || ''; }; // names kept as [English, Chinese, French]
  var MON = { en: 'January February March April May June July August September October November December'.split(' '), fr: 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ') };
  var MS = { en: 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), fr: 'janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.'.split(' ') };
  var DAY = { en: 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' '), fr: 'dimanche lundi mardi mercredi jeudi vendredi samedi'.split(' '), zh: '日一二三四五六'.split('') };
  HD.date = function (iso, how, lang) { // how: '' = full, 'short' = Tue 26 Jan, 'plain' = 26 January 2027
    lang = lang || HD.lang; if (!iso) return '';
    var y = +iso.slice(0, 4), m = +iso.slice(5, 7) - 1, d = +iso.slice(8), w = HD.dow(iso);
    if (lang === 'zh') return how === 'short' ? (m + 1) + '月' + d + '日（' + DAY.zh[w] + '）' : y + '年' + (m + 1) + '月' + d + '日' + (how === 'plain' ? '' : '（星期' + DAY.zh[w] + '）');
    var dd = lang === 'fr' && d === 1 ? '1er' : d;
    if (how === 'short') return (lang === 'fr' ? DAY.fr[w].slice(0, 3) + '.' : DAY.en[w].slice(0, 3)) + ' ' + dd + ' ' + MS[lang][m];
    return (how === 'plain' ? '' : DAY[lang][w] + ' ') + dd + ' ' + MON[lang][m] + ' ' + y;
  };
  HD.month = function (iso, lang) { lang = lang || HD.lang; var y = iso.slice(0, 4), m = +iso.slice(5, 7); return lang === 'zh' ? y + '年' + m + '月' : (lang === 'fr' ? MON.fr[m - 1].charAt(0).toUpperCase() + MON.fr[m - 1].slice(1) : MON.en[m - 1]) + ' ' + y; };
  HD.monthOnly = function (iso, lang, short) { if (short && lang !== 'zh') return MS[lang][+iso.slice(5, 7) - 1]; return lang === 'zh' ? +iso.slice(5, 7) + '月' : MON[lang][+iso.slice(5, 7) - 1]; };
  HD.dayName = function (w, lang, short) { return lang === 'zh' ? (short ? '' : '星期') + DAY.zh[w] : short ? DAY[lang][w].slice(0, lang === 'fr' ? 2 : 3) : DAY[lang][w]; };
  HD.hour = function (h, lang) { lang = lang || HD.lang; return lang === 'fr' ? h + ' h' : lang === 'zh' ? (h < 12 ? '上午' + h : h === 12 ? '中午12' : '下午' + (h - 12)) + '時' : (h < 10 ? '0' : '') + h + ':00'; };

  HD.W.en = {
    title: 'HamperDesk: company gift orders for food and wine shops',
    client: 'Your client', shop: 'Your shop', side: 'Whose side to show', lang: 'Language', skip: 'Skip to the tool',
    seeClient: 'This is the page your client fills in.', seeShop: 'This is what you see in your shop.',
    sample: 'Sample data', sampleSay: 'The shop, the people and the addresses are invented.', startOwn: 'Empty it and use my own', ownNow: 'Your own order', loadSample: 'Bring the sample back',
    stays: 'What you type stays in this browser. Nothing is sent anywhere.', clear: 'Clear my data', clearSure: 'Tap again to clear everything', cleared: 'Everything you typed is gone. The sample is back.',
    aboutLink: 'What it costs and who builds it', tourLink: 'Watch the tour', forNames: 'Not affiliated with WhatsApp or Microsoft Excel.',
    undo: 'Undo', copied: 'Copied', copyNo: 'Your browser blocked copying. Select the text and copy it by hand.', saveNo: 'This browser cannot remember your data after you close the page.',
    gifts: 'Gifts', people: 'People', day: 'Day', quote: 'Quote', steps: 'Steps of the order', 
    nextPeople: 'Next: the people', nextDay: 'Next: the day', nextQuote: 'Next: the quote', send: 'Send it to the shop', sent: 'See it on the shop\'s board',
    orders: 'Orders', packing: 'Packing', labels: 'Print', season: 'Season', settings: 'Settings', shopNav: 'Parts of the shop\'s side',
    boxes: '{n} box|{n} boxes', persons: '{n} person|{n} people', done: 'Done',

    adds: 'How the price adds up', volume: 'Volume price, {from} boxes or more: {pct} off', cards: '{n} message card|{n} message cards', stop: '{zone}, {n} address|{zone}, {n} addresses', delivery: 'Delivery', total: 'Total', perBox: '{sum} a box, all included',
    waiting: 'Delivery for {n} person is added once we know the district.|Delivery for {n} people is added once we know their district.', noList: 'Delivery is added once the list of people is in.', nothing: 'No gift chosen yet. Add a box to see the price build up.', eachAt: '{n} × {sum}',
    hki: 'Hong Kong Island', kln: 'Kowloon', nt: 'New Territories', isl: 'Lantau and islands',

    giftsH: 'Choose the gifts', giftsP: 'Prices are for one box. The volume price and the delivery are worked out for you.', shopSub: 'Gifts for companies',
    less: 'One box less: {name}', more: 'One box more: {name}', howMany: 'Number of boxes: {name}', cold: 'Keep cold', wine: 'Contains wine', shelfEmpty: 'The shop has no products yet. Add them on the shop\'s side, under Settings.',
    volH: 'Volume price', volP: 'Off the price of all the gifts in the order.', volAt: '{n} boxes', volOff: '{pct} off', nudge: '{add} more and all the gifts are {pct} off. {boxes} of {name} would then add only {sum}.', nudgeDo: 'Add {boxes}',
    adultH: 'This order contains wine', adultTick: 'I am 18 or over', cardsTick: 'Put a message card in every box, {sum} each',

    peopleH: 'Who receives them?', peopleP: 'Copy the rows in Excel and paste them here. Any order of columns works.', pasteLab: 'Paste your list', pasteHint: 'For example: name, company, phone, address, district and message, one person per row.',
    read: 'Turn the list into tags', sample24: 'Load a sample of 24 people', addOne: 'Add one person', pasteAgain: 'Paste another list', addTo: 'Add to the list', replace: 'Replace the list', cancel: 'Cancel',
    ready: '{n} ready', toFix: '{n} to fix', allReady: 'All {n} people are ready', fixNext: 'Fix the next one', fixFirst: 'Fix them one by one',
    tidied: 'Tidied for you: {list}.', tidPhone: '{n} phone number written the same way|{n} phone numbers written the same way', tidDistrict: '{n} district name|{n} district names', tidFound: '{n} district found in the address|{n} districts found in the addresses',
    readAs: 'How the columns were read', readAsP: 'If one is wrong, change it here and the list is read again.', colN: 'Column {n}', cut: 'Only the first {n} rows were read.', noneRead: 'No names found in that text. Copy the rows in Excel and paste them again.',
    f_name: 'Name', f_company: 'Company', f_phone: 'Phone', f_address: 'Address', f_district: 'District', f_message: 'Message', f_gift: 'Gift', f_qty: 'Boxes', f_title: 'Mr, Ms, Dr', f_first: 'First name', f_last: 'Last name', f_skip: 'Leave out',
    tagsLab: 'The tags. Open one to change it.', search: 'Find a person', showMore: 'Show {n} more', noHit: 'Nobody on the list matches "{q}".', noName: 'No name', noGift: 'No gift yet', times: '{n} boxes',
    s_name: 'No name', s_nophone: 'No phone number', s_phone: 'Check the phone', s_address: 'No address', s_pobox: 'PO box', s_shortaddress: 'Short address', s_unit: 'No floor or flat', s_nodistrict: 'No district', s_district: 'Unknown district', s_message: 'Message too long', s_twin: 'Same as row {row}',
    i_name: 'There is no name on this row.', i_nophone: 'There is no phone number. The courier calls it if nobody answers the door.', i_short: 'This number has {n} digits. A Hong Kong number has 8.', i_long: 'This number has {n} digits. A Hong Kong number has 8.', i_sci: 'Excel shortened this number. Type it again in full.', i_text: 'This does not look like a phone number.',
    i_address: 'There is no address.', i_pobox: 'A courier cannot deliver a box to a PO box. Ask for a street address.', i_shortaddress: 'This address looks too short for a courier.', i_unit: 'There is no floor or flat number in this address.', i_nodistrict: 'The district decides the delivery price.', i_district: '"{typed}" is not a Hong Kong district we know.',
    i_message: 'This message takes {n} letters. The card holds {max}.', i_twin: '{name} is already on row {row}.',
    useGuess: 'Use {name}', isFine: 'It has none, keep it', keepNoPhone: 'Send it without a phone', keepAddress: 'It is complete, keep it', removeRow: 'Remove this row', keepBoth: 'They are two people, keep both', useShared: 'Use the shared message',
    saveNext: 'Save and show the next one ({n} left)', save: 'Save', details: 'All the details', remove: 'Remove', removed: '{name} was removed.', chooseDistrict: 'Choose a district', elsewhere: 'Elsewhere: {zone}', notKnown: '{name} (not known)', left: '{n} of {max} letters', ownMessage: 'Leave it empty to use the shared message.',
    short: 'You chose {boxes} for {people}.', shortDo: 'Add {boxes}: {name}', spare: '{n} box has no name yet.|{n} boxes have no name yet.', spareP: 'A box without a name is in the price and waits at the shop.', spareOff: 'Take it off the order|Take them off the order', spareOffice: 'Send it to our office|Send them to our office', noBoxes: 'You have {people} and no gift chosen yet.', giveAll: 'Give everyone',
    cardH: 'The message card', cardP: 'Goes in every box, unless your list has a message for that person.', cardMsg: 'Message for everyone', cardFrom: 'Signed', cardTo: 'For {name}', noCards: 'Cards are switched off for this order. You can switch them on under Gifts.',

    dayH: 'Which day?', dayP: 'One delivery day for the whole order. The shop needs {n} working day to prepare it.|One delivery day for the whole order. The shop needs {n} working days to prepare it.', prev: 'Month before', next: 'Month after', dayBy: 'To keep this day, confirm the order before {hour} on {date}.', soonest: 'The soonest day is {date}.', takeSoonest: 'Take the soonest day',
    w_past: '{date} has passed.', w_late: '{date} is too soon. The shop needs {n} working days.', w_sunday: '{date} is a Sunday. The shop does not deliver on Sundays.', w_holiday: '{date} is a public holiday: {name}.', w_closed: 'The shop is closed on {date}.', w_full: '{date} is full. {booked} of {cap} boxes are already booked.', w_ok: 'open', w_hol: 'Public holiday: {name}.',
    satHint: 'Many offices are closed on Saturdays. {n} of your addresses belongs to a company.|Many offices are closed on Saturdays. {n} of your addresses belong to a company.', kLate: 'Too soon', kOff: 'Closed', kHol: 'Public holiday', kFull: 'Full', kPick: 'Your day', noHolidays: 'Public holidays after December 2027 are not in the tool yet.',

    quoteH: 'Your quote', quoteP: 'In English and Chinese, ready to print or to send.', whoH: 'Who is ordering?', q_company: 'Company', q_contact: 'Your name', q_phone: 'Phone', q_email: 'Email',
    print: 'Print or save as PDF', whats: 'Send by WhatsApp', copyText: 'Copy the text', saveFile: 'Save the order as a file', withList: 'Print the list of people too', beforeSend: 'Before you send it:', needGifts: 'choose at least one gift', needDay: 'choose the delivery day', needAdult: 'confirm that you are 18 or over', needWho: 'write your company or your name', stillFix: '{n} person still needs a detail. You can send the order now and complete it later.|{n} people still need a detail. You can send the order now and complete it later.',
    sentH: 'The order is on the shop\'s board', sentP: 'In this demo the board is on this same device. Nothing went over the internet.', sentGo: 'Go to the shop\'s side', newOrder: 'Start another order', updated: 'The order on the board is up to date.',

    st_new: 'New', st_quoted: 'Quoted', st_confirmed: 'Confirmed', st_packed: 'Packed', st_delivered: 'Delivered',
    do_quoted: 'Mark as quoted', do_confirmed: 'Confirm the order', do_packed: 'Mark as packed', do_delivered: 'Mark as delivered', moved: '{ref} is now: {status}.', ordersH: 'Orders', ordersP: 'Each order hangs on the line until it is delivered.', noOrders: 'Nothing here', noOrdersYet: 'No orders yet. Fill in the client\'s side and send it, or open an order file.',
    openFile: 'Open an order file', fileBad: 'That is not a HamperDesk order file.', fileOk: '{ref} was added to the board.', missing: '{n} detail missing|{n} details missing', noDay: 'No day chosen', openOrder: 'Open {ref}, {name}', back: 'All orders', moveTo: 'Move to', delete: 'Delete this order', deleted: '{ref} was deleted.', askMissing: 'Ask the client for the missing details', editOrder: 'Change it on the client\'s side', editing: 'You are changing {ref}. Send it again to update the board.', listH: 'Who receives what', kept: 'The prices of a quoted order stay as they were quoted, even if you change them in Settings.',
    printLabels: 'Print the labels', printCards: 'Print the cards', courier: 'List for the courier (CSV)', sendQuote: 'Send the quote by WhatsApp', printQuote: 'Print the quote',

    packH: 'Packing list', packP: 'Confirmed and packed orders, one delivery day at a time.', packNone: 'No confirmed order is waiting for a delivery day. Confirm one on the board.', packDay: 'Delivery day', shelfH: 'Take from the shelf', makeH: 'Boxes to make', goH: 'Tick each box as you close it', packed: '{n} of {all} packed', allPacked: 'Every box for this day is packed.', markPacked: 'Mark these orders as packed', printPack: 'Print the packing list', 

    printH: 'Labels and cards', printP: 'For A4 sheets. Print at 100%, without margins.', whichOrders: 'Which orders', allOn: 'Everything for {date}', what: 'What to print', labelsN: 'Address labels', cardsN: 'Gift cards', size: 'Per page', l8: '8 labels, 99 × 68 mm', l14: '14 labels, 99 × 38 mm', l21: '21 labels, 64 × 38 mm', c8: '8 gift tags to cut out', c4: '4 cards to cut out', skipN: 'Labels already used on the first sheet', pages: '{n} page|{n} pages', labelCount: '{n} label|{n} labels', cardCount: '{n} card|{n} cards', printNow: 'Print them', firstOne: 'The first one, near its real size', page: 'Page {n} of {all}', gapsHere: '{n} address still has a detail to fix. Its label is printed as it is.|{n} addresses still have a detail to fix. Their labels are printed as they are.', cardsOff: 'These orders have no message cards.', keepCold: 'Keep cold', boxOf: 'Box {n} of {all}',

    seasonH: 'Season dates', seasonP: 'Worked back from the festival with your own cut-off days.', inDays: 'in {n} day|in {n} days', today: 'today', passed: 'passed', d_cat: 'Catalogue and prices ready', d_order: 'Last day to order', d_orderP: 'Before {hour}.', d_pack: 'Packing days', d_last: 'Last delivery day', ics: 'Add these dates to my calendar', booked: 'Boxes already booked', noneBooked: 'none yet', of: '{n} of {cap}', changeRules: 'Change the number of days', d_cat_t: '{weeks} weeks before the festival.',

    setH: 'Settings', setP: 'Change a price or a rule and every order that is not quoted yet is worked out again.', live: 'The client\'s total now', g_shop: 'Your shop', g_gifts: 'Your gifts', g_vol: 'Volume price', g_del: 'Delivery', g_card: 'Message cards', g_days: 'Days and cut-off', g_season: 'Season', g_file: 'Keep a copy',
    n_name: 'Shop name', n_phone: 'Phone', n_email: 'Email', n_address: 'Address', n_prefix: 'Letters in front of order numbers', n_valid: 'A quote is valid for (days)', n_deposit: 'Deposit to confirm (%)', p_en: 'Name in English', p_zh: 'Name in Chinese', p_fr: 'Name in French', p_price: 'Price (HK$)', p_has: 'What is inside, one per line', p_wine: 'Contains wine or spirits', p_cold: 'Keep cold', p_art: 'Drawing', a_crate: 'Crate', a_pair: 'Two bottles', a_moon: 'Round box', a_drawer: 'Chocolates', a_case: 'Trunk', a_share: 'Biscuits', addGift: 'Add a gift', newGift: 'New gift', delGift: 'Remove this gift', giftGone: '{name} was removed from the shelf.',
    v_from: 'From (boxes)', v_off: 'Off (%)', addStep: 'Add a step', delStep: 'Remove this step', oneFee: 'One fee when several boxes go to the same address', feeFor: '{zone} (HK$)', extraH: 'A place that is not in the list?', extraP: 'Add its name and choose its delivery area.', extraAdd: 'Add the place', extraName: 'Name of the place', extraZone: 'Delivery area', cardPrice: 'Price of a card (HK$)', cardMax: 'Letters that fit on a card', cardMaxP: 'A Chinese character counts as two.', lead: 'Working days needed for an order', cut: 'Cut-off hour (0 to 23)', cap: 'Most boxes in one day (0 for no limit)', sunday: 'We deliver on Sundays', holidays: 'We deliver on public holidays', closed: 'Days we are closed', addClosed: 'Add this day', s_weeks: 'Catalogue ready, weeks before', s_before: 'Last delivery, days before the festival', s_pack: 'Packing days',
    copyP: 'Save your settings and orders in one file, and open it again on another computer.', saveCopy: 'Save a copy', openCopy: 'Open a copy', copyOk: 'Your copy is open.', copyBad: 'That is not a HamperDesk copy.', badNumber: 'Write a number, for example {eg}.',

    wa_hi: 'Hello {name},', wa_quote: 'Here is the quote {ref} from {shop}:', wa_day: 'Delivery: {date}', wa_by: 'Please confirm before {hour} on {date}.', wa_total: 'Total: {sum}', wa_deposit: 'Deposit to confirm: {sum}', wa_missing: 'A few details are missing before we can print the labels for order {ref}:', wa_row: 'Row {row}, {name}: {what}', wa_client: 'Here is our order for {shop}:',
    csvHead: 'Delivery date,Order,Box,Boxes,Name,Company,Phone,Address,District,Area,Gift,Keep cold,Sender',

    tourLab: 'Tour', pause: 'Pause', play: 'Go on', skipTour: 'Skip', backStep: 'Back', nextStep: 'Next', stepOf: 'Step {n} of {all}', yourTurn: 'Your turn', yourTurnP: 'The sample order is still here. Change anything, or paste a list of your own.', endTry: 'Try it with this sample', endOwn: 'Start with my own list', endMail: 'Ask for this for my shop', endAgain: 'Watch it again', paused: 'Paused',
    c1: 'Your client picks the gifts. The price adds itself up, with your volume price.', c2: 'They paste their list straight from Excel. Every row becomes a gift tag.', c3: 'Rows with something missing turn yellow, and they fix them on the spot.', c4: 'Days that are too soon are blocked. Holidays are marked.', c5: 'The quote is ready, in English and Chinese.', c6: 'Now your side. The order is on your board. Confirm it, and the ribbon is tied.', c7: '24 address labels, 24 gift cards and the packing list, ready to print. Nothing was copied by hand.',
    mailSubject: 'HamperDesk for my shop', mailBody: 'Hello Gabriel,\n\nMy shop:\nWhat we sell to companies:\nThe season we are thinking of:\n'
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* words-zh.js */
/* HamperDesk: Traditional Chinese, as written in Hong Kong */
(function (root) {
  'use strict';
  var HD = root.HD = root.HD || {}; HD.W = HD.W || {};
  HD.W.zh = {
    title: 'HamperDesk：食品及酒類商店的公司送禮訂單',
    client: '你的客戶', shop: '你的店舖', side: '顯示哪一方的畫面', lang: '語言', skip: '跳到工具',
    seeClient: '這是客戶填寫的頁面。', seeShop: '這是你在店內看到的頁面。',
    sample: '示範資料', sampleSay: '店舖、人物和地址均屬虛構。', startOwn: '清空，改用我的資料', ownNow: '你自己的訂單', loadSample: '重新載入示範',
    stays: '你輸入的資料只留在這個瀏覽器，不會傳送到任何地方。', clear: '清除我的資料', clearSure: '再按一次，清除全部資料', cleared: '你輸入的資料已全部清除，示範資料已還原。',
    aboutLink: '收費及製作人', tourLink: '觀看示範', forNames: '與 WhatsApp 及 Microsoft Excel 並無關連。',
    undo: '復原', copied: '已複製', copyNo: '瀏覽器不允許複製，請自行選取文字再複製。', saveNo: '關閉頁面後，這個瀏覽器不會保留你的資料。',
    gifts: '禮品', people: '名單', day: '日期', quote: '報價', steps: '訂單步驟', 
    nextPeople: '下一步：名單', nextDay: '下一步：日期', nextQuote: '下一步：報價', send: '傳送給店舖', sent: '到店舖訂單板查看',
    orders: '訂單', packing: '包裝', labels: '列印', season: '節日', settings: '設定', shopNav: '店舖頁面',
    boxes: '{n} 盒', persons: '{n} 人', done: '完成',

    adds: '價錢明細', volume: '批量優惠：滿 {from} 盒減 {pct}', cards: '心意卡 {n} 張', stop: '{zone}，{n} 個地址', delivery: '送貨', total: '總額', perBox: '平均每盒 {sum}，已包括所有費用',
    waiting: '有 {n} 人未有地區，補回後會加上送貨費。', noList: '輸入名單後會加上送貨費。', nothing: '尚未選擇禮品。加一盒即可看到價錢明細。', eachAt: '{n} × {sum}',
    hki: '香港島', kln: '九龍', nt: '新界', isl: '大嶼山及離島',

    giftsH: '選擇禮品', giftsP: '價錢以每盒計。批量優惠和送貨費會自動計算。', shopSub: '公司送禮',
    less: '減一盒：{name}', more: '加一盒：{name}', howMany: '盒數：{name}', cold: '需冷藏', wine: '含酒類', shelfEmpty: '店舖尚未有產品，請到店舖頁面的「設定」加入。',
    volH: '批量優惠', volP: '折扣適用於訂單內所有禮品。', volAt: '{n} 盒', volOff: '減 {pct}', nudge: '再加 {add} 盒，所有禮品即減 {pct}。加 {boxes}「{name}」，實際只需多付 {sum}。', nudgeDo: '加 {boxes}',
    adultH: '此訂單含酒類', adultTick: '本人已年滿 18 歲', cardsTick: '每盒附一張心意卡，每張 {sum}',

    peopleH: '送給誰？', peopleP: '在 Excel 複製各行，貼到下面即可，欄位次序不限。', pasteLab: '貼上名單', pasteHint: '例如：姓名、公司、電話、地址、地區、賀詞，每人一行。',
    read: '把名單變成禮品牌', sample24: '載入 24 人的示範名單', addOne: '加一位收件人', pasteAgain: '貼上另一份名單', addTo: '加到現有名單', replace: '取代現有名單', cancel: '取消',
    ready: '{n} 個已齊備', toFix: '{n} 個待改', allReady: '{n} 人的資料全部齊備', fixNext: '改下一個', fixFirst: '逐一修改',
    tidied: '已代為整理：{list}。', tidPhone: '{n} 個電話號碼統一格式', tidDistrict: '{n} 個地區名稱', tidFound: '從地址找出 {n} 個地區',
    readAs: '各欄的讀法', readAsP: '如有錯誤，在這裡更改，名單便會重新讀取。', colN: '第 {n} 欄', cut: '只讀取了首 {n} 行。', noneRead: '找不到姓名。請在 Excel 複製各行，再貼一次。',
    f_name: '姓名', f_company: '公司', f_phone: '電話', f_address: '地址', f_district: '地區', f_message: '賀詞', f_gift: '禮品', f_qty: '盒數', f_title: '稱謂', f_first: '名字', f_last: '姓氏', f_skip: '不使用',
    tagsLab: '禮品牌。按一下即可修改。', search: '搜尋收件人', showMore: '再顯示 {n} 個', noHit: '名單上找不到「{q}」。', noName: '未有姓名', noGift: '未選禮品', times: '{n} 盒',
    s_name: '未有姓名', s_nophone: '未有電話', s_phone: '檢查電話', s_address: '未有地址', s_pobox: '郵政信箱', s_shortaddress: '地址太短', s_unit: '未有樓層或室號', s_nodistrict: '未有地區', s_district: '地區不明', s_message: '賀詞太長', s_twin: '與第 {row} 行相同',
    i_name: '這一行沒有姓名。', i_nophone: '未有電話號碼。如無人應門，速遞員需要致電。', i_short: '這個號碼有 {n} 個位。香港號碼有 8 個位。', i_long: '這個號碼有 {n} 個位。香港號碼有 8 個位。', i_sci: 'Excel 縮短了這個號碼，請重新輸入完整號碼。', i_text: '這似乎不是電話號碼。',
    i_address: '未有地址。', i_pobox: '速遞員不能送貨到郵政信箱，請索取街道地址。', i_shortaddress: '這個地址似乎太短，速遞員未必找到。', i_unit: '地址沒有樓層或室號。', i_nodistrict: '送貨費按地區計算。', i_district: '找不到「{typed}」這個香港地區。',
    i_message: '賀詞佔 {n} 個字母位，卡上只有 {max} 個。', i_twin: '第 {row} 行已有「{name}」。',
    useGuess: '改為 {name}', isFine: '沒有室號，照樣使用', keepNoPhone: '不填電話，照樣送出', keepAddress: '地址已齊全，照樣使用', removeRow: '刪除這一行', keepBoth: '是兩個人，全部保留', useShared: '使用共用賀詞',
    saveNext: '儲存並改下一個（尚餘 {n} 個）', save: '儲存', details: '全部資料', remove: '刪除', removed: '已刪除「{name}」。', chooseDistrict: '選擇地區', elsewhere: '其他地方：{zone}', notKnown: '{name}（不明）', left: '{n} / {max} 個字母位', ownMessage: '留空即使用共用賀詞。',
    short: '你選了 {boxes}，名單有 {people}。', shortDo: '加 {boxes}：{name}', spare: '有 {n} 盒未有收件人。', spareP: '未有收件人的盒會計算在價錢內，並存放在店舖。', spareOff: '從訂單減去', spareOffice: '送到我們公司', noBoxes: '名單有 {people}，但尚未選擇禮品。', giveAll: '每人都送這款',
    cardH: '心意卡', cardP: '每盒一張。如名單上有個別賀詞，會使用該賀詞。', cardMsg: '共用賀詞', cardFrom: '署名', cardTo: '致 {name}', noCards: '此訂單沒有心意卡，可在「禮品」開啟。',

    dayH: '哪一天送貨？', dayP: '整張訂單同一天送貨。店舖需要 {n} 個工作天準備。', prev: '上個月', next: '下個月', dayBy: '如要保留這一天，請於{date}{hour}前確認訂單。', soonest: '最早可於{date}送貨。', takeSoonest: '選最早的日子',
    w_past: '{date}已過。', w_late: '{date}太早，店舖需要 {n} 個工作天。', w_sunday: '{date}是星期日，店舖不送貨。', w_holiday: '{date}是公眾假期：{name}。', w_closed: '店舖於{date}休息。', w_full: '{date}已滿，已預訂 {booked} / {cap} 盒。', w_ok: '可送貨', w_hol: '公眾假期：{name}。',
    satHint: '不少辦公室星期六休息。你有 {n} 個地址屬於公司。', kLate: '太早', kOff: '休息', kHol: '公眾假期', kFull: '已滿', kPick: '你選的日子', noHolidays: '工具尚未載入 2027 年 12 月之後的公眾假期。',

    quoteH: '你的報價單', quoteP: '中英對照，可列印或傳送。', whoH: '訂購人資料', q_company: '公司', q_contact: '你的姓名', q_phone: '電話', q_email: '電郵',
    print: '列印或儲存為 PDF', whats: '用 WhatsApp 傳送', copyText: '複製文字', saveFile: '把訂單存成檔案', withList: '同時列印收件名單', beforeSend: '傳送前請先：', needGifts: '選擇至少一份禮品', needDay: '選擇送貨日期', needAdult: '確認你已年滿 18 歲', needWho: '填寫公司或姓名', stillFix: '尚有 {n} 人的資料未齊。你可以先傳送訂單，稍後補回。',
    sentH: '訂單已放到店舖的訂單板', sentP: '在這個示範中，訂單板就在同一部裝置上，沒有經互聯網傳送任何資料。', sentGo: '前往店舖頁面', newOrder: '開始另一張訂單', updated: '訂單板上的訂單已更新。',

    st_new: '新訂單', st_quoted: '已報價', st_confirmed: '已確認', st_packed: '已包裝', st_delivered: '已送達',
    do_quoted: '標示為已報價', do_confirmed: '確認訂單', do_packed: '標示為已包裝', do_delivered: '標示為已送達', moved: '{ref} 現為：{status}。', ordersH: '訂單', ordersP: '每張訂單會掛在繩上，直至送達為止。', noOrders: '暫時沒有', noOrdersYet: '未有訂單。請在客戶頁面填寫並傳送，或開啟訂單檔案。',
    openFile: '開啟訂單檔案', fileBad: '這不是 HamperDesk 的訂單檔案。', fileOk: '{ref} 已加到訂單板。', missing: '欠 {n} 項資料', noDay: '未選日期', openOrder: '開啟 {ref}，{name}', back: '所有訂單', moveTo: '狀態', delete: '刪除這張訂單', deleted: '已刪除 {ref}。', askMissing: '向客戶查詢所欠資料', editOrder: '在客戶頁面修改', editing: '你正在修改 {ref}。再次傳送即可更新訂單板。', listH: '收件名單', kept: '已報價的訂單會保留報價時的價錢，即使你其後更改設定。',
    printLabels: '列印地址標籤', printCards: '列印心意卡', courier: '速遞名單（CSV）', sendQuote: '用 WhatsApp 傳送報價', printQuote: '列印報價單',

    packH: '包裝清單', packP: '已確認及已包裝的訂單，按送貨日排列。', packNone: '沒有已確認的訂單。請先在訂單板確認訂單。', packDay: '送貨日', shelfH: '從貨架取出', makeH: '要包裝的禮盒', goH: '每包好一盒就剔一格', packed: '已包好 {n} / {all} 盒', allPacked: '這一天的禮盒已全部包好。', markPacked: '把這些訂單標示為已包裝', printPack: '列印包裝清單', 

    printH: '標籤和心意卡', printP: '適用於 A4 紙。請以 100% 比例、無邊界列印。', whichOrders: '哪些訂單', allOn: '{date}的全部訂單', what: '列印甚麼', labelsN: '地址標籤', cardsN: '心意卡', size: '每頁數量', l8: '8 張標籤，99 × 68 毫米', l14: '14 張標籤，99 × 38 毫米', l21: '21 張標籤，64 × 38 毫米', c8: '8 張禮品牌，沿線剪下', c4: '4 張卡，沿線剪下', skipN: '第一頁已用去的標籤', pages: '{n} 頁', labelCount: '{n} 張標籤', cardCount: '{n} 張心意卡', printNow: '列印', firstOne: '第一張，接近實際大小', page: '第 {n} 頁，共 {all} 頁', gapsHere: '有 {n} 個地址尚待修改，標籤會按現有資料列印。', cardsOff: '這些訂單沒有心意卡。', keepCold: '需冷藏', boxOf: '第 {n} 盒，共 {all} 盒',

    seasonH: '節日時間表', seasonP: '按你的截單日數，由節日倒數計算。', inDays: '還有 {n} 天', today: '今天', passed: '已過', d_cat: '目錄和價錢準備好', d_order: '最後訂購日', d_orderP: '{hour}前。', d_pack: '包裝日', d_last: '最後送貨日', ics: '加到我的日曆', booked: '已預訂的盒數', noneBooked: '未有', of: '{n} / {cap}', changeRules: '更改日數', d_cat_t: '節日前 {weeks} 星期。',

    setH: '設定', setP: '更改價錢或規則後，所有未報價的訂單會重新計算。', live: '客戶現時的總額', g_shop: '你的店舖', g_gifts: '你的禮品', g_vol: '批量優惠', g_del: '送貨', g_card: '心意卡', g_days: '日子及截單', g_season: '節日', g_file: '備份',
    n_name: '店名', n_phone: '電話', n_email: '電郵', n_address: '地址', n_prefix: '訂單編號前的字母', n_valid: '報價有效日數', n_deposit: '確認訂金（%）', p_en: '英文名稱', p_zh: '中文名稱', p_fr: '法文名稱', p_price: '價錢（港元）', p_has: '內容，每行一項', p_wine: '含酒類', p_cold: '需冷藏', p_art: '圖案', a_crate: '木箱', a_pair: '兩瓶裝', a_moon: '圓盒', a_drawer: '朱古力', a_case: '手提箱', a_share: '餅乾', addGift: '加入禮品', newGift: '新禮品', delGift: '刪除這款禮品', giftGone: '已從貨架移除「{name}」。',
    v_from: '由（盒）', v_off: '減（%）', addStep: '加一級', delStep: '刪除這一級', oneFee: '同一地址收多盒，只收一次送貨費', feeFor: '{zone}（港元）', extraH: '名單上沒有的地方？', extraP: '加入名稱，並選擇送貨區域。', extraAdd: '加入地方', extraName: '地方名稱', extraZone: '送貨區域', cardPrice: '每張卡的價錢（港元）', cardMax: '每張卡可容納的字母位', cardMaxP: '一個中文字佔兩個位。', lead: '訂單所需工作天', cut: '截單時間（0 至 23 時）', cap: '每天最多盒數（0 即不限）', sunday: '星期日送貨', holidays: '公眾假期送貨', closed: '店舖休息日', addClosed: '加入這一天', s_weeks: '目錄準備好，節日前星期數', s_before: '最後送貨，節日前日數', s_pack: '包裝日數',
    copyP: '把設定和訂單存成一個檔案，可在另一部電腦開啟。', saveCopy: '儲存備份', openCopy: '開啟備份', copyOk: '已開啟備份。', copyBad: '這不是 HamperDesk 的備份檔案。', badNumber: '請輸入數字，例如 {eg}。',

    wa_hi: '{name}，你好：', wa_quote: '以下是 {shop} 的報價 {ref}：', wa_day: '送貨日期：{date}', wa_by: '請於{date}{hour}前確認。', wa_total: '總額：{sum}', wa_deposit: '確認訂金：{sum}', wa_missing: '訂單 {ref} 尚欠以下資料，補齊後便可列印標籤：', wa_row: '第 {row} 行，{name}：{what}', wa_client: '以下是我們給 {shop} 的訂單：',
    csvHead: '送貨日期,訂單,盒,總盒數,姓名,公司,電話,地址,地區,區域,禮品,需冷藏,送禮人',

    tourLab: '示範', pause: '暫停', play: '繼續', skipTour: '略過', backStep: '上一步', nextStep: '下一步', stepOf: '第 {n} 步，共 {all} 步', yourTurn: '輪到你了', yourTurnP: '示範訂單仍在這裡。你可以隨意更改，或貼上自己的名單。', endTry: '用示範資料試試', endOwn: '用我自己的名單', endMail: '為我的店舖查詢', endAgain: '再看一次', paused: '已暫停',
    c1: '客戶選擇禮品，價錢連同你的批量優惠自動計算。', c2: '客戶從 Excel 直接貼上名單，每一行變成一張禮品牌。', c3: '資料有欠缺的會變成黃色，客戶即場修改。', c4: '太早的日子不能選，公眾假期已標明。', c5: '中英對照的報價單已準備好。', c6: '輪到你的店舖。訂單已在訂單板上，確認後便會繫上絲帶。', c7: '24 張地址標籤、24 張心意卡和包裝清單，可即時列印，無需逐一抄寫。',
    mailSubject: '查詢 HamperDesk（我的店舖）', mailBody: 'Gabriel，你好：\n\n我的店舖：\n我們售賣給公司的產品：\n想應用的節日：\n'
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* words-fr.js */
/* HamperDesk: French */
(function (root) {
  'use strict';
  var HD = root.HD = root.HD || {}; HD.W = HD.W || {};
  HD.W.fr = {
    title: 'HamperDesk : les commandes de cadeaux d\'entreprise pour épiceries fines et cavistes',
    client: 'Votre client', shop: 'Votre boutique', side: 'Quel côté afficher', lang: 'Langue', skip: 'Aller à l\'outil',
    seeClient: 'Voici la page que votre client remplit.', seeShop: 'Voici ce que vous voyez en boutique.',
    sample: 'Exemple', sampleSay: 'La boutique, les personnes et les adresses sont inventées.', startOwn: 'Tout vider et saisir mes données', ownNow: 'Votre commande', loadSample: 'Remettre l\'exemple',
    stays: 'Ce que vous tapez reste dans ce navigateur. Rien n\'est envoyé.', clear: 'Effacer mes données', clearSure: 'Touchez encore pour tout effacer', cleared: 'Tout ce que vous avez tapé est effacé. L\'exemple est de retour.',
    aboutLink: 'Le prix et qui est derrière', tourLink: 'Voir la démonstration', forNames: 'Sans lien avec WhatsApp ni Microsoft Excel.',
    undo: 'Annuler', copied: 'Copié', copyNo: 'Votre navigateur bloque la copie. Sélectionnez le texte et copiez-le à la main.', saveNo: 'Ce navigateur ne gardera pas vos données après la fermeture de la page.',
    gifts: 'Choix', people: 'Liste', day: 'Jour', quote: 'Devis', steps: 'Étapes de la commande', 
    nextPeople: 'Suite : la liste', nextDay: 'Suite : le jour', nextQuote: 'Suite : le devis', send: 'Envoyer à la boutique', sent: 'La voir côté boutique',
    orders: 'Commandes', packing: 'Colis', labels: 'Imprimer', season: 'Saison', settings: 'Réglages', shopNav: 'Pages de la boutique',
    boxes: '{n} coffret|{n} coffrets', persons: '{n} personne|{n} personnes', done: 'Terminé',

    adds: 'Le détail du prix', volume: 'Prix de volume, dès {from} coffrets : {pct} de remise', cards: '{n} carte-message|{n} cartes-messages', stop: '{zone}, {n} adresse|{zone}, {n} adresses', delivery: 'Livraison', total: 'Total', perBox: '{sum} par coffret, tout compris',
    waiting: 'La livraison pour {n} personne s\'ajoutera dès que le quartier sera connu.|La livraison pour {n} personnes s\'ajoutera dès que leur quartier sera connu.', noList: 'La livraison s\'ajoutera avec la liste des destinataires.', nothing: 'Aucun coffret choisi. Ajoutez-en un pour voir le détail du prix.', eachAt: '{n} × {sum}',
    hki: 'Île de Hong Kong', kln: 'Kowloon', nt: 'Nouveaux Territoires', isl: 'Lantau et îles',

    giftsH: 'Choisissez les coffrets', giftsP: 'Prix par coffret. La remise de volume et la livraison sont calculées pour vous.', shopSub: 'Cadeaux d\'entreprise',
    less: 'Un de moins : {name}', more: 'Un de plus : {name}', howMany: 'Nombre de coffrets : {name}', cold: 'Au frais', wine: 'Contient du vin', shelfEmpty: 'La boutique n\'a pas encore de produits. Ajoutez-les côté boutique, dans Réglages.',
    volH: 'Prix de volume', volP: 'La remise porte sur tous les coffrets de la commande.', volAt: '{n} coffrets', volOff: '−{pct}', nudge: 'Encore {add} et tous les coffrets passent à −{pct}. Ajouter {boxes} « {name} » ne coûterait alors que {sum}.', nudgeDo: 'Ajouter {boxes}',
    adultH: 'Cette commande contient du vin', adultTick: 'J\'ai 18 ans ou plus', cardsTick: 'Joindre une carte-message à chaque coffret, {sum} pièce',

    peopleH: 'Qui les reçoit ?', peopleP: 'Copiez les lignes dans Excel et collez-les ici. L\'ordre des colonnes est libre.', pasteLab: 'Collez votre liste', pasteHint: 'Par exemple : nom, société, téléphone, adresse, quartier et message, une personne par ligne.',
    read: 'Changer la liste en étiquettes', sample24: 'Charger un exemple de 24 personnes', addOne: 'Ajouter une personne', pasteAgain: 'Coller une autre liste', addTo: 'Ajouter à la liste', replace: 'Remplacer la liste', cancel: 'Annuler',
    ready: '{n} prête|{n} prêtes', toFix: '{n} à revoir', allReady: 'Les {n} personnes sont prêtes', fixNext: 'Revoir la suivante', fixFirst: 'Les revoir une par une',
    tidied: 'Mis au propre pour vous : {list}.', tidPhone: '{n} numéro de téléphone|{n} numéros de téléphone', tidDistrict: '{n} nom de quartier|{n} noms de quartier', tidFound: '{n} quartier trouvé dans l\'adresse|{n} quartiers trouvés dans les adresses',
    readAs: 'Comment les colonnes ont été lues', readAsP: 'Si l\'une est fausse, corrigez-la ici et la liste est relue.', colN: 'Colonne {n}', cut: 'Seules les {n} premières lignes ont été lues.', noneRead: 'Aucun nom trouvé dans ce texte. Copiez les lignes dans Excel et collez-les à nouveau.',
    f_name: 'Nom', f_company: 'Société', f_phone: 'Téléphone', f_address: 'Adresse', f_district: 'Quartier', f_message: 'Message', f_gift: 'Coffret', f_qty: 'Nombre', f_title: 'M., Mme, Dr', f_first: 'Prénom', f_last: 'Nom de famille', f_skip: 'Ignorer',
    tagsLab: 'Les étiquettes. Ouvrez-en une pour la modifier.', search: 'Chercher une personne', showMore: 'En voir {n} de plus', noHit: 'Personne dans la liste ne correspond à « {q} ».', noName: 'Sans nom', noGift: 'Pas encore de coffret', times: '{n} coffrets',
    s_name: 'Sans nom', s_nophone: 'Sans téléphone', s_phone: 'Téléphone à vérifier', s_address: 'Sans adresse', s_pobox: 'Boîte postale', s_shortaddress: 'Adresse courte', s_unit: 'Étage manquant', s_nodistrict: 'Sans quartier', s_district: 'Quartier inconnu', s_message: 'Message trop long', s_twin: 'Comme la ligne {row}',
    i_name: 'Cette ligne n\'a pas de nom.', i_nophone: 'Il manque le téléphone. Le coursier appelle si personne n\'ouvre.', i_short: 'Ce numéro a {n} chiffres. Un numéro de Hong Kong en a 8.', i_long: 'Ce numéro a {n} chiffres. Un numéro de Hong Kong en a 8.', i_sci: 'Excel a raccourci ce numéro. Tapez-le en entier.', i_text: 'Ceci ne ressemble pas à un numéro de téléphone.',
    i_address: 'Il manque l\'adresse.', i_pobox: 'Un coursier ne peut pas livrer dans une boîte postale. Demandez une adresse.', i_shortaddress: 'Cette adresse semble trop courte pour un coursier.', i_unit: 'Il manque l\'étage ou le numéro d\'appartement.', i_nodistrict: 'Le quartier fixe le prix de la livraison.', i_district: '« {typed} » n\'est pas un quartier de Hong Kong connu.',
    i_message: 'Ce message prend {n} lettres. La carte en contient {max}.', i_twin: '{name} est déjà à la ligne {row}.',
    useGuess: 'Mettre {name}', isFine: 'Il n\'y en a pas, garder ainsi', keepNoPhone: 'Envoyer sans téléphone', keepAddress: 'Elle est complète, la garder', removeRow: 'Retirer cette ligne', keepBoth: 'Ce sont deux personnes, garder les deux', useShared: 'Utiliser le message commun',
    saveNext: 'Enregistrer et voir la suivante (reste {n})', save: 'Enregistrer', details: 'Tous les détails', remove: 'Retirer', removed: '{name} a été retiré de la liste.', chooseDistrict: 'Choisir un quartier', elsewhere: 'Ailleurs : {zone}', notKnown: '{name} (inconnu)', left: '{n} lettres sur {max}', ownMessage: 'Laissez vide pour le message commun.',
    short: 'Vous avez choisi {boxes} pour {people}.', shortDo: 'Ajouter {boxes} : {name}', spare: '{n} coffret n\'a pas encore de nom.|{n} coffrets n\'ont pas encore de nom.', spareP: 'Un coffret sans nom est compté dans le prix et attend en boutique.', spareOff: 'Le retirer de la commande|Les retirer de la commande', spareOffice: 'L\'envoyer à notre bureau|Les envoyer à notre bureau', noBoxes: 'Vous avez {people} et aucun coffret choisi.', giveAll: 'L\'offrir à tous',
    cardH: 'La carte-message', cardP: 'Une par coffret, sauf si votre liste contient un message pour la personne.', cardMsg: 'Message pour tous', cardFrom: 'Signature', cardTo: 'Pour {name}', noCards: 'Pas de carte pour cette commande. Vous pouvez les activer à l\'étape 1.',

    dayH: 'Quel jour ?', dayP: 'Un seul jour de livraison pour toute la commande. La boutique a besoin de {n} jour ouvré.|Un seul jour de livraison pour toute la commande. La boutique a besoin de {n} jours ouvrés.', prev: 'Mois précédent', next: 'Mois suivant', dayBy: 'Pour garder ce jour, confirmez la commande avant {hour} le {date}.', soonest: 'Au plus tôt : {date}.', takeSoonest: 'Prendre le premier jour libre',
    w_past: '{date} : ce jour est passé.', w_late: '{date} : trop tôt. La boutique a besoin de {n} jours ouvrés.', w_sunday: '{date} : la boutique ne livre pas le dimanche.', w_holiday: '{date} : jour férié, {name}.', w_closed: '{date} : la boutique est fermée.', w_full: '{date} : complet, {booked} coffrets sur {cap} déjà réservés.', w_ok: 'libre', w_hol: 'Jour férié : {name}.',
    satHint: 'Beaucoup de bureaux ferment le samedi. {n} de vos adresses est celle d\'une société.|Beaucoup de bureaux ferment le samedi. {n} de vos adresses sont celles de sociétés.', kLate: 'Trop tôt', kOff: 'Fermé', kHol: 'Jour férié', kFull: 'Complet', kPick: 'Votre jour', noHolidays: 'Les jours fériés après décembre 2027 ne sont pas encore dans l\'outil.',

    quoteH: 'Votre devis', quoteP: 'En anglais et en chinois, prêt à imprimer ou à envoyer.', whoH: 'Qui commande ?', q_company: 'Société', q_contact: 'Votre nom', q_phone: 'Téléphone', q_email: 'E-mail',
    print: 'Imprimer ou enregistrer en PDF', whats: 'Envoyer par WhatsApp', copyText: 'Copier le texte', saveFile: 'Enregistrer la commande en fichier', withList: 'Imprimer aussi la liste des personnes', beforeSend: 'Avant de l\'envoyer :', needGifts: 'choisissez au moins un coffret', needDay: 'choisissez le jour de livraison', needAdult: 'confirmez que vous avez 18 ans ou plus', needWho: 'indiquez votre société ou votre nom', stillFix: 'Il manque un détail pour {n} personne. Vous pouvez envoyer la commande et compléter plus tard.|Il manque un détail pour {n} personnes. Vous pouvez envoyer la commande et compléter plus tard.',
    sentH: 'La commande est sur le tableau de la boutique', sentP: 'Dans cette démonstration, le tableau est sur le même appareil. Rien n\'est passé par internet.', sentGo: 'Passer côté boutique', newOrder: 'Commencer une autre commande', updated: 'La commande est à jour sur le tableau.',

    st_new: 'Nouvelle', st_quoted: 'Devis envoyé', st_confirmed: 'Confirmée', st_packed: 'Emballée', st_delivered: 'Livrée',
    do_quoted: 'Devis envoyé', do_confirmed: 'Confirmer la commande', do_packed: 'Marquer emballée', do_delivered: 'Marquer livrée', moved: '{ref} : {status}.', ordersH: 'Commandes', ordersP: 'Chaque commande reste sur le fil jusqu\'à sa livraison.', noOrders: 'Rien ici', noOrdersYet: 'Pas encore de commande. Remplissez le côté client et envoyez-la, ou ouvrez un fichier de commande.',
    openFile: 'Ouvrir un fichier de commande', fileBad: 'Ce n\'est pas un fichier de commande HamperDesk.', fileOk: '{ref} est sur le tableau.', missing: '{n} détail manquant|{n} détails manquants', noDay: 'Aucun jour choisi', openOrder: 'Ouvrir {ref}, {name}', back: 'Toutes les commandes', moveTo: 'État', delete: 'Supprimer cette commande', deleted: '{ref} est supprimée.', askMissing: 'Demander les détails au client', editOrder: 'La modifier côté client', editing: 'Vous modifiez {ref}. Renvoyez-la pour mettre le tableau à jour.', listH: 'Qui reçoit quoi', kept: 'Une commande chiffrée garde les prix de son devis, même si vous changez les Réglages.',
    printLabels: 'Imprimer les étiquettes', printCards: 'Imprimer les cartes', courier: 'Liste pour le coursier (CSV)', sendQuote: 'Envoyer le devis par WhatsApp', printQuote: 'Imprimer le devis',

    packH: 'Préparation des colis', packP: 'Les commandes confirmées et emballées, par jour de livraison.', packNone: 'Aucune commande confirmée. Confirmez-en une sur le tableau.', packDay: 'Jour de livraison', shelfH: 'À prendre en rayon', makeH: 'Coffrets à préparer', goH: 'Cochez chaque coffret fermé', packed: '{n} sur {all} emballés', allPacked: 'Tous les coffrets de ce jour sont emballés.', markPacked: 'Marquer ces commandes emballées', printPack: 'Imprimer la liste', 

    printH: 'Étiquettes et cartes', printP: 'Pour feuilles A4. Imprimez à 100 %, sans marges.', whichOrders: 'Quelles commandes', allOn: 'Tout pour le {date}', what: 'Que faut-il imprimer', labelsN: 'Étiquettes', cardsN: 'Cartes', size: 'Par page', l8: '8 étiquettes, 99 × 68 mm', l14: '14 étiquettes, 99 × 38 mm', l21: '21 étiquettes, 64 × 38 mm', c8: '8 étiquettes cadeau à découper', c4: '4 cartes à découper', skipN: 'Étiquettes déjà utilisées sur la première feuille', pages: '{n} page|{n} pages', labelCount: '{n} étiquette|{n} étiquettes', cardCount: '{n} carte|{n} cartes', printNow: 'Imprimer', firstOne: 'La première, presque en taille réelle', page: 'Page {n} sur {all}', gapsHere: '{n} adresse est encore à revoir. Son étiquette s\'imprime telle quelle.|{n} adresses sont encore à revoir. Leurs étiquettes s\'impriment telles quelles.', cardsOff: 'Ces commandes n\'ont pas de carte.', keepCold: 'Au frais', boxOf: 'Coffret {n} sur {all}',

    seasonH: 'Les dates de la saison', seasonP: 'Calculées à rebours depuis la fête, avec vos propres délais.', inDays: 'dans {n} jour|dans {n} jours', today: 'aujourd\'hui', passed: 'passé', d_cat: 'Catalogue et prix prêts', d_order: 'Dernier jour pour commander', d_orderP: 'Avant {hour}.', d_pack: 'Jours d\'emballage', d_last: 'Dernier jour de livraison', ics: 'Ajouter ces dates à mon agenda', booked: 'Coffrets déjà réservés', noneBooked: 'aucun', of: '{n} sur {cap}', changeRules: 'Changer les délais', d_cat_t: '{weeks} semaines avant la fête.',

    setH: 'Réglages', setP: 'Changez un prix ou une règle : les commandes sans devis envoyé sont recalculées.', live: 'Total du client', g_shop: 'Votre boutique', g_gifts: 'Vos coffrets', g_vol: 'Prix de volume', g_del: 'Livraison', g_card: 'Cartes-messages', g_days: 'Jours et délais', g_season: 'Saison', g_file: 'Garder une copie',
    n_name: 'Nom de la boutique', n_phone: 'Téléphone', n_email: 'E-mail', n_address: 'Adresse', n_prefix: 'Lettres devant les numéros', n_valid: 'Validité d\'un devis (jours)', n_deposit: 'Acompte à la confirmation (%)', p_en: 'Nom en anglais', p_zh: 'Nom en chinois', p_fr: 'Nom en français', p_price: 'Prix (HK$)', p_has: 'Contenu, un article par ligne', p_wine: 'Contient de l\'alcool', p_cold: 'À garder au frais', p_art: 'Dessin', a_crate: 'Cagette', a_pair: 'Deux bouteilles', a_moon: 'Boîte ronde', a_drawer: 'Chocolats', a_case: 'Malle', a_share: 'Biscuits', addGift: 'Ajouter un coffret', newGift: 'Nouveau coffret', delGift: 'Retirer ce coffret', giftGone: '{name} n\'est plus en rayon.',
    v_from: 'Dès (coffrets)', v_off: 'Remise (%)', addStep: 'Ajouter un palier', delStep: 'Retirer ce palier', oneFee: 'Un seul tarif si plusieurs coffrets vont à la même adresse', feeFor: '{zone} (HK$)', extraH: 'Un lieu absent de la liste ?', extraP: 'Ajoutez son nom et choisissez sa zone de livraison.', extraAdd: 'Ajouter le lieu', extraName: 'Nom du lieu', extraZone: 'Zone de livraison', cardPrice: 'Prix d\'une carte (HK$)', cardMax: 'Lettres par carte', cardMaxP: 'Un caractère chinois compte pour deux.', lead: 'Jours ouvrés par commande', cut: 'Heure limite (0 à 23)', cap: 'Coffrets par jour au plus (0 : sans limite)', sunday: 'Nous livrons le dimanche', holidays: 'Nous livrons les jours fériés', closed: 'Jours de fermeture', addClosed: 'Ajouter ce jour', s_weeks: 'Catalogue prêt, semaines avant', s_before: 'Dernière livraison, jours avant la fête', s_pack: 'Jours d\'emballage',
    copyP: 'Enregistrez vos réglages et vos commandes dans un fichier, et ouvrez-le sur un autre ordinateur.', saveCopy: 'Enregistrer une copie', openCopy: 'Ouvrir une copie', copyOk: 'Votre copie est ouverte.', copyBad: 'Ce n\'est pas une copie HamperDesk.', badNumber: 'Écrivez un nombre, par exemple {eg}.',

    wa_hi: 'Bonjour {name},', wa_quote: 'Voici le devis {ref} de {shop} :', wa_day: 'Livraison : {date}', wa_by: 'Merci de confirmer avant {hour} le {date}.', wa_total: 'Total : {sum}', wa_deposit: 'Acompte à la confirmation : {sum}', wa_missing: 'Il manque quelques détails pour imprimer les étiquettes de la commande {ref} :', wa_row: 'Ligne {row}, {name} : {what}', wa_client: 'Voici notre commande pour {shop} :',
    csvHead: 'Jour de livraison,Commande,Coffret,Coffrets,Nom,Société,Téléphone,Adresse,Quartier,Zone,Cadeau,Au frais,Expéditeur',

    tourLab: 'Démonstration', pause: 'Pause', play: 'Reprendre', skipTour: 'Passer', backStep: 'Retour', nextStep: 'Suite', stepOf: 'Étape {n} sur {all}', yourTurn: 'À vous', yourTurnP: 'La commande d\'exemple est toujours là. Changez ce que vous voulez, ou collez votre propre liste.', endTry: 'Essayer avec l\'exemple', endOwn: 'Commencer avec ma liste', endMail: 'Le demander pour ma boutique', endAgain: 'Revoir', paused: 'En pause',
    c1: 'Votre client choisit les coffrets. Le prix se calcule seul, remise de volume comprise.', c2: 'Il colle sa liste depuis Excel. Chaque ligne devient une étiquette cadeau.', c3: 'Une ligne incomplète passe en jaune, et il la corrige sur place.', c4: 'Les jours trop proches sont bloqués. Les jours fériés sont marqués.', c5: 'Le devis est prêt, en anglais et en chinois.', c6: 'De votre côté, la commande est sur le tableau. Confirmez-la, et le ruban se noue.', c7: '24 étiquettes, 24 cartes et la liste de préparation, prêtes à imprimer. Rien n\'a été recopié à la main.',
    mailSubject: 'HamperDesk pour ma boutique', mailBody: 'Bonjour Gabriel,\n\nMa boutique :\nCe que nous vendons aux entreprises :\nLa saison qui nous intéresse :\n'
  };
})(typeof window !== 'undefined' ? window : globalThis);
;