/* lang-tc.js */
/* lang-tc.js: Traditional Chinese, Hong Kong usage. */
(function (root) {
  'use strict';
  var D = ['日', '一', '二', '三', '四', '五', '六'], N = ['', '一', '二', '三', '四'], R = root.Rules;
  function dt(q) { return q.m + '月' + q.d + '日'; }
  var f = {
    join: '，', gap: ' ', year: function (y) { return y + '年'; }, monthName: function (m) { return m + '月'; }, weekday: function (d) { return '星期' + D[d]; }, weekdayLong: function (d) { return '星期' + D[d]; },
    date: function (i, how) { return dt(R.parts(i)) + '（' + (how === 'short' ? '' : '星期') + D[R.dow(i)] + '）'; }, fullDate: function (i) { var q = R.parts(i); return q.y + '年' + dt(q); },
    dayMonth: function (d, m) { return m + '月' + d + '日'; }, month: function (y, m) { return y + '年' + m + '月'; }, monthShort: function (y, m) { return y + '年' + m + '月'; },
    time: function (t) { var a = t.split(':'), h = +a[0]; return (h < 12 ? '上午' : '下午') + (h > 12 ? h - 12 : h) + ':' + a[1]; },
    age: function (n) { var y = Math.floor(n / 12), m = n % 12; return (y ? y + ' 歲' : '') + (y && m ? ' ' : '') + (m || !y ? m + ' 個月' : ''); }, monthsOnly: function (n) { return n + ' 個月'; },
    people: function (a, k) { return a + ' 位大人' + (k ? '、' + k + ' 位小朋友' : ''); },
    span: function (ms) { var h = Math.floor(ms / 36e5), d = Math.floor(h / 24); return d ? [d, '天'] : [h < 1 ? '< 1' : h, '小時']; }
  };
  root.L10N = root.L10N || {};
  root.L10N.tc = {
    name: '繁體中文', f: f, title: '{school}：參觀與查詢 | OpenDayKit', skip: '跳到已亮燈的房間',
    family: '家長', school: '學校', sideLabel: '家長或學校', langLabel: '語言', sample: '示範資料',
    sampleNote: '學校和家庭均屬虛構。您輸入的資料只留在這個瀏覽器。', clear: '清除我的資料', watch: '觀看示範',
    footBy: '這個示範把所有資料存放在您的瀏覽器。為學校製作時，我們會加上一份網上共用名單，職員須登入才可查看。', footHome: '收費及製作人', footNot: '與 WhatsApp 並無關聯。',
    family_class: '入讀哪班？', family_hall: '預約參觀', family_library: '查詢', family_door: '我的參觀', family_office: '職員',
    school_class: '班級', school_hall: '參觀時間', school_library: '答案', school_door: '當日名單', school_office: '家庭',
    nWaiting: '{n} 個等候您回覆', nowSchool: '您現在看到的是學校的一面。', undo: '還原', close: '關閉', cancel: '取消', save: '儲存', 'delete': '刪除', done: '完成', remove: '移除', copy: '複製', copied: '已複製', copyNo: '瀏覽器不允許複製，請選取文字自行複製。', saved: '檔案已儲存', removed: '已移除', deleted: '已刪除', keepIt: '保留',
    clearH: '清除我的資料？', clearP: '您在這個瀏覽器輸入或更改過的資料會全部刪除，並回復示範內容。', clearYes: '清除', cleared: '已清除，回復示範內容。',
    primary: '小學', primaryShort: '小學', month: '月份', year: '年份',

    clsH: '入讀哪一班？何時入學？', birth: '小朋友的出生月份', clsIn: '小朋友可以入讀', clsAge: '在{date}，小朋友最少 {age}。', clsYoung: '{when}入學時，小朋友年紀還未夠。', clsNow: '想早些入學？如有空位，學年中途可插班{cls}。',
    lineAsk: '這個月份剛好在界線上。小朋友在哪天出生？', lineOn: '{day}', lineBy: '{day}或之前', lineFrom: '{day}或之後', lineH: '還要知道一件事', lineP: '入讀哪一班要視乎出生日期，請在兩項中選一項。',
    oldH: '已到入讀小學的年齡', oldP: '在{date}，小朋友最少 {age}。本校最高的班級是{cls}。', future: '這個月份還未到，請選擇今天或之前的月份。', noClasses: '學校尚未設定班級。',
    stairs: '往後幾年', rule: '本校規定：入讀{cls}的小朋友，在{date}必須年滿 {age}。', toHall: '選擇參觀時間', toAsk: '向學校查詢',

    hallH: '預約參觀', moveH: '選擇另一個時間', hallFor: '{when}入讀{cls}。', kind: '參觀形式', day: '哪一天？', left: '尚餘 {n} 位', free: '可預約', full: '額滿', moreDays: '更多日期', who: '多少人來？', adults: '大人', kids: '小朋友', fewer: '減少{what}', more: '增加{what}',
    details: '您的資料', fillSample: '填入示範資料', parent: '您的姓名', child: '小朋友的名字', how: '學校應以甚麼方式回覆？', wa: 'WhatsApp', mail: '電郵', number: 'WhatsApp 號碼', email: '電郵地址', oneQ: '有問題想問學校嗎？（可不填）', knows: '學校已有答案：',
    kept: '學校會保留您的姓名、電話或電郵、小朋友的名字和出生月份，以及這次參觀，{n} 個月後刪除。您亦可隨時自行刪除。', book: '確認預約', pickDay: '請選擇一個有空位的日期。', tooMany: '這個時間只餘 {n} 位。', noTimes: '暫時沒有可預約的時間。請向學校留言，學校會與您聯絡。', already: '您已預約參觀：{when}。', seeVisit: '查看我的參觀', changeTime: '更改時間', moveIt: '更改預約', keepOld: '保留原來時間',
    errParent: '請填寫您的姓名。', errParent2: '請填寫家長姓名。', errChild: '請填寫小朋友的名字，乳名也可以。', errPhone: '請填寫最少 8 個數字的電話號碼。', errMail: '請填寫電郵地址，例如 name@example.com。',

    noVisitH: '尚未預約參觀', noVisitP: '預約後，行事曆檔案和前往方法都會放在這裏。', askedH: '學校已收到您的問題', askedP: '您尚未預約參觀，仍可選擇時間。', doorH: '已預約參觀', mins: '{n} 分鐘', isWaiting: '學校已收到您的預約，會以 {how} 確認。', isConfirmed: '學校已以 {how} 確認您的參觀。',
    ics: '加入我的行事曆', icsDone: '行事曆檔案已儲存，打開即可加入。', icsTitle: '{school}{type}', cancelVisit: '取消預約', cancelH: '取消這次參觀？', cancelP: '您的名額會讓給其他家庭。', cancelYes: '確定取消', cancelled: '參觀已取消', bring: '請帶備', way: '前往方法', rainH: '天氣惡劣？', rainP: '如學校需要關閉，會通知您。', rainBtn: '暴雨時的安排',
    knowH: '學校保留了您哪些資料', knowP: '{child}，{birth}出生。{parent}，{to}。您的參觀和問題。除此之外沒有其他資料，{n} 個月後刪除。', delUs: '刪除我們的所有資料', delH: '刪除您的所有資料？', delP: '參觀會取消，您們的名字、聯絡方法和問題會從學校名單永久刪除。', delYes: '確定刪除',

    libH: '有問題想問？', libP: '用自己的說法輸入，四種語言都可以', libEx: '有校車嗎？', tries: '試試：', mostAsked: '最多人問', noAnswer: '學校尚未回答這個問題。', noAnswerP: '把問題傳給學校，它會列入學校的清單。學校回答後，其他家長也能在這裏找到答案。', notIt: '不是您想知道的？', sendQ: '把問題傳給學校', whoAsks: '請問是哪位查詢？學校應回覆到哪裏？', sentH: '您的問題已列入學校的清單。', sentP: '學校會以 {how} 回覆您。', onlyIn: '學校暫時只以{lang}撰寫這個答案。', unchecked: '學校尚未核對這段翻譯。',
    in_en: '英文', in_tc: '繁體中文', in_sc: '簡體中文', in_fr: '法文',

    tab_list: '家庭', tab_numbers: '數字', tab_data: '資料', steps: '按進度分類', step_asked: '已查詢', step_booked: '已預約', step_visited: '已參觀', step_offered: '已取錄', step_accepted: '已接受', step_notnow: '暫不考慮',
    waitH: '{n} 個家庭等候您回覆', waitP: '等得最久的排在最前。', waitNone: '沒有家庭在等候', waitNoneP: '有家庭預約或查詢時，會在這裏等您回覆。', allH: '全部家庭（{n}）', emptyStep: '這一步暫時沒有家庭。', show_wait: '等候回覆', show_all: '全部', addFam: '加入家庭', dueH: '今天還要做',
    do_confirm: '以{lang}確認', do_remind: '以{lang}提醒', do_thanks: '以{lang}致謝', do_offer: '取錄', do_invite: '以{lang}邀請', do_answer: '以{lang}回覆', do_weather: '以{lang}通知', do_write: '撰寫答案', do_came: '已到訪', do_accept: '已接受學位',
    k_invite: '邀請參觀', k_answer: '回答問題', k_confirm: '確認參觀', k_remind: '前一天提醒', k_thanks: '參觀後致謝', k_offer: '取錄通知', k_wait: '輪候通知', k_weather: '因天氣關閉',
    msgTo: '致{parent}，以{lang}撰寫。內容可隨意修改。', msgLabel: '訊息', openWa: '在 WhatsApp 開啟', openMail: '以電郵開啟', markSent: '標示為已傳送', youSend: '由您親自按傳送，工具不會自動傳送。', smpWa: '這是示範家庭，WhatsApp 會請您選擇對話。由您親自按傳送。', smpMail: '這是示範家庭，電郵地址並不存在。由您親自按傳送。', sameIn: '同一訊息的中文版本', sentNote: '已標示為傳送給{child}的家庭',
    writeIn: '以{lang}聯絡', clsWord: '班級', langWord: '語言', visitWord: '參觀', noVisitYet: '尚未預約', qWord: '問題', stepWord: '進度', note: '給同事的備註', history: '紀錄', delFam: '刪除這個家庭', delFamH: '刪除{child}一家？', delFamP: '他們的名字、聯絡方法、參觀和問題會從名單刪除。', moved: '{child}：{step}', missedNote: '{child}一家已移回「已查詢」',
    log_asked: '向學校查詢', log_booked: '預約參觀', log_moved: '更改參觀時間', log_cancelled: '取消參觀', log_missed: '沒有到訪', log_visited: '已參觀', log_offered: '已發取錄通知', log_accepted: '已接受', log_notnow: '暫不考慮', log_confirm: '已確認參觀', log_remind: '已提醒', log_thanks: '已致謝', log_wait: '已列入輪候名單', log_invite: '已邀請參觀', log_answer: '已回答問題', log_weather: '已通知關閉',
    addFamP: '適用於致電或親身到訪的家庭。', parentName: '家長姓名', how2: '回覆方式', addIt: '加入名單', added: '{child}已加入名單',
    numH: '數字一覽', lastDays: '過去 {n} 天', num_booked: '次預約參觀', num_visited: '個家庭到訪', num_offered: '個取錄通知', num_accepted: '個接受學位',
    avgWait: '家庭平均等候 {t} 才收到您的回覆。', avgNone: '這段時間您沒有回覆過任何家庭。', selfServe: '家長自行查看答案 {n} 次。', topH: '家長最常查看', topNone: '這段時間沒有家長查看答案。', langsH: '家庭使用的語言', langsP: '每塊積木代表名單上一個家庭。',
    dataH: '您的資料', csvH: '帶走整份名單', csvP: '一個試算表檔案，共 {n} 個家庭，可用 Excel 或 Numbers 開啟。', csvBtn: '儲存為 CSV', keepH: '只保留需要的', keepP: '名單只有小朋友的名字、出生月份、家長姓名、一個聯絡方法、參觀和問題。沒有身份證號碼、照片或住址。', keepFor: '多久後刪除', delOld: '刪除 {n} 個舊家庭', noOld: '名單上沒有超過這個期限的家庭。', setupH: '把設定存為檔案', setupP: '包括班級、參觀時間和答案，不包括任何家庭。把檔案傳給我們，我們便由此開始製作您學校的版本。', setupSave: '儲存我的設定', setupOpen: '開啟設定檔案', setupBad: '這不是 OpenDayKit 的設定檔案。', setupOk: '已開啟您的設定', clearP2: '回復示範學校。您輸入過的資料會全部刪除。',
    c_child: '小朋友', c_birth: '出生月份', c_start: '入學', c_by: '聯絡方式', c_to: '聯絡資料', c_type: '參觀形式', c_date: '參觀日期', c_time: '時間', c_wait: '已等候天數',

    door_sheet: '當日名單', door_details: '學校資料', sheetNone: '暫時沒有訪客', sheetNoneP: '有家庭預約後，當天的名單會在這裏。', seeTimes: '查看參觀時間', sheetSum: '{f} 個家庭，共 {p} 人', prevDay: '前一天', nextDay: '後一天', printIt: '列印', arrived: '已到', arrivedBtn: '已到', missedBtn: '沒有來', here: '到訪', people: '人數', p_notes: '問題或備註', hello: '打招呼',
    stormH: '學校需要關閉？', stormP: '以每個家庭的語言通知當天所有訪客。', stormBtn: '通知 {n} 個家庭', stormH2: '學校關閉', stormP2: '每則訊息會取消參觀，並列出下次可預約的時間。', stormDone: '已通知當天所有家庭。',

    setClsH: '班級及年齡規定', setClsP: '家長看到的答案由此而來。這裏一改，家長那邊立即更新。', cutLabel: '年齡計算日', startLabel: '開學月份', dayWord: '日', weekdayWord: '星期', midYear: '學年中途亦可插班', atLeast: '最少年齡', yearsWord: '歲', monthsWord: '月', otherNames: '各語言的名稱', addCls: '加入班級', tryRule: '輸入出生月份試試', setsH: '由現成設定開始', setsP: '之後每一項都可以修改。', set_hk: '香港，N1 至 K3', set_uk: '英式名稱', set_fr: '法式名稱', setDone: '班級已更換',
    setHallH: '即將舉行的參觀', takenOf: '{of} 個名額，已預約 {n} 個', bookedOne: '已預約', noTimes2: '未來十二星期沒有參觀。請在下面加入時間。', who2: '名單', allIcs: '所有參觀的行事曆檔案', timesH: '您的參觀時間', timesP: '家長只會看到這些時間，額滿便不能預約。', kindWord: '形式', repeat: '重複', rep_week: '每星期', rep_month: function (v) { return '每月第' + N[v.n] + '個'; }, rep_once: '一次', dateWord: '日期', startsAt: '開始', minsWord: '分鐘', placesWord: '名額', oneFam: '一個家庭', addTime: '加入時間', closedH: '不設參觀的日子', closedP: '假期及教師發展日。', from: '由', until: '至', addClosed: '加入日子', maxPeople: '每個家庭最多人數', notice: '最少提前多少天預約',
    openQH: '{n} 個問題尚未回答', openQNone: '所有問題都有答案', openQNoneP: '家長提出新問題時，會在這裏顯示。', openQP: '答案寫一次就夠，下一位家長問起便會找到。', waits: '已等候 {t}', answersH: '您的答案（{n}）', answersP: '按一下即可修改。每種語言都會顯示學校是否已有人核對。', onlyCheck: '待核對（{n}）', addAns: '加入答案', allChecked: '全部已核對。',
    mk_ok: '已核對', mk_check: '待核對', mk_none: '未有', newAnsH: '撰寫答案', editAnsH: '修改答案', aWord: '答案', fromTc: '由繁體中文製作草稿', factsHint: '{x} 代表下面的一個數字。', writeOnce: '寫一種語言就可以。未有翻譯前，其他語言的家長會看到這段原文。', checkedBy: '本校已有人讀過這段翻譯', factsH: '答案中的數字，四種語言共用', keysWord: '家長可能輸入的字詞', keysHint: '以逗號分隔，任何語言都可以。', errAns: '請最少以一種語言寫好問題和答案。', savedAns: '答案已儲存',
    detH: '學校資料', detP: '家長會在頁面和訊息中看到這些內容。', sd_name: '學校名稱', sd_address: '地址', sd_way: '前往方法', sd_bring: '請帶備（每行一項）', draftDone: '草稿已完成，請核對。',

    subject: '參觀{school}',
    msg: {
      invite: '{parent}您好：\n多謝您聯絡{school}。\n{child}可於{start}入讀{cls}。\n\n以下時間仍可預約參觀：\n{slots}\n\n請告訴我們您想選哪一個。\n{school}',
      answer: '{parent}您好：\n您的問題：「{question}」\n\n{answer}\n\n如有不清楚的地方，請直接回覆此訊息。\n{school}',
      confirm: '{parent}您好：\n您的參觀已確認。\n\n{type}\n{date}{time}\n{people}\n{address}\n\n請帶備：\n{bring}\n\n如需改期，請直接回覆此訊息。\n{school}',
      remind: '{parent}您好：\n溫馨提示：我們期待在{date}{time}與您和{child}見面。\n\n{address}\n{way}\n\n如{child}身體不適，請留在家中休息並告訴我們，我們會另約時間。\n{school}',
      thanks: '{parent}您好：\n多謝您與{child}到訪。\n{child}可於{start}入讀{cls}。如希望申請學位，請回覆「是」，我們會告訴您下一步。\n如有任何問題，也歡迎在這裏提出。\n{school}',
      offer: '{parent}您好：\n很高興通知您，{child}已獲取錄，可於{start}入讀{cls}。\n請於{deadline}或之前回覆是否接受。回覆「接受」即可，我們會隨後把註冊文件發給您。\n{school}',
      wait: '{parent}您好：\n{start}的{cls}已額滿，{child}已列入輪候名單。\n一有學位，我們會立即通知您，您不用再做任何事。\n如計劃有變，請回覆此訊息。\n{school}',
      weather: '{parent}您好：\n因天氣惡劣，學校於{date}關閉，原定{time}的參觀取消。請注意安全。\n\n以下時間仍可預約：\n{slots}\n\n請告訴我們您想選哪一個。\n{school}'
    },
    tourName: '示範', tourPause: '暫停', tourPlay: '播放', tourNext: '下一步', tourBack: '上一步', tourSkip: '跳過示範', tourPaused: '已暫停', tourStep: '第 {i} 步，共 {n} 步',
    tour: ['家長打開學校的頁面。這所學校是虛構的。', '按一下，整個頁面就轉為他們的語言。', '選擇出生月份，按學校自己的年齡規定找出班級。', '選一個真正有空位的時間，並說明多少人來。', '預約完成，附行事曆檔案、帶備物品和前往方法。', '有問題？輸入校車、bus 或 navette，都找到同一個答案。', '學校的一面：所有家庭在同一份名單，等得最久的排最前。', '按一下，訊息便以家庭的語言寫好。', '給門口的同事：一份可列印的當日名單。'],
    tourEndH: '輪到您了', tourEndP: '剛才看到的都真正可用。請用自己的資料試試。', tourEndFamily: '以家長身分試用', tourEndSchool: '以學校身分試用', tourEndHome: '收費及聯絡', tourAgain: '再看一次'
  };
})(typeof window === 'undefined' ? globalThis : window);
;
/* answers.js */
/* answers.js: the fifteen answers of the invented sample school, each in four languages.
   A school replaces these with its own. {half}, {full} and so on are numbers that are kept once:
   change the number and all four languages change with it. */
(function (root) {
  'use strict';
  var A = [];
  function add(o) { o.src = 'en'; o.st = o.st || { en: 'ok', tc: 'ok', sc: 'ok', fr: 'ok' }; A.push(o); }

  add({ id: 'fees', facts: { half: '6,400', full: '9,800' },
    factNames: { half: { en: 'Half day, HK$ a month', tc: '半日班，每月港元', sc: '半日班，每月港元', fr: 'Demi-journée, HK$ par mois' }, full: { en: 'Full day, HK$ a month', tc: '全日班，每月港元', sc: '全日班，每月港元', fr: 'Journée complète, HK$ par mois' } },
    'short': { en: 'Fees', tc: '學費', sc: '学费', fr: 'Tarifs' },
    q: { en: 'How much are the fees?', tc: '學費是多少？', sc: '学费是多少？', fr: 'Combien coûte l’école ?' },
    a: { en: 'Half day: HK${half} a month. Full day: HK${full} a month. You pay ten months a year, September to June. Lunch and the school bus are extra.',
      tc: '半日班每月 HK${half}，全日班每月 HK${full}。學費分十期繳交，由九月至翌年六月。午膳和校車費用另計。',
      sc: '半日班每月 {half} 港元，全日班每月 {full} 港元。一年交十个月，从九月到第二年六月。午餐和校车另外收费。',
      fr: 'Demi-journée : {half} HK$ par mois. Journée complète : {full} HK$ par mois. Vous payez dix mois par an, de septembre à juin. Le déjeuner et le bus sont en supplément.' },
    keys: 'fee, fees, price, cost, tuition, how much, pay, payment, money, expensive, discount, 學費, 收費, 費用, 幾錢, 幾多錢, 價錢, 多少錢, 貴, 繳費, 交费, 价格, 便宜, tarif, tarifs, prix, frais, combien, coût, coûte, payer, paiement, cher' });

  add({ id: 'lang', 'short': { en: 'Languages', tc: '教學語言', sc: '教学语言', fr: 'Langues' },
    q: { en: 'Which languages do the children learn in?', tc: '學校用甚麼語言教學？', sc: '学校用什么语言上课？', fr: 'Dans quelles langues les enfants apprennent-ils ?' },
    a: { en: 'English and Cantonese every day, with one teacher for each language. Mandarin on three mornings a week. Children who speak another language at home are welcome. They start with songs and single words.',
      tc: '每天用英語和廣東話上課，每種語言各有一位老師。每星期另有三個上午用普通話上課。在家說其他語言的小朋友同樣歡迎，我們會由唱歌和簡單詞語開始。',
      sc: '每天用英语和粤语上课，每种语言各有一位老师。每周另有三个上午用普通话上课。家里说其他语言的孩子也欢迎，我们会从唱歌和简单的词语开始。',
      fr: 'En anglais et en cantonais tous les jours, avec une enseignante par langue. En mandarin trois matinées par semaine. Les enfants qui parlent une autre langue à la maison sont les bienvenus : ils commencent par des chansons et des mots simples.' },
    keys: 'language, languages, english, cantonese, mandarin, putonghua, chinese, french, bilingual, speak, medium of instruction, 語言, 教學語言, 授課語言, 英文, 英語, 中文, 廣東話, 粵語, 普通話, 國語, 法文, 雙語, 兩文三語, 法语, 汉语, langue, langues, anglais, cantonais, chinois, français, bilingue, parler, parlent' });

  add({ id: 'bus', facts: { one: '1,100', two: '1,900' },
    factNames: { one: { en: 'One way, HK$ a month', tc: '單程，每月港元', sc: '单程，每月港元', fr: 'Un trajet, HK$ par mois' }, two: { en: 'Both ways, HK$ a month', tc: '來回，每月港元', sc: '往返，每月港元', fr: 'Aller-retour, HK$ par mois' } },
    'short': { en: 'School bus', tc: '校車', sc: '校车', fr: 'Bus scolaire' },
    q: { en: 'Is there a school bus?', tc: '有校車嗎？', sc: '有校车吗？', fr: 'Y a-t-il un bus scolaire ?' },
    a: { en: 'Yes, for homes up to 20 minutes from the school. One way costs HK${one} a month, both ways HK${two}. An adult rides with the children and hands each child only to a person you have named.',
      tc: '有，接送範圍為學校 20 分鐘車程以內。單程每月 HK${one}，來回每月 HK${two}。車上有保姆隨車照顧，並只會把小朋友交給您指定的人。',
      sc: '有，接送范围是学校 20 分钟车程以内。单程每月 {one} 港元，往返每月 {two} 港元。车上有跟车老师照看，下车时只把孩子交给您指定的人。',
      fr: 'Oui, pour les familles qui habitent à moins de 20 minutes de l’école. Un trajet par jour coûte {one} HK$ par mois, l’aller-retour {two} HK$. Un adulte accompagne les enfants et ne remet chaque enfant qu’à une personne que vous avez désignée.' },
    keys: 'bus, school bus, minibus, shuttle, transport, van, nanny van, commute, 校車, 校巴, 巴士, 保母車, 保姆車, 褓姆車, 接送, 坐車, 班车, 大巴, navette, car scolaire, ramassage, trajet' });

  add({ id: 'hours', facts: { am: '9:00–12:00', day: '9:00–15:30', nur: '9:30–11:30' },
    factNames: { am: { en: 'Morning class', tc: '上午班', sc: '上午班', fr: 'Classe du matin' }, day: { en: 'Full day', tc: '全日班', sc: '全日班', fr: 'Journée complète' }, nur: { en: 'Nursery', tc: '學前班', sc: '托班', fr: 'Toute petite section' } },
    'short': { en: 'School hours', tc: '上課時間', sc: '上课时间', fr: 'Horaires' },
    q: { en: 'What are the school hours?', tc: '上課時間是幾點？', sc: '几点上课，几点放学？', fr: 'Quels sont les horaires ?' },
    a: { en: 'Morning class: {am}. Full day: {day}. Nursery: {nur}. The door opens ten minutes before class.',
      tc: '上午班：{am}。全日班：{day}。學前班：{nur}。大門於上課前十分鐘開放。',
      sc: '上午班：{am}。全日班：{day}。托班：{nur}。上课前十分钟开门。',
      fr: 'Classe du matin : {am}. Journée complète : {day}. Toute petite section : {nur}. La porte ouvre dix minutes avant la classe.' },
    keys: 'hours, time, timetable, schedule, start, finish, half day, full day, morning, afternoon, opening, 上課時間, 返學, 放學, 幾點, 時間, 時間表, 半日, 全日, 上午班, 下午班, 上学, 几点, 半天, 全天, horaire, horaires, heure, heures, matin, après-midi, demi-journée, journée complète, mi-temps, emploi du temps' });

  add({ id: 'lunch', facts: { lunch: '980' },
    factNames: { lunch: { en: 'Lunch, HK$ a month', tc: '午餐，每月港元', sc: '午餐，每月港元', fr: 'Déjeuner, HK$ par mois' } },
    'short': { en: 'Lunch', tc: '午膳', sc: '午餐', fr: 'Repas' },
    q: { en: 'What do the children eat?', tc: '小朋友在學校吃甚麼？', sc: '孩子在学校吃什么？', fr: 'Que mangent les enfants ?' },
    a: { en: 'Half-day children have a snack at 10:15. Full-day children also have a hot lunch at 12:15, for HK${lunch} a month, or bring food from home. The kitchen uses no nuts. Tell us about any allergy before the first day.',
      tc: '半日班在 10:15 有茶點。全日班另有熱午餐，12:15 開始，每月 HK${lunch}，亦可自備午餐。廚房不使用果仁。如小朋友對任何食物敏感，請在開學前告訴我們。',
      sc: '半日班 10:15 有点心。全日班还有热午餐，12:15 开始，每月 {lunch} 港元，也可以自己带饭。厨房不使用坚果。如果孩子对食物过敏，请在开学前告诉我们。',
      fr: 'En demi-journée, une collation est servie à 10 h 15. En journée complète, les enfants ont aussi un déjeuner chaud à 12 h 15, pour {lunch} HK$ par mois, ou apportent leur repas. La cuisine n’utilise pas de fruits à coque. Signalez-nous toute allergie avant la rentrée.' },
    keys: 'lunch, food, eat, meal, meals, snack, canteen, menu, allergy, allergies, allergic, nuts, peanut, milk, egg, vegetarian, halal, 午膳, 午餐, 午飯, 食飯, 食物, 食乜, 茶點, 敏感, 食物敏感, 花生, 果仁, 牛奶, 雞蛋, 素食, 餐單, 吃饭, 点心, 过敏, 坚果, 鸡蛋, cantine, déjeuner, repas, goûter, collation, manger, allergie, allergies, noix, arachide, végétarien' });

  add({ id: 'nap', 'short': { en: 'Naps', tc: '午睡', sc: '午睡', fr: 'Sieste' },
    q: { en: 'Is there a nap?', tc: '有午睡時間嗎？', sc: '有午睡时间吗？', fr: 'Y a-t-il une sieste ?' },
    a: { en: 'Full-day children under four rest from 1:00 to 2:15 pm, each in a small bed with their own sheet. Children who do not sleep look at books. Half-day classes have no nap.',
      tc: '全日班四歲以下的小朋友在下午 1:00 至 2:15 休息，每人有自己的小床和床單。睡不着的小朋友可以安靜看書。半日班沒有午睡時間。',
      sc: '全日班四岁以下的孩子下午 1:00 到 2:15 休息，每人有自己的小床和床单。睡不着的孩子可以安静地看书。半日班没有午睡。',
      fr: 'En journée complète, les enfants de moins de quatre ans se reposent de 13 h à 14 h 15, chacun dans un petit lit avec son propre drap. Ceux qui ne dorment pas regardent des livres. Il n’y a pas de sieste en demi-journée.' },
    keys: 'nap, naps, sleep, sleeping, rest, bed, tired, 午睡, 瞓覺, 瞓晏覺, 晏覺, 睡覺, 休息, 小睡, 午休, 睡觉, 困, sieste, dormir, dodo, repos, lit' });

  add({ id: 'wait', 'short': { en: 'Waiting list', tc: '輪候名單', sc: '候补名单', fr: 'Liste d’attente' },
    q: { en: 'How does the waiting list work?', tc: '輪候名單怎樣安排？', sc: '候补名单怎么排？', fr: 'Comment fonctionne la liste d’attente ?' },
    a: { en: 'When a class is full, families wait in the order of their visit. When a place opens we write to the first family, who has five school days to answer. The waiting list is free.',
      tc: '班級額滿後，我們按參觀日期的先後安排輪候次序。一有學位，便會通知名單上的第一個家庭，並保留學位五個上課天。輪候不收費。',
      sc: '班级满员后，我们按参观日期的先后排队。一有名额，就通知排在第一位的家庭，并保留五个上学日。候补不收费。',
      fr: 'Quand une classe est complète, les familles attendent dans l’ordre de leur visite. Dès qu’une place se libère, nous écrivons à la première famille, qui a cinq jours d’école pour répondre. La liste d’attente est gratuite.' },
    keys: 'waiting list, waitlist, wait list, waiting, queue, full, vacancy, vacancies, places, spot, 輪候, 輪候名單, 候補, 後補, 排隊, 等位, 空位, 學位, 滿額, 額滿, 名额, 满员, 排队, liste d’attente, attente, complet, complète, place, places' });

  add({ id: 'rain', 'short': { en: 'Rainstorm', tc: '暴雨颱風', sc: '暴雨台风', fr: 'Typhon, orage' },
    q: { en: 'What happens in a rainstorm or typhoon?', tc: '暴雨或颱風時怎樣安排？', sc: '遇到暴雨或台风怎么办？', fr: 'Que se passe-t-il en cas d’orage ou de typhon ?' },
    a: { en: 'We follow the Education Bureau. When it suspends classes, the school closes and that day’s visits are cancelled. We write to every family who was coming and offer another time. If a storm starts during class, the children stay with us until it is safe to leave.',
      tc: '我們按教育局的宣布行事。如宣布停課，學校會關閉，當天的參觀亦會取消，我們會逐一通知已預約的家庭，另約時間。如在上課期間天氣轉壞，小朋友會留在學校，直至可以安全離開。',
      sc: '我们按教育局的通知执行。宣布停课时，学校关闭，当天的参观也取消，我们会逐一通知已预约的家庭，另约时间。如果上课期间天气变坏，孩子会留在学校，直到可以安全离开。',
      fr: 'Nous suivons les annonces du Bureau de l’éducation. Quand il suspend les cours, l’école ferme et les visites du jour sont annulées. Nous écrivons à chaque famille attendue pour proposer une autre date. Si le mauvais temps arrive pendant la classe, les enfants restent avec nous jusqu’à ce qu’ils puissent partir sans danger.' },
    keys: 'rain, rainstorm, storm, typhoon, weather, black rain, red rain, amber, signal, t8, t3, flood, suspended, 暴雨, 黑雨, 紅雨, 黃雨, 黑色暴雨, 落雨, 下雨, 雨, 颱風, 打風, 風球, 八號風球, 三號風球, 八號波, 停課, 天氣, 台风, pluie, orage, typhon, tempête, météo, mauvais temps, alerte' });

  add({ id: 'size', facts: { kids: '18' }, st: { en: 'ok', tc: 'ok', sc: 'ok', fr: 'check' },
    factNames: { kids: { en: 'Children in a class, at most', tc: '每班最多人數', sc: '每班最多人数', fr: 'Enfants par classe, au maximum' } },
    'short': { en: 'Class size', tc: '每班人數', sc: '每班人数', fr: 'Taille des classes' },
    q: { en: 'How many children are in a class?', tc: '每班有多少位小朋友？', sc: '每个班有多少孩子？', fr: 'Combien d’enfants y a-t-il par classe ?' },
    a: { en: 'Up to {kids} children with two teachers. The youngest class has a third adult. Teachers stay with the same class all year.',
      tc: '每班最多 {kids} 人，由兩位老師照顧。年紀最小的一班多一位助教。老師全年任教同一班。',
      sc: '每班最多 {kids} 人，由两位老师照顾。年龄最小的班多一位助教。老师全年带同一个班。',
      fr: '{kids} enfants au maximum, avec deux enseignantes. La classe des plus petits a un troisième adulte. Les enseignantes gardent la même classe toute l’année.' },
    keys: 'class size, ratio, teachers, teacher, how many children, number of children, group size, 師生比例, 每班人數, 人數, 幾多人, 老師, 每班, 师生比, 每班多少人, 人数, effectif, effectifs, enseignant, enseignants, maîtresse, élèves, nombre, encadrement' });

  add({ id: 'nappy', 'short': { en: 'Nappies', tc: '戒尿片', sc: '尿不湿', fr: 'Propreté' },
    q: { en: 'Must my child be out of nappies?', tc: '入學前要先戒尿片嗎？', sc: '入学前要先戒掉尿不湿吗？', fr: 'Mon enfant doit-il être propre ?' },
    a: { en: 'No. Send nappies and wipes in a small bag with your child’s name. Teachers help each child at their own pace and tell you how the day went.',
      tc: '不用。請把尿片和濕紙巾放在寫上名字的小袋內。老師會按小朋友的步伐教他們上廁所，並每天告訴您情況。',
      sc: '不用。请把尿不湿和湿巾放在写好名字的小袋里。老师会按孩子的节奏教他们上厕所，并每天告诉您情况。',
      fr: 'Non. Préparez des couches et des lingettes dans un petit sac à son nom. Les enseignantes avancent au rythme de chaque enfant et vous racontent chaque jour comment cela s’est passé.' },
    keys: 'nappy, nappies, diaper, diapers, potty, toilet, toilet training, pampers, 尿片, 戒片, 戒尿片, 尿布, 廁所, 如廁, 尿不湿, 纸尿裤, 厕所, 如厕, couche, couches, propre, propreté, toilettes, pot' });

  add({ id: 'interview', 'short': { en: 'Interview', tc: '面試', sc: '面试', fr: 'Entretien' },
    q: { en: 'Is there an interview?', tc: '需要面試嗎？', sc: '需要面试吗？', fr: 'Y a-t-il un entretien ?' },
    a: { en: 'Yes, a 30-minute play session with one parent in the room. We watch how your child plays and listens. There is no written test and nothing to prepare.',
      tc: '需要，是 30 分鐘的遊戲面試，由一位家長陪同。老師會觀察小朋友怎樣玩耍和聆聽。沒有筆試，也不用準備。',
      sc: '需要，是 30 分钟的游戏面试，由一位家长陪同。老师会观察孩子怎么玩、怎么听。没有笔试，也不用准备。',
      fr: 'Oui, une séance de jeu de 30 minutes, avec un parent dans la salle. Nous regardons comment votre enfant joue et écoute. Il n’y a pas de test écrit et rien à préparer.' },
    keys: 'interview, test, exam, assessment, play session, prepare, selection, 面試, 筆試, 考試, 評估, 取錄, 準備, 面见, 考试, 测试, 录取, entretien, examen, évaluation, sélection, préparer' });

  add({ id: 'apply', st: { en: 'ok', tc: 'ok', sc: 'check', fr: 'ok' }, 'short': { en: 'How to apply', tc: '報名', sc: '报名', fr: 'Inscription' },
    q: { en: 'How and when do we apply?', tc: '怎樣報名？甚麼時候報名？', sc: '怎么报名？什么时候报名？', fr: 'Comment et quand s’inscrire ?' },
    a: { en: 'Visit us first. We give you the form at the end of the visit. For September, we answer before the end of March. If a class has a place, your child can also join during the year.',
      tc: '請先預約參觀，參觀完畢後我們會給您報名表。九月入學的申請，我們會在三月底前回覆。如班級有空位，學年中途亦可插班。',
      sc: '请先预约参观，参观结束时我们会给您报名表。九月入学的申请，我们会在三月底前答复。如果班级有空位，学年中途也可以插班。',
      fr: 'Venez d’abord nous rendre visite. Nous vous remettons le formulaire à la fin de la visite. Pour la rentrée de septembre, nous répondons avant la fin mars. S’il reste une place, votre enfant peut aussi arriver en cours d’année.' },
    keys: 'apply, application, register, registration, enrol, enroll, enrolment, admission, deadline, form, join, mid-year, 報名, 申請, 入學, 截止, 報名表, 插班, 註冊, 收生, 招生, 报名, 申请, 入园, inscription, inscrire, dossier, formulaire, date limite, candidature' });

  add({ id: 'settle', 'short': { en: 'First days', tc: '開學適應', sc: '入学适应', fr: 'Premiers jours' },
    q: { en: 'How do the first days go?', tc: '開學首幾天怎樣安排？', sc: '刚开学的几天怎么安排？', fr: 'Comment se passent les premiers jours ?' },
    a: { en: 'In the first week your child stays one hour, then two, then the whole class. One parent may stay in the room for the first three days.',
      tc: '第一個星期，小朋友先上課一小時，再延長至兩小時，然後才上整節課。首三天可由一位家長留在課室陪伴。',
      sc: '第一周，孩子先上课一小时，再延长到两小时，然后才上完整节课。前三天可以有一位家长留在教室陪伴。',
      fr: 'La première semaine, votre enfant reste une heure, puis deux, puis toute la séance. Un parent peut rester dans la salle les trois premiers jours.' },
    keys: 'first day, first days, first week, settle, settling, settling in, adapt, cry, cries, crying, separation, stay with, 適應, 喊, 哭, 第一日, 第一天, 陪, 分離焦慮, 哭闹, 陪读, 分离, adaptation, pleure, pleurer, premier jour, premiers jours, séparation' });

  add({ id: 'uniform', facts: { uni: '620' }, st: { en: 'ok', tc: 'ok', sc: 'ok', fr: 'check' },
    factNames: { uni: { en: 'One set, HK$', tc: '一套，港元', sc: '一套，港元', fr: 'L’ensemble, HK$' } },
    'short': { en: 'Uniform', tc: '校服', sc: '校服', fr: 'Uniforme' },
    q: { en: 'Is there a uniform?', tc: '要穿校服嗎？', sc: '要穿校服吗？', fr: 'Y a-t-il un uniforme ?' },
    a: { en: 'From K1, yes: a polo shirt, shorts or a skirt, and a sun hat. The set costs HK${uni}. Nursery children wear their own clothes.',
      tc: 'K1 或以上需要：Polo 恤、短褲或半截裙，以及太陽帽，一套 HK${uni}。學前班可穿便服。',
      sc: 'K1 及以上需要：Polo 衫、短裤或半身裙，加一顶遮阳帽，一套 {uni} 港元。托班穿自己的衣服就可以。',
      fr: 'Oui, à partir de K1 : un polo, un short ou une jupe, et un chapeau de soleil. L’ensemble coûte {uni} HK$. Les plus petits portent leurs propres vêtements.' },
    keys: 'uniform, clothes, wear, shoes, hat, 校服, 制服, 衣服, 着咩, 鞋, 穿, uniforme, vêtement, vêtements, tenue, habits, chaussures' });

  add({ id: 'where', 'short': { en: 'Getting there', tc: '交通', sc: '交通', fr: 'Venir' },
    q: { en: 'How do we get there?', tc: '怎樣前往學校？', sc: '怎么去学校？', fr: 'Comment venir à l’école ?' },
    a: { en: '{address}\n{way}', tc: '{address}\n{way}', sc: '{address}\n{way}', fr: '{address}\n{way}' },
    keys: 'address, where, directions, map, mtr, metro, parking, park, car, taxi, location, 地址, 在哪, 邊度, 點去, 怎樣去, 交通, 港鐵, 地鐵, 泊車, 停車, 的士, 位置, 怎么去, 哪里, 出租车, adresse, où, métro, parking, garer, venir, plan, voiture' });

  root.SampleAnswers = A;
})(typeof window === 'undefined' ? globalThis : window);
;
/* sample.js */
/* sample.js: the invented school, its rules and its families. Every name, address and number here is made up.
   Dates are counted from today, so the sample never looks old. */
(function (root) {
  'use strict';
  var R = root.Rules, H = 36e5, DAY = 24 * H;

  function school(now) {
    var q = R.parts(now), y = q.m >= 7 ? q.y : q.y - 1;
    return {
      sample: true,
      name: { en: 'Paper Boat Kindergarten', tc: '紙船幼稚園', sc: '纸船幼儿园', fr: 'Paper Boat Kindergarten' },
      cutD: 1, cutM: 9, startM: 9, midYear: true,
      classes: [
        { id: 'n1', code: 'N1', y: 2, m: 0, name: { en: 'Nursery', tc: '學前班', sc: '托班', fr: 'toute petite section' } },
        { id: 'k1', code: 'K1', y: 2, m: 8, name: { en: '', tc: '幼兒班', sc: '小班', fr: 'petite section' } },
        { id: 'k2', code: 'K2', y: 3, m: 8, name: { en: '', tc: '低班', sc: '中班', fr: 'moyenne section' } },
        { id: 'k3', code: 'K3', y: 4, m: 8, name: { en: '', tc: '高班', sc: '大班', fr: 'grande section' } }
      ],
      types: [
        { id: 'open', unit: 'people', name: { en: 'Open day', tc: '開放日', sc: '开放日', fr: 'Portes ouvertes' },
          text: { en: 'Walk through all the rooms and meet the teachers.', tc: '參觀所有課室，認識老師。', sc: '参观所有教室，认识老师。', fr: 'Parcourez toutes les salles et rencontrez les enseignantes.' } },
        { id: 'group', unit: 'people', name: { en: 'Small group', tc: '小組參觀', sc: '小组参观', fr: 'Petit groupe' },
          text: { en: 'A teacher shows you round while classes are on.', tc: '上課時間由老師帶領參觀。', sc: '上课时间由老师带领参观。', fr: 'Une enseignante vous guide pendant la classe.' } },
        { id: 'one', unit: 'family', name: { en: 'One to one', tc: '單獨會面', sc: '单独参观', fr: 'Rendez-vous' },
          text: { en: 'Your family and the head teacher.', tc: '只有您一家與校長見面。', sc: '只有您一家和园长见面。', fr: 'Votre famille et la directrice.' } }
      ],
      times: [
        { id: 't1', type: 'open', rep: 'month', nth: 3, dow: 6, time: '10:00', mins: 120, places: 40 },
        { id: 't2', type: 'group', rep: 'week', dow: 2, time: '09:30', mins: 45, places: 8 },
        { id: 't3', type: 'group', rep: 'week', dow: 4, time: '09:30', mins: 45, places: 8 },
        { id: 't4', type: 'one', rep: 'week', dow: 2, time: '14:00', mins: 30, places: 1 },
        { id: 't5', type: 'one', rep: 'week', dow: 4, time: '14:00', mins: 30, places: 1 },
        { id: 't6', type: 'one', rep: 'week', dow: 5, time: '11:00', mins: 30, places: 1 }
      ],
      closed: [{ from: R.iso(y, 12, 21), to: R.iso(y + 1, 1, 3) }, { from: '2027-02-05', to: '2027-02-14' }, { from: '2027-03-26', to: '2027-04-06' }].filter(function (c) { return c.to >= now; }),
      maxPeople: 5, notice: 1, keepMonths: 12,
      address: { en: '1 Paper Boat Lane, Hong Kong (sample address)', tc: '香港紙船里 1 號（示範地址）', sc: '香港纸船里 1 号（示例地址）', fr: '1 Paper Boat Lane, Hong Kong (adresse fictive)' },
      way: { en: 'Six minutes on foot from the MTR, flat all the way, easy with a pushchair. Taxis can stop at the gate. There is no parking.',
        tc: '由港鐵站步行約六分鐘，全程平路，方便使用嬰兒車。的士可在門口停車。學校沒有泊車位。',
        sc: '从地铁站步行约六分钟，全程平路，推婴儿车也方便。出租车可以停在门口。学校没有停车位。',
        fr: 'À six minutes à pied du métro, sans côte ni escalier, facile avec une poussette. Les taxis peuvent s’arrêter devant la porte. Il n’y a pas de parking.' },
      bring: { en: 'Socks for everyone: shoes come off at the door\nA bottle of water\nNo papers: a visit needs no documents',
        tc: '每人一雙襪子（入室內須脫鞋）\n水樽\n參觀不需要帶任何文件',
        sc: '每人一双袜子（进门要脱鞋）\n水杯\n参观不需要带任何证件',
        fr: 'Des chaussettes pour tout le monde : on enlève ses chaussures à l’entrée\nUne gourde\nAucun papier : la visite ne demande aucun document' },
      st: { address: {}, way: {}, bring: {} }
    };
  }

  /* parent, child, years before the next school start, birth month, language, contact, step, visit, grown-ups, children,
     hours since the family last wrote, hours the school took to answer (null = still waiting), question, note */
  var F = [
    ['Élodie Marchand', 'Hugo', 3, 3, 'fr', 'wa', 'asked', '', 0, 0, 98, null, 'Y a-t-il un jardin ou une cour pour jouer dehors ?', ''],
    ['陳太太', '樂兒', 3, 9, 'tc', 'wa', 'asked', '', 0, 0, 51, null, '兄弟姊妹可以優先入讀嗎？', ''],
    ['王女士', '果果', 2, 2, 'sc', 'mail', 'asked', '', 0, 0, 5, null, '可以让外婆来接孩子吗？', ''],
    ['Daniel Okafor', 'Maya', 4, 6, 'en', 'mail', 'asked', '', 0, 0, 27, null, '', 'Phoned the office. Prefers mornings.'],
    ['Priya Nair', 'Aarav', 3, 5, 'en', 'wa', 'booked', 'group:0', 2, 1, 73, null, '', ''],
    ['李先生', '朗朗', 4, 11, 'tc', 'wa', 'booked', 'group:0', 1, 1, 120, 20, '', ''],
    ['Thomas Girard', 'Zoé', 3, 2, 'fr', 'mail', 'booked', 'one:0', 2, 1, 150, 6, '', 'Comes with a pushchair.'],
    ['刘女士', '小宇', 3, 7, 'sc', 'wa', 'booked', 'open:0', 2, 2, 7, null, '', ''],
    ['Emma Clarke', 'Theo', 4, 8, 'en', 'mail', 'booked', 'open:0', 2, 1, 170, 30, '', ''],
    ['黃太太', '心怡', 3, 4, 'tc', 'wa', 'booked', 'open:0', 3, 1, 200, 18, '', ''],
    ['Marco Ferri', 'Nina', 2, 3, 'en', 'wa', 'booked', 'group:1', 2, 1, 26, null, '', ''],
    ['何小姐', '梓晴', 3, 11, 'tc', 'mail', 'booked', 'one:1', 1, 1, 96, 4, '', ''],
    ['Camille Perrin', 'Jules', 4, 12, 'fr', 'wa', 'visited', 'group:-1', 2, 1, 0, null, '', ''],
    ['張先生', '子謙', 4, 10, 'tc', 'wa', 'visited', 'group:-1', 2, 1, 0, 22, '', ''],
    ['赵先生', '悠悠', 3, 8, 'sc', 'mail', 'visited', 'one:-1', 2, 1, 0, 28, '', ''],
    ['吳太太', '思穎', 3, 2, 'tc', 'wa', 'offered', 'group:-2', 1, 1, 80, 9, '', ''],
    ['Sofia Lindqvist', 'Elsa', 4, 5, 'en', 'mail', 'offered', 'one:-2', 2, 0, 150, 31, '', ''],
    ['Rohan Mehta', 'Isha', 3, 3, 'en', 'wa', 'accepted', 'group:-3', 2, 1, 130, 12, '', ''],
    ['周女士', '天天', 4, 9, 'sc', 'wa', 'accepted', 'open:-1', 2, 1, 260, 26, '', ''],
    ['Julien Faure', 'Léa', 3, 10, 'fr', 'mail', 'notnow', 'group:-3', 1, 1, 210, 15, '', 'Moving away in July.']
  ];

  function families(sc, day, t) {
    var from = R.add(day, -75), all = R.slots(sc, [], from, 150), ny = R.nextStart(sc, day);
    function pick(ref) {
      if (!ref) return null; var a = ref.split(':'), k = +a[1], list = all.filter(function (s) { return s.type === a[0] && (k < 0 ? s.date < day : s.date > R.add(day, sc.notice - 1)); });
      var s = k < 0 ? list[list.length + k] : list[k]; return s ? { type: s.type, date: s.date, time: s.time, mins: s.mins } : null;
    }
    return F.map(function (f, i) {
      var v = pick(f[7]), past = /-/.test(f[7]), then = past && v ? new Date(v.date + 'T' + v.time).getTime() + H : t - f[10] * H;
      if (past && f[10]) then = Math.min(t - f[10] * H, Math.max(then, t - 28 * DAY));
      var first = past ? Math.max(then - (4 + i % 5) * DAY, t - 29.5 * DAY) : then, open = f[11] === null, log = [[first, f[6] === 'asked' ? 'asked' : 'booked']], sent = {};
      if (f[6] !== 'asked' && (!open || past)) { sent.confirm = first + (f[11] || 16) * H; log.push([sent.confirm, 'confirm']); }
      if (past) { log.push([Math.max(then - 1, first + 1), 'visited']); if (!open) { sent.thanks = Math.min(t - H, then + f[11] * H); log.push([sent.thanks, 'thanks']); } }
      if (f[6] === 'offered' || f[6] === 'accepted') { sent.offer = Math.min(t - H, then + 30 * H); log.push([sent.offer, 'offered']); }
      if (f[6] === 'accepted') log.push([Math.min(t - H / 2, then + 60 * H), 'accepted']);
      if (f[6] === 'notnow') log.push([Math.min(t - H / 2, then + 40 * H), 'notnow']);
      return { id: 's' + i, smp: true, parent: f[0], child: f[1], by: ny - f[2] - (f[3] > 12 ? 1 : 0), bm: f[3], bd: null, lang: f[4], ch: f[5], to: f[5] === 'wa' ? '+852 0000 0000' : 'family' + (i + 1) + '@example.com',
        step: f[6], wait: open ? then : null, visit: v, ad: f[8], ki: f[9], q: f[12], note: f[13], sent: sent, log: log };
    });
  }
  function questions(fams) { return fams.filter(function (f) { return f.q; }).map(function (f) { return { id: 'q' + f.id, smp: true, text: f.q, lang: f.lang, fam: f.id, t: f.wait }; }); }
  /* which answers were opened in the last month, in a fixed pattern (sample) */
  function asks(t) {
    var n = { fees: 9, lang: 7, bus: 6, hours: 5, lunch: 4, wait: 4, nap: 3, rain: 2, size: 2, interview: 2, apply: 1 }, L = ['tc', 'en', 'sc', 'tc', 'fr', 'en', 'tc'], out = [], k = 0;
    Object.keys(n).forEach(function (id) { for (var i = 0; i < n[id]; i++) { out.push({ t: t - ((k * 37 + 11) % 700) * H, id: id, lang: L[k % 7], smp: true }); k++; } });
    return out;
  }
  root.Sample = {
    make: function (day, t) { var s = school(day), f = families(s, day, t); return { school: s, answers: JSON.parse(JSON.stringify(root.SampleAnswers)), families: f, questions: questions(f), asks: asks(t) }; },
    families: families, questions: questions, asks: asks,
    parents: { en: ['Alex Morgan', 'Robin'], tc: ['林太太', '晴晴'], sc: ['孙女士', '乐乐'], fr: ['Claire Fontanel', 'Lucie'] }
  };
})(typeof window === 'undefined' ? globalThis : window);
;